// vision.nonarkara.org — a public classroom for computer vision, built on the
// cameras of the FloodDash wall.
//
// This process does four things and nothing else:
//   1. serves the static site (pages assembled from partials),
//   2. publishes the camera catalogue (/api/cameras),
//   3. relays still frames from allow-listed hosts, memory only (/api/frame),
//   4. counts colour-study answers — one word from a fixed list, never anything
//      that could describe a person (/api/colour).
// Every model runs in the visitor's browser. This server never looks at a
// picture; it only passes some of them along.

import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { createCatalogStore, countKinds, catalogFreshness, catalogCoverage } from './catalog.js'
import { createColourStore, validateAnswer, readBody, FEELINGS } from './colour.js'
import { createRelay, RelayError } from './relay.js'
import { createStatic, json, clientIp, createLimiter, securityHeaders } from './http.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
export const VERSION = PKG.version

const PORT = Number(process.env.PORT ?? 8430)
const HOST = process.env.HOST ?? '127.0.0.1'
const FLOODDASH = process.env.FLOODDASH_BASE ?? 'http://127.0.0.1:8340'
const STARTED = Date.now()

function log(level, msg, extra = {}) {
  const line = JSON.stringify({ t: new Date().toISOString(), level, msg, ...extra })
  ;(level === 'error' || level === 'warn' ? process.stderr : process.stdout).write(line + '\n')
}

const catalog = createCatalogStore({
  floodDashBase: FLOODDASH,
  cacheFile: path.join(ROOT, 'data', 'cameras.json'),
  log,
})
const relay = createRelay({ log })
const colour = createColourStore({ file: path.join(ROOT, 'data', 'colour.json'), log })
const statics = createStatic({ root: path.join(ROOT, 'public'), version: VERSION, log })

// Frames: generous enough for a wall of 24 tiles refreshing, tight enough
// that one visitor cannot turn the relay into a scraper.
//
// Sized for a classroom of ~40 behind one school IP: the catalogue is one
// cached JSON per page view; frames are what actually cost camera owners, and
// the relay's own cache and per-host concurrency protect them further.
const frameLimiter = createLimiter({ rate: 600, burst: 200 })
const apiLimiter = createLimiter({ rate: 300, burst: 120 })
// The colour study is a public write endpoint. Answers are opt-in and the schema is
// two closed enums, so the worst a flood can do is make a cell look busier than it
// is — which the page already says in plain words rather than hiding. The limiter
// exists to keep that from being cheap.
const writeLimiter = createLimiter({ rate: 30, burst: 20 })

// The serialised catalogue is the same for everyone; build it once per minute,
// and again as soon as a frame changes what we know about a camera — a retry of
// the census has to see "this one just answered" without waiting the minute.
//
// The ENCODED form is memoised too. Holding only the object meant json() did
// Buffer.from(JSON.stringify(...)) and gzipSync on every single request — ~19 ms
// of blocked event loop on a 400-camera catalogue, from the same single thread
// that serves frames. The limiter's burst of 120 could pin it for over a second.
let catalogBody = null
let catalogEncoded = null
let catalogBuiltAt = 0
let catalogRev = -1
function catalogPayload() {
  const state = catalog.get()
  const rev = relay.revision
  if (catalogBody && catalogRev === rev && Date.now() - catalogBuiltAt < 60_000 && catalogBody.loadedAt === state.loadedAt) return catalogBody
  const frameHealth = relay.health
  const cameras = state.cameras.map((c) => {
    if (c.k !== 'still') return c
    const h = frameHealth.get(c.id)
    return h ? { ...c, h: h.ok ? 1 : 0 } : c
  })
  catalogBody = {
    version: VERSION,
    loadedAt: state.loadedAt,
    upstreamAt: state.upstreamAt,
    origin: state.origin,
    freshness: catalogFreshness(state),
    coverage: catalogCoverage(state.sources),
    counts: countKinds(state.cameras),
    sources: state.sources,
    cameras,
  }
  const body = Buffer.from(JSON.stringify(catalogBody))
  catalogEncoded = { body, gz: body.length > 1024 ? zlib.gzipSync(body) : null }
  catalogBuiltAt = Date.now()
  catalogRev = rev
  return catalogBody
}

/**
 * Cloudflare reuses a connection for about 100s. Node's default headersTimeout
 * is 60s, so a keepAliveTimeout set above it destroys a reused socket and the
 * tunnel reports 502. headersTimeout stays strictly greater.
 */
export function tuneServer(server) {
  server.keepAliveTimeout = 120_000
  server.headersTimeout = 125_000
}

