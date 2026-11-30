// Language toggle: English / Korean. Both languages are in the HTML;
// this only sets <html data-lang> and remembers the choice.
(function () {
  var KEY = 'site-lang';
  var root = document.documentElement;
  function set(lang) { root.setAttribute('data-lang', lang); root.lang = lang; }
  var lang = null;
  var q = /[?&]lang=(en|ko)\b/.exec(location.search);
  if (q) lang = q[1];
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch (e) {} }
  if (lang !== 'en' && lang !== 'ko') {
    lang = /^ko\b/i.test(navigator.language || '') ? 'ko' : 'en';
  }
  set(lang);
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.lang-toggle');
    if (!btn) return;
    var next = root.getAttribute('data-lang') === 'ko' ? 'en' : 'ko';
    set(next);
    try { localStorage.setItem(KEY, next); } catch (err) {}
  });
})();
