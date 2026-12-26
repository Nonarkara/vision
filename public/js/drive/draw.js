// Drawing the track from above. Colours keep the site's rule: Jasper Red is
// only ever what a machine sees — the cones and the boxes. The traffic light
// is the one exception, because a red light has to look red.

import { WORLD, LANE, RING, ZEBRAS, LIGHT, at } from './track.js?v=1.33.0'
import { FOV, sightRange } from './perceive.js?v=1.33.0'
import { VEHICLES } from './sim.js?v=1.33.0'
import { vehicleState } from './vehicle.js?v=1.33.0'
import { ITEMS, STREET, offset } from './street.js?v=1.33.0'

const LIGHT_RGB = { red: '#e8412b', amber: '#f4c430', green: '#5fc46b' }

export function palette() {
  const css = getComputedStyle(document.documentElement)
  const v = (k) => css.getPropertyValue(k).trim()
  return {
    // Three instrument steps, well apart, so three surfaces read as three
    // surfaces from above: verge, footway, carriageway. Hardware, not content,
    // so they stay in the black ramp and never borrow a plate hue.
    ground: v('--black'), pave: v('--black-2'), road: v('--black-3'),
    kerb: v('--gray'), block: v('--indigo'),
    mark: v('--gray'), white: v('--white'),
    ivory: v('--ivory'), gray: v('--gray'), indigo: v('--indigo'), jasper: v('--jasper'), black: v('--black'),
  }
}

/** The localised name a detection label prints. Keys come from ITEMS in street.js. */
export function labelName(label, lang) {
  const row = ITEMS[label]
  return row ? row.label[lang === 'en' ? 1 : lang === 'zh' ? 2 : 0] : label
}

/** Size the canvas to its box (sharp on high-DPI screens); returns metres → pixels. */
export function fit(canvas) {
  const dpr = Math.min(3, window.devicePixelRatio || 1)
  const w = canvas.clientWidth
  const h = (w * WORLD.h) / WORLD.w
  if (canvas.width !== Math.round(w * dpr)) {
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
  }
  return (w / WORLD.w) * dpr
}

/** The static layer: roads, island, zebras, stop lines, footways, buildings. */
export function drawTrack(ctx, k, track, c, street) {
  ctx.fillStyle = c.ground
  ctx.fillRect(0, 0, WORLD.w * k, WORLD.h * k)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  for (const route of Object.values(track)) {
    ctx.strokeStyle = c.road
    ctx.lineWidth = LANE * 2 * k
    ctx.beginPath()
    route.pts.forEach((p, i) => (i ? ctx.lineTo(p.x * k, p.y * k) : ctx.moveTo(p.x * k, p.y * k)))
    ctx.closePath()
    ctx.stroke()
  }
  if (track.layout === 'practice' || track.layout === 'city') {
  ctx.fillStyle = c.indigo
  ctx.beginPath()
  ctx.arc(RING.x * k, RING.y * k, (RING.r - LANE - 0.4) * k, 0, 2 * Math.PI)
  ctx.fill()
  }
  // The hand-placed city blocks that used to be hardcoded here are gone:
  // street.js builds the buildings from the footway, so a block is always
  // standing where a street actually is, at the right distance back from it.

  for (const route of Object.values(track)) {
    // One-way arrows every 30 m, so the direction of travel is obvious.
    ctx.fillStyle = c.mark
    for (let s = 20; s < route.len; s += 30) {
      const p = at(route, s)
      if (p.ring || p.junction) continue
      chevron(ctx, p.x * k, p.y * k, p.h, 1.3 * k)
    }
    if (route.stopS != null) {
      const p = at(route, route.stopS)
      ctx.strokeStyle = c.white
      ctx.lineWidth = 0.5 * k
      const nx = -Math.sin(p.h), ny = Math.cos(p.h)
      ctx.beginPath()
      ctx.moveTo((p.x + nx * LANE) * k, (p.y + ny * LANE) * k)
      ctx.lineTo((p.x - nx * LANE) * k, (p.y - ny * LANE) * k)
      ctx.stroke()
    }
  }
  ctx.fillStyle = c.white
  for (const z of track.zebras) {
    for (let i = -2; i <= 2; i++) ctx.fillRect((z.x + i * 0.9 - 0.3) * k, (z.y - LANE) * k, 0.6 * k, LANE * 2 * k)
  }
  if (street) drawStreet(ctx, k, street, c)
}

/**
 * The street itself, seen from above: footways behind a kerb line, and the
 * shophouses set back behind those. Neither is a road marking, so neither is
 * drawn in road paint — a footway is a raised slab and a building is a block,
 * and from above the only honest difference is which tone they are.
 */
