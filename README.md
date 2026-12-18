# valon-in-tech

Source for [valonintech.dev](https://valonintech.dev), Valon Loshaj's personal site.

Source lives in `src/` and is rendered by Eleventy into `site/`, which is committed and hosted on Netlify. Every production publish is a manual approval in Netlify; merging to `main` alone doesn't change the live site.

- **How to work in this repo:** [`CLAUDE.md`](CLAUDE.md). It's written for Claude but applies to people too.
- **Why the site exists:** [`docs/product/`](docs/product/)
- **How it's built:** [`docs/spec/`](docs/spec/)
- **Decisions and their reasoning:** [`docs/decisions/`](docs/decisions/)

## Local dev

```sh
cd tools && npm ci --ignore-scripts
npm run build    # render ../src into ../site (commit the result)
npm run check    # HTML + link checks
python3 -m http.server -d ../site 8000   # preview at http://localhost:8000
```
