// Cast light from the first-visit loading panel into the actual home heading.
// The existing loader owns dismissal; the short animation never blocks input.
(() => {
  const field = document.createElement('div');
  field.className = 'archive-field';
  field.setAttribute('aria-hidden', 'true');
  document.body.prepend(field);

  const loader = document.getElementById('archive-loader');
  const title = document.querySelector('.hero .archive-title');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!loader?.open || !title || reduced.matches || navigator.connection?.saveData || location.hash) return;

  const track = loader.querySelector('.archive-load-track').getBoundingClientRect();
  const originX = track.left + track.width / 2;
  const originY = track.top + track.height / 2;

  function launch() {
    if (document.hidden || reduced.matches || location.hash) return;
    const rect = title.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.bottom < 0 || rect.top >= innerHeight) return;
    const style = getComputedStyle(title);
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(rect.width);
    mask.height = Math.ceil(rect.height);
    const ink = mask.getContext('2d', { willReadFrequently: true });
    if (!ink) return;
    ink.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
    if ('letterSpacing' in ink) ink.letterSpacing = style.letterSpacing;
    const label = title.textContent.trim();
    const metrics = ink.measureText(label);
    const baseline = (mask.height + metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
    ink.fillText(label, 0, baseline, mask.width);

    const image = ink.getImageData(0, 0, mask.width, mask.height).data;
    const dots = [];
    const palette = ['#8ff4db', '#a9d9ff', '#d3c5ff', '#e3fffa'];
    const stride = Math.max(2, Math.ceil(Math.sqrt(mask.width * mask.height / 1750)));
    for (let y = 0; y < mask.height; y += stride) {
      for (let x = 0; x < mask.width; x += stride) {
        if (image[(y * mask.width + x) * 4 + 3] < 85) continue;
        const angle = Math.random() * 2 * Math.PI;
        const radius = 18 + Math.random() * Math.min(innerWidth * .24, 130);
        dots.push({
          x: rect.left + x, y: rect.top + y,
          dx: Math.cos(angle) * radius, dy: Math.sin(angle) * radius,
          color: palette[dots.length % palette.length]
        });
      }
    }
    if (!dots.length) return;

    // Crop the transparent layer to the motion bounds; raster resolution is
    // intentionally one pixel per CSS pixel even on high-density screens.
    const left = Math.max(0, Math.floor(Math.min(rect.left, originX - 175) - 3));
    const top = Math.max(0, Math.floor(Math.min(rect.top, originY - 175) - 3));
    const canvas = document.createElement('canvas');
    canvas.width = Math.min(innerWidth, Math.ceil(Math.max(rect.right, originX + 175) + 3)) - left;
    canvas.height = Math.min(innerHeight, Math.ceil(Math.max(rect.bottom, originY + 175) + 3)) - top;
    if (!canvas.width || !canvas.height) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.className = 'archive-title-particles';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.left = left + 'px';
    canvas.style.top = top + 'px';
    document.body.append(canvas);
    const cleanupOn = new AbortController();
    const options = { passive: true, signal: cleanupOn.signal };
    let frame = 0;
    function finish() {
      cancelAnimationFrame(frame);
      title.style.removeProperty('opacity');
      canvas.remove();
      cleanupOn.abort();
    }
    for (const event of ['scroll', 'resize', 'pagehide', 'pointerdown', 'keydown']) {
      window.addEventListener(event, finish, options);
    }
    document.addEventListener('visibilitychange', finish, options);
    reduced.addEventListener('change', finish, options);
    const start = performance.now();
    function draw(now) {
      const t = Math.min(1, (now - start) / 920);
      if (t >= 1) { finish(); return; }
      const scatter = 1 - (1 - Math.min(1, t / .28)) ** 2;
      const flight = Math.max(0, Math.min(1, (t - .18) / .58));
      const settle = flight * flight * (3 - 2 * flight);
      const reveal = Math.max(0, (t - .69) / .31);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = (1 - reveal) * .95;
      const pixel = 1.5 + settle * .7;
      for (const dot of dots) {
        const x = (originX + dot.dx * scatter) * (1 - settle) + dot.x * settle;
        const y = (originY + dot.dy * scatter) * (1 - settle) + dot.y * settle;
        ctx.fillStyle = dot.color;
        ctx.fillRect(x - left, y - top, pixel, pixel);
      }
      title.style.opacity = String(.13 + .87 * reveal);
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  }
  loader.addEventListener('close', launch, { once: true });
})();
