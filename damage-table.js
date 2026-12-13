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
  el.setAttribute('role','img');
  el.setAttribute('aria-label',catalog[id].name);
  el.style.backgroundPosition=(id%20)*100/19+'% '+Math.floor(id/20)*100/19+'%';
  return el;
};
function cardButton(group,item,expanded=false){
  const [id]=item, {name}=catalog[id];
  const el=document.createElement('button');
  el.className=expanded?'entry':'art';
  el.dataset.card=id;
  el.setAttribute('aria-label','《'+name+'》の処理と補足');
  el.setAttribute('aria-haspopup','dialog');
  el.append(tile(id));
  if(expanded) el.append(name,'›');
  el.onclick=()=>openCard(group,item);
  return el;
}
function openList(group){
  const [stage,title,,note,items]=groups[group];
  list.querySelector('.when').textContent=stage;
  byId('list-title').textContent=title+'　全'+items.length+'枚';
  list.querySelector('p').textContent=note;
  list.querySelector('.entries').replaceChildren(...items.map(item=>cardButton(group,item,true)));
  list.showModal();
  list.scrollTop=0;
}
for(const row of sheet.querySelectorAll('.groups')){
  for(let g=row.dataset.row*3;g<row.dataset.row*3+3;g++){
    const [stage,title,sub,,items,tag]=groups[g];
    const box=document.createElement('section');
    box.className='group';
    box.innerHTML='<button class="category" aria-haspopup="dialog"><b></b><span></span></button><button class="more" aria-haspopup="dialog"><span class="plus">＋</span><span class="total"></span></button>';
    const first=box.firstElementChild,last=box.lastElementChild;
    first.dataset.step=tag||stage.split('　')[0].replace('フリータイミング','').replace('ダメージステップ開始時','ダメステ開始').replace('バトルステップ待機','待機');
    first.firstChild.textContent=title;
    first.lastChild.textContent=sub;
    first.onclick=last.onclick=()=>openList(g);
    last.setAttribute('aria-label',title+'の解説と全カード');
    last.lastChild.textContent='全'+items.length+'枚';
    for(const item of items.slice(0,3)) last.before(cardButton(g,item));
    last.style.gridColumn='5';
    row.append(box);
  }
}
const destination=new URLSearchParams(location.search).get('example');
const saved=history.state?.damageTable;
if('scrollRestoration' in history) history.scrollRestoration='manual';
function remember(){
  const state={x:viewport.scrollLeft,y:viewport.scrollTop,scale,mode};
  history.replaceState({...history.state,damageTable:state},'');
  try {sessionStorage.setItem('gb-damage-420',JSON.stringify(state));} catch {}
}
function detailURL(id){
  const card=catalog[id];
  return card.qa?'./damage-step.html?v=420&example='+card.cid:'./?from=damage-step#card='+encodeURIComponent(card.name);
}
function openCard(group,[id,note]){
  hideTip();
  const card=catalog[id];
  byId('card-title').textContent=card.name;
  preview.querySelector('.when').textContent=stageName(group)+'　／　'+groups[group][1];
  byId('card-text').textContent=card.text;
  byId('env').textContent=card.env;
  byId('explanation').textContent=note;
  const link=byId('detail');
  link.href=detailURL(id);
  link.onclick=()=>{remember();preview.close();list.close();};
  link.setAttribute('aria-label',card.name+'の詳細を見る');
  const picture=byId('portrait');
  picture.replaceChildren(tile(id));
  if(card.image){
    const image=new Image();
    image.alt=card.name;
    image.onload=()=>{if(link.href===new URL(detailURL(id),location.href).href)picture.replaceChildren(image)};
    image.src=card.image;
  }
  const related=byId('related');
  related.replaceChildren();
  groups.forEach(([stage,title,,,items],k)=>{
    const other=items.find(item=>item[0]===id);
    if(!other||k===group||other[1]===note)return;
    const button=document.createElement('button');
    button.textContent=stage.split('　')[0]+'・'+title+' ›';
    button.onclick=()=>openCard(k,other);
    related.append(button);
  });
  if(related.childElementCount)related.prepend('ほかの掲載箇所');
  if(!preview.open)preview.showModal();
  preview.scrollTop=0;
}
function showSupplement(card){
  document.body.classList.add('standalone');
  info.hidden=false;
  document.title=card.name+'｜ダメージステップ表';
  info.querySelector('.return').onclick=()=>{
    if(document.referrer.split('?')[0]===location.origin+location.pathname)history.back();
    else location.replace('./damage-step.html?v=420&resume=1');
  };
  const article=info.querySelector('article');
  article.append(tile(catalog.indexOf(card)));
  function add(tag,text){const el=document.createElement(tag);el.textContent=text;article.append(el);}
  add('small','マスタールール２　／　ダメージステップ表');
  add('h1',card.name);add('h3','カードテキスト');add('p',card.text);
  add('h3','基本情報');add('p',card.description);
  add('h3','Ｑ　'+card.qa[0]);add('p','Ａ　'+card.qa[1]);
  const link=document.createElement('a');
  link.href='https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&request_locale=ja&cid='+card.cid;
  link.target='_blank';link.rel='noopener';link.textContent='公式カードデータベースで現行の情報を見る ↗';article.append(link);
}
const supplemental=catalog.find(card=>card.cid===Number(destination));
if(supplemental) showSupplement(supplemental);
const sheetWidth = 2002;
let mode = 'auto';
let scale = 1;

