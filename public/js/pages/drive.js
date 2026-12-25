import { queues } from '../drive/control.js?v=1.31.1'
// Drive: six cars on a test track, each telling you what it sees and why it
// does what it does. The simulation is in /js/drive; this file only wires it
// to the canvas, the buttons and the car cards.

import '../core/site.js?v=1.31.1'
import { lang, count, onLang } from '../core/i18n.js?v=1.31.1'
import { mountGate } from './captcha.js?v=1.31.1'
import { writeGate } from '../drive/captcha.js?v=1.31.1'
import { createWorld, step, DT } from '../drive/sim.js?v=1.31.1'
import { createDriveView } from '../drive/render.js?v=1.31.1'
import { sightRange } from '../drive/perceive.js?v=1.31.1'
import { palette, fit, drawTrack, drawWorld } from '../drive/draw.js?v=1.31.1'
import { sayDecision, saySeen, sayUnnamed, speedKmh, STYLE_NAME } from '../drive/say.js?v=1.31.1'

const root = document.querySelector('[data-drive]')
const canvas = root.querySelector('[data-track]')
const ctx = canvas.getContext('2d')
const hero = root.querySelector('[data-hero]')
const heroView = createDriveView(hero)
hero.parentElement.append(root.querySelector('[data-hero-full]'), root.querySelector('[data-orbit-hint]'))
let viewMode = 'follow'
const heroName = root.querySelector('[data-hero-name]')

