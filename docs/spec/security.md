# Security spec

What we protect against, and the controls in place. When a control changes, update this file in the same PR.

## Threat model

| Threat | Impact | Primary control |
|---|---|---|
| GitHub account takeover → malicious push to `main` | Defaced site, or malware served from `valonintech.dev` | Manual publish gate in Netlify (ADR 0002) |
| Netlify account takeover | Same as above | Separate Netlify login with 2FA. Email account secured with 2FA. |
| Malicious or compromised dependency | Code run in CI, or shipped to visitors | No runtime dependencies. Dev tooling (Eleventy, html-validate) is isolated in `tools/`, pinned to exact versions, installed with `npm ci --ignore-scripts`, and never deployed. Build output is committed, so any change it makes to the published HTML shows up in the PR diff. Actions are pinned to commit SHAs. |
| Accidental breakage merged to `main` | Broken live site | CI checks. Deploy preview review before publishing. |
| Leaking repo-only files | Information disclosure | Only `site/` is published (ADR 0003) |

## Controls

Status: ✅ in place · ⏳ owner to do · 🔜 planned

**Deploy and accounts**
- ✅ Netlify production deploys are locked; each publish is manual.
- ✅ Netlify login is separate from GitHub.
- ✅ 2FA on the Netlify account.
- ⏳ 2FA or a passkey on the email account behind it.
- ✅ Netlify deploy notifications, so a surprise build is noticed.
- ✅ Deploy previews are enabled for PRs.

**GitHub**
- ✅ Ruleset "Lockdown main" on `main`.
- ⏳ Add the CI `check` job as a required status check to that ruleset (Require status checks to pass → Add checks → `check`). It only appears after CI has run once.
- ⏳ 2FA or a passkey on the account. Review authorised OAuth apps, PATs and SSH keys.
- ✅ CI runs with a read-only token and SHA-pinned actions.

**Site**
- ✅ Only `site/` is published.
- ✅ No third-party scripts, styles or fonts.
- 🔜 Move the CSP and security headers from the `<meta>` tag into real HTTP headers in `netlify.toml` (B-02): CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`. The inline theme script needs a hash or has to move into a file first.

## Rules for changes

- Never add a build command, a root `package.json`, or third-party runtime code without an ADR.
- Changes to `netlify.toml`, `.github/` or `.claude/settings.json` need extra care in review, because they change how the site is built or how changes get made.
