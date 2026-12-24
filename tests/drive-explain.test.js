// What DRIVE draws to explain itself must agree with what the car decided.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createWorld, step, DT } from '../public/js/drive/sim.js'
import { sightRange } from '../public/js/drive/perceive.js'
import { insight, lampsNear } from '../public/js/drive/marks.js'
import { viewState, between } from '../public/js/drive/render.js'
import { ITEMS, detectable, unnameable } from '../public/js/drive/street.js'
import { ageText } from '../public/js/cameras/figures.js'

const run = (options, seconds = 4) => {
  const world = createWorld(options)
  for (let i = 0; i < seconds / DT; i++) step(world)
  return world
}

test('the road stripe is the gap the car wants, and never longer than it can see', () => {
  for (const weather of ['day', 'rain', 'night', 'sun']) {
    const world = run({ layout: 'city', traffic: 12, weather })
    for (const car of world.cars) {
      const seen = insight(car, world)
      if (!seen) continue
      assert.ok(seen.wanted > 0 && seen.wanted <= Math.max(1.5, sightRange(car, world.weather)))
      assert.equal(seen.sight, sightRange(car, world.weather))
      assert.equal(seen.has, car.decision.dist ?? null)
    }
  }
})

test('a covered camera has nothing to explain', () => {
  const world = run({ layout: 'practice' })
  const car = world.cars.find((c) => insight(c, world))
  assert.ok(car)
  car.blind = true
  assert.equal(insight(car, world), null)
})

test('smoothing between steps draws ahead without moving the simulation', () => {
  const world = run({ layout: 'two' })
  const before = JSON.stringify(world.cars.map((c) => [c.s, c.x, c.y, c.v]))
  const shown = between(world, DT / 2)
  const i = world.cars.findIndex((c) => c.v > 0.5 && !(c.frozen > 0))
  assert.ok(i >= 0)
  assert.ok(Math.abs(shown.cars[i].s - world.cars[i].s - world.cars[i].v * DT / 2) < 1e-9)
  assert.equal(JSON.stringify(world.cars.map((c) => [c.s, c.x, c.y, c.v])), before)
  assert.equal(between(world, 0), world)
})

test('every camera angle a visitor can drag to stays finite and above the road', () => {
  const world = run({ layout: 'city' }, 1)
  for (const mode of ['follow', 'above']) for (const yaw of [-3, -1.5, 0.5, 3]) for (const lift of [-1, 0, 1]) for (const zoom of [0.5, 1, 2]) {
    const view = viewState(world.cars[0], mode, world, { yaw, lift, zoom })
    for (const k of ['x', 'y', 'z', 'h', 'pitch']) assert.ok(Number.isFinite(view[k]), `${mode} ${k}`)
    assert.ok(view.z > 0.3)
  }
})

test('trees are street the camera has no word for, and street lamps light only the night', () => {
  const world = createWorld({ layout: 'city' })
  assert.equal(ITEMS.tree.coco, null)
  assert.ok(unnameable(world.street).some((o) => o.kind === 'tree'))
  assert.ok(!detectable(world.street).some((o) => o.kind === 'tree'))
  const view = viewState(world.cars[0], 'follow', world)
  assert.deepEqual(lampsNear(world, view), [])
  assert.ok(lampsNear({ ...world, weather: 'night' }, view).length <= 8)
})

test('the quiet roads have street furniture too', () => {
  for (const layout of ['two', 'four']) {
    const kinds = new Set(createWorld({ layout }).street.items.map((o) => o.kind))
    assert.ok(kinds.has('lamp') && kinds.has('tree'), layout)
    assert.ok(detectable(createWorld({ layout }).street).length > 0, layout)
  }
})

test('nothing in the DRIVE page reads a name before it is defined', () => {
  // `const gap` inside syncDriver once shadowed the frame gap above it and left
  // the full-screen view black with the page otherwise working.
  const source = fs.readFileSync(new URL('../public/js/pages/drive.js', import.meta.url), 'utf8')
  assert.equal((source.match(/\b(?:let|const) gap\b/g) ?? []).length, 1)
})

test('catalogue age is said in units people use', (t) => {
  // The number formatter reads the page language; there is no page here.
  globalThis.document = { documentElement: { lang: 'en', dataset: { lang: 'en' } } }
  t.after(() => { delete globalThis.document })
  assert.equal(ageText(12).en, '12 min')
  assert.equal(ageText(300).en, '5 hours')
  assert.equal(ageText(35207).en, '24 days')
  assert.equal(ageText(35207).th, '24 วัน')
})
