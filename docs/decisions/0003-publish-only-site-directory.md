# 0003. Publish only `site/`, and keep tooling and docs out of it

- **Status:** accepted (amended by 0004: `site/` is now generated from `src/`)
- **Date:** 2026-12-18
- **Relates to:** B-01, B-12

## Context

Netlify published the repo root, so every tracked file was public (README, `.DS_Store`, editor config). Adding the harness (docs, CLAUDE.md, CI tooling) would have published those too. A root `package.json` would also make Netlify run `npm install` on every build. The old `netflify.toml` was misspelled and ignored.

## Options

1. **Keep publishing the root** and avoid adding tooling there. Harness files become public and CI checks are limited.
2. **Move the site into `site/`** and add a correctly named `netlify.toml` with `publish = "site"`. Dev tooling lives in `tools/` with its own `package.json`.

## Decision

Option 2. URLs don't change because `site/` becomes the web root.

## Consequences

- Only `site/` is deployed. Everything else is repo-only.
- There is no `package.json` at the repo root, so Netlify installs nothing at build time.
- `netlify.toml` now overrides the publish directory set in the UI. The first deploy after this change must be checked in the deploy preview before publishing.
