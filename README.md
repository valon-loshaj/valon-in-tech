# valon-in-tech

Source for [valonintech.dev](https://valonintech.dev), Valon Loshaj's personal site.

It's plain HTML, CSS and JS in `site/`, hosted on Netlify. Every production publish is a manual approval in Netlify; merging to `main` alone doesn't change the live site.

- **How to work in this repo:** [`CLAUDE.md`](CLAUDE.md). It's written for Claude but applies to people too.
- **Why the site exists:** [`docs/product/`](docs/product/)
- **How it's built:** [`docs/spec/`](docs/spec/)
- **Decisions and their reasoning:** [`docs/decisions/`](docs/decisions/)

## Local dev

```sh
python3 -m http.server -d site 8000            # preview at http://localhost:8000
cd tools && npm ci --ignore-scripts && npm run check   # HTML + link checks
```
