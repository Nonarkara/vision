// Drawing what the machine sees. One rule: Jasper Red marks a machine
// finding, and every finding carries its words and its number — colour is
// never the only carrier.

import { cocoName } from '../ml/labels.js?v=1.33.0'
import { lang } from '../core/i18n.js?v=1.33.0'

export const JASPER = '#eb5324'
export const GRAY = '#b6bfc1'
export const IVORY = '#ebd3a2'
export const BLACK = '#101010'

/** Size a canvas to its CSS box × device pixel ratio; returns the context. */
export function fitCanvas(canvas) {
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const w = Math.max(1, Math.round(canvas.clientWidth * dpr))
  const h = Math.max(1, Math.round(canvas.clientHeight * dpr))
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingEnabled = true
  return ctx
}

/**
 * Backing-store pixels per CSS pixel, for sizing strokes and type.
 * A canvas with no laid-out box yet would give NaN or Infinity here, and
 * every font string computed from it would be silently dropped — so clamp.
 */
export function canvasScale(canvas) {
  const s = canvas.width / Math.max(1, canvas.clientWidth)
  return Number.isFinite(s) && s > 0 ? s : 1
}

/** Where an ImageData of size (iw, ih) lands when fitted into (w, h). */export function containRect(iw, ih, w, h) {
  const s = Math.min(w / iw, h / ih)
  return { x: (w - iw * s) / 2, y: (h - ih * s) / 2, w: iw * s, h: ih * s }
}

/** Paint an ImageData scaled into a canvas, letterboxed, crisp when enlarged. */
const scratch = typeof document !== 'undefined' ? document.createElement('canvas') : null
export function paintImageData(ctx, img, { smooth = false } = {}) {
  scratch.width = img.width
  scratch.height = img.height
  scratch.getContext('2d').putImageData(img instanceof ImageData ? img : new ImageData(img.data, img.width, img.height), 0, 0)
  const r = containRect(img.width, img.height, ctx.canvas.width, ctx.canvas.height)
  ctx.fillStyle = BLACK
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.imageSmoothingEnabled = smooth
  ctx.drawImage(scratch, r.x, r.y, r.w, r.h)
  ctx.imageSmoothingEnabled = true
  return r
}

/**
 * Where each label goes, always inside the picture and clear of labels already
 * placed: above its box, just inside an edge or below it, from the left corner
 * or the right. In a tight crowd it shrinks to `sw`, the width of the number
 * alone. Boxes come surest first. One that still finds no room keeps its first
 * choice and is marked `crowded`, so it can be drawn under the surer ones.
 * `taken` carries what is already on the picture from one call to the next.
 */
export function placeLabels(boxes, W, H, taken = []) {
  const clear = (a) => !taken.some((o) => a.x < o.x + o.w && a.x + a.w > o.x && a.y < o.y + o.h && a.y + a.h > o.y)
  return boxes.map(({ x, y, w = 0, h, tw, th, sw }) => {
    const tops = [y - th, y, y + h, y + h - th].filter((top) => top >= 0 && top + th <= H)
    if (!tops.length) tops.push(Math.max(0, Math.min(H - th, y)))
    const spots = (width) => tops.flatMap((top) => (w ? [x, x + w - width] : [x])
      .map((left) => ({ x: Math.max(0, Math.min(W - width, left)), y: top, w: width, h: th })))
    const full = spots(tw).find(clear)
    const spot = full ?? (sw ? spots(sw).find(clear) : undefined)
    const at = spot ?? spots(tw)[0]
    taken.push(at) // crowded or not, it is on the picture for whoever comes next
    return { x: at.x, y: at.y, short: !full && !!spot, crowded: !spot }
  })
}

function label(ctx, text, x, y, { fill = JASPER, ink = BLACK, top = null } = {}) {
  const dpr = ctx.canvas.width / Math.max(1, ctx.canvas.clientWidth)
  const size = Math.round(12 * dpr)
  ctx.font = `600 ${size}px "IBM Plex Mono", "IBM Plex Sans Thai", monospace`
  const pad = Math.round(4 * dpr)
  const w = ctx.measureText(text).width + pad * 2
  const h = size + pad * 2
  const ty = top ?? (y - h < 0 ? y : y - h)
  x = Math.max(0, Math.min(ctx.canvas.width - w, x))
  ctx.fillStyle = fill
  ctx.fillRect(x, ty, w, h)
  ctx.fillStyle = ink
  ctx.textBaseline = 'top'
  ctx.fillText(text, x + pad, ty + pad)
}

function motionReduced() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

// A short memory of earlier boxes, so a finding leaves a fading trail.
// Keyed by canvas so two instruments never share a ghost.
const trails = new WeakMap()
const TRAIL_MS = 520

function earlier(ctx, key, boxes) {
  if (motionReduced()) return []
  let bag = trails.get(ctx.canvas)
  if (!bag) trails.set(ctx.canvas, bag = new Map())
  const now = performance.now()
  const prev = (bag.get(key) ?? []).filter((p) => now - p.t < TRAIL_MS)
  bag.set(key, [...prev, { t: now, boxes }].slice(-5))
  return prev.map((p) => ({ a: 0.15 + 0.45 * (1 - (now - p.t) / TRAIL_MS), boxes: p.boxes }))
}

