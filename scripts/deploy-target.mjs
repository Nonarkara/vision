// Where does the live site run from? Ask the service; never assume.
//
// The deploy script used to hold a fixed folder. The service was moved, and a
// release was then copied to a folder nobody served while the old version was
// restarted. Every rule here is a refusal, made before anything is written.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

/** Deployed code lives on this drive. A folder of the same name is not enough. */
export const VOLUME = { mount: '/Volumes/Data', uuid: '3D80CD78-882C-4C70-B11C-C090D2C2160F' }

/** The one folder whose server/index.js these arguments start, or null. */
export function folderFromArguments(args) {
  const entries = (args ?? []).filter((arg) => path.isAbsolute(arg) && arg.endsWith('/server/index.js'))
  return entries.length === 1 ? path.dirname(path.dirname(entries[0])) : null
}

/** The argument list inside `launchctl print`: one per line, spaces allowed. */
export function argumentsFromPrint(text) {
  const block = text.match(/^\targuments = \{\n([\s\S]*?)^\t\}/m)
  return block ? block[1].split('\n').map((line) => line.trim()).filter(Boolean) : []
}

/** Pure. Returns the live folder, or throws saying why nothing may be published. */
export function chooseTarget({ loaded, installed, source, volumeUuid, real = (p) => p, has = () => true }) {
  const refuse = (why) => { throw new Error(`Nothing was published. ${why}`) }
  const running = folderFromArguments(loaded)
  const next = folderFromArguments(installed)
  if (!running) refuse('The Vision service is not loaded, or does not name one server/index.js.')
  if (!next) refuse('The installed startup file does not name one server/index.js.')
  if (running !== next) refuse(`The service runs from ${running}, but its startup file names ${next}. A restart would change folders; settle that first.`)
  if (volumeUuid !== VOLUME.uuid) refuse(`${VOLUME.mount} is not the expected drive.`)
  const folder = real(running)
  if (!folder.startsWith(`${VOLUME.mount}/`)) refuse(`The service runs from ${folder}, which is not on ${VOLUME.mount}.`)
  const checkout = real(source)
  if (folder === checkout || folder.startsWith(`${checkout}/`) || checkout.startsWith(`${folder}/`) || has(path.join(folder, '.git'))) refuse(`${folder} is a source checkout, not a deployed copy.`)
  for (const need of ['server/index.js', 'public', 'package.json']) if (!has(path.join(folder, need))) refuse(`${folder} has no ${need}.`)
  return folder
}

/** Read this Mac and choose. */
export function liveTarget({ label, domain, plist, source }) {
  const read = (cmd, args) => { try { return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }) } catch { return '' } }
  const parse = (text) => { try { return JSON.parse(text) } catch { return null } }
  const uuid = read('diskutil', ['info', VOLUME.mount]).match(/Volume UUID:\s+(\S+)/)?.[1]
  return chooseTarget({
    loaded: argumentsFromPrint(read('launchctl', ['print', `${domain}/${label}`])),
    installed: parse(read('plutil', ['-extract', 'ProgramArguments', 'json', '-o', '-', plist])),
    source,
    volumeUuid: uuid,
    real: (p) => (fs.existsSync(p) ? fs.realpathSync(p) : p),
    has: fs.existsSync,
  })
}