function fitWidth() {
  const pad = parseFloat(getComputedStyle(viewport).paddingLeft);
  return (viewport.clientWidth - pad * 2 - 3) / sheetWidth;
}
function setScale(value, center = true) {
  const x = (viewport.scrollLeft + viewport.clientWidth / 2) / scale;
  const y = (viewport.scrollTop + viewport.clientHeight / 2) / scale;
  scale = Math.min(2.5, Math.max(Math.min(.2,fitWidth(),(viewport.clientHeight-15)/sheet.offsetHeight), value));
  sheet.style.zoom = String(scale);
  byId('percent').textContent = Math.round(scale * 100) + '%';
  byId('plus').disabled = scale >= 2.5;
  byId('minus').disabled = scale <= Math.min(.2,fitWidth(),(viewport.clientHeight-15)/sheet.offsetHeight) + .001;
  byId('fit').setAttribute('aria-pressed',String(mode === 'fit'));
  if (center) {
    viewport.scrollLeft = x * scale - viewport.clientWidth / 2;
    viewport.scrollTop = y * scale - viewport.clientHeight / 2;
  }
}
function sizeToScreen() {
  if(mode === 'manual') return;
  const width = fitWidth();
  const normal = width >= .60 ? Math.min(1.16,width) : Math.min(.92,Math.max(.66,(viewport.clientWidth-18)/456));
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
byId('fit').onclick = () => {
  mode = mode === 'fit' ? 'auto' : 'fit';
  sizeToScreen();
  viewport.scrollTo(0,0);
};
byId('print').onclick = () => window.print();
function restoreReadingSize() {
  if(mode === 'fit' || scale < .56) {
    mode = 'auto';
    sizeToScreen();
  }
}
document.querySelectorAll('[data-jump]').forEach(button => {
  button.onclick = () => {
    restoreReadingSize();
    const target = byId(button.dataset.jump);
    document.querySelectorAll('nav [data-jump]').forEach(b=>b.classList.toggle('selected',b.dataset.jump===target.id));
    const top = target.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop - 7;
    viewport.scrollTo({top:Math.max(0,top),left:0});
    target.animate([{backgroundColor:'#ffd479'},{backgroundColor:getComputedStyle(target).backgroundColor}],{duration:650});
  };
});
document.querySelectorAll('[data-col]').forEach(button => {
  button.onclick = () => {
    restoreReadingSize();
    viewport.scrollLeft = Number(button.dataset.col) * scale;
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
   const dx=Math.abs(Math.min(limit,Number(btn.dataset.col)*scale)-viewport.scrollLeft);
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
  if(event.touches.length!==2)return;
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
}
function restore(){
  if(supplemental)return;
  let state=history.state?.damageTable||saved;
  if(!state&&new URLSearchParams(location.search).has('resume')){
    try{state=JSON.parse(sessionStorage.getItem('gb-damage-420'));}catch{}
  }
  if(!state||!Number.isFinite(state.scale)){openStage();return;}
  mode=state.mode;
  setScale(state.scale,false);
  viewport.scrollTo(state.x,state.y);
}
window.addEventListener('pageshow',()=>requestAnimationFrame(restore));
window.addEventListener('hashchange',openStage);
