// The specimen: the one picture a page is currently studying. A page opens
// one source and every bench on it reads from that, so ten lenses cost one
// stream. The bar that controls it always names the camera and its owner.

import { loadCatalog, pickReadable, camName, sourceName, shuffle, isReadable } from './catalog.js?v=1.36.0'
import { openCamera, openWebcam, openPhoto, openLocalVideo, SourceError, canUseWebcam, countWebcams } from './source.js?v=1.36.0'
import { t, bi, esc, onLang } from './i18n.js?v=1.36.0'
import { assessPixels } from '../cv/quality.js?v=1.36.0'
import { toast } from './site.js?v=1.36.0'

const STILL_REFRESH_MS = 20_000
const LAST_CAMERA = 'vision.camera'
// A cold open used to try cameras one at a time, and a silent video waits 8s
// before the next one even starts. Three at once, and the last camera that
// answered is in the first batch.
export const PROBE_PARALLEL = 3
export const PROBE_ATTEMPTS = 6
const PROBE_VIDEO_MS = 8_000

function rememberedId() {
  try { return sessionStorage.getItem(LAST_CAMERA) || '' } catch { return '' }
}

function remember(cam) {
  try { if (cam?.id) sessionStorage.setItem(LAST_CAMERA, cam.id) } catch { /* private mode */ }
}

/** First camera that opens. The rest are aborted and closed. */
export async function probeCameras(cams, openOne) {
  if (!cams.length) return null
  const controllers = cams.map(() => new AbortController())
  let won = false
  const jobs = cams.map((cam, i) => openOne(cam, controllers[i].signal).then((src) => {
    if (!src) return null
    if (won) { src.close?.(); return null }
    won = true
    for (let j = 0; j < controllers.length; j++) if (j !== i) controllers[j].abort()
    return { cam, src }
  }).catch(() => null))
  return (await Promise.all(jobs)).find(Boolean) ?? null
}

/** Two looks at a video, seconds apart, with nothing changed between them. */
export function isFrozen(a, b) {
  let changed = 0
  for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) > 3) changed++
  return changed < a.length / 4 * .001
}

