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
const phaseTitles=['Ⓢ スタートステップ','⓪ バトルステップ・待機','⓪－ⅰ 攻撃宣言時','⓪－ⅱ 攻撃宣言後','① ダメージステップ開始時','② ダメージ計算前','③ ダメージ計算時','④ ダメージ計算後','⑤ 戦闘結果解決時','⑥ ダメージステップ終了時','⑦ エンドステップ'];
const phases=[1,2,2,2,2,3,4,5,5,5,6,6,6,6,6,7,7,7,7,7,0,0,8,9,9,9,10];
const phaseShortcuts=all('.phaseStrip [data-jump]');
const jumpers=all('nav [data-jump]'), heads=sheet.querySelector('.columns');
const grids=all('.grid',sheet), rows=all('.groups[data-row]',sheet);
const timingNames=['攻撃宣言前の選択','攻撃条件・永続効果','誘発効果','TPの発動例','NTPの発動例','フリータイミング','表にする前','ⅰ 表側表示にする','ⅰ 攻撃力の変動','ⅱ 計算前フリータイミング','ⅰ 効果処理','ⅱ 攻守確定','ⅲ ダメージ確定','ⅳ ダメージ発生','ⅴ 戦闘破壊確定','制限・発動フラグ・身代わり','ダメージを与えた時','ダメージを受けた時など','戦闘を行った後','自壊・連続攻撃など','開始直後','最初の攻撃宣言前','リバース・戦闘後','破壊した側','破壊された側','身代わり・行き先など','交代・破壊など'];
const names=['Ⓢ','⓪','⓪－ⅰ','⓪－ⅱ','①','②','③','④','⑤','⑥','⑦'];
const category={
 W:['強制①','強制の誘発効果',1],V:['任意②','任意の誘発効果',2],H:['手札③','任意の誘発効果',3],
 Q:['即時③','誘発即時効果',3],J:['手札③','誘発即時効果',3],G:['墓地③','誘発即時効果',3],
 R:['応答③','誘発即時効果',3],K:['強制即時','強制の誘発即時効果'],T:['罠③','罠カードの発動',3],
 M:['速攻③','速攻魔法',3],S:['速攻③','速攻魔法',3],C:['罠③','カウンター罠',3],
 L:['罠③','罠の発動・墓地の効果',3],I:['罠③','罠の効果の発動',3],
 B:['強制①','必ず発動する効果',1],F:['任意②','任意に発動する効果',2],
 P:['永続','永続効果'],A:['適用','効果の適用'],D:['適用','発動済みの効果の適用'],
 N:['他','分類されない効果'],
 X:['確認','条件の確認'],Y:['表に','リバースの確認・発動は⑤'],Z:['決定','身代わりの決定'],
 U:['身代り','身代わりの処理'],O:['処理','効果の処理']
};
const hitList=catalog.map(()=>[]);
const sequenceHits=new Map();
// Match the chart's reading order even when a new category was appended later.
const displayOrder=rows.flatMap(row=>rowGroups[row.dataset.row]);
for(const k of [...displayOrder,...groups.map((_,k)=>k).filter(k=>!groupRows.has(k))]){
 for(const [id] of groups[k][4])hitList[id].push(k);
}
const itemFor=(k,id)=>groups[k][4].find(t=>t[0]===id);
// Caption the effect used here. The same monster may have several different effects.
const typeFor=(k,id)=>k===5&&id===249?'N':occurrenceInfo[k][id][0];
const effectCaptions={W:'誘：強制',V:'誘：任意',H:'誘：任意',K:'即時：強制',B:'強制',F:'任意'};
function effectCaption(code){
 const label=el('span',effectCaptions[code],'effectCaption');
 label.dataset.effect=code;
 label.setAttribute('aria-hidden','true');
 return label;
}
const isResponse=t=>'RCKS'.includes(t);
const shortRange=k=>['①～③－ⅰ','Ⓢ～②・⑦','直接チェーン','直接チェーン','新たに誘発','Ⓢ・⓪・⑦'][k-81];
function timing(k,id){
 if(sequenceHits.has(k))return sequenceHits.get(k).at+' 追加誘発';
 if(k===93)return '①～③－ⅰ';
 if(k===25||k===26)return [106,110].includes(id)?'①～③－ⅰ':id===108?'②':'①～②';
 if(!groupRows.has(k))return shortRange(k);
 const r=groupRows.get(k);
 if(r===7||r===8)return '②－ⅰ';
 if(r===9)return '②－ⅱ';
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
   if(k!==81)rail.classList.toggle('compact',available<[950,1160,1010][k-82]);
 }
 const here=$('here');
 const inOverview=rect(sheet).top>rect(viewport).top+2;
 let txt=phaseTitles[active]+'　／　'+(r<0?'巻き戻し':timingNames[r]);
 if(matchMedia('(max-width: 820px)').matches)txt=phaseTitles[active];
 if(matchMedia('(max-width: 620px)').matches)txt=names[active];
 if(mode==='fit')txt='全体表示';
 if(inOverview)txt=matchMedia('(max-width: 620px)').matches?'':'効果処理の原則';
 if(here.textContent!==txt)here.textContent=txt;
 jumpers.forEach((b,i)=>{
   const on=i===active && mode!=='fit' && !inOverview;
   b.classList.toggle('selected',on);
   if(i>=4 && i<=9){
     const control=phaseShortcuts[i-4];
     if(on)control.setAttribute('aria-current','step');else control.removeAttribute('aria-current');
   }
   if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh);}}
