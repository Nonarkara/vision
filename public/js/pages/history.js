// /history — six stops, one on screen at a time. Without this script every stop
// is readable, one under the other, and the timeline is a list of links.
import '../core/site.js?v=1.31.2'
import { lang, onLang } from '../core/i18n.js?v=1.31.2'

const tabs = [...document.querySelectorAll('[data-era]')]
const panels = [...document.querySelectorAll('[data-era-panel]')]
const known = (id) => panels.some((panel) => panel.id === id)

function show(id) {
  for (const tab of tabs) {
    const on = tab.dataset.era === id
    tab.setAttribute('aria-selected', String(on))
    tab.tabIndex = on ? 0 : -1
  }
  for (const panel of panels) panel.hidden = panel.id !== id
  // Fetch the next stop's photographs now, so Next never opens on a gap.
  const after = panels[panels.findIndex((panel) => panel.id === id) + 1]
  for (const img of after?.querySelectorAll('img') ?? []) img.loading = 'eager'
}

// A click is a step the Back button can undo; arrowing past a tab is not.
function open(id, { focus, step = true } = {}) {
  show(id)
  if (location.hash !== `#${id}`) history[step ? 'pushState' : 'replaceState'](null, '', `#${id}`)
  if (focus) document.getElementById(focus).focus({ preventScroll: true })
}

for (const [i, tab] of tabs.entries()) {
  tab.addEventListener('click', (e) => { e.preventDefault(); open(tab.dataset.era) })
  tab.addEventListener('keydown', (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
    if (e.key === ' ') { e.preventDefault(); open(tab.dataset.era) }
    if (to === undefined) return
    e.preventDefault()
    const next = tabs[(to + tabs.length) % tabs.length]
    open(next.dataset.era, { focus: next.id, step: false })
  })
}

// "Next" puts the reader back at the top of the line, on the new stop.
for (const link of document.querySelectorAll('[data-era-next]')) link.addEventListener('click', (e) => {
  e.preventDefault()
  const id = link.hash.slice(1)
  open(id, { focus: id })
  window.scrollTo({ top: 0 })
})

const follow = () => show(known(location.hash.slice(1)) ? location.hash.slice(1) : tabs[0].dataset.era)
window.addEventListener('popstate', follow)
follow()

function describe() {
  for (const img of document.querySelectorAll('.era-photo img')) img.alt = img.dataset[`alt${lang()[0].toUpperCase()}${lang().slice(1)}`]
}
onLang(describe)
describe()
