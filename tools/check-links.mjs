// Fails if any local href/src in the site's HTML points at a file that doesn't exist.
// External links are skipped on purpose: they're flaky in CI (e.g. LinkedIn blocks bots).
// Usage: node check-links.mjs <site-root>
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const siteRoot = process.argv[2];
const ORIGIN = 'http://site.local';

function htmlFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return htmlFiles(path);
		return entry.name.endsWith('.html') ? [path] : [];
	});
}

// Resolve the way a browser would (so "../" above the root is clamped), then map to disk.
function targetExists(ref, pagePath) {
	const pageUrl = `${ORIGIN}/${relative(siteRoot, pagePath).split(sep).join('/')}`;
	const url = new URL(ref, pageUrl);
	if (url.origin !== ORIGIN) return true; // external
	const diskPath = join(siteRoot, decodeURIComponent(url.pathname));
	if (!existsSync(diskPath)) return false;
	return statSync(diskPath).isFile() || existsSync(join(diskPath, 'index.html'));
}

const broken = [];
for (const page of htmlFiles(siteRoot)) {
	const html = readFileSync(page, 'utf8');
	for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
		if (/^(mailto:|tel:|#|data:)/.test(ref) || ref === '') continue;
		if (!targetExists(ref, page)) broken.push(`${relative(siteRoot, page)} -> ${ref}`);
	}
}

if (broken.length) {
	console.error(`Broken local links:\n  ${broken.join('\n  ')}`);
	process.exit(1);
}
console.log('All local links resolve.');
