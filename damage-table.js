'use strict';
const byId = id => document.getElementById(id);
const viewport = byId('viewport');
const sheet = byId('sheet');
const tooltip = byId('tooltip');
const preview = byId('preview');
const list = byId('list');
const info = byId('supplement');
const stageName = i => groups[i][0];
const tile = id => {
  const el=document.createElement('span');
  el.className='tile';
  el.dataset.frame=damageCardFrame(catalog[id].name);
  el.setAttribute('role','img');
  el.setAttribute('aria-label',catalog[id].name);
  if(catalog[id].directArt){
    const scan=new Image();
    scan.alt='';
    scan.className='fullcard';
    scan.src=catalog[id].image;
    el.style.backgroundImage='none';
    el.append(scan);
  }else if(id>=383){el.classList.add('ext');const j=id-383;el.style.backgroundPosition=(j%10)*100/9+'% '+Math.floor(j/10)*100/9+'%';}
  else el.style.backgroundPosition=(id%20)*100/19+'% '+Math.floor(id/20)*100/19+'%';
  return el;
};
function cardButton(group,item,expanded=false){
  const [id]=item, {name}=catalog[id];
  const el=document.createElement('button');
  el.className=expanded?'entry':'art';
  el.dataset.card=id;
  el.dataset.group=group;
  if(typeof window.addArtLabel==='function')window.addArtLabel(el);
  if(!el.hasAttribute('aria-label'))el.setAttribute('aria-label','《'+name+'》の処理と補足');
  el.setAttribute('aria-haspopup','dialog');
  el.append(tile(id));
  if(expanded) el.append(name,'›');
  el.onclick=()=>openCard(group,item);
  return el;
}
// Card previews and category lists share the same examples and environment notes.
function appendBattleDetails(container,group,id){
  const make=(tag,text,cls)=>{
    const n=document.createElement(tag);
    n.className=cls||'';
    n.textContent=text;
    return n;
  };
  if(group===10&&(id===undefined||id===428)){
    const b=make('button','《血の代償》を使った駆け引き　›','battleLink');
    b.type='button';
    b.setAttribute('aria-haspopup','dialog');
    b.setAttribute('aria-controls','counterChoice');
    b.onclick=()=>modal(byId('counterChoice'));
    container.append(b);
  }
  if(group===91||(group===12&&id===undefined)){
    const box=document.createElement('details');
    box.className='attackWarning';
    box.open=group===91;
    box.append(make('summary','注意　《次元幽閉》の除外を避けられる？'));
    for(const line of window.prisonRuling){
      box.append(make('p',line));
    }
    box.append(make('p','《聖なるバリア －ミラーフォース－》は相手の攻撃表示モンスターをすべて破壊します。攻撃を中断しても、攻撃表示のままなら破壊されます。'));
    container.append(box);
  }
  if([95,70,96].includes(group) && (id===undefined || id===274 || id===284)){
    container.append(byId('battleComparison').content.cloneNode(true));
  }
  if(group===94 || (group===67 && (id===undefined || id===271))){
    container.append(byId('battleRestriction').content.cloneNode(true));
  }
  if(id!==undefined)return;
  for(const [title,text,faq] of window.damageGroupCases[group]||[]){
    const box=make('section','','timingExample');
    box.append(make('h3',title),make('p',text));
    if(faq){
      const source=make('a','公式Ｑ＆Ａで処理の順番を確認する ↗','rulingSource');
      source.href='https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid='+faq+'&keyword=&ope=5&request_locale=ja&tag=-1';
      source.target='_blank';
      source.rel='noopener';
      box.append(source);
    }
    container.append(box);
  }
  for(const n of container.querySelectorAll('h3,p'))window.decorateDamageReferences?.(n);
}
function openList(group){
  const [stage,title,,note,items]=groups[group];
  list.querySelector('.when').textContent=stage;
  byId('list-title').textContent=title;
  list.querySelector('p').textContent=note;
  window.decorateDamageReferences?.(list.querySelector('p'));
  const more=byId('groupDetails');
  more.replaceChildren();
  list.querySelector('p').classList.toggle('flipAlert',group===22);
  appendBattleDetails(more,group);
  if(group===92)window.showDamageException(more);
  list.querySelector('.entries').replaceChildren(...items.map(item=>cardButton(group,item,true)));
  list.showModal();
  list.scrollTop=0;
}
// Each line lists the category IDs for one timing, in display order (two single-card groups can share a column).
// The IDs stay stable for the card index and the effect notes.
const rowGroups=[
  [], [3,88,89,5], [4,6,7,8], [9,10,11], [12,91,13,14,90], [15,16,17],
  [18,19,20], [21,22,23], [87,24,25,26], [27,28,29],
  [30,93,31,32], [33,34,35], [36,37,38,92], [39,40,41], [42,43,46,44],
  [94,45,95], [48,49,50], [51,52,53], [99,54,55,56], [47,57,58,59],
  [60,61,62], [63,65], [66,67,68], [70,96,73,97], [98,71,72,76], [69,74,75,77], [78,79,80]
];
const groupRows=new Map(rowGroups.flatMap((ids,row)=>ids.map(id=>[id,row])));
for(const row of sheet.querySelectorAll('.groups[data-row]')){
  const ids=rowGroups[row.dataset.row];
  for(const g of ids){
    const [stage,title,sub,,items,tag]=groups[g];
    const box=document.createElement('section');
    box.className='group';box.dataset.group=g;
    box.innerHTML='<button class="category" aria-haspopup="dialog"><b></b><span></span></button><button class="more" aria-haspopup="dialog"><span class="plus">＋</span><span class="total"></span></button>';
    const first=box.firstElementChild,last=box.lastElementChild;
    first.dataset.step=tag||stage.split('　')[0].replace('フリータイミング','').replace('ダメージステップ開始時','ダメステ開始').replace('バトルステップ待機','待機');
    const titleBreak = title.startsWith('身代わりグループ') ? '身代わり' : g===87 ? '上昇した' : g===22 ? 'リバース・' : '';
    if(titleBreak && title.startsWith(titleBreak)){
      first.firstChild.append(titleBreak, document.createElement('br'), title.slice(titleBreak.length));
    } else first.firstChild.textContent=title;
    first.lastChild.textContent=sub;
    first.setAttribute('aria-label',title+'　'+sub+'　解説と掲載例を開く');
    first.onclick=last.onclick=()=>openList(g);
    last.setAttribute('aria-label',title+'の解説と掲載例');
    last.lastChild.textContent='一覧';
    for(const item of items.slice(0,3)) last.before(cardButton(g,item));
    last.style.gridColumn='5';if(items.length<=3){last.remove();box.classList.add('short')}
    row.append(box);
  }
}
// 本体掲載版の画像・テキスト・対応環境を使い、単独ページでも検索可能にする。
for(const {name, text, image, env, reading, en, code, note} of [
  {"name":"突進","image":"./rush-recklessly-be1-jp027.webp","reading":"とっしん","en":"Rush Recklessly","env":"掲載環境　1103 ／ 1209 ／ 1402","text":"表側表示モンスター１体の攻撃力を、ターン終了時まで７００ポイントアップする。","code":"M","note":"対象の表側表示モンスター１体の攻撃力を７００アップします。ダメージステップでは②－ⅱまで発動できます。"},
  {"name":"炎舞－「天璇」","image":"./thumb376-156.webp","reading":"えんぶ－てんせん","en":"Fire Formation - Tensen","env":"掲載環境　1209","text":"このカードの発動時に、自分フィールド上の獣戦士族モンスター１体を選択する。選択したモンスターの攻撃力はエンドフェイズ時まで７００ポイントアップする。\nまた、このカードがフィールド上に存在する限り、自分フィールド上の獣戦士族モンスターの攻撃力は３００ポイントアップする。","code":"T","note":"②－ⅱまでカードを発動できます。対象の獣戦士族の攻撃力を７００アップし、表側表示で存在する限り自分の獣戦士族全体の攻撃力を３００アップします。"},
  {"name":"魔宮の賄賂","image":"./card-gx04-jp002.webp","reading":"まきゅうのわいろ","en":"Dark Bribe","env":"掲載環境　1103 ／ 1209 ／ 1402","text":"相手の魔法・罠カードの発動と効果を無効にし、そのカードを破壊する。相手はデッキからカードを１枚ドローする。","code":"C","note":"相手の魔法・罠カードの発動に直接チェーンします。相手がドローできない場合は発動できません。"},
  {"name":"ポリノシス","image":"./card-csoc-jp074.webp","reading":"ポリノシス","en":"Pollinosis","env":"掲載環境　1103 ／ 1209 ／ 1402","text":"自分フィールド上に存在する植物族モンスター１体をリリースして発動する。魔法・罠カードの発動、モンスターの召喚・特殊召喚のどれか１つを無効にし破壊する。","code":"C","note":"発動コストとして自分フィールドの植物族１体をリリースします。ここでは魔法・罠カードの発動を無効にする場合を扱います。"},
  {"name":"盗賊の七つ道具","image":"./seven-tools-of-the-bandit-dl4-058.webp","reading":"とうぞくのななつどうぐ","en":"Seven Tools of the Bandit","env":"掲載環境　1103","text":"１０００ライフポイントを払う。罠カードの発動を無効にし、それを破壊する。","code":"C","note":"罠カードの発動に直接チェーンし、１０００ライフポイントを払って発動します。カウンター罠の発動にもチェーンできます。"},
  {"name":"鋼核の輝き","image":"./card-anpr-jp074.webp","reading":"こうかくのかがやき","en":"Iron Core Luster","env":"掲載環境　1103 ／ 1209 ／ 1402","text":"手札にある「コアキメイルの鋼核」１枚を相手に見せて発動する。相手の魔法・罠カードの発動を無効にし破壊する。","code":"C","note":"相手が魔法・罠カードを発動した時、発動コストとして手札の《コアキメイルの鋼核》１枚を見せます。"}
]){
  const k=code==='C'?counterid:statid;
  const id=catalog.push({name,text,image,env,directArt:true})-1;
  chartReadings[id]=[reading, [], en];
  groups[k][4].push([id,note]);
  occurrenceInfo[k][id]=[code,code==='M'?'手札・魔法＆罠ゾーン':'魔法＆罠ゾーン',code==='T'?'01':''];
}
// ダメステ限定欄は手札で発動する誘発即時効果のみ。フィールドの例は本表に残す。
groups[limitedid][1]='手札の誘発即時効果';
groups[limitedid][4]=groups[limitedid][4].filter(([id])=>{
  const [code,area]=occurrenceInfo[limitedid][id];
  return code==='J' && area==='手札';
});
for (const el of sheet.querySelectorAll('.stack')){
 const k=+el.dataset.group;
 for(const item of groups[k][4]){
   const outer=document.createElement('div');outer.className='pile';
   const tileButton=cardButton(k,item);
   const label=document.createElement('button');label.className='namelink';
   label.textContent=catalog[item[0]].name;
   label.onclick=tileButton.onclick;label.tabIndex=-1;
   outer.append(tileButton,label);el.append(outer);
 }
}
for(const box of sheet.querySelectorAll('[data-special]')){
 const k=+box.dataset.special;
 box.append(...groups[k][4].map(item=>cardButton(k,item)));
}
for(const box of sheet.querySelectorAll('.one')){
 const k=+box.dataset.g,x=+box.dataset.id;
 box.append(cardButton(k,groups[k][4].find(([id])=>id===x)));
}
for(const a of sheet.querySelectorAll('[data-open]'))a.onclick=()=>openList(+a.dataset.open);
const modal=(d)=>{hideTip();if(!d.open)d.showModal();d.scrollTop=0};
byId('triggers-list').replaceChildren(...groups[triggerid][4].map(t=>cardButton(triggerid,t,true)));
const examples=[]; // Later: [{question,answer}]
if(examples.length){
 const row=byId('tasks');row.hidden=false;
 for(const x of examples){const dt=document.createElement('details'),q=document.createElement('summary'),a=document.createElement('p');
 q.textContent=x.question;a.textContent=x.answer;dt.append(q,a);row.append(dt)}
}
for(const b of sheet.querySelectorAll('.exbtn'))b.onclick=()=>modal(byId('trigger'));
for(const b of document.querySelectorAll('.fc')){
 b.setAttribute('aria-haspopup','dialog');
 b.onclick=()=>{
   byId('free-from').textContent=b.dataset.timing;
   const tip=b.dataset.timing.includes('攻撃宣言時')?'最初のチェーンに加えられます。処理後は⓪－ⅱへ進みます。':'各カードの発動条件に従ってください。';
   byId('gallery').querySelector('p').textContent=tip+' イラストを選ぶとカード詳細を開きます。';
   modal(byId('gallery'));
 }
}
for(const id of freeids){
 const name=catalog[id].name;
 const a=document.createElement('a');a.href=detailURL(id);a.addEventListener('click',leaveForCard);a.title=name;
 a.setAttribute('aria-label','《'+name+'》の詳細を開く');a.append(tile(id));byId('freeart').append(a);
}
const destination=new URLSearchParams(location.search).get('example');
const saved=history.state?.damageTable;
if('scrollRestoration' in history) history.scrollRestoration='manual';
function remember(){
  const state={x:viewport.scrollLeft,y:viewport.scrollTop,scale,mode,selected:window.savedCards?.(),pinned:window.savedRow?.(),rulesOpen:!overview.classList.contains('folded')};
  history.replaceState({...history.state,damageTable:state},'');
  try {sessionStorage.setItem('gb-damage-422',JSON.stringify(state));} catch {}
}
function leaveForCard(event){
  if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  for(const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
  remember();
}
function detailURL(id){
  const card=catalog[id];
  return card.qa?'./damage-step.html?v=661&example='+card.cid:card.external?'https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&request_locale=ja&cid='+card.external:'./?from=damage-step#card='+encodeURIComponent(card.name);
}
function openCard(group,[id,note]){
  hideTip();
  const card=catalog[id];
  byId('card-title').textContent=card.name;
  preview.querySelector('.when').textContent=stageName(group)+'　／　'+groups[group][1];
  byId('card-text').textContent=card.text;
  byId('env').textContent=card.env;
  byId('explanation').textContent=note;
  window.decorateDamageReferences?.(byId('explanation'));
  addRecords(preview.querySelector('.explainer'),card);
  const link=byId('detail');
  link.href=detailURL(id);
  link.onclick=card.external ? null : leaveForCard;
  link.target=card.external ? '_blank' : '_self';
  link.rel=card.external ? 'noopener' : '';
  link.querySelector('b').textContent=card.external?'公式情報 ↗':'詳細を見る ›';
  preview.querySelector('.identity h3').textContent=card.summary?'該当効果の要旨':'カードテキスト';
  link.setAttribute('aria-label',card.name+'の詳細を見る');
  const picture=byId('portrait');
  picture.replaceChildren(tile(id));
  if(card.image){
    const image=new Image();
    image.alt=card.name;
    image.dataset.frame=damageCardFrame(card.name);
    if(card.directArt){
      image.className='direct-scan';
      picture.replaceChildren(image);
    }else{
      image.onload=()=>{if(link.href===new URL(detailURL(id),location.href).href)picture.replaceChildren(image)};
    }
    image.src=card.image;
  }
  const related=byId('related');
  related.replaceChildren();
  groups.forEach(([stage,title,,,items],k)=>{
    const other=items.find(item=>item[0]===id);
    if(!other||k===group)return;
    const button=document.createElement('button');
    button.textContent=stage.split('　')[0]+'・'+title+' ›';
    button.onclick=()=>openCard(k,other);
    related.append(button);
  });
  if(related.childElementCount)related.prepend('ほかの掲載箇所');
  window.decoratePreview(group,id);
  for(const p of byId('notices').querySelectorAll('p'))window.decorateDamageReferences?.(p);
  if(!preview.open)preview.showModal();
  preview.scrollTop=0;
}
function addRecords(panel,card){
  panel.querySelector('.past')?.remove();
  if(card.proof){
   const records=document.createElement('details');records.className='past';
   const caption=document.createElement('summary');caption.textContent=card.history?'当時の回答　／　裏側守備表示の場合':'当時の回答';
   records.append(caption);
   if(card.history){const p=document.createElement('p');p.textContent=card.history;records.append(p)}
   const p=document.createElement('p');p.textContent='遊戯王カードWiki　保存版';records.append(p);
   for(const [day,url]of card.proof){const a=document.createElement('a');a.textContent=day+' ↗';a.href=url;a.rel='noopener';a.target='_blank';records.append(a)}
   panel.append(records)
  }
}
function showSupplement(card){
  document.body.classList.add('standalone');
  info.hidden=false;
  document.title=card.name+'｜ダメージステップ表';
  info.querySelector('.return').onclick=()=>{
    if(document.referrer.split('?')[0]===location.origin+location.pathname)history.back();
    else location.replace('./damage-step.html?v=661&resume=1');
  };
  const article=info.querySelector('article');
  article.append(tile(catalog.indexOf(card)));
  function add(tag,text){const el=document.createElement(tag);el.textContent=text;article.append(el);}
  add('small','マスタールール２　／　ダメージステップ表');
  add('h1',card.name);add('h3','カードテキスト');add('p',card.text);
  add('h3','基本情報');add('p',card.description);
  add('h3','Ｑ　'+card.qa[0]);add('p','Ａ　'+card.qa[1]);
  addRecords(article,card);
  const link=document.createElement('a');
  link.href='https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&request_locale=ja&cid='+card.cid;
  link.target='_blank';link.rel='noopener';link.textContent='公式DBで現行の情報を見る ↗';article.append(link);
}
const supplemental=catalog.find(card=>card?.cid===Number(destination));
if(supplemental) showSupplement(supplemental);
const sheetWidth = sheet.offsetWidth;
const overview = byId('principles');
const navigatorPanel = byId('navigatorPanel');
const sheetTop = () => sheet.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop;
let mode = 'auto';
let scale = 1;

function fitWidth() {
  const pad = parseFloat(getComputedStyle(viewport).paddingLeft);
  return (viewport.clientWidth - pad * 2 - 3) / sheetWidth;
}
function setScale(value, center = true) {
  const x = (viewport.scrollLeft + viewport.clientWidth / 2) / scale;
  const inTable = viewport.scrollTop >= sheetTop() - 1;
  const y = (viewport.scrollTop - sheetTop() + viewport.clientHeight / 2) / scale;
  scale = Math.min(2.5, Math.max(Math.min(.2,fitWidth(),(viewport.clientHeight-15)/sheet.offsetHeight), value));
  sheet.style.zoom = String(scale);
  byId('percent').textContent = Math.round(scale * 100) + '%';
  byId('plus').disabled = scale >= 2.5;
  byId('minus').disabled = scale <= Math.min(.2,fitWidth(),(viewport.clientHeight-15)/sheet.offsetHeight) + .001;
  byId('fit').textContent = mode === 'fit' ? '戻す' : '全体';
  byId('fit').setAttribute('aria-pressed',String(mode === 'fit'));
  if (center) {
    viewport.scrollLeft = x * scale - viewport.clientWidth / 2;
    if(inTable) viewport.scrollTop = Math.max(sheetTop(), sheetTop() + y * scale - viewport.clientHeight / 2);
  }
}
function sizeToScreen() {
  if(mode === 'manual') return;
  const width = fitWidth();
  const normal = viewport.clientWidth>=1050 ? Math.min(1.12,Math.max(.68,(viewport.clientWidth-30)/2806)) : Math.min(.92,Math.max(.66,(viewport.clientWidth-18)/520));
  const entire = Math.min(width,(viewport.clientHeight-12)/sheet.offsetHeight);
  setScale(mode === 'fit' ? entire : normal, false);
}
function zoom(value) {
  mode = 'manual';
  setScale(Math.round(value*100)/100);
}
byId('minus').onclick = () => zoom(scale-.1);
byId('plus').onclick = () => zoom(scale+.1);
byId('percent').onclick = () => zoom(1);
let reading;
byId('fit').onclick = () => {
  if(mode === 'fit'){
    mode = reading?.mode || 'auto';
    if(mode === 'manual')setScale(reading.scale,false);
    else sizeToScreen();
    viewport.scrollTo(reading?.x||0,reading?.y??sheetTop());
  }else{
    reading={mode,scale,x:viewport.scrollLeft,y:viewport.scrollTop};
    mode='fit';
    sizeToScreen();
    viewport.scrollTo(0,sheetTop());
  }
};
byId('print').onclick = () => { navigatorPanel.close(); window.print(); };
function restoreReadingSize() {
  if(mode === 'fit' || scale < .56) {
    mode = 'auto';
    sizeToScreen();
  }
}
document.querySelectorAll('[data-jump]').forEach(button => {
  button.onclick = () => {
    navigatorPanel.close();
    restoreReadingSize();
    const target = byId(button.dataset.jump);
    document.querySelectorAll('nav [data-jump]').forEach(b=>b.classList.toggle('selected',b.dataset.jump===target.id));
    const top = target.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - sheet.querySelector(".columns").getBoundingClientRect().height - 2;
    const keepColumn=button.closest('.phaseStrip') && viewport.scrollLeft>0;
    viewport.scrollTo({top:Math.max(0,top),left:keepColumn?viewport.scrollLeft:0});
    window.manualJump?.(button.dataset.jump);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) target.animate([{backgroundColor:'#ffd479'},{backgroundColor:getComputedStyle(target).backgroundColor}],{duration:650});
  };
});
function columnOffset(button){
  const column=sheet.querySelector('.columns').children[Number(button.dataset.col)];
  return column.getBoundingClientRect().left - sheet.getBoundingClientRect().left;
}
document.querySelectorAll('[data-col]').forEach(button => {
  button.onclick = () => {
    navigatorPanel.close();
    restoreReadingSize();
    viewport.scrollTop = Math.max(viewport.scrollTop,sheetTop());
    viewport.scrollLeft = columnOffset(button);
  };
});
for(const modal of document.querySelectorAll('dialog')) {
  modal.addEventListener('click',event => {
    if(event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}
function hideTip() { tooltip.hidden = true; }
for(const link of sheet.querySelectorAll('.art')) {
  link.removeAttribute('title');
  const showTip = () => {
    const rect = link.getBoundingClientRect();
    tooltip.textContent = catalog[link.dataset.card].name;
    tooltip.hidden = false;
    tooltip.style.left = Math.max(4, Math.min(innerWidth-tooltip.offsetWidth-4,rect.left + (rect.width-tooltip.offsetWidth)/2)) + 'px';
    tooltip.style.top = (rect.top > tooltip.offsetHeight+12 ? rect.top-tooltip.offsetHeight-8 : rect.bottom+8) + 'px';
  };
  link.addEventListener('pointerenter',event => { if(event.pointerType==='mouse') showTip(); });
  link.addEventListener('focus',() => { if(link.matches(':focus-visible')) showTip(); });
  link.addEventListener('blur', hideTip);
  link.addEventListener('pointerleave', hideTip);
}
viewport.addEventListener('scroll',hideTip,{passive:true});
function updateCol(){
  let nearest=null,dist=Infinity;
  const limit=viewport.scrollWidth-viewport.clientWidth;
  for(const btn of document.querySelectorAll('[data-col]')){
   const dx=Math.abs(Math.min(limit,columnOffset(btn))-viewport.scrollLeft);
   if(dx<dist){nearest=btn;dist=dx;}
  }
  document.querySelectorAll('[data-col]').forEach(b=>b.classList.toggle('current',b===nearest))
}
viewport.addEventListener('scroll',updateCol,{passive:true});
window.addEventListener('resize',sizeToScreen);
window.addEventListener('load',updateCol);
window.addEventListener('afterprint',sizeToScreen);
sizeToScreen();
// Keep the sheet point under the gesture midpoint fixed even when the midpoint moves.
let pinch=null,ignoreClickUntil=0;
function center(touches){
  const [a,b]=touches;
  return {x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
    distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
}
function anchor(point){
  const box=sheet.getBoundingClientRect();
  return {scale,x:(point.x-box.left)/scale,y:(point.y-box.top)/scale,distance:point.distance};
}
function applyZoom(start,point,value){
  mode='manual';
  setScale(value,false);
  const rect=sheet.getBoundingClientRect();
  viewport.scrollLeft+=rect.left+start.x*scale-point.x;
  viewport.scrollTop+=rect.top+start.y*scale-point.y;
}
viewport.addEventListener('touchstart',event=>{
  if(event.touches.length!==2 || overview.contains(event.target))return;
  event.preventDefault();
  pinch=anchor(center(event.touches));
  hideTip();
},{passive:false});
viewport.addEventListener('touchmove',event=>{
  if(!pinch||event.touches.length!==2)return;
  event.preventDefault();
  const point=center(event.touches);
  applyZoom(pinch,point,pinch.scale*point.distance/Math.max(1,pinch.distance));
},{passive:false});
function endPinch(){
  if(pinch)ignoreClickUntil=performance.now()+280;
  pinch=null;
}
viewport.addEventListener('touchend',endPinch);
viewport.addEventListener('touchcancel',endPinch);
viewport.addEventListener('click',e=>{
  if(performance.now()<ignoreClickUntil){e.preventDefault();e.stopImmediatePropagation();}
},true);
viewport.addEventListener('wheel',e=>{
  if(!e.ctrlKey)return;
  e.preventDefault();
  const point={x:e.clientX,y:e.clientY};
  applyZoom(anchor(point),point,scale*Math.exp(-e.deltaY*.009));
},{passive:false});
function openStage(){
  const id=location.hash.slice(1);
  const button=Array.from(document.querySelectorAll('nav [data-jump]')).find(b=>b.dataset.jump===id);
  if(button)button.click();
  else if(id==='principles')byId('toTop').click();
}
function restore(){
  if(supplemental)return;
  let state=history.state?.damageTable||saved;
  if(!state&&new URLSearchParams(location.search).has('resume')){
    try{state=JSON.parse(sessionStorage.getItem('gb-damage-422'));}catch{}
  }
  if(!state||!Number.isFinite(state.scale)){if(!window.initialCard?.())openStage();return;}
  window.showDamagePrinciples?.(!!state.rulesOpen);
  mode=state.mode;
  setScale(state.scale,false);
  window.restoreSelection?.(state.selected);
  viewport.scrollTo(state.x,state.y);
  window.restoreRow?.(state.pinned);
}
window.addEventListener('pageshow',()=>requestAnimationFrame(restore));
window.addEventListener('hashchange',openStage);
