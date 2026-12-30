// One lightweight, reusable cylinder. Logical positions continue across full turns.
(() => {
  const root = document.getElementById('supervisorShowcase');
  const find = selector => root.querySelector(selector);
  const stage = find('.showcase-stage');
  const camera = find('.showcase-camera');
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
    slots: ['表示枚数', matchMedia('(min-width: 700px)').matches ? 10 : 7, 5, 11, 1, '枚'],
    radius: ['半径', 100, 100, 140, 5, '%'],
    gap: ['間隔', 16, 0, 30, 1, '%'],
    speed: ['回転速度', 1, .25, 2, .25, '倍'],
    tilt: ['カメラ角度', 0, -15, 15, 1, '°'],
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
    position = 0;
    shown = glide = null;
    last = 0;
    items = directory.entries(era).filter(item => item.key);
    for (const button of find('.showcase-environments').children) {
      button.setAttribute('aria-pressed', String(era === button.dataset.showcaseEnv));
    }
    for (const cell of cells) cell.index = null;
    layout();
    schedule();
  }

  function makeCell() {
    const el = document.createElement('div');
    el.className = 'showcase-card';
    el.setAttribute('aria-hidden', 'true'); // One keyboard stop for the whole cylinder.
    el.innerHTML = `<span class="showcase-face">
      <span class="showcase-number"><b></b><span></span></span>
      <span class="showcase-art"><img alt="" decoding="async" fetchpriority="low" draggable="false"></span>
      <span class="showcase-caption"><strong></strong><span></span></span>
    </span><span class="showcase-back"></span>`;
    const image = el.querySelector('img');
    image.onerror = () => { image.hidden = true; };
    const cell = { el, image, face: el.querySelector('.showcase-face'),
      caption: el.querySelector('strong'), speaker: el.querySelector('.showcase-caption span'),
      number: el.querySelector('.showcase-number span'), era: el.querySelector('b') };
    el.onclick = () => {
      // Follow the shorter route even when the same deck appears on both sides.
      const steps = cell.slot - position;
      const choice = steps - Math.sign(steps) * Math.ceil(Math.abs(steps) / items.length - .5) * items.length;
      if (!playing && !glide && Math.abs(steps) < .01) open.click();
      else settle(Math.round(position + choice));
    };
    return cell;
  }

  function fill(cell, index) {
    const item = items[index];
    cell.index = index;
    cell.el.dataset.key = item.key;
    cell.era.textContent = item.key.split('-')[0];
    cell.number.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
    cell.caption.textContent = item.title;
    cell.caption.classList.toggle('long', item.title.length > 8);
    cell.speaker.textContent = item.speaker;
    cell.image.parentElement.classList.toggle('credit-recruiting', Boolean(item.recruiting));
    cell.image.hidden = false;
    cell.image.src = item.preview;
  }

  function layout() {
    if (!width || !items?.length) return;
    const n = config.slots;
    angle = 360 / n;
    // Inradius of an n-sided polygon in card widths. Fit the projected outer
    // vertices inside the stage, even at the midpoint of a turn.
    const ratio = (1 + config.gap / 100) * config.radius / 200 / Math.tan(Math.PI / n);
    const p = config.perspective;
    const outer = Math.hypot(ratio, .5);
    const span = 2 * p * outer / Math.sqrt((p + ratio) ** 2 - outer ** 2);
    const w = Math.min(240, width * .94 / span);
    const h = Math.max(160, w * 1.24);
    pitch = w * (1 + config.gap / 100) * config.radius / 100;
    radius = w * ratio;
    stage.style.setProperty('--panel-width', w + 'px');
    stage.style.setProperty('--panel-height', h + 'px');
    stage.style.setProperty('--lift', Math.sin(Math.abs(config.tilt) * Math.PI / 180) * radius + 'px');
    camera.style.perspective = (p * w) + 'px';
    if (cells.length !== n) {
      cells = Array.from({length:n}, makeCell);
      ring.replaceChildren(...cells.map(cell => cell.el));
    }
    cells.forEach((cell, i) => {
      cell.el.style.transform = `rotateY(${angle * i}deg) translateZ(${radius}px)`;
    });
    draw();
  }

  function draw() {
    if (!cells.length) return;
    const n = cells.length;
    const nearest = Math.round(position);
    ring.style.transform = `translateZ(${-radius}px) rotateX(${config.tilt}deg) rotateY(${-position * angle}deg)`;
    cells.forEach((cell, i) => {
      // Only swap images at the back, where the reverse side is facing out.
      cell.slot = i + n * Math.round((position - i) / n);
      const index = wrap(cell.slot, items.length);
      if (cell.index !== index) fill(cell, index);
      const depth = (1 - Math.cos((cell.slot - position) * 2 * Math.PI / n)) / 2;
      cell.face.style.opacity = String(1 - depth * .56);
      cell.face.style.setProperty('--shade', String(depth * .7));
    });
    const selected = items[wrap(nearest, items.length)];
    if (shown !== selected) {
      shown = selected;
      open.dataset.key = shown.key;
      open.querySelector('strong').textContent = shown.title;
      open.setAttribute('aria-label', '【' + shown.title + '】' + shown.speaker + 'の詳細を見る');
    }
  }

  function schedule() {
    if (frame || !inside || document.hidden || !cells.length) return;
    if (playing || glide || drag?.horizontal) frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    if (!inside || document.hidden) return;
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
    defaults.push(() => { input.value = input.defaultValue; update(); });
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
