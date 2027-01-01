// Full-size card-pool reference. Keep zoom local to the dialog so the archive stays at the same scroll position.
(() => {
  const menu=document.getElementById('siteMenu');
  function openRange(trigger) {
    const original=trigger.querySelector('img');
    const dialog=document.createElement('dialog');
    dialog.className='fm-viewer';
    dialog.setAttribute('aria-label',original.alt);
    dialog.innerHTML=`<div class="fm-viewport"></div>
      <div class="fm-zoom-controls">
        <button type="button" data-minus aria-label="縮小">−</button>
        <button type="button" data-fit aria-label="全体を表示">全体</button>
        <button type="button" data-plus aria-label="拡大">＋</button>
        <button type="button" data-close autofocus>閉じる</button>
      </div>`;
    const view=dialog.querySelector('.fm-viewport');
    const img=original.cloneNode();
    view.append(img);
    document.body.append(dialog);
    let scale=1, x=0, y=0, moved=false;
    const pointers=new Map();
    const clamp=(n,max)=>Math.max(-max,Math.min(max,n));
    const minus=dialog.querySelector('[data-minus]');
    const plus=dialog.querySelector('[data-plus]');
    const fit=dialog.querySelector('[data-fit]');
    function render() {
      x=clamp(x,Math.max(0,(img.offsetWidth*scale-view.clientWidth)/2));
      y=clamp(y,Math.max(0,(img.offsetHeight*scale-view.clientHeight)/2));
      img.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+scale+')';
      view.classList.toggle('is-zoomed',scale>1);
      minus.disabled=scale<=1;
      plus.disabled=scale>=6;
    }
    // Anchor scaling to the pinch midpoint, tracking its movement as well as the distance.
    function zoom(factor,cx=0,cy=0,dx=0,dy=0) {
      const next=Math.max(1,Math.min(6,scale*factor));
      x=cx+(x-cx)*next/scale+dx;
      y=cy+(y-cy)*next/scale+dy;
      scale=next;
      render();
    }
    function reset(){ scale=1; x=y=0; render(); }
    function center() {
      const [a,b=a]=pointers.values();
      const r=view.getBoundingClientRect();
      return {x:(a.clientX+b.clientX-r.left-r.right)/2,
              y:(a.clientY+b.clientY-r.top-r.bottom)/2,
              distance:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))};
    }
    let start;
    view.addEventListener('pointerdown',e=>{
      if (e.button!==0 || pointers.size>=2) return;
      if (!pointers.size) {start=e; moved=false;}
      else moved=true;
      view.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,e);
    });
    view.addEventListener('pointermove',e=>{
      if (!pointers.has(e.pointerId)) return;
      if (!moved && Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)<6) return;
      moved=true;
      const a=center();
      pointers.set(e.pointerId,e);
      const b=center();
      zoom(b.distance/a.distance,a.x,a.y,b.x-a.x,b.y-a.y);
    });
    view.addEventListener('pointerup',e=>{
      if (!pointers.delete(e.pointerId)) return;
      if (Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)>=6) moved=true;
    });
    // Closing on pointerup would send the following tap to the button beneath the dialog.
    view.addEventListener('click',()=>{
      if (!moved && !pointers.size) dialog.close();
    });
    view.addEventListener('lostpointercapture',e=>{
      if (pointers.delete(e.pointerId)) moved=true;
    });
    view.addEventListener('wheel',e=>{
      e.preventDefault();
      const r=view.getBoundingClientRect();
      zoom(Math.exp(-e.deltaY*.002),e.clientX-(r.left+r.right)/2,e.clientY-(r.top+r.bottom)/2);
    },{passive:false});
    minus.onclick=()=>zoom(1/1.5);
    plus.onclick=()=>zoom(1.5);
    fit.onclick=reset;
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    dialog.addEventListener('keydown',e=>{
      if (e.key==='+' || e.key==='=') plus.click();
      else if (e.key==='-') minus.click();
      else if (e.key==='0') reset();
      else if (e.key==='ArrowLeft') zoom(1,0,0,48,0);
      else if (e.key==='ArrowRight') zoom(1,0,0,-48,0);
      else if (e.key==='ArrowUp') zoom(1,0,0,0,48);
      else if (e.key==='ArrowDown') zoom(1,0,0,0,-48);
      else return;
      e.preventDefault();
    });
    const observer=new ResizeObserver(render);
    observer.observe(view);
    dialog.addEventListener('close',()=>{
      observer.disconnect();
      dialog.remove();
      if (trigger.isConnected) trigger.focus({preventScroll:true});
    },{once:true});
    dialog.showModal();
    reset();
  }
  menu.addEventListener('click',e=>{
    const trigger=e.target.closest('.fm-range [data-range]');
    if (trigger) openRange(trigger);
  });
  window.addEventListener('hashchange',()=>document.querySelector('dialog.fm-viewer[open]')?.close());
})();
