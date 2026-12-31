// Keep the supplied loops intact. With reduced motion, display a single decoded frame.
window.ArchiveCharacter = (src, label) => {
  const portrait = document.createElement('span');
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
  image.onerror = () => portrait.replaceChildren();
  image.src = src;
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
      art:'./images/tier/angel.webp', label:'サイコロの天使',
      start:'この表は|純粋な強さのみではなく、', end:'の表であり、', closing:'左右差は|ないですよ～😅',
      credit:'ohkami', handle:'ohkami12'
    },
    '1209': {
      art:'./images/tier/batel.webp', label:'魔法使いの少年',
      start:'この表は|純粋な強さのみじゃなくて、', end:'の表だ！', closing:'左右差もないよ。',
      credit:'れあ', handle:'hanauta4'
    },
    '1402': {
      art:'./images/tier/aura.webp', label:'ホログラム剣士と炎の竜',
      start:'この表は|純粋な強さのみではなくて、', end:'だよ！', closing:'パパたち頑張れ～🔥'
    }
  };
  const who = cast[era];
  if (!who) return null;
  const intro = document.createElement('div');
  intro.className = 'tier-intro';
  intro.dataset.era = era;
  const phrase = window.ArchivePhrases;
  const signer = who.handle ? '<span>作成協力</span><a rel="noopener noreferrer" target="_blank" href="https://x.com/'+who.handle+'">'+who.credit+'氏 <svg aria-label="X" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M2 2h6.2l5.2 7.1L19.6 2H22l-7.5 8.6L22.5 22h-6.3l-5.7-8L3.6 22H1.2l8.2-9.5L2 2Zm3.4 1.7 11.7 16.6h2L7.4 3.7z"/></svg></a>'
    : '<span>'+phrase('※当時の大会集計に基づく|暫定版です。')+'</span>';
  intro.innerHTML =
    '<div class="tier-art">'+(era === '1402' ? '<span class="knight-silence" aria-label="剣士は無言">・・・・・・。</span>' : '')+'</div>'+
    '<div class="tier-lines"><div class="tier-bubble" aria-label="'+(era==='1402'?'炎の竜':who.label)+'のセリフ">'+
    '<div>'+phrase(who.start)+'</div>'+
    '<strong class="tier-formula"><span>デッキ＆カードパワー</span><span> × 使用者数 × 入賞数</span></strong>'+
    '<div>'+phrase(who.end)+'</div><div>'+phrase(who.closing)+'</div></div>'+
    '<div class="tier-byline">'+signer+'</div></div>';
  intro.querySelector('.tier-art').prepend(window.ArchiveCharacter(who.art,who.label));
  return intro;
};
