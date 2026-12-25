// The Moving lesson once drew boxes and then threw, because a helper it used
// was never imported. Any helper called from i18n must be imported from it.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const HELPERS = ['t', 'bi', 'n', 'count', 'pct', 'esc', 'lang', 'onLang']
const root = new URL('../public/js/', import.meta.url).pathname
const files = fs.readdirSync(decodeURIComponent(root), { recursive: true }).filter((f) => f.endsWith('.js') && f !== path.join('core', 'i18n.js'))

test('a module that calls a language helper has it', () => {
  for (const file of files) {
    const source = fs.readFileSync(path.join(decodeURIComponent(root), file), 'utf8')
    const from = source.match(/import \{([^}]*)\} from '[^']*i18n\.js/)
    if (!from) continue
    const code = source.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
    for (const name of HELPERS) {
      if (!new RegExp(`(?<![\\w.$])${name}\\(`).test(code)) continue
      // Bound any other way: another import, a declaration, or a parameter.
      const bound = [`import \\{[^}]*\\b${name}\\b`, `(function|const|let|var)\\s+${name}\\b`, `[(,{]\\s*${name}\\s*[,)}=][^\\n]*(=>|\\{)`, `\\b${name}\\s*=>`, `(^|\\n)\\s*${name}\\([^)\\n]*\\)\\s*\\{`]
      const known = bound.some((pattern) => new RegExp(pattern).test(code))
      assert.ok(known, `${file} calls ${name}() without importing it`)
    }
  }
})