const ROUTES = {
  'GET /api/cameras': (req, res) => {
    if (!apiLimiter.take(clientIp(req))) return json(req, res, 429, { error: 'too many requests' }, { 'Retry-After': '10' })
    const payload = catalogPayload()
    json(req, res, 200, payload, { 'Cache-Control': 'public, max-age=60' }, catalogEncoded)
  },

  'GET /api/frame': async (req, res, url) => {
    if (!frameLimiter.take(clientIp(req))) {
      return json(req, res, 429, { error: 'too many frames — the cameras belong to other people; please slow down' }, { 'Retry-After': '20' })
    }
    const id = String(url.searchParams.get('id') ?? '')
    if (!id || id.length > 160) return json(req, res, 400, { error: 'missing camera id' })
    try {
      const f = await relay.frame(id, (key) => catalog.get().relayMap.get(key) ?? null)
      res.writeHead(200, {
        'Content-Type': f.type,
        'Content-Length': f.body.length,
        'Cache-Control': 'private, max-age=20',
        'X-Frame-Age-Ms': String(Math.max(0, Date.now() - f.at)),
        ...securityHeaders(),
      })
      res.end(req.method === 'HEAD' ? undefined : f.body)
    } catch (err) {
      const status = err instanceof RelayError ? err.status : 500
      json(req, res, status, { error: err instanceof RelayError ? err.message : 'relay failed' })
    }
  },

  // ── The colour study ──────────────────────────────────────────────────────
  // GET returns the whole board; the page filters to the plate it is showing. The
  // payload is counts keyed by two enums, so it stays a few kilobytes and is safe
  // to cache briefly at the edge even though it grows over time.
  'GET /api/colour': (req, res) => {
    if (!apiLimiter.take(clientIp(req))) return json(req, res, 429, { error: 'too many requests' }, { 'Retry-After': '10' })
    json(req, res, 200, {
      feelings: FEELINGS,
      total: colour.total,
      shared: colour.shared,
      board: colour.board(),
    }, { 'Cache-Control': 'public, max-age=30' })
  },

  // One answer. Opt-in, whitelisted, and the only thing about a visitor this
  // process keeps is the increment it just made.
  'POST /api/colour': async (req, res) => {
    if (!writeLimiter.take(clientIp(req))) {
      return json(req, res, 429, { error: 'enough for now — the study counts answers, not urgency' }, { 'Retry-After': '30' })
    }
    let body
    try {
      body = await readBody(req)
    } catch (err) {
      return json(req, res, err.status ?? 400, { error: err.status === 413 ? 'answer too large' : 'bad request' })
    }
    const verdict = validateAnswer(body)
    if (!verdict.ok) return json(req, res, 400, { error: verdict.error })
    const total = colour.record(verdict)
    json(req, res, 200, { ok: true, total, ...colour.summary(verdict.assignment) })
  },

  // Roll the one plate everybody is looking at. A POST because it changes shared
  // state — the same reason a GET should not be able to spend.
  'POST /api/colour/share': (req, res) => {
    if (!writeLimiter.take(clientIp(req))) {
      return json(req, res, 429, { error: 'enough for now' }, { 'Retry-After': '30' })
    }
    // Only a legible plate is dealt here. The page says the six the machine
    // refuses are reachable only behind an explicit button — so the roll that
    // lands on a visitor's screen must not be one of them.
    json(req, res, 200, { ok: true, shared: colour.dealShared() })
  },

  'GET /api/health': (req, res) => {
    const state = catalog.get()
    json(req, res, 200, {
      ok: state.cameras.length > 0,
      version: VERSION,
      uptime_s: Math.round((Date.now() - STARTED) / 1000),
      catalogue: { origin: state.origin, loadedAt: state.loadedAt, upstreamAt: state.upstreamAt, freshness: catalogFreshness(state), coverage: catalogCoverage(state.sources), ...countKinds(state.cameras) },
      relay: relay.stats(),
      colour: { answers: colour.total, plates: colour.board().length },
      memory_mb: Math.round(process.memoryUsage().rss / 1e6),
    })
  },
}

/**
 * Parse the request target as a path only. A target starting with `//` would
 * otherwise be read as a host (`//x:99999` throws), and one bad request must
 * never take the process down.
 */
export function parseTarget(raw) {
  const target = typeof raw === 'string' && raw.startsWith('/') ? raw.replace(/^\/+/, '/') : null
  if (!target) return null
  try { return new URL(target, 'http://local') } catch { return null }
}

export function handler(req, res) {
  const url = parseTarget(req.url)
  if (!url) return json(req, res, 400, { error: 'bad request' })
  const method = req.method === 'HEAD' ? 'GET' : req.method
  const route = ROUTES[`${method} ${url.pathname}`]
  if (route) {
    Promise.resolve(route(req, res, url)).catch((err) => {
      log('error', 'route failed', { path: url.pathname, error: String(err?.stack ?? err) })
      // Headers already on the wire: there is no status left to send, so writing
      // nothing leaves the socket open until the client gives up on it. Close it.
      if (res.headersSent) res.destroy()
      else json(req, res, 500, { error: 'internal error' })
    })
    return
  }
  if (method !== 'GET') return json(req, res, 405, { error: 'method not allowed' })
  try {
    if (statics.serve(req, res, url.pathname)) return
  } catch (err) {
    log('error', 'static failed', { path: url.pathname, error: String(err?.message ?? err) })
    return json(req, res, 500, { error: 'internal error' })
  }
  if (!statics.page(req, res, '404', 404)) json(req, res, 404, { error: 'not found' })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  // Backstop: log and keep serving rather than drop every viewer's stream.
  process.on('uncaughtException', (err) => log('error', 'uncaught exception', { error: String(err?.stack ?? err) }))
  process.on('unhandledRejection', (err) => log('error', 'unhandled rejection', { error: String(err?.stack ?? err) }))
  catalog.start()
  const sweeper = setInterval(() => relay.sweep(), 15_000)
  sweeper.unref()
  const server = http.createServer(handler)
  tuneServer(server)
  // An EADDRINUSE arrives as an 'error' event, not a throw. With only the
  // uncaughtException backstop installed it was swallowed and the process exited
  // 0 having never listened — launchd then retried happily while a deploy waited
  // 60 s for a server that was never coming, and rolled back a good release.
  server.on('error', (err) => {
    log('error', 'server failed to start', { error: String(err?.message ?? err) })
    process.exit(1)
  })
  server.listen(PORT, HOST, () => log('info', 'vision listening', { host: HOST, port: PORT, version: VERSION }))
  const shutdown = (sig) => {
    log('info', 'shutting down', { sig })
    server.close(() => process.exit(0))
    server.closeIdleConnections?.() // let pooled keep-alive sockets go at once, not after two minutes
    setTimeout(() => process.exit(0), 3000).unref()
  }
  process.on('SIGTERM', shutdown)
  process.on('SIGINT', shutdown)
}
