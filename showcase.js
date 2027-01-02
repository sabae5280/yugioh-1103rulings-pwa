// Home and the deck directory use the same rankings and profile routes.
(() => {
  'use strict';
  const root = document.getElementById('supervisorShowcase');
  const find = selector => root.querySelector(selector);
  const stage = find('.showcase-stage');
  const track = find('.showcase-ring');
  const tiers = find('#showcase-tiers');
  const tierButton = find('.tier-toggle');
  const controls = find('.showcase-controls');
  const play = find('.showcase-play');
  const open = find('.showcase-open');
  const directory = window.ArchiveContributors;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = (i, n) => ((i % n) + n) % n;
  // null collects the remaining decks in 1103. The order within a tier is for display only.
  const ranks = {
    '1103': {
      S: ['代行天使', 'ラギア'], A: ['HERO'],
      B: ['六武衆', 'クイック', '暗黒界', 'カラクリ', 'TGガジェット', 'デブリ・ジャンド'],
      C: ['水シンクロ', 'BF', 'インフェルニティ', '墓守', 'マシンガジェ'],
      D: null, Z: ['特殊ギミック・難解系', 'サイドデッキパーツ']
    },
    '1402': {
      S: ['征竜', 'AFOP'],
      A: ['マドルチェ', 'アーティファクト'],
      B: ['ライロ征竜', '水精鱗', 'ギアギア', 'ラヴァル', 'マドルチェOP', '森羅'],
      C: ['武神', '征竜ドラグニティ', 'ギャラクシー', '紋章獣', '炎王', 'BK', 'サイバーOP']
    },
    '1209': {
      S: ['ヴェルズ'], A: ['水精鱗', '炎星', 'セイクリッド'],
      B: ['魔導', 'アライブHERO', 'インフェルニティ', 'ゼンマイ', '暗黒界', '甲虫装機', 'ガジェット'],
      C: ['S・F・X', 'カオスドラゴン', '聖刻', 'ガイドラビット', 'チェーンビート', 'サンダー', '炎王']
    }
  };

  function setPreview(image, person) {
    image.hidden = false;
    image.onerror = () => {
      if (image.getAttribute('src') !== person.detail) image.src = person.detail;
      else image.hidden = true;
    };
    image.src = person.preview;
  }

  window.renderArchiveTiers = (target, era, candidates) => {
    const intro = window.buildTierIntro?.(era);
    if (intro) target.append(intro);
    const groups = ranks[era];
    if (!groups) {
      const message = document.createElement('p');
      message.className = 'tier-pending';
      message.textContent = era + '環境のTier表は準備中です。';
      target.append(message);
      return;
    }
    const items = candidates.filter(item => item.key);
    const named = new Set(Object.values(groups).flat());
    for (const [rank, names] of Object.entries(groups)) {
      const row = document.createElement('section');
      row.dataset.rank = rank;
      const title = document.createElement('h3');
      title.textContent = rank;
      title.setAttribute('aria-label', 'Tier ' + rank);
      const grid = document.createElement('div');
      const members = names ? names.map(name => items.find(p => p.deck === name)).filter(Boolean)
        : items.filter(p => !named.has(p.deck));
      for (const person of members) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.key = person.key;
        const image = new Image();
        image.alt = '';
        image.loading = 'lazy';
        image.decoding = 'async';
        setPreview(image, person);
        const name = document.createElement('strong');
        name.textContent = person.deck === 'アライブHERO' ? 'HERO' : person.title;
        if (era === '1402' && ['紋章獣','炎王','BK','サイバーOP'].includes(person.deck)) name.textContent += '※';
        button.setAttribute('aria-label', name.textContent + '　' + person.speaker);
        const art = document.createElement('span');
        art.className = 'showcase-art';
        directory.markRecruiting(art, person);
        art.append(image);
        button.append(art, name);
        button.onclick = () => directory.open(person);
        grid.append(button);
      }
      row.append(title, grid);
      target.append(row);
    }
    if (era === '1402') {
      const note = document.createElement('p');
      note.className = 'tier-source';
      note.textContent = '2014年２月制限の国内大会結果をもとに作成。同じランク内に左右差はありません。AFはアーティファクト、OPは先史遺産の略です。※の４デッキは当時の入賞記録が少ないため、暫定でCとしています。';
      target.append(note);
    }
  };

  const mode = document.createElement('div');
  mode.className = 'deck-mode';
  mode.setAttribute('role', 'group');
  mode.setAttribute('aria-label', '監修協力者の表示');
  const listButton = document.createElement('button');
  listButton.type = 'button';
  listButton.textContent = 'デッキ一覧';
  listButton.className = 'deck-list-toggle';
  listButton.setAttribute('aria-pressed', 'true');
  stage.id = 'showcase-decks';
  listButton.setAttribute('aria-controls', stage.id);
  tierButton.before(mode);
  mode.append(listButton, tierButton);
  // Keep the caption perfectly centered, regardless of the silhouette of the figure.
  const prev = find('.showcase-prev');
  const next = find('.showcase-next');
  const figure = document.createElement('span');
  figure.className = 'showcase-figure';
  figure.setAttribute('aria-hidden', 'true');
  open.before(figure);
  const title = find('.showcase-name strong');
  const speaker = find('.showcase-name span');
  let currentEra, items, selected, art;
  let onScreen = false, captionOnScreen = false;
  let playing = !reduce.matches, timer = 0, frame = 0, autoFrame = 0;
  let position = 0, destination = 0, drag, suppressClick = false, coasting = false;
  let phase = 0;
  const cells = new Map();
  const active = () => onScreen && tiers.hidden && !document.hidden;

  function refreshFigure() {
    if (document.hidden || !captionOnScreen || !tiers.hidden || currentEra !== '1103') {
      figure.replaceChildren();
      return;
    }
    // Detach animated images off screen. Keep the same pose when returning from a profile.
    art ??= window.ArchiveCharacter('./images/tier/rabbit-480.webp?v=648', '');
    if (!art.parentNode) figure.replaceChildren(art);
  }

  function makeCell() {
    const el = document.createElement('div');
    el.className = 'showcase-card';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<span class="showcase-art"><img alt="" decoding="async" draggable="false"></span>
      <span class="showcase-tap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
          <path d="M8.5 12.5V5a1.6 1.6 0 0 1 3.2 0v6.2l1.3-.8a1.6 1.6 0 0 1 1.9.2l.8-.3a1.7 1.7 0 0 1 1.8.6l.6-.1a1.9 1.9 0 0 1 2.1 1.8v3.1c0 2.4-1 4.2-2.4 5.5h-6.7l-5.5-7.1a1.5 1.5 0 0 1 2.1-2.1l1.5 1.4"/><path d="M5.6 6.1a4.7 4.7 0 0 1 6.7-4.4"/>
        </svg>TAP</span>`;
    const cell = { el, image: el.querySelector('img') };
    el.onclick = () => {
      if (Math.round(position) === cell.slot) open.click();
      else settle(cell.slot);
    };
    return cell;
  }

  function draw() {
    if (!active() || !items?.length) return;
    const center = Math.round(position);
    const count = items.length;
    const radius = Math.min(2, Math.floor((count - 1) / 2));
    // Only the center and up to two neighbors per side are rendered. Keep one
    // additional thumbnail ready at either edge when more decks are available.
    const extent = Math.min(radius + 1, Math.floor((count - 1) / 2));
    const keep = new Set();
    for (let i = -extent; i <= extent; i++) {
      const slot = center + i;
      const index = wrap(slot, count);
      keep.add(index);
      const person = items[index];
      let cell = cells.get(index);
      if (!cell) {
        cell = makeCell();
        cells.set(index, cell);
        track.append(cell.el);
      }
      const { el, image } = cell;
      cell.slot = slot;
      const prefetch = Math.abs(i) > radius;
      el.hidden = prefetch;
      if (cell.preview !== person.preview) {
        cell.preview = person.preview;
        el.dataset.key = person.key;
        directory.markRecruiting(image.parentElement, person);
        image.fetchPriority = i === 0 ? 'auto' : 'low';
        image.alt = person.title;
        setPreview(image, person);
      }
      if (prefetch) continue;
      const d = slot - position, depth = Math.abs(d);
      // Separate the two leading cards before swapping the front layer.
      const x = 25 * Math.tanh(2.3 * d) + 8 * d;
      const y = reduce.matches ? 0 : 3.5 * Math.sin(phase + d * .86);
      const scale = 1 / (1 + .24 * depth);
      const turn = -Math.atan(.82 * d) * 180 / Math.PI;
      el.style.transform = 'translate(-50%,-50%) translate(' + x + 'cqw,' + y + 'px) scale(' + scale + ') rotateY(' + turn + 'deg)';
      el.style.opacity = Math.max(0, Math.min(1, (radius + .5 - depth) * 2));
      el.style.zIndex = String(100 - Math.round(depth * 25));
      el.classList.toggle('front', i === 0);
    }
    for (const [key, cell] of cells) {
      if (!keep.has(key)) { cell.el.remove(); cells.delete(key); }
    }
    const item = items[wrap(center, count)];
    if (selected !== item) {
      selected = item;
      open.dataset.key = item.key;
      title.textContent = item.title;
      speaker.textContent = item.speaker;
      open.setAttribute('aria-label', '【' + item.title + '】' + item.speaker + 'の詳細を見る');
    }
  }

  function pauseAuto() {
    clearTimeout(timer);
    cancelAnimationFrame(autoFrame);
    timer = autoFrame = 0;
  }

  function stop() {
    pauseAuto();
    cancelAnimationFrame(frame);
    frame = 0;
    coasting = false;
  }

  // Manual selection rests for five seconds. Autoplay draws only while visible,
  // outside pinch zoom, at most 30 frames/s on high-refresh displays.
  const canPlay = () => active() && playing && !frame && !drag && items?.length > 1 &&
    (window.visualViewport?.scale ?? 1) <= 1.01;

  function schedule(delay = 0) {
    pauseAuto();
    if (!canPlay()) return;
    if (reduce.matches) {
      timer = setTimeout(() => settle(Math.round(position) + 1), 5000);
      return;
    }
    let last;
    function move(now) {
      if (!canPlay()) { autoFrame = 0; return; }
      last ??= now;
      if (now - last >= 32) {
        const dt = Math.min(now - last, 80);
        last = now;
        position = wrap(position + dt / 6800, items.length);
        destination = Math.round(position);
        phase = (phase + 2 * Math.PI * dt / 5100) % (2 * Math.PI);
        draw();
      }
      autoFrame = requestAnimationFrame(move);
    }
    if (delay) timer = setTimeout(() => schedule(), delay);
    else autoFrame = requestAnimationFrame(move);
  }

  function settle(to, speed = 0) {
    stop();
    destination = to;
    const start = performance.now();
    const from = position;
    // Match the start of the cubic ease-out to the finger's speed in decks/ms.
    const distance = Math.abs(to - from);
    coasting = speed > 0;
    const duration = coasting
      ? Math.min(2900, Math.max(320, 3 * distance / speed))
      : 235 + Math.min(2, distance) * 68;
    function animate(now) {
      const t = reduce.matches ? 1 : Math.min(1, Math.max(0, now - start) / duration);
      const progress = 1 - (1 - t) ** 3;
      position = from + (to - from) * progress;
      draw();
      if (t < 1) frame = requestAnimationFrame(animate);
      else {
        frame = 0;
        coasting = false;
        position = destination = wrap(to, items.length);
        draw();
        schedule(5000);
      }
    }
    if (active()) animate(from === to ? start + duration : start);
  }

  function setPlaying(on) {
    playing = on;
    play.classList.toggle('paused', !on);
    play.title = on ? '自動スライドを一時停止' : '自動スライドを再生';
    play.setAttribute('aria-label', play.title);
    open.setAttribute('aria-live', on ? 'off' : 'polite');
    schedule();
  }

  function stopDrag() {
    drag = null;
    stage.classList.remove('dragging');
  }

  function showTiers(activeTier) {
    stop();
    stopDrag();
    stage.hidden = controls.hidden = play.hidden = activeTier;
    listButton.setAttribute('aria-pressed', String(!activeTier));
    tierButton.setAttribute('aria-pressed', String(activeTier));
    tiers.hidden = !activeTier;
    tiers.replaceChildren();
    refreshFigure();
    if (activeTier) window.renderArchiveTiers(tiers, currentEra, items);
    else {
      position = destination = Math.round(position);
      draw();
      schedule();
    }
  }

  function selectEra(era) {
    currentEra = root.dataset.era = era;
    position = destination = 0;
    items = directory.entries(era).filter(item => item.key);
    for (const button of find('.showcase-environments').children) {
      button.setAttribute('aria-pressed', String(era === button.dataset.showcaseEnv));
    }
    phase = 0;
    art = null;
    selected = null;
    cells.clear();
    track.replaceChildren();
    showTiers(!tiers.hidden);
  }

  const step = by => settle((coasting ? Math.round(position) : destination) + by);
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  open.onclick = () => {
    if (!selected) return;
    stop();
    directory.open(selected);
  };
  play.onclick = () => setPlaying(!playing);
  tierButton.onclick = () => { if (tiers.hidden) showTiers(true); };
  listButton.onclick = () => { if (!tiers.hidden) showTiers(false); };
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else if (event.target !== stage) return;
    else if (event.key === 'Enter') open.click();
    else if (event.key === ' ') play.click();
    else return;
    event.preventDefault();
  });
  root.addEventListener('focusin', event => {
    if (event.target !== play && event.target.matches(':focus-visible')) schedule(5000);
  });
  reduce.addEventListener('change', () => setPlaying(!reduce.matches));

  // Let vertical swipes scroll the page; capture only a horizontal gesture.
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
    const interrupted = coasting;
    stop();
    suppressClick = interrupted;
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, from:position,
      pitch:Math.max(68, stage.clientWidth * .35), samples:[{ x:event.clientX, t:event.timeStamp }] };
  };
  // As in the card museum, use only the final 100 ms and discount a pause
  // before lift-off. Record the last touch even between animation frames.
  function sample(event) {
    const { samples, from, x, pitch } = drag;
    position = from + (x - event.clientX) / pitch;
    if (samples[samples.length - 1].x === event.clientX) return;
    samples.push({ x:event.clientX, t:event.timeStamp });
    while (samples.length > 2 && event.timeStamp - samples[1].t >= 100) samples.shift();
  }
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.horizontal) {
      if (Math.hypot(dx,dy) < 6) return;
      suppressClick = true;
      if (Math.abs(dy) > Math.abs(dx)) { stopDrag(); settle(Math.round(position)); return; }
      drag.horizontal = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('dragging');
    }
    sample(event);
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); });
  };
  function release(event) {
    if (event.pointerId !== drag?.id) return;
    if (!drag.horizontal) {
      // A tap while coasting stops the shelf without opening an unintended profile.
      stopDrag();
      if (suppressClick) settle(Math.round(position));
      else schedule();
      return;
    }
    const ended = event.type === 'pointerup';
    if (ended) sample(event);
    const { samples, pitch } = drag;
    const first = samples[0], last = samples[samples.length - 1];
    const fresh = Math.max(0, Math.min(1, 1 - (event.timeStamp - last.t - 60) / 120));
    const velocity = (first.x - last.x) * fresh / (pitch * Math.max(15, last.t - first.t));
    const speed = Math.min(.024, Math.abs(velocity));
    if (ended && !reduce.matches && speed >= .0012) {
      // These banners are wider and fewer than the cards. Coast a little less
      // and avoid a full revolution through the same decks on one swipe.
      const distance = Math.min(items.length - 1, speed * (625 + Math.min(300, speed * 17000)));
      stopDrag();
      settle(Math.round(position + Math.sign(velocity) * distance), speed);
      return;
    }
    let to = Math.round(position);
    if (ended && to === Math.round(drag.from) &&
        Math.abs(event.clientX - drag.x) >= 26) to += Math.sign(drag.x - event.clientX);
    stopDrag();
    settle(to);
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  stage.onlostpointercapture = e => { if (e.target === stage) release(e); };
  stage.addEventListener('click', event => {
    if (suppressClick && !event.target.closest('button')) { event.preventDefault(); event.stopPropagation(); }
  }, true);

  directory.environments.forEach(era => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = button.dataset.showcaseEnv = era;
    button.onclick = () => {
      if (era !== currentEra) selectEra(era);
      else schedule(5000);
    };
    find('.showcase-environments').append(button);
  });
  function visibility() {
    if (!active()) {
      stop();
      stopDrag();
      destination = Math.round(position);
    } else {
      draw();
      if (!timer && !autoFrame) schedule();
    }
    refreshFigure();
  }
  setPlaying(playing);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => selectEra(directory.environments[0]), {once:true});
  } else selectEra(directory.environments[0]);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === stage) onScreen = entry.isIntersecting;
      if (entry.target === controls) captionOnScreen = entry.isIntersecting;
    }
    visibility();
  });
  observer.observe(stage);
  observer.observe(controls);
  document.addEventListener('visibilitychange', visibility);
  window.visualViewport?.addEventListener('resize', () => {
    if (window.visualViewport.scale > 1.01) pauseAuto();
    else if (!timer && !autoFrame) schedule();
  });
})();
