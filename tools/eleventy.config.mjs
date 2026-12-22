// Renders ../src into ../site, which is committed and served by Netlify as-is (ADR 0004).
import { readFileSync } from 'node:fs';
import { feedPlugin } from '@11ty/eleventy-plugin-rss';

const site = JSON.parse(readFileSync(new URL('../src/_data/site.json', import.meta.url), 'utf8'));

export default function (eleventyConfig) {
	// Full posts, newest first (ADR 0006).
	eleventyConfig.addPlugin(feedPlugin, {
		type: 'atom',
		outputPath: '/feed.xml',
		collection: { name: 'posts' },
		metadata: {
			language: 'en',
			title: site.title,
			subtitle: site.description,
			base: `${site.url}/`,
			author: { name: site.title },
		},
	});

	eleventyConfig.addPassthroughCopy({
		'../src/assets': 'assets',
		'../src/css': 'css',
		'../src/js': 'js',
	});

	// Post dates are calendar days from front matter, which Eleventy reads as UTC midnight.
	eleventyConfig.addFilter('isoDate', (date) => date.toISOString().slice(0, 10));

	return {
		dir: { input: '../src', output: '../site', includes: '_includes' },
		// Markdown is plain Markdown: blog posts contain code that must not be read as template tags.
		markdownTemplateEngine: false,
	};
}
