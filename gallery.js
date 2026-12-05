// The museum is only mounted when the unfiltered homepage is browsed by scrolling.
(() => {
  const results = document.querySelector('.result-section');
  let section, stage, slider, title, position, openLink, rangeTimer;
  let cards = [], selected = 0, eligible = false, listChosen = false;
  const tiles = new Map();
  const radius = 4;

  function collectCards() {
    const previews = window.CARD_IMAGE_PREVIEWS || {};
    const imaged = allRulings.filter(card => card.type !== 'category').flatMap(card => {
      const original = card.imageVariants?.[0]?.src || card.image || card.cardImages?.[0];
      const src = previews[original] || original;
      if (typeof src !== 'string' || !(src.startsWith('./') || src.startsWith('https://'))) return [];
      return [{name: card.name, src, original}];
    });
    // The first shelf uses compact, locally hosted preview images. Remaining cards
    // retain their Japanese reading order, and new card records join automatically.
    const firstShelf = ['カードガンナー', 'ブラック・ガーデン', '創造の代行者 ヴィーナス',
      '銀河眼の光子竜', 'No.39 希望皇ホープ', 'マスター・ヒュペリオン',
      'クイーンマドルチェ・ティアラミス', '禁じられた聖槍', '六武衆－ザンジ'];
    const featured = firstShelf.flatMap(name => imaged.filter(card => card.name === name));
    cards = [...featured, ...imaged.filter(card => !firstShelf.includes(card.name))];
    selected = Math.min(radius, Math.max(0, featured.length - 1));
  }

  function select(index) {
    if (!cards.length) return;
    selected = (index + cards.length) % cards.length;
    clearTimeout(rangeTimer);
    const active = cards[selected];
    const wanted = new Set();
    const extent = Math.min(radius, Math.floor((cards.length - 1) / 2));
    for (let offset = -extent; offset <= Math.min(radius, cards.length - extent - 1); offset++) {
      const i = (selected + offset + cards.length) % cards.length;
      const card = cards[i];
      wanted.add(i);
      let tile = tiles.get(i);
      if (!tile) {
        tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'museum-piece';
        const image = document.createElement('img');
        image.alt = card.name;
        image.decoding = 'async';
        image.fetchPriority = 'low';
        image.addEventListener('error', () => {
          if (image.getAttribute('src') !== card.original) image.src = card.original;
          else { image.hidden = true; tile.textContent = card.name; }
        });
        image.src = card.src;
        tile.append(image);
        tile.addEventListener('click', () => {
          if (selected === i) navigateToCard(card.name);
          else { select(i); tile.focus({preventScroll:true}); }
        });
        stage.append(tile);
        tiles.set(i, tile);
      }
      tile.style.setProperty('--direction', Math.sign(offset));
      tile.dataset.distance = Math.abs(offset);
      tile.tabIndex = offset === 0 ? 0 : -1;
      tile.setAttribute('aria-label', offset === 0 ? card.name + 'の裁定を開く' : card.name + 'を中央に表示');
    }
    for (const [i, tile] of tiles) {
      if (!wanted.has(i)) { tile.remove(); tiles.delete(i); }
    }
    title.textContent = active.name;
    position.textContent = (selected + 1) + ' / ' + cards.length;
    slider.value = selected;
    slider.setAttribute('aria-valuetext', active.name);
    openLink.href = '#card=' + encodeURIComponent(active.name);
  }

  function mount() {
    collectCards();
    if (!cards.length) return;
    section = document.createElement('section');
    section.className = 'card-museum';
    section.setAttribute('aria-labelledby', 'museum-title');
    section.innerHTML = `<header class="museum-head"><h2 id="museum-title">カード展示室</h2>
      <button type="button" class="museum-list">五十音順で見る</button></header>
      <div class="museum-room"><div class="museum-stage" role="group" aria-label="展示カード"></div></div>
      <div class="museum-caption"><button type="button" class="museum-prev" aria-label="前のカード">‹</button>
        <div><h3 aria-live="polite"></h3><a class="museum-open">裁定を開く</a></div>
        <button type="button" class="museum-next" aria-label="次のカード">›</button></div>
      <div class="museum-index"><input aria-label="展示カードを選択" type="range" min="0" step="1"><span></span></div>`;
    results.before(section);
    stage = section.querySelector('.museum-stage');
    slider = section.querySelector('input');
    title = section.querySelector('h3');
    position = section.querySelector('.museum-index span');
    openLink = section.querySelector('.museum-open');
    slider.max = cards.length - 1;
    slider.addEventListener('input', () => {
      clearTimeout(rangeTimer);
      rangeTimer = setTimeout(() => select(Number(slider.value)), 100);
    });
    slider.addEventListener('change', () => select(Number(slider.value)));
    openLink.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigateToCard(cards[selected].name);
    });
    section.querySelector('.museum-prev').onclick = () => select(selected - 1);
    section.querySelector('.museum-next').onclick = () => select(selected + 1);
    section.querySelector('.museum-list').onclick = () => {
      window.showMuseumList();
      const heading = results.querySelector('h2');
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
      heading.scrollIntoView({block:'start'});
    };
    stage.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      select(selected + (event.key === 'ArrowLeft' ? -1 : 1));
      tiles.get(selected).focus({preventScroll:true});
    });
    let start, suppressUntil = 0;
    stage.addEventListener('touchstart', event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive:true});
    stage.addEventListener('touchcancel', () => { start = null; });
    stage.addEventListener('touchend', event => {
      if (!start) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) < 34 || Math.abs(dx) < 1.5 * Math.abs(dy)) return;
      suppressUntil = performance.now() + 350;
      select(selected + (dx < 0 ? 1 : -1));
    }, {passive:true});
    stage.addEventListener('click', event => {
      if (performance.now() < suppressUntil) { event.preventDefault(); event.stopPropagation(); }
    }, true);
    select(selected);
  }

  function present(show) {
    if (show && !section) mount();
    if (!section) return;
    section.hidden = !show;
    results.classList.toggle('museum-hides-list', show);
    if (!show) clearTimeout(rangeTimer);
  }
  function revealOnScroll() {
    if (!eligible || listChosen || (section && !section.hidden) || document.hidden || scrollY <= 0) return;
    if (results.contains(document.activeElement) || results.querySelector('.ruling-toggle[aria-expanded="true"]')) return;
    if (results.getBoundingClientRect().top < innerHeight) present(true);
  }
  window.syncCardMuseum = allowed => {
    eligible = allowed && !location.hash.startsWith('#row-');
    if (!eligible || listChosen) present(false);
    else revealOnScroll();
  };
  window.showMuseumList = () => { listChosen = true; present(false); };
  window.addEventListener('scroll', revealOnScroll, {passive:true});
  document.querySelector('#homeButton').addEventListener('click', () => { listChosen = false; }, true);
})();