// ── The gate ──────────────────────────────────────────────────────────
// The road opens immediately. Image labelling remains an optional exercise.
const gateEl = document.querySelector('[data-gate]')
const replay = gateEl?.querySelector('[data-gate-replay]')
let through = false
function openRoom() {
  if (through) return
  through = true
  root.hidden = false
  root.removeAttribute('aria-hidden')
  gateEl?.setAttribute('data-open', 'true')
  // data-through is separate and permanent. data-open only means "the gate is
  // collapsed", and "Try a new challenge" deliberately takes it away again so
  // the grid can come back. If the way out were hung off data-open alone, a
  // visitor who came back for another grid would find the skip button
  // reappeared — pointing at a room that is already open, and doing nothing
  // when pressed, because openRoom() has already run. A control that cannot
  // do anything is worse than no control at all.
  gateEl?.setAttribute('data-through', 'true')
  replay?.setAttribute('aria-expanded', 'false')
}
// The road opens immediately; image labelling remains an optional lesson.
openRoom()
let gate = null
try {
  gate = mountGate(gateEl, {
    onEnter: () => { writeGate(sessionStorage, 'entered'); openRoom(); document.querySelector('[data-label-lesson]').open = false; document.querySelector('[data-label-lesson] summary').focus() },
    lang,
    onLang,
    storage: sessionStorage,
  })
} catch {
  /* The optional exercise can fail without blocking the road. */
}
replay?.addEventListener('click', () => {
  gateEl.removeAttribute('data-open')
  replay.setAttribute('aria-expanded', 'true')
  gate?.replay()
})
document.querySelector('[data-label-lesson]').addEventListener('toggle', e => {
  if (e.target.open) { gateEl.removeAttribute('data-open'); replay.setAttribute('aria-expanded','true'); gate?.replay() }
})
const workspace = root.querySelector('.drive-workspace')
root.querySelectorAll('button[data-mobile-view]').forEach(b=>b.addEventListener('click',()=>{
  workspace.dataset.mobileView=b.dataset.mobileView
  root.querySelectorAll('button[data-mobile-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
}))
const roadPicker=root.querySelector('[data-road-picker]')
roadPicker.addEventListener('change',()=>root.querySelector(`[data-set="layout"][data-value="${roadPicker.value}"]`).click())
const picker = root.querySelector('[data-car-picker]')
picker.addEventListener('change',()=>{selected=Number(picker.value);syncFocus();syncHeroName()})
root.querySelector('[data-keep-clear]').addEventListener('change',e=>{settings.keepClear=e.target.checked;resetWorld()})
const cardsEl = root.querySelector('[data-cards]')
const totalsEl = root.querySelector('[data-totals]')
const focusEl = root.querySelector('[data-focus]')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

const settings = { cycling: true, weather: 'day', people: 'few', dogs: 'few', speed: 1, layout: 'two', traffic: 6, control: 'fixed', keepClear: true }
const scenarioSeed = Date.now() % 100000
let world = createWorld({ seed: scenarioSeed, ...settings })
let selected = 1
let showAll = false
let explain = true // the stripe, sight line and ring drawn on the 3D road
let playing = !reduced
let bg = null      // the static track, drawn once per size
let colours = palette()
let k = 1

// ── Buttons ───────────────────────────────────────────────────────────

function press(group, value) {
  for (const b of root.querySelectorAll(`[data-set="${group}"]`)) b.setAttribute('aria-pressed', String(b.dataset.value === String(value)))
}

root.addEventListener('click', (e) => {
  const b = e.target.closest('button')
  if (!b) return
  if (b.dataset.set) {
    const { set, value } = b.dataset
    showTry(null)
    settings[set] = ['speed', 'traffic'].includes(set) ? Number(value) : value
    if (set === 'layout' || set === 'traffic' || set === 'control') {
      if (set === 'layout' && ['city','asok'].includes(value)) { settings.traffic = value === 'asok' ? 32 : 24; settings.people = 'many'; settings.dogs = 'many'; press('traffic', settings.traffic); press('people', 'many'); press('dogs', 'many') }
      resetWorld()
    } else if (set !== 'speed') world[set] = value
    press(set, value)
  } else if (b.hasAttribute('data-play')) {
    playing = !playing
    syncPlay()
  } else if (b.hasAttribute('data-reset')) {
    resetWorld()
  } else if (b.hasAttribute('data-explain')) {
    explain = !explain
    b.setAttribute('aria-pressed', String(explain))
    paintHero(performance.now() + 50)
  } else if (b.hasAttribute('data-all')) {
    showAll = !showAll
    b.setAttribute('aria-pressed', String(showAll))
  } else if (b.dataset.car) {
    selected = Number(b.dataset.car)
    syncFocus(); syncHeroName()
  }
})

// "Try this": each experiment sets its own track, sky and car, then scrolls up to watch.
const TRIES = {
  night: { set: { weather: 'night' }, car: 3 },
  blind: { set: { weather: 'day' }, car: 1, blind: true },
  dogs: { set: { weather: 'day', dogs: 'many' }, car: 1 },
  laps: { set: { weather: 'day', people: 'many', speed: 3 }, car: 3 },
}

// What to watch for, said beside the picture and not only at the foot of the page.
const TRY_NOTES = {
  blind: ['กล้องของรถคันที่ 1 ถูกปิด แถบบนถนนหายไปเพราะรถไม่มีข้อมูลให้ตอบสนอง ดูว่ามันฝ่าไฟแดงและใครต้องหลบ', 'Car 1’s camera is covered. Its stripe is gone because it has nothing to react to. Watch it run the red light, and see who has to dodge.', '1 号车的摄像头被盖住了。条纹消失，因为它没有任何可反应的信息。看它闯红灯，谁不得不躲开。'],
  night: ['รถคันที่ 3 ใจร้อน ตอนกลางคืนมองเห็นได้ราว 17 เมตร แต่ยังอยากขับ 60 กม./ชม. เทียบเส้นที่มองเห็นถึงกับความเร็ว', 'Car 3 is hasty. At night it sees about 17 m, yet still wants to drive at 60 km/h. Compare its sight line with its speed.', '3 号车很急躁。夜里它只能看见约 17 米，却仍想开到 60 公里/小时。把视线标线和车速对比一下。'],
  dogs: ['รถคันที่ 1 ขับระวัง ดูว่ามันชะลอก่อนที่สุนัขข้างทางจะวิ่งออกมาไหม', 'Car 1 is careful. Watch whether it slows before a dog at the roadside starts to run.', '1 号车很谨慎。看它会不会在路边的狗跑出来之前就减速。'],
  laps: ['รถคันที่ 3 ใจร้อน เล่นที่ 3 เท่า เทียบจำนวนรอบกับการชนในรายการ “รถทุกคันและผลลัพธ์”', 'Car 3 is hasty, shown at 3× speed. Compare laps and crashes under “All cars and their results”.', '3 号车很急躁，以 3 倍速播放。在“所有车辆及结果”里比较圈数和碰撞次数。'],
}
let trying = null
function showTry(name) {
  trying = name
  const note = root.querySelector('[data-try-note]')
  note.hidden = !name
  note.textContent = name ? L(...TRY_NOTES[name]) : ''
  for (const b of root.querySelectorAll('.try-picks [data-try]')) b.setAttribute('aria-pressed', String(b.dataset.try === name))
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-try]')
  const plan = b && TRIES[b.dataset.try]
  if (!plan) return
  Object.assign(settings, { layout: 'practice', traffic: 6, people: 'few', dogs: 'few', speed: 1 }, plan.set)
  for (const key of ['layout', 'traffic', 'people', 'dogs', 'speed', 'weather']) press(key, settings[key])
  resetWorld()
  selected = plan.car
  if (plan.blind) world.cars[selected - 1].blind = true
  playing = true
  showTry(b.dataset.try)
  syncPlay(); syncFocus(); syncHeroName()
  // From the foot of the page, return to the picture. From beside it, stay put.
  if (!b.closest('.try-picks')) root.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
})

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect()
  const scale = canvas.width / r.width
  const x = ((e.clientX - r.left) * scale) / k, y = ((e.clientY - r.top) * scale) / k
  const near = world.cars.reduce((best, c) => (Math.hypot(c.x - x, c.y - y) < Math.hypot(best.x - x, best.y - y) ? c : best))
  if (Math.hypot(near.x - x, near.y - y) < 8) { selected = near.id; syncFocus(); syncHeroName() }
})

