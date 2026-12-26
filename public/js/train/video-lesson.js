import { lessonGuide } from './lesson-guide.js?v=1.33.0'
import { t, onLang, count } from '../core/i18n.js?v=1.33.0'
import { runLens, createLensState } from '../cv/lenses.js?v=1.33.0'
import { snapshot, shrink, embed, isBusy, isLoaded } from './eye.js?v=1.33.0'
import { classify, cluster, groupOf, policy } from './video-learning.js?v=1.33.0'
import { threeWayState, actionLabel } from './three-ways.js?v=1.33.0'
import { frameKey, testEligibility, testSummary } from './holdout.js?v=1.33.0'
import { practiceVideo } from './practice-video.js?v=1.33.0'

export function mountVideoLesson(specimen) {
  const root = document.querySelector('[data-video-lesson]'),
    $ = (s) => root.querySelector(s)
  let tests = [], testPending = null, lastTest = null
  const sourceIds = new WeakMap()
  let nextSourceId = 0
  function sourceIdentity(src) {
    const camera = src?.cam?.id ?? src?.credit?.id
    if (camera) return { id: camera, camera: true }
    if (!sourceIds.has(src)) sourceIds.set(src, `local-${++nextSourceId}`)
    return { id: sourceIds.get(src), camera: false }
  }
  const requestedMethod = new URLSearchParams(location.search).get('method')
  let mode = ['supervised', 'unsupervised', 'reinforcement'].includes(requestedMethod) ? requestedMethod : 'supervised',
    labels = [],
    frames = [],
    groups = null,
    feedback = [],
    learned = false,
    pending = null,
    busy = false,
    collecting = false,
    watching = false,
    watchClip = null,
    job = 0,
    review = null,
    visible = true,
    sourceReady = false,
    savingGroup = null,
    lastResult = '',
    prediction = null,
    rounds = 0,
    stopped = false,
    lifecycle = 0,
    practiceScene = 'busy',
    timer = null,
    statusText = null,
    comparisonText = null,
    // The one frame all three learners were asked about, and its own ticket:
    // asking must never cancel a lesson that is already running.
    lastAsk = null,
    askJob = 0
  const names = [t('ถนนรถแน่น', 'Busy road', '繁忙道路'), t('ถนนโล่ง', 'Quiet road', '清静道路')],
    named = [false, false]
  root.querySelectorAll('[data-lesson-name]').forEach((el, i) => {
    el.value = names[i]
    el.addEventListener('input', () => {
      named[i] = true
      names[i] = el.value.trim() || t(`กลุ่ม ${i + 1}`, `Group ${i + 1}`)
      paint()
    })
  })
  function status(...copy) {
    statusText = copy
    $('[data-lesson-status]').textContent = t(...copy)
  }
  function comparisonStatus(th, en) {
    comparisonText = [th, en]
    $('[data-three-status]').textContent = t(th, en)
  }
  const reviewingSource = {
    ready: true,
    width: 224,
    height: 126,
    drawTo(g, w, h) {
      const c = review
      if (!c) return
      const s = Math.min(w / c.width, h / c.height),
        dw = c.width * s,
        dh = c.height * s
      g.drawImage(c, (w - dw) / 2, (h - dh) / 2, dw, dh)
    },
  }
  const startLens = () => runLens(
    $('[data-lesson-view]'),
    () => (review ? reviewingSource : specimen.source),
    () => ({ name: 'picture' }),
    { fps: 15, state: createLensState() },
  )
  let lens = startLens()
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
  })
  observer.observe(root)
  function paint() {
    sourceReady = !!specimen.source?.ready
    root
      .querySelectorAll('[data-method]')
      .forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.method === mode)),
      )
    root
      .querySelectorAll('[data-method-panel]')
      .forEach((p) => (p.hidden = p.dataset.methodPanel !== mode))
    const counts = [0, 1].map((y) => labels.filter((s) => s.y === y).length)
    root.querySelectorAll('[data-label-frame]').forEach((b) => {
      const y = Number(b.dataset.labelFrame)
      b.disabled = !sourceReady || busy || !!review || counts[y] >= 30
      const title = document.createElement('strong')
      title.textContent = t('บันทึก ', 'Save ', '保存 ') + names[y]
      const progress = document.createElement('small')
      progress.textContent = t(`เก็บแล้ว ${counts[y]} / 3 ภาพ`, `${counts[y]} / 3 pictures saved`, `已保存 ${counts[y]} / 3 张`)
      if (counts[y] >= 3) progress.textContent = t(`+ เพิ่มอีก · เก็บแล้ว ${counts[y]} ภาพ`, `+ Add more · ${count(counts[y], 'example')} saved`)
      if (busy && savingGroup === y) progress.textContent = t('กำลังบันทึกภาพนี้…', 'Saving this picture…', '正在保存这张图片…')
      b.replaceChildren(title, progress)
    })
    $('[data-lesson-counts]').textContent = names
      .map((name, i) => counts[i] < 3 ? `${name}: ${counts[i]} / 3 ${t("ภาพเริ่มต้น", "to get started")}` : `${name}: ${counts[i]} ${t("ภาพ · พร้อม", "examples · ready")}`)
      .join(' · ')
    const watch = $('[data-lesson-watch]')
    watch.hidden = !(mode === 'supervised' && specimen.source?.kind === 'practice' && !review && !named.some(Boolean) && (watching || (!learned && !labels.length)))
    // aria-disabled while running: a disabled button would drop keyboard focus.
    watch.disabled = !watching && (busy || !sourceReady)
    watch.setAttribute('aria-disabled', String(watching || busy || !sourceReady))
    watch.textContent = watching
      ? t(`กำลังดูภาพที่ ${Math.min(labels.length + 1, 6)} จาก 6`, `Looking at picture ${Math.min(labels.length + 1, 6)} of 6`, `正在看第 ${Math.min(labels.length + 1, 6)} 张，共 6 张`)
      : t('▶ ดูมันเรียนรู้', '▶ Watch it learn', '▶ 看它学习')
    $('[data-lesson-result]').hidden = !watch.hidden
    root.querySelectorAll('[data-lesson-name]').forEach((el) => { el.disabled = watching })
    paintSamples()
    paintThreeWays()
    paintTest()
    $('[data-lesson-learn]').disabled = busy || !!review || counts.some((n) => n < 3)
    $('[data-lesson-collect]').disabled = busy || !sourceReady
    $('[data-three-ask]').disabled = busy || !sourceReady
    $('[data-lesson-act]').disabled = busy || !!pending || !sourceReady
    root
      .querySelectorAll('[data-reward]')
      .forEach((b) => (b.disabled = !pending))
    const guide = lessonGuide({ mode, counts, learned, groups, pending, rounds, collecting, practice: specimen.source?.kind === 'practice', names, testPending, lastTest, review, sourceReady, canWatch: !named.some(Boolean), watching, t })
    $('[data-lesson-step]').textContent = guide.title
    $('[data-lesson-help]').textContent = guide.help
    const route = $('[data-lesson-route]')
    route.setAttribute('aria-label', t('ขั้นตอนบทเรียน', 'Lesson steps', '课程步骤'))
    route.replaceChildren(...guide.steps.map((text, i) => {
      const li = document.createElement('li')
      if (i === guide.step) li.setAttribute('aria-current', 'step')
      const number = document.createElement('span')
      number.textContent = String(i + 1)
      number.setAttribute('aria-hidden', 'true')
      li.append(number, text)
      return li
    }))
    $('[data-lesson-capture]').hidden = mode !== 'supervised' || !labels.length
    if (mode === 'supervised' && labels.length) {
      const latest = labels.at(-1), canvas = $('[data-capture-view]')
      canvas.width = latest.canvas.width; canvas.height = latest.canvas.height
      canvas.getContext('2d').drawImage(latest.canvas, 0, 0)
      $('[data-capture-caption]').textContent = t('บันทึกภาพนี้พร้อมคำตอบ: ', 'This picture was saved with your answer: ', '这张图片已连同你的答案保存：') + names[latest.y]
    }
    $('[data-lesson-limit]').textContent =
      mode === 'supervised'
        ? t(
            'วิธีนี้เรียนจากตัวอย่างที่มีคำตอบ ใช้เพื่อนบ้านใกล้สุด ไม่ใช่คะแนนสอบ ลองเฟรมที่ไม่ได้เก็บ และเพิ่มตัวอย่างเมื่อทายผิด',
            'Supervised learning uses your labelled examples and nearest neighbours. The vote is not a test score. Try frames you did not collect; add examples when it is wrong.',
          )
        : mode === 'unsupervised'
          ? t(
              'นี่คือ k-means ที่เรียนสองกลุ่มจากข้อมูลจริง ไม่ได้รู้ว่ากลุ่มไหนคือรถแน่น กลุ่มอาจมีจำนวนไม่เท่ากัน',
              'This is real two-group k-means on the collected frames. It does not know which group means busy. Groups may have different sizes.',
            )
          : t(
              'นี่คือ contextual bandit แบบการกระทำเดียว: แจ้งเตือนหรือเงียบ เรียนจากรางวัลที่คุณให้ ไม่มีผลต่อการจราจร และไม่ใช่การฝึกขับรถหลายขั้น',
              'This is a one-step contextual bandit: alert or stay quiet. It learns from your rewards. It does not change traffic or train a multi-step driving policy.',
            )
    const src = specimen.source
    $('[data-practice-controls]').hidden = src?.kind !== 'practice' || (mode === 'unsupervised' && !groups)
    $('[data-lesson-practice]').setAttribute('aria-pressed', String(src?.kind === 'practice'))
    root.querySelectorAll('[data-practice-scene]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.practiceScene === src?.sceneMode))
      button.disabled = busy || !!pending || !!review
    })
    $('[data-lesson-source]').textContent =
      src?.kind === 'practice'
        ? t('ภาพจากกล้องสาธารณะ', 'Public-camera footage', '公共摄像头画面')
        : src?.kind === 'still' || src?.kind === 'photo'
          ? t(
              'ภาพนิ่ง — เปลี่ยนกล้องเพื่อให้เห็นความต่าง',
              'Still image — change source for varied examples',
            )
          : src
            ? t('วิดีโอ / ภาพเคลื่อนไหว', 'Moving video')
            : t('ยังไม่มีภาพ', 'No source')
    $('[data-lesson-rewards]').textContent = t(
      `ให้คะแนนแล้ว ${rounds} ครั้ง · เครื่องยังลองอีกทางเป็นระยะ`,
      `Rated ${count(rounds, "choice")} · it still explores the other action sometimes`,
    )
    $('[data-lesson-action]').textContent = pending
      ? t(
          `ภาพค้างเพื่อให้คะแนน: ${actionLabel(pending.action, t)} · ${pending.exploring ? 'กำลังลอง' : 'ใช้รางวัลที่ผ่านมา'}`,
          `Frame held for feedback: ${actionLabel(pending.action, t)} · ${pending.exploring ? 'exploring' : 'using earlier rewards'}`,
        )
      : t(
          'กดลองเลือกการกระทำ แล้วให้คะแนนภาพนั้น',
          'Press Try an action, then rate that frame.',
        )
    const held = $('[data-lesson-held]')
    held.hidden = !pending
    if (review && pending) {
      const g = held.getContext('2d')
      g.clearRect(0, 0, 224, 126)
      reviewingSource.drawTo(g, 224, 126)
    }
    paintResult()
  }
  function paintSamples() {
    const el = $('[data-lesson-samples]')
    el.replaceChildren()
    for (let y = 0; y < 2; y++) {
      const samples = labels.filter(sample => sample.y === y)
      if (!samples.length) continue
      const group = document.createElement('div')
      const caption = document.createElement('p')
      caption.className = 'micro'
      caption.textContent = t('ภาพที่คุณตั้งชื่อ: ', 'Your examples: ') + names[y]
      const strip = document.createElement('div')
      strip.className = 'lesson-sample-strip'
      for (const sample of samples.slice(-3)) {
        sample.thumb.setAttribute('role', 'img')
        sample.thumb.setAttribute('aria-label', t('ตัวอย่างที่คุณตั้งชื่อว่า ', 'Example you labelled ') + names[y])
        strip.append(sample.thumb)
      }
      const undo = document.createElement('button')
      undo.type = 'button'
      undo.className = 'btn'
      undo.textContent = t('ลบภาพล่าสุด: ', 'Undo last: ') + names[y]
      undo.disabled = busy || !!review
      undo.addEventListener('click', () => {
        job++
        labels.splice(labels.lastIndexOf(samples.at(-1)), 1)
        tests = []; lastTest = null
        learned = false
        prediction = null
        status('ลบภาพล่าสุดแล้ว ตรวจตัวอย่าง แล้วกดเรียนเมื่อพร้อม', 'Last example removed. Check your examples, then Learn when ready.')
        paint()
      })
      group.append(caption, strip, undo)
      el.append(group)
    }
  }
  function paintResult() {
    let text = t('ยังไม่ได้สอน', 'No answer yet'),
      explain = t(
        mode === 'supervised' ? 'เพิ่มตัวอย่างด้วยปุ่มสอน กดเรียน แล้วคำทายจะปรากฏตรงนี้' : mode === 'unsupervised' ? 'กดเก็บภาพ แล้วกลุ่มที่พบจะปรากฏตรงนี้' : 'กดลองทำ แล้วให้คะแนนการกระทำที่แสดงตรงนี้',
        mode === 'supervised' ? 'Add examples with the buttons. After Learn, its guess appears here.' : mode === 'unsupervised' ? 'Collect frames, then its group will appear here.' : 'Press Try an action, then rate the action shown here.',
      )
    if (testPending) {
      text = names[testPending.guess]
      explain = t('ภาพทดสอบค้างไว้ เลือกคำตอบจริง ยังไม่เพิ่มเป็นตัวอย่างสอน', 'Test frame held. Choose the true answer; this is not a training example.', '测试画面已暂停。请选择真实答案；它尚未作为训练样本。')
    } else if (review && lastTest && mode === 'supervised') {
      text = names[lastTest.guess]
      explain = t('คำตอบที่คุณตรวจ: ', 'Your checked answer: ', '你核对的答案：') + (lastTest.truth === null ? t('ดูไม่ออก', 'Cannot tell', '无法判断') : names[lastTest.truth])
    } else if (review && pending) {
      text = actionLabel(pending.action, t)
      explain = t(
        'ภาพนี้ค้างไว้เพื่อให้คะแนนการกระทำ ไม่ใช่ผลตรวจนับรถ',
        'This frame is held so you can rate its action. This is not a vehicle count.',
      )
    } else if (prediction && prediction.mode === mode) {
      text = prediction.text
      explain = prediction.explain
    }
    $('[data-lesson-result]').textContent = text
    $('[data-lesson-explain]').textContent = explain
    $('[data-lesson-explain]').hidden = !review && !prediction
  }
  function cancel() {
    job++
    collecting = false
    if (watching) watchClip?.setScene('busy')
    watching = false
    savingGroup = null
    busy = false
    pending = null
    testPending = null
    review = null
    paint()
  }
  specimen.on(() => {
    cancel()
    lastResult = ''
    prediction = null
    status(
      'ภาพเปลี่ยนแล้ว สิ่งที่เรียนยังอยู่ ลองดูผลกับภาพใหม่นี้',
      'Source changed. Learning is kept so you can test on this new view.',
    )
    paint()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && collecting) {
      cancel()
      status(
        'หยุดเก็บภาพเมื่อซ่อนแท็บ กดเริ่มใหม่เมื่อพร้อม',
        'Collection stopped while the tab was hidden. Start again when ready.',
      )
    }
  })
  root.querySelectorAll('[data-method]').forEach((b) =>
    b.addEventListener('click', () => {
      cancel()
      mode = b.dataset.method
      prediction = null
      status(
        'เลือกวิธีแล้ว ทำตามขั้นข้างจอ',
        'Method selected. Follow the next step beside the screen.',
      )
      paint()
    }),
  )
  root.querySelectorAll('[data-practice-scene]').forEach(button => button.addEventListener('click', () => {
    const source = specimen.source
    if (source?.kind !== 'practice' || busy || pending) return
    source.setScene(button.dataset.practiceScene)
    job++
    prediction = null
    lastResult = ''
    paint()
  }))
  $('[data-lesson-practice]').addEventListener('click', () => {
    const clip = practiceVideo()
    clip.setScene('busy')
    specimen.useLocal(clip)
  })
  $('[data-lesson-camera]').addEventListener('click', () => {
    specimen.next()
  })
  $('[data-lesson-file]').addEventListener('change', async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    status('กำลังเปิดวิดีโอในเครื่อง…', 'Opening your video locally…')
    try {
      await specimen.useVideo(file)
    } catch {
      status(
        'เปิดวิดีโอไม่ได้ ลองไฟล์อื่น',
        'Could not open that clip. Try another file.',
      )
    }
  })
  async function read(report = status) {
    const c = snapshot(specimen.source)
    if (!c) throw Error('No frame')
    report(
      isLoaded() ? 'กำลังอ่านภาพ…' : 'กำลังโหลดโมเดล 14 MB ครั้งแรก… ภาพที่เลือกถูกเก็บไว้แล้ว',
      isLoaded() ? 'Reading the frame…' : 'Loading the 14 MB model for first use… Your chosen frame is already held.',
      isLoaded() ? '正在读取图片…' : '首次使用，正在加载 14 MB 的模型…选好的图片已经保留。',
    )
    const key = frameKey(c.getContext('2d').getImageData(0, 0, c.width, c.height))
    const source = sourceIdentity(specimen.source)
    return { x: await embed(c), thumb: shrink(c), canvas: c, key, source }
  }
  // One press fills both groups from the practice clip, then learns, so the
  // first answer comes before any work. The clip's scene is the label.
  $('[data-lesson-watch]').addEventListener('click', async () => {
    const clip = specimen.source
    if (busy || clip?.kind !== 'practice' || labels.length) return
    const hadFocus = document.activeElement === $('[data-lesson-watch]')
    watchClip = clip
    const ticket = ++job
    busy = true
    watching = true
    learned = false
    prediction = null
    paint()
    try {
      for (const y of [0, 1]) {
        clip.setScene(y ? 'quiet' : 'busy')
        for (let tries = 0; labels.filter((s) => s.y === y).length < 3; tries++) {
          if (tries > 20) throw Error('No new frame')
          // A hidden tab stops the clip; wait for it instead of giving up.
          do {
            clip.step()
            await new Promise((r) => setTimeout(r, 550))
            if (ticket !== job) return
          } while (document.hidden)
          const n = Math.min(labels.length + 1, 6)
          status(
            isLoaded() ? `กำลังดูภาพที่ ${n} จาก 6` : 'กำลังโหลดโมเดล 14 MB ครั้งแรก…',
            isLoaded() ? `Looking at picture ${n} of 6` : 'Loading the 14 MB model for first use…',
            isLoaded() ? `正在看第 ${n} 张，共 6 张` : '首次使用，正在加载 14 MB 的模型…',
          )
          const sample = await read(() => {})
          if (ticket !== job) return
          if (!labels.some((s) => s.key === sample.key)) labels.push({ ...sample, y })
          paint()
        }
      }
      learned = true
      tests = []
      lastTest = null
      lastResult = ''
      clip.setScene('auto')
      status(
        'เก็บภาพรถแน่น 3 ภาพ ถนนโล่ง 3 ภาพ พร้อมคำตอบ แล้วเรียนแล้ว ดูคำตอบเปลี่ยนตามวิดีโอ',
        'It saved 3 busy and 3 quiet pictures with their answers, and learned. Watch the answer change with the video.',
        '它保存了 3 张繁忙和 3 张清静的图片及答案，并学会了。看答案随视频变化。',
      )
    } catch {
      if (ticket === job) {
        clip.setScene('busy')
        status(
          'อ่านภาพไม่สำเร็จ ลองกดอีกครั้ง',
          'Could not read the pictures. Press it again.',
          '无法读取图片，请再按一次。',
        )
      }
    } finally {
      if (ticket === job) {
        busy = false
        watching = false
        paint()
        // The button leaves when the lesson is learned; keep the keyboard nearby.
        if (hadFocus && learned) $('[data-lesson-test]').focus({ preventScroll: true })
      }
    }
  })
  root.querySelectorAll('[data-label-frame]').forEach((b) =>
    b.addEventListener('click', async () => {
      if (busy) return
      const y = Number(b.dataset.labelFrame),
        ticket = ++job
      savingGroup = y
      busy = true
      paint()
      try {
        const sample = await read()
        if (ticket !== job) return
        if (labels.some(s => s.key === sample.key)) {
          status('เก็บภาพนี้แล้ว รอภาพเปลี่ยนหรือเลือกอีกฉาก', 'This picture is already saved. Wait for a new frame or choose another scene.')
          return
        }
        labels.push({ ...sample, y })
        specimen.source?.step?.()
        tests = []; lastTest = null
        learned = false
        prediction = null
        status(
          'บันทึกภาพแล้ว ทำตามขั้นตอนถัดไปด้านบน',
          'Picture saved. Follow the next numbered step above.',
          '图片已保存。请按上方的下一步操作。',
        )
      } catch {
        status(
          'อ่านภาพไม่สำเร็จ ลองอีกครั้งหรือเปลี่ยนวิดีโอ',
          'Could not read the frame. Retry or change video.',
        )
      } finally {
        if (ticket === job) {
          savingGroup = null
          busy = false
          paint()
        }
      }
    }),
  )
  $('[data-lesson-learn]').addEventListener('click', () => {
    if (busy || testPending || [0, 1].some(y => labels.filter(s => s.y === y).length < 3)) return
    learned = true
    tests = []; lastTest = null
    lastResult = ''
    status(
      'เรียนแล้ว ดูคำตอบบนวิดีโอ ลองเฟรมใหม่ที่ไม่ได้เก็บ',
      'Learned. Watch the video answer. Test on frames you did not collect.',
    )
    paint()
  })
  function paintTest() {
    const panel = $('[data-lesson-test-panel]')
    panel.hidden = mode !== 'supervised' || !learned
    $('[data-lesson-test]').disabled = !sourceReady || !learned || busy || !!testPending || tests.length >= 100
    $('[data-test-review]').hidden = !testPending
    const picture = $('[data-test-view]')
    picture.hidden = !review || mode !== 'supervised'
    if (!picture.hidden) { const g = picture.getContext('2d'); g.clearRect(0, 0, picture.width, picture.height); g.drawImage(review, 0, 0, picture.width, picture.height) }
    $('[data-test-live]').hidden = !review || !!pending || !!testPending
    $('[data-test-correct]').hidden = !review || !lastTest || lastTest.truth === null || !!testPending
    for (const b of root.querySelectorAll('[data-test-label]')) b.textContent = names[Number(b.dataset.testLabel)]
    const result = testSummary(tests)
    $('[data-test-summary]').textContent = result.assessed
      ? t(`ทายตรง ${result.correct}/${result.assessed} ภาพที่คุณตรวจ · ไม่แน่ใจ ${result.unsure} · เป็นผลทดสอบของโมเดลรอบนี้เท่านั้น`, `Matched ${result.correct}/${result.assessed} pictures you checked · unsure ${result.unsure} · this model revision only`, `你检查的图片中匹配 ${result.correct}/${result.assessed} 张 · 不确定 ${result.unsure} 张 · 仅适用于本轮模型`)
      : t('ยังไม่มีภาพทดสอบที่ตรวจคำตอบ ไม่ใช่คะแนน 0%', 'No checked test pictures yet. This is not a score of 0%.', '尚无已核对的测试图，这并不表示得分为 0%。')
  }
  $('[data-lesson-test]').addEventListener('click', async () => {
    if (!learned || busy || testPending) return
    const ticket = ++job
    busy = true; paint()
    try {
      const sample = await read()
      if (ticket !== job) return
      const eligibility = testEligibility(sample.key, labels, tests)
      if (eligibility !== 'new') {
        status('ภาพนี้เคยใช้แล้ว รอภาพใหม่หรือเปลี่ยนกล้อง แล้วลองอีกครั้ง', 'This picture has already been used. Wait for a new frame or change camera, then retry.')
        return
      }
      const guess = classify(labels, sample.x)
      testPending = { ...sample, guess: guess.y, truth: null }
      review = sample.canvas
      const sameSource = labels.some(s => s.source.id === sample.source.id)
      status('ค้างภาพทดสอบแล้ว เลือกคำตอบจริง ภาพต่างเฟรมจากกล้องเดิมอาจคล้ายกันมาก', sameSource ? 'New frame, same training source. This does not test transfer to another camera. Choose the true answer.' : 'This picture was not saved in training. Choose the true answer. This checks this picture, not general accuracy.')
    } catch { if (ticket === job) status('อ่านภาพทดสอบไม่ได้ ลองอีกครั้ง', 'Could not read a test frame. Try again.') }
    finally { if (ticket === job) { busy = false; paint() } }
  })
  function judgeTest(truth) {
    if (!testPending) return
    lastTest = { ...testPending, truth }
    tests.push({ key: lastTest.key, guess: lastTest.guess, truth })
    testPending = null
    status('บันทึกผลทดสอบแล้ว ยังไม่เปลี่ยนตัวอย่างสอน ถ้าต้องการสอนเพิ่ม ให้กดใช้คำตอบนี้สอน', 'Test recorded. Training examples are unchanged. Use “Teach this answer” only if you want to add it.')
    paint()
  }
  root.querySelectorAll('[data-test-label]').forEach(b => b.addEventListener('click', () => judgeTest(Number(b.dataset.testLabel))))
  $('[data-test-unsure]').addEventListener('click', () => judgeTest(null))
  $('[data-test-live]').addEventListener('click', () => { review = null; prediction = null; lastResult = ''; paint() })
  $('[data-test-correct]').addEventListener('click', () => {
    if (!lastTest || lastTest.truth === null || busy) return
    if (labels.filter(s => s.y === lastTest.truth).length >= 30) { status('กลุ่มนี้เต็มแล้ว ลบตัวอย่างก่อนเพิ่ม', 'This group is full. Remove an example before adding another.'); return }
    labels.push({ ...lastTest, y: lastTest.truth })
    learned = false; tests = []; lastTest = null; review = null; prediction = null
    status('เพิ่มคำตอบนี้เป็นตัวอย่างแล้ว กดเรียนใหม่ ผลทดสอบเดิมถูกล้างเพราะโมเดลเปลี่ยน', 'Answer added as a training example. Learn again. Earlier test results were cleared because the model changes.')
    paint()
  })
  /**
   * One picture, three answers.
   *
   * The room used to teach each method on its own, so the difference between
   * them was left for the reader to work out. Here the same frame goes to all
   * three learners at once: the supervised one answers in a word you named,
   * the unsupervised one in a group name it chose, and the reinforcement one
   * with an action rather than a label at all.
   *
   * The words themselves live in `three-ways.js`, which holds no DOM — that is
   * what lets the comparison be checked without a browser.
   */
  function paintThreeWays() {
    const state = threeWayState({
      labels,
      learned,
      groups,
      feedback,
      rounds,
      ask: lastAsk,
      names,
      t,
    })
    root.querySelectorAll('.three-way').forEach((card) => {
      const row = state[card.dataset.way]
      if (!row) return
      const answer = card.querySelector('[data-way-answer]')
      const need = card.querySelector('[data-way-need]')
      if (answer.textContent !== row.answer) answer.textContent = row.answer
      if (need.textContent !== row.need) need.textContent = row.need
    })
  }

  $('[data-three-ask]').addEventListener('click', async () => {
    if (busy) return
    const ticket = ++askJob
    busy = true
    paint()
    try {
      const sample = await read(comparisonStatus)
      if (ticket !== askJob) return
      lastAsk = sample
      const view = $('[data-three-view]')
      view.hidden = false
      // The full frame, not the 96px strip thumbnail: the picture in the card
      // has to be the picture the machine saw, not a blurred copy of it.
      view.getContext('2d').drawImage(sample.canvas, 0, 0, view.width, view.height)
      comparisonStatus(
        'ถามทั้งสามแล้ว — ดูว่าคำตอบต่างกันยังไง',
        'Asked all three. Watch how the answers differ.',
      )
    } catch {
      if (ticket === askJob) comparisonStatus('อ่านภาพไม่สำเร็จ ลองอีกครั้ง', 'Could not read the frame. Try again.')
    } finally {
      if (ticket === askJob) {
        busy = false
        paint()
      }
    }
  })

  function paintGroups() {
    const el = $('[data-lesson-groups]')
    el.replaceChildren()
    if (!groups) return
    for (let y = 0; y < 2; y++) {
      const group = document.createElement('div'),
        title = document.createElement('strong')
      title.textContent = t(
        `กลุ่ม ${y + 1} · ${groups.groups.filter((v) => v === y).length} ภาพ`,
        `Group ${y + 1} · ${count(groups.groups.filter((v) => v === y).length, "frame")}`,
      )
      group.append(title)
      frames
        .filter((_, i) => groups.groups[i] === y)
        .slice(0, 4)
        .forEach((s) => group.append(s.thumb))
      el.append(group)
    }
  }
  $('[data-lesson-collect]').addEventListener('click', async () => {
    if (busy) return
    if (!specimen.source?.moving) {
      status(
        'ภาพนี้ไม่เคลื่อนไหว เลือกวิดีโอฝึกหรือวิดีโอของคุณก่อน',
        'This source is still. Choose the practice video or your own clip first.',
      )
      return
    }
    if (specimen.source.kind === 'practice') specimen.source.setScene('auto')
    const ticket = ++job
    busy = true
    collecting = true
    frames = []
    groups = null
    prediction = null
    paint()
    paintGroups()
    try {
      for (let i = 0; i < 24; i++) {
        if (ticket !== job) return
        if (document.hidden || !visible) throw Error('Paused')
        const sample = await read()
        if (ticket !== job) return
        frames.push(sample)
        status(
          `เก็บภาพ ${i + 1} / 24 — ไม่ต้องตั้งชื่อ`,
          `Collecting ${i + 1} / 24 frames — no labels needed`,
        )
        if (i < 23) await new Promise((r) => setTimeout(r, 1000))
      }
      groups = cluster(frames.map((s) => s.x))
      status(
        groups
          ? 'หากลุ่มแล้ว ดูภาพตัวอย่าง และติดตามกลุ่มบนวิดีโอ'
          : 'ภาพคล้ายกันเกินไป ลองวิดีโอที่เปลี่ยนชัดกว่านี้',
        groups
          ? 'Groups found. Inspect their examples and watch the live group.'
          : 'Frames are too similar. Try a video with clearer changes.',
      )
      paintGroups()
      lastResult = ''
    } catch {
      if (ticket === job)
        status(
          'หยุดเก็บภาพ ลองใหม่เมื่อจอแสดงอยู่และวิดีโอพร้อม',
          'Collection stopped. Try again with this screen visible and a ready video.',
        )
    } finally {
      if (ticket === job) {
        busy = false
        collecting = false
        paint()
      }
    }
  })
  $('[data-lesson-act]').addEventListener('click', async () => {
    if (busy || pending) return
    const ticket = job
    busy = true
    paint()
    try {
      const sample = await read()
      if (ticket !== job) return
      pending = { ...sample, ...policy(feedback, sample.x, rounds) }
      review = sample.canvas
      status(
        'ให้คะแนนการกระทำกับภาพที่ค้างอยู่นี้',
        'Rate the action for this held frame.',
      )
    } catch {
      status('อ่านภาพไม่ได้ ลองใหม่', 'Could not read the frame. Retry.')
    } finally {
      if (ticket === job) {
        busy = false
        paint()
      }
    }
  })
  root.querySelectorAll('[data-reward]').forEach((b) =>
    b.addEventListener('click', () => {
      if (!pending) return
      rounds++
      feedback.push({
        x: pending.x,
        action: pending.action,
        reward: Number(b.dataset.reward),
      })
      if (feedback.length > 60) feedback.shift()
      pending = null
      review = null
      lastResult = ''
      status(
        'จำรางวัลแล้ว ลองเฟรมใหม่ จะเห็นการเลือกเปลี่ยนไปตามคะแนน',
        'Reward remembered. Try a new frame to see its choices respond to feedback.',
      )
      paint()
    }),
  )
  $('[data-lesson-reset]').addEventListener('click', () => {
    cancel()
    if (mode === 'supervised') {
      labels = []
      tests = []; lastTest = null
      learned = false
      const fresh = [t('ถนนรถแน่น', 'Busy road', '繁忙道路'), t('ถนนโล่ง', 'Quiet road', '清静道路')]
      root.querySelectorAll('[data-lesson-name]').forEach((el, i) => {
        el.value = names[i] = fresh[i]
        named[i] = false
      })
    } else if (mode === 'unsupervised') {
      frames = []
      groups = null
      paintGroups()
    } else {
      feedback = []
      rounds = 0
    }
    prediction = null
    status(
      'ล้างวิธีนี้แล้ว วิดีโอยังเล่นอยู่',
      'This method was cleared. The video keeps playing.',
    )
    paint()
  })
  async function tick() {
    if (stopped) return
    const cycle = lifecycle
    try {
      const src = specimen.source
      if (!!src?.ready !== sourceReady) paint()
      const ready =
          mode === 'supervised'
            ? learned
            : mode === 'unsupervised'
              ? groups
              : feedback.length
      if (
        ready &&
        !busy &&
        !isBusy() &&
        !document.hidden &&
        visible &&
        !review &&
        src?.ready
      ) {
        const key = src.moving ? '' : `${src.frameAt}:${job}:${mode}`
        if (src.moving || key !== lastResult) {
          const ticket = job,
            m = mode,
            x = await embed(snapshot(src))
          if (ticket === job && m === mode) {
            lastResult = key
            let text, explain
            if (m === 'supervised') {
              const result = classify(labels, x)
              text = names[result.y]
              explain = t(
                `เพื่อนบ้านโหวต ${Math.round(result.score * 100)}% — อาจผิดได้`,
                `Neighbour vote ${Math.round(result.score * 100)}% — it can still be wrong`,
              )
            } else if (m === 'unsupervised') {
              text = t(
                `คล้ายกลุ่ม ${groupOf(groups.centres, x) + 1}`,
                `Looks like group ${groupOf(groups.centres, x) + 1}`,
              )
              explain = t(
                'ไม่มีชื่อคำตอบ เครื่องรู้แค่ความคล้ายของภาพ',
                'No answer names. It learned visual similarity only.',
              )
            } else {
              const result = policy(feedback, x, rounds)
              text = actionLabel(result.action, t)
              explain = t(
                'ข้อเสนอจากรางวัลที่ผ่านมา กดลองเพื่อให้คะแนนอีกครั้ง',
                'Suggested from earlier rewards. Press Try an action to rate another choice.',
              )
            }
            prediction = { mode: m, text, explain }
            paintResult()
          }
        }
      }
    } catch {
      /* keep last answer if a frame drops */
    }
    if (!stopped && cycle === lifecycle) timer = setTimeout(tick, 750)
  }
  onLang(() => {
    if (statusText) status(...statusText)
    if (comparisonText) comparisonStatus(...comparisonText)
    for (let i = 0; i < 2; i++)
      if (!named[i]) {
        names[i] = i ? t('ถนนโล่ง', 'Quiet road', '清静道路') : t('ถนนรถแน่น', 'Busy road', '繁忙道路')
        root.querySelector(`[data-lesson-name="${i}"]`).value = names[i]
      }
    prediction = null
    lastResult = ''
    paint()
    paintGroups()
  })
  function startPractice() {
    const clip = practiceVideo()
    clip.setScene(practiceScene)
    specimen.useLocal(clip)
  }

  window.addEventListener('pagehide', (event) => {
    stopped = true
    lifecycle++
    askJob++
    clearTimeout(timer)
    lens.stop()
    observer.disconnect()
    cancel()
    const source = specimen.source
    if (source?.kind === 'practice') practiceScene = source.sceneMode
    // Cached pages keep their controls and examples, but never their media.
    if (event.persisted) specimen.useLocal(null)
    else specimen.close()
  })

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || !stopped) return
    stopped = false
    startPractice()
    lens = startLens()
    observer.observe(root)
    tick()
  })

  startPractice()
  statusText = null
  $('[data-lesson-status]').textContent = ''
  paint()
  tick()
}
