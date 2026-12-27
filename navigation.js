(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const meta = document.querySelector('meta[name="theme-color"]');
  function syncTheme() {
    const light = root.dataset.theme === 'light';
    toggle.title = light ? 'ダークモードに切り替える' : 'ライトモードに切り替える';
    toggle.setAttribute('aria-label', toggle.title);
    meta.content = light ? '#eef3f6' : '#101316';
  }
  syncTheme();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    syncTheme();
    try { localStorage.setItem('gb-rulings:theme', root.dataset.theme); }
    catch { /* This tab still works if storage is disabled. */ }
  });

  // Ignore small changes of direction and iOS overscroll at both ends.
  let anchor = 0;
  function followScroll() {
    const y = Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight));
    if (y > 64 && Math.abs(y - anchor) < 12) return;
    document.body.classList.toggle('nav-scrolled', y > 160);
    document.body.classList.toggle('nav-compact', y > 64 && y > anchor);
    anchor = y;
  }
  window.addEventListener('scroll', followScroll, {passive: true});
  window.addEventListener('pageshow', followScroll);
})();
