// What DRIVE draws to explain itself must agree with what the car decided.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createWorld, step, DT } from '../public/js/drive/sim.js'
import { sightRange } from '../public/js/drive/perceive.js'
import { insight, lampsNear, createMarks } from '../public/js/drive/marks.js'
import { viewState, between } from '../public/js/drive/render.js'
import { ITEMS, detectable, unnameable } from '../public/js/drive/street.js'
import { ageText } from '../public/js/cameras/figures.js'

const run = (options, seconds = 4) => {
  const world = createWorld(options)
  for (let i = 0; i < seconds / DT; i++) step(world)
  return world
}

test('the label and stripe say what the car decided, not a tidier number', () => {
  let clipped = 0, stops = 0, targets = 0, calm = 0
  for (const weather of ['day', 'rain', 'night', 'sun']) {
    const world = createWorld({ layout: 'practice', traffic: 12, people: 'many', weather, seed: 7 })
    for (let i = 0; i < 40 / DT; i++) {
      step(world)
      for (const car of world.cars) {
        const seen = insight(car, world), d = car.decision
        if (!seen) continue
        const sight = sightRange(car, world.weather)
        assert.equal(seen.gap, Math.max(1.5, d.desiredGap), 'the printed gap is the decided gap')
        assert.ok(seen.wanted <= Math.max(1.5, sight), 'the drawn stripe stops where sight does')
        assert.equal(seen.has, d.dist ?? null)
        assert.equal(seen.targetId, d.targetId)
        if (seen.gap > seen.wanted + 2) clipped++
        if (seen.targetId != null) targets++
        if (/^light_/.test(d.reason)) { stops++; assert.equal(seen.stopS, car.route.stopS, 'the stop line is painted on the road, not carried by the car') }
        if (seen.reacting && seen.targetId == null && seen.stopS == null) { calm++; assert.equal(seen.signal, false, 'orange needs something seen') }
      }
    }
  }
  assert.ok(clipped && stops && targets && calm, 'every case above really happened')
})

test('the stripe, the ring and the stop line reach the picture', () => {
  const world = createWorld({ layout: 'practice', traffic: 12, people: 'many', seed: 7 }), marks = createMarks(), found = new Set()
  for (let i = 0; i < 60 / DT && found.size < 2; i++) {
    step(world)
    if (i % 15) continue
    for (const car of world.cars) {
      const view = viewState(car, 'follow', world)
      const count = (explain) => marks(world, car, view, 'follow', explain).length
      const shown = insight(car, world)
      if (!shown) { assert.equal(count(true), count(false)); continue }
      const extra = count(true) - count(false)
      assert.ok(extra > 0, 'a deciding car always draws its stripe')
      if (shown.targetId != null && car.tracks.has(shown.targetId)) found.add('ring')
      if (shown.stopS != null) found.add('stop')
    }
  }
  assert.equal(found.size, 2)
})

test('no tree stands in a driving lane, on any road, in any world', () => {
  for (const layout of ['two', 'four', 'practice', 'city']) for (let seed = 1; seed <= 25; seed++) {
    const world = createWorld({ layout, seed })
    for (const o of world.street.items) if (o.kind === 'tree') {
      for (const route of Object.values(world.track)) for (const p of route.pts ?? []) {
        assert.ok(Math.hypot(p.x - o.x, p.y - o.y) > 3.2, `${layout} seed ${seed}`)
      }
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
