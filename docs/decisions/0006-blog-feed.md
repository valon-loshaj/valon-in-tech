# 0006. Generate the blog feed from our own template

- **Status:** proposed
- **Date:** 2026-12-22
- **Relates to:** REQ-09, NFR-04, NFR-05

## Context

Readers should be able to follow the blog without tracking or an account. The feed is a static XML file, so it fits the current build (ADR 0004). Two things need deciding: how the file is generated, and how much of each post it carries. There are 9 posts, about 15k words in total, and none of them contain images or relative links.

RSS 2.0 and Atom are both read by every mainstream feed reader. Atom is the more precisely specified of the two, and its ISO dates match the ones the site already uses.

## Options

1. **Our own Atom template, with full posts.** About 25 lines in `src/feed.njk`. People can read a whole post in their reader. No new dependency. Each post's HTML is also committed a second time, inside the feed, so PR diffs for posts get longer.
2. **Our own Atom template, with title and subtitle only.** The same template and a much smaller file, but readers have to click through to read anything.
3. **The official Eleventy RSS plugin** (`@11ty/eleventy-plugin-rss`), with full posts. Maintained by the Eleventy project, and it rewrites relative links to absolute ones, which no post needs today. It adds a dev dependency to pin and keep updated.

## Decision

Proposed: option 1. The template is small enough to own, and full posts are kinder to the people who chose to follow along.

## Consequences

- The feed lives at `/feed.xml`. Every page's `<head>` points to it so readers can discover it, and `/blog/` has a visible link.
- A new post appears in the feed with no extra step (NFR-05).
- If a post ever uses a relative link or image, the feed needs to make it absolute. That would be the time to revisit option 3.
