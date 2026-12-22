# CLAUDE.md

Valon's personal site at `valonintech.dev`. It is a static site: Eleventy renders `src/` into `site/` locally, the generated `site/` is committed, and Netlify serves it as plain files with no build on their side. Every production publish is a manual click by the owner.

## Repo map

| Path | What it is | Deployed? |
|---|---|---|
| `src/` | **Source** for the site: templates (`_includes/`), pages, CSS, JS, images. Edit here. | No |
| `site/` | **Generated** web root, built from `src/`. Never edit it by hand. | **Yes** (only this) |
| `docs/product/` | **Why**: vision, audience, requirements, backlog | No |
| `docs/spec/` | **What/how**: technical specs. `baseline.md` is a frozen as-is snapshot. | No |
| `docs/decisions/` | ADRs, one per real choice. Copy `0000-template.md`. | No |
| `tools/` | Dev-only build (Eleventy) and checks (HTML validation, link check) | No |
| `netlify.toml` | Netlify build config (`publish = "site"`) | Config |
| `.github/` | CI workflow and PR template | No |

## How to make a change

1. **Start from the why.** Find the requirement in `docs/product/`, or add it there, before writing code. If the request has no clear purpose, ask.
2. **Decide.** If there's more than one reasonable approach (stack, structure, a new dependency, anything security-related), write an ADR in `docs/decisions/` and get the owner's agreement before implementing.
3. **Spec.** Update the relevant file in `docs/spec/` so it describes the new state.
4. **Implement** in `src/`, following the existing conventions. Then run `cd tools && npm run build` and commit the regenerated `site/` together with the source change. CI fails if they don't match.
5. **Verify.**
   - Run `cd tools && npm ci --ignore-scripts && npm run build && npm run check`.
   - For visual or behaviour changes, serve with `python3 -m http.server -d site 8000` and check the result in a browser, in both light and dark themes and at mobile width.
6. **PR.** Open a PR from a feature branch and fill in the template. The owner merges, then publishes manually in Netlify after checking the deploy preview.

## Rules

- Never push to `main` or force-push. All changes go through a PR.
- Don't edit `docs/spec/baseline.md`. It is a historical snapshot (fixing a factual error is the only exception).
- Changes to `netlify.toml`, `.github/` or `.claude/settings.json` affect deploys or the harness. Call them out explicitly in the PR description.
- Don't add third-party scripts, fonts, CDNs or a root `package.json` without an ADR (see `docs/spec/security.md`).
- No inline scripts, styles or event handlers: the CSP in `netlify.toml` blocks them (ADR 0005). Use files in `src/js/` and `src/css/`.
- Anything in `src/` that ends up in `site/` is public. Keep notes, drafts and tooling out of `src/`.
- Keep it simple. This is a small personal site, so prefer the smallest change that meets the requirement.

## Common changes

- **New blog post:** add `src/blog/<slug>.md` with `title`, `date` (`YYYY-MM-DD`) and an optional `subtitle` in its front matter. It appears on `/blog/`, in the feed, and on the home page's latest writing list.
- **Now page:** edit `src/now.md` and update its *Last updated* line.
- **Finished a book:** remove it from `src/now.md` (and update that page's date) and add it to the top of this year's list in `src/reading.md`.
- **Uses page:** edit `src/uses.md`.
- **Projects:** edit `src/projects.njk`.
- **Site-wide title, URL or description:** `src/_data/site.json`.

## Current state

- The redesign is complete (all six steps in `docs/spec/architecture.md`). `docs/spec/design.md` describes the visual design, so follow it for any UI change. Baseline issues are tracked as `B-xx` in `docs/spec/baseline.md`; reference any that are still open in PRs and ADRs.
- What's next lives in `docs/product/backlog.md`. Start there when there's no specific request.
- `docs/product/vision.md` is accepted. `docs/product/requirements.md` (REQ-xx and NFR-xx) is in draft, and its open questions are the owner's to answer. Don't assume answers to them.
