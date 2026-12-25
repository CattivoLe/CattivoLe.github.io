/* Страницы двуязычные, английский первым. Без якоря в адресе русскоязычный браузер попадает сразу к русской части. */
(function () {
  function mark() {
    var el = location.hash && document.getElementById(location.hash.slice(1)), part = el && el.closest('section[lang]'), now = part ? part.lang : 'en'
    document.querySelectorAll('nav.lang a').forEach(function (a) {
      if (a.hash === '#' + now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current')
    })
  }
  if (!location.hash && /^(ru|be|uk|kk)\b/i.test(navigator.language || '') && document.getElementById('ru')) location.replace('#ru')
  mark(); addEventListener('hashchange', mark)
})()
