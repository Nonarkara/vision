// Publish the checked workspace to the launchd runtime on this Mac.
// Tunnel credentials stay in ~/.cloudflared; photo originals are excluded.
//
// Two properties this script used to lack, both found by audit:
//   1. No orphans — assets the repo no longer ships must stop being served
//      (models are edge-cached immutable for a year, so a stale shard would
//      otherwise outlive its manifest forever). Whole folders are swapped,
//      so nothing old can stay behind and nobody is served half a release:
//      the live drive is slow, and copying in place took minutes.
//   2. Rollback — the previous runtime is kept exactly one generation
//      back, and a build that will not come up healthy is restored and
//      restarted, so a bad release fails closed instead of taking the
//      site down with no revert path.
//
// The folder is read from the running service, and its startup file is never
// written here. `npm run deploy -- --where` shows the target and stops.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { liveTarget } from './deploy-target.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const label = 'org.nonarkara.vision'
const domain = `gui/${process.getuid()}`
const plist = path.join(os.homedir(), 'Library', 'LaunchAgents', `${label}.plist`)
const findTarget = () => {
  try { return liveTarget({ label, domain, plist, source: root }) } catch (err) { console.error(err.message); process.exit(1) }
}
const runtime = findTarget()
const previous = `${runtime}-prev`
const staged = `${runtime}-next`
const versionIn = (dir) => { try { return JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version } catch { return null } }
const shipped = ['server', 'public', 'package.json']
const excluded = (file) => ['.DS_Store', 'CCTV photos'].includes(path.basename(file))

console.log(`Live folder: ${runtime} (${versionIn(runtime)})\nRollback copy: ${previous}\nTo publish: ${versionIn(root)}`)
if (process.argv.includes('--where')) process.exit(0)

execFileSync('npm', ['run', 'check'], { cwd: root, stdio: 'inherit' })

// The checks take a minute or more, long enough for the service to be moved.
if (findTarget() !== runtime) { console.error('Nothing was published. The service moved while the checks ran.'); process.exit(1) }

/** Move one release out and another in. Renames on one drive, so no copying. */
function swap(incoming, outgoing) {
  for (const name of shipped) {
    if (!fs.existsSync(path.join(incoming, name))) continue
    if (fs.existsSync(path.join(runtime, name))) fs.renameSync(path.join(runtime, name), path.join(outgoing, name))
    fs.renameSync(path.join(incoming, name), path.join(runtime, name))
  }
}

/** Put the previous release back; the failed one is left in the -next folder. */
function restorePrevious() {
  if (!shipped.some((name) => fs.existsSync(path.join(previous, name)))) return false
  for (const name of shipped) {
    if (fs.existsSync(path.join(previous, name))) fs.rmSync(path.join(staged, name), { recursive: true, force: true })
  }
  swap(previous, staged)
  return true
}

// A module that changed must be fetched under a new URL. The edge rewrites
// the server's `no-cache` to a four-hour max-age, so a browser that already
// has the old response treats it as fresh; the ?v= stamp on the import is the
// only thing that stops a stale copy. HTML references do not need this — they
// carry {{v}}, rendered per request — but a module imported by another module
// has to have its stamp moved by hand, and that is exactly what gets
// forgotten. Checked here so a release that forgets it fails closed instead
// of shipping a four-hour-old module.
const stampCheck = path.join(root, 'scripts', 'check-module-stamps.mjs')
execFileSync('node', [stampCheck, path.join(runtime, 'public')], { cwd: root, stdio: 'inherit' })

// Prepare the whole release beside the live folder. The site is untouched.
fs.rmSync(staged, { recursive: true, force: true })
fs.mkdirSync(staged)
for (const name of shipped) {
  fs.cpSync(path.join(root, name), path.join(staged, name), { recursive: true, mode: fs.constants.COPYFILE_FICLONE, filter: (file) => !excluded(file) })
}

// Preserve production's fresher catalogue if it has one. The workspace copy
// is gitignored, so a fresh clone simply has none to give.
fs.mkdirSync(path.join(runtime, 'data'), { recursive: true })
const seedCatalogue = path.join(root, 'data', 'cameras.json')
if (!fs.existsSync(path.join(runtime, 'data', 'cameras.json')) && fs.existsSync(seedCatalogue)) {
  fs.copyFileSync(seedCatalogue, path.join(runtime, 'data', 'cameras.json'))
}
// Refresh the rollback copy only after the release passes preflight.
fs.rmSync(previous, { recursive: true, force: true })
fs.mkdirSync(previous)
try {
  swap(staged, previous)
} catch (err) {
  restorePrevious()
  throw err
}

const restart = () => execFileSync('launchctl', ['kickstart', '-k', `${domain}/${label}`], { stdio: 'inherit' })

/** Wait for /api/health; `expected` null accepts any healthy version. */
async function waitHealthy(expected) {
  for (let attempt = 0; attempt < 120; attempt++) {
    try {
      const health = await (await fetch('http://127.0.0.1:8430/api/health', { signal: AbortSignal.timeout(1000) })).json()
      if (health.ok && (expected === null || health.version === expected)) return health
    } catch { /* allow the restarted process to bind */ }
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  return null
}

restart()
const expected = versionIn(root)
const health = await waitHealthy(expected)
if (health) {
  console.log(`Published ${health.version}: https://vision.nonarkara.org`)
  process.exit(0)
}
if (restorePrevious()) {
  restart()
  // Wait for the PREVIOUS version specifically, not for any healthy version.
  // `null` accepted the still-running bad build and then printed "restored the
  // previous runtime" while the bad build kept serving. The exit code was right;
  // the message an operator reads was not.
  const previousVersion = versionIn(runtime)
  const back = await waitHealthy(previousVersion)
  console.error(
    back
      ? `Release ${expected} did not become healthy — restored ${back.version}.`
      : `Release ${expected} did not become healthy, and the rollback did not come back up either${previousVersion ? ` (waited for ${previousVersion})` : ''}. This needs a human.`,
  )
  process.exit(1)
}
throw new Error('The production service did not become healthy, and there is no previous copy to restore.')
