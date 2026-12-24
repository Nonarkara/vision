// The toy street is the first picture of every lesson, so it must always be a
// street: something moving in it, a camera that stands still beside the road,
// and never a frame taken from inside a wall or a tree.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
globalThis.document ??= { documentElement: { dataset: {} }, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({}) }
const { postView, toyWorld, TOY } = await import('../public/js/drive/toy-street.js')
const { step, DT } = await import('../public/js/drive/sim.js')
const { isFrozen } = await import('../public/js/core/specimen.js')

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')

test('the post stands beside the road, clear of buildings and trees, and never moves', () => {
  const world = toyWorld(), view = postView(world)
  for (const k of ['x', 'y', 'z', 'h', 'pitch']) assert.ok(Number.isFinite(view[k]), k)
  for (const it of world.street.items) {
    if (it.kind === 'tree') assert.ok(Math.hypot(it.x - view.x, it.y - view.y) > 4, 'a tree is in the lens')
    if (it.kind === 'building') assert.ok(Math.hypot(it.x - view.x, it.y - view.y) > 5, 'a building is in the lens')
  }
  for (let i = 0; i < 20 / DT; i++) step(world)
  assert.deepEqual(postView(world), view, 'the Moving lesson needs a camera that keeps still')
})

test('the same street opens for everyone, and it has people and traffic in it', () => {
  const a = toyWorld(), b = toyWorld()
  assert.deepEqual(a.cars.map((c) => [c.s, c.v]), b.cars.map((c) => [c.s, c.v]))
  assert.equal(a.cars.length, TOY.traffic)
  const before = a.cars.map((c) => c.s)
  for (let i = 0; i < 2 / DT; i++) step(a)
  assert.ok(a.cars.some((c, i) => c.s !== before[i]))
})

test('a card on screen is told apart from a quiet road', () => {
  const card = new Uint8ClampedArray(160 * 90 * 4).fill(20)
  assert.equal(isFrozen(card, card.slice()), true)
  const road = card.slice()
  for (let i = 0; i < road.length; i += 4 * 50) road[i] += 12
  assert.equal(isFrozen(card, road), false, 'camera noise alone means the picture is live')
})

test('lessons open on the toy street; only the cameras room opens on a real camera', () => {
  assert.match(read('public/js/core/specimen.js'), /return real \? specimen\.next\(\) : specimen\.useToy\(\)/)
  assert.match(read('public/js/cameras/bench.js'), /startSpecimen\(specimen, \{ real: true \}\)/)
  for (const page of ['home', 'learn']) assert.match(read(`public/js/pages/${page}.js`), /startSpecimen\(specimen\)/)
  assert.ok(fs.statSync(new URL('../public/img/toy-street.jpg', import.meta.url)).size > 10_000, 'the fallback photograph exists')
})
