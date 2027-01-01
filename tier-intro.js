// Keep the supplied loops intact. With reduced motion, display a single decoded frame.
if (window.customElements && !customElements.get('gb-portrait')) {
  customElements.define('gb-portrait', class extends HTMLElement {
    connectedCallback() { this.observer = this.observePortrait?.(); }
    disconnectedCallback() { this.observer?.disconnect(); }
  });
}
window.ArchiveCharacter = (src, label) => {
  const portrait = document.createElement('gb-portrait');
  portrait.className = 'character-portrait';
  const image = new Image();
  image.alt = label;
  image.decoding = 'async';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function display() {
    if (!image.naturalWidth || !reduced.matches) {
      portrait.replaceChildren(image);
      return;
    }
    const still = document.createElement('canvas');
    still.setAttribute('role','img');
    still.setAttribute('aria-label',label);
    still.width = image.naturalWidth;
    still.height = image.naturalHeight;
    still.getContext('2d').drawImage(image, 0, 0);
    portrait.replaceChildren(still);
  }
  image.onload = display;
  image.onerror = () => { if (image.hasAttribute('src')) portrait.replaceChildren(); };
  // Skip decoding when a long list or the menu is scrolled past the portrait.
  if ('IntersectionObserver' in window && 'customElements' in window) {
    portrait.observePortrait = () => {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && portrait.isConnected) {
          if (!image.hasAttribute('src')) image.src = src;
        } else if (image.hasAttribute('src')) image.removeAttribute('src');
      }, {rootMargin:'100px'});
      observer.observe(portrait);
      return observer;
    };
  } else image.src = src;
  portrait.append(image);
  return portrait;
};

// Break only at the editorial boundaries, even when WebKit lacks text-wrap:balance.
window.ArchivePhrases = words => words.split('|').map(word => {
  const span = document.createElement('span');
  span.className = 'speech-unit';
  span.textContent = word;
  return span.outerHTML;
}).join('<wbr>');

window.buildTierIntro = era => {
  const cast = {
    '1103': {
      art:'./images/tier/angel.webp?v=648', label:'サイコロの天使',
      start:'この表は|純粋な強さ|のみではなく、', end:'の表であり、', closing:'左右差は|ないですよ～😅',
      group:'旧石器遊戯王ちゃんねる', credit:'ohkami', handle:'ohkami12'
    },
    '1209': {
      art:'./images/tier/batel.webp?v=648', label:'魔法使いの少年',
      start:'この表は|純粋な強さだけで|決めてるわけじゃないぞ！', end:'の表だ！', closing:'左右差もないよ。',
      group:'グリモCS運営', credit:'れあ', handle:'hanauta4'
    },
    '1402': {
      art:'./images/tier/aura.webp?v=648', label:'ホログラム剣士と炎の竜',
      start:'この表は|純粋な強さだけで|決まるんじゃないんだよ。', end:'だよ！', closing:'パパたちがTier Sだ～🔥'
    }
  };
  const who = cast[era];
  if (!who) return null;
  const intro = document.createElement('div');
  intro.className = 'tier-intro';
  intro.dataset.era = era;
  const phrase = window.ArchivePhrases;
  const signer = who.handle ? '<span>作成協力</span><span>'+who.group+'</span><a rel="noopener noreferrer" target="_blank" href="https://x.com/'+who.handle+'">'+who.credit+' 氏 <svg aria-label="X" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M2 2h6.2l5.2 7.1L19.6 2H22l-7.5 8.6L22.5 22h-6.3l-5.7-8L3.6 22H1.2l8.2-9.5L2 2Zm3.4 1.7 11.7 16.6h2L7.4 3.7z"/></svg></a>'
    : '<span>'+phrase('※当時の大会集計に基づく|暫定版です。')+'</span>';
  intro.innerHTML =
    '<div class="tier-art">'+(era === '1402' ? '<span class="knight-silence" aria-label="剣士は無言">・・・・・・。</span>' : '')+'</div>'+
    '<div class="tier-lines"><div class="tier-bubble" aria-label="'+(era==='1402'?'炎の竜':who.label)+'のセリフ">'+
    '<div>'+phrase(who.start)+'</div>'+
    '<div class="tier-formula"><b>カードパワー × 使用者数</b> <span><b>× 入賞数</b> '+phrase(who.end)+'</span>'+
    '<span class="tier-closing">'+phrase(who.closing)+'</span></div></div></div>'+
    '<div class="tier-byline">'+signer+'</div>';
  intro.querySelector('.tier-art').prepend(window.ArchiveCharacter(who.art,who.label));
  return intro;
};
