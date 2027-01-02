import test from 'node:test'
import assert from 'node:assert/strict'
import { colourName, faceBox, hair, HAIR } from '../public/js/faceread/traits.js'

test('hair colours fall into plain names', () => {
  assert.equal(colourName(20, 18, 16), 'black')
  assert.equal(colourName(120, 80, 50), 'brown')
  assert.equal(colourName(210, 180, 120), 'blonde')
  assert.equal(colourName(180, 70, 40), 'red')
  assert.equal(colourName(170, 170, 172), 'grey')
})

test('hair is short, long or too little to tell, by where it ends', () => {
  const W = 60, H = 90
  const box = faceBox([{ x: 1 / 3, y: 1 / 3 }, { x: 2 / 3, y: 2 / 3 }], W, H) // 20 × 30 at (20, 30)
  const rgba = new Uint8ClampedArray(W * H * 4)
  const withHair = (from, to) => {
    const mask = new Uint8Array(W * H)
    for (let y = from; y < to; y++) for (let x = 15; x < 45; x++) mask[y * W + x] = HAIR
    return hair(mask, rgba, W, H, box)
  }
  assert.deepEqual(withHair(20, 35), { length: 'short', colour: 'black' })
  assert.deepEqual(withHair(20, 80), { length: 'long', colour: 'black' })
  assert.deepEqual(withHair(0, 0), { length: 'little', colour: null })
})
