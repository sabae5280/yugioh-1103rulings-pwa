// Home banner gallery. Deck data, artwork variants and detail routes belong to the directory.
(() => {
  'use strict';
  const root = document.getElementById('supervisorShowcase');
  const find = selector => root.querySelector(selector);
  const directory = window.ArchiveContributors;
  const content = find('.showcase-body');
  const scene = find('.showcase-stage');
  const world = find('.showcase-world');
  const canvas = find('canvas'), ctx = canvas.getContext('2d');
  const full = find('.showcase-full'), expand = find('.showcase-expand');
  const hall = find('.showcase-hall'), auto = find('.showcase-play');
  const slider = find('.showcase-scrub input'), bars = find('.showcase-bars');
  const tally = find('.showcase-index');
  const tiers = find('#showcase-tiers'), tierButton = find('.tier-toggle');
  const list = find('#showcase-list'), listButton = find('.showcase-list');
  const filter = list.querySelector('input'), grid = list.querySelector('.showcase-grid');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const mod = (n, k) => (n % k + k) % k;
  const pad = n => String(n).padStart(2, '0');
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    if (tag === 'button') el.type = 'button';
    return el;
  };
  let w, h, u, cy, mob, unit, pos = 0, goal = 0, pairCount = 0, active = -1;
  let playing = false, scheduled = 0, prevFrame = 0, drag, wheelEnd, ignoreClick = 0;
  let inside = false, items = [], cells = [], currentEra;
  // A null group collects everything not named in another row.
  const ranks = {
    '1103': {
      S: ['代行天使', 'ラギア'], A: ['HERO'],
      B: ['六武衆', 'クイック', '暗黒界', 'カラクリ', 'TGガジェット', 'デブリ・ジャンド'],
      C: ['水シンクロ', 'BF', 'インフェルニティ', '墓守', 'マシンガジェ'],
      D: null, Z: ['特殊ギミック・難解系', 'サイドデッキパーツ']
    },
    '1209': { S: ['ヴェルズ'], A: ['水精鱗', 'セイクリッド'], B: ['炎星', '魔導', '甲虫装機'], C: null }
  };

  function setArt(wrap, person) {
    wrap.classList.toggle('credit-recruiting', !!person.recruiting);
    const img = new Image();
    img.alt = '';
    img.draggable = false;
    img.decoding = 'async';
    img.onerror = () => {
      if (img.getAttribute('src') !== person.detail) img.src = person.detail;
      else if (img.parentNode === wrap) wrap.replaceChildren(make('span','missing',person.title+'　'+person.speaker));
    };
    wrap.replaceChildren(img);
    img.src = person.preview;
  }

  function openPerson(person, cell) {
    stop();
    goal = pos;
    // Capture the source plane before the native profile page hides the home screen.
    let ghost, from, originalWidth;
    if (cell && !motion.matches && cell.btn.animate) {
      const origin = world.getBoundingClientRect();
      ghost = cell.art.cloneNode(true);
      ghost.classList.add('showcase-flight');
      ghost.style.cssText = 'position:fixed;left:'+origin.left+'px;top:'+origin.top+
        'px;width:'+cell.width+'px;height:'+cell.width*9/16+'px';
      from = cell.btn.style.transform;
      originalWidth = cell.width;
    }
    if (full.open) leaveFull();
    directory.open(person);
    const target = document.querySelector('#contributorDirectory .credit-dialog[open] .credit-art');
    if (!ghost || !target) return;
    const rect = target.getBoundingClientRect();
    const dx = rect.left + rect.width/2 - parseFloat(ghost.style.left);
    const dy = rect.top + rect.height/2 - parseFloat(ghost.style.top);
    const to = 'translate(-50%,-50%) perspective(800px) translate3d('+dx+'px,'+dy+
      'px,0px) rotateY(0deg) scale('+(rect.width / originalWidth)+')';
    document.body.append(ghost);
    target.style.visibility = 'hidden';
    const animation = ghost.animate([{transform:from},{transform:to}], {
      duration:450, easing:'cubic-bezier(.18,.74,.21,1)', fill:'both'
    });
    const finish = () => {
      target.style.visibility = '';
      ghost.remove();
      window.removeEventListener('popstate', finish);
    };
    window.addEventListener('popstate', finish, {once:true});
    animation.finished.then(finish, finish);
  }

  function makeCell() {
    const btn = make('button','showcase-card');
    const art = make('span','showcase-art');
    const label = make('span','showcase-caption');
    const cell = {btn, art, label};
    btn.append(art, label);
    btn.hidden = true;
    btn.onclick = e => {
      if (!e.detail || performance.now() > ignoreClick) openPerson(cell.person, cell);
    };
    return cell;
  }

  function fill(cell, person) {
    if (cell.person === person && cell.preview === person.preview) return;
    cell.person = person;
    cell.preview = person.preview;
    cell.btn.dataset.key = person.key;
    cell.btn.setAttribute('aria-label', person.title+'　'+person.speaker+'の詳細を開く');
    cell.label.textContent = person.title;
    setArt(cell.art, person);
  }
  const specks = Array.from({length:215},()=>[Math.random()*Math.PI*2, Math.random(),Math.random(),Math.random()]);
  function light() {
    ctx.clearRect(0,0,w,h);
    const cx=w/2;
    for(const [a,d,v,e] of specks) {
      const depth = mod(d-pos/10,1);
      const r=(.042+.065*v)*Math.max(h,w)/(depth+.025);
      const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r*.82;
      if(x<0||y<0||x>w||y>h)continue;
      ctx.fillStyle='rgba(176,214,246,'+((.12+.45*e)*(1-depth)*Math.min(1,depth*14))+')';
      ctx.beginPath();ctx.arc(x,y,(.21+.85*v)*(1.03-depth*.75),0,Math.PI*2);ctx.fill();
    }
    const halo=ctx.createRadialGradient(cx,cy,0,cx,cy,u*.10);
    halo.addColorStop(0,'#79e8ff3d');halo.addColorStop(.08,'#5dcfff14');halo.addColorStop(1,'#358cff00');
    ctx.fillStyle=halo;ctx.fillRect(cx-u*.1,cy-u*.1,u*.2,u*.2);
    ctx.save();ctx.translate(cx,cy);
    const len=u*.037;
    const glow=ctx.createLinearGradient(-len,0,len,0);
    glow.addColorStop(0,'#65d1ff00');glow.addColorStop(.5,'#83e8ffbb');glow.addColorStop(1,'#65d1ff00');
    ctx.fillStyle=glow;ctx.fillRect(-len,-.45,len*2,.9);
    ctx.fillStyle='#ebfdff';ctx.beginPath();ctx.arc(0,0,1.45,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  function resize() {
    w = scene.clientWidth;
    h = scene.clientHeight;
    if (!w || !h || !pairCount) return;
    mob = clamp((1.22 - w/h) / .59, 0, 1);
    cy = h * (.496 - .017 * mob);
    u = Math.min(w, h * 1.77);
    unit = clamp(h*.295,135,340);
    world.style.top = cy+'px';
    const pixelRatio = Math.min(1.5,devicePixelRatio || 1);
    canvas.width = w * pixelRatio;
    canvas.height = h * pixelRatio;
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    for (const cell of cells) {
      cell.width = u*(.275 + mob*.199);
      cell.btn.style.width = cell.width+'px';
      cell.btn.style.height = cell.width*9/16+'px';
    }
    render();
  }
  function progress() {
    const n = mod(Math.round(pos),pairCount);
    if (n === active) return;
    bars.children[active]?.classList.remove('lit');
    bars.children[n].classList.add('lit');
    active = n;
    slider.value = n+1;
    const names = items.slice(2*n,2*n+2).map(p => p.title).join('、');
    slider.setAttribute('aria-valuetext',(n+1)+'組目、'+names);
    tally.textContent = pad(n+1)+' / '+pad(pairCount);
  }

  // Use logical rows instead of dividing an odd number of entries into equal halves.
  // Each row is reused only after leaving the viewport. The final row can have one banner.
  let previousGlow = 0;
  function render(force = true) {
    if (!w || !h || !pairCount || hall.hidden) return;
    progress();
    if (force || Math.abs(pos-previousGlow) > .017) {
      light();
      previousGlow = pos;
    }
    const first = Math.floor(pos);
    const count = cells.length/2;
    for (let skip=0; skip<count; skip++) {
      const slot = first+skip;
      const pair = mod(slot,pairCount);
      const d = slot-pos;
      for (let column=0; column<2; column++) {
        const item = cells[mod(slot,count)*2+column];
        const {btn,label} = item;
        const person = items[2*pair+column];
        if (!person || d <= -.995 || d >= Math.min(8.7,pairCount)) {
          btn.hidden = true;
          continue;
        }
        btn.hidden = false;
        fill(item, person);
        const side = column ? 1 : -1;
        const row = (slot%2 ? -1 : 1)*side;
        btn.classList.toggle('right',column===1);
        btn.classList.toggle('upper',row<0 && mob>.65);
        const cap = Math.min(item.width/(person.title.length+2.7),clamp(item.width*.058,13,24));
        btn.style.setProperty('--caption',cap+'px');
        const alter=Math.sin(pair*3.72+side*1.64);
        const far=clamp(d,0,1), beyond=clamp(d-1,0,1);
        const D=1+d*(d<0?.48:(.48+.058*d+.16*mob));
        const f=u*(.655+.485*mob);
        const z=(1-D)*f;
        const wideSize=.275+(.032+.015*alter)*far;
        const narrowSize=.474+(.082+.015*alter)*far;
        const size=u*((1-mob)*wideSize+mob*narrowSize);
        const slope=(59+3.8*alter+far*4)*(1-mob)+(39+alter*3+far*10)*mob;
        const wideX=.318+(.041+.022*alter)*far-.029*beyond;
        const narrowX=.231+(.134+.013*alter)*far+.012*beyond;
        const x=side*u*(wideX*(1-mob)+narrowX*mob);
        const wy=u*((row<0?.105:.083)+far*(.031+.024*alter)+.012*beyond);
        const tight=clamp((w/h-.49)/.14,0,1);
        const nearH=(row<0?.165:.14)-tight*.023;
        const py=h*(nearH+(.043+.022*alter)*far-.082*beyond);
        const y=row*((1-mob)*wy+mob*py);
        const opacity=clamp((.995+d)/.57,0,1)*Math.pow(.83,Math.max(0,d-.85))*clamp(Math.min(8.7,pairCount)-d,0,1);
        const tr='translate(-50%,-50%) perspective('+f+'px) translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+(-side*slope)+'deg) scale('+(size/item.width)+')';
        btn.style.transform=tr;
        btn.style.zIndex=String(100-Math.round(d*10));
        btn.style.opacity=opacity;
        btn.style.pointerEvents=d>4.2||d<-.83?'none':'auto';
        btn.tabIndex=d>=-.48&&d<1.52?0:-1;
        const show=clamp((.64-d)*2.4,0,1)*clamp((d+.6)*3,0,1);
        label.style.opacity=show;
      }
    }
  }

  function schedule() {
    if (!scheduled && inside && !document.hidden && !hall.hidden) scheduled = requestAnimationFrame(frame);
  }
  function frame(t) {
    scheduled = 0;
    if (document.hidden || !inside || hall.hidden) return;
    const dt = clamp((t-prevFrame)/1000,0,.085);
    prevFrame = t;
    if (playing && !drag) goal += dt*.69;
    const delta = goal-pos;
    if (motion.matches || Math.abs(delta)<.0006) pos = goal;
    else pos += delta*(1-Math.exp(-(drag ? 26 : 10)*dt));
    render(goal===pos);
    if (playing || goal!==pos) schedule();
  }
  function play(value) {
    playing = value;
    auto.setAttribute('aria-pressed',String(value));
    auto.title = value ? '一時停止' : '自動再生';
    auto.setAttribute('aria-label',auto.title);
    if (value) { prevFrame = performance.now(); schedule(); }
  }
  function stop() {
    clearTimeout(wheelEnd);
    if (playing) play(false);
  }
  function step(n) { stop(); goal = Math.round(goal)+n; schedule(); }
  function seek(n) { stop(); goal = pos = n; render(); }
  find('.showcase-prev').onclick = () => step(-1);
  find('.showcase-next').onclick = () => step(1);
  auto.onclick = () => { clearTimeout(wheelEnd); goal = pos; play(!playing); };
  slider.oninput = () => seek(slider.valueAsNumber-1);
  scene.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (['ArrowRight','ArrowDown'].includes(e.key)) step(1);
    else if (['ArrowLeft','ArrowUp'].includes(e.key)) step(-1);
    else if (e.key==='Home' || e.key==='End') seek(e.key==='Home' ? 0 : pairCount-1);
    else if (e.key===' ' && e.target===scene) auto.click();
    else if (e.key==='Enter' && e.target===scene) openPerson(items[active*2]);
    else return;
    e.preventDefault();
    if (e.target!==scene) scene.focus({preventScroll:true});
  });
  scene.onfocusin = e => { if (e.target.matches(':focus-visible')) { stop(); goal = pos; } };
  motion.addEventListener('change', () => { if (motion.matches) seek(Math.round(pos)); });

  // On the home page a vertical gesture belongs to the page. In full view either axis moves the camera.
  scene.addEventListener('wheel',e => {
    if (e.ctrlKey || (!full.open && Math.abs(e.deltaY)>Math.abs(e.deltaX))) return;
    e.preventDefault();
    stop();
    const delta = Math.abs(e.deltaY)>Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const inc = delta*(e.deltaMode===1 ? 26 : e.deltaMode===2 ? unit : 1);
    goal = clamp(goal+clamp(inc/135,-1.35,1.35),pos-3.5,pos+3.5);
    wheelEnd = setTimeout(() => { goal = Math.round(goal); schedule(); },175);
    schedule();
  }, {passive:false});
  scene.onpointerdown = e => {
    if (!e.isPrimary || e.button!==0 || drag) return;
    stop();
    goal = pos;
    ignoreClick = 0;
    drag = {id:e.pointerId,origin:pos,sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,time:e.timeStamp,speed:0};
  };
  scene.onpointermove = e => {
    if (!drag || drag.id!==e.pointerId) return;
    const dx = drag.sx-e.clientX, dy = drag.sy-e.clientY;
    if (!drag.axis) {
      if (Math.hypot(dx,dy)<7) return;
      drag.axis = Math.abs(dx)>Math.abs(dy) ? 'x' : 'y';
      if (!full.open && drag.axis==='y' && e.pointerType==='touch') { drag = null; return; }
      scene.setPointerCapture(e.pointerId);
      scene.classList.add('dragging');
    }
    const ux = drag.axis==='x';
    const distance = ux ? dx : dy, change = ux ? drag.x-e.clientX : drag.y-e.clientY;
    const scale = ux ? Math.min(unit,w*.52) : unit;
    drag.speed = drag.speed*.52 + change/scale/Math.max(7,e.timeStamp-drag.time)*.48;
    drag.x=e.clientX; drag.y=e.clientY; drag.time=e.timeStamp;
    goal = drag.origin+distance/scale;
    schedule();
  };
  function release(e) {
    if (e.pointerId!==drag?.id) return;
    if (drag.axis) {
      ignoreClick = performance.now()+300;
      const velocity = !motion.matches && e.type==='pointerup' && e.timeStamp-drag.time<85 ? drag.speed : 0;
      let end = goal+clamp(velocity*150,-2.7,2.7);
      if (Math.abs(goal-drag.origin)>.19 && Math.abs(end-drag.origin)<.5)
        end = drag.origin+Math.sign(end-drag.origin)*.55;
      goal = Math.round(end);
      schedule();
    }
    drag = null;
    scene.classList.remove('dragging');
  }
  window.addEventListener('pointerup',release);
  window.addEventListener('pointercancel',release);
  scene.onlostpointercapture = e => { if (e.target===scene) release(e); };

  function showTiers() {
    tiers.replaceChildren();
    const groups = ranks[currentEra];
    const named = new Set(Object.values(groups).flat());
    for (const [rank, names] of Object.entries(groups)) {
      const row = document.createElement('section');
      row.dataset.rank = rank;
      const title = document.createElement('h3');
      title.textContent = rank;
      title.setAttribute('aria-label', 'Tier ' + rank);
      const grid = document.createElement('div');
      const members = names ? names.map(name => items.find(p => p.deck === name)).filter(Boolean)
        : items.filter(p => !named.has(p.deck));
      for (const person of members) {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.key = person.key;
        const image = new Image();
        image.alt = '';
        image.loading = 'lazy';
        image.src = person.preview;
        const name = document.createElement('strong');
        name.textContent = person.title;
        button.setAttribute('aria-label', person.title + '　' + person.speaker);
        if (person.recruiting) button.classList.add('seeking');
        button.append(image, name);
        button.onclick = () => openPerson(person);
        grid.append(button);
      }
      row.append(title, grid);
      tiers.append(row);
    }
  }

  function normal(text) {
    return text.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s・－-]/g,'');
  }
  function filterItems() {
    const q = normal(filter.value);
    let hits = 0;
    for (const btn of grid.children) {
      btn.hidden = !btn.dataset.search.includes(q);
      if (!btn.hidden) hits++;
    }
    list.querySelector('[role=status]').textContent = hits+'件';
  }
  filter.oninput = filterItems;
  function showList() {
    filter.value = '';
    grid.replaceChildren(...items.map(person => {
      const btn = make('button');
      const names = person.members?.map(m=>m.name).join('、') || person.name;
      btn.dataset.search = normal([person.title,person.deck,person.name,names].join(' '));
      btn.dataset.key = person.key;
      const art = make('span','showcase-art');
      setArt(art,person);
      art.firstChild.loading = 'lazy';
      btn.append(art,make('strong','',person.title),make('small','',names));
      btn.onclick = () => openPerson(person);
      return btn;
    }));
    filterItems();
  }
  function show(view) {
    stop();
    goal = pos;
    drag = null;
    scene.classList.remove('dragging');
    tiers.hidden = view!=='tiers';
    list.hidden = view!=='list';
    hall.hidden = view!=='hall';
    tierButton.setAttribute('aria-pressed',String(!tiers.hidden));
    tierButton.textContent = tiers.hidden ? 'Tier表' : '回廊';
    listButton.setAttribute('aria-pressed',String(!list.hidden));
    listButton.querySelector('span').textContent = list.hidden ? '一覧' : '回廊';
    if (!tiers.hidden) showTiers();
    else if (!list.hidden) showList();
    else resize();
  }
  function selectEra(era) {
    currentEra = root.dataset.era = era;
    items = directory.entries(era).filter(person=>person.key);
    for (const button of find('.showcase-environments').children)
      button.setAttribute('aria-pressed',String(button.dataset.showcaseEnv===era));
    pairCount = Math.ceil(items.length/2);
    slider.max = pairCount;
    active = -1;
    goal = pos = 0;
    bars.replaceChildren(...Array.from({length:pairCount},()=>make('i')));
    cells = Array.from({length:Math.min(pairCount+1,10)*2},makeCell);
    world.replaceChildren(...cells.map(cell=>cell.btn));
    tierButton.hidden = !ranks[era];
    show(!list.hidden ? 'list' : !tiers.hidden && !tierButton.hidden ? 'tiers' : 'hall');
  }
  for (const era of directory.environments) {
    const btn = make('button','',era);
    btn.dataset.showcaseEnv = era;
    btn.setAttribute('aria-pressed',String(era===directory.environments[0]));
    btn.onclick = () => { if (currentEra!==era) selectEra(era); };
    find('.showcase-environments').append(btn);
  }
  tierButton.onclick = () => show(tiers.hidden ? 'tiers' : 'hall');
  listButton.onclick = () => show(list.hidden ? 'list' : 'hall');
  find('.showcase-mix').onclick = () => {
    for (const person of items) {
      if (!(person.banners?.length>1)) continue;
      const alternatives = person.banners.map(directory.bannerFiles).filter(v=>v.preview!==person.preview);
      Object.assign(person,alternatives[Math.floor(Math.random()*alternatives.length)]);
    }
    render();
  };

  function hint() {
    const touch = matchMedia('(pointer:coarse)').matches;
    const gesture = touch ? (full.open?'上下にスワイプ':'左右にスワイプ') : (full.open?'スクロール':'ドラッグ');
    find('.showcase-hint').textContent = gesture+'で移動　'+(touch?'タップ':'クリック')+'で詳細';
    expand.title = full.open ? '全画面を閉じる' : '全画面表示';
    expand.setAttribute('aria-label', expand.title);
    expand.setAttribute('aria-pressed', String(full.open));
    expand.querySelector('path').setAttribute('d',full.open?'M5 5l14 14M19 5 5 19':'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
  }
  function leaveFull() {
    if (!full.open) return;
    full.close();
    root.insertBefore(content,full);
    root.style.height = '';
    hint();
    resize();
    expand.focus({preventScroll:true});
  }
  expand.onclick = () => {
    if (full.open) return leaveFull();
    root.style.height = root.offsetHeight+'px';
    full.append(content);
    full.showModal();
    hint();
    resize();
    expand.focus({preventScroll:true});
  };
  full.oncancel = e => { e.preventDefault(); leaveFull(); };
  window.addEventListener('popstate',leaveFull);
  hint();

  function visibility() {
    prevFrame = 0;
    if (!inside || document.hidden) {
      cancelAnimationFrame(scheduled);
      scheduled = 0;
      drag = null;
      scene.classList.remove('dragging');
      return;
    }
    if (!currentEra) selectEra(directory.environments[0]);
    else if (!hall.hidden) resize();
    else if (!list.hidden) {
      for (const [index,button] of [...grid.children].entries()) {
        const person = items[index];
        const art = button.querySelector('.showcase-art');
        if (art.firstChild?.getAttribute('src')!==person.preview) setArt(art,person);
      }
    } else {
      for (const button of tiers.querySelectorAll('[data-key]')) {
        const person = items.find(it=>it.key===button.dataset.key);
        if (person) button.querySelector('img').src = person.preview;
      }
    }
    if (playing || goal!==pos) schedule();
  }
  new ResizeObserver(resize).observe(scene);
  new IntersectionObserver(([entry]) => {
    inside = entry.isIntersecting;
    visibility();
  },{rootMargin:'120px'}).observe(root);
  document.addEventListener('visibilitychange',visibility);
})();
