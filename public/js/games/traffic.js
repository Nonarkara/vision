// Game 1 — Count the cars. Traffic runs for twenty seconds; you tap for every
// car that crosses the painted line while the detector counts the same cars
// without telling you. The street is ours, so for once the true number is known
// and nobody has to referee.

import { t, n, onLang } from '../core/i18n.js?v=1.33.0'
import { detect } from '../ml/detector.js?v=1.33.0'
import { createPassing } from '../cv/passing.js?v=1.33.0'
import { drawDetections, IVORY, BLACK } from '../cv/draw.js?v=1.33.0'
import { paint, readyDetector } from './common.js?v=1.33.0'

export const ROUND_S = 20
const OVERTIME_S = 4      // a round may run on a little, so it never ends on a car
const AFTERGLOW_MS = 1500 // taps meant for the last car must not start a new round
const LOOK_EVERY_MS = 60  // a rest between looks, so a phone can still draw
const VEHICLES = new Set([3, 4, 6, 8]) // car, motorcycle, bus, truck
// Measured on this street over 70 seconds and 41 cars: looking at the road
// alone the machine counts 36; looking at the whole picture it misses most. The detector
// shrinks what it is given, so a crop is what makes a distant car big enough.
const MIN_SCORE = 0.25
const ROAD = { x: 0.22, y: 0.38, w: 0.56, h: 0.5 }
const eye = document.createElement('canvas')
eye.width = 640
eye.height = 357

async function detectOnRoad(picture) {
  eye.getContext('2d').drawImage(picture, ROAD.x * picture.width, ROAD.y * picture.height, ROAD.w * picture.width, ROAD.h * picture.height, 0, 0, eye.width, eye.height)
  const { detections } = await detect(eye, { minScore: MIN_SCORE })
  return detections.filter((d) => VEHICLES.has(d.cls))
    .map((d) => ({ ...d, x: ROAD.x + d.x * ROAD.w, y: ROAD.y + d.y * ROAD.h, w: d.w * ROAD.w, h: d.h * ROAD.h }))
}

/** Who was closer to the true number? Pure. */
export function closer(you, machine, truth) {
  const a = Math.abs(you - truth), b = Math.abs(machine - truth)
  return a < b ? 'you' : b < a ? 'machine' : 'tie'
}

