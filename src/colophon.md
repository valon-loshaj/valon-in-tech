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

I love a good notebook and pen, and I love my terminal, so the site is a bit of both. I made light mode represent warm cream graph paper, with faded blue lines and ink-blue links. I made dark mode represent a graphite terminal, with green accents.

I made all of the text monospace, using whichever font your system already has. I also matched the line spacing to the graph paper, so the words sit on the grid like they would in a real notebook.

## The build

- I write the posts and pages in Markdown and a few templates.
- [Eleventy](https://www.11ty.dev/) turns them into plain HTML before anything is deployed.
- I commit the generated HTML to the repo next to its source, and an automated check fails if the two don't match.
- [Netlify](https://www.netlify.com/) serves those files as they are. It doesn't build anything.

There's no framework running in your browser. The only JavaScript is for switching between light and dark.

## The why

I want this site to be simple and stable. It's a small personal site, so it should be easy to maintain, and I keep my experiments elsewhere.

I don't use any third-party scripts, fonts, analytics or trackers, and the site tells your browser to block anything that doesn't come from here. If you use the theme toggle, your choice is saved in your own browser and that's it.

I also publish every change by hand. Merging a change doesn't put it live, so I look at a preview first and then publish it myself. Committing the generated HTML helps here too, because I can review exactly what will go out.

## A short history

- In **December 2023** I built the first version with hand-written HTML, CSS and JavaScript. I started on Heroku and then moved to Netlify.
- In **January 2025** I made a round of updates and fixes. The blog was its own Next.js site back then, on a separate subdomain.
- In **December 2026** I did the redesign you're looking at. I made most of the changes with Claude, starting from written requirements and a record of each decision. I moved the blog in here too, and old links to it still work.

## The source

It's all [on GitHub](https://github.com/valon-loshaj/valon-in-tech), including the [decision records](https://github.com/valon-loshaj/valon-in-tech/tree/main/docs/decisions) with the options I didn't pick.
