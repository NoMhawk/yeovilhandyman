// Mobile menu and the phone "Get a free quote" bar. No tracking, no third-party code.
(function () {
  quoteBar();
  var hamburger = document.querySelector('#header .hamburger');
  var menu = document.getElementById('nav-menu');
  if (!hamburger || !menu) return;

  function setOpen(open) {
    hamburger.classList.toggle('active', open);
    menu.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  hamburger.addEventListener('click', function () {
    setOpen(!menu.classList.contains('active'));
  });

  // Close the menu after choosing a link, or with the Escape key.
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// Show the "Get a free quote" bar on phones only once the first quote button
// has scrolled off screen, and hide it again when the form is in view.
function quoteBar() {
  var bar = document.querySelector('.quote-bar');
  var form = document.getElementById('contact');
  var first = document.querySelector('main a.btn[href="#contact"]');
  if (!bar || !form || !('IntersectionObserver' in window)) return;
  var seen = {};
  var watch = [form];
  if (first) watch.push(first);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { seen[e.target === form ? 'form' : 'first'] = e.isIntersecting; });
    bar.classList.toggle('show', !seen.form && !seen.first);
  });
  watch.forEach(function (el) { io.observe(el); });
}
