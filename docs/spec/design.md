# Design spec

**Status:** accepted (2026-12-18), workshopped with the owner in delivery step 4. The styles live in `src/css/style.css`.

## Idea

The site is an **engineer's notebook** opened on a **terminal**. Valon loves a good notebook and pen, and their terminal, so both show up in the details.

- **Light mode is paper.** Warm cream (not white), faded blue graph-paper lines, a faint red margin line on wide screens, ink-blue links, and a yellow highlighter stroke on hover.
- **Dark mode is a terminal.** Graphite (not black), a faint green grid, phosphor-green accents, and a selection-style block on link hover.
- **Terminal details everywhere.** The home link is `~/valon`. Each page title has a shell prompt above it (`$ whoami`, `$ cat ~/now.md`, `$ ls -t ~/blog`). Headings start with `##`. Dates are ISO (`2026-04-14`). The theme toggle reads `[ ] dark` / `[x] dark`. Code blocks look like a terminal window in both themes.
- **Selected text (REQ-10)** uses the same colours as link hover: yellow highlighter on paper, a green block in the terminal. Code blocks select in green in both themes, because they're always a terminal.
- **Notebook details.** The home photo is a print taped onto the page. Body text sits on the graph grid: line height and vertical spacing are multiples of the grid size (`--grid`, 28px).

## Type

- **Everything is monospace** (owner's choice), from the system font stack: `ui-monospace, SF Mono, Cascadia Mono, Segoe UI Mono, Menlo, Consolas, Liberation Mono`. No font files are downloaded (NFR-04).
- Body is 15px on a 28px line. The text column is at most 46rem wide.

## Colour

All tokens are CSS custom properties at the top of `style.css`, one set per theme. Text pairs meet WCAG AA, and most meet AAA:

| Pair | Light | Dark |
|---|---|---|
| Body text on background | 13.5:1 | 12.5:1 |
| Muted text (dates, subtitles) | 5.9:1 | 6.6:1 |
| Accent (links, prompts) | 7.7:1 | 9.8:1 |
| Selected text | 11.7:1 | 9.8:1 |
| Selected code | 8.7:1 | 10.6:1 |

The grid, margin line and tape are decorative and stay faint, so they never compete with text.

## Layout and behaviour

- **Nav:** always visible, with no hamburger menu. It holds `now`, `blog` and `projects`, and the current page is marked with `>` and `aria-current`. Secondary pages stay out of it so it fits on a phone: they're linked from the footer, except the reading list, which is linked from the Now page. Below 30rem the header becomes two rows: brand and theme toggle, then the nav.
- **Footer:** LinkedIn and GitHub under `# elsewhere`, with links to the site's own extra pages (`uses` and `colophon`) set apart on the right. Below 30rem `# elsewhere` gets its own row, so the links stay together.
- **Home:** the photo and name, then the intro, then `## latest writing` with the three newest posts, then a link to `/blog/`.
- **Post lists:** a date column and title on wide screens. On narrow screens the date sits above the title.
- **Theme:** follows the OS by default. The toggle saves an explicit choice to `localStorage`. A tiny script loaded first in `<head>` (`/js/theme-init.js`) sets the theme before first paint (NFR-03). Without JavaScript, CSS falls back to the OS preference.

## Accessibility (NFR-02)

- A skip link is the first focusable element.
- Focus rings are visible (`:focus-visible`, in the accent colour).
- The theme toggle is a real `<button>` with `aria-pressed`.
- The blinking cursor is decorative (`aria-hidden`) and stops under `prefers-reduced-motion`.
- Headings don't skip levels: sections in a post start at `##`.
- Decorative prefixes like `##` and `>` come from CSS, so screen readers don't read them out. The `~/` in the brand is `aria-hidden`.

## Images (NFR-04)

- Images are resized for how they're shown (around 2x their display size) and carry `width` and `height` to avoid layout shift.
- Images below the fold use `loading="lazy"`.
- The favicon is a 64px PNG, plus a 180px Apple touch icon.

## When adding things

- Use the existing tokens and the `--grid` rhythm. Don't add new colours or font stacks.
- Keep the terminal and notebook details small and consistent. They're seasoning: the writing is the point (vision: the impression comes from the content and the care in the craft).
