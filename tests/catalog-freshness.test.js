import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catalogFreshness } from '../server/catalog.js'

const now = Date.parse('2026-11-29T12:00:00Z')
const ago = (seconds) => new Date(now - seconds * 1000).toISOString()

test('freshness follows the older timestamp, not just a successful local load', () => {
  assert.deepEqual(catalogFreshness({ loadedAt: ago(60), upstreamAt: ago(600) }, now), { state: 'fresh', age_s: 600 })
  assert.deepEqual(catalogFreshness({ loadedAt: ago(60), upstreamAt: ago(1801) }, now), { state: 'stale', age_s: 1801 })
  assert.equal(catalogFreshness({ loadedAt: ago(1801), upstreamAt: ago(60) }, now).state, 'stale')
  assert.equal(catalogFreshness({ loadedAt: ago(1800), upstreamAt: ago(1800) }, now).state, 'fresh')
})

test('missing, malformed or future dates cannot certify catalogue freshness', () => {
  for (const upstreamAt of [null, '', 'not-a-date', ago(-60)]) {
    assert.deepEqual(catalogFreshness({ loadedAt: ago(0), upstreamAt }, now), { state: 'unknown', age_s: null })
  }
})
