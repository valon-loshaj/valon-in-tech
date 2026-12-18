# 0005. Send security headers from netlify.toml

- **Status:** accepted
- **Date:** 2026-12-18
- **Relates to:** B-02, NFR-04

## Context

The CSP was a `<meta>` tag. A meta CSP can't set `frame-ancestors`, doesn't cover anything above it in the page, and can't carry the other security headers. The page head also had an inline script that sets the theme before first paint (NFR-03). A strict CSP header would block it.

## Options

1. **Move the theme script into a file** (`/js/theme-init.js`, loaded synchronously in `<head>`). The CSP then bans every inline script. It costs one tiny, cacheable request.
2. **Keep the script inline and allow it by hash.** No extra request, but every edit to the script needs a matching hash change in `netlify.toml`, or the theme breaks silently.

## Decision

Option 1, chosen by the owner. All security headers are set in `netlify.toml` for every path, and the `<meta>` CSP is removed:

- `Content-Security-Policy`: `default-src 'none'`, then only what the site uses: its own scripts, styles and images. It also sets `frame-ancestors 'none'`, `base-uri 'none'` and `form-action 'none'`.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` (for old browsers), a `Permissions-Policy` that turns off camera, microphone, geolocation and similar, and `Cross-Origin-Opener-Policy: same-origin`.

HSTS stays at Netlify's default. `includeSubDomains` and `preload` are domain-wide commitments that are hard to undo, so they're left out.

## Consequences

- The site can't run any script, style or image from anywhere but itself. Adding a third-party resource now needs a CSP change in `netlify.toml`, which is deliberately visible in review (CLAUDE.md already calls `netlify.toml` changes out).
- No inline `<script>`, `style=` or event-handler attributes. The browser will block them.
- Netlify's deploy-preview drawer (an injected third-party script) stays blocked on previews, as it already was.
- The local preview (`python3 -m http.server`) doesn't send these headers, so a CSP violation only shows on a deploy preview or in a test that sets the headers.
