// The words on the machine's boxes: inside the picture, and not on each other.
//
//   node --test tests/label-place.test.js

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

globalThis.document = { documentElement: { dataset: { lang: 'en' } }, createElement: () => ({ getContext: () => ({}) }) }
const { placeLabels } = await import('../public/js/cv/draw.js')
const size = { tw: 80, th: 20 }

test('a label by the right edge moves in rather than being cut off', () => {
  const [spot] = placeLabels([{ x: 370, y: 100, h: 30, ...size }], 390, 240)
  assert.equal(spot.x, 310)
})

test('two boxes side by side do not cover each other’s names', () => {
  const [a, b] = placeLabels([{ x: 100, y: 100, h: 40, ...size }, { x: 120, y: 100, h: 40, ...size }], 390, 240)
  assert.ok(!a.crowded && !b.crowded)
  assert.ok(Math.abs(a.y - b.y) >= size.th)
})

test('with no free place left, a label stays in the picture and gives way', () => {
  const spots = placeLabels(Array.from({ length: 6 }, () => ({ x: 0, y: 0, h: 10, ...size })), 100, 40)
  assert.ok(spots.some((s) => s.crowded))
  for (const s of spots) assert.ok(s.x >= 0 && s.y >= 0 && s.x + size.tw <= 100 && s.y + size.th <= 40)
})

test('in a crowd a label shrinks to its number before it covers a neighbour', () => {
  const taken = [{ x: 0, y: 0, w: 60, h: 100 }]
  const [spot] = placeLabels([{ x: 62, y: 40, h: 20, ...size, sw: 30 }], 100, 100, taken)
  assert.ok(spot.short && !spot.crowded)
  assert.ok(spot.x >= 60)
})

test('a later set of labels keeps off the earlier ones', () => {
  const taken = []
  const box = { x: 100, y: 100, w: 90, h: 40, ...size, sw: 30 }
  const [a] = placeLabels([box], 390, 240, taken)
  const [b] = placeLabels([box], 390, 240, taken)
  assert.ok(Math.abs(a.y - b.y) >= size.th || Math.abs(a.x - b.x) >= size.tw)
})

test('every page carries the footer', () => {
  const dir = new URL('../public/', import.meta.url)
  const bare = readdirSync(dir).filter((f) => f.endsWith('.html')).filter((f) => {
    const html = readFileSync(new URL(f, dir), 'utf8')
    return html.includes('<!--#nav-->') && !html.includes('<!--#foot-->')
  })
  assert.deepEqual(bare, [])
})
