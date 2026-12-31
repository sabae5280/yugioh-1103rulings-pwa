(() => {
  const root = document.documentElement;
  const standalone = root.dataset.archivePage;
  const picker = document.getElementById('themePicker');
  const meta = document.querySelector('meta[name="theme-color"]');
  function syncTheme() {
    const light = root.dataset.theme === 'light';
    for (const button of picker.children) {
      button.setAttribute('aria-pressed', String(button.dataset.palette === (light ? 'light' : 'dark')));
    }
    meta.content = light ? '#eef3f6' : '#101316';
  }
  if (picker) {
    syncTheme();
    picker.addEventListener('click', event => {
      const choice = event.target.closest('[data-palette]');
      if (!choice) return;
      root.dataset.theme = choice.dataset.palette;
      syncTheme();
      try { localStorage.setItem('gb-rulings:theme', root.dataset.theme); }
      catch { /* This tab still works if storage is disabled. */ }
    });
  }

  const nav = document.querySelector('#archiveNav') || document.createElement('nav');
  nav.id = 'archiveNav';
  nav.setAttribute('aria-label', 'メインナビゲーション');
  if (standalone) {
    document.body.append(nav);
    try { nav.dataset.theme = localStorage.getItem('gb-rulings:theme') || 'dark'; }
    catch { /* Use the default palette. */ }
  }
  const links = [
    ['home', 'ホーム', '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.25v-7.5h-5.5V21H4a1 1 0 0 1-1-1Z"/>'],
    ['favorites', 'お気に入り', '<path d="m12 2.2 3.1 6.2 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.3 2 9.4l6.9-1Z"/>'],
    ['tools', 'ツール', '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M14 17.5h7m-3.5-3.5v7"/>'],
    ['credits', 'デッキと監修者', '<path d="m2 7 10-4 10 4-10 4zM2 12l10 4 10-4M2 17l10 4 10-4"/>'],
    ['menu', 'メニュー', '<g fill="currentColor"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></g>']
  ];
  for (const [page, label, icon] of links) {
    const link = document.createElement('a');
    link.href = page === 'home' ? './' : (standalone ? './#' : '#') + page;
    link.dataset.tab = page;
    if (page === 'menu') link.id = 'menuButton';
    link.setAttribute('aria-label', label);
    link.title = label;
    link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24">' + icon + '</svg><span>' + label + '</span>';
    nav.append(link);
  }

  // Each page has its own scroll position. The reference sheets also pan horizontally.
  let scroller, anchor = 0;
  function activate(tab) {
    for (const link of nav.children) {
      if (link.dataset.tab === tab) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    scroller = null;
    anchor = 0;
    document.body.classList.remove('nav-compact', 'nav-scrolled');
  }
  activate(standalone || 'home');
  window.ArchiveNav = { activate };
  nav.addEventListener('click', event => {
    const link = event.target.closest('[data-tab]');
    if (!link || standalone || event.defaultPrevented || event.button || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.altKey || !window.ArchivePages) return;
    event.preventDefault();
    window.ArchivePages.open(link.dataset.tab);
  });
  function followScroll(event) {
    const target = event.target === document ? document.scrollingElement : event.target;
    if (target !== document.scrollingElement &&
        !target.matches?.('.site-menu__drawer, #viewport, #supplement, .credit-dialog, .dest-body')) return;
    const y = Math.max(0, Math.min(target.scrollTop, target.scrollHeight - target.clientHeight));
    if (scroller !== target) { scroller = target; anchor = 0; }
    if (y > 64 && Math.abs(y - anchor) < 12) return;
    document.body.classList.toggle('nav-scrolled', y > 160);
    document.body.classList.toggle('nav-compact', y > 64 && y > anchor);
    anchor = y;
  }
  document.addEventListener('scroll', followScroll, {capture:true, passive:true});
  window.addEventListener('pageshow', () => followScroll({target:document}));
})();
