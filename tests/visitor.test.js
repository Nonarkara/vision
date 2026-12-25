import { test } from 'node:test'
import assert from 'node:assert/strict'
import { konamiStep, KONAMI } from '../public/js/core/konami.js'
import { sawLatch } from '../public/js/cv/feedback.js'

test('the Konami code fires only on the full sequence', () => {
  let buf = []
  let fires = 0
  for (const key of ['ArrowUp', 'x', ...KONAMI]) {
    const step = konamiStep(buf, key)
    buf = step.buf
    if (step.fire) fires++
  }
  assert.equal(fires, 1)
  assert.deepEqual(buf, [])
})

test('I saw you flashes once per appearance', () => {
  let state = { armed: true, last: 0 }
  let step = sawLatch(state, 0.1, 1000)
  state = step.state
  assert.equal(step.flash, false)
  step = sawLatch(state, 0.8, 1100)
  state = step.state
  assert.equal(step.flash, true)
  step = sawLatch(state, 0.9, 2000)
  state = step.state
  assert.equal(step.flash, false)
  step = sawLatch(state, 0.1, 3000)
  state = step.state
  step = sawLatch(state, 0.8, 4000)
  assert.equal(step.flash, false)
  step = sawLatch(state, 0.8, 3000 + 6000)
  assert.equal(step.flash, true)
})
