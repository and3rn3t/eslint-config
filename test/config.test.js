// Loads everything by the package's own name, as a consumer does, so that a
// mistake in `exports` is found too.
import config from '@and3rn3t/eslint-config'
import prettierBase from '@and3rn3t/eslint-config/prettier'
import prettierTailwind from '@and3rn3t/eslint-config/prettier-tailwind'
import { ESLint } from 'eslint'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import * as prettier from 'prettier'

const root = fileURLToPath(new URL('..', import.meta.url))
const fixtures = fileURLToPath(new URL('fixtures', import.meta.url))
const eslint = new ESLint({ cwd: fixtures, overrideConfigFile: true, overrideConfig: config })
const WARN = 1
const ERROR = 2

const lint = async (file) => {
  const [result] = await eslint.lintFiles([file])
  return result.messages.map(({ line, ruleId, severity }) => [line, ruleId, severity])
}

test('good code gets no message', async () => assert.deepEqual(await lint('good.tsx'), []))

test('bad code gets exactly these, from each plugin, as warning or error', async () =>
  assert.deepEqual(await lint('bad.tsx'), [
    [3, 'react-refresh/only-export-components', WARN],
    [5, '@typescript-eslint/no-explicit-any', ERROR],
    [7, '@typescript-eslint/no-unused-vars', WARN],
    [8, 'no-debugger', ERROR],
    [10, 'react-hooks/set-state-in-effect', WARN],
    [14, 'react-hooks/exhaustive-deps', WARN],
    [16, 'react-hooks/rules-of-hooks', ERROR],
  ]))

test('of the react-hooks rules, only rules-of-hooks can fail a build', async () => {
  const { rules } = await eslint.calculateConfigForFile('good.tsx')
  const errors = Object.entries(rules).filter(([name, [level]]) => name.startsWith('react-hooks/') && level === ERROR)
  assert.deepEqual(errors.map(([name]) => name), ['react-hooks/rules-of-hooks'])
})

test('the globals of a browser are known', async () => {
  const { languageOptions } = await eslint.calculateConfigForFile('good.tsx')
  assert.ok('window' in languageOptions.globals)
})

test('build output is ignored', async () => {
  for (const folder of ['dist', 'build', 'coverage', '.wrangler', '.cloudflare'])
    assert.ok(await eslint.isPathIgnored(`${folder}/app.ts`), folder)
})

test('the Prettier base formats as the repos agreed', async () =>
  assert.equal(await prettier.format('f("a",\n{b:1})', { ...prettierBase, parser: 'typescript' }), "f('a', { b: 1 });\n"))

test('the Tailwind base sorts classes, also in cn()', async () =>
  assert.equal(
    await prettier.format('cn("p-4 flex")', { ...prettierTailwind, parser: 'typescript' }),
    "cn('flex p-4');\n"
  ))

test('TypeScript accepts the tsconfig', () => {
  const tsc = fileURLToPath(new URL('../node_modules/typescript/bin/tsc', import.meta.url))
  execFileSync(process.execPath, [tsc, '-p', fixtures], { stdio: 'inherit' })
})

test('every exported file is in the package', () => {
  const { exports } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const [{ files }] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { cwd: root, encoding: 'utf8' }))
  const packed = new Set(files.map(({ path }) => `./${path}`))
  assert.deepEqual(Object.values(exports).filter((path) => !packed.has(path)), [])
})
