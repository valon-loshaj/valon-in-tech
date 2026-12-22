# Backlog

What's next for the site, once the redesign is done (`docs/spec/architecture.md`). A new session should start here.

Keep this file short and current: remove items when their PR merges, and don't record history here (that's what git and the ADRs are for). The owner sets priorities. Items under **Ideas** need the owner's go-ahead before any work starts.

## Next

In priority order. An item without a REQ or NFR gets one in `requirements.md` when it's picked up.

- **Refresh the Projects page** (REQ-05). The owner will supply the projects. Side Quest is the only one listed today. Still to confirm: the *(proposed)* write-up format in REQ-05 (why it was built, and what was learned).
- **RSS or Atom feed** for the blog, so readers can follow along without any tracking.
- **`sitemap.xml` and `robots.txt`**, so search engines can find every page.
- **Text highlight colour**: a yellow highlighter in light mode and terminal green in dark, following `docs/spec/design.md`.
- **Lighthouse check** (NFR-02, NFR-04): a one-time audit of speed and accessibility, fixing what it finds.
- **Colophon page**: how the site is built and why, including a short history. The ADRs hold most of the material.
- **Reading list page**: a home for books once they leave the Now page.
- **`/uses` page**: gear, terminal setup, notebooks and pens. The owner supplies the list.

## Owner to do (outside the repo)

- **GitHub account:** add 2FA or a passkey, and review authorised OAuth apps, personal access tokens and SSH keys (`docs/spec/security.md`).

## Ideas (not decided)

- Share the gamified 10K training app on the Now page or as a project, once the owner is ready (mentioned in `src/now.md`).

## Known quirks

- **Netlify previews:** on PR #13, Netlify's automatic deploy previews failed at "preparing repo" while manual retries worked. That PR reused a branch name after its earlier PR had merged. Later PRs were fine. If it happens again, retry the deploy in Netlify, or push to a fresh branch.
- **Preview drawer:** Netlify's toolbar on deploy previews is blocked by the CSP. That's expected and harmless (ADR 0005).
- **What Claude can't check:** cloud sessions can't open deploy previews (the network allowlist takes exact hosts only), and the security headers only exist on Netlify. The owner checks previews. To test the CSP locally, serve `site/` with the `netlify.toml` headers applied.