function syncPlay() {
  for (const b of root.querySelectorAll('[data-play]')) {
  b.setAttribute('aria-pressed', String(playing))
  b.querySelector('[data-play-label]').innerHTML = playing
    ? '<span class="th" lang="th">❚❚ หยุดชั่วคราว</span><span class="en" lang="en">❚❚ Pause</span><span class="zh" lang="zh-Hans">❚❚ 暂停</span>'
    : '<span class="th" lang="th">▶ เริ่ม</span><span class="en" lang="en">▶ Play</span><span class="zh" lang="zh-Hans">▶ 播放</span>'
  }
}

function resetWorld() {
  showTry(null)
  world = createWorld({ seed: scenarioSeed, ...settings })
  selected = Math.min(selected, world.cars.length); bg = null; acc = 0
  buildCards(); syncCards(); syncFocus(); syncHeroName(); render()
}

// ── Cards: one per car, the text twin of the picture ─────────────────

function L(th, en, zh) {
  const l = lang()
  return l === 'zh' ? zh : l === 'en' ? en : th
}

const BODY_NAME = { car: ['เก๋ง', 'Sedan', '轿车'], pickup: ['กระบะ', 'Pickup', '皮卡'], truck: ['รถบรรทุก', 'Lorry', '货车'], bus: ['รถบัส', 'Bus', '公交车'] }
function buildCards() {
  roadPicker.innerHTML=Array.from(root.querySelectorAll('[data-set="layout"]')).map(b=>`<option value="${b.dataset.value}">${(b.querySelector('.'+lang())??b.querySelector('.en')).textContent.trim()}</option>`).join('')
  roadPicker.value=settings.layout
  picker.innerHTML = world.cars.map(c=>`<option value="${c.id}">${c.id} · ${L(...BODY_NAME[c.body])} · ${STYLE_NAME[c.styleName][lang()==='th'?0:lang()==='zh'?2:1]}</option>`).join('')
  root.querySelector('[data-asok-credit]').hidden = settings.layout !== 'asok'
  root.querySelector('[data-layout-hint]').hidden = settings.layout !== 'asok'
  root.querySelector('[data-layout-hint]').textContent = settings.layout === 'asok'
    ? L('อโศก–สุขุมวิท: แนวถนนจากแผนที่จริง เลน จุดข้าม ทางวนกลับ และไฟเป็นข้อสมมติในการสอน', 'Asok–Sukhumvit: mapped road alignment; lanes, crossings, return loops and signals are teaching assumptions.', '阿索克–素坤逸：道路走向来自地图；车道、过街点、回程环路和信号均为教学假设。')
    : L('เลือกถนน แล้วเลือกรถเพื่อดูว่าเห็นอะไรและทำไมจึงเบรก', 'Choose a road, then a car to see what it sees and why it brakes.', '选择道路及车辆，观察它看见什么、为什么刹车。')
  // A road without lights has no signal settings to offer.
  root.querySelector('[data-signals]').hidden = Object.values(world.track).every(r=>r.stopS==null)

  cardsEl.innerHTML = world.cars.map((c) => `
    <button class="car-card" type="button" data-car="${c.id}" data-style="${c.styleName}">
      <span class="car-id num">${c.id}</span>
      <span class="car-name"><span class="th" lang="th">${STYLE_NAME[c.styleName][0]} · วง ${c.route.id}</span><span class="en" lang="en">${STYLE_NAME[c.styleName][1]} · loop ${c.route.id}</span><span class="zh" lang="zh-Hans">${STYLE_NAME[c.styleName][2]} · 环线 ${c.route.id}</span></span>
      <span class="car-score num" data-score></span>
      <span class="car-say" data-say></span>
    </button>`).join('')
}

