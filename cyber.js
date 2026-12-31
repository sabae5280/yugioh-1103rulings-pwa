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

  const loader = document.getElementById('archive-loader');
  const title = document.querySelector('.hero .archive-title');
  if (!loader?.open || !title || quiet.matches || location.hash || navigator.connection?.saveData) return;
  const movie = document.createElement('video');
  movie.muted = true;
  movie.playsInline = true;
  movie.setAttribute('aria-hidden', 'true');
  movie.preload = 'auto';
  title.classList.add('waiting');
  const done = () => {
    movie.remove();
    title.classList.remove('waiting');
  };
  function fallback() {
    done();
    if (!quiet.matches && !document.hidden) title.classList.add('circular');
  }
  if (movie.canPlayType('video/mp4; codecs="avc1.42E01E"')) {
    movie.src = './images/showcase/q-navy-cyan.mp4';
  }
  loader.addEventListener('close', () => {
    if (document.hidden || location.hash || quiet.matches) return done();
    if (!movie.src || movie.error) return fallback();
    title.append(movie);
    const timeout = setTimeout(fallback, 1200);
    movie.onplaying = () => clearTimeout(timeout);
    movie.onended = done;
    movie.onerror = () => { clearTimeout(timeout); fallback(); };
    movie.play().catch(() => { clearTimeout(timeout); fallback(); });
  }, { once: true });
})();
