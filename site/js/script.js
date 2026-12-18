// Theme toggle. The inline script in the page head sets the initial theme before first paint;
// this only handles switching, and remembers an explicit choice.
(function () {
	var root = document.documentElement;
	var toggle = document.getElementById('themeToggle');

	function render() {
		var dark = root.getAttribute('data-theme') === 'dark';
		toggle.setAttribute('aria-pressed', String(dark));
	}

	toggle.addEventListener('click', function () {
		var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
		root.setAttribute('data-theme', next);
		localStorage.setItem('theme', next);
		render();
	});

	render();
})();