function syncCards() {
  const l = lang()
  for (const c of world.cars) {
    const el = cardsEl.querySelector(`[data-car="${c.id}"]`)
    el.setAttribute('aria-pressed', String(c.id === selected))
    el.classList.toggle('is-crashed', c.frozen > 0)
    const hit = c.wasHit ? L(` · ถูกชน ${c.wasHit}`, ` · hit by others ${c.wasHit}`, ` · 被撞 ${c.wasHit}`) : ''
    el.querySelector('[data-score]').textContent = l === 'en'
      ? `${count(c.laps, 'lap')} · ${count(c.crashes, 'crash caused', 'crashes caused')} · ${count(c.hitPeople, 'person', 'people')} · ${count(c.hitDogs, 'dog hit', 'dogs hit')}${hit}`
      : l === 'zh'
        ? `${c.laps} 圈 · 造成碰撞 ${c.crashes} · 撞到人 ${c.hitPeople} · 撞到狗 ${c.hitDogs}${hit}`
        : `${c.laps} รอบ · ก่อเหตุชน ${c.crashes} · ชนคน ${c.hitPeople} · ชนสุนัข ${c.hitDogs}${hit}`
    el.querySelector('[data-say]').textContent = sayDecision(c, world, l)
  }
  const sum = (f) => world.cars.reduce((n, c) => n + f(c), 0)
  const mm = String(Math.floor(world.t / 60)).padStart(2, '0'), ss = String(Math.floor(world.t % 60)).padStart(2, '0')
  const laps = sum((c) => c.laps), crashes = sum((c) => c.crashes), people = sum((c) => c.hitPeople), dogs = sum((c) => c.hitDogs)
  const q=queues(world), passed=world.statistics.passed, stopped=(world.statistics.stoppedSeconds/world.cars.length).toFixed(1)
  const colour={red:L('แดง','red','红'),amber:L('เหลือง','amber','黄'),green:L('เขียว','green','绿')}
  const light={A:colour[world.light.A],B:colour[world.light.B]}
  const line = L(`A ${light.A} · B ${light.B} · รถรอ ${q.A}/${q.B} · ผ่านเส้น ${passed} · หยุด ${stopped} วินาที/คัน`, `A ${light.A} · B ${light.B} · queued ${q.A}/${q.B} · crossings ${passed} · stopped ${stopped} s/car`, `A ${light.A} · B ${light.B} · 排队 ${q.A}/${q.B} · 通过 ${passed} · 停车 ${stopped} 秒/车`)
  root.querySelector('[data-traffic-readout]').textContent=line
  totalsEl.textContent = l === 'en'
    ? `${mm}:${ss} · ${count(laps, 'lap')} · ${count(crashes, 'crash')} · ${count(people, 'person hit', 'people hit')} · ${count(dogs, 'dog hit', 'dogs hit')}`
    : l === 'zh'
      ? `${mm}:${ss} · ${laps} 圈 · 碰撞 ${crashes} · 撞到人 ${people} · 撞到狗 ${dogs}`
      : `${mm}:${ss} · ${laps} รอบ · ชน ${crashes} · ชนคน ${people} · ชนสุนัข ${dogs}`
}

