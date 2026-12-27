// The gallery is the default view on the unfiltered homepage.
(() => {
  const results = document.querySelector('.result-section');
  let section, stage, slider, title, position, rangeTimer;
  let cards = [], selected = 0, eligible = false, listChosen = false;
  let startIndex = 0, opening = null;
  const tiles = new Map();
  const radius = 4;
  let cursor = 0, destination = 0, motionFrame = 0, dragFrame = 0, drag = null;
  let suppressClickUntil = 0, coasting = false;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const resultsHeading = results.querySelector('.result-heading');
  const listToolbar = viewToolbar(false);
  listToolbar.hidden = true;
  resultsHeading.append(listToolbar);

  function viewToolbar(inGallery) {
    const bar = document.createElement('div');
    bar.className = 'museum-views';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'カード一覧の表示形式');
    for (const [gallery, label] of [[true, 'ギャラリー表示'], [false, 'リスト表示']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = gallery ? 'museum-view-gallery' : 'museum-view-list';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', String(gallery === inGallery));
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon);
      button.onclick = () => {
        if (inGallery === gallery) return;
        listChosen = !gallery;
        present(gallery);
        const header = gallery ? section?.querySelector('.museum-head') : resultsHeading;
        const target = eligible ? header.querySelector('[aria-pressed="true"]') : resultsHeading;
        target.focus({preventScroll:true});
        markLocation(gallery);
        header?.scrollIntoView({block:'nearest'});
      };
      bar.append(button);
    }
    return bar;
  }

  const wrap = index => ((index % cards.length) + cards.length) % cards.length;
  const clamp = (value, low, high) => Math.max(low, Math.min(value, high));

  function collectCards(registeredCards) {
    const previews = window.CARD_IMAGE_PREVIEWS || {};
    cards = registeredCards.flatMap(card => {
      const original = card.imageVariants?.[0]?.src || card.image || card.cardImages?.[0];
      const src = previews[original] || original;
      if (typeof src !== 'string' || !(src.startsWith('./') || src.startsWith('https://'))) return [];
      const en = window.GBCardRecords?.[card.name]?.[0]?.en ||
        (card.name === '冥府の使者カイエントークン' ? 'Emissary of Darkness Token' : '');
      return [{name: card.name, en, src, original}];
    });
    startIndex = Math.max(0, cards.findIndex(card => card.name === 'アーカナイト・マジシャン'));
    selected = startIndex;
  }

  function cancelOpening() {
    if (!opening) return;
    opening.cancel();
    opening = null;
    stage.classList.remove('is-opening');
  }

  function openCard(tile, card) {
    if (opening) return;
    halt();
    destination = Math.round(cursor);
    draw(destination);
    function visit() {
      // A shortcut can open the gallery on top of an existing card.
      if (referencedCardName === card.name) {
        present(false);
        const toggle = results.querySelector('.ruling-toggle');
        if (toggle?.getAttribute('aria-expanded') === 'false') toggle.click();
        toggle?.focus({preventScroll:true});
        toggle?.scrollIntoView({block:'start', behavior:reduceScroll()});
        return;
      }
      const returnToMuseum = eligible;
      navigateToCard(card.name, referencedCardName || '');
      if (returnToMuseum) cardNavigationStack.at(-1).restoreMuseum = () => {
        if (!section.hidden) markLocation(true);
      };
    }
    const faces = tile.querySelector('.museum-faces');
    if (reduceMotion?.matches || !faces?.animate) {
      visit();
      return;
    }
    stage.classList.add('is-opening');
    const spin = faces.animate([
      { transform: 'rotateY(0deg) scale(1)', offset: 0 },
      { transform: 'rotateY(162deg) scale(1.07)', offset: .31 },
      { transform: 'rotateY(202deg) scale(1.08)', offset: .47 },
      { transform: 'rotateY(360deg) scale(1.03)', offset: .85 },
      { transform: 'rotateY(360deg) scale(1)', offset: 1 }
    ], { duration: 760, easing: 'ease-in-out' });
    opening = spin;
    spin.finished.then(() => {
      if (opening !== spin) return;
      opening = null;
      stage.classList.remove('is-opening');
      visit();
    }, () => {}); // A home, search or list action superseded this tap.
  }

  function buildTile(card, i) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'museum-piece';
    const faces = document.createElement('span');
    faces.className = 'museum-faces';
    const image = document.createElement('img');
    const setArt = src => {
      image.src = src;
      tile.style.setProperty('--museum-art', 'url(' + JSON.stringify(image.src) + ')');
    };
    image.alt = card.name;
    image.decoding = 'async';
    image.fetchPriority = 'low';
    image.addEventListener('error', () => {
      if (image.getAttribute('src') !== card.original) setArt(card.original);
      else { faces.textContent = card.name; tile.style.removeProperty('--museum-art'); }
    });
    setArt(card.src);
    faces.append(image);
    tile.append(faces);
    tile.onclick = () => {
      if (opening) return;
      if (selected === i) openCard(tile, card);
      else stepTo(i);
    };
    stage.append(tile);
    return tile;
  }

  function draw(value) {
    cursor = value;
    const center = Math.round(value);
    const nextSelected = wrap(center);
    const width = stage.clientWidth;
    const wanted = new Set();
    const extent = Math.min(radius, Math.floor((cards.length - 1) / 2));
    for (let offset = -extent; offset <= Math.min(radius, cards.length - extent - 1); offset++) {
      const i = wrap(center + offset);
      wanted.add(i);
      let tile = tiles.get(i);
      if (!tile) {
        tile = buildTile(cards[i], i);
        tiles.set(i, tile);
      }
      const distance = center + offset - value;
      const depth = Math.abs(distance);
      const x = width * .2 * distance / (1 + .17 * depth);
      const dip = Math.min(45, 11 * depth);
      const angle = -Math.atan(distance * .58) * 180 / Math.PI;
      tile.style.transform = 'translate(-50%, ' + dip + 'px) translateX(' + x + 'px) scale(' + (1 / (1 + .17 * depth)) + ') rotateY(' + angle + 'deg)';
      tile.style.zIndex = String(500 - Math.round(100 * depth));
      tile.style.filter = 'brightness(' + (1 / (1 + .17 * depth)) + ')';
      const near = Math.abs(offset) <= 2;
      tile.classList.toggle('casts-reflection', near);
      if (near) tile.style.setProperty('--reflection-opacity', String(Math.max(0, .36 - .13 * depth)));
      const isCenter = i === nextSelected;
      if (tile.tabIndex !== (isCenter ? 0 : -1) || !tile.hasAttribute('aria-label')) {
        tile.tabIndex = isCenter ? 0 : -1;
        tile.setAttribute('aria-label', cards[i].name + (isCenter ? 'の裁定を開く' : 'を中央に表示'));
        tile.classList.toggle('is-center', isCenter);
      }
    }
    for (const [i, tile] of tiles) {
      if (!wanted.has(i)) { tile.remove(); tiles.delete(i); }
    }
    if (selected !== nextSelected || !title.textContent) {
      const active = cards[nextSelected];
      selected = nextSelected;
      title.textContent = active.name;
      if (active.en) {
        const english = document.createElement('span');
        english.className = 'museum-en';
        english.lang = 'en';
        english.textContent = active.en;
        title.append(english);
      }
      position.textContent = (selected + 1) + ' / ' + cards.length;
      slider.value = selected;
      slider.setAttribute('aria-valuetext', active.name);
    }
  }

  function halt() {
    cancelOpening();
    cancelAnimationFrame(motionFrame);
    cancelAnimationFrame(dragFrame);
    motionFrame = dragFrame = 0;
    coasting = false;
    stage.classList.remove('is-moving');
    clearTimeout(rangeTimer);
  }

  function settle(target, focusCard = false, releaseSpeed = 0) {
    halt();
    destination = target;
    const from = cursor;
    const difference = target - from;
    function finish() {
      motionFrame = 0;
      coasting = false;
      stage.classList.remove('is-moving');
      draw(target);
      if (focusCard) tiles.get(selected)?.focus({preventScroll:true});
    }
    if (!difference || reduceMotion?.matches || (!releaseSpeed && Math.abs(difference) > radius + 1)) {
      finish();
      return;
    }
    stage.classList.add('is-moving');
    const start = performance.now();
    coasting = releaseSpeed > 0;
    // Cubic easing starts at 3 × distance / duration. Match the finger's release speed.
    const duration = coasting
      ? clamp(3 * Math.abs(difference) / releaseSpeed, 320, 3100)
      : 170 + Math.min(240, Math.abs(difference) * 65);
    const animate = now => {
      const t = clamp((now - start) / duration, 0, 1);
      if (t >= 1) { finish(); return; }
      draw(from + difference * (1 - Math.pow(1 - t, 3)));
      motionFrame = requestAnimationFrame(animate);
    };
    motionFrame = requestAnimationFrame(animate);
  }

  function stepTo(index, focusCard = false) {
    let diff = wrap(index - selected);
    if (diff > cards.length / 2) diff -= cards.length;
    settle(Math.round(cursor) + diff, focusCard);
  }

  function wireDrag() {
    // Detect direction before capture, so vertical drags and pinch zoom remain native.
    stage.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0 || drag || opening) return;
      const interrupted = coasting;
      halt();
      drag = {interrupted, id:e.pointerId, x:e.clientX, y:e.clientY, from:cursor, width:Math.max(32, stage.clientWidth * .2),
        horizontal:false, samples:[{x:e.clientX,t:e.timeStamp}], latest:cursor};
    });
    function sample(e) {
      drag.latest = drag.from - (e.clientX - drag.x) / drag.width;
      const samples = drag.samples;
      if (samples[samples.length - 1].x === e.clientX) return;
      samples.push({x:e.clientX, t:e.timeStamp});
      while (samples.length > 2 && e.timeStamp - samples[1].t >= 100) samples.shift();
    }
    stage.addEventListener('pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return;
      if (!drag.horizontal) {
        const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
        if (Math.max(dx, dy) < 6) return;
        if (dy >= dx) { drag = null; settle(Math.round(cursor)); return; }
        drag.horizontal = true;
        stage.setPointerCapture(e.pointerId);
        stage.classList.add('is-dragging');
      }
      sample(e);
      if (!dragFrame) dragFrame = requestAnimationFrame(() => {
        dragFrame = 0;
        if (drag) draw(drag.latest);
      });
    });
    function release(e) {
      if (!drag || drag.id !== e.pointerId) return;
      const gesture = drag;
      const ended = e.type === 'pointerup';
      if (gesture.horizontal && ended) sample(e);
      drag = null;
      stage.classList.remove('is-dragging');
      halt();
      if (!gesture.horizontal) {
        if (gesture.interrupted) suppressClickUntil = performance.now() + 180;
        settle(Math.round(cursor));
        return;
      }
      suppressClickUntil = performance.now() + 350;
      draw(gesture.latest);
      const oldest = gesture.samples[0];
      const last = gesture.samples[gesture.samples.length - 1];
      const elapsed = Math.max(15, last.t - oldest.t);
      // A stationary pointerup is common on touchscreens. Only fade speed if the finger actually pauses.
      const freshness = clamp(1 - (e.timeStamp - last.t - 60) / 120, 0, 1);
      const measured = (oldest.x - last.x) / (gesture.width * elapsed);
      const velocity = ended ? clamp(measured * freshness, -.032, .032) : 0;
      const speed = Math.abs(velocity);
      if (reduceMotion?.matches || speed < .0012) {
        settle(Math.round(cursor));
        return;
      }
      const coast = velocity * (680 + Math.min(340, speed * 19500));
      settle(Math.round(cursor + coast), false, speed);
    }
    // Mouse presses in the empty margins can end outside the shelf before capture.
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    stage.addEventListener('lostpointercapture', e => {
      // Touch buttons initially hold implicit capture; their loss bubbles when
      // the shelf takes over and must not end our horizontal gesture.
      if (e.target === stage) release(e);
    });
    stage.addEventListener('click', event => {
      if (event.detail && performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
    stage.addEventListener('dragstart', e => e.preventDefault());
  }

  function mount() {
    collectCards(registeredCards);
    if (!cards.length) return;
    section = document.createElement('section');
    section.className = 'card-museum';
    section.setAttribute('aria-labelledby', 'museum-title');
    section.innerHTML = `<header class="museum-head"><h2 id="museum-title">登録カード一覧 <span class="museum-count">${archiveTotals}</span></h2></header>
      <div class="museum-room"><div class="museum-space" aria-hidden="true"><div class="archive-grid"></div></div>
        <div class="museum-stage" role="group" aria-label="展示カード">
          <span class="museum-tap" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 12.5V5a1.6 1.6 0 0 1 3.2 0v6.2l1.3-.8a1.6 1.6 0 0 1 1.9.2l.8-.3a1.7 1.7 0 0 1 1.8.6l.6-.1a1.9 1.9 0 0 1 2.1 1.8v3.1c0 2.4-1 4.2-2.4 5.5h-6.7l-5.5-7.1a1.5 1.5 0 0 1 2.1-2.1l1.5 1.4"/><path d="M5.6 6.1a4.7 4.7 0 0 1 6.7-4.4"/></svg>TAP</span>
        </div></div>
      <div class="museum-caption"><button type="button" class="museum-prev" aria-label="前のカード">‹</button>
        <h3 aria-live="polite"></h3>
        <button type="button" class="museum-next" aria-label="次のカード">›</button></div>
      <div class="museum-index"><input aria-label="展示カードを選択" type="range" min="0" step="1"><span></span></div>`;
    section.querySelector('.museum-head').append(viewToolbar(true));
    results.before(section);
    stage = section.querySelector('.museum-stage');
    slider = section.querySelector('input');
    title = section.querySelector('h3');
    position = section.querySelector('.museum-index span');
    slider.max = cards.length - 1;
    slider.addEventListener('input', () => {
      clearTimeout(rangeTimer);
      rangeTimer = setTimeout(() => stepTo(Number(slider.value)), 80);
    });
    slider.addEventListener('change', () => stepTo(Number(slider.value)));
    const stepOrigin = () => coasting ? Math.round(cursor) : destination;
    section.querySelector('.museum-prev').onclick = () => settle(stepOrigin() - 1);
    section.querySelector('.museum-next').onclick = () => settle(stepOrigin() + 1);
    stage.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      settle(stepOrigin() + (event.key === 'ArrowLeft' ? -1 : 1), true);
    });
    wireDrag();
    destination = selected;
    draw(selected);
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => { if (!section.hidden) draw(cursor); }).observe(stage);
    }

  }

  function present(show) {
    if (show && !section) mount();
    if (!section) return;
    section.hidden = !show;
    results.classList.toggle('museum-hides-list', show);
    if (!show) {
      markLocation(false);
      halt();
      drag = null;
      stage.classList.remove('is-dragging');
      cursor = destination = selected;
    } else if (!motionFrame && !drag) draw(cursor);
  }
  window.syncCardMuseum = allowed => {
    eligible = allowed && !/^#(?:row-|card=)/.test(location.hash);
    listToolbar.hidden = !eligible;
    if (eligible) resultsHeading.querySelector('h2').textContent = '登録カード一覧';
    present(eligible && !listChosen);
  };
  window.showMuseumList = () => { listChosen = true; present(false); };
  // The dock may temporarily show the museum over a search or a card. Keep
  // the rendered results, query, filters and back stack intact underneath.
  const searchTab = document.querySelector('#navSearch');
  const museumTab = document.querySelector('#navMuseum');
  const input = document.querySelector('#searchInput');
  const reduceScroll = () => reduceMotion?.matches ? 'instant' : 'smooth';
  function markLocation(museum) {
    const active = museum ? museumTab : searchTab;
    const other = museum ? searchTab : museumTab;
    other.removeAttribute('aria-current');
    active.setAttribute('aria-current', 'location');
  }
  document.querySelector('#archiveNav').addEventListener('click', cancelOpening, true);
  input.addEventListener('focus', () => markLocation(false));
  searchTab.addEventListener('click', () => {
    if (!eligible && section && !section.hidden) present(false);
    input.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:reduceScroll()});
  });
  museumTab.addEventListener('click', () => {
    listChosen = false;
    present(true);
    if (!section) return;
    markLocation(true);
    section.querySelector('.museum-view-gallery').focus({preventScroll:true});
    section.scrollIntoView({block:'start', behavior:reduceScroll()});
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelOpening(); });
  window.addEventListener('pagehide', cancelOpening);
  document.querySelector('#homeButton').addEventListener('click', () => {
    listChosen = false;
    markLocation(false);
    if (!stage) return;
    halt();
    drag = null;
    suppressClickUntil = 0;
    stage.classList.remove('is-dragging');
    destination = startIndex;
    draw(startIndex);
  }, true);
})();