function drawStreet(ctx, k, street, c) {
  for (const fw of street.footways) {
    if (fw.kerb.length < 2) continue
    ctx.beginPath()
    fw.kerb.forEach((p, i) => (i ? ctx.lineTo(p.x * k, p.y * k) : ctx.moveTo(p.x * k, p.y * k)))
    for (let i = fw.back.length - 1; i >= 0; i--) ctx.lineTo(fw.back[i].x * k, fw.back[i].y * k)
    ctx.closePath()
    ctx.fillStyle = c.pave
    ctx.fill()
    // The kerb itself: one line, at the real 3.2 m from the centreline.
    ctx.strokeStyle = c.kerb
    ctx.lineWidth = Math.max(1, 0.22 * k)
    ctx.beginPath()
    fw.kerb.forEach((p, i) => (i ? ctx.lineTo(p.x * k, p.y * k) : ctx.moveTo(p.x * k, p.y * k)))
    ctx.stroke()
  }
  // Buildings last: they sit behind everything and must not be overpainted.
  for (const it of street.items) {
    if (it.kind !== 'building') continue
    ctx.save()
    ctx.translate(it.x * k, it.y * k)
    ctx.rotate(it.h)
    ctx.fillStyle = c.block
    ctx.fillRect((-it.depth / 2) * k, (-it.width / 2) * k, it.depth * k, it.width * k)
    ctx.restore()
  }
}

function chevron(ctx, x, y, h, size) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(h)
  ctx.beginPath()
  ctx.moveTo(size, 0)
  ctx.lineTo(-size * 0.6, -size * 0.7)
  ctx.lineTo(-size * 0.2, 0)
  ctx.lineTo(-size * 0.6, size * 0.7)
  ctx.closePath()
  ctx.globalAlpha = 0.5
  ctx.fill()
  ctx.restore()
}

/** Everything that moves. `selected` is the car whose eyes we look through. */
/**
 * Lamp posts, poles, signs and everything at the kerb, drawn at its real
 * footprint. These are the things the camera walks past without naming: from
 * above a lamp post is a 0.3 m square, which is exactly why it is easy to miss
 * and exactly why there is no box on it.
 */
function drawFurniture(ctx, k, world, c) {
  for (const it of world.street.items) {
    if (it.kind === 'building') continue        // static layer, already painted
    if (it.kind === 'person' || it.kind === 'dog') continue  // drawn with the walkers
    const dims = ITEMS[it.kind]?.dims
    if (!dims) continue
    ctx.save()
    ctx.translate(it.x * k, it.y * k)
    ctx.rotate(it.h)
    const L = dims.L * k, W = dims.W * k
    // Lamps, poles and signs stand upright; seen from above they are a footprint
    // plus the faint circle of what they shade.
    if (it.kind === 'lamp' || it.kind === 'pole' || it.kind === 'tree') {
      ctx.fillStyle = c.gray
      ctx.fillRect(-W / 2, -W / 2, W, W)
      ctx.globalAlpha = 0.18
      ctx.beginPath()
      ctx.arc(0, 0, Math.max(2, 1.6 * k), 0, 2 * Math.PI)
      ctx.fill()
    } else if (it.kind === 'bicycle' || it.kind === 'motorcycle') {
      ctx.fillStyle = c.ivory
      ctx.fillRect(-L / 2, -W / 2, L, W)
      ctx.fillStyle = c.black
      ctx.beginPath()
      ctx.arc(-L * 0.32, 0, Math.max(1, W * 0.42), 0, 2 * Math.PI)
      ctx.arc(L * 0.32, 0, Math.max(1, W * 0.42), 0, 2 * Math.PI)
      ctx.fill()
    } else if (it.kind === 'stopSign') {
      // White, not Jasper Red. Red belongs to the machine: only a detection box
      // and its confidence are ever signal-coloured, never the object itself.
      ctx.fillStyle = c.white
      ctx.beginPath()
      ctx.arc(0, 0, Math.max(2, 0.45 * k), 0, 2 * Math.PI)
      ctx.fill()
    } else {
      ctx.fillStyle = c.gray
      ctx.globalAlpha = 0.75
      ctx.fillRect(-L / 2, -W / 2, L, W)
    }
    ctx.restore()
  }
}

