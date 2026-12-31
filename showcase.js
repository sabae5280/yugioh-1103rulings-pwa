// Project the rotating banners onto the stage. The central figures stay upright.
(() => {
  const root = document.getElementById('supervisorShowcase');
  const find = selector => root.querySelector(selector);
  const stage = find('.showcase-stage');
  const cast = find('.showcase-cast');
  const tiers = find('#showcase-tiers');
  const tierButton = find('.tier-toggle');
  const controls = find('.showcase-controls');
  const figures = {
    '1103': [['images/showcase/rabbit.webp', '救助ウサギ'], ['images/showcase/angel.webp', 'サイコロ天使']],
    '1209': [['images/showcase/batel.webp', '魔法使いの男の子']],
    '1402': [['images/showcase/aura.webp', 'ホログラム剣士とチビ炎ドラゴン']]
  };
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
  const adjust = find('.showcase-adjust');
  const settings = find('#showcase-settings');
  const directory = window.ArchiveContributors;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = (i, n) => ((i % n) + n) % n;
  const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
  const options = {
    slots: ['表示枚数', matchMedia('(min-width: 700px)').matches ? 8 : 6, 5, 11, 1, '枚'],
    radius: ['半径', 100, 80, 105, 5, '%'],
    gap: ['間隔', 10, 0, 30, 1, '%'],
    speed: ['回転速度', 1, .25, 2, .25, '倍'],
    tilt: ['傾き', 0, -12, 12, 1, '°'],
    perspective: ['遠近感', 6, 3, 12, .5, '倍']
  };
  const config = {};
  let items, cells = [], position = 0, pitch, radius, angle, width = 0;
  let inside = false, playing = !reduce.matches, frame = 0, last = 0;
  let glide, drag, shown, ignoreClick = false;

  function setPlaying(on) {
    playing = on;
    play.classList.toggle('paused', !on);
    play.title = on ? '自動回転を一時停止' : '自動回転を再生';
    play.setAttribute('aria-label', play.title);
    open.setAttribute('aria-live', on ? 'off' : 'polite');
    schedule();
  }

  function selectEra(era) {
    cancelDrag();
    currentEra = era;
    cast.replaceChildren(...figures[era].map(([src, label]) => {
      const image = new Image();
      image.alt = label;
      image.draggable = false;
      image.src = src;
      return image;
    }));
    root.dataset.era = era;
    position = 0;
    shown = glide = null;
    last = 0;
    items = directory.entries(era).filter(item => item.key);
    for (const button of find('.showcase-environments').children) {
      button.setAttribute('aria-pressed', String(era === button.dataset.showcaseEnv));
    }
    for (const cell of cells) cell.index = null;
    tierButton.hidden = !ranks[era];
    showTiers(!tiers.hidden && !tierButton.hidden);
  }

  function showTiers(active) {
    stage.hidden = controls.hidden = play.hidden = adjust.hidden = active;
    if (active) {
      settings.hidden = true;
      adjust.setAttribute('aria-expanded', 'false');
      cancelAnimationFrame(frame);
      frame = 0;
    }
    tierButton.setAttribute('aria-pressed', String(active));
    tierButton.textContent = active ? '立体表示' : 'Tier表';
    tiers.hidden = !active;
    tiers.replaceChildren();
    if (!active) { last = 0; layout(); schedule(); return; }
    const groups = ranks[currentEra];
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
        image.src = person.preview;
        const name = document.createElement('strong');
        name.textContent = person.title;
        button.setAttribute('aria-label', person.title + '　' + person.speaker);
        if (person.recruiting) button.classList.add('seeking');
        button.append(image, name);
        button.onclick = () => directory.open(person);
        grid.append(button);
      }
      row.append(title, grid);
      tiers.append(row);
    }
  }
  tierButton.onclick = () => {
    if (!items) selectEra(directory.environments[0]);
    showTiers(tiers.hidden);
  };

  function makeCell() {
    const el = document.createElement('div');
    el.className = 'showcase-card';
    el.setAttribute('aria-hidden', 'true'); // One keyboard stop for the whole orbit.
    el.innerHTML = `<span class="showcase-face">
      <span class="showcase-art"><img alt="" decoding="async" fetchpriority="low" draggable="false"></span>
      <span class="showcase-caption"><strong></strong><span></span></span>
    </span>`;
    const image = el.querySelector('img');
    image.onerror = () => { image.hidden = true; };
    const cell = { el, image, face: el.querySelector('.showcase-face'),
      caption: el.querySelector('strong'), speaker: el.querySelector('.showcase-caption span') };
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
    cell.speaker.textContent = item.speaker;
    cell.image.parentElement.classList.toggle('credit-recruiting', Boolean(item.recruiting));
    cell.image.hidden = false;
    cell.image.src = item.preview;
  }

  function layout() {
    if (!width || !items?.length) return;
    const n = Math.min(items.length, config.slots);
    const count = settings.querySelector('input');
    count.disabled = items.length <= 5;
    count.max = Math.max(5, Math.min(options.slots[3], items.length));
    count.value = n;
    count.setAttribute('aria-valuetext', n+'枚');
    count.nextElementSibling.textContent = n+'枚';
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
      if (cell.index !== index) fill(cell, index);
      const lon = (cell.slot - position) * angle;
      const lat = Math.sin(2 * lon) * .075;
      const x = Math.cos(lat) * Math.sin(lon);
      const z = Math.cos(lat) * Math.cos(lon);
      const y = Math.sin(lat);
      // Incline the orbit so the front banner sits below the faces, then project depth.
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
    if (playing || glide || drag?.horizontal) frame = requestAnimationFrame(tick);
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
      const t = Math.min(1, (now - glide.start) / glide.duration);
      position = glide.to + (glide.from - glide.to) * (1 - t) ** 3;
      if (t === 1) glide = null;
    } else if (playing) position += dt * config.speed / 6000;
    draw();
    schedule();
  }
  function settle(to, velocity = 0) {
    setPlaying(false);
    const distance = Math.abs(to - position);
    if (reduce.matches || distance < .001) {
      position = to;
      glide = null;
      draw();
      return;
    }
    const duration = velocity ? clamp(3 * distance / Math.abs(velocity), 240, 1100)
      : 250 + Math.min(5, distance) * 95;
    glide = { from:position, to, start:performance.now(), duration };
    schedule();
  }
  const step = by => settle((glide?.to ?? Math.round(position)) + by);
  find('.showcase-prev').onclick = () => step(-1);
  find('.showcase-next').onclick = () => step(1);
  open.onclick = () => {
    if (!shown) return;
    settle(Math.round(position));
    directory.open(shown);
  };
  play.onclick = () => {
    if (playing) settle(Math.round(position));
    else { last = 0; setPlaying(true); }
  };
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') step(-1);
    else if (event.key === 'ArrowRight') step(1);
    else if (event.key === 'Enter') open.click();
    else if (event.key === ' ') play.click();
    else return;
    event.preventDefault();
  });
  root.addEventListener('focusin', event => {
    if (playing && event.target !== play && event.target.matches(':focus-visible')) settle(Math.round(position));
  });
  reduce.addEventListener('change', () => { if (reduce.matches) settle(Math.round(position)); });

  // Wait for horizontal intent before capture so vertical swipes can scroll the page.
  function cancelDrag() {
    if (!drag) return;
    drag = null;
    stage.classList.remove('dragging');
  }
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick = false;
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, from:position,
      prev:event.clientX, time:event.timeStamp, velocity:0 };
  };
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.horizontal) {
      if (Math.hypot(dx,dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { cancelDrag(); schedule(); return; }
      drag.horizontal = true;
      ignoreClick = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('dragging');
      glide = null;
      setPlaying(false);
    }
    const elapsed = Math.max(1, event.timeStamp - drag.time);
    const instantaneous = (drag.prev - event.clientX) / (pitch * elapsed);
    drag.velocity = .6 * instantaneous + .4 * drag.velocity;
    drag.time = event.timeStamp;
    drag.prev = event.clientX;
    position = drag.from - dx / pitch;
    schedule();
  };
  function release(event) {
    if (event.pointerId !== drag?.id) return;
    const gesture = drag;
    cancelDrag();
    if (!gesture.horizontal) { schedule(); return; }
    draw();
    const velocity = event.type === 'pointerup' && !reduce.matches
      ? clamp(gesture.velocity, -.018, .018) * clamp(1 - (event.timeStamp - gesture.time - 35) / 95, 0, 1) : 0;
    settle(Math.round(position + velocity * 210), velocity);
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
      if (button.getAttribute('aria-pressed') !== 'true') selectEra(era);
    };
    find('.showcase-environments').append(button);
  });
  adjust.onclick = () => {
    settings.hidden = !settings.hidden;
    adjust.setAttribute('aria-expanded', String(!settings.hidden));
  };
  const defaults = [];
  for (const [key, [label, value, min, max, step, unit]] of Object.entries(options)) {
    config[key] = value;
    const row = document.createElement('label');
    row.innerHTML = `${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${value}"><span aria-hidden="true"></span>`;
    const input = row.querySelector('input');
    const update = () => {
      config[key] = input.valueAsNumber;
      row.querySelector('span').textContent = input.value + unit;
      input.setAttribute('aria-valuetext', input.value + unit);
    };
    update();
    defaults.push(() => { input.max = max; input.value = input.defaultValue; update(); });
    input.oninput = () => { update(); layout(); };
    settings.append(row);
  }
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = '標準に戻す';
  reset.onclick = () => {
    defaults.forEach(restore => restore());
    layout();
  };
  settings.append(reset);

  function visibility() {
    last = 0;
    if (!inside || document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (drag?.horizontal) settle(Math.round(position));
      cancelDrag();
      return;
    }
    if (!items) selectEra(directory.environments[0]);
    else if (!stage.hidden) draw();
    schedule();
  }
  setPlaying(playing);
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width && width !== entry.contentRect.width) {
      width = entry.contentRect.width;
      layout();
    }
  }).observe(stage);
  new IntersectionObserver(([entry]) => {
    inside = entry.isIntersecting;
    visibility();
  }).observe(stage);
  document.addEventListener('visibilitychange', visibility);
})();
