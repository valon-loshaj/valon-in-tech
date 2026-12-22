---
layout: page.njk
title: Colophon
description: How this site is built, why it's built that way, and how it got here.
prompt: cat ~/colophon.md
permalink: /colophon/
---
# Colophon

How this site is built, why it's built that way, and how it got here.

## The look

I love a good notebook and pen, and I love my terminal, so the site is a bit of both. Light mode is graph paper: warm cream, faded blue lines and ink-blue links. Dark mode is a graphite terminal with green accents.

All of the text is monospace, in whichever font your system already has. The line spacing matches the graph paper, so the words sit on the grid like they would in a real notebook.

## The build

- Posts and pages are written in Markdown and a few templates.
- [Eleventy](https://www.11ty.dev/) turns them into plain HTML before anything is deployed.
- The generated HTML is committed to the repo next to its source, and an automated check fails if the two don't match.
- [Netlify](https://www.netlify.com/) serves those files as they are. It doesn't build anything.

There's no framework running in your browser. The only JavaScript is for switching between light and dark.

## The why

**Simple and stable.** This is a small personal site, so it should be easy to maintain. Experiments happen elsewhere.

**Nothing from third parties.** No outside scripts, fonts, analytics or trackers. The browser is told to block anything that doesn't come from this site. If you use the theme toggle, your choice is saved in your own browser and that's it.

**A person publishes it.** Merging a change doesn't put it live. I look at a preview, then publish it by hand. Committing the generated HTML helps here too, because I can review exactly what will go out.

## A short history

- **December 2023:** The first version, in hand-written HTML, CSS and JavaScript. It started on Heroku and then moved to Netlify.
- **January 2025:** A round of updates and fixes. The blog was its own Next.js site back then, on a separate subdomain.
- **December 2026:** The redesign you're looking at. I made most of the changes with Claude, starting from written requirements and a record of each decision. The blog moved in here too, and old links to it still work.

## The source

It's all [on GitHub](https://github.com/valon-loshaj/valon-in-tech), including the [decision records](https://github.com/valon-loshaj/valon-in-tech/tree/main/docs/decisions) with the options I didn't pick.
