# 0001. Separate the why, the what/how and the decisions into their own docs

- **Status:** accepted
- **Date:** 2026-12-18

## Context

The site is being redesigned, mostly through changes made with Claude. Until now the only documentation was an outdated README, so neither a person nor an agent could tell what the site is meant to do, or why it is built the way it is.

## Options

1. **A single README or CLAUDE.md with everything in it.** Simple, but it mixes intent with implementation and decays quickly.
2. **Separate docs for product (why), spec (what/how) and decisions (ADRs), with CLAUDE.md as a short index.** Slightly more files, but each one has a single job.

## Decision

Option 2.

- `docs/product/` holds the business requirements.
- `docs/spec/` holds the technical specs. `baseline.md` is a frozen snapshot of the site as it was.
- `docs/decisions/` holds one ADR per real choice.
- `CLAUDE.md` is the entry point and states the rules for working in the repo.

## Consequences

- Changes flow in this order: requirement, then decision (if there is a real choice), then spec, then code.
- A PR that changes behaviour must also update the spec it touches.
- Docs only stay useful if they're kept current. CLAUDE.md asks for that, and the PR template checks it.