export function createSpecimen({ bar = null, prefer = 'video', refreshStills = true } = {}) {
  let source = null
  let cams = []
  let queue = []
  let refreshTimer = null
  let frozen = false
  let searching = null
  let request = 0
  const barSize = bar?.classList.contains('specimen-bar') && 'ResizeObserver' in window
    ? new ResizeObserver(() => document.documentElement.style.setProperty('--specimen-height', `${bar.getBoundingClientRect().height}px`)) : null
  barSize?.observe(bar)
  const listeners = new Set()
  const errorListeners = new Set()

  function emit() {
    for (const fn of listeners) fn(source)
    document.dispatchEvent(new CustomEvent('specimenchange'))
  }

  // A real road is never perfectly still: even an empty one has camera noise.
  // An owner's "picture suspended" card is, so say so rather than teach from it.
  function watchForSign(src) {
    let before = null, looks = 0
    const look = () => {
      if (source !== src || src.closed) return
      let now
      try { now = src.grab(160)?.data.slice() } catch { return }
      if (now && before?.length === now.length) {
        frozen = isFrozen(before, now)
        render()
        if (!frozen || ++looks > 2) return
      }
      before = now
      setTimeout(look, 1500)
    }
    setTimeout(look, 1500)
  }

  function setSource(next, ticket) {
    // A late public-camera response must never override a newer choice.
    if (ticket !== request) { next?.close(); return false }
    source?.close()
    source = next
    if (next?.cam) remember(next.cam)
    if (next && !next.onended) {
      next.onended = () => {
        if (source !== next) return
        status(t('สตรีมนี้ขาดไป กด ↻ เพื่อดูกล้องอื่น', 'This stream dropped — press ↻ for another camera'))
        emit()
      }
    }
    clearInterval(refreshTimer)
    frozen = false
    if (source?.kind === 'video') watchForSign(source)
    if (source?.kind === 'still' && refreshStills) {
      const current = source
      let refreshing = false
      refreshTimer = setInterval(async () => {
        if (document.hidden || refreshing) return
        refreshing = true
        try {
          await current.refresh()
          if (source === current && !current.closed) emit()
        } catch { /* keep the last good frame */ }
        finally { refreshing = false }
      }, STILL_REFRESH_MS)
    }
    render()
    emit()
    return true
  }

  async function ensureCatalog() {
    if (cams.length) return
    const data = await loadCatalog()
    cams = data.cameras
  }

  function nextCandidates() {
    if (!queue.length) {
      const vids = shuffle(cams.filter((c) => c.k === 'video'))
      const stills = pickReadable(cams, 30)
      queue = prefer === 'video' ? [...vids.slice(0, 4), ...stills] : [...stills, ...vids.slice(0, 2)]
    }
    return queue
  }

  function takeCandidates(n) {
    const out = []
    const seen = new Set()
    const push = (cam) => {
      if (!cam || seen.has(cam.id) || !isReadable(cam)) return
      seen.add(cam.id)
      out.push(cam)
    }
    const id = rememberedId()
    if (id) push(cams.find((c) => c.id === id))
    while (out.length < n) {
      const cam = nextCandidates().shift()
      if (!cam) break
      push(cam)
    }
    return out
  }

  /** Open the next camera that actually answers. A few are asked at once. */
  async function next() {
    if (searching === request) return source
    const ticket = ++request
    searching = ticket
    status(t('กำลังหากล้องที่ตอบ…', 'Finding a camera that answers…'))
    try {
      await ensureCatalog()
      const candidates = takeCandidates(PROBE_ATTEMPTS)
      for (let i = 0; i < candidates.length && ticket === request; i += PROBE_PARALLEL) {
        const hit = await probeCameras(candidates.slice(i, i + PROBE_PARALLEL), (cam, signal) => (
          openCamera(cam, { signal, videoTimeout: PROBE_VIDEO_MS }).catch((err) => {
            if (signal?.aborted || err?.en === 'Camera open was cancelled') return null
            throw err
          })
        ))
        if (hit && setSource(hit.src, ticket)) return hit.src
      }
      if (ticket !== request) return null
      status(t('ไม่มีกล้องตอบตอนนี้ ลองใช้กล้องของคุณเองหรือรูปของคุณ', 'No camera is answering right now — try your own camera or a photo'))
      return null
    } catch {
      if (ticket !== request) return null
      status(t('โหลดรายชื่อกล้องไม่ได้', 'Could not load the camera list'))
      return null
    } finally {
      if (searching === ticket) searching = null
    }
  }

  async function useCamera(cam) {
    if (!isReadable(cam)) throw new SourceError('กล้องนี้ระบบอ่านพิกเซลไม่ได้', 'No machine here can read this camera')
    const ticket = ++request
    status(t('กำลังเปิดกล้อง…', 'Opening camera…'))
    try {
      const src = await openCamera(cam)
      return setSource(src, ticket) ? src : null
    } catch (err) {
      // Whatever was showing keeps showing; the bar names it again.
      if (ticket !== request) return null
      if (source) render()
      else status(err instanceof SourceError ? err.text : t('เปิดกล้องนี้ไม่ได้', 'Could not open this camera'))
      throw err
    }
  }

  let facing = 'user'
  let webcamCount = 0

  /** Open the visitor's camera. Resolves to the source, or null with the reason shown in the bar. */
  async function useWebcam(nextFacing = facing) {
    const ticket = ++request
    status(t('กำลังขออนุญาตใช้กล้องของคุณ…', 'Asking for your camera…'))
    // Release the current camera first: phones refuse a second open of the same sensor.
    if (source?.kind === 'webcam') { source.close(); source = null; emit() }
    try {
      const src = await openWebcam({ facing: nextFacing })
      if (ticket !== request) { src.close(); return null }
      facing = nextFacing
      src.onended = () => {
        if (source !== src) return
        status(t('กล้องของคุณหยุดส่งภาพ หรือถูกใช้ที่เครื่องมืออื่นบนหน้านี้ กด “กล้องของฉัน” เพื่อใช้ที่นี่', 'Your camera stopped, or another instrument on this page is using it — press “My camera” to use it here'))
        emit()
      }
      if (!setSource(src, ticket)) return null
      // Device enumeration is optional; a pending browser response must not
      // hold a working camera behind the startup message.
      countWebcams().then((count) => {
        if (source !== src || ticket !== request) return
        webcamCount = count
        render()
      })
      return src
    } catch (err) {
      if (ticket !== request) return null
      const text = err instanceof SourceError ? err.text : t('เปิดกล้องไม่ได้', 'Could not open the camera')
      // Keep showing whatever was on screen; the reason goes in a toast.
      if (source) { render(); toast(text, 10000) }
      status(text)
      for (const fn of errorListeners) fn(text, !!source)
      return null
    }
  }

  /** The toy street from /drive: always there, and no real person in it. */
  async function useToy() {
    const ticket = ++request
    status(t('กำลังเปิดถนนของเล่น…', 'Opening the toy street…', '正在打开玩具街道…'))
    try {
      const { openToyStreet } = await import('../drive/toy-street.js?v=1.36.0')
      if (ticket !== request) return null
      const src = openToyStreet()
      src.onended = () => { if (source === src) setTimeout(() => { if (source === src) useToy() }, 300) }
      return setSource(src, ticket) ? src : null
    } catch {
      // No WebGL2 here: the same street, as a photograph of itself.
      try {
        const res = await fetch('/img/toy-street.jpg')
        const src = await openPhoto(await res.blob())
        src.kind = 'toy'
        return setSource(src, ticket) ? src : null
      } catch {
        if (ticket === request) status(t('เปิดถนนของเล่นไม่ได้ ลองใช้รูปของคุณ', 'Could not open the toy street. Try a photo of your own.', '无法打开玩具街道，请试试自己的照片。'))
        return null
      }
    }
  }

  function flipWebcam() {
    return useWebcam(facing === 'user' ? 'environment' : 'user')
  }

  async function usePhoto(file) {
    const ticket = ++request
    try {
      const src = await openPhoto(file)
      return setSource(src, ticket) ? src : null
    } catch (err) {
      if (ticket !== request) return null
      status(err instanceof SourceError ? err.text : t('เปิดรูปไม่ได้', 'Could not open the picture'))
    }
  }

  function status(text) {
    const el = bar?.querySelector('[data-specimen-name]')
    if (el) el.textContent = text
  }

  function describe() {
    if (!source) return { name: t('เลือกภาพ', 'Choose a picture', '选择画面'), meta: '' }
    if (source.kind === 'webcam') return { name: t('กล้องของคุณ', 'Your camera', '你的摄像头'), meta: t('ภาพอยู่ในเครื่องของคุณเท่านั้น ไม่ถูกส่งไปไหน', 'The picture stays on this device; nothing is sent anywhere', '画面只留在本机，不会发送到任何地方') }
    if (source.kind === 'photo') return { name: t('รูปของคุณ', 'Your photo', '你的照片'), meta: t('เปิดในเครื่องของคุณ ไม่ได้อัปโหลด', 'Opened on this device; not uploaded', '在本机打开，没有上传') }
    if (source.kind === 'toy') return { name: t('ถนนของเล่น', 'Toy street', '玩具街道'), meta: t('ถนนที่เราสร้างขึ้นเอง ไม่มีคนจริงอยู่ในภาพ', 'A street we built. No real person is in it.', '我们搭建的街道，画面里没有真实的人。') }
    if (source.kind === 'practice') return { name: t('ภาพฝึกจากกล้องสาธารณะ', 'Public-camera practice footage', '公共摄像头练习画面'), meta: t('ภาพที่บันทึกไว้ ไม่ใช่ภาพสด · เลือกฉากรถแน่นหรือถนนโล่ง', 'Recorded frames, not live · choose busy or quiet scenes', '已录制的画面，并非直播；可选择繁忙或清静场景') }
    if (source.kind === 'localvideo') return { name: t('วิดีโอของคุณ', 'Your video'), meta: t('เปิดในเครื่อง ไม่อัปโหลด', 'Played locally; not uploaded') }
    const c = source.cam
    const kind = c.k === 'video' ? t('วิดีโอสด', 'live video') : t('ภาพนิ่ง ส่งต่อผ่านหน่วยความจำ', 'still, relayed in memory')
    // c.w comes from the catalogue, which we do not control: web links only.
    // esc() stops it breaking out of the attribute but says nothing about the
    // scheme, so javascript: would still be a live href without this.
    const link = typeof c.w === 'string' && /^https?:\/\//i.test(c.w) ? c.w : ''
    return { name: camName(c), meta: `${t('ภาพจาก', 'Image')}: ${sourceName(c.src)} · ${kind}`, link }
  }

  function render() {
    if (!bar) return
    const d = describe()
    const label = bar.querySelector('[data-specimen-label]')
    if (label) label.textContent = source ? t('กำลังศึกษา', 'Studying', '正在观察') : t('ภาพ', 'Picture', '画面')
    const name = bar.querySelector('[data-specimen-name]')
    const meta = bar.querySelector('[data-specimen-meta]')
    if (name) name.textContent = d.name
    if (meta) meta.innerHTML = esc(d.meta) + (d.link ? ` · <a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(t('ดูที่เจ้าของ', 'view at owner'))} ↗</a>` : '')
    let clue = ''
    if (source?.ready && source.kind !== 'practice' && source.kind !== 'toy') {
      let quality
      try {
        const c = document.createElement('canvas'); c.width = 80; c.height = Math.max(1, Math.round(80 * source.height / source.width))
        const g = c.getContext('2d'); source.drawTo(g, c.width, c.height)
        quality = assessPixels(g.getImageData(0, 0, c.width, c.height))
      } catch { quality = { state: 'unknown' } }
      clue = quality.state === 'dark'
        ? t('ภาพนี้มืดมาก ลองอีกกล้องได้', 'This frame is very dark. You can try another camera.', '此帧很暗，可以试试其他摄像头。')
        : quality.state === 'low-detail'
          ? t('ภาพนี้มีรายละเอียดน้อย อาจเป็นฉากนิ่งหรือภาพเบลอ ไม่ได้แปลว่ากล้องเสีย', 'Little detail in this frame. It may be flat or blurred; this does not prove the camera is broken.', '此帧细节较少，可能平坦或模糊，但不能证明摄像头损坏。')
          : quality.state === 'unknown'
            ? t('ยังประเมินพิกเซลภาพนี้ไม่ได้', 'Cannot assess this frame’s pixels yet.', '暂时无法评估此帧像素。') : ''
    }
    if (frozen && source?.kind === 'video') clue = t('ภาพนี้ไม่ขยับเลย เจ้าของกล้องอาจขึ้นป้ายแทนภาพถนน ลองกล้องอื่น หรือกลับไปที่ถนนของเล่น', 'This picture is not moving. The owner may be showing a sign instead of the road. Try another camera, or go back to the toy street.', '画面完全不动，摄像头主人可能放了一张告示牌。请换一个摄像头，或回到玩具街道。')
    let qualityEl = bar.querySelector('[data-specimen-quality]')
    if (!qualityEl && clue) {
      qualityEl = document.createElement('span'); qualityEl.className = 'micro'; qualityEl.dataset.specimenQuality = ''
      ;(bar.querySelector('.specimen-who') ?? meta?.parentElement ?? bar).append(qualityEl)
    }
    if (qualityEl) { qualityEl.textContent = clue; qualityEl.hidden = !clue }
    const mine = source?.kind === 'webcam'
    bar.querySelector('[data-specimen-toy]')?.setAttribute('aria-pressed', String(source?.kind === 'toy'))
    bar.querySelector('[data-specimen-webcam]')?.setAttribute('aria-pressed', String(mine))
    const flip = bar.querySelector('[data-specimen-flip]')
    if (flip) flip.hidden = !(mine && webcamCount > 1)
  }

  if (bar) {
    bar.querySelector('[data-specimen-next]')?.addEventListener('click', () => next())
    bar.querySelector('[data-specimen-toy]')?.addEventListener('click', () => useToy())
    const cam = bar.querySelector('[data-specimen-webcam]')
    if (cam && !canUseWebcam()) cam.hidden = true
    cam?.addEventListener('click', () => useWebcam())
    bar.querySelector('[data-specimen-flip]')?.addEventListener('click', () => flipWebcam())
    const file = bar.querySelector('[data-specimen-photo]')
    file?.addEventListener('change', () => { if (file.files?.[0]) usePhoto(file.files[0]); file.value = '' })
    onLang(render)
    render()
  }

  return {
    get source() { return source },
    next, useToy, useCamera, useWebcam, flipWebcam, usePhoto,
    async useVideo(file) {
      const ticket = ++request
      try { const src = await openLocalVideo(file); return setSource(src, ticket) ? src : null }
      catch(err) { if(ticket !== request)return null; throw err }
    },
    useLocal(src) { return setSource(src, ++request) },
    on(fn) { listeners.add(fn); return () => listeners.delete(fn) },
    onError(fn) { errorListeners.add(fn); return () => errorListeners.delete(fn) },
    close() { request++; barSize?.disconnect(); clearInterval(refreshTimer); source?.close(); source = null; render(); emit() },
  }
}

