# Requirements

**Status:** draft for owner review. These come from `vision.md`.

- Each requirement describes an outcome for a visitor or for the owner, not an implementation.
- IDs are stable. Cite them in ADRs, specs and PRs, and don't reuse a retired ID.
- Items marked *(proposed)* are suggestions the owner hasn't confirmed yet.

## Content and pages

| ID | Requirement | Notes |
|---|---|---|
| REQ-01 | The home page opens with a personal, welcoming intro in Valon's own voice: what the site is, life and interests outside work, roots in Kosovo and the grit that came from them, and an invitation to think. The heading is just the name, with no job-title tagline. | Copy in `copy/home.md`. Fixes B-14. |
| REQ-02 | The site conveys independent, critical, human-centred thinking through its content and craft, without explicit slogans. | A tone guide for all copy. Reviewed by the owner on every content PR. |
| REQ-03 | The About page tells Valon's story and covers the current role (software engineer at Salesforce). | Replaces the outdated consultancy copy. |
| REQ-04 | The blog lives on `valonintech.dev`. Posts are readable here, and existing links to `blog.valonintech.dev` keep working through redirects. | 10 existing Markdown posts. See ADR 0004 (proposed). |
| REQ-05 | Projects are hand-curated, and each one has a short write-up. The JS Craftsman's Workshop is removed because it is being shut down. | *(proposed)* Each write-up covers why it was built and what was learned, which supports REQ-02. |
| REQ-06 | A Now page shows what Valon is currently focused on, reading or thinking about, with a "last updated" date. | |
| REQ-07 | A recruiter can find the current role, an experience summary and LinkedIn within one click of the home page. These are secondary in the layout. | |
| REQ-08 | Visitors contact Valon through LinkedIn or GitHub. There is no form or public email. | |

## Quality

| ID | Requirement | Notes |
|---|---|---|
| NFR-01 | No change reaches production without the owner manually publishing it. | ADR 0002 |
| NFR-02 | Accessible: WCAG 2.2 AA contrast, keyboard navigable, works with screen readers, respects `prefers-reduced-motion`. | B-09 |
| NFR-03 | Theme follows the OS preference by default, with a manual override that persists, and no flash of the wrong theme. | B-08 |
| NFR-04 | Fast and lean. No third-party runtime scripts, fonts or trackers, and images are optimised. | B-07, B-11 |
| NFR-05 | Simple to maintain. Shared layout isn't copy-pasted, and adding a post, project or Now update takes one small change. | B-04 |
| NFR-06 | Stability first. Experiments never ship on the main site. | |
| NFR-07 | Basic metadata on every page: description, social preview and canonical URL. | B-10 |

## Open questions

1. **Blog subdomain hosting (REQ-04).** Is `blog.valonintech.dev` its own Netlify site? Redirecting it means pointing that subdomain at this site.
2. **Post dates (REQ-04).** The blog's index and some posts' front matter disagree. For example, "Building utter-sense, week 1" is dated 2024-01-10 in its front matter but 2025-01-10 on the index. Which is right?
3. **Project list (REQ-05).** Should Clanchor, the subject of the latest post, be added? Do the remaining four stay?
