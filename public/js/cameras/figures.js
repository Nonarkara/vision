// The live figures: how many cameras of each kind, and whose they are. Read
// from the same catalogue the map draws, so the numbers and the dots agree.

import { t, esc, n, onLang } from '../core/i18n.js?v=1.30.0'
import { SOURCES, isReadable } from '../core/catalog.js?v=1.30.0'

const KIND_KEYS = ['video', 'still', 'view', 'off']

/** Per-source counts by kind, in the catalogue's order of sources. */
function bySource(data) {
  const rows = new Map()
  for (const s of data.sources ?? []) rows.set(s.id, { id: s.id, th: s.th, en: s.en, total: 0, readable: 0, video: 0, still: 0, view: 0, off: 0 })
  for (const c of data.cameras) {
    if (!rows.has(c.src)) rows.set(c.src, { id: c.src, th: c.src, en: c.src, total: 0, readable: 0, video: 0, still: 0, view: 0, off: 0 })
    const r = rows.get(c.src)
    r.total++
    if (isReadable(c)) r.readable++
    if (KIND_KEYS.includes(c.k)) r[c.k]++
  }
  return [...rows.values()].filter((r) => r.total > 0).sort((a, b) => b.total - a.total)
}

/** Minutes as the unit a person would say: 24 days, not 35,207 minutes. */
export function ageText(minutes) {
  if (minutes < 120) return { th: `${n(minutes)} นาที`, en: `${n(minutes)} min` }
  const hours = Math.floor(minutes / 60)
  if (hours < 48) return { th: `${n(hours)} ชั่วโมง`, en: `${n(hours)} hours` }
  const days = Math.floor(hours / 24)
  return { th: `${n(days)} วัน`, en: `${n(days)} days` }
}

function sourceLabel(r) {
  const known = SOURCES[r.id]
  return known ? t(known.th, known.en) : t(r.th || r.id, r.en || r.id)
}

export function paintFigures(data) {
  const readable = data.cameras.filter(isReadable).length
  const rows = bySource(data)
  const tbody = document.querySelector('[data-source-rows]')
  const asOf = document.querySelector('[data-catalog-at]')

  function paint() {
    const summary = document.querySelector('[data-catalog-summary]')
    if (summary) {
      const stamps = [data.loadedAt, data.upstreamAt].map(value => typeof value === 'string' ? Date.parse(value) : NaN)
      const valid = stamps.every(time => Number.isFinite(time) && time <= Date.now())
      const overdue = valid && Math.min(...stamps) < Date.now() - 30 * 60_000
      const age = valid ? Math.max(...stamps.map(time => Math.floor((Date.now() - time) / 60000))) : null
      summary.textContent = age === null
        ? t('ไม่ทราบอายุรายชื่อ — เวลาในภาพอาจเก่ากว่านี้', 'Catalogue age unknown — picture times may be older.')
        : t(`รายชื่อเมื่อ ${ageText(age).th}ที่แล้ว${overdue ? ' · อัปเดตล่าช้า' : ''} · ไม่ใช่อายุภาพ`, `Catalogue ${ageText(age).en} old${overdue ? ' · refresh overdue' : ''} · not picture age`)
    }
    const set = (k, v) => { const el = document.querySelector(`[data-fig="${k}"]`); if (el) el.textContent = n(v) }
    set('total', data.counts?.total ?? data.cameras.length)
    set('readable', readable)
    for (const k of KIND_KEYS) set(k, data.counts?.[k] ?? 0)
    // Source labels can come from upstream; escape them like any other catalogue text.
    tbody.innerHTML = rows.map((r) => `<tr>
      <td>${esc(sourceLabel(r))}</td>
      <td class="num">${n(r.total)}</td>
      <td class="num">${n(r.readable)}</td>
      ${KIND_KEYS.map((k) => `<td class="num">${n(r[k])}</td>`).join('')}
    </tr>`).join('')
    if (asOf && (data.upstreamAt || data.loadedAt)) {
      const when = new Date(data.upstreamAt || data.loadedAt)
      if (!Number.isNaN(when.getTime())) {
        const stamp = when.toLocaleString(t('th-TH', 'en-GB'), { dateStyle: 'medium', timeStyle: 'short' })
        asOf.textContent = data.origin === 'disk'
          ? t(`ใช้รายชื่อที่บันทึกไว้ ข้อมูลต้นทางเมื่อ ${stamp} พยายามอัปเดตทุก 10 นาที`, `Using the saved catalogue. Upstream snapshot: ${stamp}. Refresh attempts run every 10 minutes.`)
          : t(`ข้อมูลรายชื่อจากต้นทางเมื่อ ${stamp} พยายามอัปเดตทุก 10 นาที`, `Upstream catalogue snapshot: ${stamp}. Refresh attempts run every 10 minutes.`)
      }
    }
  }
  paint()
  onLang(paint)
  setInterval(paint, 60_000)
}
