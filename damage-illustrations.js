// Manual illustrations. Card links open separately to preserve the current step and tab.
(() => {
  'use strict';
  const refs={
  "奈落の落とし穴": { "name":"奈落の落とし穴", "thumb":"./images/n-row/n-06.png" },
  "朱光の宣告者": {
    "name": "朱光の宣告者",
    "thumb": "./thumb376-567.webp"
  },
  "天罰": {
    "name": "天罰",
    "thumb": "./preview-card-f4a3f47669.webp"
  },
  "ＢＦ－蒼炎のシュラ": {
    "name": "ＢＦ－蒼炎のシュラ",
    "thumb": "./thumb376-642.webp"
  },
  "カードガンナー": {
    "name": "カードガンナー",
    "thumb": "./preview-card-29d2b6af5e.webp"
  },
  "キラー・トマト": {
    "name": "キラー・トマト",
    "thumb": "./mystic-tomato-dl1-078.jpg"
  },
  "クリッター": {
    "name": "クリッター",
    "thumb": "./thumb376-276.webp"
  },
  "氷帝メビウス": {
    "name": "氷帝メビウス",
    "thumb": "./thumb376-598.webp"
  },
  "死霊騎士デスカリバー・ナイト": {
    "name": "死霊騎士デスカリバー・ナイト",
    "thumb": "./thumb376-369.webp"
  },
  "サイクロン": {
    "name": "サイクロン",
    "thumb": "./mystical-space-typhoon-dl1-036.webp"
  },
  "リビングデッドの呼び声": {
    "name": "リビングデッドの呼び声",
    "thumb": "./thumb376-768.webp"
  },
  "安全地帯": {
    "name": "安全地帯",
    "thumb": "./preview-card-fcb0e39aab.webp"
  },
  "激流葬": {
    "name": "激流葬",
    "thumb": "./thumb376-288.webp"
  },
  "人造人間－サイコ・ショッカー": {
    "name": "人造人間－サイコ・ショッカー",
    "thumb": "./jinzo-preview.webp"
  },
  "血の代償": {
    "name": "血の代償",
    "thumb": "./preview-card-ada41ea716.webp"
  },
  "バトルフェーダー": {
    "name": "バトルフェーダー",
    "thumb": "./thumb376-580.webp"
  },
  "オネスト": {
    "name": "オネスト",
    "thumb": "./thumb376-172.webp"
  },
  "お注射天使リリー": {
    "name": "お注射天使リリー",
    "thumb": "./thumb376-171.webp"
  },
  "Ｅ・ＨＥＲＯ アナザー・ネオス": {
    "name": "E・HERO アナザー・ネオス",
    "thumb": "./thumb376-126.webp"
  },
  "サイファー・スカウター": {
    "name": "サイファー・スカウター",
    "thumb": "./thumb376-320.webp"
  },
  "ミラージュ・ドラゴン": {
    "name": "ミラージュ・ドラゴン",
    "thumb": "./mr2-battle-6196.webp"
  },
  "威嚇する咆哮": {
    "name": "威嚇する咆哮",
    "thumb": "./mr2-battle-6278.webp"
  },
  "Ａ・Ｏ・Ｊ カタストル": {
    "name": "A・O・J カタストル",
    "thumb": "./thumb376-006.webp"
  },
  "ライトロード・パラディン ジェイン": {
    "name": "ライトロード・パラディン ジェイン",
    "thumb": "./mr2-battle-7591.webp"
  },
  "収縮": {
    "name": "収縮",
    "thumb": "./thumb376-361.webp"
  },
  "禁じられた聖槍": {
    "name": "禁じられた聖槍",
    "thumb": "./preview-card-49d231bde3.webp"
  },
  "メタル化・魔法反射装甲": {
    "name": "メタル化・魔法反射装甲",
    "thumb": "./mr2-34-images/4664.webp"
  },
  "No.66 覇鍵甲虫マスター・キー・ビートル": {
    "name": "No.66 覇鍵甲虫マスター・キー・ビートル",
    "thumb": "./thumb376-536.webp"
  },
  "ダメージ・コンデンサー": {
    "name": "ダメージ・コンデンサー",
    "thumb": "./mr2-34-images/6582.webp"
  },
  "ダメージ＝レプトル": {
    "name": "ダメージ＝レプトル",
    "thumb": "./mr2-34-images/7167.webp"
  },
  "イビリチュア・メロウガイスト": {
    "name": "イビリチュア・メロウガイスト",
    "thumb": "./evigishki-merrowgeist-dtc1-jp109.webp"
  },
  "破滅の女神ルイン": {
    "name": "破滅の女神ルイン",
    "thumb": "./mr2-34-images/6612.webp"
  },
  "コアキメイル・ベルグザーク": {
    "name": "コアキメイル・ベルグザーク",
    "thumb": "./mr2-34-images/8516.webp"
  },
  "スキルドレイン": {
    "name": "スキルドレイン",
    "thumb": "./thumb376-401.webp"
  },
  "禁じられた聖典": {
    "name": "禁じられた聖典",
    "thumb": "./mr2-34-images/11096.webp"
  },
  "霞の谷の雷鳥": {
    "name": "霞の谷の雷鳥",
    "thumb": "./mist-valley-thunderbird.png",
    "url": "https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=7530&ope=2&request_locale=ja"
  },
  "コザッキー": {
    "name": "コザッキー",
    "thumb": "./kozaky.png",
    "url": "https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=6020&ope=2&request_locale=ja"
  },
  "イエロー・ガジェット": {
    "name": "イエロー・ガジェット",
    "thumb": "./preview-card-d06c62f419.webp",
    "page": "《ガジェット》共通効果"
  },
  "レッド・ガジェット": {
    "name": "レッド・ガジェット",
    "thumb": "./preview-card-0fb33461fa.webp",
    "page": "《ガジェット》共通効果"
  },
  "ジェムナイト・フュージョン": {
    "name": "ジェムナイト・フュージョン",
    "thumb": "./thumb376-330.webp"
  },
  "王家の眠る谷－ネクロバレー": {
    "name": "王家の眠る谷-ネクロバレー",
    "thumb": "./thumb376-161.webp"
  }
};
  const inArchive='./#card=';
  const fold=s=>s.normalize('NFKC').replace(/[ ・　－-]/gu,'').toLowerCase();
  const lookup=new Map();
  catalog.forEach((c,i)=>{if(c?.name)lookup.set(fold(c.name),i);});
  const refFor=n=>Object.hasOwn(refs,n)?refs[n]:lookup.has(fold(n))?catalog[lookup.get(fold(n))]:undefined;
  const neos='Ｅ・ＨＥＲＯ アナザー・ネオス', scout='サイファー・スカウター', lily='お注射天使リリー';
  const $=s=>document.querySelector(s);
  function node(tag,cls,txt){
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(txt!=null)n.textContent=txt;
    return n;
  }
  function link(name,cls,show=true){
    const card=refFor(name), a=node('a',cls);
    a.href=card.url||(!card.thumb?detailURL(lookup.get(fold(name))):inArchive+encodeURIComponent(card.page||card.name));
    a.target='_blank';a.rel='noopener';
    a.title='《'+card.name+'》'+(card.url||card.external?' 公式カードデータベース':' の裁定')+'（新しいタブ）';
    a.setAttribute('aria-label',a.title);
    if(show&&!card.thumb)a.append(tile(lookup.get(fold(name))));
    else if(show){
      const img=node('img','dsScan');img.alt=card.name;img.width=120;img.height=174;
      img.dataset.frame=damageCardFrame(card.name);
      img.src=card.thumb;a.append(img);
    }
    return a;
  }
  function emblem(kind){
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('viewBox','0 0 100 100');s.setAttribute('aria-hidden','true');s.setAttribute('class','dsGlyph '+kind);
    const sword='<path d="M8 6l16 6 50 53-10 10L13 22Z" fill="#fff9de" stroke="#352423" stroke-width="4" stroke-linejoin="round"/><path d="M12 11l53 59 4-4Z" fill="#83bfd2"/><path d="M71 70l15 16" stroke="#39252b" stroke-width="13"/><path d="M71 70l15 16" stroke="#ae4530" stroke-width="6"/><path d="M54 78l24-24 6 6-24 24zM81 89l8-8 6 7-7 7z" fill="#ffc84e" stroke="#39252b" stroke-width="4"/>';
    s.innerHTML=kind==='fracture'
      ?'<path d="M7 96l39-45-12 4 22-22-2-12L74 1 63 26l6 7-18 15 18-3-22 20-4 13zM47 51l-19-4-4-8L3 34l17 1 12 8zM53 54l20 9 4 13 20 15-15-19-1-14zM63 33l21-4 9-13-14 10z" fill="#fff6bf" stroke="#a12e16" stroke-width="2"/>'
      :'<path d="M3 53l26-8-17-24 29 10L50 2l8 29 30-12-16 25 26 10-29 6 8 25-24-15-9 23-6-23-27 12 17-24z" fill="#f58917" stroke="#92351a" stroke-width="2"/><circle cx="49" cy="51" r="19" fill="#fff478"/>'+sword+'<g transform="translate(100 0) scale(-1 1)">'+sword+'</g>';
    return s;
  }
  function portrait(name,lost=false){
    const a=link(name,'dsPic'+(lost?' dsLost':''));
    if(lost)a.append(emblem('fracture'));
    return a;
  }
  function strip(items,separator,caption='',compact=false){
    const fig=node('figure','dsStrip'+(compact?' dsSmall':''));
    const track=node('div','dsTrack');fig.append(track);
    items.forEach(([name,label,broken],idx)=>{
      if(idx&&separator){
        const divider=separator==='battle'?emblem('battle'):node('span','dsArrow',separator);
        divider.setAttribute('aria-hidden','true');track.append(divider);
      }
      const c=node('div','dsPair');c.append(portrait(name,broken));
      if(label)c.append(node('span','dsLegend',label));
      track.append(c);
    });
    if(caption)fig.append(node('figcaption','',caption));
    return fig;
  }
  const negate=[['クリッター','チェーン１'],['氷帝メビウス','チェーン２'],['天罰','チェーン３']];
  const direct=[['サイクロン','チェーン１'],['バトルフェーダー','チェーン２']];
  function duel(compact){
    const fig=strip([[neos,compact?'':'アナザー・ネオス'],[scout,compact?'':'サイファー・スカウター']],'battle','',true);
    const support=node('div','dsPair dsHonest');support.append(portrait('オネスト'));
    if(!compact)support.append(node('span','dsLegend','オネスト'));
    fig.firstElementChild.append(support);
    return fig;
  }
  // Both examples finish at the same timing. The order of the triggers decides
  // which activation Divine Wrath can respond to.
  const shura='ＢＦ－蒼炎のシュラ';
  const examples=node('figure','dsTriggerCases');
  const heading=node('figcaption');
  heading.append(node('b','','⑥ ダメステ終了時'),'　TPの《'+shura+'》が相手モンスターを戦闘破壊し墓地へ送った例。任意効果は全て使い、《天罰》は手札１枚を捨てて発動。');
  examples.append(heading);
  function triggerCase(chain,negated,resolved){
    const row=node('div','dsTriggerCase');
    const track=node('div','dsChain');
    chain.forEach(([name,who],i)=>{
      if(i)track.append(node('span','dsNext','→'));
      const card=link(name,'dsChainCard');
      const label=node('span','dsChainLabel');
      label.append(node('b','','C'+(i+1)),' '+who);
      card.append(label,node('span','dsChainName',name===shura?'シュラ':name));
      card.setAttribute('aria-label','チェーン'+(i+1)+' '+who+' '+card.title);
      track.append(card);
    });
    const outcome=node('p');
    outcome.append(node('strong','','直前のC2の発動を無効。'),node('span','',negated),node('span','',resolved));
    row.append(track,outcome);
    examples.append(row);
  }
  triggerCase([['カードガンナー','NTP 強制'],[shura,'TP 任意'],['天罰','NTP']],
    'シュラを破壊し、','NTPが１枚ドロー。');
  triggerCase([[shura,'TP 任意'],['キラー・トマト','NTP 任意'],['天罰','TP']],
    'トマトは墓地のまま。','TPがシュラの効果でＢＦを特殊召喚。');
  const applied=node('button','doomLink','応用例　デスカリがいる場合　›');
  applied.type='button';
  applied.setAttribute('aria-controls','doomBattle');
  applied.setAttribute('aria-haspopup','dialog');
  applied.onclick=()=>modal($('#doomBattle'));
  examples.append(applied);
  const foldExamples=node('details','dsTriggerFold');
  foldExamples.append(node('summary','','⑥ シュラと天罰の処理例・デスカリの応用例'),examples);
  const narrow=matchMedia('(max-width:820px), (max-width:999px) and (max-height:570px)');
  foldExamples.open=!narrow.matches;
  narrow.addEventListener('change',event=>foldExamples.open=!event.matches);
  $('#principles .first .ruleLinks').before(foldExamples);
  const desktop=duel(false);
  desktop.append(node('figcaption','','オネストを使っても勝てないのはなぜ？'));
  $('#principles .second .ruleLinks').before(desktop);
  $('#principles .flow .ruleLinks').before(strip(direct,'→','直接攻撃を宣言した時、手札の誘発効果をチェーンできる例です。',true));
  const mobile=duel(true);
  mobile.classList.add('dsMobile');
  const jump=node('button','dsJump','オネストを使っても勝てない？');
  jump.type='button';jump.setAttribute('aria-haspopup','dialog');jump.setAttribute('aria-controls','battleCases');
  jump.append(node('span','','戦闘例を見る　›'));
  jump.onclick=()=>modal($('#battleCases'));
  mobile.append(jump);$('#principles .flow').after(mobile);
  // Illustrate each individual explanation once, even if a name occurs more than once.
  const extract=text=>Array.from(new Set([...text.matchAll(/《([^》]+)》/g)].map(m=>m[1]).filter(n=>Object.hasOwn(refs,n))));
  for(const p of document.querySelectorAll('#negation p,#priorityNotes p,#rights p')){
    const keys=extract(p.textContent);if(!keys.length)continue;
    const has=n=>keys.includes(n);
    if(has('クリッター'))p.before(strip(negate,'→','《天罰》はチェーン２に直接チェーンします。'));
    else if(has('安全地帯')&&has('サイクロン')){
      p.before(strip([['サイクロン','チェーン２'],['安全地帯','破壊',true]],'→','《安全地帯》が離れると、その対象のモンスターも破壊されます。'));
    }else if(has('激流葬')){
      p.before(strip([['激流葬','チェーン１'],['リビングデッドの呼び声','チェーン２'],['人造人間－サイコ・ショッカー','特殊召喚']],'→','罠を無効にする効果が適用された後、《激流葬》を処理します。'));
    }else if(has('バトルフェーダー'))p.before(strip(direct,'→','直接攻撃の宣言時に組むチェーン'));
    else if(!p.closest('#rights')){
      const box=node('div','dsAside'), pics=node('div','dsPics');
      p.before(box);
      for(const k of keys)pics.append(portrait(k));
      if(keys.some(k=>refs[k].url))pics.append(node('span','dsExternal','公式DB ↗'));
      box.append(pics,p);
    }
  }
  const order=$('#triggerOrder .reverse');
  const explain=node('div','dsOrderExample');
  explain.append(node('h3','','《クリッター》をリリースして《氷帝メビウス》をアドバンス召喚した場合'),
    strip([['クリッター','① 強制・チェーン１'],['氷帝メビウス','③ 任意・チェーン２']],'→','両方の効果を発動すると、先に処理するのは《氷帝メビウス》です。'));
  order.after(explain);
  const intro=$('#battleCases .exampleIntro');
  const first=intro.firstElementChild;
  const head=node('div','dsAside dsHint');head.append(portrait('オネスト'),first);intro.prepend(head);
  const more=node('details','dsTerms');more.append(node('summary','','発動できるタイミングと３例の共通条件'));
  for(const p of [...intro.children])if(p!==head)more.append(p);
  intro.append(more);
  const battles=[
    [[neos,'アナザー・ネオス',1900,3250],[scout,'サイファー・スカウター',1350,3350],0,2,1350],
    [[lily,'お注射天使リリー',400,3400],[neos,'アナザー・ネオス',1900,2300],1,2,400],
    [[neos,'アナザー・ネオス',1900,5300],[lily,'お注射天使リリー',400,3400],0,1,3400]
  ];
  document.querySelectorAll('#battleCases .cases article').forEach((article,i)=>{
    const [left,right,user,cl,boost]=battles[i], loser=left[3]<right[3]?0:1;
    const figure=node('figure','dsDuel');
    const arena=node('div','dsArena');
    for(const [j,[name,label,base,end]] of [left,right].entries()){
      if(j)arena.append(emblem('battle'));
      const side=node('div','dsSide'+(j===loser?' isLost':''));
      const power=node('span','dsPower',base+' → ');power.append(node('strong','',String(end)));
      side.append(node('span','dsOwner',j?'相手　迎撃':'自分　攻撃'),portrait(name,j===loser),node('span','dsName',label),power);
      arena.append(side);
    }
    const support=node('div','dsBoost');
    const bonus=node('div','');bonus.append(node('div','',(user?'相手':'自分')+'の《オネスト》　チェーン'+(cl===1?'１':'２')),node('strong','','攻撃力 ＋'+boost));
    support.append(portrait('オネスト'),bonus);
    const dmg=node('figcaption','dsOutcome',(loser?'相手':'自分')+'の'+(loser?right:left)[1]+'が戦闘破壊');
    dmg.append(node('b','',(loser?'相手':'自分')+'に'+Math.abs(left[3]-right[3])+'の戦闘ダメージ'));
    figure.append(support,arena,dmg);article.querySelector('.intro').after(figure);
  });
  function decorate(root,inline){
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let t;const nodes=[];
    while((t=walker.nextNode()))if(t.data.includes('《')&&!t.parentElement.closest('a,button,script,style'))nodes.push(t);
    const seen=new Set();
    for(const n of nodes){
      const f=document.createDocumentFragment();let pos=0;
      for(const m of n.data.matchAll(/《([^》]+)》/g)){
        const name=m[1];if(!refFor(name))continue;
        const a=link(name,'dsText',inline&&!seen.has(name));seen.add(name);
        a.append(m[0]);f.append(n.data.slice(pos,m.index),a);pos=m.index+m[0].length;
      }
      if(pos){f.append(n.data.slice(pos));n.replaceWith(f);}
    }
  }
  for(const body of document.querySelectorAll('.rulesLayer .modalbody'))decorate(body,false);
  for(const region of document.querySelectorAll('#sheet .words,#sheet .rewind,#sheet .rewind-title'))decorate(region,false);
  for(const p of document.querySelectorAll('#sheet .side p'))decorate(p,true);
  decorate(heading,false);
  for(const p of document.querySelectorAll('#principles .dsStrip figcaption'))decorate(p,p.closest('.second')!==null);
  window.decorateDamageReferences=el=>decorate(el,true);
})();
