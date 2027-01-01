# AGENTS.md — @and3rn3t/eslint-config

Shared ESLint 10 flat config package for and3rn3t React + TypeScript repos.

## What this is

A publishable npm package (`@and3rn3t/eslint-config`) exporting a flat-config
array from `index.js`. Consumers import it as their whole `eslint.config.js`.

## Conventions

- Single source file: `index.js` (ESM). Keep it dependency-light.
- The React plugins + `typescript-eslint` are `dependencies`; `eslint` and
  `typescript` are `peerDependencies`.
- Target ESLint 10 (flat config only). Do not reintroduce eslintrc.
- TypeScript stays below 6.1 here: `typescript-eslint` does not support newer ones yet.
- Version bumps use conventional commits so Renovate can propagate to consumers.

## Editing rules

When changing rules, run `npm run lint` and `npm test` here. A changed rule changes the
expected list in `test/config.test.js`. Then verify against at least one consumer repo
(homehub) before publishing a new version.
