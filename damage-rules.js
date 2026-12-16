'use strict';
(()=>{
  // Rules stay above the table. Opening a note must never resize the rows.
  for(const button of document.querySelectorAll('[data-layer]')){
    const pane=byId(button.dataset.layer);
    button.setAttribute('aria-controls',pane.id);
    button.onclick=()=>modal(pane);
  }
  byId('move').onclick=()=>modal(navigatorPanel);
  byId('toTop').onclick=()=>{
    navigatorPanel.close();
    restoreReadingSize();
    viewport.scrollTo(0,0);
    viewport.focus({preventScroll:true});
  };
})();
(()=>{
  const layer=byId('battleCases');
  const cases=Array.from(layer.querySelectorAll('.cases article'));
  const buttons=Array.from(layer.querySelectorAll('.caseTabs button'));
  function select(index){
    cases.forEach((item,n)=>item.hidden=n!==index);
    buttons.forEach((btn,n)=>btn.setAttribute('aria-pressed',String(n===index)));
  }
  buttons.forEach((btn,n)=>btn.onclick=()=>{
    select(n);
    const header=layer.querySelector('.modalhead');
    const tabs=layer.querySelector('.caseTabs');
    layer.scrollTop+=tabs.getBoundingClientRect().top-header.getBoundingClientRect().bottom;
  });
  select(0);
})();
