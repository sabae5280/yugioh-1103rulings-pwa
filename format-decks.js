// Each image keeps its own timing. Positions use the original 390 × 144 layout.
// Order follows the published tiers for 1103 and 1209. 1402 is unranked.
(() => {
  const layout = [ // x, y, travel, seconds, phase
    [4.983, 33, 1.9, 5.7, 0],
    [50.63, 13, 2.5, 6.8, 0.34],
    [82.077, 33, 2, 5.1, 0.71],
    [127.723, 13, 2.3, 7.2, 0.21],
    [159.17, 33, 1.8, 6.1, 0.85],
    [204.817, 13, 2.4, 5.5, 0.49],
    [236.263, 33, 1.9, 6.6, 0.12],
    [281.91, 13, 2.2, 5.3, 0.62],
    [313.357, 33, 2.1, 6.3, 0.92],
  ];
  const picks = {
    1103: [
      ["1103-agents", "マスター・ヒュペリオン", "./images/format-decks/1103-01-agents.webp"],
      ["1103-laggia", "レスキューラビット", "./images/format-decks/1103-02-laggia.webp"],
      ["1103-hero", "E・HERO アナザー・ネオス", "./images/format-decks/1103-03-hero.webp"],
      ["1103-samurai", "真六武衆－シエン", "./images/format-decks/1103-04-samurai.webp"],
      ["1103-quick", "クイック・シンクロン", "./images/format-decks/1103-05-quick.webp"],
      ["1103-darkworld", "暗黒界の龍神 グラファ", "./images/format-decks/1103-06-darkworld.webp"],
      ["1103-karakuri", "カラクリ将軍 無零", "./images/format-decks/1103-07-karakuri.webp"],
      ["1103-tggadget", "レッド・ガジェット", "./images/format-decks/1103-08-tggadget.webp"],
      ["1103-debris", "デブリ・ドラゴン", "./images/format-decks/1103-09-debris.webp"],
    ],
    1209: [
      ["1209-evilswarm", "ヴェルズ・オピオン", "./images/format-decks/1209-01-evilswarm.webp"],
      ["1209-mermail", "水精鱗－アビスリンデ", "./images/format-decks/1209-02-mermail.webp"],
      ["1209-fire-fist", "暗炎星－ユウシ", "./images/format-decks/1209-03-fire-fist.webp"],
      ["1209-constellar", "セイクリッド・プレアデス", "./images/format-decks/1209-04-constellar.webp"],
      ["1209-spellbook", "魔導法士 ジュノン", "./images/format-decks/1209-05-spellbook.webp"],
      ["1209-alive-hero", "ヒーローアライブ", "./images/format-decks/1209-06-alive-hero.webp"],
      ["1209-wind-up", "発条空母ゼンマイティ", "./images/format-decks/1209-07-wind-up.webp"],
      ["1209-inzektor", "甲虫装機 ダンセル", "./images/format-decks/1209-08-inzektor.webp"],
      ["1209-gadget", "ギアギガント X", "./images/format-decks/1209-09-gadget.webp"],
    ],
    1402: [
      ["1402-dragon-ruler", "焔征竜－ブラスター", "./images/format-decks/1402-01-dragon-ruler.webp"],
      ["1402-artifact", "アーティファクト－モラルタ", "./images/format-decks/1402-02-artifact.webp"],
      ["1402-af-op", "先史遺産ネブラ・ディスク", "./images/format-decks/1402-03-chronomaly.webp"],
      ["1402-madolche", "マドルチェ・エンジェリー", "./images/format-decks/1402-04-madolche.webp"],
      ["1402-fire-king", "炎王獣 ヤクシャ", "./images/format-decks/1402-05-fire-king.webp"],
      ["1402-lightsworn-ruler", "ライトロード・アサシン ライデン", "./images/format-decks/1402-06-lightsworn.webp"],
      ["1402-bujin", "武神－ヤマト", "./images/format-decks/1402-07-bujin.webp"],
      ["1402-sylvan", "森羅の鎮神 オレイア", "./images/format-decks/1402-08-sylvan.webp"],
      ["1402-heraldic", "高等紋章術", "./images/format-decks/1402-09-heraldic.webp"],
    ],
  };

  // Resolve against the live roster each time. A newly assigned supervisor
  // enables the existing link without another change to the image collection.
  window.formatDeckStrip = (era, capture = false) => {
    if (!picks[era]) return '';
    const people = capture ? [] : window.ArchiveContributors.entries(String(era));
    return picks[era].map(([key, card, file], index) => {
      const [x,y,travel,period,phase] = layout[index];
      const style = `left:${x/3.9}%;top:${y/1.44}%;--dy:${travel/.98}%;--period:${period}s;--phase:${-phase*period}s`;
      const image = `<img src="${file}" width="216" height="294" alt="${card}" draggable="false">`;
      const person = people.find(p => p.key === key && p.name && !p.recruiting);
      const tile = `class="fm-portrait" style="${style}"`;
      if (!person) return `<span ${tile}>${image}</span>`;
      const label = escapeHtml('【' + person.title + '】' + person.speaker + 'の監修ページへ');
      return `<a ${tile} href="#credit=${key}" aria-label="${label}" title="${label}">${image}</a>`;
    }).join('');
  };

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      target.classList.toggle('is-visible', isIntersecting);
    }
  }) : null;
  window.observeFormatDecks = body => {
    observer?.disconnect();
    const strip = body.querySelector('.fm-deck-strip');
    if (strip) observer?.observe(strip);
  };
  document.addEventListener('click', event => {
    const tile = event.target.closest('.fm-deck-strip a');
    if (!tile || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.ArchivePages.credit(tile.hash.slice('#credit='.length));
  });
})();