// Several timings share the same maximum scroll offset near the end of the chart.
window.savedRow=()=>pin?.row;
window.restoreRow=row=>{
 if(rowByNum(row)){
   pin={row,y:viewport.scrollTop};
   refresh();
 }
};
window.manualJump=id=>{
 const phase=jumpers.findIndex(b=>b.dataset.jump===id);
 pin={row:rowNum(rows.find(r=>phases[rowNum(r)]===phase)),y:viewport.scrollTop};
 refresh();
};
viewport.addEventListener('scroll',schedule,{passive:true});
new ResizeObserver(()=>{schedule();updateCol()}).observe(sheet);
window.addEventListener('resize',schedule);
new ResizeObserver(schedule).observe(overview);
window.addEventListener('pageshow',schedule);
$('fit').addEventListener('click',()=>{pin=null;schedule()});
const rails=all('.rail',sheet);
for(const side of rails){
 const k=+side.querySelector('.stack').dataset.group;
 const link=action(['① ～ ③－ⅰ','Ⓢ ～ ②－ⅱ','① ～ ⑥','① ～ ⑥'][k-81]+'　一覧 ›',()=>openList(k),'railHead');
 link.setAttribute('aria-label',groups[k][1]+'の発動範囲と一覧');
 side.prepend(link);
}
const rangeSets=[
 ['① ～ ③－ⅰ　手札の誘発即時効果',81,'③－ⅰでは最初のチェーンまで。'],
 ['③－ⅰを指定する手札の誘発即時効果',31,'《クリボー》などはダメージ計算時に発動します。'],
 ['Ⓢ ～ ②・⑦　攻守変動の魔法・罠',82,'ダメージステップ中は原則として②－ⅱまで。計算時の指定があるカードは③－ⅰの欄を参照してください。'],
 ['カウンター罠',83,'発動条件を満たした場合、該当する発動に直接チェーンします。'],
 ['無効系の誘発即時効果',84,'カウンター罠にはチェーンできません。'],
 ['追加の誘発効果',85,'一連の処理後に、発動条件を満たした効果で新たなチェーンを組みます。']
];
$('ranges').onclick=()=>{
 const body=$('rangeInfo');body.replaceChildren();
 const general=mode==='fit'||rect(sheet).top>rect(viewport).top+2;
 $('rangeHelp').querySelector('.when').textContent=general?'各カードの発動条件に従います':phaseTitles[active];
 for(const [label,k,note] of rangeSets){
  const recommended=!general&&(k===81?activeRow>=6&&activeRow<=10:k===82?active<=5||active===10:k===31&&activeRow===10);
  body.append(action(label+'　›',()=>k===85?modal($('trigger')):openList(k),recommended?'rangeActive':''),el('p',note));
 }
 for(const [k,p] of [[43,6],[46,6],[45,7],[94,7],[95,7],[52,7],[67,8],[69,9],[70,9],[96,9],[98,9],[71,9]]){
  if(active===p||general)body.append(action(names[p]+'　'+groups[k][1]+' ›',()=>openList(k)));
 }
 modal($('rangeHelp'));
};
const callAfter=()=>modal($('trigger'));
$('after').querySelector('.moreHelp').onclick=callAfter;
grids.forEach((grid,i)=>{
 // Extra explanation rows do not have a card group or a timing number.
 const rowAtLine=new Map(all('.groups',grid).map((row,n)=>[parseInt(row.style.gridArea)||n+1,rowNum(row)]));
 all('.mark',grid).forEach((m,index)=>{
  const line=parseInt(m.parentElement.style.gridArea)||index+1;
  const r=rowAtLine.get(line)??-1;
  const none=r===1||r>=11&&r<=14;
  const yes=m.classList.contains('yes');
  const label=none?'発動機会なし':yes?'任意に次のチェーンを組める':'任意には次のチェーンを組めない';
  const special=r===-1?'この○は、巻き戻しの原因となったチェーンの処理後、攻撃対象を選び直す前の発動機会です。特殊召喚が最後の処理なら《激流葬》なども発動できます。誘発効果などを発動した場合は、そのチェーンの処理後にも発動の機会があります。双方が続けて優先権を放棄し、攻撃を続けられる場合に巻き戻します。':r===1?m.title:none?'③－ⅱ～ⅴは、攻守やダメージ、戦闘破壊を確定する手順です。各行の処理後に、任意に新たなチェーンを組む機会はありません。':m.title;
  if(none){m.className='mark neither';m.textContent='―';}
  m.title=label;m.setAttribute('aria-label','処理後　'+label);
  m.onclick=()=>{
   $('afterTitle').textContent=m.textContent+'　'+label;
   $('after').querySelector('.when').textContent=r<0?'巻き戻し':phaseTitles[phases[r]]+' ／ '+timingNames[r];
   const box=$('afterInfo');box.replaceChildren();
   if(special!==label)box.append(el('p',special.replace(/([^。])$/,'$1。')));
   if(r>=1&&r<=4)box.append(el('p','「攻撃宣言時」に発動できるのは最初のチェーンまでです。その後も攻撃が続くなら、⓪－ⅱで新たなチェーンを組めます。'));
   if(r===10)box.append(el('p','《オネスト》などを③－ⅰに発動する場合も、このチェーンに加える必要があります。'));
   if(r===14)box.append(el('p','任意の身代わりは③－ⅴで適用を宣言し、強制の身代わりは条件を満たせば必ず適用します。実際の処理はグループAが④の冒頭、グループBが⑥の冒頭です。'));
   if(r===26)box.append(el('p',groups[78][3]),action('「剣闘獣」の交代例　›',()=>openList(78)));
   if(r===25)box.append(el('p','⑥の冒頭にグループBの身代わりを処理します。同時に条件を満たした誘発効果は１つのチェーンに組みます。'));
   if(r>=15&&r<=19)box.append(el('p','④の冒頭にグループAの身代わりを処理し、適用中の永続罠を確認します。発動フラグの確認もチェーンブロックを作りません。同時に条件を満たした効果を行ごとに分けて発動することはできません。'));
   box.append(el('p','処理中に新たに発動条件を満たした誘発効果は、この記号にかかわらず、一連の処理後に新たなチェーンブロックを組んで発動します。任意効果は発動できる場合に限ります。','callout'));modal($('after'));
  };
 });
});
const equipEffects=new Set([36,70,83,104,123,148,164,184,188,200,202,203,245,331,332]);
function artMarks(k,id){
 const code=typeFor(k,id),location=occurrenceInfo[k][id][1],marks=[];
 if('QRKJG'.includes(code))marks.push('quick');
 if(code==='P')marks.push('continuous');
 if(code==='N')marks.push('other');
 if(code==='D')marks.push('lingering');
 if('ZU'.includes(code))marks.push('replace');
 if(k===73||equipEffects.has(id)||['ダブルツールD＆C','パワー・ツール・ドラゴン'].includes(catalog[id].name))marks.push('equip');
 if(location==='手札')marks.push('hand');
 if(location.includes('墓地'))marks.push('grave');
 if(window.damageFlagsFor(k,id).length||k===91||catalog[id].proof)marks.push('note');
 return marks;
}
const legendImages=new Map(all('#effectLegend img').map(img=>[img.dataset.icon,img]));
window.addArtLabel=button=>{
 const k=+button.dataset.group,id=+button.dataset.card;
 const code=typeFor(k,id),[badge,kind,p]=category[code];
 button.dataset.badge=badge;
 if(code!=='K')button.dataset.priority=p||0;
 if(effectCaptions[code])button.append(effectCaption(code));
 const marks=artMarks(k,id);
 if(marks.length){
   const strip=el('span',undefined,'artMarks');
   strip.setAttribute('aria-hidden','true');
   for(const mark of marks){
     const icon=legendImages.get(mark);
     if(icon)strip.append(icon.cloneNode());
   }
   button.append(strip);
 }
 button.setAttribute('aria-label','《'+catalog[id].name+'》 '+kind+(p?' 優先度'+p:'')+marks.filter(m=>['hand','grave','equip','note'].includes(m)).map(m=>'・'+legendImages.get(m).alt).join('')+'の処理と補足');
};
all('.art,.entry[data-card]').forEach(window.addArtLabel);
function closeDialogs(){for(const d of all('dialog[open]').reverse())d.close();}
window.decoratePreview=(k,id)=>{
 const [,loc,parts]=occurrenceInfo[k][id],code=typeFor(k,id),[,type,p]=category[code];
 // A loaded scan can replace the portrait asynchronously, so keep the caption beside it.
 $('detail').querySelector('.effectCaption')?.remove();
 if(effectCaptions[code])$('portrait').after(effectCaption(code));
 const tags=new Set([timing(k,id),type]);
 if(p)tags.add('優先度 '+p);
 if(p||code==='K')tags.add(loc).add(isResponse(code)?'直接チェーン':'チェーンを作る');
 else tags.add('チェーンを作らない');
 $('effectTags').replaceChildren(...[...tags].filter(Boolean).map(t=>el('span',t)));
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
 if(code==='K'){
   notes.append(el('p','発動条件を満たすと、該当する発動に直接チェーンします。同時に誘発した効果の発動順を決める「強制」の枠には含めません。','responseNote'));
 }else if(isResponse(code)){
   notes.append(el('p','該当する発動に直接チェーンします。優先度の数字だけで発動順は決まりません。','responseNote'));
 }
 if(code==='Y')notes.append(el('p','ここでは表側にするだけです。リバース効果はまだ発動せず、対象も選びません。原則⑤で発動の可否を確認し、必要なら対象を選びます。','responseNote flipAlert'));
 for(const [name,detail] of window.damageFlagsFor(k,id)){
   const d=el('details');d.append(el('summary',name),el('p',detail));notes.append(d);
 }
 appendBattleDetails(notes,k,id);
 $('locate').onclick=()=>{setSelection(id);goTo(k,id)};
};
function highlightedPhases(k,id){
 if(k===81)return [4,5,6];
 if(k===82)return [0,1,2,3,4,5,10];
 if(k===93)return [4,5,6];
 if(k===25||k===26)return [106,110].includes(id)?[4,5,6]:id===108?[5]:[4,5];
 return [];
}
const cardsIndex=catalog.flatMap((c,i)=>c&&hitList[i].length?[{id:i,keys:[c.name,...(chartReadings[i]||[])].flat().filter(Boolean).map(normalize)}]:[]);
// Index the examples alongside regular hits without copying full card records.
window.registerDamageSequence=(button,at,title,refs)=>{
 const k=groups.length+sequenceHits.size;
 sequenceHits.set(k,{button,at,title});
 for(const ref of refs){
   let id=ref;
   if(Array.isArray(ref)){
     const [name,image,reading,en]=ref;
     id=catalog.findIndex(c=>c?.name===name);
     if(id<0){
       id=catalog.push({name,image:'./'+image,directArt:true})-1;
       hitList[id]=[];
       cardsIndex.push({id,keys:[name,reading,en].map(normalize)});
     }
   }
   if(!hitList[id].includes(k))hitList[id].push(k);
 }
};
function normalize(value){
 return String(value).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-96)).replace(/[\s・《》.－‐−―、'’!-]/gu,'');
}
function locateNode(k,id){
 if(k===86)return sheet.querySelector('.fc');
 return sheet.querySelector('.art[data-group="'+k+'"][data-card="'+id+'"]')||
 sheet.querySelector('.group[data-group="'+k+'"] .more, .stack[data-group="'+k+'"] .more');
}
for(const b of all('[data-timing-jump]'))b.onclick=()=>jumpNode($(b.dataset.timingJump));
function jumpNode(node,phase){
 if(!node)return;
 restoreReadingSize();
 const target=phase===undefined?node:$(jumpers[phase].dataset.jump);
 const v=rect(viewport),r=rect(target);
 const offset=phase===undefined?Math.max(0,(v.height-rect(heads).height-r.height)*.38):0;
 viewport.scrollTop=Math.max(sheetTop(),viewport.scrollTop+r.top-topMargin()-offset-2);
 if(phase!==undefined)refresh();
 const x=rect(node);
 viewport.scrollLeft+=x.left+x.width/2-v.left-v.width/2;
 const row=node.closest('[data-row]');
 pin=phase!==undefined?{row:rowNum(rows.find(r=>phases[rowNum(r)]===phase)),y:viewport.scrollTop}:
  row?{row:rowNum(row),y:viewport.scrollTop}:null;
 refresh();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{outline:'7px solid #fcba33'},{outline:'3px solid transparent'}],{duration:950});
}
let selectedId=null,cursor=-1;
function goTo(k,id){
 closeDialogs();
 cursor=hitList[id].indexOf(k);
 if(sequenceHits.has(k)){
   const {button}=sequenceHits.get(k);
   jumpNode(button);
   window.manualJump(phaseShortcuts[Number(button.dataset.phase || button.dataset.example)-1].dataset.jump);
   return;
 }
 const place=locateNode(k,id);
 const phase=!groupRows.has(k)?[4,5,4,4,7,0][k-81]:undefined;
 jumpNode(place,phase);
 if(k===86){place.click();const icon=$('freeart').children[freeids.indexOf(id)];icon?.focus();}
 else if(!place||place.classList.contains('more')||rect(place).top<topMargin()-2||rect(place).bottom>rect(viewport).bottom){
  openList(k);
  const hit=list.querySelector('[data-card="'+id+'"]');
  hit?.classList.add('located');hit?.focus();
 }
}
function nextResult(){
 const hits=hitList[selectedId];
 if(hits?.length)goTo(hits[(cursor+1)%hits.length],selectedId);
}
function resetHits(){
 for(const n of all('.tempHit',sheet))n.remove();
 for(const n of all('.searchHit,.hideHit,.matchedRow,.lit',sheet))n.classList.remove('searchHit','hideHit','matchedRow','lit');
 for(const n of $('freeart').children)n.classList.remove('searchHit');
}
function paint(id){
 for(const k of hitList[id]){
   if(sequenceHits.has(k)){
     sequenceHits.get(k).button.classList.add('searchHit');
     continue;
   }
   const holder=sheet.querySelector('.group[data-group="'+k+'"], .stack[data-group="'+k+'"]');
   holder?.classList.add('lit');
   let n=locateNode(k,id);
   if(n?.classList.contains('more') && holder?.classList.contains('group')){
     const old=all('.art',holder).at(-1);
     if(old){
       old.classList.add('hideHit');
       n=cardButton(k,itemFor(k,id));n.classList.add('tempHit');n.title=catalog[id].name;old.before(n);
     }
   }
   n?.classList.add('searchHit');
   for(const other of all('.specifiedCards .art[data-group="'+k+'"][data-card="'+id+'"]',sheet))other.classList.add('searchHit');
   if(groupRows.has(k))rowByNum(groupRows.get(k)).classList.add('matchedRow');
   const covered=highlightedPhases(k,id);
   if(covered.length)for(const row of rows){
     const nr=rowNum(row);
     if(covered.includes(phases[nr])&&(nr<11||nr>14))row.classList.add('matchedRow');
   }
 }
 if(freeids.includes(id)){
   for(const button of all('.fc',sheet))button.classList.add('searchHit');
   $('freeart').children[freeids.indexOf(id)].classList.add('searchHit');
 }
}
const timingsFor=id=>[...new Set(hitList[id].map(k=>timing(k,id)))];
function setSelection(id=null){
 resetHits();
 selectedId=id;cursor=-1;
 sheet.classList.toggle('filtering',id!==null);
 $('selectedCards').hidden=id===null;
 $('nextHit').hidden=id===null||hitList[id].length<=1;
 const summary=$('showMatches');summary.replaceChildren();
 if(id===null)return;
 paint(id);
 const range=timingsFor(id).join('・');
 summary.append(el('span',catalog[id].name,'cardLabel'),el('small',range.length<=12?range:hitList[id].length+'箇所'),' ›');
}
window.savedCards=()=>selectedId===null?[]:[selectedId];
window.restoreSelection=ids=>setSelection(Array.isArray(ids)?ids.find(id=>Number.isInteger(id)&&catalog[id]):null);
window.initialCard=()=>{
 const name=new URLSearchParams(location.search).get('card');
 if(!name)return false;
 const id=catalog.findIndex(c=>c?.name===name);
 if(id<0)return false;
 setSelection(id);nextResult();return true;
};
$('nextHit').onclick=nextResult;
$('clearSearch').onclick=()=>setSelection();
$('find').onclick=()=>{
 $('query').value='';renderResults();modal($('finder'));$('query').focus();
};
$('query').oninput=renderResults;
$('query').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing&&$('results').childElementCount===1){e.preventDefault();$('results').firstChild.click();}
};
function renderResults(){
 const s=normalize($('query').value),defaultOrder=[139,119,3,140,133,137];
 const scored=cardsIndex.map(({id,keys})=>{
   const rank=s?Math.min(...keys.map(t=>t===s?0:t.startsWith(s)?1:t.includes(s)?2:3)):defaultOrder.includes(id)?0:1;
   return {rank,id};
 }).filter(x=>x.rank<3).sort((a,b)=>a.rank-b.rank||(s?0:defaultOrder.indexOf(a.id)-defaultOrder.indexOf(b.id))||catalog[a.id].name.localeCompare(catalog[b.id].name,'ja'));
 $('quantity').textContent=scored.length?'表の掲載例　'+scored.length+'件':'該当するカードがありません。カード名の一部でも検索できます。';
 const results=$('results');results.replaceChildren();results.scrollTop=0;
 let offset=0;
 function more(){
   for(const {id} of scored.slice(offset,offset+40)){
    const b=action('',()=>{setSelection(id);nextResult()},'result');
    const text=el('span');text.append(el('b',catalog[id].name),el('small',timingsFor(id).join(' ／ ')));
    b.append(tile(id),text,'›');results.append(b);
   }
   offset+=40;
   if(offset<scored.length)results.append(action('さらに表示　＋',e=>{e.currentTarget.remove();more()},'expandResults'));
 }
 more();
}
function showMatches(){
 const id=selectedId;
 if(id===null)return;
 $('matchesTitle').textContent=catalog[id].name;
 const body=$('occurrences');body.replaceChildren();
 for(const k of hitList[id]){
   const line=el('div',undefined,'occur');
   const seq=sequenceHits.get(k);
   const label=timing(k,id)+'　'+(seq?seq.title:groups[k][1]+(window.damageFlagsFor(k,id).length||k===91?'　※':''));
   const detail=action(label+' ›',()=>seq?seq.button.click():openCard(k,itemFor(k,id)));
   detail.setAttribute('aria-haspopup','dialog');
   const jump=action('表へ',()=>goTo(k,id));
   jump.setAttribute('aria-label',label+'の位置へ');
   line.append(detail,jump);body.append(line);
 }
 modal($('matches'));
}
$('showMatches').onclick=showMatches;
refresh();
})();

