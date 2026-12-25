// The toy street: the same small world as /drive, seen from a post beside the
// crossing. It is the first picture every lesson opens on, because it is always
// there, it is bright, things move in it, and no real person is in it.
//
// It offers the same few methods as a camera (core/source.js), so no lens, game
// or model knows the difference. The detector that studies it is the real one.

import { createWorld, step, DT } from './sim.js?v=1.31.0'
import { at, LANE } from './track.js?v=1.31.0'
import { offset } from './street.js?v=1.31.0'
import { createGpu } from './gpu.js?v=1.31.0'
import { streetMesh, movingMesh } from './scene.js?v=1.31.0'
import { FrameMesh } from './mesh.js?v=1.31.0'
import { createMarks } from './marks.js?v=1.31.0'

const W = 800, H = 500
const SEED = 5
export const TOY = { layout: 'practice', traffic: 32, people: 'many', dogs: 'many', weather: 'day', seed: SEED }

/** The post beside the first crossing, looking across it at the shops. */
export function postView(world) {
  const route = world.cars[0].route, zebra = route.zebras?.[0]?.s ?? 80
  const foot = offset(at(route, zebra - 10), 4.4), aim = offset(at(route, zebra + 14), -3.5)
  return { x: foot.x, y: foot.y, z: 2.4, h: Math.atan2(aim.y - foot.y, aim.x - foot.x), pitch: -.06, lamp: { x: foot.x, y: foot.y, z: 1, h: 0 } }
}

/** A two-way road with a car every couple of seconds, for the counting game. */
export const BUSY = { layout: 'two', traffic: 32, people: 'few', dogs: 'few', weather: 'day', seed: SEED }
/** How far in front of the footbridge the counting line is painted, in metres. */
export const LINE_AT = 24

const ROAD_MIDDLE = LANE
const ROAD_HALF = LANE * 2

/** The view from a footbridge over the road: every car passes underneath. */
export function bridgeView(world) {
  const lane = at(world.cars[0].route, 80), p = offset(lane, ROAD_MIDDLE)
  return { x: p.x, y: p.y, z: 5.2, h: lane.h, pitch: -.04, lamp: { x: p.x, y: p.y, z: 1, h: 0 } }
}

/** Cars whose middle crossed the line between two moments. Pure. */
export function crossed(before, cars, view, line = LINE_AT) {
  let n = 0
  for (const car of cars) {
    const depth = depthOf(car, view), was = before.get(car.id)
    before.set(car.id, depth)
    // A car jumps when its lap ends; that is not a crossing.
    if (was != null && Math.abs(depth - was) < 3 && (was < line) !== (depth < line) && Math.abs(sideOf(car, view)) < ROAD_HALF + 1) n++
  }
  return n
}
/** Where the counting line lands in the picture, as fractions: [left, right]. */
export function lineOnScreen(view, line = LINE_AT, aspect = W / H) {
  const cp = Math.cos(view.pitch), sp = Math.sin(view.pitch), z = -view.z
  const depth = line * cp + z * sp, up = z * cp - line * sp
  const y = .5 - (up * 1.36 * aspect / depth + .24) / 2
  return [-1, 1].map((k) => ({ x: .5 + k * (ROAD_HALF * 1.36) / depth / 2, y }))
}
const depthOf = (o, v) => (o.x - v.x) * Math.cos(v.h) + (o.y - v.y) * Math.sin(v.h)
const sideOf = (o, v) => -(o.x - v.x) * Math.sin(v.h) + (o.y - v.y) * Math.cos(v.h)

// Long enough for traffic and walkers to spread out. Each second costs a phone
// about 40 ms before the first picture, so no longer than that.
const WARM_UP = 18
export function toyWorld(setup = TOY) {
  const world = createWorld(setup)
  for (let i = 0; i < WARM_UP / DT; i++) step(world)
  return world
}

/** Opens the street, or throws when this browser has no WebGL2. */
export function openToyStreet({ setup = TOY, viewOf = postView, play = false } = {}) {
  const glass = document.createElement('canvas'), flat = document.createElement('canvas'), small = document.createElement('canvas')
  for (const c of [glass, flat]) { c.width = W; c.height = H }
  const gpu = createGpu(glass)
  if (!gpu) throw new Error('no WebGL2')
  const world = toyWorld(setup), view = viewOf(world), frame = new FrameMesh(), marks = createMarks()
  gpu.static(streetMesh(world))
  const g = flat.getContext('2d'), sg = small.getContext('2d', { willReadFrequently: true })
  // Someone who asked for less motion gets a still street, not a slower one.
  const still = !play && matchMedia('(prefers-reduced-motion: reduce)').matches
  const depths = new Map()
  let passed = 0
  crossed(depths, world.cars, view)
  let closed = false, last = 0, owed = 0, drawn = -1
  // A phone may take the graphics away at any time. The page then opens a new street.
  glass.addEventListener('webglcontextlost', () => { if (closed) return; closed = true; src.onended?.() })

  // The street only moves while something is looking at it: every read brings it
  // up to the present, and a hidden tab never owes it more than a blink.
  function sync() {
    if (closed) return
    const now = performance.now()
    if (!still && !src.held && last) owed = Math.min(.2, owed + (now - last) / 1000)
    last = now
    while (owed >= DT) { step(world); passed += crossed(depths, world.cars, view); owed -= DT }
    if (drawn === world.tick) return
    drawn = world.tick
    gpu.render(movingMesh(world, null, frame, view), view, W, H, world.weather, { marksData: marks(world, world.cars[0], view, 'above', false), lamps: [], time: world.t, extent: 62 })
    g.drawImage(glass, 0, 0)
  }
  const src = {
    held: false, // true stops the street where it is
    kind: 'toy', cam: null, width: W, height: H, moving: !still,
    get closed() { return closed },
    get ready() { return !closed },
    get frameAt() { return world.tick },
    drawTo(ctx, w, h, fit = 'contain') {
      sync()
      const k = fit === 'cover' ? Math.max(w / W, h / H) : Math.min(w / W, h / H)
      const rect = { x: (w - W * k) / 2, y: (h - H * k) / 2, w: W * k, h: H * k }
      ctx.drawImage(flat, rect.x, rect.y, rect.w, rect.h)
      return rect
    },
    grab(w = 320) {
      sync()
      const h = Math.max(1, Math.round(w * H / W))
      if (small.width !== w || small.height !== h) { small.width = w; small.height = h }
      sg.drawImage(flat, 0, 0, w, h)
      return sg.getImageData(0, 0, w, h)
    },
    canvas(w = 640) { src.grab(w); return small },
    async refresh() { return src },
    /** The street knows what really happened: seconds run, and cars over the line. */
    get time() { return world.t },
    get passed() { return passed },
    line: lineOnScreen(view),
    /** Is a car on the line, or about to be? A round should not end on one. */
    get lineBusy() { return world.cars.some((c) => Math.abs(depthOf(c, view) - LINE_AT) < 6 && Math.abs(sideOf(c, view)) < ROAD_HALF + 1) },
    /** Let some seconds pass at once, so a game's next round is a new picture. */
    skip(seconds) { for (let i = 0; i < seconds / DT; i++) step(world) },
    close() {
      if (closed) return
      closed = true
      glass.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
  sync()
  return src
}
