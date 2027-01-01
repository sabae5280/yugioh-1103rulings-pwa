'use strict';
(async () => {
  const $ = id => document.getElementById(id);
  const args = new URLSearchParams(location.search);
  const mode = args.get('guide') === 'valley' ? 'valley' : 'pot';
  const valley = mode === 'valley';
  const {title, names, source} = MR2Guides[mode];
  const board = $('board'), viewport = $('viewport'), frame = $('sheetSize'), panel = $('panel'), body = $('body');
  const chapters = new Map(), places = new Map(), historyStack = [];
  const load = path => new Promise((resolve,reject) => {
    const script = document.createElement('script');
    script.src = './'+path+'.js?v=519'; script.onload=resolve;script.onerror=reject;document.head.append(script);
  });
  document.body.className=mode;
  document.title=title+'｜遊戯王GB RULINGS ARCHIVE';
  document.querySelector('h1').textContent=title;
  document.body.style.setProperty('--atlas','url("./'+mode+'-cards.webp?v=519")');
  document.body.style.setProperty('--height',Math.ceil(names.length/14)*100+'%');
  const paper=board.querySelector('img');
  paper.src='./'+mode+'-decor.webp?v=519';
  const figures=valley ? new Image() : null;
  if(figures){
    figures.alt='';figures.draggable=false;figures.className='figures';
    figures.src='./valley-characters.webp?v=519';
  }
  try {await Promise.all([load(mode+'-examples'),load(mode+'-board'),paper.decode(),figures?.decode()]);}
  catch {viewport.textContent='早見表を読み込めませんでした。通信状況を確認して、ページを再読み込みしてください。';return;}
  const rows=window.chartRows, notes=window.chartNotes;
  // Drawing coordinates are points on the original 792 × 612 artboard. Keep four CSS pixels per unit.
  const [ox,oy,width,height]=valley?[28.4,34.4,738.4,547.7]:[6.8,5.7,777.1,573.7];
  const W=4*width,H=4*height;
  const px=n=>4*n+'px';
  function rect(el,x,y,w,h){
    Object.assign(el.style,{left:px(x-ox),top:px(y-oy),width:px(w),height:px(h)});return el;
  }
  board.style.width=px(width);board.style.height=px(height);
  rect(paper,0,0,792,612);
  const ps=Math.min(408/width,285/height);
  board.style.setProperty('--print-scale','scale('+ps*96/25.4/4+')');
  board.style.setProperty('--pleft',(420-width*ps)/2+'mm');
  board.style.setProperty('--ptop',(297-height*ps)/2+'mm');
  function node(tag,cls='',str=''){
    const e=document.createElement(tag);e.className=cls;e.textContent=str;return e;
  }
  function box(x,y,w,h,css=''){
    const el=node('div');el.style.cssText=css;board.append(el);return rect(el,x,y,w,h);
  }
  function text(x,y,w,h,html,size=6,css=''){
    const el=box(x,y,w,h,'font-size:'+px(size)+';'+css);
    el.className='copy';
    const inner=node('div');inner.innerHTML=html;el.append(inner);
    return el;
  }
  function art(id,tag='span'){
    const e=node(tag,'art');
    e.style.setProperty('--ax',(id%14)/13*100+'%');
    e.style.setProperty('--ay',Math.floor(id/14)/(Math.ceil(names.length/14)-1)*100+'%');
    return e;
  }
  const cardLink=id=>notes[id][1] ? 'https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&cid='+notes[id][1]+'&request_locale=ja' :
    './?from='+mode+'#card='+encodeURIComponent(names[id]);
  function cards(key,ids,x,y,size,gap=1,cols=ids.length,rowGap=gap){
    return ids.map((id,n)=>{
      if(!names[id])throw Error('Missing card in '+key);
      const a=art(id,'a');
      a.dataset.id=id;a.dataset.key=key;a.href=cardLink(id);a.draggable=false;
      a.setAttribute('aria-label','《'+names[id]+'》の解説');a.setAttribute('aria-haspopup','dialog');
      rect(a,x+(size+gap)*(n%cols),y+(size+rowGap)*Math.floor(n/cols),size,size);
      board.append(a);
      if(!places.has(id))places.set(id,[]);
      places.get(id).push(a);return a;
    });
  }
  function section(key,title,desc,x,y,w,h){
    chapters.set(String(key),{key:String(key),title,desc,x,y,w,h});
  }
  function heading(key,x,y,w,h){
    const link=box(x,y,w,h);link.dataset.section=key;return link;
  }
  const groups=[];
  function group(label,key,rowIds,title=label.textContent.trim()){
    const ids=rowIds.flatMap(i=>rows[i]);
    label.dataset.group=groups.length;
    groups.push({key,title,ids});
  }
  window.drawChart({box,text,cards,rows,section,heading,group});
  if(figures)board.append(rect(figures,0,0,792,612));

  // Credit locations use the same original page coordinates as the card links.
  const authors=[
    ['さばえ','sabae5280',valley?[475,61,32.5,41]:[685,25,28,39]],
    ['よんふ','4betkm',valley?[508,61,32.5,41]:[714,25,28,39]],
    ['以外','igaiundine',valley?[541,61,32.5,41]:[743,25,28,39]]
  ];
  const reviewers=valley?[
    ['menaka','kanamenakana',[598,53,50,48.5]],
    ['ななき','nanaki14',[654,53,50.5,48.5]],
    ['ひふみ','hifumi_justine',[711,53.5,51,48.5]]
  ]:[['群馬亭','gunma201103',[699,378,78,71]]];
  function profile([name,handle],cls){
    const a=link('','https://x.com/'+handle,cls,true);
    a.setAttribute('aria-label',name+' のX（@'+handle+'）を新しいタブで開く');
    a.dataset.name=name+'　@'+handle+'　↗';
    a.draggable=false;
    return a;
  }
  for(const person of [...authors,...reviewers]){
    const a=profile(person,'creditSpot');
    board.append(rect(a,...person[2]));
  }
  for(const e of board.querySelectorAll('[data-action],[data-section],[data-group]')){
    e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-haspopup','dialog');
    const category=groups[e.dataset.group];
    e.setAttribute('aria-label',category?category.title+'のカード一覧':chapters.get(e.dataset.section)?.title||'発動できるか判定する');
    e.onkeydown=ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();e.click();}};
  }
  const colors={no:['#ffe1dc','#86281f'],off:['#dceefd','#1f4c78'],yes:['#dcf2df','#175537'],maybe:['#ffedc3','#7e490c'],info:['#e6e7fb','#45366c']};
  function paint(el,kind){
    const [bg,fg]=colors[kind]||colors.info;
    el.style.setProperty('--bg',bg);el.style.setProperty('--fg',fg);return el;
  }
  function color(key){
    if(valley)return ({red:'no',blue:'off',gold:'maybe',green:'yes',exception:'info'})[key]||'info';
    return ({A:'no',E:'no',B:'maybe',C:'off',D:'off',F:'off',credit:'maybe'})[key]||'info';
  }
  function button(label,handler,cls=''){
    const b=node('button',cls,label);b.type='button';b.onclick=handler;return b;
  }
  function link(label,href,cls='detail',external=false){
    const a=node('a',cls,label);a.href=href;
    if(external){a.target='_blank';a.rel='noopener noreferrer';}return a;
  }
  function line(label,fn){return button(label,fn,'line');}
  const idList=key=>[...new Set([...board.querySelectorAll('a[data-key="'+key+'"]')].map(el=>+el.dataset.id))];
  let scale=1,fitScale=1;
  const hover=$('hover');
  const clear=()=>{board.querySelectorAll('.marked').forEach(a=>a.classList.remove('marked'));$('focusBox')?.remove();};
  function zoom(next,x=viewport.clientWidth/2,y=viewport.clientHeight/2,dx=0,dy=0){
    const u=(viewport.scrollLeft+x-frame.offsetLeft+viewport.offsetLeft)/scale;
    const v=(viewport.scrollTop+y-frame.offsetTop+viewport.offsetTop)/scale;
    scale=Math.max(fitScale,Math.min(2,next));
    frame.style.width=W*scale+'px';frame.style.height=H*scale+'px';
    frame.style.marginTop=Math.max(0,(viewport.clientHeight-H*scale)/2)+'px';
    board.style.transform='scale('+scale+')';
    viewport.scrollLeft=u*scale-x-dx;
    viewport.scrollTop=v*scale-y-dy;
    $('factor').textContent=Math.round(scale*100)+'%';
    $('minus').disabled=scale<=fitScale;
    $('plus').disabled=scale>=2;
    hover.hidden=true;
  }
  function resize(initial=false){
    const fit=initial||Math.abs(scale-fitScale)<.001;
    fitScale=Math.min(viewport.clientWidth/W,viewport.clientHeight/H);
    zoom(fit?fitScale:scale);
  }
  window.addEventListener('resize',()=>{if(!matchMedia('print').matches)resize();});
  $('minus').onclick=()=>zoom(scale/1.26);
  $('plus').onclick=()=>zoom(scale*1.26);
  $('fit').onclick=()=>{clear();zoom(fitScale);};
  function go(key,id){
    if(panel.open)panel.close();
    clear();
    const ch=chapters.get(key);
    const area=rect(node('div'),ch.x,ch.y,ch.w,ch.h);
    area.id='focusBox';board.append(area);
    let x=(ch.x-ox+ch.w/2)*4,y=(ch.y-oy+ch.h/2)*4;
    if(id!==undefined){
      const links=places.get(id);links.forEach(a=>a.classList.add('marked'));
      const a=links.find(e=>e.dataset.key===key)||links[0];
      x=a.offsetLeft+a.offsetWidth/2;y=a.offsetTop+a.offsetHeight/2;
    }
    const s=Math.min(1.05,viewport.clientWidth/(4*ch.w+50),viewport.clientHeight/(4*ch.h+50));
    zoom(id===undefined?s:Math.max(s,.74));
    viewport.scrollLeft=scale*x-viewport.clientWidth/2;
    viewport.scrollTop=scale*y-viewport.clientHeight/2;
    $('tip').textContent=id===undefined?ch.title:'《'+names[id]+'》';
  }
  let drag=null,blocked=false;
  viewport.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'||e.button!==0)return;
    drag=[e.clientX,e.clientY,viewport.scrollLeft,viewport.scrollTop];blocked=false;
  });
  window.addEventListener('pointermove',e=>{
    if(!drag)return;
    const [x,y,left,top]=drag;
    if(Math.hypot(e.clientX-x,e.clientY-y)>5)blocked=true;
    if(blocked){
      viewport.scrollLeft=left+x-e.clientX;viewport.scrollTop=top+y-e.clientY;
      viewport.classList.add('grabbing');hover.hidden=true;
    }
  });
  for(const ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,()=>{
    drag=null;viewport.classList.remove('grabbing');setTimeout(()=>blocked=false,0);
  });
  viewport.addEventListener('wheel',e=>{
    if(!(e.ctrlKey||e.metaKey))return;
    e.preventDefault();const r=viewport.getBoundingClientRect();
    zoom(scale*Math.exp(-e.deltaY*.005),e.clientX-r.left,e.clientY-r.top);
  },{passive:false});
  let pinch;
  function touch(e){
    if(e.touches.length!==2){pinch=null;return;}
    e.preventDefault();
    const [a,b]=e.touches,r=viewport.getBoundingClientRect();
    const x=(a.clientX+b.clientX)/2-r.left,y=(a.clientY+b.clientY)/2-r.top,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
    if(pinch&&pinch.d)zoom(scale*d/pinch.d,pinch.x,pinch.y,x-pinch.x,y-pinch.y);
    pinch={x,y,d};
  }
  for(const ev of ['touchstart','touchmove','touchend','touchcancel'])viewport.addEventListener(ev,touch,{passive:false});
  viewport.onpointermove=e=>{
    const a=e.target.closest('a.art, a.creditSpot, [data-group], [data-section]');
    if(!a||drag||e.pointerType==='touch'){hover.hidden=true;return;}
    hover.textContent=a.dataset.name||names[a.dataset.id]||a.getAttribute('aria-label')+'を開く';hover.hidden=false;
    hover.style.left=Math.max(4,Math.min(innerWidth-hover.offsetWidth-6,e.clientX+12))+'px';
    hover.style.top=(e.clientY-47)+'px';
  };
  viewport.onpointerleave=()=>hover.hidden=true;
  viewport.onscroll=()=>hover.hidden=true;
  // Keep the reader, search results and card preview in a single reversible dialog.
  function open(label,render,back=false){
    if(!panel.open)historyStack.length=0;
    if(!back){
      const old=historyStack.at(-1);if(old)old.scroll=panel.scrollTop;
      historyStack.push({label,render});
    }
    $('previous').hidden=historyStack.length<2;
    $('panelTitle').textContent=label;body.replaceChildren();render();
    if(!panel.open)panel.showModal();
    $('close').focus({preventScroll:true});panel.scrollTop=back?historyStack.at(-1).scroll:0;
    hover.hidden=true;
  }
  $('previous').onclick=()=>{
    if(historyStack.length<2)return;
    historyStack.pop();const prev=historyStack.at(-1);open(prev.label,prev.render,true);
  };
  $('close').onclick=()=>panel.close();
  panel.addEventListener('click',e=>{
    if(e.target!==panel)return;
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  });
  const p=s=>node('p','',s),sub=s=>node('p','meta',s);
  const pill=(txt,key)=>paint(node('span','pill',txt),color(key));
  const listFor=id=>[...new Set(places.get(id).map(a=>a.dataset.key))];
  function preview(id,key=listFor(id)[0]){
    open('カード解説',()=>{
      const a=chapters.get(key),[reading,cid,note]=notes[id];
      const top=node('div','portrait'),caption=node('div');
      caption.append(pill(a.title,key),node('h3','',names[id]));
      if(reading)caption.append(sub(reading));
      const matching=groups.find(g=>g.key===key&&g.ids.includes(id));
      if(matching)caption.append(button(matching.title+'　›',()=>showGroup(matching),'categoryLink'));
      top.append(art(id),caption);body.append(top,node('p','desc',note||a.desc));
      if(note&&note!==a.desc)body.append(p(a.desc));
      if(cid)body.append(sub('このカードは本サイトに未掲載のため、公式DBでカード情報を開きます。現行のテキストと当時の扱いが異なる場合があります。'));
      body.append(link(cid?'公式カード情報を開く ↗':'サイトの個別裁定を見る　›',cardLink(id),'detail',!!cid));
      body.append(line('表の掲載位置を見る',()=>go(key,id)));
      const other=listFor(id).filter(k=>k!==key);
      if(other.length){
        body.append(node('h3','','同じカードの別の使い方'));
        for(const k of other)body.append(line(chapters.get(k).title+'　›',()=>preview(id,k)));
      }
    });
  }
  function results(ids,key){
    const grid=node('div','stack');
    for(const id of ids){
      const b=button('',()=>preview(id,key),'pick'),name=node('span','',names[id]);
      if(!key)name.append(node('em','',listFor(id).map(k=>chapters.get(k).title).join(' ／ ')));
      b.append(art(id),name);grid.append(b);
    }
    return grid;
  }
  function showGroup({key,title,ids}){
    open(title,()=>{
      const chapter=chapters.get(key);
      body.append(pill(chapter.title,key),results(ids,key),line('この分類の解説と全カードを見る',()=>read(key)));
    });
  }
  function read(key){
    const a=chapters.get(key);
    open(a.title,()=>{
      body.append(node('p','desc',a.desc),line('表でこの範囲を拡大',()=>go(key)));
      if(!valley&&key==='intro')body.append(line('質問に答えて発動可否を確認',()=>judge()));
      const inChapter=groups.filter(g=>g.key===key);
      if(inChapter.length){
        for(const g of inChapter)body.append(node('h3','groupTitle',g.title),results(g.ids,key));
      }else body.append(results(idList(key),key));
    });
  }
  function contents(){
    open('解説・カード一覧',()=>{
      const toc=node('div','toc');body.append(toc);
      for(const [key,ch] of chapters){
        const b=button('',()=>read(key));
        b.append(pill((valley?{red:'×',blue:'×',gold:'△',green:'◎',exception:'○'}[key]:key.length<3?key:null)||'◆',key),node('span','',ch.title),node('span','',idList(key).length+'種 ›'));
        toc.append(b);
      }
    });
  }
  const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,m=>String.fromCharCode(m.charCodeAt(0)-96)).replace(/[\s《》・／.－ー-]/g,'');
  function search(){
    let query='';
    open('カード検索',()=>{
      const input=node('input'),count=sub(''),hits=node('div');
      input.type='search';input.value=query;input.placeholder='カード名・よみがな';input.setAttribute('aria-label','カード名・よみがな');
      body.append(input,count,hits);
      input.oninput=()=>{
        query=input.value;const q=normal(query);
        const ids=names.map((_,i)=>i).filter(id=>!q||[names[id],notes[id][0]].some(s=>normal(s).includes(q)));
        count.textContent=ids.length+'種 ／ 全'+names.length+'種';
        hits.replaceChildren(ids.length?results(ids):p('該当するカードがありません。カード名の一部で検索できます。'));
      };
      input.oninput();
    });
    body.querySelector('input').focus();
  }
  board.onclick=e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    if(blocked && e.target.closest('a.creditSpot')){e.preventDefault();return;}
    const t=e.target.closest('[data-id],[data-action],[data-section],[data-group]');
    if(!t)return;
    e.preventDefault();
    if(blocked)return;
    if(t.dataset.action==='judge')judge();
    else if(t.dataset.section)read(t.dataset.section);
    else if(t.dataset.group!==undefined)showGroup(groups[t.dataset.group]);
    else preview(+t.dataset.id,t.dataset.key);
  };
  $('browse').onclick=contents;$('search').onclick=search;
  const tipText=valley?'見出し・カードを選んで解説を表示':$('tip').textContent;
  $('fit').addEventListener('click',()=>{$('tip').textContent=tipText;});
  // An unsuccessful attempt still counts unless the activation itself was negated.
  function judge(step=0){
    const steps=[
      ['⓪　発動の前提','次の３つの条件を全て満たしていますか？','デッキに３枚以上ある。デッキからカードを手札に加えられる。このターン、自分は《強欲で謙虚な壺》をまだ発動していない。発動自体を無効にされた分は数えません。'],
      ['①　このターンの行動','このターン、自分は特殊召喚に成功したか、特殊召喚を試みましたか？','特殊召喚を行う効果を発動した場合も含みます。特殊召喚するかどうかを選べる効果で、特殊召喚を選ばなかった場合は数えません。'],
      ['②　特殊召喚の成否','このターン、１度でも自分が特殊召喚に成功しましたか？','特殊召喚したモンスターが既にフィールドを離れていても数えます。相手の《カオスポッド》の効果で自分が特殊召喚した場合も含みます。']
    ];
    function verdict(ok,reason,key){
      open('判定結果',()=>{
        body.append(paint(node('div','result',ok?'◎　発動できます':'×　発動できません'),ok?'yes':'no'),p(reason));
        if(ok)body.append(sub('この後、壺の発動自体が無効にならない限り、このターン自分は特殊召喚できません。'));
        if(key)body.append(line('該当する表とカード例を見る',()=>read(key)));
        body.append(line('最初から判定する',restart));
      });
    }
    const restart=()=>{historyStack.length=0;judge();};
    if(step<3){
      const [label,q,hint]=steps[step];
      open(label,()=>{
        body.append(node('h3','',q),p(hint));
        body.append(line('はい',()=>step===2?verdict(false,'自分が特殊召喚を行ったターンには発動できません。','intro'):judge(step+1)));
        body.append(line('いいえ',()=>step===0?verdict(false,'発動には３つの条件を全て満たす必要があります。','intro'):step===1?verdict(true,'このターン、自分は特殊召喚を試みていません。','intro'):judge(3)));
      });
    }else{
      open('③　何が無効になりましたか？',()=>{
        body.append(p('該当するものを全て選んでください。特殊召喚を複数回試みた場合は、１回ごとの結果を確認してください。'));
        const form=node('form');
        const cases=[
          ['A',true,'魔法・罠カードの発動自体が無効'],
          ['B',true,'表側や墓地の魔法・罠の効果の発動自体が無効'],
          ['B',false,'表側や墓地の魔法・罠の効果のみ無効、または不発'],
          ['C',false,'魔法・罠カードの発動は成立し、効果のみ無効または不発'],
          ['D',false,'チェーンを作らない特殊召喚そのものが無効'],
          ['E',true,'特殊召喚するモンスター効果の発動自体が無効'],
          ['F',false,'発動は成立し、効果のみ無効または処理できなかった']
        ];
        const apply=button('選択した結果を確認',()=>{
          const items=cases.filter((_,i)=>form.elements[i].checked);
          const blocked=items.find(c=>!c[1]);
          if(!items.length)return;
          verdict(!blocked,blocked?blocked[0]+'に該当するため、このターンは特殊召喚を試みた扱いになります。':'選んだカードや効果は、いずれも発動自体が無効になっています。',(blocked||items[0])[0]);
        },'primary line');
        apply.disabled=true;
        for(const [key,,message] of cases){
          const l=node('label'),input=node('input');input.type='checkbox';
          l.append(input,pill(key,key),node('span','',message));form.append(l);
        }
        form.onchange=()=>apply.disabled=!form.querySelector(':checked');
        const cta=node('div','cta');cta.append(apply);body.append(form,cta);
      });
    }
  }
  const ch=$('chapters');
  if(!valley)ch.append(button('発動できる？　判定する',()=>judge(),'choose'));
  const nav=valley?
    [['intro','基本の処理'],['red','× 発動・召喚不可'],['blue','× 効果を無効'],['gold','△ 条件つき'],['green','◎ 影響なし'],['exception','例外']]:
    [['intro','手順'],['A','Ａ　カードの発動'],['B','Ｂ　表側・墓地'],['C','Ｃ　効果のみ'],['D','Ｄ　召喚無効'],['E','Ｅ　効果の発動'],['F','Ｆ　無効・不発'],['Q1','よくあるＱ＆Ａ']];
  for(const [key,label] of nav){
    ch.append(paint(button(label,()=>{
      if(key==='Q1'){
        open('よくあるＱ＆Ａ',()=>{
          for(const k of ['Q1','Q2','Q3','Q4']){
            const a=chapters.get(k);
            body.append(node('h3','',a.title),p(a.desc),results(idList(k),k));
          }
        });
      }else read(key);
    }),color(key)));
  }
  $('members').onclick=()=>open('制作・監修',()=>{
    function credits(title,people){
      const list=node('div','credits');
      for(const person of people){
        const [name,handle]=person;
        const anchor=profile(person,'person');
        const x=node('span','xIcon');x.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 3H8L21 21H16Z M3 21L10.8 12 M13.2 12L21 3"/></svg>';x.setAttribute('aria-hidden','true');
        const arrow=node('span','out','↗');arrow.setAttribute('aria-hidden','true');
        anchor.append(x,node('strong','',name),node('span','account','@'+handle),arrow);
        list.append(anchor);
      }
      body.append(node('h3','',title),list);
    }
    credits('制作班',authors);
    credits(valley?'監修協力者':'監修・協力',reviewers);
    body.append(sub('名前を選ぶとXのプロフィールが開きます。'),
      link('原版のPDFを見る ↗','./'+source+'.pdf','detail secondary',true));
  });
  $('policy').onclick=()=>open('裁定の補足',()=>{
    body.append(node('p','desc','マスタールール２　'+(valley?'1103・1209・1402':'1103・1209')+'環境を対象としています。禁止カードや特定の時期にのみ使用できたカードも、処理の比較用に含みます。'));
    if(valley){
      body.append(node('h3','','墓地からの除外と、墓地に及ぶ効果'),p('除外の禁止はコストや特殊召喚の手順にも及びます。一方、墓地からの蘇生・回収は原則として発動でき、解決時に無効になります。墓地の自身だけを移動させる効果は、当時の扱いで掲載しています。'),
        node('h3','','《ヘル・テンペスト》の扱い'),p(notes[names.indexOf('ヘル・テンペスト')][2]),
        node('h3','','《システム・ダウン》の例'),p(notes[names.indexOf('システム・ダウン')][2]),
        node('h3','','禁止カードの例'),p('《ゴヨウ・ガーディアン》《キラー・スネーク》は３環境とも禁止です。比較のため当時の効果で掲載しています。'));
    }else{
      body.append(node('h3','','発動を無効にしたか、効果を無効にしたか'),p('《神の警告》で《死者蘇生》の発動を無効にされた場合はＡ、シンクロ召喚を無効にされた場合はＤです。《王宮の弾圧》は特殊召喚する効果の発動自体を無効にはしません。'),
        node('h3','','環境による違い'),p('《王宮の弾圧》と旧効果の《未来融合－フューチャー・フュージョン》は1103では制限、1209では禁止です。両環境の例を併記しています。'));
    }
    body.append(sub('個別の回答が残っていない事例の一部は、当時の共通ルールや類似裁定をもとに本サイトで判断しています。大会では当日のジャッジの判断を優先してください。'),
      link('関連する個別Ｑ＆Ａを見る　›',cardLink(0)));
  });
  $('print').onclick=()=>open('Ａ３横・１ページ',()=>{
    const print=button('印刷する ／ PDFに保存',()=>{
      panel.close();
      requestAnimationFrame(()=>window.print());
    },'primary line');
    const pdf=link('リンク付きPDFをダウンロード（A3横）','./'+mode+'-a3.pdf?v=519','detail secondary');
    pdf.download=title+'_A3.pdf';
    body.append(p('拡大率や選択中のカードにかかわらず、表全体を１枚に収めます。'),print,pdf,
      sub('印刷設定は「A3・横向き」を選んでください。用紙サイズを選べない端末では、リンク付きPDFから印刷できます。'),
      link('原版のPDFを見る ↗','./'+source+'.pdf','detail secondary',true));
  });
  $('back').onclick=e=>{
    if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
    if(document.referrer.startsWith(location.origin+location.pathname.slice(0,location.pathname.lastIndexOf('/')+1))&&history.length>1){
      e.preventDefault();history.back();
    }
  };
  function half(right){
    clear();
    zoom(Math.min(viewport.clientWidth/(right?1510:1440),.53));
    viewport.scrollTop=0;
    viewport.scrollLeft=right?viewport.scrollWidth:0;
    $('tip').textContent=tipText;
  }
  if(valley){
    const side=node('div','halves');
    side.append(button('‹ 左半分',()=>half(false)),button('右半分 ›',()=>half(true)));
    $('tip').after(side);
    $('tip').textContent=tipText;
  }
  resize(true);
  const id=names.indexOf(args.get('card'));
  if(id>=0){go(listFor(id)[0],id);preview(id);}
  else if(innerWidth<710&&valley)half(false);
  else if(innerWidth<710){
    zoom(Math.min(.47,viewport.clientWidth/1170));
    viewport.scrollLeft=0;viewport.scrollTop=0;
  }
  document.body.dataset.ready='true';
})();
