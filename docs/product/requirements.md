# Requirements

**Status:** draft for owner review. These come from `vision.md`.

- Each requirement describes an outcome for a visitor or for the owner, not an implementation.
- IDs are stable. Cite them in ADRs, specs and PRs, and don't reuse a retired ID.
- Items marked *(proposed)* are suggestions the owner hasn't confirmed yet.

## Content and pages

| ID | Requirement | Notes |
|---|---|---|
| REQ-01 | The home page opens with a personal, welcoming intro in Valon's own voice: what the site is, life and interests outside work, roots in Kosovo and the grit that came from them, and an invitation to think. The heading is just the name, with no job-title tagline. Below the intro, the three newest posts are listed. | Owner-written copy lives in `src/index.njk`. Fixes B-14. |
| REQ-02 | The site conveys independent, critical, human-centred thinking through its content and craft, without explicit slogans. | A tone guide for all copy. Reviewed by the owner on every content PR. |
| REQ-03 | ~~About page~~ **Retired.** The home intro is the about. The old About URL redirects to `/`. The page can come back later if it's needed. | Owner decision, 2026-12-18 |
| REQ-04 | The blog lives on `valonintech.dev`. Posts are readable here, and existing links to `blog.valonintech.dev` keep working through redirects. | The 9 posts listed on the old blog, dated as its list page showed them (some front matter years were typos). "Integer to Roman", which was unlisted there, is not migrated. ADR 0004. The stand-alone blog site is retired after migration, and `blog.valonintech.dev` becomes an alias of this site so old links redirect. |
| REQ-05 | Projects are hand-curated, and each one has a short write-up. For now only Side Quest is listed; the owner will refresh the list with new work. | *(proposed)* Each write-up covers why it was built and what was learned, which supports REQ-02. |
| REQ-06 | A Now page covers what Valon is currently learning, reading and training for, with a "last updated" date. | Copy lives in `src/now.md`. Update the date with each change. |
| REQ-07 | A recruiter can reach LinkedIn (role and experience) in one click from every page. This is secondary in the layout. | Footer link |
| REQ-08 | Visitors contact Valon through LinkedIn or GitHub. There is no form or public email. | |
| REQ-09 | Readers can follow the blog in a feed reader, without tracking or an account. | ADR 0006 |
| REQ-10 | Text a visitor selects is highlighted in the site's own style: a yellow highlighter on paper, terminal green in the dark. | Details in `docs/spec/design.md`. |
| REQ-11 | A curious visitor can find out how the site is built, why it's built that way, and a short history of it. | Colophon page, linked from the footer. Copy lives in `src/colophon.md`. The facts come from the ADRs and specs, so update it when one of them changes what it says. |
| REQ-12 | A reading list page keeps the books Valon has finished, once they leave the Now page, so they aren't lost when Now changes. | Copy lives in `src/reading.md`. Linked from the Now page's Reading section. |
| REQ-13 | A uses page lists Valon's gear, terminal setup, notebooks and pens. | Owner-supplied list in `src/uses.md`. Linked from the footer. |

## Quality

| ID | Requirement | Notes |
|---|---|---|
| NFR-01 | No change reaches production without the owner manually publishing it. | ADR 0002 |
| NFR-02 | Accessible: WCAG 2.2 AA contrast, keyboard navigable, works with screen readers, respects `prefers-reduced-motion`. | B-09 |
| NFR-03 | Theme follows the OS preference by default, with a manual override that persists, and no flash of the wrong theme. | B-08 |
| NFR-04 | Fast and lean. No third-party runtime scripts, fonts or trackers, and images are optimised. | B-07, B-11 |
| NFR-05 | Simple to maintain. Shared layout isn't copy-pasted, and adding a post, project or Now update takes one small change. | B-04 |
| NFR-06 | Stability first. Experiments never ship on the main site. | |
| NFR-07 | Basic metadata on every page: description, social preview and canonical URL. | B-10. Site-wide values live in `src/_data/site.json`. A page's description comes from its `description` front matter, then a post's `subtitle`, then the site default. The preview image is `src/assets/social-card.jpg`. |
| NFR-08 | Search engines can find every public page. | `/sitemap.xml` is generated from the pages themselves, and `/robots.txt` allows all crawlers and points to it. |

## Decided

- **Visual direction:** an engineer's notebook meets the terminal: graph paper in light mode, a graphite terminal in dark mode, all monospace system fonts. Workshopped with the owner in step 4; details in `docs/spec/design.md`.
