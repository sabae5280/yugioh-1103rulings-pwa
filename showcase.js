// The home carousel and deck directory share one set of rankings and profile routes.
(() => {
  'use strict';
  const root = document.getElementById('supervisorShowcase');
  const find = selector => root.querySelector(selector);
  const stage = find('.showcase-stage');
  const tiers = find('#showcase-tiers');
  const tierButton = find('.tier-toggle');
  const controls = find('.showcase-controls');
  // A null group collects everything not named in another row.
  const ranks = {
    '1103': {
      S: ['代行天使', 'ラギア'], A: ['HERO'],
      B: ['六武衆', 'クイック', '暗黒界', 'カラクリ', 'TGガジェット', 'デブリ・ジャンド'],
      C: ['水シンクロ', 'BF', 'インフェルニティ', '墓守', 'マシンガジェ'],
      D: null, Z: ['特殊ギミック・難解系', 'サイドデッキパーツ']
    },
    '1209': { S: ['ヴェルズ'], A: ['水精鱗', 'セイクリッド'], B: ['炎星', '魔導', '甲虫装機'], C: null }
  };
  let currentEra;
  const ring = find('.showcase-ring');
  const play = find('.showcase-play');
  const open = find('.showcase-open');
  const directory = window.ArchiveContributors;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = (i, n) => ((i % n) + n) % n;
  const config = Object.freeze({ slots:11, radius:105, gap:12, speed:.75, tilt:0, perspective:11 });
  const resumeDelay = 5000;
  let items, cells = [], position = 0, pitch, radius, angle, width = 0;
  let inside = false, playing = !reduce.matches, frame = 0, last = 0, resumeTimer = 0;
  let glide, drag, shown, ignoreClick = false;

  // A manual pause or reduced motion overrides the five-second inactivity timer.
  function hold() {
    clearTimeout(resumeTimer);
    last = 0;
    resumeTimer = setTimeout(() => {
      resumeTimer = 0;
      last = 0;
      schedule();
    }, resumeDelay);
  }

  function setPlaying(on) {
    playing = on;
    play.classList.toggle('paused', !on);
    play.title = on ? '自動回転を一時停止' : '自動回転を再生';
    play.setAttribute('aria-label', play.title);
    open.setAttribute('aria-live', on ? 'off' : 'polite');
    clearTimeout(resumeTimer);
    resumeTimer = last = 0;
    schedule();
  }

  function selectEra(era) {
    cancelDrag();
    currentEra = root.dataset.era = era;
    position = 0;
    shown = glide = null;
    last = 0;
    items = directory.entries(era).filter(item => item.key);
    for (const button of find('.showcase-environments').children) {
      button.setAttribute('aria-pressed', String(era === button.dataset.showcaseEnv));
    }
    for (const cell of cells) cell.index = null;
    showTiers(!tiers.hidden);
  }

  function showTiers(active) {
    stage.hidden = controls.hidden = play.hidden = active;
    tierButton.setAttribute('aria-pressed', String(active));
    tierButton.textContent = active ? 'サークル' : 'Tier表';
    tiers.hidden = !active;
    tiers.replaceChildren();
    if (!active) { last = 0; layout(); schedule(); return; }
    cancelDrag();
    cancelAnimationFrame(frame);
    frame = 0;
    glide = null;
    window.renderArchiveTiers(tiers, currentEra, items);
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
        setPreview(image, person);
        const name = document.createElement('strong');
        name.textContent = person.title;
        button.setAttribute('aria-label', person.title + '　' + person.speaker);
        if (person.recruiting) button.classList.add('seeking');
        button.append(image, name);
        button.onclick = () => directory.open(person);
        grid.append(button);
      }
      row.append(title, grid);
      target.append(row);
    }
  };
  tierButton.onclick = () => {
    if (!items) selectEra(directory.environments[0]);
    hold();
    showTiers(tiers.hidden);
  };

  function setPreview(image, person) {
    image.hidden = false;
    image.onerror = () => {
      if (image.getAttribute('src') !== person.detail) image.src = person.detail;
      else image.hidden = true;
    };
    image.src = person.preview;
  }

  function makeCell() {
    const el = document.createElement('div');
    el.className = 'showcase-card';
    el.setAttribute('aria-hidden', 'true'); // One keyboard stop for the whole orbit.
    el.innerHTML = `<span class="showcase-face">
      <span class="showcase-art"><img alt="" decoding="async" fetchpriority="low" draggable="false"></span>
      <span class="showcase-caption"><strong></strong></span>
    </span>`;
    const image = el.querySelector('img');
    const cell = { el, image, caption: el.querySelector('strong') };
    el.onclick = () => {
      // Follow the shorter route even when the same deck appears on both sides.
      const steps = cell.slot - position;
      const choice = steps - Math.sign(steps) * Math.ceil(Math.abs(steps) / items.length - .5) * items.length;
      if (Math.abs(steps) <= .5) open.click();
      else settle(Math.round(position + choice));
    };
    return cell;
  }

  function fill(cell, index) {
    const item = items[index];
    cell.index = index;
    cell.el.dataset.key = item.key;
    cell.caption.textContent = item.title;
    cell.caption.classList.toggle('long', item.title.length > 8);
    cell.image.parentElement.classList.toggle('credit-recruiting', Boolean(item.recruiting));
    cell.preview = item.preview;
    setPreview(cell.image, item);
  }

  function layout() {
    if (!width || !items?.length) return;
    const n = Math.min(items.length, config.slots);
    angle = 2 * Math.PI / n;
    const w = Math.min(195, width * (width < 540 ? .335 : .25)) * (1.05 - config.gap / 200) * Math.min(1, Math.sqrt((width < 540 ? 6 : 8) / n));
    pitch = .94 * w;
    radius = (width / 2 - w * .43) * config.radius / 100;
    stage.style.setProperty('--panel-width', w + 'px');
    if (cells.length !== n) {
      cells = Array.from({length:n}, makeCell);
      ring.replaceChildren(...cells.map(cell => cell.el));
    }
    draw();
  }

  function draw() {
    if (!cells.length || stage.hidden) return;
    const n = cells.length;
    const nearest = Math.round(position);
    const height = stage.clientHeight;
    if (!height) return;
    const tilt = config.tilt * Math.PI / 180;
    cells.forEach((cell, i) => {
      cell.slot = i + n * Math.round((position - i) / n);
      const index = wrap(cell.slot, items.length);
      if (cell.index !== index || cell.preview !== items[index].preview) fill(cell, index);
      const lon = (cell.slot - position) * angle;
      const lat = Math.sin(2 * lon) * .075;
      const x = Math.cos(lat) * Math.sin(lon);
      const z = Math.cos(lat) * Math.cos(lon);
      const y = Math.sin(lat);
      // Use the original ellipse and perspective so the front banner is nearest.
      const dx = x * radius;
      const dy = (z * .333 + y * .22) * height;
      const scale = (.79 + .21 * z) * 6 / (6 + (1 - z) * (6 / config.perspective - 1) * .45);
      const el = cell.el;
      el.style.transform = 'translate(-50%,-50%) translate(' +
        (dx * Math.cos(tilt) - dy * Math.sin(tilt)) + 'px,' +
        (dy * Math.cos(tilt) + dx * Math.sin(tilt)) + 'px) scale(' + scale + ')';
      el.style.zIndex = String(100 + Math.round(90 * z));
      el.style.opacity = String(.78 + .22 * z);
      el.classList.toggle('front', nearest === cell.slot);
    });
    const selected = items[wrap(nearest, items.length)];
    if (shown !== selected) {
      shown = selected;
      open.dataset.key = shown.key;
      open.querySelector('span').textContent = shown.speaker + '　詳細を見る';
      open.querySelector('strong').textContent = shown.title;
      open.setAttribute('aria-label', '【' + shown.title + '】' + shown.speaker + 'の詳細を見る');
    }
  }

  function schedule() {
    if (!tiers.hidden || frame || !inside || document.hidden || !cells.length) return;
    if (drag ? drag.horizontal : glide || (playing && !resumeTimer)) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!tiers.hidden || !inside || document.hidden) return;
    if (drag) {
      if (drag.horizontal) draw();
      return;
    }
    const dt = last ? Math.min(50, now - last) : 0;
    last = now;
    if (glide) {
      const t = Math.min(1, Math.max(0, now - glide.start) / glide.duration);
      position = glide.to + (glide.from - glide.to) * (1 - t) ** 3;
      if (t === 1) glide = null;
    } else if (playing && !resumeTimer) position += dt * config.speed / 6000;
    draw();
    schedule();
  }
  function settle(to) {
    hold();
    const distance = Math.abs(to - position);
    if (reduce.matches || distance < .001) {
      position = to;
      glide = null;
      draw();
      return;
    }
    const duration = 250 + Math.min(5, distance) * 95;
    glide = { from:position, to, start:performance.now(), duration };
    schedule();
  }
  const step = by => settle((glide?.to ?? Math.round(position)) + by);
  find('.showcase-prev').onclick = () => step(-1);
  find('.showcase-next').onclick = () => step(1);
  open.onclick = () => {
    if (!shown) return;
    hold();
    directory.open(shown);
  };
  play.onclick = () => setPlaying(!playing);
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'Enter') open.click();
    else if (event.key === ' ') play.click();
    else return;
    event.preventDefault();
  });
  root.addEventListener('focusin', event => {
    if (event.target !== play && event.target.matches(':focus-visible')) hold();
  });
  reduce.addEventListener('change', () => setPlaying(!reduce.matches));

  // Stop at the exact release position. No inertial spin, no snap after a swipe.
  function cancelDrag() {
    if (!drag) return;
    drag = null;
    stage.classList.remove('dragging');
    hold();
  }
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick = false;
    glide = null;
    hold();
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, from:position };
  };
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId || !pitch) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.horizontal) {
      if (Math.hypot(dx,dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { cancelDrag(); return; }
      drag.horizontal = true;
      ignoreClick = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('dragging');
    }
    position = drag.from - dx / pitch;
    schedule();
  };
  function release(event) {
    if (event.pointerId !== drag?.id) return;
    cancelDrag();
    draw();
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  stage.onlostpointercapture = event => { if (event.target === stage) release(event); };
  stage.addEventListener('click', event => {
    if (ignoreClick) { event.preventDefault(); event.stopPropagation(); }
  }, true);

  directory.environments.forEach(era => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = button.dataset.showcaseEnv = era;
    button.onclick = () => {
      hold();
      if (button.getAttribute('aria-pressed') !== 'true') selectEra(era);
    };
    find('.showcase-environments').append(button);
  });
  function visibility() {
    last = 0;
    if (!inside || document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      cancelDrag();
      return;
    }
    if (!items) selectEra(directory.environments[0]);
    else if (!stage.hidden) draw();
    else {
      // Opening a home profile can change its selected banner.
      for (const button of tiers.querySelectorAll('[data-key]')) {
        const person = items.find(it => it.key === button.dataset.key);
        const image = button.querySelector('img');
        if (person && image && image.getAttribute('src') !== person.preview) setPreview(image, person);
      }
    }
    schedule();
  }
  setPlaying(playing);
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width && width !== entry.contentRect.width) {
      width = entry.contentRect.width;
      layout();
      schedule();
    }
  }).observe(find('.showcase-camera'));
  new IntersectionObserver(([entry]) => {
    inside = entry.isIntersecting;
    visibility();
  }).observe(root);
  document.addEventListener('visibilitychange', visibility);
})();
