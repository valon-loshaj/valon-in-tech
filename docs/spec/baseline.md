# Baseline spec (as-is)

**Status:** frozen snapshot of `main` at `a39f426` (2025-01-27).

This document describes what the site *is*, not what it should be. Only edit it to fix factual errors. The target state belongs in the forward-looking specs and in ADRs, which can cite the finding IDs (`B-xx`) below.

Verification legend: **[verified]** means checked in the code, in a headless browser or through the GitHub API. **[owner]** means confirmed by the site owner. **[inferred]** means a reasonable guess that has not been confirmed.

## 1. Overview

- Personal site for Valon Loshaj. It has 4 static pages: home, about, projects and an orphaned blog placeholder.
- Hand-written HTML, CSS and JS. There is no framework, build step, package manager or dependencies. **[verified]**
- Hosted on Netlify, connected to GitHub. Pushes to `main` trigger a production build, which must then be published manually (see §8).
- History: started 2023-12-27 on Heroku (static buildpack + nginx), moved to Netlify, and last changed 2025-01-27. There are 10 PRs, all authored and merged by the owner. **[verified]**

## 2. Pages and routes

| Route | File | `<title>` | Purpose | Nav style | Reachable from |
|---|---|---|---|---|---|
| `/` | `index.html` | Welcome to Valon Loshaj's Personal Website! | Intro, photo, links to the other sections | Inline link list, no hamburger | Entry point |
| `/pages/about-me.html` | `pages/about-me.html` | About Me | 5-paragraph bio | Hamburger menu | Home, menus |
| `/pages/portfolio.html` | `pages/portfolio.html` | Portfolio | 5 project cards | Hamburger menu | Home and menus, labelled "Projects" |
| `/pages/blog.html` | `pages/blog.html` | My Blog | "Under construction" placeholder | Hamburger menu | **Nothing.** All "Blog" links go to `https://blog.valonintech.dev` |

There are no custom 404 page, redirects, sitemap or `robots.txt`. **[verified]**

## 3. Shared layout

Each page has the same chrome, copy-pasted into it rather than templated **[verified]**:

1. An inline `<head>` script that reads `localStorage.theme` and sets `data-theme` on `<html>` before first paint, to avoid flicker.
2. A `<meta http-equiv="Content-Security-Policy" content="default-src 'self'">` tag, placed *after* that script.
3. A viewport meta tag, `css/style.css` and the favicon (`assets/vl-logo.png`).
4. A theme toggle button, positioned absolutely at the top right.
5. A hamburger menu (`#menuButton`, a `<div>`) and a `<nav>` with Home / About Me / Projects / Blog. Not on the home page.
6. A footer with "Connect With Me" links to LinkedIn and GitHub (`target="_blank"`).
7. `js/script.js` at the end of `<body>`.

## 4. Behaviour (`js/script.js`)

**Theme toggle**
- Switches between `light` and `dark` and saves the choice in `localStorage.theme`.
- On load it re-applies the saved theme (redundant with the head script) and swaps the icon (moon ↔ sun) by setting `innerHTML`.
- With no saved choice it defaults to `light` and ignores the OS `prefers-color-scheme` setting. **[verified in Chromium with an emulated dark OS]**

**Menu**
- Toggling shows or hides `#menu` using the `menu-hidden` / `menu-shown` classes and a 300 ms transition kept in sync by `setTimeout`.
- The menu button animates into an X.
- Clicking outside closes the menu.

The JS has no other behaviour: no analytics, forms or network calls. **[verified]**

## 5. Styling (`css/style.css`, 426 lines)

**Layout**
- The body is a centred flex column, max 800px wide. Sections are max 600px.
- One breakpoint at `max-width: 600px` stacks the project cards.

**Typography**
- `font-family: Inter, sans-serif`. There is no `@font-face` or font import, so Inter only renders if the visitor has it installed locally. **[verified]**
- `h2` headings and the home page section links use an "outlined text" effect: `color: transparent` + `-webkit-text-stroke`.

**Palette**

| Token (informal) | Light | Dark |
|---|---|---|
| Page background | `#f0f0f0` | `#333` |
| Text | `#333` | `#bdc3c7` |
| Surface (cards, footer) | `white` / `#f8f8f8` | `#444` |
| Border | `#ddd` | `#555` |
| Muted text | `#666`, `gray` | `#bdc3c7` |
| Link chip bg / hover | `#f5f5f5` / `#ebebeb` | `#555` / `#666` |

- Colours are hard-coded hex values repeated through the file. There are no CSS custom properties.
- Dark mode is a set of `[data-theme="dark"]` overrides.
- Home section links are outlined in light mode and filled in dark mode.

**Motion**
- Hover effects include translate, scale, rotate and card lift.
- There is no `prefers-reduced-motion` handling.

## 6. Content inventory

**Home**
- Name, headline "Software Developer", and a one-paragraph intro ("…a large, multi-national consultancy").
- Links: About Me, Projects, Blog (external subdomain).

**About**
- Bio covering a career change from hospitality and retail, mostly self-taught, enterprise and consulting work, industries, and hobbies (outdoors, reading, woodworking, travel).

**Projects** (in page order)

