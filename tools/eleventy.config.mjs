// Renders ../src into ../site, which is committed and served by Netlify as-is (ADR 0004).
export default function (eleventyConfig) {
	eleventyConfig.addPassthroughCopy({
		'../src/assets': 'assets',
		'../src/css': 'css',
		'../src/js': 'js',
	});

	// Post dates are calendar days from front matter, which Eleventy reads as UTC midnight.
	eleventyConfig.addFilter('isoDate', (date) => date.toISOString().slice(0, 10));
	eleventyConfig.addFilter('readableDate', (date) =>
		date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }));

	return {
		dir: { input: '../src', output: '../site', includes: '_includes' },
		// Markdown is plain Markdown: blog posts contain code that must not be read as template tags.
		markdownTemplateEngine: false,
	};
}
