// Hash URLs work on GitHub Pages, in the installed app and in the offline cache.
// Card and Q&A addresses stay under the existing card navigation logic.
window.ArchivePages = (() => {
  const host = document.getElementById('siteMenu');
  const scroller = host.querySelector('.site-menu__drawer');
  const body = document.getElementById('menuPageBody');
  const heading = document.getElementById('menuPageTitle');
  const label = document.getElementById('menuLabel');
  const backButton = document.getElementById('menuReturn');
  const menu = document.getElementById('menuHome');
  const tools = document.getElementById('toolsHome');
  const siteTitle = document.title;
  const sections = {favorites:'お気に入り', tools:'ツール', credits:'デッキと監修者', menu:'メニュー'};
  const toolPages = ['library','destinations','decision','simulator'];
  let current = '', homeHash = '', homeScroll = 0;

  // One live shelf shared by the home page and the #links bookmark.
  const bookshelf = document.getElementById('eventBookshelf');
  function restoreShelf() {
    if (bookshelf && body.contains(bookshelf)) document.getElementById('archiveHome').append(bookshelf);
  }
  function isPage(route) {
    return Object.hasOwn(sections, route) || Object.hasOwn(window.SITE_MENU_PAGES, route)
      || toolPages.includes(route) || /^(credit|reference)=[a-z0-9-]+$/.test(route);
  }
  function show(route, favoriteCard, scroll = 0) {
    const [name, key] = route.split('=');
    const page = name === 'credit' ? 'credits' : name === 'reference' ? 'library' : name;
    const tab = Object.hasOwn(sections, page) ? page : toolPages.includes(page) ? 'tools' : 'menu';
    const content = window.SITE_MENU_PAGES[page];
    const title = sections[page] || content?.title || (page === 'destinations'
      ? window.DestinationGuide.title : window.ArchiveReferences.title(key));
    const keepDirectory = host.dataset.page === 'credits' && page === 'credits';
    const fromProfile = Boolean(host.dataset.profile);
    const profile = name === 'credit';
    if (!current) homeScroll = window.scrollY;
    window.AdminMode?.leave();
    if (!imageLightbox.hidden) closeLightbox();
    current = route;
    document.body.classList.add('menu-open');
    document.getElementById('archiveHome').hidden = true;
    host.hidden = false;
    host.dataset.page = page;
    if (profile) host.dataset.profile = key;
    else delete host.dataset.profile;
    if (fromProfile && !profile) window.hideArchiveCredit?.();
    window.ArchiveNav.activate(tab);
    menu.hidden = page !== 'menu';
    tools.hidden = page !== 'tools';
    heading.parentElement.hidden = !menu.hidden || !tools.hidden;
    heading.hidden = page === tab;
    heading.textContent = title;
    const symbol = menu.querySelector('[data-menu-page="'+page+'"] .section-symbol');
    if (symbol) heading.prepend(symbol.cloneNode(true));
    heading.tabIndex = -1;
    label.hidden = !heading.hidden;
    label.textContent = sections[tab];
    backButton.hidden = page === tab && !history.state?.archiveFrom;
    host.setAttribute('aria-labelledby', profile ? 'creditDeck' : heading.hidden ? 'menuLabel' : 'menuPageTitle');
    host.querySelectorAll('[data-menu-page]').forEach(link =>
      link.classList.toggle('is-active', link.dataset.menuPage === page));
    if (!keepDirectory) {
      restoreShelf();
      if (page === 'links' && bookshelf?.childElementCount) body.replaceChildren(bookshelf);
      else body.innerHTML = content?.html || '';
      if (page === 'dataSettings') window.ArchiveStorage.open(body.querySelector('#dataSettings'));
      if (page === 'simulator') window.openSimulator(body.querySelector('#shrinkSimulator'));
      if (page === 'decision') window.DecisionFlow.render(body.querySelector('#decisionFlow'));
      if (page === 'favorites') window.RulingFavorites.openSaved(favoriteCard);
      if (page === 'library') window.ArchiveReferences.render(body, key);
      if (page === 'destinations') window.DestinationGuide.render(body);
      if (page === 'admin') window.AdminMode.open();
      if (page === 'credits') {
        const directory = body.querySelector('#contributorDirectory');
        window.openContributorDirectory(directory, key?.split("-")[0]);
      }
    }
    if (profile && !window.showArchiveCredit(key)) {
      history.replaceState(history.state, '', '#credits');
      show('credits');
      return;
    }
    document.title = (profile ? body.querySelector('#creditDeck').textContent : title) + '｜' + siteTitle;
    if (!profile && !(keepDirectory && fromProfile)) {
      scroller.scrollTop = scroll;
      (heading.hidden ? label : heading).focus({preventScroll:true});
    }
  }

  function leave() {
    if (!current) return;
    window.AdminMode?.leave();
    if (host.dataset.profile) window.hideArchiveCredit?.();
    current = '';
    delete host.dataset.page;
    delete host.dataset.profile;
    host.hidden = true;
    restoreShelf();
    body.replaceChildren();
    document.getElementById('archiveHome').hidden = false;
    document.body.classList.remove('menu-open');
    document.title = siteTitle;
    window.ArchiveNav.activate('home');
    if (deferMuseum) {
      deferMuseum = false;
      syncSearchGallery();
    }
  }

  function open(route, replace = false, favoriteCard = null) {
    if (route === 'home') {
      if (current) history.pushState(null, '', location.pathname);
      leave();
      if (!imageLightbox.hidden) closeLightbox();
      homeButton.click();
      homeButton.focus({preventScroll:true});
      return;
    }
    if (!isPage(route)) return;
    if (!current && !isPage(location.hash.slice(1))) homeHash = location.hash;
    if (location.hash !== '#' + route) {
      if (replace) history.replaceState(history.state, '', '#' + route);
      else {
        if (current) history.replaceState({...history.state, scroll:scroller.scrollTop}, '', location.href);
        history.pushState({archiveFrom: current || 'home'}, '', '#' + route);
      }
    }
    if (route === current) {
      scroller.scrollTo({top:0, behavior:'instant'});
      return;
    }
    show(route, favoriteCard);
  }

  function back(fallback) {
    if (history.state?.archiveFrom && history.length > 1) {
      history.back();
      return;
    }
    const page = host.dataset.page;
    const parent = fallback || (host.dataset.profile ? 'credits' :
      current.startsWith('reference=') || page === 'destinations' ? 'library' :
      Object.hasOwn(sections, page) ? 'home' : toolPages.includes(page) ? 'tools' : 'menu');
    if (parent === 'home') {
      history.replaceState(null, '', location.pathname);
      leave();
      homeButton.click();
    } else open(parent, true);
  }

  // An in-app card jump replaces its own new entry, preserving the source page.
  function closeForCard() {
    if (!current) return;
    history.pushState({sourcePage:location.hash}, '', location.pathname + location.search + homeHash);
    leave();
    window.scrollTo({top:homeScroll, behavior:'instant'});
  }

  function follow() {
    const route = location.hash.slice(1);
    if (isPage(route)) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', follow, {once:true});
      } else show(route, null, history.state?.scroll || 0);
      return true;
    }
    if (current) {
      leave();
      if (location.hash === homeHash) {
        window.scrollTo({top:homeScroll, behavior:'instant'});
        return true;
      }
    }
    return false;
  }
  backButton.addEventListener('click', () => back());
  return { isPage, open, back, follow, closeForCard,
    credit: (key, replace) => open('credit=' + key, replace) };
})();