export function drawWorld(ctx, k, world, c, { selected, showAll, lang }) {
  drawLights(ctx, k, world, c)
  drawFurniture(ctx, k, world, c)

  for (const car of world.cars) {
    const sel = car.id === selected
    if (!sel && !showAll) continue
    const R = car.blind ? 0 : sightRange(car, world.weather)
    ctx.fillStyle = c.jasper
    ctx.globalAlpha = sel ? 0.13 : 0.05
    ctx.beginPath()
    ctx.moveTo(car.x * k, car.y * k)
    ctx.arc(car.x * k, car.y * k, R * k, car.h - FOV / 2, car.h + FOV / 2)
    ctx.closePath()
    ctx.fill()
    ctx.globalAlpha = 1
  }

  for (const w of world.walkers) {
    if (w.rider) {
      ctx.save()
      ctx.translate(w.x * k, w.y * k)
      ctx.rotate(w.h)
      ctx.fillStyle = c.white
      ctx.fillRect(-1.05*k,-.24*k,2.1*k,.48*k)
      ctx.restore()
    } else if (w.kind === 'person') {
      ctx.fillStyle = c.white
      ctx.beginPath()
      ctx.arc(w.x * k, w.y * k, Math.max(3, 0.55 * k), 0, 2 * Math.PI)
      ctx.fill()
    } else {
      const h = Math.atan2(w.vy || w.ny, w.vx || w.nx)
      ctx.save()
      ctx.translate(w.x * k, w.y * k)
      ctx.rotate(h)
      ctx.fillStyle = c.ivory
      ctx.fillRect(-0.6 * k, -0.28 * k, 1.2 * k, 0.56 * k)
      ctx.fillRect(0.45 * k, -0.35 * k, 0.45 * k, 0.7 * k)
      ctx.restore()
    }
  }

  for (const car of world.cars) drawCar(ctx, k, car, c, car.id === selected)

  for (const car of world.cars) {
    if (car.id !== selected && !showAll) continue
    for (const tr of car.tracks.values()) {
      const o = tr.obj
      // The object's real footprint — a lorry's box is a lorry's size. Street
      // furniture has no dims of its own, so it borrows the class table's.
      const dims = o.dims ?? ITEMS[o.kind]?.dims
      const half = (dims ? Math.max(dims.L, dims.W) / 2 + 0.5 : o.kind === 'dog' ? 1.1 : 0.9) * k
      ctx.strokeStyle = c.jasper
      ctx.lineWidth = car.id === selected ? 2 : 1
      ctx.setLineDash(world.t - tr.last > .2 ? [4,3] : [])
      ctx.strokeRect(o.x * k - half, o.y * k - half, half * 2, half * 2)
      ctx.setLineDash([])
      if (car.id !== selected || car.decision.targetId !== o.id) continue
      const text = `${labelName(tr.label, lang)} ${Math.round(tr.conf * 100)}%`
      ctx.font = `600 ${Math.max(10, 1.9 * k)}px "IBM Plex Mono", monospace`
      const tw = ctx.measureText(text).width
      ctx.fillStyle = c.jasper
      ctx.fillRect(o.x * k - half, o.y * k - half - 2.4 * k, tw + 0.8 * k, 2.4 * k)
      ctx.fillStyle = c.black
      ctx.fillText(text, o.x * k - half + 0.4 * k, o.y * k - half - 0.6 * k)
    }
  }

  for (const e of world.events) {
    const age = world.t - e.t
    ctx.strokeStyle = c.jasper
    ctx.lineWidth = 3
    ctx.globalAlpha = Math.max(0, 1 - age / 2.5)
    ctx.beginPath()
    ctx.arc(e.x * k, e.y * k, (2 + age * 4) * k, 0, 2 * Math.PI)
    ctx.stroke()
    ctx.globalAlpha = 1
  }
}

/** A vehicle at its real Thai size, seen from above: 4.4 × 1.8 m sedans,
 *  5.3 m pickups, 9.6 m lorries with a separate cab, 12 m buses. */
