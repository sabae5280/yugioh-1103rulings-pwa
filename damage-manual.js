'use strict';
(()=>{
const $=byId, all=(selector,root=document)=>[...root.querySelectorAll(selector)];
function el(tag,txt,cls){
 const n=document.createElement(tag);
 if(txt!==undefined)n.textContent=txt;
 if(cls)n.className=cls;
 return n;
}
function action(label,fn,cls){const b=el('button',label,cls);b.onclick=fn;return b;}
const phaseTitles=['Ⓢ スタートステップ','⓪ バトルステップ・待機','⓪－ⅰ 攻撃宣言時','⓪－ⅱ 攻撃宣言後','① ダメージステップ開始時','② ダメージ計算前','③ ダメージ計算時','④ ダメージ計算後','⑤ 戦闘結果解決時','⑥ ダメージステップ終了時','Ｅ エンドステップ'];
const phases=[1,2,2,2,2,3,4,5,5,5,6,6,6,6,6,7,7,7,7,7,0,0,8,9,9,9,10];
const jumpers=all('[data-jump]'), heads=sheet.querySelector('.columns');
const grids=all('.grid',sheet), rows=all('.groups[data-row]',sheet);
const timingNames=['攻撃の選択','攻撃条件・永続効果','誘発効果','TPの発動例','NTPの発動例','フリータイミング','表にする前','リバース','攻守の変動','計算前の最終確認','ⅰ 効果処理','ⅱ 攻守確定','ⅲ ダメージ確定','ⅳ ダメージ発生','ⅴ 戦闘破壊確定','身代わりなど','ダメージを与えた時','ダメージを受けた時など','戦闘を行った後','自壊・連続攻撃など','開始直後','最初の攻撃宣言前','リバース・戦闘後','戦闘破壊','関連する効果','終了時の確認','交代・破壊など'];
const names=['Ⓢ','⓪','⓪－ⅰ','⓪－ⅱ','①','②','③','④','⑤','⑥','Ｅ'];
const abc=['A','B'];
const category={
 W:['強制①','強制の誘発効果',1],V:['任意②','任意の誘発効果',2],H:['手札③','任意の誘発効果',3],
 Q:['即時③','誘発即時効果',3],J:['手札③','誘発即時効果',3],G:['墓地③','誘発即時効果',3],
 R:['応答③','誘発即時効果',3],K:['強制①','強制の誘発即時効果',1],T:['罠③','罠カードの発動',3],
 M:['速攻③','速攻魔法',3],S:['速攻③','速攻魔法',3],C:['罠③','カウンター罠',3],
 L:['罠③','罠の発動・墓地の効果',3],I:['罠③','罠の効果の発動',3],
 B:['強制①','必ず発動する効果',1],F:['任意②','任意に発動する効果',2],
 P:['永続','永続効果'],A:['適用','効果の適用'],D:['適用','発動済みの効果の適用'],
 X:['確認','条件の確認'],Y:['表に','リバースの確認・発動は⑤'],Z:['決定','身代わりの決定'],
 U:['身代り','身代わりの処理'],O:['処理','効果の処理']
};
const hitList=catalog.map(()=>[]);
groups.forEach((group,k)=>group[4].forEach(([id])=>hitList[id].push(k)));
const itemFor=(k,id)=>groups[k][4].find(t=>t[0]===id);
const typeFor=(k,id)=>occurrenceInfo[k][id][0];
const isResponse=t=>'RCKS'.includes(t);
const passive=t=>!category[t][2];
const shortRange=k=>['①～③－ⅰ','Ⓢ～②・Ｅ','直接チェーン','直接チェーン','新たに誘発','Ⓢ・⓪・Ｅ'][k-81];
function timing(k,id){
 if(k===25||k===26)return [106,110].includes(id)?'①～③－ⅰ':id===108?'②':'①～②';
 if(k>=81)return shortRange(k);
 const r=Math.floor(k/3);
 return phases[r]===6?'③－'+['ⅰ','ⅱ','ⅲ','ⅳ','ⅴ'][r-10]:names[phases[r]];
}
let active=0,activeRow=20,pin,scheduled=false;
const rect=node=>node.getBoundingClientRect();
const topMargin=()=>rect(viewport).top+rect(heads).height;
const rowNum=r=>+r.dataset.row;
const rowByNum=n=>rows.find(r=>rowNum(r)===n);
const rewind=$('rewind');
const points=[...rows,rewind].sort((a,b)=>rect(a).top-rect(b).top);
function refresh(){
 scheduled=false;
 const y=topMargin()+Math.max(4,scale*10);
 if(pin && Math.abs(pin.y-viewport.scrollTop)>2)pin=null;
 let node=points[0];
 for(const p of points){if(rect(p).top<=y)node=p;else break;}
 if(!pin && viewport.scrollTop>2 && viewport.scrollHeight-viewport.clientHeight-viewport.scrollTop<2)node=points.at(-1);
 const r=pin?.row??(node===rewind?-1:rowNum(node));
 activeRow=r;
 active=r<0?3:phases[r];
 // As the end of a merged range approaches, keep its examples within the last row.
 for(const rail of rails){
   const available=(rect(rail.parentNode).bottom-topMargin())/scale;
   const k=+rail.querySelector('.stack').dataset.group;
   rail.classList.toggle('compact',available<[330,520,520,760][k-81]);
 }
 const here=$('here');
 let txt=phaseTitles[active]+'　／　'+(r<0?'巻き戻し':timingNames[r]);
 if(mode==='fit')txt='全体表示　／　Ⓢ ～ Ｅ';
 if(here.textContent!==txt)here.textContent=txt;
 jumpers.forEach((b,i)=>{
   const on=i===active && mode!=='fit';
   b.classList.toggle('selected',on);
   if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh);}}
window.manualJump=id=>{
 const phase=jumpers.findIndex(b=>b.dataset.jump===id);
 pin={row:rowNum(rows.find(r=>phases[rowNum(r)]===phase)),y:viewport.scrollTop};
 refresh();
};
viewport.addEventListener('scroll',schedule,{passive:true});
new ResizeObserver(()=>{schedule();updateCol()}).observe(sheet);
window.addEventListener('resize',schedule);
window.addEventListener('pageshow',schedule);
$('fit').addEventListener('click',()=>{pin=null;schedule()});
const rails=all('.rail',sheet);
for(const side of rails){
 const k=+side.querySelector('.stack').dataset.group;
 const link=action(['① ～ ③－ⅰ','Ⓢ ～ ②','① ～ ⑥','① ～ ⑥'][k-81]+'　一覧 ›',()=>openList(k),'railHead');
 link.setAttribute('aria-label',groups[k][1]+'の発動範囲と一覧');
 side.prepend(link);
}
const rangeSets=[
 ['① ～ ③－ⅰ　ダメステ限定',81,'③－ⅰでは最初のチェーンまで。'],
 ['Ⓢ ～ ②・Ｅ　攻守変動の魔法・罠',82,'ダメージステップ中は原則として②まで。計算時の指定があるカードは③－ⅰの欄を参照してください。'],
 ['カウンター罠',83,'発動条件を満たした場合、該当する発動に直接チェーンします。'],
 ['無効系の誘発即時効果',84,'カウンター罠にはチェーンできません。'],
 ['追加の誘発効果',85,'一連の処理後に発動条件を確認します。']
];
$('ranges').onclick=()=>{
 const body=$('rangeInfo');body.replaceChildren();
 $('rangeHelp').querySelector('.when').textContent=mode==='fit'?'各カードの発動条件に従います':$('here').textContent;
 for(const [label,k,note] of rangeSets){
  const recommended=mode!=='fit'&&(k===81?activeRow>=6&&activeRow<=10:k===82?active<=5||active===10:false);
  body.append(action(label+'　›',()=>k===85?modal($('trigger')):openList(k),recommended?'rangeActive':''),el('p',note));
 }
 for(const [k,p] of [[52,7],[67,8],[71,9]]){
  if(active===p||mode==='fit')body.append(action(names[p]+'　'+groups[k][1]+' ›',()=>openList(k)));
 }
 modal($('rangeHelp'));
};
const callAfter=()=>modal($('trigger'));
$('after').querySelector('.moreHelp').onclick=callAfter;
grids.forEach((grid,i)=>{
 const gridRows=all('.groups',grid);
 all('.mark',grid).forEach((m,index)=>{
  const pos=(parseInt(m.parentElement.style.gridArea)||index+1)-1;
  const r=gridRows[pos]?rowNum(gridRows[pos]):-1;
  const none=r===-1||r>=11&&r<=14;
  const yes=m.classList.contains('yes');
  const label=none?'発動機会なし':yes?'任意に次のチェーンを組める':'任意には次のチェーンを組めない';
  const special=r===-1?'攻撃対象を選び直す際、攻撃宣言をやり直すことはありません。':none?'③－ⅱ～ⅴは、攻守やダメージ、戦闘破壊を確定する手順です。各行の処理後に、任意に新たなチェーンを組む機会はありません。':m.title;
  if(none){m.className='mark neither';m.textContent='―';}
  m.title=label;m.setAttribute('aria-label','処理後　'+label);
  m.onclick=()=>{
   $('afterTitle').textContent=m.textContent+'　'+label;
   $('after').querySelector('.when').textContent=r<0?'巻き戻し':phaseTitles[phases[r]]+' ／ '+timingNames[r];
   const box=$('afterInfo');box.replaceChildren();
   if(special!==label)box.append(el('p',special.replace(/([^。])$/,'$1。')));
   if(r>=1&&r<=4)box.append(el('p','「攻撃宣言時」に発動できるのは最初のチェーンまでです。その処理後は⓪－ⅱに進みます。'));
   if(r===10)box.append(el('p','《オネスト》などを③－ⅰに発動する場合も、このチェーンに加える必要があります。'));
   if(r>=15&&r<=19)box.append(el('p','④の５行は同じタイミングです。行ごとに別々のチェーンを組むことはできません。'));
   box.append(el('p','処理中に新たに発動条件を満たした誘発効果は、この記号にかかわらず、一連の処理後に発動できるかを確認します。','callout'));modal($('after'));
  };
 });
});
window.addArtLabel=button=>{
 const k=+button.dataset.group,id=+button.dataset.card;
 const code=typeFor(k,id),[badge,kind,p]=category[code];
 button.dataset.badge=badge;
 button.dataset.priority=p||0;
 if(rulingFlags[id])button.classList.add('flagged');
 button.setAttribute('aria-label','《'+catalog[id].name+'》 '+kind+(p?' 優先度'+p:'')+(rulingFlags[id]?' 裁定補足あり':'')+'の処理と補足');
};
all('.art,.entry[data-card]').forEach(window.addArtLabel);
function closeDialogs(){for(const d of all('dialog[open]').reverse())d.close();}
window.decoratePreview=(k,id)=>{
 const [code,loc,parts]=occurrenceInfo[k][id], [,type,p]=category[code];
 const tags=[timing(k,id),type];
 if(id===240)tags.push(k===59?'1209・1402':'1103');
 if(p)tags.push('優先度 '+p,loc,isResponse(code)?'直接チェーン':'チェーンを作る');
 else tags.push('チェーンを作らない');
 $('effectTags').replaceChildren(...tags.filter(Boolean).map(t=>el('span',t)));
 const card=catalog[id],text=$('card-text');text.replaceChildren();
 let n=0;
 for(const part of card.text.split(/([^。\n]+[。]?)/g)){
   if(!part)continue;
   if(/^([。\n]+)$/.test(part))text.append(part);
   else{
     if(!parts||parts.includes(String(n)))text.append(el('mark',part));
     else text.append(part);
     n++;
   }
 }
 const notes=$('notices');notes.replaceChildren();
 if(isResponse(code)){
   notes.append(el('p','該当する発動に直接チェーンします。優先度の数字だけで発動順は決まりません。','responseNote'));
 }
 if(code==='Y')notes.append(el('p','ここでは表側表示にします。リバースした場合の効果を発動するのは⑤です。','responseNote'));
 for(const [name,detail] of rulingFlags[id]||[]){
   const d=el('details');d.append(el('summary',name),el('p',detail));notes.append(d);
 }
 $('locate').onclick=()=>{closeDialogs();setSelection(chosen.includes(id)?chosen:[id]);goTo(k,id)};
 $('versus').onclick=()=>{closeDialogs();pick([id])};
};
// Distinguish a new activation from a condition check or application of an earlier effect.
const flow=[0,1,2,3,4,5,6,7,8,9,10],free=[0,1,2,3,10];
function positions(k,id){
 if(k===81)return [4,5,6];
 if(k===82)return [...free,4,5];
 if(k>=83&&k<=85)return flow;
 if(k===86)return free;
 if(k===25||k===26)return [106,110].includes(id)?[4,5,6]:id===108?[5]:[4,5];
 return [phases[Math.floor(k/3)]];
}
function matrixFor(id){
 const data=flow.map(()=>new Set());
 for(const k of hitList[id]){
  const code=typeFor(k,id);
  for(const i of positions(k,id)){
   const label=k===85?'誘発':isResponse(code)?'応答':passive(code)?'適用等':'発動';
   let which='';
   if(i===6&&k!==85)which=k===81||k===25?'ⅰ':k<81?timing(k,id).split('－')[1]:'';
   data[i].add(label+(which?' '+which:''));
  }
 }
 if(freeids.includes(id))for(const i of free)data[i].add('発動');
 if(id===240){data[7]=new Set(['発動（1209・1402）']);data[9]=new Set(['発動（1103）']);}
 if(id===337)data[9]=new Set(['発動（1402）']);
 return data.map(labels=>[...labels].join('・'));
}
const cardsIndex=catalog.map((c,i)=>({id:i,keys:[c.name,...(chartReadings[i]||[])].flat().filter(Boolean).map(normalize)}));
function normalize(value){
 return String(value).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96)).replace(/[\s・《》.－‐−―、'’!-]/gu,'');
}
function locateNode(k,id){
 if(k===86)return sheet.querySelector('.fc');
 return sheet.querySelector('.art[data-group="'+k+'"][data-card="'+id+'"]')||
 sheet.querySelector('.group[data-group="'+k+'"] .more, .stack[data-group="'+k+'"] .more');
}
function jumpNode(node,phase){
 if(!node)return;
 restoreReadingSize();
 const target=phase===undefined?node:$(jumpers[phase].dataset.jump);
 const v=rect(viewport),r=rect(target);
 const offset=phase===undefined?Math.max(0,(v.height-rect(heads).height-r.height)*.38):0;
 viewport.scrollTop+=r.top-topMargin()-offset-2;
 if(phase!==undefined)refresh();
 const x=rect(node);
 viewport.scrollLeft+=x.left+x.width/2-v.left-v.width/2;
 const row=node.closest('[data-row]');
 pin=phase!==undefined?{row:rowNum(rows.find(r=>phases[rowNum(r)]===phase)),y:viewport.scrollTop}:
  row?{row:rowNum(row),y:viewport.scrollTop}:null;
 refresh();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{outline:'7px solid #fcba33'},{outline:'3px solid transparent'}],{duration:950});
}
let chosen=[],occurrences=[],cursor=-1;
function goTo(k,id){
 closeDialogs();
 cursor=occurrences.findIndex(a=>a.k===k&&a.id===id);
 const place=locateNode(k,id);
 const phase=k>=81?[4,5,4,4,7,0][k-81]:undefined;
 jumpNode(place,phase);
 if(k===86){place.click();const icon=$('freeart').children[freeids.indexOf(id)];icon?.focus();}
 else if(!place||place.classList.contains('more')||rect(place).top<topMargin()-2||rect(place).bottom>rect(viewport).bottom){
  openList(k);
  const hit=list.querySelector('[data-card="'+id+'"]');
  hit?.classList.add('located');hit?.focus();
 }
}
function nextResult(){
 if(!occurrences.length)return;
 const a=occurrences[(cursor+1)%occurrences.length];goTo(a.k,a.id);
}
const hitClass=i=>i===0?'hitA':'hitB';
function resetHits(){
 for(const n of all('.tempHit',sheet))n.remove();
 for(const n of all('.hitA,.hitB,.hideHit,.rowA,.rowB,.lit',sheet))n.classList.remove('hitA','hitB','hideHit','rowA','rowB','lit');
 for(const n of $('freeart').children)n.classList.remove('hitA','hitB');
}
function paint(id,i){
 const cls=hitClass(i);
 for(const k of hitList[id]){
   const holder=sheet.querySelector('.group[data-group="'+k+'"], .stack[data-group="'+k+'"]');
   holder?.classList.add('lit');
   let n=locateNode(k,id);
   if(n?.classList.contains('more') && holder?.classList.contains('group')){
     const old=all('.art',holder).reverse().find(b=>!chosen.includes(+b.dataset.card)&&!b.classList.contains('hideHit'));
     if(old){
       old.classList.add('hideHit');
       n=cardButton(k,itemFor(k,id));n.classList.add('tempHit');n.title=catalog[id].name;old.before(n);
     }
   }
   n?.classList.add(cls);
   if(k<81)rowByNum(Math.floor(k/3)).classList.add(i?'rowB':'rowA');
   if(k===81||k===82||k===25||k===26){
    for(const row of rows){
     const nr=rowNum(row);
     if(positions(k,id).includes(phases[nr])&&(nr<11||nr>14))row.classList.add(i?'rowB':'rowA');
    }
   }
 }
 if(freeids.includes(id)){
   for(const button of all('.fc',sheet))button.classList.add(cls);
   $('freeart').children[freeids.indexOf(id)].classList.add(cls);
 }
}
function setSelection(ids){
 resetHits();
 chosen=ids.slice(0,2);cursor=-1;
 occurrences=chosen.flatMap(id=>hitList[id].map(k=>({id,k})));
 sheet.classList.toggle('filtering',!!chosen.length);
 $('selectedCards').hidden=!chosen.length;
 $('nextHit').hidden=occurrences.length<=1;
 const summary=$('showMatches');summary.replaceChildren();
 chosen.forEach((id,i)=>{
   paint(id,i);
   summary.append(el('span',(chosen.length===2?abc[i]+'　':'')+catalog[id].name,i?'labelB':'labelA'));
 });
 if(chosen.length===1){
   const id=chosen[0];
   const phasesShown=[...new Set(hitList[id].map(k=>timing(k,id)))];
   const range=phasesShown.join('・');
   summary.append(el('small',range.length<=12?range:phasesShown.length+'箇所'));
 }
 summary.append(' ›');
}
window.savedCards=()=>chosen;
window.restoreSelection=ids=>setSelection(Array.isArray(ids)?ids.filter(id=>Number.isInteger(id)&&catalog[id]):[]);
window.initialCard=()=>{
 const name=new URLSearchParams(location.search).get('card');
 if(!name)return false;
 const id=catalog.findIndex(c=>c.name===name);
 if(id<0)return false;
 setSelection([id]);nextResult();return true;
};
$('nextHit').onclick=nextResult;
$('clearSearch').onclick=()=>setSelection([]);
let compareMode=false,first;
function pick(initial=null){
 compareMode=Array.isArray(initial);first=initial?.[0];
 $('finderTitle').textContent=compareMode?first===undefined?'比較する１枚目を選択':'比較する２枚目を選択':'カード検索';
 const slots=$('searchSlots');slots.replaceChildren();
 if(first!==undefined)slots.append(action('Ａ　'+catalog[first].name+'　×',()=>pick([]),'labelA'));
 $('query').value='';renderResults();modal($('finder'));$('query').focus();
}
$('find').onclick=()=>pick();
$('compare').onclick=()=>pick(chosen.slice(0,1));
$('query').oninput=renderResults;
$('query').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing&&$('results').childElementCount===1)$('results').firstChild.click();
};
function renderResults(){
 const s=normalize($('query').value),defaultOrder=[139,119,3,140,133,137];
 const scored=cardsIndex.filter(x=>x.id!==first).map(({id,keys})=>{
   const rank=s?Math.min(...keys.map(t=>t===s?0:t.startsWith(s)?1:t.includes(s)?2:3)):defaultOrder.includes(id)?0:1;
   return {rank,id};
 }).filter(x=>x.rank<3).sort((a,b)=>a.rank-b.rank||(s?0:defaultOrder.indexOf(a.id)-defaultOrder.indexOf(b.id))||catalog[a.id].name.localeCompare(catalog[b.id].name,'ja'));
 $('quantity').textContent=scored.length?scored.length+'枚　／　全'+catalog.length+'枚':'該当するカードがありません。カード名の一部でも検索できます。';
 const results=$('results');results.replaceChildren();
 let offset=0;
 function more(){
   for(const {id} of scored.slice(offset,offset+40)){
    const b=action('',()=>{
      if(compareMode&&first===undefined){pick([id]);return;}
      $('finder').close();
      setSelection(compareMode?[first,id]:[id]);
      if(compareMode)showMatches();else nextResult();
    },'result');
    const text=el('span');text.append(el('b',catalog[id].name),el('small',[...new Set(hitList[id].map(k=>timing(k,id)))].join(' ／ ')));
    b.append(tile(id),text,'›');results.append(b);
   }
   offset+=40;
   if(offset<scored.length)results.append(action('さらに表示　＋',e=>{e.currentTarget.remove();more()},'expandResults'));
 }
 more();
}
function goPhase(i){
 closeDialogs();
 jumpers[i].click();
}
function showMatches(){
 if(!chosen.length)return;
 const pair=chosen.length>1,body=$('comparison');body.replaceChildren();
 $('matchesTitle').textContent=pair?'２枚の掲載タイミング':'掲載タイミング';
 const cards=el('div',undefined,'compareHeads');
 chosen.forEach((id,i)=>{
   const b=action('',()=>{const k=hitList[id][0];openCard(k,itemFor(k,id));},i?'labelB':'labelA');
   b.append(tile(id),el('span',abc[i]+'　'+catalog[id].name));cards.append(b);
 });
 body.append(cards);
 const table=el('div',undefined,'matrix');
 const sets=chosen.map(matrixFor);
 flow.forEach(i=>{
  const sides=sets.map(data=>data[i]);
  const common=pair&&sides.every(Boolean);
  const row=action('',()=>goPhase(i),'matrixRow'+(pair?' pair':'')+(common?' overlap':''));
  row.append(el('span',phaseTitles[i]+' ›'));
  sides.forEach((t,j)=>row.append(el('b',t||'―',t?j?'labelB':'labelA':'empty')));
  table.append(row);
 });
 body.append(table,el('p',(pair?'緑の行は両方のカードを掲載しているステップです。同じ行でも、発動条件や処理の順番は異なる場合があります。':'')+'「応答」は直接チェーンする例、「適用等」は発動を伴わない処理です。―はこの表に掲載例がないことを示します。','guide'));
 chosen.forEach((id,i)=>{
   body.append(el('h3',abc[i]+'　'+catalog[id].name,i?'labelB':'labelA'));
   for(const k of hitList[id]){
     const line=el('div',undefined,'occur');
     line.append(action(timing(k,id)+'　'+groups[k][1]+' ›',()=>openCard(k,itemFor(k,id))),action('位置へ',()=>goTo(k,id)));
     body.append(line);
   }
   if(rulingFlags[id])body.append(el('p',rulingFlags[id].map(t=>t[0]).join('・'),'noteFlag'));
 });
 body.append(action(pair?'比較するカードを変更':'２枚目を選んで比較',()=>{$('matches').close();pick(pair?[]:chosen)},'changeCards'));
 modal($('matches'));
}
$('showMatches').onclick=showMatches;
refresh();
})();
