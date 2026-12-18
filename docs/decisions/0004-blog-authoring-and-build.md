# 0004. How blog posts are authored and turned into pages

- **Status:** accepted
- **Date:** 2026-12-18
- **Relates to:** REQ-04, NFR-01, NFR-04, NFR-05, B-04

## Context

The blog is moving from `compiler-blog` (Next.js 14) onto `valonintech.dev`. What it has today:

- **Posts:** 10 Markdown posts (about 15k words) in `src/posts/*.md`. There's no MDX and no images. Only one post has code blocks.
- **Front matter:** `title`, `date` and `subtitle`. One post (`integer-to-roman`) has none.
- **URLs:** posts are at `blog.valonintech.dev/posts/<slug>`, and a legacy route also serves `/<slug>`.
- **Index:** the post list is maintained by hand in `index.tsx`, and some of its dates don't match the posts' front matter.
- **Other:** no RSS feed and no comments.

The current site has no build step, and Netlify only serves files (ADR 0002, `security.md`). Turning Markdown into HTML needs *some* build. The question is where that build runs.

## Options

1. **Convert the posts to HTML once, and write future posts in HTML.**
   - Pros: no tooling at all.
   - Cons: writing in HTML is unpleasant, and every post repeats the layout, which makes B-04 worse.
2. **Use a static site generator built on Netlify** (Eleventy or Astro, with a Netlify build command).
   - Pros: nice authoring, and templates fix the layout duplication.
   - Cons: every push runs `npm install` plus a build on Netlify, which adds supply-chain surface at deploy time. What goes live is build output that nobody reviews in the PR.
3. **Use a static site generator run in the repo, and commit its output.**
   - How it works: posts are Markdown in `content/`, and Eleventy runs from `tools/` to render into `site/`. CI fails if the committed `site/` doesn't match a fresh build.
   - Pros: Netlify stays a plain file host with no build. The exact HTML that will go live shows up in the PR diff. Templates fix the layout duplication across all pages.
   - Cons: generated files are committed to git, and you need to run one command before committing.

## Decision

Option 3, accepted by the owner. It keeps the attack surface at deploy time at zero, and the human reviewing a PR sees exactly what will be published. Both fit the vision's "stability first" and "human-gated publishing". Eleventy is mature, has no client-side JS, and is only a dev-time dependency.

## Consequences

- New `content/` folder holding the source for posts, projects and the Now page. `site/` becomes generated output.
- CLAUDE.md, `security.md` and the CI workflow need updating: "edit `content/` and templates, then run the build".
- Post dates come from each post's front matter. The old blog index's dates were wrong.
- Redirects from `blog.valonintech.dev/posts/<slug>` (and `/<slug>`) to `valonintech.dev/blog/<slug>` go in `netlify.toml`. They only take effect once the stand-alone blog site is retired and `blog.valonintech.dev` is added as a domain alias on this Netlify site.