function drawCar(ctx, k, car, c, sel) {
  const dims = car.dims ?? VEHICLES.car
  ctx.save()
  ctx.translate(car.x * k, car.y * k)
  ctx.rotate(car.h)
  const L = dims.L * k, W = dims.W * k
  const body = car.styleName === 'careful' ? c.white : car.styleName === 'normal' ? c.gray : c.ivory
  const rig = vehicleState(car)
  // The wheels belong at the axles, with only the front pair turned.
  for (const x of [-L * .31, L * .31]) for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(x, side * W * .48); ctx.rotate(x > 0 ? rig.steering : 0)
    ctx.fillStyle = c.black; ctx.fillRect(-rig.radius * k, -W * .10, rig.radius * 2 * k, W * .20)
    ctx.fillStyle = c.gray; ctx.fillRect(-rig.radius * k * .38, -W * .10, rig.radius * k * .76, W * .20)
    ctx.restore()
  }
  ctx.fillStyle = body
  // Chamfered body corners show a nose and a tail rather than a rectangle.
  ctx.beginPath(); ctx.moveTo(-L*.5,-W*.36); ctx.lineTo(-L*.44,-W*.5)
  ctx.lineTo(L*.40,-W*.5); ctx.quadraticCurveTo(L*.51,-W*.44,L*.5,-W*.29)
  ctx.lineTo(L*.5,W*.29); ctx.quadraticCurveTo(L*.51,W*.44,L*.4,W*.5)
  ctx.lineTo(-L*.44,W*.5); ctx.lineTo(-L*.5,W*.36);ctx.closePath();ctx.fill()
  ctx.fillStyle = c.black
  if (car.body === 'truck') {
    ctx.fillRect(L*.18,-W*.50,L*.065,W)
    ctx.fillRect(L*.37,-W*.37,L*.07,W*.74)
    ctx.strokeStyle=c.gray;ctx.lineWidth=Math.max(.6,k*.07)
    for(let x=-.43;x<.15;x+=.10){ctx.beginPath();ctx.moveTo(x*L,-W*.38);ctx.lineTo(x*L,W*.38);ctx.stroke()}
  } else if (car.body === 'bus') {
    ctx.fillRect(L*.41,-W*.36,L*.035,W*.72)
    for(let x=-.40;x<.38;x+=.12){ctx.fillRect(x*L,-W*.43,L*.075,W*.10);ctx.fillRect(x*L,W*.33,L*.075,W*.10)}
    ctx.fillStyle=c.gray;ctx.fillRect(-L*.28,-W*.23,L*.18,W*.46);ctx.fillRect(L*.06,-W*.23,L*.13,W*.46)
  } else {
    if(car.body==='pickup'){
      ctx.fillRect(-L*.43,-W*.36,L*.37,W*.72)
      ctx.fillStyle=c.gray
      for(let x=-.39;x<-.1;x+=.06)ctx.fillRect(x*L,-W*.28,Math.max(.5,L*.008),W*.56)
    }
    const rear=car.body==='pickup'?-.01:-.30,front=car.body==='pickup'?.29:.24
    ctx.fillStyle=c.black
    ctx.beginPath();ctx.moveTo(L*rear,-W*.35);ctx.lineTo(L*(rear+.10),-W*.42);ctx.lineTo(L*front,-W*.34);ctx.lineTo(L*(front+.08),W*.34);ctx.lineTo(L*(rear+.10),W*.42);ctx.lineTo(L*rear,W*.35);ctx.closePath();ctx.fill()
    ctx.fillStyle=body;ctx.fillRect(L*(rear+.11),-W*.31,L*(front-rear-.13),W*.62)
  }
  // Physical stop lamps are red; jasper still exclusively marks detection.
  for(const side of [-1,1]){
    ctx.fillStyle=rig.braking?'#ef4d3e':'#77332d';ctx.fillRect(-L*.50,side*W*.31-W*.08,Math.max(.7,k*.12),W*.16)
    ctx.fillStyle=c.ivory;ctx.fillRect(L*.44,side*W*.30-W*.08,Math.max(.7,k*.12),W*.16)
  }
  if (sel || car.frozen > 0) {
    ctx.strokeStyle = car.frozen > 0 ? c.jasper : c.white
    ctx.lineWidth = 2
    ctx.strokeRect(-L / 2 - 3, -W / 2 - 3, L + 6, W + 6)
  }
  ctx.restore()
  // A car id is a number the machine reported, so it is set in the machine's
  // voice. 600, not 700: Plex Mono ships 400 and 600, and asking for a weight
  // we do not ship just lets the browser guess.
  ctx.font = `600 ${Math.max(10, 2.2 * k)}px "IBM Plex Mono", monospace`
  ctx.fillStyle = c.white
  ctx.textAlign = 'center'
  ctx.fillText(String(car.id), car.x * k, car.y * k - 2.2 * k)
  ctx.textAlign = 'left'
}

function drawLights(ctx, k, world, c) {
  for (const route of Object.values(world.track)) {
    if (route.stopS == null) continue
    const { x, y } = at(route, route.stopS), loop = route.lightGroup ?? route.id
    const state = world.light[loop]
    const lx = loop === 'A' ? x : x - LANE - 2.2, ly = loop === 'A' ? y + LANE + 3 : y // on the driver's left
    ctx.fillStyle = c.black
    ctx.fillRect((lx - 1.1) * k, (ly - 2.9) * k, 2.2 * k, 5.8 * k)
    ;['red', 'amber', 'green'].forEach((s, i) => {
      ctx.fillStyle = s === state ? LIGHT_RGB[s] : c.road
      ctx.beginPath()
      ctx.arc(lx * k, (ly - 1.8 + i * 1.8) * k, 0.7 * k, 0, 2 * Math.PI)
      ctx.fill()
    })
  }
}
