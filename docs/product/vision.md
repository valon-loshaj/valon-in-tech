# Product vision

**Status:** draft. It records the site's current intent, taken from the README and the site copy at baseline (`a39f426`). We'll rewrite it during the redesign. Technical detail lives in `docs/spec/`, not here.

## Purpose (as-is)

Valon's personal site. Per the original README, it should be:

1. **An introduction**: who Valon is and what Valon does.
2. **A jumping-off point** to Valon's projects and blog.
3. **A way to get in touch.**
4. **A playground**: somewhere to try out things Valon sees elsewhere on the web.

## Principles (as-is)

- Minimal, "without too many bells and whistles".
- Plain HTML, CSS and JS with no framework, which keeps the core site cheap and simple to host.
- Larger features (blog, projects) were planned as separate apps on subdomains, rather than growing this repo.

## Audience (inferred, needs confirmation)

- Hiring managers and recruiters.
- Peers and potential collaborators.
- Readers arriving from the blog or GitHub.

## Constraints

- **Publishing needs explicit human approval.** No change goes live without the owner manually publishing it in Netlify, even if the GitHub account is compromised. This requirement is non-negotiable.
- Hosting stays cheap: the Netlify free tier has been enough so far.

## Open questions for the redesign

1. Who is the primary audience, and what should they do after landing?
2. How should Valon be positioned (title, focus areas)? Known: Valon is now a software engineer at Salesforce, and the consultancy copy is outdated (B-14).
3. Where does the blog live: on the subdomain, integrated here, or just linked out?
4. What is the source of truth for projects: hand-curated, or pulled from GitHub?
5. How should people get in touch: LinkedIn and GitHub only, or also email or a form?
6. Does the "playground" goal still apply, and how do we balance it against stability?
7. Is anything wanted beyond today's pages (resume/CV, talks, now page, analytics)?
