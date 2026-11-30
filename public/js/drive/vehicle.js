// The visual rig reads the simulation; it never steers or moves a simulated car.
// Metres, +x forward, +y to the side, +z up. Both views use the same rig.
import { at } from './track.js?v=1.28.0'
import { VEHICLES } from './sim.js?v=1.28.0'

const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
export function vehicleState(car) {
  const dims = car.dims ?? VEHICLES.car
  const before = at(car.route, car.s - 1), after = at(car.route, car.s + 1)
  const turn = Math.atan2(Math.sin(after.h - before.h), Math.cos(after.h - before.h)) / 2
  const wheelbase = dims.L * (car.body === 'truck' ? 0.65 : 0.62)
  const radius = { car: 0.31, pickup: 0.37, truck: 0.45, bus: 0.46 }[car.body] ?? 0.31
  return {
    steering: clamp(Math.atan(wheelbase * turn), -0.55, 0.55),
    spin: (car.s + (car.laps ?? 0) * car.route.len) / radius,
    radius,
    pitch: car.v > 0.2 ? clamp((car.decision?.acc ?? 0) * 0.006, -0.035, 0.02) : 0,
    roll: car.v > 0.2 ? clamp(car.v * car.v * turn * 0.002, -0.035, 0.035) : 0,
    braking: car.frozen > 0 || (car.v > 0.1 && (car.decision?.acc ?? 0) < -0.3),
  }
}

export function cameraState(car) {
  const rig = vehicleState(car)
  // Right-hand-drive eye point. Heavy vehicles really do sit above a sedan.
  const eye = { car: 1.35, pickup: 1.65, truck: 2.18, bus: 2.35 }[car.body] ?? 1.35
  const side = 0.28, forward = (car.dims?.L ?? 4.4) * ({ car: .10, pickup: .16, truck: .35, bus: .39 }[car.body] ?? .10)
  return {
    x: car.x + Math.cos(car.h) * forward - Math.sin(car.h) * side,
    y: car.y + Math.sin(car.h) * forward + Math.cos(car.h) * side,
    z: eye, h: car.h, pitch: rig.pitch * 0.55, rig,
    lamp: {
      x: car.x + Math.cos(car.h) * (car.dims?.L ?? 4.4) * .5,
      y: car.y + Math.sin(car.h) * (car.dims?.L ?? 4.4) * .5,
      z: car.body === 'bus' || car.body === 'truck' ? .88 : .65, h: car.h,
    },
  }
}

/** Same lens as the GPU projection, including the physical eye and body pitch. */
export function screenPoint(view, point, w, h) {
  const dx = point.x - view.x, dy = point.y - view.y
  const forward = Math.cos(view.h) * dx + Math.sin(view.h) * dy
  const vertical = (point.z ?? 0) - view.z, cp = Math.cos(view.pitch), sp = Math.sin(view.pitch)
  const depth = forward * cp + vertical * sp
  if (depth < 0.18) return null
  const side = -Math.sin(view.h) * dx + Math.cos(view.h) * dy
  const up = vertical * cp - forward * sp
  return { x: w / 2 + side * w * 0.68 / depth, y: h * 0.38 - up * w * 0.68 / depth, depth }
}
