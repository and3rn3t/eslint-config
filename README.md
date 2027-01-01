# @and3rn3t/eslint-config

Shared **ESLint 10** flat config for and3rn3t React + TypeScript repos. Adopting
this package versions the lint rules in one place instead of copy-pasting
`eslint.config.js` into every repo.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **ESLint 10 since 0.3.0.** The old blocker (`eslint-plugin-react` capping at
> eslint 9) never applied to this base, which doesn't include that plugin.
> 0.3.0 moves to `@eslint/js` 10, `eslint-plugin-react-hooks` 7, `globals` 17 and
> requires `eslint@^10`. Stay on `^0.2.0` while a repo is still on eslint 9.
>
> react-hooks 7's recommended set adds React Compiler checks (`purity`, `refs`,
> `set-state-in-effect`, …) as errors. Here they're **warnings** so adopting the
> config never breaks a build; `rules-of-hooks` (error) and `exhaustive-deps`
> (warn) keep their usual severity. Tighten per repo once the code is clean.

## Install

```sh
# in a consuming repo
npm i -D @and3rn3t/eslint-config eslint@^10
# (pnpm/yarn equivalents work too)
```

The React plugins, `@eslint/js`, `globals`, and `typescript-eslint` come in as
dependencies of this package, so you don't list them separately.

## Use

Replace the repo's `eslint.config.js` with:

```js
import and3rn3t from '@and3rn3t/eslint-config'
export default and3rn3t
```

Extend when a repo needs extra rules:

```js
import and3rn3t from '@and3rn3t/eslint-config'

export default [
  ...and3rn3t,
  { rules: { 'no-console': 'warn' } },
]
```

## Prettier and tsconfig (since 0.4.0)

The same package ships a Prettier base and a tsconfig, so formatting and compiler
settings are versioned alongside the lint rules.

**Prettier** — the base holds only what every repo already agrees on (single
quotes, `es5` trailing commas, 100 columns, 2 spaces, LF). `semi` and `arrowParens`
are split across repos, so they stay at Prettier's defaults; override instead of
reformatting:

```jsonc
// package.json, no overrides
"prettier": "@and3rn3t/eslint-config/prettier"
```

```js
// prettier.config.js, with overrides / Tailwind class sorting
import base from '@and3rn3t/eslint-config/prettier-tailwind' // or /prettier
export default { ...base, semi: false }
```

`prettier-tailwind` needs `prettier-plugin-tailwindcss` installed in the repo.

**tsconfig** — strict Vite + React app base:

```json
{
  "extends": "@and3rn3t/eslint-config/tsconfig.json",
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
```

`paths`, `include` and `tsBuildInfoFile` resolve relative to the file that declares
them, so they always stay in the repo. Stricter flags (`noUnusedLocals`,
`noUncheckedIndexedAccess`, `verbatimModuleSyntax`) are per-repo opt-ins.

## What's in it

- `@eslint/js` recommended + `typescript-eslint` recommended
- `react-hooks` + `react-refresh` (recommended), applied to `**/*.{ts,tsx}`
- `react-refresh/only-export-components` warn; `no-unused-vars` warn with the `^_` ignore pattern
- Ignores `dist`, `build`, `coverage`, `node_modules`, `.wrangler`, `.cloudflare`

This is the **common base** across the React/TS repos. It intentionally omits
`eslint-plugin-react`. Repos that need extra rules, plugins
(e.g. `jsx-a11y`), or file contexts extend it: `export default [...and3rn3t, …]`.

## Tests

`npm test` loads the package by its own name, as a repo does, and checks:

- a good file gets no message, and a bad one gets exactly the expected list, with at least one rule from each plugin and its severity
- the Prettier bases format, and TypeScript accepts the tsconfig
- every exported file is in the package

They run on each pull request. Renovate merges updates of the plugins once they are green, so a plugin that changes its rules stops there.

## Publishing (public npm)

Bump the version, push a `vX.Y.Z` tag and cut a GitHub Release. `.github/workflows/publish.yml` lints, tests and publishes, and nothing is published when a test fails. It signs in with npm **trusted publishing** (OIDC), so there is no token to rotate. Renovate then opens a pull request in each repo that uses the package.

## Who uses it

guess, homehub, jonah, net-traffic, print, swim-tracker and vigil, all on `^0.4.0` with ESLint 10.

and3rn3t, fastlane and health have a config of their own.

## License

[MIT](LICENSE)