function syncFocus() {
  const c = world.cars[selected - 1], l = lang()
  focusEl.querySelector('[data-focus-sees]').textContent = saySeen(c, l)
  const unnamed = sayUnnamed(c, world, l)
  const unnamedRow = focusEl.querySelector('[data-focus-unnamed-row]')
  // Hide the whole row, label and all: a "Cannot name" heading with nothing
  // under it reads as a broken readout, not as "nothing to report right now".
  unnamedRow.querySelector('[data-focus-unnamed]').textContent = unnamed
  unnamedRow.hidden = !unnamed
  focusEl.querySelector('[data-focus-does]').textContent = sayDecision(c, world, l)
  cardsEl.querySelectorAll('[data-car]').forEach((el) => el.setAttribute('aria-pressed', String(Number(el.dataset.car) === selected)))
}

function toggleBlind() {
  showTry(null)
  const c=world.cars[selected-1];c.blind=!c.blind;c.tracks.clear();syncFocus();syncHeroName()
}
function syncHeroName() {
  const c = world.cars[selected - 1]
  picker.value=String(selected)
  const range = Math.round(sightRange(c, world.weather))
  root.querySelector('[data-hero-blind]').setAttribute('aria-pressed',String(c.blind))
  root.querySelector('[data-hero-blind]').textContent=c.blind
    ? L('เปิดกล้องรถคันนี้','Uncover this camera','揭开这辆车的摄像头')
    : L('ปิดกล้องรถคันนี้','Cover this camera','盖住这辆车的摄像头')
  const speed = `${speedKmh(c)} ${L('กม./ชม.', 'km/h', '公里/小时')}`
  heroName.textContent = `${speed} · ${c.blind
    ? L('กล้องถูกปิด', 'camera covered', '摄像头被盖住')
    : L(`มองเห็น ${range} ม.`, `sees ${range} m`, `看见 ${range} 米`)}`
}

const dialog = document.querySelector('[data-driver-dialog]')
const windshield = dialog.querySelector('[data-windshield]')
const driverView = createDriveView(windshield)
const SKIES = ['day', 'rain', 'night', 'sun']
function cycleCar(delta) { selected = (selected - 1 + delta + world.cars.length) % world.cars.length + 1; syncFocus(); syncHeroName() }
function cycleWeather() { showTry(null); settings.weather = world.weather = SKIES[(SKIES.indexOf(world.weather) + 1) % SKIES.length]; press('weather', world.weather); syncHeroName() }
// One painter for both the hero band and the full-screen dialog: size the
// backing store to the element, then let perspective.js draw the same frame.
function blitView(cv, view) {
  if (!cv.clientWidth) return
  const c = world.cars[selected - 1], w = Math.max(1, cv.clientWidth), h = Math.max(1, cv.clientHeight)
  view.paint(c, world, w, h, lang(), viewMode, { lead: playing ? Math.min(acc, DT) : 0, orbit, explain })
}
function repaint() { paintHero(performance.now() + 50); paintDriver(true) }
const orbit = { yaw: 0, lift: 0, zoom: 1 }
const orbitHint = root.querySelector('[data-orbit-hint]')
const canOrbit = (surface) => surface.dataset.renderer === 'webgl2' && (viewMode === 'follow' || viewMode === 'above')
function syncView() {
  for (const b of document.querySelectorAll('[data-view]')) {
    const surface = b.closest('dialog') ? windshield : hero, works = surface.dataset.renderer === 'webgl2'
    // The 2D fallback can only draw the camera's own picture.
    b.disabled = !works && b.dataset.view !== 'camera'
    b.setAttribute('aria-pressed', String(b.dataset.view === (works ? viewMode : 'camera')))
  }
  for (const surface of [hero, windshield]) surface.classList.toggle('can-orbit', canOrbit(surface))
  if (!canOrbit(hero)) orbitHint.hidden = true
  const flat = hero.dataset.renderer !== 'webgl2'
  root.querySelector('[data-explain]').disabled = flat
  root.querySelector('[data-flat-note]').hidden = !flat
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-view]')
  if (!b) return
  viewMode = b.dataset.view
  Object.assign(orbit, { yaw: 0, lift: 0, zoom: 1 })
  syncView(); repaint()
})
function look(yaw, lift, zoom = 1) {
  orbit.yaw = Math.atan2(Math.sin(orbit.yaw + yaw), Math.cos(orbit.yaw + yaw))
  orbit.lift = Math.max(-.7, Math.min(1, orbit.lift + lift))
  orbit.zoom = Math.max(.5, Math.min(2.2, orbit.zoom * zoom))
  orbitHint.hidden = true
  repaint()
}
for (const surface of [hero, windshield]) {
  // Sideways drags turn the view. On touch, up and down still scrolls the page.
  // One finger or the mouse turns the view; a second finger is a pinch, and
  // belongs to the browser.
  let from = null
  surface.addEventListener('pointerdown', (e) => {
    if (!canOrbit(surface) || e.button) return
    if (from) { from = null; return }
    from = { id: e.pointerId, x: e.clientX, y: e.clientY }
    surface.setPointerCapture(e.pointerId)
  })
  surface.addEventListener('pointermove', (e) => {
    if (from?.id !== e.pointerId) return
    const dx = e.clientX - from.x, dy = e.clientY - from.y
    from = { id: e.pointerId, x: e.clientX, y: e.clientY }
    look(dx * .008, e.pointerType === 'touch' ? 0 : dy * .006)
  })
  for (const end of ['pointerup', 'pointercancel', 'lostpointercapture']) surface.addEventListener(end, () => { from = null })
  surface.addEventListener('keydown', (e) => {
    const move = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08], '+': [0, 0, .9], '=': [0, 0, .9], '-': [0, 0, 1.1] }[e.key]
    if (!move || !canOrbit(surface) || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault(); look(...move)
  })
}
syncView()
document.addEventListener('driveviewchange', syncView)

