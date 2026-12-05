// The loader's existing first-visit lifecycle also controls the title reveal.
(() => {
  const field = document.createElement('div');
  field.className = 'archive-field';
  field.setAttribute('aria-hidden', 'true');
  document.body.prepend(field);

  const loader = document.getElementById('archive-loader');
  const title = document.querySelector('.hero .archive-title');
  if (!loader?.open || !title) return;

  loader.addEventListener('close', () => {
    if (document.hidden || location.hash || navigator.connection?.saveData ||
        window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches) return;

    const cleanup = () => {
      title.classList.remove('archive-title-reveal');
      title.removeEventListener('animationend', cleanup);
      title.removeEventListener('animationcancel', cleanup);
    };
    title.addEventListener('animationend', cleanup);
    title.addEventListener('animationcancel', cleanup);
    title.classList.add('archive-title-reveal');
  }, { once: true });
})();