export function initTraffic(root) {
  const $ = (sel) => root.querySelector(sel)
  const canvas = $('[data-traffic-canvas]'), stateEl = $('[data-traffic-state]'), sayEl = $('[data-traffic-say]')
  const go = $('[data-traffic-go]'), tap = $('[data-traffic-tap]'), undo = $('[data-traffic-undo]')
  const bar = $('[data-traffic-time]'), rows = $('[data-traffic-rows]'), you = $('[data-traffic-you]')
  let street = null, passing = null, seenBoxes = []
  let phase = 'opening' // opening · ready · loading · counting · done · broken
  let mine = 0, start = 0, base = 0, looking = false, visible = true, result = null, trouble = ''
  let round = 0, finishedAt = -Infinity, interrupted = false
  const calm = matchMedia('(prefers-reduced-motion: reduce)')

  const counting = () => phase === 'counting'

  async function open() {
    phase = 'opening'
    render()
    try {
      const { openToyStreet, BUSY, bridgeView } = await import('../drive/toy-street.js?v=1.33.0')
      street = openToyStreet({ setup: BUSY, viewOf: bridgeView, play: true })
      const [left, right] = street.line
      passing = createPassing({ lineY: () => (left.y + right.y) / 2, minScore: MIN_SCORE })
      // A phone may take the graphics away. Open a new street rather than stop.
      street.onended = () => {
        interrupted = counting() || phase === 'loading'
        round += 1
        street = null
        phase = 'opening'
        render()
        setTimeout(open, 300)
      }
      phase = 'ready'
    } catch {
      phase = 'broken'
      trouble = 'street'
    }
    render()
  }

  function state(text) { stateEl.hidden = !text; stateEl.textContent = text ?? '' }

  function drawLine(ctx, rect) {
    const [a, b] = street.line, k = canvas.width / Math.max(1, canvas.clientWidth)
    const x0 = rect.x + a.x * rect.w, x1 = rect.x + b.x * rect.w, y = rect.y + a.y * rect.h
    ctx.save()
    ctx.lineCap = 'butt'
    for (const [colour, width] of [[BLACK, 9], [IVORY, 5]]) {
      ctx.strokeStyle = colour; ctx.lineWidth = width * k
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke()
    }
    ctx.restore()
  }

  // The street always moves while it is on screen; only the round has a clock.
  function frame() {
    requestAnimationFrame(frame)
    if (!street || !visible || document.hidden || root.hidden) return
    const picture = street.canvas(800)
    const { ctx, rect } = paint(canvas, picture)
    drawLine(ctx, rect)
    // Its boxes would give the answer away, so they appear once you are done.
    if (phase === 'done') drawDetections(ctx, seenBoxes, rect)
    if (counting()) {
      const gone = street.time - start
      bar.value = Math.min(ROUND_S, gone)
      if (gone >= ROUND_S && (!street.lineBusy || gone > ROUND_S + OVERTIME_S)) finish()
    }
    if (counting() || phase === 'done') look()
  }

  let rested = 0
  async function look() {
    if (looking || performance.now() < rested) return
    looking = true
    const from = street, at = street.time
    try {
      const detections = await detectOnRoad(from.canvas(800))
      if (from !== street) return
      passing.update(detections, at)
      seenBoxes = detections
    } catch {
      phase = 'broken'; trouble = 'machine'; render()
    } finally {
      looking = false
      rested = performance.now() + LOOK_EVERY_MS
    }
  }

  async function begin() {
    if (phase !== 'ready' && phase !== 'done') return
    if (performance.now() - finishedAt < AFTERGLOW_MS) return
    const mineRound = ++round
    phase = 'loading'
    interrupted = false
    render()
    try {
      await readyDetector(state)
      // The first look is the slow one. Take it before the clock starts.
      state(t('เครื่องกำลังเตรียมตัว…', 'The machine is getting ready…', '机器正在准备…'))
      await detectOnRoad(street.canvas(800))
    } catch {
      if (mineRound !== round) return
      phase = 'broken'; trouble = 'machine'
      render()
      return
    }
    // Never start with a car already on the line: whose would it be?
    if (mineRound !== round) return
    const patience = performance.now() + 5000
    while (street?.lineBusy && performance.now() < patience) await new Promise((r) => setTimeout(r, 50))
    if (mineRound !== round || !street) return
    mine = 0
    result = null
    passing.reset()
    start = street.time
    base = street.passed
    phase = 'counting'
    render()
    tap.focus({ preventScroll: true })
  }

  function finish() {
    result = { you: mine, machine: passing.count, truth: street.passed - base }
    phase = 'done'
    finishedAt = performance.now()
    render()
    // The answer gets the focus, not the button that would throw it away.
    sayEl.focus({ preventScroll: true })
  }

  function verdict() {
    const { you: a, machine: b, truth } = result
    const who = closer(a, b, truth)
    const head = a === truth && b === truth ? t('ถูกทั้งคู่!', 'Both right!', '你们都对了！')
      : who === 'you' ? t('คุณใกล้กว่า!', 'You were closer!', '你更接近！')
      : who === 'machine' ? t('เครื่องใกล้กว่า!', 'The machine was closer!', '机器更接近！')
      : t('เสมอกัน', 'A tie', '平手')
    const why = b < truth ? t('เครื่องพลาดบางคัน ดูกรอบสีส้ม คันไหนไม่มีกรอบ?', 'The machine missed some. Watch the orange boxes: which cars have none?', '机器漏数了。看橙色框：哪些车没有框？')
      : b > truth ? t('เครื่องนับบางคันซ้ำ ดูกรอบสีส้มที่กระพริบหรือกระโดด', 'The machine counted something twice. Watch for orange boxes that blink or jump.', '机器重复数了。留意闪烁或跳动的橙色框。')
      : t('กรอบสีส้มคือสิ่งที่เครื่องเห็นตอนนี้', 'The orange boxes are what the machine sees right now.', '橙色框就是机器现在看到的。')
    return `${head}\n${why}`
  }

  function render() {
    root.dataset.phase = phase
    // Someone who asked for less motion sees the cars move only while counting.
    if (street) street.held = calm.matches && !counting() && phase !== 'loading'
    const busy = phase === 'opening' || phase === 'loading'
    go.hidden = counting() || phase === 'broken'
    go.disabled = busy
    go.textContent = phase === 'done' ? t('เล่นอีกครั้ง', 'Play again', '再玩一次') : t('เริ่มนับ', 'Start', '开始')
    tap.hidden = undo.hidden = bar.hidden = !counting()
    you.textContent = n(mine)
    undo.disabled = mine === 0
    rows.hidden = !result || phase !== 'done'
    if (result) for (const key of ['you', 'machine', 'truth']) {
      const row = rows.querySelector(`[data-row="${key}"]`), most = Math.max(1, result.you, result.machine, result.truth)
      row.querySelector('output').textContent = n(result[key])
      row.querySelector('progress').max = most
      row.querySelector('progress').value = result[key]
    }
    state(phase === 'opening' ? t('กำลังเปิดถนน…', 'Opening the street…', '正在打开街道…')
      : phase === 'loading' ? stateEl.textContent || t('กำลังโหลด…', 'Loading…', '加载中…') : '')
    sayEl.textContent = phase === 'done' ? verdict()
      : counting() ? t('แตะทุกครั้งที่รถข้ามเส้น (หรือกด Space)', 'Tap each time a car crosses the line, or press Space.', '每当有车越过白线就点一下，或按空格键。')
      : phase === 'broken' ? (trouble === 'street'
        ? t('เบราว์เซอร์นี้เปิดถนนสามมิติไม่ได้ ลองเกม “นับในรูป” แทน', 'This browser cannot open the 3D street. Try “Count a photo” instead.', '这个浏览器打不开三维街道，请试试“数照片”。')
        : t('โหลดเครื่องตรวจจับไม่สำเร็จ ลองโหลดหน้าใหม่', 'The detector did not load. Reload the page to try again.', '识别程序没有加载成功，请刷新页面再试。'))
      : interrupted ? t('ถนนเพิ่งเริ่มใหม่ รอบนั้นเลยหายไป กดเริ่มนับอีกครั้ง', 'The street had to restart, so that round was lost. Press Start to play again.', '街道刚刚重新启动，那一轮没有了。请再按“开始”。')
      : t('รถวิ่ง 20 วินาที นับทุกคันที่ข้ามเส้น เครื่องก็นับอยู่เหมือนกัน', 'Traffic runs for 20 seconds. Count every car that crosses the line. The machine counts too.', '车流持续 20 秒。数一数有多少辆车越过白线，机器也在数。')
  }

  const add = (k) => { if (counting()) { mine = Math.max(0, mine + k); render() } }
  go.addEventListener('click', begin)
  tap.addEventListener('click', () => add(1))
  undo.addEventListener('click', () => { add(-1); tap.focus({ preventScroll: true }) })
  // A click, not a pointerdown: dragging the page past the picture is no car.
  canvas.addEventListener('click', () => add(1))
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || root.hidden || e.target.closest('button, a, summary, input, select')) return
    // Nor should a late Space scroll the answer away.
    if (!counting() && performance.now() - finishedAt >= AFTERGLOW_MS) return
    e.preventDefault()
    if (!e.repeat) add(1)
  })
  new IntersectionObserver((es) => { visible = es.at(-1).isIntersecting }).observe(canvas)
  onLang(render)
  open()
  requestAnimationFrame(frame)
}
