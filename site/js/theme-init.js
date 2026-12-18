// Set the theme before first paint to avoid a flash of the wrong theme: a saved choice wins,
// otherwise follow the OS. Loaded synchronously at the top of <head>, so keep it tiny.
(function () {
	var saved = localStorage.getItem('theme');
	var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
	document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
})();