| Project | Repo | Live link |
|---|---|---|
| The .compiler Blog | `valon-loshaj/compiler-blog` | `blog.valonintech.dev` |
| Utter Sense | `valon-loshaj/utter-sense` | none |
| Side Quest | `valon-loshaj/side-quest` | none |
| The JS Craftsman's Workshop | `valon-loshaj/js-craftsman-workshop` | `projects.valonintech.dev/jsCraftsmansWorkshop` |
| Create SF App | `valon-loshaj/create-sf-app` | none |

None of the links were checked for liveness, because those hosts are outside this environment's network allowlist. **[inferred]**

**Contact**
- LinkedIn and GitHub only. There is no email address or form.

## 7. Assets (`assets/`)

| File | Size | Used by |
|---|---|---|
| `vl-logo.png` (1024×1024) | 864K | Favicon on every page, Create SF App card |
| `js-workshop-logo.png` (1024×1024) | 704K | Projects |
| `side-quest.jpeg` | 328K | Projects |
| `utter-sense.jpeg` | 188K | Projects |
| `under-construction.png` | 172K | Orphaned blog page only |
| `profile-picture.jpeg` (800×800) | 120K | Home |
| `compiler-blog.jpg` | 32K | Projects |
| `linkedin-logo.png` | 12K | **Unused** |
| `github-logo.svg.png` | 8K | Footer, project links |
| `github-logo.svg` | 8K | **Unused** |
| `LinkedIn_icon.svg` | 4K | Footer |

## 8. Hosting and deploy

**Netlify**
- Netlify is connected to the GitHub repo. Every push to `main` triggers a production build. **[owner]**
- Production deploys are **locked**: builds run but only go live when published manually in the Netlify UI. **[owner, as of 2026-12]**
- Deploy previews are enabled for PRs. **[owner]**
- The Netlify account login has moved off GitHub OAuth. **[owner]**

**Build config**
- `netflify.toml` is misspelled, so Netlify ignores it. The effective build settings live in the Netlify UI.
- The publish directory is the repo root and there is no build command. **[owner]** As a result every tracked file is publicly served, including `README.md`, `LICENSE`, `netflify.toml`, `.vscode/settings.json` and `.DS_Store`.

**Domains**
- The apex domain is `valonintech.dev`, registered through Netlify. **[owner]**
- `blog.` and `projects.` are separate sites outside this repo. **[inferred]**

**GitHub statuses**
- No Netlify commit statuses or checks appear on `main` commits. **[verified for `a39f426`]**

## 9. Security posture

**Content Security Policy**
- The only control is the meta-tag CSP `default-src 'self'`. **[verified]**
- The inline theme script runs only because it comes *before* the meta tag; a meta CSP only applies to content after it. No CSP violations were logged in Chromium. **[verified]**
- Directives such as `frame-ancestors` have no effect in a meta CSP.

**HTTP headers**
- No security headers are set (CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), because there is no working `netlify.toml` or `_headers` file. **[verified in repo; live headers not checked]**

**GitHub repo**
- The repo is public. **[verified]**
- `main` has no branch protection and no rulesets. **[verified]**
- There is no CI, CODEOWNERS file or PR template. **[verified]**

**Supply chain**
- No third-party scripts, styles or fonts. **[verified]**

## 10. Known issues

| ID | Area | Issue | Severity |
|---|---|---|---|
| B-01 | Deploy | `netflify.toml` is misspelled and ignored. Its content (`publish = "pages"`) would break the site if the filename were fixed on its own. | High (trap) |
| B-02 | Security | CSP is only in a meta tag, depends on script ordering, and there are no security headers. | Medium |
| B-03 | Security | `main` is unprotected, with no CI or required checks. Mitigated by the manual Netlify publish step. | Medium |
| B-04 | Maintainability | Head, nav and footer are duplicated across 4 files. | Medium |
| B-05 | Content | `pages/blog.html` is orphaned, and its own nav points to itself instead of the subdomain. | Low |
| B-06 | Maintainability | Mixed path styles: `index.html` uses `../css` and `../assets` (works only because it sits at the root), the nav uses `/pages/…`, and other pages use relative paths. | Low |
| B-07 | Design | Inter is declared but never loaded. | Low |
| B-08 | Design | Theme ignores `prefers-color-scheme`. | Low |
| B-09 | Accessibility | No `lang` attribute. The menu button is a `<div>`: not keyboard-focusable, no `aria-expanded`. The outlined text has weak contrast. The theme toggle label never changes. Stray `profile-picture` attribute on the `<img>`. No reduced-motion support. | Medium |
| B-10 | SEO / meta | No description, Open Graph or canonical tags. Page titles are inconsistent ("Portfolio" vs "Projects"). | Low |
| B-11 | Performance | An 864K PNG is used as the favicon, declared as `image/x-icon`. Large unoptimised images. No `width`/`height` attributes (layout shift) and no lazy loading. | Medium |
| B-12 | Hygiene | `.DS_Store` files are tracked (and publicly served), `.gitignore` is empty, the `.vscode` settings are unrelated to this project (MuleSoft excludes), and two assets are unused. | Low |
| B-13 | Docs | The README is outdated: it mentions Heroku, "under construction" pages and Next.js/Astro plans. | Low |
| B-14 | Content | The headline "Software Developer" and the consultancy copy are outdated: Valon is now a software engineer at Salesforce. **[owner]** | Medium |
