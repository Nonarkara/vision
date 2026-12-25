import { test } from 'node:test'
import assert from 'node:assert/strict'
import { VOLUME, argumentsFromPrint, chooseTarget, folderFromArguments } from '../scripts/deploy-target.mjs'

const LIVE = '/Volumes/Data/Projects/Vision'
const args = (dir) => ['/opt/homebrew/bin/node', `${dir}/server/index.js`]
const good = {
  loaded: args(LIVE), installed: args(LIVE), source: '/Volumes/Data/Projects/computer vision',
  volumeUuid: VOLUME.uuid, has: (p) => !p.endsWith('.git'),
}

test('the folder comes from the service, through a launcher and past spaces', () => {
  assert.equal(chooseTarget(good), LIVE)
  const print = `gui/501/x = {\n\tstate = running\n\targuments = {\n\t\t/opt/homebrew/bin/node\n\t\t/Users/x/run.mjs\n\t\t/Volumes/Data/A B\n\t\t/opt/homebrew/bin/node\n\t\t/Volumes/Data/A B/server/index.js\n\t}\n\n\tenvironment = {\n\t\tPORT => 8430\n\t}\n}`
  assert.equal(folderFromArguments(argumentsFromPrint(print)), '/Volumes/Data/A B')
})

test('it refuses whenever the target is in doubt', () => {
  const refused = (change, why) => assert.throws(() => chooseTarget({ ...good, ...change }), why)
  refused({ loaded: [] }, /not loaded/)
  refused({ installed: null }, /startup file does not name/)
  refused({ loaded: args('/Users/x/Services/vision') }, /startup file names/)
  refused({ volumeUuid: undefined }, /not the expected drive/)
  refused({ loaded: args('/Users/x/v'), installed: args('/Users/x/v') }, /not on \/Volumes\/Data/)
  refused({ real: (p) => (p === LIVE ? '/Users/x/v' : p) }, /not on \/Volumes\/Data/)
  refused({ source: LIVE }, /source checkout/)
  refused({ has: () => true }, /source checkout/)
  refused({ has: () => false }, /has no server\/index\.js/)
})