// 「処理後」は表の見出しと凡例のどちらからも読める。
(() => {
 const help = document.getElementById('afterMeaning');
 const buttons = document.querySelectorAll('.afterHelp');
 document.body.append(help);
 let active;
 function hide() {
   active?.setAttribute('aria-expanded','false');
   active = null;
   help.hidden = true;
 }
 function show(button) {
   hide();
   active = button;
   help.hidden = false;
   active.setAttribute('aria-expanded','true');
   const rect = active.getBoundingClientRect();
   const {width,height} = help.getBoundingClientRect();
   const x = rect.left + (rect.width-width)/2;
   const y = rect.bottom+height+16 <= innerHeight ? rect.bottom+8 : rect.top-height-8;
   help.style.left = Math.max(10,Math.min(x,innerWidth-width-10))+'px';
   help.style.top = Math.max(8,y)+'px';
 }
 for (const button of buttons) {
   button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')show(button)});
   button.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse')hide()});
   button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))show(button)});
   button.addEventListener('blur',hide);
   button.addEventListener('click',event=>{
     if (button===active && event.pointerType==='touch') hide();
     else show(button);
   });
 }
 document.addEventListener('pointerdown',event=>{if(active&&!active.contains(event.target))hide()});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')hide()});
 document.addEventListener('scroll',hide,true);
 window.addEventListener('resize',hide);
})();
