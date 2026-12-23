(() => {
 const notice=document.querySelector('.site-notice');
 const release=window.SITE_RELEASE;
 const history=window.RECENT_UPDATES||[];
 // 資料を公開したときも、掲示板には直近のカード・テーマ更新件数を表示する。
 const cardHistory=history.filter(entry=>!entry.menuPage&&!entry.referenceOnly);
 const latest=cardHistory[0];
 const latestBatch=latest?cardHistory.filter(entry=>latest.batch?entry.batch===latest.batch:entry.date===latest.date):[];
 const updatedCount=new Set(latestBatch.map(entry=>entry.card)).size;
 const track=notice.querySelector('.notice-track');
 const original=track.textContent;
 track.replaceChildren();
 const parts=original.split(/(ファンメイドの非公式サイト|各権利者|運営・ジャッジ)/);
 for(const [i,text] of parts.entries()){const span=document.createElement('span');span.textContent=text;if(i%2)span.className='led-accent-'+i;track.append(span);}
 const releaseText=`　 ◆ 直近のカード・テーマ更新：${updatedCount}枚　 ◆ サイト最終更新日：${release.updated.replaceAll('-','/')}　`;
 const status=document.createElement('span');status.className='led-release';status.textContent=releaseText;track.append(status);
 notice.querySelector('.visually-hidden').textContent=original+releaseText;
 const full=document.querySelector('#noticeDialog p');full.textContent=original+releaseText;
 const dialog=document.querySelector('#noticeDialog'),opener=document.querySelector('#noticeOpen');
 opener.addEventListener('click',()=>dialog.showModal());
 document.querySelector('#noticeClose').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>opener.focus());
 const updates=document.querySelector('#recentUpdates');
 // 同じ公開分に監修者デッキの変更がある場合も、履歴を途中で切らない。
 const releaseCount=history[0]?.batch?history.filter(entry=>entry.batch===history[0].batch).length:0;
 for(const entry of history.slice(0,Math.max(15, latestBatch.length, releaseCount))){
  const li=document.createElement('li'),button=document.createElement('button'),time=document.createElement('time'),heading=document.createElement(entry.removed?'span':'a'),detail=document.createElement('span');
  time.dateTime=entry.date;time.textContent=entry.date.replaceAll('-','/');
  heading.className='update-heading';heading.textContent=`${displayBfText(entry.card)}　${entry.change||`Q&A ${entry.added}件追加`}`;heading.title=heading.textContent;
  if(!entry.removed){
   const guide=Object.hasOwn(window.MR2Guides || {},entry.menuPage);
   if(guide) heading.href=window.mr2GuideURL(entry.menuPage);
   else if(entry.menuPage==='damageStep'){
    heading.href=document.getElementById('damageStepLink').href;
   }else if(entry.credit) heading.href='#credit='+encodeURIComponent(entry.credit);
   else heading.href=entry.menuPage?'#'+entry.menuPage:'#card='+encodeURIComponent(entry.card);
   heading.addEventListener('click',event=>{
    if(guide||entry.menuPage==='damageStep'||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(entry.menuPage){
     menuOrigin=heading;
     if(entry.credit){
      window.history.replaceState(window.history.state,'',heading.hash);
      openLinkedLocation();
     }else openMenu(entry.menuPage);
     return;
    }
    closeMenu();
    navigateToCard(entry.card);
   });
  }
  detail.className='update-detail';detail.textContent=displayBfText(entry.summary);detail.title=detail.textContent;
  button.type='button';button.setAttribute('aria-expanded','false');button.setAttribute('aria-label',entry.card+'の更新内容を展開');button.append(detail);li.append(time,heading,button);updates.append(li);
  button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(expanded));li.classList.toggle('is-expanded',expanded);});
 }
 const toggleUpdates=document.querySelector('#toggleUpdates');
 const rows=Array.from(updates.children);
 function showUpdates(expanded){
  rows.slice(1).forEach(row=>{row.hidden=!expanded;});
  toggleUpdates.hidden=rows.length<2;
  toggleUpdates.setAttribute('aria-expanded',String(expanded));
  toggleUpdates.textContent=expanded?'最新1件に戻す':`最近${rows.length}件を見る`;
  updates.classList.toggle('show-history',expanded);
  updates.scrollTop=0;
 }
 showUpdates(false);
 toggleUpdates.addEventListener('click',()=>showUpdates(toggleUpdates.getAttribute('aria-expanded')==='false'));
 // Trap keyboard focus within the existing menu without changing guide behavior.
 const menu=document.querySelector('#siteMenu');
 // The standalone damage-step sheet has a direct return link, including in installed apps.
 if(location.hash==='#menu'){
  window.history.replaceState(window.history.state,'',location.pathname+location.search);
  openMenu();
  document.getElementById('damageStepLink').focus({preventScroll:true});
 }
 menu.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const items=[...menu.querySelectorAll('button,a[href],summary,[tabindex="0"]')].filter(el=>el.getClientRects().length&&!el.disabled);
  const first=items[0],last=items.at(-1);
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
 });
})();
