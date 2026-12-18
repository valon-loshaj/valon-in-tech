// Renders ../src into ../site, which is committed and served by Netlify as-is (ADR 0004).
export default function (eleventyConfig) {
	eleventyConfig.addPassthroughCopy({
		'../src/assets': 'assets',
		'../src/css': 'css',
		'../src/js': 'js',
	});

	return {
		dir: { input: '../src', output: '../site', includes: '_includes' },
	};
}
