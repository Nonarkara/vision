// Counting things that move. A detector only names what is in one picture; to
// count traffic, a machine must also decide that the car in this picture is the
// same car as in the last one, and notice when it crosses a line.
//
// Everything is in fractions of the picture, so any size of canvas will do.

const LOST_S = 0.9

/** `lineY(x)` is the height of the line at x. Returns the running count. */
export function createPassing({ lineY, wanted = () => true, minScore = 0.35 }) {
  let tracks = [], nextId = 1, count = 0
  return {
    get count() { return count },
    get tracks() { return tracks },
    reset() { tracks = []; count = 0 },
    update(detections, t) {
      const free = oneBoxEach(detections.filter((d) => wanted(d) && d.score >= minScore))
        .map((d) => ({ ...d, cx: d.x + d.w / 2, cy: d.y + d.h }))
      // Nearest pairs first, so a car keeps its number when two are close.
      const pairs = []
      for (const track of tracks) {
        const dt = t - track.t
        const px = track.cx + track.vx * dt, py = track.cy + track.vy * dt
        for (const d of free) {
          const reach = Math.max(track.w, d.w) * 0.6 + 0.05
          const far = Math.hypot(d.cx - px, d.cy - py)
          if (far < reach) pairs.push([far / reach, track, d])
        }
      }
      pairs.sort((a, b) => a[0] - b[0])
      const usedTracks = new Set(), usedBoxes = new Set()
      for (const [, track, d] of pairs) {
        if (usedTracks.has(track) || usedBoxes.has(d)) continue
        usedTracks.add(track); usedBoxes.add(d)
        const dt = Math.max(1e-3, t - track.t)
        track.vx = 0.5 * track.vx + 0.5 * (d.cx - track.cx) / dt
        track.vy = 0.5 * track.vy + 0.5 * (d.cy - track.cy) / dt
        Object.assign(track, { x: d.x, y: d.y, w: d.w, h: d.h, cx: d.cx, cy: d.cy, cls: d.cls, score: d.score, t, seen: track.seen + 1 })
        const side = sideOf(d, lineY)
        // Count a car once, however its box trembles on the line.
        if (side && track.side && side !== track.side && !track.counted) { track.counted = true; count++ }
        if (side) track.side = side
      }
      for (const d of free) {
        if (usedBoxes.has(d)) continue
        tracks.push({ id: nextId++, x: d.x, y: d.y, w: d.w, h: d.h, cx: d.cx, cy: d.cy, vx: 0, vy: 0, cls: d.cls, score: d.score, t, seen: 1, side: sideOf(d, lineY), counted: false })
      }
      tracks = tracks.filter((track) => t - track.t < LOST_S)
      return count
    },
  }
}

/** A lorry is often boxed twice, as a lorry and as a bus. Keep the surer one. */
function oneBoxEach(list) {
  const kept = []
  for (const d of [...list].sort((a, b) => b.score - a.score)) {
    if (!kept.some((k) => overlap(k, d) > 0.6)) kept.push(d)
  }
  return kept
}

/** How much of the smaller box lies inside the other. */
function overlap(a, b) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)
  return w > 0 && h > 0 ? (w * h) / Math.min(a.w * a.h, b.w * b.h) : 0
}

function sideOf(d, lineY) {
  const gap = d.cy - lineY(d.cx)
  return Math.abs(gap) < 0.01 ? 0 : Math.sign(gap)
}
