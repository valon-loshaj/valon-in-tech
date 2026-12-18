# 0002. Require a manual publish in Netlify for every production deploy

- **Status:** accepted
- **Date:** 2026-12-18
- **Relates to:** B-03

## Context

Netlify builds and publishes every push to `main`. If the GitHub account were compromised, an attacker could push to `main` and change the live site. Any control that lives only in GitHub (branch protection, rulesets, environment approvals) can be turned off by the account owner, and therefore by an attacker who has taken over that account.

## Options

1. **GitHub-only gate**: rulesets that require a PR, plus a deploy from GitHub Actions behind a required-reviewer environment. Bypassable by a compromised owner account.
2. **Netlify gate**: lock production deploys ("stop auto publishing"). Netlify still builds every push, but a human must click "Publish deploy" in the Netlify UI. The Netlify login is separate from GitHub (email/password + 2FA, not GitHub OAuth).
3. **Both**: option 2 as the real gate, with GitHub hardening as defence in depth.

## Decision

Option 3. The Netlify lock is the control that matters. GitHub protections reduce mistakes and noise but are not relied on for security.

## Consequences

- A merge to `main` never changes the live site by itself. The owner reviews the deploy (or the PR's deploy preview) and then publishes.
- The lock is a Netlify UI setting, not part of `netlify.toml`, so nothing committed to the repo can turn it off.
- The Netlify account's security now depends on its email account, which needs 2FA as well.
- Builds still run for every push. With no build command and no root `package.json`, a malicious push has very little build-time surface.
- See `docs/spec/security.md` for the full list of controls.
