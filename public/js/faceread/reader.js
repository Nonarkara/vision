// Reads the visitor's own face, a frame at a time: nothing is uploaded, stored
// or compared with anyone. Call `look(source)` as often as you like; it works
// on one frame at a time and keeps the last answer.

import { guessAge, loadAgeNet } from './age.js?v=1.36.0'
import { faceBox, hair, glasses, HAIR } from './traits.js?v=1.36.0'

const WIDTH = 480

export function createReader({ onChange }) {
  let worker = null, busy = false, last = 0, asked = 0, frame = null
  const state = { phase: 'loading', result: null }
  const fail = (message) => { state.phase = 'error'; state.message = message; state.result = null; onChange(state) }

  worker = new Worker('/js/faceread/worker.js?v=1.36.0')
  worker.onerror = () => fail('worker')
  worker.onmessage = async ({ data }) => {
    if (!worker) return
    if (data.type === 'error') return fail(data.message)
    if (data.type === 'ready') {
      try { await loadAgeNet() } catch (e) { return fail(e.message) }
      if (!worker) return
      state.phase = 'looking'
      return onChange(state)
    }
    try { await take(data) } catch (e) { fail(e.message) } finally { busy = false }
  }
  worker.postMessage({ type: 'load' })

  async function take({ id, points, mask, width, height }) {
    if (id !== asked) return
    if (!points) { state.phase = 'nobody'; state.result = null; return onChange(state) }
    const ctx = frame.getContext('2d', { willReadFrequently: true })
    const rgba = ctx.getImageData(0, 0, width, height).data
    const box = faceBox(points, width, height)

    const crop = document.createElement('canvas')
    crop.width = Math.max(1, Math.round(box.w)); crop.height = Math.max(1, Math.round(box.h))
    crop.getContext('2d').drawImage(frame, box.x, box.y, box.w, box.h, 0, 0, crop.width, crop.height)
    const years = await guessAge(crop)
    if (!worker || id !== asked) return

    // Guesses jitter from frame to frame; average the last few.
    const before = state.result
    const age = before ? before.age * 0.7 + years.age * 0.3 : years.age
    const male = before ? before.male * 0.7 + years.male * 0.3 : years.male

    // The hair, painted on its own sheet so the page can lay it over the face.
    const tint = document.createElement('canvas')
    tint.width = width; tint.height = height
    const paint = tint.getContext('2d').createImageData(width, height)
    for (let i = 0; i < mask.length; i++) if (mask[i] === HAIR) paint.data.set([235, 83, 36, 120], i * 4)
    tint.getContext('2d').putImageData(paint, 0, 0)

    state.phase = 'seen'
    state.result = {
      age, male, tint,
      box: { x: box.x / width, y: box.y / height, w: box.w / width, h: box.h / height },
      hair: hair(mask, rgba, width, height, box),
      glasses: glasses(mask, rgba, width, height, points, box),
    }
    onChange(state)
  }

  return {
    state,
    async look(source) {
      if (!worker || busy || state.phase === 'loading' || state.phase === 'error') return
      if (performance.now() - last < 900) return
      busy = true; last = performance.now()
      try {
        const from = source.canvas(WIDTH) // already mirrored, like the picture on screen
        frame = document.createElement('canvas')
        frame.width = from.width; frame.height = from.height
        frame.getContext('2d', { willReadFrequently: true }).drawImage(from, 0, 0)
        const bitmap = await createImageBitmap(frame)
        if (!worker) return bitmap.close()
        worker.postMessage({ type: 'frame', id: ++asked, bitmap }, [bitmap])
      } catch (e) { busy = false; fail(e.message) }
    },
    /** A new picture: forget the old face. */
    forget() { asked++; busy = false; state.result = null; if (state.phase !== 'loading' && state.phase !== 'error') state.phase = 'looking' },
    stop() { worker?.terminate(); worker = null; state.result = null },
  }
}