/** True when the page was opened as ?source=mine — "start with my own camera". */
export function wantsWebcam() {
  return new URLSearchParams(location.search).get('source') === 'mine' && canUseWebcam()
}

/**
 * Start a page's specimen: the visitor's camera when asked for by URL, the toy
 * street otherwise. A lesson must never depend on whether somebody else's
 * camera is answering today; `real` is for the room that is about real cameras.
 */
export async function startSpecimen(specimen, { real = false } = {}) {
  if (wantsWebcam()) {
    const src = await specimen.useWebcam()
    if (src) return src
  }
  return real ? specimen.next() : specimen.useToy()
}

/** The standard specimen bar markup — controls for choosing what to study. */
export function specimenBarHtml({ toy = true } = {}) {
  return `
  <div class="specimen-bar field-black" data-specimen>
    <div class="specimen-who">
      <span class="label" data-specimen-label>${bi('ภาพ', 'Picture')}</span>
      <strong data-specimen-name>${bi('เลือกภาพ', 'Choose a picture')}</strong>
      <span class="micro" data-specimen-meta></span>
    </div>
    <div class="controls">
      ${toy ? `<button class="btn" type="button" data-specimen-toy aria-pressed="false">${bi('ถนนของเล่น', 'Toy street', '玩具街道')}</button>` : ''}
      <button class="btn" type="button" data-specimen-next>↻ ${toy ? bi('กล้องถนนจริง', 'Real road camera', '真实道路摄像头') : bi('กล้องอื่น', 'Another camera', '换一个摄像头')}</button>
      <button class="btn" type="button" data-specimen-webcam aria-pressed="false">● ${bi('กล้องของฉัน', 'My camera', '我的摄像头')}</button>
      <button class="btn" type="button" data-specimen-flip hidden>⇄ ${bi('สลับกล้อง', 'Switch camera')}</button>
      <label class="btn">${bi('รูปของฉัน', 'My photo', '我的照片')}<input type="file" accept="image/*" class="vh" data-specimen-photo></label>
    </div>
  </div>`
}
