// Every room says where to go next, so no door is a dead end.
//
//   node --test tests/next-rooms.test.js

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { assemblePage, PAGES } from '../server/http.js'

const read = (rel) => readFileSync(new URL(`../public/${rel}`, import.meta.url), 'utf8')
const partials = Object.fromEntries(['nav', 'head', 'foot', 'path', 'next'].map((n) => [n, read(`partials/${n}.html`)]))
const ROOMS = ['learn', 'train', 'games', 'drive', 'cameras', 'gesture', 'focus', 'reconstruct', 'everyday', 'colour', 'history', 'research', 'handbook']
const strip = (room) => assemblePage(read(`${room}.html`), { partials, page: room, version: '0', route: `/${room}` }).match(/<nav class="next-rooms".*?<\/nav>/s)?.[0]
const hrefs = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1])

test('every room offers one next step and two other doors, to rooms that exist', () => {
  for (const room of ROOMS) {
    const links = hrefs(strip(room) ?? '')
    assert.equal(links.length, 3, room)
    assert.equal(new Set(links).size, 3, `${room} repeats a door`)
    for (const href of links) {
      const route = href.split('#')[0]
      assert.ok(PAGES[route], `${room} → ${href}`)
      assert.notEqual(route, `/${room}`, `${room} points at itself`)
    }
  }
})

test('the four path rooms lead on in order', () => {
  assert.deepEqual(['learn', 'train', 'games', 'drive'].map((r) => hrefs(strip(r))[0]), ['/train', '/games', '/drive', '/cameras'])
})

test('from any room, following the big button comes back to the path', () => {
  for (const room of ROOMS) {
    let at = room
    for (let i = 0; i < ROOMS.length && !['learn', 'train', 'games', 'drive'].includes(at); i++) at = hrefs(strip(at))[0].split('#')[0].slice(1)
    assert.ok(['learn', 'train', 'games', 'drive'].includes(at), `${room} never gets back`)
  }
})
