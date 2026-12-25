// Counting traffic: one car, one count — however its box trembles, blinks or
// doubles — and the street's own true number agrees with what drove past.
import { test } from 'node:test'
import assert from 'node:assert/strict'
globalThis.document ??= { documentElement: { dataset: {} }, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ getContext: () => ({}) }) }
const { createPassing } = await import('../public/js/cv/passing.js')
const { closer } = await import('../public/js/games/traffic.js')
const { BUSY, LINE_AT, bridgeView, crossed, lineOnScreen, toyWorld } = await import('../public/js/drive/toy-street.js')
const { step, DT } = await import('../public/js/drive/sim.js')

const line = { lineY: () => 0.5 }
const box = (x, foot, extra = {}) => ({ cls: 3, score: 0.8, x, y: foot - 0.1, w: 0.1, h: 0.1, ...extra })
const drive = (p, from, to, x, { steps = 10, skip = [], t0 = 0 } = {}) => {
  for (let i = 0; i <= steps; i++) p.update(skip.includes(i) ? [] : [box(x, from + (to - from) * i / steps)], t0 + i * 0.1)
}

test('a car is counted once in either direction, and not at all if it stops short', () => {
  const p = createPassing(line)
  drive(p, 0.3, 0.7, 0.2)
  assert.equal(p.count, 1)
  drive(p, 0.7, 0.3, 0.6, { t0: 5 })
  assert.equal(p.count, 2)
  drive(p, 0.3, 0.46, 0.2, { t0: 10 })
  assert.equal(p.count, 2)
})

test('a box that trembles on the line, blinks, or is drawn twice is still one car', () => {
  const p = createPassing(line)
  ;[0.44, 0.47, 0.52, 0.48, 0.53, 0.47, 0.56].forEach((foot, i) => p.update([box(0.2, foot)], i * 0.1))
  assert.equal(p.count, 1, 'trembling')
  p.reset()
  drive(p, 0.3, 0.7, 0.2, { skip: [4, 5, 6] })
  assert.equal(p.count, 1, 'blinking')
  p.reset()
  for (let i = 0; i <= 10; i++) p.update([box(0.2, 0.3 + i * 0.04), box(0.21, 0.3 + i * 0.04, { cls: 8, score: 0.5 })], i * 0.1)
  assert.equal(p.count, 1, 'boxed as a car and as a lorry')
})

test('two cars side by side are two, and reset starts from nothing', () => {
  const p = createPassing(line)
  for (let i = 0; i <= 10; i++) p.update([box(0.2, 0.3 + i * 0.04), box(0.6, 0.7 - i * 0.04)], i * 0.1)
  assert.equal(p.count, 2)
  p.reset()
  assert.equal(p.count, 0)
})

test('the busy street always gives a child something to count', () => {
  const world = toyWorld(BUSY), view = bridgeView(world), depths = new Map()
  crossed(depths, world.cars, view)
  for (let round = 0; round < 6; round++) {
    let n = 0
    for (let i = 0; i < 20 / DT; i++) { step(world); n += crossed(depths, world.cars, view) }
    assert.ok(n >= 4 && n <= 25, `round ${round}: ${n} cars`)
  }
  assert.deepEqual(bridgeView(world), view, 'the camera stands still')
})

test('a car that jumps at the end of its lap has not crossed the line', () => {
  const view = { x: 0, y: 0, h: 0 }, before = new Map([[1, LINE_AT - 5]])
  assert.equal(crossed(before, [{ id: 1, x: LINE_AT + 60, y: 0 }], view), 0)
  before.set(1, LINE_AT - 0.2)
  assert.equal(crossed(before, [{ id: 1, x: LINE_AT + 0.2, y: 0 }], view), 1)
  before.set(1, LINE_AT - 0.2)
  assert.equal(crossed(before, [{ id: 1, x: LINE_AT + 0.2, y: 40 }], view), 0, 'a car on another street')
})

test('the painted line is inside the picture and level', () => {
  const [a, b] = lineOnScreen(bridgeView(toyWorld(BUSY)))
  assert.equal(a.y, b.y)
  assert.ok(a.x > 0.1 && b.x < 0.9 && a.x < b.x)
  assert.ok(a.y > 0.4 && a.y < 0.9)
})

test('the closer count wins, on either side of the truth', () => {
  assert.equal(closer(6, 9, 7), 'you')
  assert.equal(closer(3, 8, 7), 'machine')
  assert.equal(closer(6, 8, 7), 'tie')
})
