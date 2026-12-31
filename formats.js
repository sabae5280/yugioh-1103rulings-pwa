// The regulation lists are separate from the archive's searchable cards and filters.
(() => {
  const hub = document.getElementById('formatHub');
  const menu = document.getElementById('siteMenu');
  const levels = ['禁止','制限','準制限'];
  const limits = ['使用不可','１枚まで','２枚まで'];
  const rules = window.FORMAT_1103;
  const byLevel = levels.map(label => rules.filter(c => c.limit === label));
  const source = era => 'https://www.yugioh-card.com/japan/event/limitregulation/?list=20' + era;
  const kanpa = 'https://tonamel.com/competition/LnCqX';
  const pot = 'https://tonamel.com/competition/GeD9o';
  const synchro = 'https://mbr-movie.hatenablog.com/entry/2021/05/27/200000';
  const icon = path => '<svg viewBox="0 0 24 24" class="section-symbol" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow = icon('m9 5 7 7-7 7');
  const back = icon('m15 5-7 7 7 7');
  const expand = icon('M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  const link = (id, text, cls='') => `<a class="${cls}" href="#format-${id}" data-format-route="format-${id}">${text}</a>`;
  const external = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
  const sources = (id, extra='') => `<footer class="fm-sources">${external(source(id),'遊戯王OCG 公式リスト')}${extra}</footer>`;
  const formats = {
    '1103':['寒波亭',''],
    '1109':['甲虫','《甲虫装機 ダンセル》と《甲虫装機 ホーネット》の組み合わせで、相手のカードを破壊しながらモンスターを展開する【甲虫装機】が活躍した。'],
    '1209':['熱波亭 -LIMITED-','【ヴェルズ】の《ヴェルズ・オピオン》が高レベルモンスターの特殊召喚を封じる一方、【水精鱗】や【セイクリッド】も活躍した。'],
    '1303':['征竜魔導','４属性の【征竜】と、《魔導書の神判》で手札を増やす【魔導】が対戦の中心となった。'],
    '1309':['12征竜','小型の征竜４種が禁止となった後も、大型の征竜４種を各３枚採用する【征竜】が活躍した。'],
    '1402':['2014年２月','《アーティファクト－モラルタ》を使う構築や【マドルチェ】、【ギアギア】、【征竜】などが活躍した。']
  };
  const pick = (id, mini=false) => link(id,`<strong>${id}</strong>${mini ? '<span>［'+formats[id][0]+'］</span>' : arrow}`,'fm-pick e'+id);
  hub.innerHTML = `<header><h2>${icon('M3 4h18v16H3zM8 4v16M3 9h18M3 14h18')}対応環境</h2><span>環境解説・禁止制限リスト</span></header>
    <nav aria-label="裁定検索に対応する環境">${['1103','1209','1402'].map(id => pick(id)).join('')}</nav>
    <div class="fm-caption">環境解説・禁止制限リストのみ</div>
    <nav class="fm-mini" aria-label="環境解説と禁止制限リストのみ">${['1109','1303','1309'].map(id => pick(id,true)).join('')}</nav>`;
  function page(id, title, render) {
    window.SITE_MENU_PAGES['format-'+id] = {title, get html(){ return '<div class="fm-page">'+render()+'</div>'; }};
  }
  const banner = (era,title,logo=false) => `<div class="fm-banner"><strong>${era}</strong>環境<b>${title}</b>${logo ? '<img src="./images/links/Wy098.webp" alt="">' : ''}</div>`;
  const bar = (id, title, other='') => `<div class="fm-bar">${link(id,back+title)}${other}</div>`;
  const tabs = counts => `<div class="fm-tabs" role="group" aria-label="規制区分">${levels.map((l,i)=>`<button type="button" data-level="${i}" aria-pressed="${i===0}">${l}　${counts[i]}種</button>`).join('')}</div>`;
  const colors = '<div class="fm-colors"><span>モンスター</span><span>魔法</span><span>罠</span></div>';
  const art = c => {
    const [x,y,w] = c.art;
    const type = c.type==='魔法' ? 'spell' : c.type==='罠' ? 'trap' : 'monster';
    return `<span class="fm-art ${type}"><img alt="" decoding="async" src="${c.image}" style="width:${100/w}%;left:${-100*x/w}%;top:${-100*y/w}%"></span>`;
  };
  const levelCards = i => {
    const extra = byLevel[i].filter(c=>['シンクロ','融合'].includes(c.type)).length;
    return `<div class="fm-limit" data-l="${i}"><div class="fm-label"><b>${levels[i]}　${byLevel[i].length}種</b>${extra?'<small>（EX '+extra+'種）</small>':''}<span>${limits[i]}</span></div>
       <div class="fm-grid" role="img" aria-label="${levels[i]}カード${byLevel[i].length}種">${byLevel[i].map(art).join('')}</div></div>`;
  };
  const decks = [['代行天使','s-59.png'],['ラギア','evolzar-laggia.webp'],['HERO','elemental-hero-neos-alius.webp'],['六武衆','s-34.png'],['暗黒界','dark-world-grapha.png'],['カラクリ','karakuri-merchant-1103.jpg']];
  function overview(capture=false) {
    return `<section class="fm-paper">${banner('1103','寒波亭',true)}
      <div class="fm-columns">
        <div class="fm-box fm-chart"><div class="fm-row"><b>禁止制限リスト</b>${capture?'<span>全135種</span>':link('1103-detail','詳細表示 '+arrow,'fm-detail-btn')}</div>
          ${[0,1,2].map(levelCards).join('')}${colors}</div>
        <div class="fm-box fm-rules"><b>適用ルール</b>
          <dl><dt>禁止制限の適用日</dt><dd>2011年3月1日</dd>
          <dt>カードプール（国内）</dt><dd>2011年8月31日<br>までに発売・配布</dd>
          <dt>基本ルール</dt><dd>マスタールール２<br>先攻ドローあり</dd>
          <dt>裁定・テキスト</dt><dd>原則 2011年8月31日<br>時点のものを適用</dd></dl>
          <div class="fm-special">寒波亭の独自規制<strong>《血の代償》</strong>準制限（２枚まで）</div>
          <div class="fm-qr"><img src="./images/formats/archive-qr.svg" alt="本サイトのQRコード">遊戯王GB<br>裁定アーカイブ</div>
        </div>
      </div>
      <div class="fm-summary fm-box"><b>環境の概要</b>シンクロ召喚とエクシーズ召喚が共存する時期。<br>【代行天使】【ラギア】【HERO】などが活躍した。</div>
      <div class="fm-decks">${decks.map(([label,img])=>`<div><span>${label}</span><img alt="" src="./${img}"></div>`).join('')}</div>
    </section>`;
  }
  page('1103','1103環境のルール選択',()=>`${banner('1103','ルール選択')}
    <div class="fm-choice">${link('1103-kanpa','<img src="./images/links/Wy098.webp" alt=""><b>寒波亭ルール'+arrow+'</b>','fm-primary')}
    <div class="fm-break">派生ルール</div>
    <div class="fm-others">${link('1103-pot','<b>強謙<br>ハイランダー</b><small>構築ルール</small>')}${link('1103-b','<b>B級</b><small>追加禁止制限</small>')}${link('1103-s','<b>S環境</b><small>独自ルール</small>')}</div></div>`);
  page('1103-kanpa','1103環境　寒波亭',()=>bar('1103','ルール選択','<button type="button" data-shot>'+expand+'スクショ表示</button>')+overview()+sources('1103',external(kanpa,'寒波亭 大会概要')));
  function details(i) {
    return `<section class="fm-detail" data-l="${i}"><div class="fm-label"><b>${levels[i]}カード</b><span>${i?'同名カード'+limits[i]:limits[i]}</span></div>
      <div class="fm-pics">${byLevel[i].map(c=>`<div>${art(c)}<span>${c.name}</span></div>`).join('')}</div></section>`;
  }
  page('1103-detail','寒波亭　禁止制限リスト',()=>bar('1103-kanpa','環境解説に戻る','<b>全135種</b>')+banner('1103','寒波亭',true)+
    `<div class="fm-inside"><div class="fm-row"><b>禁止制限リスト</b>${colors}</div>${tabs(byLevel.map(g=>g.length))}<div class="fm-body" aria-live="polite">${details(0)}</div></div>`);
  const textList = (data,i) => `<section class="fm-detail" data-l="${i}"><div class="fm-label"><b>${levels[i]}カード</b><span>${limits[i]}</span></div><ul class="fm-list">${data[levels[i]].map(n=>'<li>'+n+'</li>').join('')}</ul></section>`;
  const ordinary = data => tabs(levels.map(l=>data[l].length))+'<div class="fm-body" aria-live="polite">'+textList(data,0)+'</div>';
  const desc = (title,txt)=>`<section class="fm-text"><h3>${title}</h3><p>${txt}</p></section>`;
  const eraInfo = id => {
    const [label,summary] = formats[id];
    const date = '20'+id.slice(0,2)+'年'+Number(id.slice(2))+'月1日';
    let pool = '';
    if (id==='1209') pool = desc('使用できるカードと例外','国内で2012年12月21日までに使用可能となったカードが対象。Ｖジャンプエディション８とジャンプフェスタ2013の配布カードを除く。');
    if (id==='1402') pool = desc('本サイトのカードプール','国内で2014年2月28日までに登場したカードが対象。');
    return banner(id,id==='1402'?'環境解説':label)+'<div class="fm-inside">'+desc('環境の概要',summary)+pool+
      '<div class="fm-row"><b>禁止制限リスト</b><span>'+date+' 適用</span></div>'+ordinary(window.FORMAT_LISTS[id])+'</div>'+sources(id);
  };
  for (const id of Object.keys(window.FORMAT_LISTS)) page(id,id+'環境の解説',()=>eraInfo(id));
  page('1103-pot','強謙ハイランダー',()=>bar('1103','ルール選択')+banner('1103','強謙ハイランダー')+
    '<div class="fm-inside">'+desc('デッキの構築','メインデッキに《強欲で謙虚な壺》を３枚入れる。その他のカードは、メイン・サイド・エクストラデッキを合わせて同名カード１枚まで。禁止カードは使用できない。')+
    link('1103-kanpa','寒波亭の基本ルールを見る '+arrow,'fm-jump')+'</div>'+sources('1103',external(pot,'群馬亭 強謙ハイランダーCS')));
  const bClass = window.FORMAT_B;
  const changes = (data,origin) => Object.entries(data).map(([label,names],i)=>
    `<section class="fm-detail" data-l="${i}"><div class="fm-label"><b>${label}　${names.length}種</b></div>
      <table><thead><tr><th>カード名</th><th>${origin}</th><th>${origin==='寒波亭'?'B級':'S環境'}</th></tr></thead>
      <tbody>${names.map(n=>{
        const from = origin!=='寒波亭' && n==='血の代償' ? '無制限' : rules.find(c=>c.name===n)?.limit || '無制限';
        return '<tr><td>'+n+'</td><td>'+from+'</td><td>'+(levels[i]||'無制限')+'</td></tr>';
      }).join('')}</tbody></table></section>`).join('');
  const referenceTabs = '<div class="fm-comparison">'+link('1103-kanpa','寒波亭の基本')+'<b>B級の追加規制</b></div>';
  page('1103-b','1103環境　B級',()=>bar('1103','ルール選択')+banner('1103','B級')+'<div class="fm-inside">'+referenceTabs+
    desc('B級2026','寒波亭と同じカードプールを使用。下表のとおり、《一時休戦》を含む41種を禁止、７種を制限に追加する。')+changes(bClass,'寒波亭')+'</div>');
  const sClass = {
    '禁止':['メカ・ザウルス','神光の宣告者','レベル・スティーラー','六武の門','六武衆の荒行','ハリケーン','血の代償','ダスト・シュート'],
    '制限':['ゴヨウ・ガーディアン','フィッシュボーグ－ガンナー','大嵐'],
    '準制限':['トラゴエディア','月の書'],
    '制限解除':['BF－月影のカルート','ゴッドバードアタック']
  };
  page('1103-s','1103環境　S環境',()=>bar('1103','ルール選択')+banner('1103','S環境')+'<div class="fm-inside">'+
    desc('シンクロ連合の独自ルール','マスタールール２で先攻ドローあり。エクシーズモンスターは全て禁止。テキストと裁定は2011年3月を基準とする。')+
    desc('使用できるカード','2011年3月末までのカードが対象。基本パックは「EXTREME VICTORY」まで。「EXTRA PACK Volume 4」の収録カードと《E・HERO エスクリダオ》も使用できる。')+
    desc('禁止制限の変更点','2011年3月1日適用の公式リストから、以下の15種を変更する。')+changes(sClass,'公式')+'</div>'+sources('1103',external(synchro,'S環境の解説')));
  function screenshot() {
    const frame=document.createElement('dialog');
    frame.className='fm-capture';
    frame.setAttribute('aria-label','寒波亭の共有用表示。タップで閉じる');
    frame.innerHTML='<div class="fm-frame">'+overview(true)+'</div><button type="button" aria-label="スクショ表示を閉じる">閉じる</button>';
    document.body.append(frame);
    frame.addEventListener('click',()=>frame.close());
    frame.addEventListener('close',()=>frame.remove(),{once:true});
    frame.showModal();
    const sheet=frame.querySelector('.fm-frame');
    const fit=()=> {
      const scale=Math.min(frame.clientWidth/600,frame.clientHeight/sheet.offsetHeight);
      sheet.style.transform='translate(-50%,-50%) scale('+scale+')';
      frame.classList.toggle('fm-fits', (frame.clientHeight-sheet.offsetHeight*scale)>86);
    };
    const resize = new ResizeObserver(fit);
    resize.observe(frame);
    resize.observe(sheet);
    frame.addEventListener('close',()=>resize.disconnect(),{once:true});
    fit();
  }
  window.addEventListener('hashchange',()=>document.querySelector('dialog.fm-capture[open]')?.close());
  document.addEventListener('click', event => {
    const node=event.target.closest('[data-format-route],[data-level],[data-shot]');
    if (!node || (!hub.contains(node) && !node.closest('.fm-page')) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if(node.dataset.formatRoute){
      event.preventDefault();
      if (node.closest('.fm-bar') && history.state?.archiveFrom===node.dataset.formatRoute) window.ArchivePages.back();
      else window.ArchivePages.open(node.dataset.formatRoute);
      return;
    }
    if(node.hasAttribute('data-shot')) { screenshot(); return; }
    const i=Number(node.dataset.level);
    const scope=node.closest('.fm-inside');
    for(const t of scope.querySelectorAll('[data-level]')) t.setAttribute('aria-pressed', String(t===node));
    const id=menu.dataset.page.slice('format-'.length);
    scope.querySelector('.fm-body').innerHTML=id==='1103-detail'?details(i):textList(window.FORMAT_LISTS[id],i);
  });
})();
