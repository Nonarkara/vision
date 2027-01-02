// The "guess about my face" control on the home page. It appears only for the
// visitor's own camera or photo, never for a road camera, and reads nothing
// until it is pressed.

import { t, onLang } from '../core/i18n.js?v=1.36.0'
import { createReader } from './reader.js?v=1.36.0'

const MINE = ['webcam', 'photo']

const COLOURS = {
  black: ['ดำ', 'black', '黑色'], brown: ['น้ำตาล', 'brown', '棕色'], blonde: ['ทอง', 'blonde', '金色'],
  red: ['แดง', 'red', '红色'], grey: ['เทา', 'grey', '灰色'],
}

function rows(r) {
  const boy = r.male > 0.5
  const sure = Math.round((boy ? r.male : 1 - r.male) * 100)
  const colour = r.hair.colour && t(...COLOURS[r.hair.colour])
  const length = r.hair.length === 'long' ? t('ยาว', 'long', '长发') : t('สั้น', 'short', '短发')
  return [
    [t('คน', 'Human', '人类'), t('ใช่ เจอใบหน้า', 'yes, a face', '是，看到一张脸')],
    [t('อายุ', 'Age', '年龄'), t(`ราว ${Math.round(r.age)} ปี`, `about ${Math.round(r.age)}`, `大约 ${Math.round(r.age)} 岁`)],
    [t('หญิง/ชาย', 'Girl or boy', '男女'), `${boy ? t('ชาย', 'boy / man', '男') : t('หญิง', 'girl / woman', '女')} ${sure}%`],
    [t('แว่น', 'Glasses', '眼镜'), r.glasses.on ? t('น่าจะใส่', 'probably on', '大概戴着') : t('น่าจะไม่ใส่', 'probably none', '大概没戴')],
    [t('ผม', 'Hair', '头发'), r.hair.length === 'little' ? t('สั้นมาก หรือมีอะไรคลุม', 'very short, or covered', '很短，或被遮住') : t(`${length} สี${colour}`, `${length}, ${colour}`, `${colour}${length}`)],
  ]
}

export function mountFaceRead(root) {
  if (!root) return { frame() {}, source() {} }
  const button = root.querySelector('[data-face-go]')
  const status = root.querySelector('[data-face-status]')
  const list = root.querySelector('[data-face-list]')
  let reader = null, current = null, timer = 0
  // Its own clock: the picture stops drawing once scrolled off a phone screen,
  // and the answers below it must keep coming.
  const tick = () => { if (!document.hidden && current?.ready && MINE.includes(current.kind)) reader?.look(current) }

  function paint() {
    button.textContent = reader ? t('หยุดทาย', 'Stop guessing', '停止猜测') : t('ลองทายหน้าฉัน', 'Guess about my face', '猜猜我的脸')
    button.setAttribute('aria-pressed', String(!!reader))
    button.classList.toggle('primary', !reader) // one jasper button at a time
    const phase = reader?.state.phase
    const say = reader && !current ? t('ยังไม่มีภาพจากกล้อง', 'No picture from the camera.', '摄像头没有画面。') : !reader ? t('อายุ แว่น ผม และอีกหน่อย โหลดเพิ่มราว 33 MB ครั้งแรก', 'Age, glasses, hair and more. About 33 MB extra, first time only.', '年龄、眼镜、头发等。首次需另外下载约 33 MB。')
      : phase === 'loading' ? t('กำลังโหลดโครงข่ายสำหรับใบหน้า…', 'Loading the face networks…', '正在加载人脸网络…')
        : phase === 'nobody' ? t('ยังไม่เจอใบหน้า มองกล้องหน่อย', 'No face yet. Look at the camera.', '还没看到脸，看着摄像头。')
          : phase === 'error' ? t('อ่านใบหน้าไม่สำเร็จ ลองกดใหม่', 'The face reading stopped. Press twice to try again.', '人脸读取停止了，按两下再试。')
            : phase === 'looking' ? t('กำลังมอง…', 'Looking…', '正在看…') : ''
    if (status.textContent !== say) status.textContent = say
    const r = current && reader?.state.result
    list.hidden = !r
    if (!r) return
    const html = rows(r)
    list.replaceChildren(...html.map(([k, v]) => {
      const row = document.createElement('div')
      const dt = document.createElement('dt'); dt.textContent = k
      const dd = document.createElement('dd'); dd.textContent = v
      row.append(dt, dd)
      return row
    }))
  }

  // While it reads, the answers are the task: the headline steps back.
  const look = root.closest('.look')
  function stop() { clearInterval(timer); reader?.stop(); reader = null; look?.classList.remove('is-reading'); paint() }
  button.addEventListener('click', () => {
    if (reader) return stop()
    reader = createReader({ onChange: paint })
    timer = setInterval(tick, 300)
    look?.classList.add('is-reading')
    paint()
  })
  onLang(paint)

  return {
    source(src) {
      // A camera that drops is announced still attached, just closed.
      current = src && !src.closed ? src : null
      // No source is a gap, not a choice: switching cameras passes through one.
      if (src) {
        root.hidden = !MINE.includes(src.kind)
        if (root.hidden) return stop()
      }
      reader?.forget()
      paint()
    },
    /** Called after each drawn frame: ask for a reading and lay the last one on top. */
    frame(canvas, rect, src, show) {
      if (!reader || !rect || !MINE.includes(src?.kind)) return
      const r = reader.state.result
      if (!r || !show) return
      const ctx = canvas.getContext('2d')
      ctx.drawImage(r.tint, rect.x, rect.y, rect.w, rect.h)
      const x = rect.x + r.box.x * rect.w, y = rect.y + r.box.y * rect.h
      ctx.strokeStyle = '#eb5324'
      ctx.lineWidth = Math.max(3, canvas.width / 260)
      ctx.strokeRect(x, y, r.box.w * rect.w, r.box.h * rect.h)
      // The two liveliest answers, written by the face itself.
      const tags = rows(r).slice(1, 4).map(([k, v]) => `${k}: ${v}`)
      const dpr = canvas.width / (canvas.clientWidth || canvas.width)
      const size = Math.round(Math.max(13 * dpr, canvas.width / 48))
      ctx.font = `700 ${size}px "IBM Plex Sans Thai", "IBM Plex Sans", sans-serif`
      ctx.textBaseline = 'top'
      const wide = Math.max(...tags.map((s) => ctx.measureText(s).width)) + size
      const tall = tags.length * size * 1.4 + size * 0.6
      // Never over the face: beside it, or else under it, or else above.
      const right = x + r.box.w * rect.w + size * 0.6, left = x - wide - size * 0.6
      let tx = right, ty = Math.max(rect.y, Math.min(y, rect.y + rect.h - tall))
      if (right + wide > rect.x + rect.w) {
        if (left >= rect.x) tx = left
        else {
          tx = Math.max(rect.x, Math.min(x, rect.x + rect.w - wide))
          const under = y + r.box.h * rect.h + size
          ty = under + tall <= rect.y + rect.h ? under : Math.max(rect.y, y - tall - size)
        }
      }
      ctx.fillStyle = '#051230'
      ctx.fillRect(tx, ty, wide, tall)
      ctx.fillStyle = '#ebd3a2'
      tags.forEach((s, i) => ctx.fillText(s, tx + size / 2, ty + size * 0.45 + i * size * 1.4))
      ctx.textBaseline = 'alphabetic'
    },
  }
}
