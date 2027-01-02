(() => {
  const menu = document.querySelector('#siteMenu');
  const art = {
    welcome:'./images/guide635/g01.webp', bow:'./images/guide635/g05.webp',
    think:'./images/guide635/g06.webp', wink:'./images/guide635/g07.webp'
  };
  // The original lines are all available on the menu, including those for nested pages.
  // A bar is an optional break at a Japanese phrase boundary; a newline starts a sentence.
  const topics = {
    about:['ようこそ','welcome','ワタシのターン、|ドローデース。\n1103から|1402環境まで！\n裁定ツアーガイドは|お任せアレ！'],
    guide:['検索のコツ','wink','２枚のカードは、|空白で区切って|検索デス！'],
    philosophy:['サイトについて','think','実は元々、|プレイヤー向けではなく|イベントの主催と|ジャッジを|サポートしたい|という思いで|本サイトは|作られたデス。\n勿論、|プレイヤーさんも|たくさん使って|くださいネ。'],
    precautions:['ご利用上の注意','bow','大会ではジャッジの|指示を優先してネ。'],
    credits:['デッキと監修者','bow','様々なテーマに関して、|今後協力者を|追加予定デス！\n各デッキの知見がある|様々なプレイヤーに|協力して|いただきまシタ！'],
    links:['各種リンク集','welcome','こちらから、|各種イベントや|様々な関連サイトに|アクセスできマスよ～。'],
    simulator:['収縮ちゃん','think','《収縮》と《突進》、|どっちが先デスか？\n発動した順に|並べてみてネ！'],
    decision:['裁定決定の流れ','think','裁定を決めるまでの|流れをご案内しマス！\n気になる項目から|難解な裁定も|読めマスよ。'],
    dataSettings:['データ管理','think','裁定は自動で保存！\n保存した画像は|ここで消せマス！'],
    admin:['更新記録','bow','更新の記録は|こちらで|確認できマス！'],
    contact:['お問い合わせ','wink','載っていない裁定や|誤りを見つけた場合は、\nカード名や裁定IDを|DMで教えてネ！']
  };
  const keys = Object.keys(topics);
  // Keep the menu's full tour separate from the simulator's own help.
  const saintTips = [
    ['チェーン計算','発動した順に|並べてくださいね。'],
    ['個別計算','適用した順に|１枚ずつ選びます。'],
    ['計算例','計算例は|「使い方」から|試せますよ。']
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let position = 0;
  const host = document.createElement('aside');
  host.className = 'menu-guide';
  host.innerHTML = '<div class="guide-lines"><div class="menu-guide__bubble" aria-live="polite" aria-atomic="true"></div>'+
    '<div class="guide-pager"><button type="button" aria-label="前のセリフ">‹</button><span></span><button type="button" aria-label="次のセリフ">›</button></div></div>'+
    '<button type="button" class="guide-actor"></button>';
  const bubble = host.querySelector('.menu-guide__bubble');
  const actor = host.querySelector('.guide-actor');
  const pager = host.querySelector('.guide-pager');
  function say(n) {
    const saint = menu.dataset.page === 'simulator';
    const total = saint ? saintTips.length : keys.length;
    position = (n + total) % total;
    const [subject, pose, line] = saint
      ? [saintTips[position][0], 'saint', saintTips[position][1]]
      : topics[keys[position]];
    const name = saint ? '聖女' : 'デスガイド';
    const src = saint ? (reduced.matches ? './images/guide635/saint-ix-still.webp' : './images/guide635/saint-ix.webp?v=648') : art[pose];
    host.setAttribute('aria-label',name+'の案内');
    actor.setAttribute('aria-label',name+'をタップして次のセリフへ');
    bubble.innerHTML = line.split('\n').map(sentence=>'<div>'+window.ArchivePhrases(sentence)+'</div>').join('');
    if (actor.dataset.src !== src || !actor.childElementCount)
      actor.replaceChildren(window.ArchiveCharacter(src,name));
    actor.dataset.src = src;
    const caption = pager.querySelector('span');
    const count = document.createElement('small');
    count.textContent = (position+1)+' / '+total;
    caption.replaceChildren(subject,count);
  }
  pager.firstElementChild.onclick = () => say(position-1);
  actor.onclick = pager.lastElementChild.onclick = () => say(position+1);
  function sync() {
    const page = menu.dataset.page;
    if (menu.hidden || menu.dataset.profile || !page || page==='tools' || page==='favorites' || page.startsWith('format-')) {
      host.remove();
      actor.replaceChildren();
      return;
    }
    if (page==='menu') menu.querySelector('#menuHome').before(host);
    else menu.querySelector('.site-menu__page').after(host);
    say(page==='simulator' ? 0 : Math.max(0, keys.indexOf(page)));
  }
  document.addEventListener('ss-mode',e=>{
    if(!menu.hidden&&menu.dataset.page==='simulator')say(e.detail==='detail'?1:0);
  });
  new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['hidden','data-page','data-profile']});
  reduced.addEventListener('change',sync);
  sync();
})();