function glowBox(ctx, x, y, w, h, alpha, blur) {
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.strokeStyle = JASPER
  ctx.shadowColor = JASPER
  ctx.shadowBlur = blur
  ctx.strokeRect(x, y, w, h)
  ctx.restore()
}

/**
 * Detector boxes (0–1 coords) over a frame drawn at `rect`. `unsure` are the
 * ones scored below the threshold: grey and dashed, things it half-saw.
 */
export function drawDetections(ctx, detections, rect, { showScore = true, words = true, unsure = [] } = {}) {
  const dpr = ctx.canvas.width / Math.max(1, ctx.canvas.clientWidth)
  const place = (d) => ({ x: rect.x + d.x * rect.w, y: rect.y + d.y * rect.h, w: d.w * rect.w, h: d.h * rect.h })
  ctx.save()
  ctx.lineWidth = Math.max(1, 1.5 * dpr)
  ctx.strokeStyle = GRAY
  ctx.setLineDash([6 * dpr, 4 * dpr])
  for (const d of unsure) {
    const b = place(d)
    ctx.strokeRect(b.x, b.y, b.w, b.h)
  }
  ctx.restore()
  ctx.lineWidth = Math.max(2, 2 * dpr)
  const ghosts = earlier(ctx, 'det', detections)
  for (const g of ghosts) {
    for (const d of g.boxes) {
      const b = place(d)
      glowBox(ctx, b.x, b.y, b.w, b.h, g.a, 0)
    }
  }
  const blur = 10 * dpr
  const l = lang()
  // Boxes first, words after, so no box is drawn through another's name.
  for (const d of detections) {
    const b = place(d)
    glowBox(ctx, b.x, b.y, b.w, b.h, 1, blur)
  }
  if (!words) return
  const size = Math.round(12 * dpr), pad = Math.round(4 * dpr)
  ctx.font = `600 ${size}px "IBM Plex Mono", "IBM Plex Sans Thai", monospace`
  const width = (text) => ctx.measureText(text).width + pad * 2
  const named = (list) => [...list].sort((a, b) => b.score - a.score).map((d) => {
    const number = `${Math.round(d.score * 100)}%`
    const text = showScore ? `${cocoName(d.cls, l)} ${number}` : cocoName(d.cls, l)
    return { ...place(d), text, number, tw: width(text), th: size + pad * 2, sw: showScore ? width(number) : 0 }
  })
  // The sure ones choose their places first; the grey ones fit in around them.
  const taken = []
  const layout = (list) => {
    const boxes = named(list)
    return placeLabels(boxes, ctx.canvas.width, ctx.canvas.height, taken)
      .map((s, i) => ({ ...s, text: s.short ? boxes[i].number : boxes[i].text }))
  }
  const sure = layout(detections), faint = layout(unsure)
  // Every label is written. Grey goes under sure, and the crowded under the rest.
  const under = (list) => [...list.filter((s) => s.crowded).reverse(), ...list.filter((s) => !s.crowded)]
  for (const s of under(faint)) label(ctx, s.text, s.x, s.y, { top: s.y, fill: GRAY })
  for (const s of under(sure)) label(ctx, s.text, s.x, s.y, { top: s.y })
}

/** Motion or classical blobs, in analysis-pixel coords scaled by `sx, sy`. */
export function drawBlobs(ctx, list, rect, aw, ah, text = null) {
  const dpr = ctx.canvas.width / Math.max(1, ctx.canvas.clientWidth)
  ctx.lineWidth = Math.max(2, 2 * dpr)
  const ghosts = earlier(ctx, 'blob', list)
  const box = (b) => ({
    x: rect.x + (b.x / aw) * rect.w,
    y: rect.y + (b.y / ah) * rect.h,
    w: (b.w / aw) * rect.w,
    h: (b.h / ah) * rect.h,
  })
  for (const g of ghosts) {
    for (const b of g.boxes) {
      const r = box(b)
      glowBox(ctx, r.x, r.y, r.w, r.h, g.a, 0)
    }
  }
  for (const b of list) {
    const r = box(b)
    glowBox(ctx, r.x, r.y, r.w, r.h, 1, 8 * dpr)
    if (text) label(ctx, text, r.x, r.y)
  }
}

/** Tint the pixels of a 0/1 mask in signal colour over the frame. */
export function drawMask(ctx, mask, aw, ah, rect, alpha = 0.75) {
  const img = new ImageData(aw, ah)
  for (let i = 0, p = 0; i < mask.length; i++, p += 4) {
    if (!mask[i]) continue
    img.data[p] = 241; img.data[p + 1] = 90; img.data[p + 2] = 48; img.data[p + 3] = Math.round(alpha * 255)
  }
  scratch.width = aw
  scratch.height = ah
  scratch.getContext('2d').putImageData(img, 0, 0)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(scratch, rect.x, rect.y, rect.w, rect.h)
  ctx.imageSmoothingEnabled = true
}

export function clear(ctx) {
  ctx.fillStyle = BLACK
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
}

export { label as drawLabel }
