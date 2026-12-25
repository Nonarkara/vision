import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { PAGES } from '../server/http.js'

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8')
const html = read('public/history.html'), css = read('public/css/pages/history.css')
const sources = read('docs/SOURCES.md')

test('History is a room: routed, in the menu and in the sitemap', () => {
  assert.equal(PAGES['/history'], 'history')
  assert.match(read('public/partials/nav.html'), /href="\/history"/)
  assert.match(read('public/sitemap.xml'), /nonarkara\.org\/history</)
})

test('every photograph names its maker and an open licence, on the page and in the source list', () => {
  const figures = html.match(/<figure class="era-photo[\s\S]*?<\/figure>/g)
  assert.equal(figures.length, 8)
  for (const figure of figures) {
    const file = figure.match(/src="\/img\/history\/([^"]+)"/)[1]
    assert.ok(existsSync(new URL(`../public/img/history/${file}`, import.meta.url)), file)
    assert.match(figure, /commons\.wikimedia\.org\/wiki\/File:/, file)
    assert.match(figure, /Public domain|CC BY(-SA)? 4\.0/, file)
    for (const l of ['th', 'en', 'zh']) assert.match(figure, new RegExp(`data-alt-${l}="[^"]{4,}"`), `${file}/${l}`)
    assert.ok(sources.includes(`public/img/history/${file}`), `${file} is missing from docs/SOURCES.md`)
  }
})

test('every tab opens a stop, and every moment has a source', () => {
  const tabs = [...html.matchAll(/data-era="([^"]+)"/g)].map((m) => m[1])
  assert.equal(tabs.length, 6)
  for (const id of tabs) assert.match(html, new RegExp(`<article[^>]* id="${id}" role="tabpanel"`))
  for (const moment of html.match(/<section class="moment">[\s\S]*?<\/section>/g)) assert.match(moment, /class="era-source"[\s\S]*https:/)
  for (const l of ['en', 'zh']) assert.equal(html.split(`class="${l}"`).length, html.split('class="th"').length, l)
})

test('the timeline is drawn to scale: a tab starts in the column of its first year', () => {
  for (const [, id, year] of html.matchAll(/data-era="([^"]+)"><span class="num">(?:<span[^>]*>)?(\d{4})/g)) {
    const [, column] = css.match(new RegExp(`\\[data-era="${id}"\\] \\{ grid-area: \\d / (\\d+) /`))
    assert.equal(Number(column), Number(year) - 1954, id)
  }
})