function openDriver() { if (!dialog.open) dialog.showModal(); paintDriver() }
root.querySelector('[data-hero-full]').addEventListener('click', openDriver)
root.querySelector('[data-hero-blind]').addEventListener('click', () => toggleBlind())
dialog.querySelector('[data-driver-close]').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
for (const [sel, delta] of [['prev', -1], ['next', 1]]) dialog.querySelector(`[data-driver-${sel}]`).addEventListener('click', () => { cycleCar(delta); paintDriver() })
dialog.querySelector('[data-driver-pause]').addEventListener('click', () => { playing = !playing; syncPlay(); paintDriver() })
dialog.querySelector('[data-driver-blind]').addEventListener('click', () => toggleBlind())
dialog.querySelector('[data-driver-weather]').addEventListener('click', () => { cycleWeather(); paintDriver() })
let driverFrameAt = 0, heroFrameAt = 0
// Draw every display frame where the machine keeps up. When frames arrive late,
// halve the rate, and try the full rate again after a calm spell.
let gap = 0, late = 0, calm = 0
function pace(dt) {
  if (dt > .024) { late++; calm = 0 } else { calm++; if (calm % 20 === 0) late = Math.max(0, late - 1) }
  if (late > 12 && !gap) { gap = 30; late = 0 }
  if (gap && calm > 900) { gap = 0; calm = late = 0 }
}
function paintHero(now) {
  if (now - heroFrameAt < gap) return
  heroFrameAt = now
  blitView(hero, heroView)
}
function paintDriver(force) {
  if (!dialog.open) return
  const now = performance.now()
  if (!force && now - driverFrameAt < gap) return
  driverFrameAt = now
  blitView(windshield, driverView)
  const c = world.cars[selected - 1], d = c.decision
  const range = Math.round(sightRange(c, world.weather))
  const sky = { day: ['กลางวัน', 'Day', '白天'], rain: ['ฝน', 'Rain', '雨'], night: ['กลางคืน', 'Night', '夜晚'], sun: ['แดดจ้า', 'Sun glare', '强光'] }[world.weather]
  dialog.querySelector('[data-driver-title]').textContent = L(`รถ ${c.id} · ${STYLE_NAME[c.styleName][0]}`, `Car ${c.id} · ${STYLE_NAME[c.styleName][1]}`, `第 ${c.id} 辆车 · ${STYLE_NAME[c.styleName][2]}`)
  dialog.querySelector('[data-driver-speed]').textContent = `${speedKmh(c)} ${L('กม./ชม.', 'km/h', '公里/小时')} · ${L('มองเห็น', 'view', '视野')} ${range} ${L('ม.', 'm', '米')} · ${L(...sky)} ${playing ? '' : '⏸'}`
  dialog.querySelector('[data-driver-action]').textContent = sayDecision(c, world, lang())
  const room = d.dist == null
    ? L('ยังไม่มีอุปสรรคที่ต้องหยุด', 'No stopping obstacle selected', '尚未选定需要停下的障碍')
    : `${L('ระยะถึงอุปสรรค', 'Gap to obstacle', '与障碍的距离')} ${d.dist.toFixed(1)} ${L('ม.', 'm', '米')}`
  dialog.querySelector('[data-driver-math]').textContent = `${room} · ${L('ระยะที่ต้องการ', 'preferred gap', '期望间距')} ${d.desiredGap == null ? '—' : d.desiredGap.toFixed(1)} ${L('ม.', 'm', '米')} · ${L('ปรับความเร็ว', 'speed change', '速度变化')} ${(d.acc * 3.6).toFixed(1)} ${L('กม./ชม. ต่อวินาที', 'km/h each second', '公里/小时每秒')}\n${L('คำนวณจากระยะ ความเร็วที่เข้าใกล้ และระยะปลอดภัย เลือกคำขอเบรกที่ระวังที่สุด', 'Speed comes from distance, closing speed and a safety gap. The strongest braking request wins.', '速度由距离、接近速度和安全间距算出。最谨慎的刹车请求胜出。')}`
}

