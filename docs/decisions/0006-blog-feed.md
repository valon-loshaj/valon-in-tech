# 0006. Generate the blog feed with the Eleventy RSS plugin

- **Status:** accepted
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

Option 3, chosen by the owner. It's maintained by the Eleventy project and handles relative links and images if posts ever use them. It's pinned to an exact version like the other tools, and only runs at build time, so nothing from it ships to visitors.

## Consequences

- The feed lives at `/feed.xml`. Every page's `<head>` points to it so readers can discover it, and `/blog/` has a visible link.
- A new post appears in the feed with no extra step (NFR-05).
- One more dev dependency (`@11ty/eleventy-plugin-rss`, plus one small package it needs) to keep updated.
- Each post's HTML is committed a second time, inside the feed, so PR diffs for posts get longer.
