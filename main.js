(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var langBtn = document.getElementById('lang-toggle');

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // Theme: saved choice, otherwise the visitor's system setting (dark by default)
  var theme = read('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? '🌙' : '☀️';
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#16202a' : '#f5f7fa');
    store('theme', t);
  }
  themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  setTheme(theme);

  // Language: ?lang=zh in the URL, then saved choice, then English
  var q = new URLSearchParams(location.search).get('lang');
  var lang = (q === 'zh' || q === 'en') ? q : (read('lang') || 'en');
  function setLang(l) {
    root.setAttribute('lang', l === 'zh' ? 'zh' : 'en');
    store('lang', l);
  }
  langBtn.addEventListener('click', function () {
    setLang(root.getAttribute('lang') === 'zh' ? 'en' : 'zh');
  });
  setLang(lang);

  // Pause videos that are off-screen to save bandwidth and battery
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.play().catch(function () {}); } else { e.target.pause(); }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('video').forEach(function (v) { io.observe(v); });
  }
})();