// ── The loop ──────────────────────────────────────────────────────────

function render() {
  if (!canvas.clientWidth) return
  k = fit(canvas)
  if (!bg || bg.width !== canvas.width) {
    colours = palette()
    bg = Object.assign(document.createElement('canvas'), { width: canvas.width, height: canvas.height })
    drawTrack(bg.getContext('2d'), k, world.track, colours, world.street)
  }
  ctx.drawImage(bg, 0, 0)
  drawWorld(ctx, k, world, colours, { selected, showAll, lang: lang() })
}

let inView = true, heroInView = true
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting }).observe(canvas)
new IntersectionObserver(([entry]) => { heroInView = entry.isIntersecting }).observe(hero)
let last = performance.now(), acc = 0, textT = 0
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000)
  last = now
  pace(dt)
  if (playing && !document.hidden && (inView || heroInView || dialog.open)) {
    acc += dt * settings.speed
    while (acc >= DT) { step(world); acc -= DT }
  }
  if (!document.hidden && (inView || dialog.open)) {
    // Behind the gate the canvas has no width yet; drawing at scale 0 is wasted
    // work and can leave a zero-sized backing store the first time it appears.
    if (inView && canvas.clientWidth) render()
    paintDriver()
  }
  if (!document.hidden && !dialog.open && heroInView && hero.clientWidth) paintHero(now)
  textT += dt
  if (textT > 0.25 && !document.hidden && (inView || heroInView || dialog.open)) { textT = 0; syncCards(); syncFocus(); syncHeroName() }
  requestAnimationFrame(frame)
}

new ResizeObserver(() => { bg = null }).observe(canvas)
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { bg = null })
onLang(() => { buildCards(); syncCards(); syncFocus(); syncHeroName(); showTry(trying) })

buildCards()
syncPlay()
syncCards()
syncFocus()
syncHeroName()
requestAnimationFrame(frame)

// On a phone the street comes first and the buttons that change it follow. The
// elements themselves move, so Tab and a screen reader meet them in that order.
const phone = matchMedia('(max-width: 900px)')
const place = document.createComment('road and try buttons')
const chooseRow = ['.road-picker', '.scenario-picks', '.try-picks', '.try-note'].map((q) => root.querySelector(q))
const heroBar = root.querySelector('.hero-bar'), heroPicture = heroBar.nextElementSibling
chooseRow[0].before(place)
function arrange() {
  if (phone.matches) { root.querySelector('.drive-workspace').after(chooseRow[2], chooseRow[3], chooseRow[0], chooseRow[1]); heroPicture.after(heroBar) }
  else { place.after(...chooseRow); heroPicture.before(heroBar) }
}
phone.addEventListener('change', arrange)
arrange()
