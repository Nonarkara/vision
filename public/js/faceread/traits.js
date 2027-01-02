// What can be read off a face mask and its landmarks with plain arithmetic.
// Every answer here is a rule of thumb on top of two networks, so it is shown
// as a guess. Nothing identifies anyone, and nothing is kept.

export const HAIR = 1, OTHER = 5

/** Face box from the landmarks, in pixels of the frame. */
export function faceBox(points, width, height) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
  for (const p of points) {
    x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x)
    y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y)
  }
  return { x: x0 * width, y: y0 * height, w: (x1 - x0) * width, h: (y1 - y0) * height }
}

/** 'little' | 'short' | 'long', and the colour of the hair pixels. */
export function hair(mask, rgba, width, height, box) {
  const left = Math.max(0, Math.floor(box.x - box.w)), right = Math.min(width, Math.ceil(box.x + 2 * box.w))
  let n = 0, r = 0, g = 0, b = 0, low = 0
  for (let y = 0; y < height; y++) {
    let row = 0
    for (let x = left; x < right; x++) {
      const i = y * width + x
      if (mask[i] !== HAIR) continue
      row++; n++
      r += rgba[i * 4]; g += rgba[i * 4 + 1]; b += rgba[i * 4 + 2]
    }
    if (row > box.w * 0.04) low = y
  }
  if (n < box.w * box.h * 0.1) return { length: 'little', colour: null }
  const length = low > box.y + box.h * 1.25 ? 'long' : 'short'
  return { length, colour: colourName(r / n, g / n, b / n) }
}

export function colourName(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  const v = max / 255, s = max ? d / max : 0
  let h = 0
  if (d) h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  h *= 60
  if (v < 0.27) return 'black'
  if (s < 0.16) return v > 0.55 ? 'grey' : 'black'
  if ((h < 14 || h > 340) && s > 0.45 && v > 0.4) return 'red'
  if (h >= 25 && h < 65 && v > 0.62) return 'blonde'
  return 'brown'
}

/**
 * Glasses, two clues: "worn thing" pixels around the eyes, or a hard sideways
 * line across the top of the nose, where skin is usually smooth.
 * A camera can see frames. It cannot see short sight.
 */
export function glasses(mask, rgba, width, height, points, box) {
  const at = (i) => ({ x: points[i].x * width, y: points[i].y * height })
  const eyeY = (at(33).y + at(263).y) / 2
  let worn = 0, area = 0
  for (let y = Math.max(0, Math.round(eyeY - box.h * 0.12)); y < Math.min(height, eyeY + box.h * 0.12); y++) {
    for (let x = Math.max(0, Math.round(box.x)); x < Math.min(width, box.x + box.w); x++) {
      area++
      if (mask[y * width + x] === OTHER) worn++
    }
  }
  const luma = (x, y) => { const i = (y * width + x) * 4; return 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2] }
  const lines = (x0, x1, y0, y1) => {
    let sum = 0, n = 0
    for (let y = Math.max(1, Math.round(y0)); y < Math.min(height - 1, y1); y++) {
      for (let x = Math.max(0, Math.round(x0)); x < Math.min(width, x1); x++) { sum += Math.abs(luma(x, y + 1) - luma(x, y - 1)); n++ }
    }
    return n ? sum / n : 0
  }
  const l = at(133).x, r = at(362).x
  const x0 = Math.min(l, r) + Math.abs(r - l) * 0.2, x1 = Math.max(l, r) - Math.abs(r - l) * 0.2
  const bridge = lines(x0, x1, eyeY - box.h * 0.07, eyeY + box.h * 0.07)
  const brow = lines(x0, x1, at(10).y + box.h * 0.08, at(10).y + box.h * 0.2)
  const wornShare = area ? worn / area : 0
  const lineRatio = bridge / Math.max(3, brow)
  return { on: wornShare > 0.04 || lineRatio > 2.2, wornShare, lineRatio }
}
