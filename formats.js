// The regulation lists are separate from the archive's searchable cards and filters.
(() => {
  const hub = document.getElementById('formatHub');
  const menu = document.getElementById('siteMenu');
  const levels = ['禁止','制限','準制限'];
  const limits = ['使用不可','１枚まで','２枚まで'];
  const rules = window.FORMAT_1103;
  const byLevel = levels.map(label => rules.filter(c => c.limit === label));
  const icon = path => '<svg viewBox="0 0 24 24" class="section-symbol" aria-hidden="true"><path d="'+path+'"/></svg>';
  const arrow = icon('m9 5 7 7-7 7');
  const expand = icon('M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  const link = (id, text, cls='') => `<a class="${cls}" href="#format-${id}" data-format-route="format-${id}">${text}</a>`;
  // QR destinations are historical articles. Tournament-specific rules are separate.
  const histories = {
    '1103':['seven-11','./images/formats/history-1103.svg'],
    '1109':['seven-19','./images/formats/history-1109.svg'],
    '1209':['eight-5','./images/formats/history-1209.svg'],
    '1303':['eight-17','./images/formats/history-1303.svg'],
    '1309':['eight-20','./images/formats/history-1309.svg'],
    '1402':['eight-26','./images/formats/history-1402.svg']
  };
  const formats = {
    '1103':['寒波亭','シンクロ召喚とエクシーズ召喚が共存する時期。【代行天使】【ラギア】【HERO】などが活躍した。'],
    '1109':['甲虫装機','《甲虫装機 ダンセル》と《甲虫装機 ホーネット》の組み合わせで、相手のカードを破壊しながらモンスターを展開する【甲虫装機】が活躍した。'],
    '1209':['熱波亭-Limited-','【ヴェルズ】の《ヴェルズ・オピオン》による高いクロック能力が環境の中心。【水精鱗】や【セイクリッド】等の活躍も見られる。'],
    '1303':['征竜魔導','４属性の【征竜】と、《魔導書の神判》で手札を増やす【魔導】が対戦の中心となった。'],
    '1309':['12征竜','小型の征竜４種が禁止となった後も、大型の征竜４種を各３枚採用する【征竜】が活躍した。'],
    '1402':['環境解説','【征竜】をトップに、様々なテーマに複合された【AF】や【OP】が活躍した。前環境に比べデフレに舵が切られ、メタゲームがはっきりしている特徴がある。']
  };
  function summary(id, capture=false, overview) {
    const [article,qr] = histories[id];
    const text = (id==='1402' || overview) ? '参考資料『遊戯王史　初期から遡る遊戯王の歴史』様' : '『遊戯王史　初期から遡る遊戯王の歴史』様より';
    const content = `<img src="${qr}" alt="${id}の制限改訂を解説した記事のQRコード"><small>${text}</small>`;
    const credit = capture
      ? `<div class="fm-history">${content}</div>`
      : `<a class="fm-history" href="https://yugioh-history.com/environment/generation-${article}" target="_blank" rel="noopener noreferrer">${content}</a>`;
    if (id==='1402') {
      return `<section class="fm-summary fm-box fm-overview-1402">
        <b>環境の概要</b>${credit}
        <p>${formats[id][1]}</p>
        <p>マスタールール2の末期、ルールの移行と新禁止制限発表の狭間であり、【8征竜ミラー】の人気とは裏腹に、実際に遊ばれた期間はとても短い。その環境の続きを、是非遊んでみませんか。</p>
      </section>`;
    }
    return `<section class="fm-summary fm-box"><div><b>環境の概要</b>${overview || formats[id][1]}</div>${credit}</section>`;
  }
  const strip = (id, capture=false) => `<div class="fm-deck-strip" data-era="${id}">${window.formatDeckStrip?.(id,capture)||''}</div>`;
  const pick = (id, mini=false) => link(id,`<strong>${id}</strong>${mini ? '<span>［'+formats[id][0]+'］</span>' : arrow}`,'fm-pick e'+id);
  hub.innerHTML = `<header><h2>${icon('M3 4h18v16H3zM8 4v16M3 9h18M3 14h18')}対応環境</h2>
    <button type="button" aria-controls="otherFormats" aria-expanded="false" aria-label="環境解説のみの一覧を開閉"><span>環境解説・禁止制限リスト</span>${icon('M5 12h14M12 5v14')}</button></header>
    <nav aria-label="裁定検索に対応する環境">${['1103','1209','1402'].map(id => pick(id)).join('')}</nav>
    <div id="otherFormats" hidden><div class="fm-caption">環境解説・禁止制限リストのみ</div>
    <nav class="fm-mini" aria-label="環境解説と禁止制限リストのみ">${['1109','1303','1309'].map(id => pick(id,true)).join('')}</nav></div>`;
  const toggle = hub.querySelector('[aria-controls="otherFormats"]');
  toggle.addEventListener('click', () => {
    const extra = document.getElementById('otherFormats');
    extra.hidden = !extra.hidden;
    toggle.setAttribute('aria-expanded', String(!extra.hidden));
  });
  function page(id, title, render) {
    window.SITE_MENU_PAGES['format-'+id] = {title, get html(){ return '<div class="fm-page">'+render()+'</div>'; }};
  }
  const banner = (era,title,logo=false) => `<div class="fm-banner e${era}"><strong>${era}</strong>環境<b>${title}</b>${logo ? '<img src="./images/links/Wy098.webp" alt="">' : ''}</div>`;
  const tabs = (counts,labels=levels) => `<div class="fm-tabs" role="group" aria-label="規制区分">${counts.map((count,i)=>`<button type="button" data-level="${i}" aria-pressed="${i===0}">${labels[i]}　${count}種</button>`).join('')}</div>`;
  const colors = '<div class="fm-colors"><span>モンスター</span><span>魔法</span><span>罠</span></div>';
  const art = (c, lazy=false) => {
    const [x,y,w] = c.art;
    const type = c.type==='魔法' ? 'spell' : c.type==='罠' ? 'trap' : 'monster';
    return `<span class="fm-art ${type}" title="${c.name}"><img alt=""${lazy?' loading="lazy"':''} decoding="async" src="${c.image}" style="width:${100/w}%;left:${-100*x/w}%;top:${-100*y/w}%"></span>`;
  };
  // Share one thumbnail sheet across rules. Look up the exact crop, never a list offset.
  const grid = window.FORMAT_GRID;
  const positions = new Map(grid?.cells.map((cell,i)=>[JSON.stringify(cell),i]));
  function chartArt(c) {
    const i = positions.get(JSON.stringify([c.image,...c.art]));
    if (i === undefined) return art(c);
    const n = grid.columns;
    return art({...c,image:grid.src,art:[(i%n)/n,Math.floor(i/n)/n,1/n]});
  }
  const levelCards = (cards,i,label=levels[i],limit=limits[i]) => {
    const extra = cards.filter(c=>['シンクロ','融合','エクシーズ'].includes(c.type)).length;
    return `<div class="fm-limit" data-l="${i}"><div class="fm-label"><b>${label}　${cards.length}種</b>${extra?'<small>（EX '+extra+'種）</small>':''}<span>${limit}</span></div>
       <div class="fm-grid" role="img" aria-label="${label}カード${cards.length}種　${cards.map(c=>c.name).join('、')}">${cards.map(chartArt).join('')}</div></div>`;
  };
  const baseChart = () => byLevel.map((cards,i)=>levelCards(cards,i)).join('');
  const paragraphs = (title,...lines)=>`<h3>${title}</h3>${lines.map(line=>`<p>${line}</p>`).join('')}`;
  const desc = (...args)=>`<section class="fm-text">${paragraphs(...args)}</section>`;
  // Use the original pack photos. Their white margins differ by source.
  const packs = {
    '1103': ['PHOTON SHOCKWAVE', './images/formats/photon-shockwave.jpeg'],
    '1209': ['COSMO BLAZER', './images/formats/cosmo-blazer.webp'],
    '1402': ['PRIMAL ORIGIN', './images/formats/primal-origin.webp']
  };
  const pack = era => {
    const [name,src] = packs[era];
    return `<span class="fm-pack" data-pack="${era}"><img src="${src}" draggable="false" alt="${name}のパック"></span>`;
  };
  // The red markers in these originals indicate the last eligible release or the five VE8 exceptions.
  const rangeImages = {
    kanpa:['./images/formats/1103-pool.webp',924,'《No.30 破滅のアシッド・ゴーレム》まで使用可能'],
    limited:['./images/formats/1209-limited.webp',968,'《No.106 巨岩掌ジャイアント・ハンド》まで使用可能'],
    neppa:['./images/formats/1209-neppa.webp',957,'《No.47 ナイトメア・シャーク》まで使用可能'],
    grimo:['./images/formats/1209-grimo.webp',964,'《閃珖竜 スターダスト》まで使用可能'],
    ve8:['./images/formats/1209-ve8.webp',982,'Ｖジャンプエディション８の赤枠の５種は使用不可'],
    hope:['./images/formats/1402-pool.webp?v=647',996,'《No.39 希望皇ビヨンド・ザ・ホープ》まで使用可能']
  };
  function rangeFigure(...keys) {
    return '<figure class="fm-range">'+keys.map(key=>{
      const [src,width,alt]=rangeImages[key];
      return `<button type="button" data-range aria-haspopup="dialog" aria-label="${alt}の画像を拡大">
        <img src="${src}" width="${width}" height="1536" alt="${alt}" draggable="false">
        <span aria-hidden="true">${expand}拡大</span></button>`;
    }).join('')+'</figure>';
  }
  function overview(capture=false) {
    return `<section class="fm-paper">${banner('1103','寒波亭',true)}
      ${strip('1103',capture)}
      <div class="fm-columns">
        <div class="fm-box fm-chart"><div class="fm-row"><b>禁止制限リスト</b>${capture?'<span>全135種</span>':link('1103-detail','詳細表示 '+arrow,'fm-detail-btn')}</div>
          ${baseChart()}${colors}</div>
        <div class="fm-box fm-rules"><b>適用ルール</b>
          <dl><dt>禁止制限の適用日</dt><dd>2011年3月1日</dd>
          <dt>カードプール（国内）</dt><dd class="fm-domestic"><span>2011年<br>8月31日<br>までに<br>発売・配布</span>${pack("1103")}</dd>
          <dt>基本ルール</dt><dd>マスタールール２<br>先攻ドローあり</dd>
          <dt>裁定・テキスト</dt><dd>原則 2011年8月31日<br>時点のものを適用</dd></dl>
          <div class="fm-special">寒波亭の独自規制<strong>《血の代償》</strong>準制限（２枚まで）</div>
          <div class="fm-qr"><img src="./images/formats/archive-qr.svg" alt="本サイトのQRコード">遊戯王GB<br>RULINGS ARCHIVE</div>
        </div>
      </div>
      <div class="fm-kanpa-tail">
        ${summary('1103',capture)}
        <section class="fm-box fm-kanpa-range"><b>カードプール</b>${rangeFigure('kanpa')}</section>
      </div>
    </section>`;
  }
  const tap = '<svg class="fm-tap" viewBox="0 0 34 37" aria-hidden="true"><g stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><circle cx="13" cy="9" r="7" stroke-dasharray="28 16" transform="rotate(126 13 9)" fill="none"/><path d="M11 19V9a2 2 0 0 1 4 0v8-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v1a2 2 0 0 1 4 1v5c0 4-3 6-3 8H13c-1-3-6-7-8-11a2.2 2.2 0 0 1 3-3l3 3z" fill="#14232aaa"/></g></svg>';
  const scene = (image, artBox=[0,0,1], kind="") =>
    '<i class="fm-scene '+kind+'" aria-hidden="true">'+art({image, name:'', art:artBox})+'</i>';
  const shot = '<div class="fm-bar"><button type="button" data-jump>禁止制限リストへ '+icon('M12 4v16m-7-7 7 7 7-7')+'</button><button type="button" data-shot>'+expand+'スクショ表示</button></div>';
  const outside = (url, body) => '<a class="fm-out" href="'+url+'" target="_blank" rel="noopener noreferrer">'+body+' ↗</a>';
  page('1103','1103環境のルール選択',()=>banner('1103','ルール選択')+
    '<div class="fm-choice fm-illustrated">'+
    link('1103-kanpa',scene('./images/formats/1103/banned-33.jpg',[.175,.359,.653],'fm-wave')+
      '<small>本サイトの裁定検索に対応</small><b>寒波亭ルール</b>'+tap,'fm-primary')+
    '<div class="fm-break">派生ルール</div><div class="fm-others">'+
    link('1103-pot',scene('./thumb376-304.webp',[.177,.338,.65],'fm-pot')+'<b>強謙ハイランダー</b><small>構築ルール</small>'+tap)+
    link('1103-b',scene('./thumb376-782.webp',[.1745,.3575,.656],'fm-district')+'<b>B級</b><small>追加禁止制限</small>'+tap)+
    link('1103-s',scene('./thumb376-416.webp',[.163,.342,.68],'fm-stardust')+'<b>S環境</b><small>独自ルール</small>'+tap)+
    '<div class="fm-pending"><b>かもめ亭</b><small>準備中</small></div></div></div>');
  page('1103-kanpa','1103環境　寒波亭',()=>shot+overview());

  // Keep generated lists outside the searchable archive. Only the art is shared.
  const artByName = new Map([...rules,...window.FORMAT_1103_EXTRA,...window.FORMAT_LIST_ART].map(c=>[c.name,c]));
  const namedArt = name => artByName.get(name);
  const bGroups = Object.values(window.FORMAT_B).map(names => names.map(namedArt));
  const sChanges = {
    '禁止':['メカ・ザウルス','神光の宣告者','レベル・スティーラー','六武の門','六武衆の荒行','ハリケーン','血の代償','ダスト・シュート'],
    '制限':['ゴヨウ・ガーディアン','フィッシュボーグ－ガンナー','大嵐'],
    '準制限':['トラゴエディア','月の書'],
    '制限解除':['BF－月影のカルート','ゴッドバードアタック']
  };
  // 《血の代償》 is a Kanpatei addition, not part of the March 2011 list.
  const sLimits = new Map(rules.filter(c=>c.name!=='血の代償').map(c=>[c.name,c.limit]));
  for (const [level,names] of Object.entries(sChanges)) for (const name of names) {
    if (level==='制限解除') sLimits.delete(name);
    else sLimits.set(name,level);
  }
  const typeOrder = ['モンスター','魔法','罠','融合','シンクロ','エクシーズ'];
  const sGroups = levels.map(level=>Array.from(sLimits.keys()).filter(n=>sLimits.get(n)===level)
    .map(namedArt).sort((a,b)=>typeOrder.indexOf(a.type)-typeOrder.indexOf(b.type)));
  const charts = {
    base: {groups:byLevel,labels:levels,limits},
    b: {groups:bGroups,labels:Object.keys(window.FORMAT_B),limits},
    s: {groups:sGroups,labels:levels,limits},
    pot: {groups:byLevel,labels:levels,limits:['使用不可','１枚まで','１枚まで']}
  };
  for (const era of ['1209','1402']) {
    const groups = levels.map(label => window.FORMAT_LISTS[era][label].map(namedArt));
    charts[era] = {groups, labels:levels, limits};
  }
  function details(key,i) {
    const chart=charts[key];
    return `<section class="fm-detail" data-l="${i}"><div class="fm-label"><b>${chart.labels[i]}カード</b><span>${i?'同名カード'+chart.limits[i]:limits[0]}</span></div>
      <div class="fm-pics">${chart.groups[i].map(c=>`<div>${art(c,true)}<span>${c.name}</span></div>`).join('')}</div></section>`;
  }
  const textList = (data,i) => `<section class="fm-detail" data-l="${i}"><div class="fm-label"><b>${levels[i]}カード</b><span>${limits[i]}</span></div><ul class="fm-list">${data[levels[i]].map(n=>'<li>'+n+'</li>').join('')}</ul></section>`;
  const listContent = (key,i) => charts[key] ? details(key,i) : textList(window.FORMAT_LISTS[key],i);
  function sheet(key, open=false) {
    const chart = charts[key];
    const counts = chart ? chart.groups.map(g=>g.length) : levels.map(l=>window.FORMAT_LISTS[key][l].length);
    return `<div class="fm-sheet" data-list="${key}">${tabs(counts,chart?.labels)}<div class="fm-body" aria-live="polite">${open?listContent(key,0):''}</div></div>`;
  }
  const magnify = (key,label) => `<details class="fm-enlarge"><summary>${label}${arrow}</summary>${sheet(key)}</details>`;
  // The extra images load when the user requests the enlarged list.
  menu.addEventListener('toggle', e=>{
    if (!e.target.matches?.('.fm-enlarge[open]')) return;
    const scope=e.target.querySelector('.fm-sheet');
    if (!scope) return;
    const body=scope.querySelector('.fm-body');
    if (!body.childElementCount) body.innerHTML=listContent(scope.dataset.list,0);
  },true);
  page('1103-detail','寒波亭　禁止制限リスト',()=>banner('1103','寒波亭',true)+
    `<div class="fm-inside"><div class="fm-row"><b>禁止制限リスト　全${rules.length}種</b>${colors}</div>${sheet('base',true)}</div>`);
  page('1103-pot','強謙ハイランダー',()=>shot+banner('1103','強謙ハイランダー')+
    '<div class="fm-inside">'+
    '<section class="fm-text fm-build">'+art({name:'強欲で謙虚な壺',type:'魔法',image:'./thumb376-304.webp',art:[.177,.338,.65]})+
    '<h3>注意点：デッキの構築</h3><p>メインデッキに《強欲で謙虚な壺》を３枚入れる。その他の使用できるカードは、メイン・サイド・エクストラデッキを合わせて同名カード１枚まで。『シンクロ連合』様発祥のルール。</p></section>'+
    '<div class="fm-box fm-chart fm-large"><div class="fm-row"><b>基本の禁止制限リスト</b></div>'+
    byLevel.map((cards,i)=>levelCards(cards,i,levels[i],charts.pot.limits[i])).join('')+colors+
    '</div>'+magnify('pot','カード名とイラストを見る')+'</div>');

  page('1103-b','1103環境　B級',()=>shot+banner('1103','B級')+'<div class="fm-inside">'+
    desc('1103＋独自規制のフォーマット',
      '『寒波亭ルール』に、独自の規制を入れることで、日の目をみるデッキやスポットが当たるカードを増やそう、というのがコンセプトの<span class="speech-unit">フォーマット。</span>',
      '『じろ部』という身内発祥のローカルなルールであったが、近年ひそかにトッププレイヤーの間でも流行を見せている。')+
    '<section class="fm-text fm-b-policy">'+
      paragraphs('追加の独自規制について','寒波亭と同じカードプールを使用し、禁止制限も同様。加えて、')+
      '<ol role="list">'+
        '<li><p>①Ａ級(一般環境)の<span class="speech-unit">主要デッキの規制</span></p></li>'+
        '<li><p>②「極度に対戦相手とのやり取りを否定する」<span class="speech-unit">カードの規制</span></p></li>'+
      '</ol><p>を適用している。</p>'+
      '<p>基本的には追加規制の変更はないが、稀にイベント結果に応じて変更する<span class="speech-unit">ことがある。</span></p>'+
      '<p>アナウンス及び最新情報はこちら</p>'+
      outside('https://x.com/class_b_1103','<img width="34" height="34" src="./images/formats/b-class.webp" alt=""><span>しーな氏のX<wbr>（@class_b_1103）</span>')+
    '</section>'+
    '<div class="fm-side-by-side"><section class="fm-box fm-chart"><b>寒波亭　基本135種</b>'+baseChart()+'</section>'+
    '<section class="fm-box fm-chart"><b>B級　追加48種</b>'+
    bGroups.map((cards,i)=>levelCards(cards,i,charts.b.labels[i])).join('')+'</section></div>'+
    colors+magnify('base','寒波亭の基本135種を詳しく見る')+magnify('b','B級の追加48種を詳しく見る')+'</div>');

  page('1103-s','1103環境　S環境',()=>shot+banner('1103','S環境')+'<div class="fm-inside">'+
    desc('シンクロ連合','『シンクロ連合』様発祥の独自フォーマット。エクシーズモンスターに馴染みがない方でも1103同様で、本サイト対応のマスタールール２を用いて遊ぶことのできる環境。',
      '既に1103環境では禁止カードである、『ゴヨウ・ガーディアン』なども使用でき、1103環境とは別のベクトルで楽しめるフォーマットとなっている。',
      '詳細や対戦動画はこちらから。'+
      outside('https://mbr-movie.hatenablog.com/entry/2021/05/27/200000','S環境の概要')+
      outside('https://youtube.com/channel/UCV5c_gNE3wqw7ju-STvDEbA?si=aOfz7bJXOWPqvbVC','シンクロ連合の対戦動画'))+
    desc('基本ルール','マスタールール２で先攻ドローあり。テキストと裁定は2011年3月を基準とする。')+
    desc('使用できるカード','2011年3月末までのカードが対象。基本パックは「EXTREME VICTORY」まで。「EXTRA PACK Volume 4」の収録カードと《E・HERO エスクリダオ》も使用できる。')+
    '<div class="fm-xyz"><strong>エクシーズモンスターは全て禁止</strong>下の一覧及び変更点の枚数には含まない。</div>'+
    '<div class="fm-box fm-chart fm-large"><div class="fm-row"><b>禁止制限リスト　全'+sLimits.size+'種</b></div>'+
    sGroups.map((cards,i)=>levelCards(cards,i)).join('')+colors+'</div>'+
    magnify('s','カード名とイラストを見る')+
    '<details class="fm-enlarge"><summary>2011年3月の公式リストからの変更15種'+arrow+'</summary>'+
    Object.entries(sChanges).map(([label,names],i)=>`<section class="fm-detail" data-l="${i}"><div class="fm-label">${label}　${names.length}種</div><ul class="fm-list">${names.map(n=>'<li>'+n+'</li>').join('')}</ul></section>`).join('')+
    '</details></div>');
  // 第16回熱波亭-LIMITED- https://tonamel.com/competition/p16Eo
  // 第１回熱波亭 https://tonamel.com/competition/Bc92I
  // 第10回グリモCS https://tonamel.com/competition/xh5NR （冒頭の変更告知とカードプール詳細を優先）
  const vJump = ['熱血指導王ジャイアントレーナー','熱血獣王ベアーマン','熱血獣士ウルフバーク','立炎星－トウケイ','炎王獣 ヤクシャ'];
  const editions = {
    limited: {
      name:'熱波亭-Limited-', event:'第16回熱波亭-Limited-', date:'2012年12月21日', last:'No.106 巨岩掌ジャイアント・ハンド',
      overview:formats['1209'][1],
      note:'本サイトの1209環境の裁定検索は、このルールに対応している。テキスト・裁定は2012年12月21日を基準とする。ジャンプフェスタ2013の配布カードは使用できない。'
    },
    neppa: {
      name:'熱波亭', event:'第１回熱波亭', date:'2013年2月4日', last:'No.47 ナイトメア・シャーク',
      overview:'頭一つ抜けた【3軸炎星】の圧倒的リソース性能に対し、喰らいつく【ヴェルズ】、【水精鱗】、【セイクリッド】等が群雄割拠する環境である。',
      note:'《No.42 スターシップ・ギャラクシー・トマホーク》、ジャンプフェスタ2013の配布カード及び「PREMIUM PACK 15」の収録カードも使用できる。テキスト・裁定は2013年2月4日を基準とする。「LORD OF THE TACHYON GALAXY」以降のカードは対象外。'
    },
    grimo: {
      name:'グリモルール', event:'第10回以降のグリモCS', date:'2013年1月4日', last:'閃珖竜 スターダスト',
      overview:formats['1209'][1],
      note:'第９回までのカードプール（2012年12月21日まで）に、参加者アンケートの結果を元に、《アーマー・カッパー》《獣神ヴァルカン》《フィッシュボーグ－アーチャー》など22種を追加。',
      continuation:'※今後はこのルールで継続開催されるとのことです。'
    }
  };
  const heat = './images/formats/heat.webp';
  const veArt = [
    {image:'./thumb376-557.webp',art:[.135,.307,.726]},
    {image:'./images/formats/bearman.webp',art:[0,0,1],external:'https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=10443&amp;ope=2&amp;request_locale=ja'},
    {image:'./thumb376-558.webp',art:[.138,.307,.726]},
    namedArt('立炎星－トウケイ'),
    {image:'./thumb376-139.webp',art:[.136,.305,.73]}
  ];
  const poolInfo = variant => {
    const item = editions[variant];
    const heading = variant==='limited' ? '熱波亭－Limited－ 様のカードプール' : item.event+'のカードプール';
    const intro = pack('1209')+'<strong>'+item.date+'まで</strong>（《'+item.last+'》まで）。'+item.note;
    const allowed = variant==='neppa';
    const figures = allowed ? rangeFigure(variant) : rangeFigure(variant,'ve8');
    const body = '<section class="fm-text fm-1209-pool"><h3>'+heading+'</h3>'+
      '<div><p>'+intro+'</p>'+(item.continuation?'<p>'+item.continuation+'</p>':'')+'</div>'+figures+'</section>';
    const badge = allowed ? '５種使用可' : '５種使用不可';
    return body
      +'<details class="fm-enlarge fm-vjump'+(allowed?'':' fm-excluded')+'"><summary>'+
      '<span class="fm-ve-label">Ｖジャンプエディション８ <strong>'+badge+'</strong></span>'+arrow+'</summary>'+
      '<ul class="fm-list">'+vJump.map((name,i)=>{
        const tile = veArt[i];
        const label = art({...tile,name})+'<span>'+name+(tile.external?'<small>公式DB</small>':'')+'</span>';
        return '<li>'+(tile.external ? outside(tile.external,label) :
          '<a href="#card='+encodeURIComponent(name)+'" data-pool-card="'+name+'">'+label+arrow+'</a>')+'</li>';
      }).join('')+'</ul></details>';
  };
  page('1209','1209環境のルール選択',()=>banner('1209','ルール選択')+
    '<div class="fm-choice fm-choice-1209 fm-illustrated">'+
    link('1209-limited',scene(heat,undefined,'fm-heat')+'<small>本サイトの裁定検索に対応</small><b>熱波亭-Limited-</b><span>2012年12月21日まで</span>'+tap,'fm-primary')+
    '<div class="fm-break">派生ルール</div><div class="fm-others">'+
    ['neppa','grimo'].map(key=>link('1209-'+key,(key==='neppa'?scene(heat,undefined,'fm-heat'):'<i class="fm-scene fm-grimo" aria-hidden="true"></i>')+'<b>'+editions[key].name+'</b><small>'+editions[key].date+'まで</small>'+tap)).join('')+
    '</div>'+desc('共通ルール','2012年9月1日適用の禁止制限リストを使用。マスタールール２で先攻ドローあり。')+'</div>');
  function eraChart(id) {
    if (!charts[id]) return sheet(id,true);
    const groups = charts[id].groups;
    return '<div class="fm-box fm-chart fm-large"><div class="fm-row"><b>全'+groups.flat().length+'種</b></div>'+
      groups.map((cards,i)=>levelCards(cards,i)).join('')+colors+'</div>'+
      magnify(id,'詳細表示　カード名とイラストを見る');
  }
  const eraHeading = (id,variant) => {
    const title = editions[variant]?.name || formats[id][0];
    if (variant !== 'limited' && id !== '1402') return banner(id,title);
    const headerArt = variant === 'limited'
      ? scene(heat,undefined,'fm-heat')
      : scene('./thumb376-290.webp',[.119,.266,.76],'fm-dracossack');
    return `<div class="fm-banner e${id} fm-illustrated-title">${headerArt}<strong>${id}</strong>環境<b>${title}</b></div>`;
  };
  const eraInfo = (id,variant) => {
    const date = '20'+id.slice(0,2)+'年'+Number(id.slice(2))+'月1日';
    let pool = '';
    if (id==='1209') pool = poolInfo(variant);
    if (id==='1402') {
      pool = '<section class="fm-text fm-definition">'+
        pack('1402')+paragraphs('本サイトの定義する1402環境',
          '2014年2月1日の禁止制限を適用し、国内で<strong>2014年3月20日まで</strong>に発売されたカードが対象。')+
        rangeFigure('hope')+
        '</section><section class="fm-text fm-policy">'+
        paragraphs('独自規制について','<span class="fm-sentence">原則として、独自の規制は設けません。</span><span class="fm-sentence">試験的に導入する場合も、事前に参加者アンケートを実施します。</span>'+
        '特定のアーキタイプそのものを奪う規制は、いかなる場合も行いません。')+'</section>';
    }
    return (id==='1209'||id==='1402' ? shot : '')+eraHeading(id,variant)+
      (id==='1402'||variant==='limited'?strip(id):'')+'<div class="fm-inside">'+summary(id,false,editions[variant]?.overview)+pool+
      '<div class="fm-row" data-limits><b>禁止制限リスト</b><span>'+date+' 適用</span></div>'+eraChart(id)+'</div>';
  };
  for (const id of Object.keys(window.FORMAT_LISTS)) if (id!=='1209') page(id,id+'環境の解説',()=>eraInfo(id));
  for (const [variant,item] of Object.entries(editions)) page('1209-'+variant,'1209環境　'+item.name,()=>eraInfo('1209',variant));
  function screenshot(trigger) {
    const frame=document.createElement('dialog');
    frame.className='fm-capture';
    const source = trigger.closest('.fm-page');
    const title = source.querySelector('.fm-banner b').textContent;
    const scrollBox = menu.querySelector('.site-menu__drawer');
    const scroll = scrollBox.scrollTop;
    frame.setAttribute('aria-label',title+'の共有用表示。タップで閉じる');
    const copy = source.cloneNode(true);
    copy.className = 'fm-frame';
    if (copy.querySelector('.fm-paper')) copy.innerHTML = overview(true);
    // Keep the VE8 rule legible without copying the card links or accordion.
    const ve = copy.querySelector('.fm-vjump');
    if (ve) {
      const label = document.createElement('div');
      label.className = 'fm-shot-note';
      if (ve.classList.contains('fm-excluded')) label.classList.add('fm-excluded');
      label.append(ve.querySelector('.fm-ve-label'));
      ve.replaceWith(label);
    }
    copy.querySelectorAll('.fm-bar,.fm-enlarge').forEach(el=>el.remove());
    copy.querySelectorAll('a').forEach(a=>a.removeAttribute('href'));
    copy.querySelectorAll('[data-range]').forEach(button=>button.replaceWith(button.querySelector('img')));
    const definition=copy.querySelector('.fm-definition');
    if (definition) {
      // Use the space beside the text for the full, uncropped card range.
      definition.prepend(definition.querySelector('.fm-range'));
      definition.querySelector('p').prepend(definition.querySelector('.fm-pack'));
      definition.append(...copy.querySelector('.fm-policy').children);
      copy.querySelector('.fm-policy').remove();
    }
    for (const img of copy.querySelectorAll('img')) img.loading = 'eager';
    copy.inert = true;
    frame.append(copy);
    frame.insertAdjacentHTML('beforeend','<button type="button" aria-label="スクショ表示を閉じる">閉じる</button>');
    document.body.append(frame);
    frame.addEventListener('click',()=>frame.close());
    frame.addEventListener('close',()=>{
      frame.remove();
      if (trigger.isConnected) {
        scrollBox.scrollTop=scroll;
        trigger.focus({preventScroll:true});
      }
    },{once:true});
    frame.showModal();
    // Keep incomplete images out of the share view on a slow connection.
    const pending = document.createElement('span');
    pending.setAttribute('role','status');
    pending.textContent = '画像を読み込んでいます…';
    frame.append(pending);
    copy.style.visibility = 'hidden';
    Promise.allSettled([...copy.querySelectorAll('img')].map(img=>img.decode())).then(()=>{
      if (!frame.open) return;
      copy.style.visibility = '';
      if ([...copy.querySelectorAll('img')].some(img=>!img.naturalWidth)) {
        pending.textContent = '一部の画像を読み込めませんでした。';
      } else pending.remove();
    });
    const sheet=frame.querySelector('.fm-frame');
    const fit=()=> {
      const scale=Math.min(frame.clientWidth/600,Math.max(1,frame.clientHeight-60)/sheet.offsetHeight);
      sheet.style.transform='translate(-50%,-50%) scale('+scale+')';
      sheet.style.top=(frame.clientHeight-52)/2+'px';
    };
    const resize = new ResizeObserver(fit);
    resize.observe(frame);
    resize.observe(sheet);
    frame.addEventListener('close',()=>resize.disconnect(),{once:true});
    fit();
  }
  window.addEventListener('hashchange',()=>document.querySelector('dialog.fm-capture[open]')?.close());
  document.addEventListener('click', event => {
    const node=event.target.closest('[data-format-route],[data-level],[data-shot],[data-jump]');
    if (!node || (!hub.contains(node) && !node.closest('.fm-page')) || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if(node.dataset.formatRoute){
      event.preventDefault();
      window.ArchivePages.open(node.dataset.formatRoute);
      return;
    }
    if (node.hasAttribute('data-jump')) {
      const target = node.closest('.fm-page').querySelector('[data-limits],.fm-side-by-side,.fm-chart');
      if (target) {
        target.tabIndex = -1;
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
      return;
    }
    if(node.hasAttribute('data-shot')) { screenshot(node); return; }
    const i=Number(node.dataset.level);
    const scope=node.closest('.fm-sheet');
    for(const t of scope.querySelectorAll('[data-level]')) t.setAttribute('aria-pressed', String(t===node));
    scope.querySelector('.fm-body').innerHTML=listContent(scope.dataset.list,i);
  });
})();
