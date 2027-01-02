// The loader's existing first-visit lifecycle also controls the title reveal.
(() => {
  const field = document.createElement('div');
  field.className = 'archive-field';
  field.setAttribute('aria-hidden', 'true');
  const pageFloor = document.createElement('div');
  pageFloor.className = 'archive-grid';
  field.append(pageFloor);
  document.body.prepend(field);

  const quiet = window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active), print');
  let timer, trace;
  function scheduleTrace() {
    clearTimeout(timer);
    trace?.remove();
    trace = null;
    if (quiet.matches || document.hidden || navigator.connection?.saveData) return;
    timer = setTimeout(drawTrace, 18000 + Math.random() * 14000);
  }
  function drawTrace() {
    const room = document.querySelector('.card-museum:not([hidden]) .museum-room');
    const bounds = room?.getBoundingClientRect();
    const floor = bounds && bounds.top < innerHeight && bounds.bottom > 0 ? room.querySelector('.archive-grid') : pageFloor;
    const style = getComputedStyle(floor);
    const cellX = parseFloat(style.getPropertyValue('--grid-x'));
    const cellY = parseFloat(style.getPropertyValue('--grid-y'));
    // Match the CSS tile that straddles the middle of both floors.
    const columns = 2 * Math.floor(floor.clientWidth / (2 * cellX));
    const left = (floor.clientWidth - columns * cellX) / 2;
    const rows = Math.floor(floor.clientHeight / cellY);
    if (!(columns >= 4 && rows >= 3)) { scheduleTrace(); return; }
    const lane = Math.max(1, Math.floor(columns * (.22 + .56 * Math.random())));
    const turn = lane <= columns / 2 ? 1 : -1;
    const bend = Math.ceil(rows * (.48 + Math.random() * .18));
    const end = Math.max(0, bend - 2 - Math.floor(Math.random() * 3));
    const ns = 'http://www.w3.org/2000/svg';
    trace = document.createElementNS(ns, 'svg');
    trace.classList.add('grid-trace');
    const duration = 4900 + Math.random() * 1500;
    trace.style.setProperty('--trace-duration', duration + 'ms');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', `M ${left + lane * cellX} ${rows * cellY + .5} V ${bend * cellY + .5} h ${turn * cellX} V ${end * cellY + .5}`);
    path.setAttribute('pathLength', '100');
    trace.append(path);
    floor.append(trace);
    timer = setTimeout(scheduleTrace, duration);
  }
  scheduleTrace();
  document.addEventListener('visibilitychange', scheduleTrace);
  quiet.addEventListener('change', scheduleTrace);

  // First load and cached visits share the same reveal. A slide change never restarts it.
  const loader = document.getElementById('archive-loader');
  const title = document.querySelector('.hero .archive-title');
  const html = document.documentElement;
  if (!title) return;
  const layers = [...title.querySelectorAll('image')];
  const ready = Promise.all(layers.map(layer => {
    const image = new Image();
    image.src = layer.getAttribute('href');
    return image.decode?.();
  })).catch(() => {
    title.classList.add('no-art');
    title.querySelector('.archive-title-fallback').hidden = false;
  });
  let run = 0;
  function sizeDock() {
    const style = getComputedStyle(hero);
    const scale = parseFloat(style.minWidth) / parseFloat(style.width);
    if (Number.isFinite(scale) && scale > 0) hero.style.setProperty('--dock-scale', scale);
  }
  async function reveal() {
    const token = ++run;
    title.classList.remove('circular');
    if (loader?.open) await new Promise(done => loader.addEventListener('close', done, {once:true}));
    await ready;
    if (document.hidden) await new Promise(done => document.addEventListener('visibilitychange',done,{once:true}));
    if (token !== run) return;
    html.classList.remove('title-entry');
    if (quiet.matches || location.hash || title.classList.contains('no-art')) return;
    title.classList.add('circular');
    sizeDock();
    window.addEventListener('resize', sizeDock);
  }
  // Hidden banners lose their CSS animations. Commit the docked state before
  // leaving home so reopening it never starts another reveal.
  const hero = title.closest('h1');
  const stop = () => {
    ++run;
    html.classList.remove('title-entry');
    title.classList.remove('circular');
    hero.style.removeProperty('--dock-scale');
    window.removeEventListener('resize', sizeDock);
    hero.removeEventListener('animationend', ended);
    hero.removeEventListener('animationcancel', ended);
    document.removeEventListener('gb-leave-home', stop);
    window.removeEventListener('pagehide', stop);
  };
  function ended(event) {
    if (event.animationName === 'archive-dock') stop();
  }
  if (location.hash || quiet.matches || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
    stop();
  } else {
    hero.addEventListener('animationend', ended);
    hero.addEventListener('animationcancel', ended);
    document.addEventListener('gb-leave-home', stop);
    window.addEventListener('pagehide', stop);
    reveal();
  }
})();
