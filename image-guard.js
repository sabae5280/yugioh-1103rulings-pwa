// Deter the standard save gestures without disabling taps, zoom, scrolling or text selection.
(() => {
  const media = 'img, picture, [role="img"], .museum-piece, .art, .image-zoom-button, .damage-step-reference__link';
  const style = document.createElement('style');
  style.textContent = `${media}, a:has(img), button:has(img), a[href$=".webp"], a[href$=".png"], a[href$=".jpg"] {
    -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; -webkit-user-drag:none;
  }`;
  document.head.append(style);
  function guard(event) {
    const el = event.target;
    if (!(el instanceof Element)) return;
    const link = el.closest('a,button');
    if (el.closest(media) || link?.querySelector('img,picture') ||
        /\.(?:webp|png|jpe?g|gif|svg|avif)(?:[?#]|$)/i.test(link?.getAttribute('href') || '') ||
        getComputedStyle(el).backgroundImage.includes('url(')) {
      event.preventDefault();
    }
  }
  for (const type of ['contextmenu','dragstart']) document.addEventListener(type, guard, true);
})();
