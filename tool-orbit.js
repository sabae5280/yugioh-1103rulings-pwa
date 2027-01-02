// The four original links remain usable if this enhancement cannot load.
(() => {
  const home = document.getElementById('toolsHome');
  const links = [...home.querySelectorAll('.tool-row')];
  if (links.length !== 4) return;
  // This preview is deliberately not a link. Only the diamond is selectable.
  const planned = document.createElement('div');
  planned.setAttribute('role', 'group');
  planned.setAttribute('aria-disabled', 'true');
  links.push(planned);
  const labels = ['ダメステ表', '裁定資料・PDF', '裁定決定', '収縮ちゃん', 'エンドフェイズ'];
  const titles = links.slice(0,-1).map(link => link.querySelector('span').firstChild.textContent.trim());
  titles.push('エンドフェイズ自動処理');
  const names = titles.map((title,i) => i === 3 ? title + '（ステータス自動計算）' : title);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.createElement('div');
  stage.className = 'relic-stage';
  stage.innerHTML = `
    <div class="relic-view">
      <div class="relic-window"></div>
      <button class="relic-prev" type="button" aria-label="前のツール"></button>
      <button class="relic-next" type="button" aria-label="次のツール"></button>
    </div>
    <div class="relic-choices" role="group" aria-label="ツールを選ぶ">
    </div>
    <span class="visually-hidden" role="status" aria-live="polite"></span>`;
  const portal = stage.querySelector('.relic-window');
  const options = stage.querySelector('.relic-choices');
  const status = stage.querySelector('[role="status"]');
  const choices = links.map((link, i) => {
    link.className = 'relic-door';
    link.dataset.relic = i;
    const locked = link === planned;
    link.setAttribute('aria-label', names[i] + (locked ? '　実装予定' : 'を開く'));
    link.innerHTML = `<span class="relic-scene" aria-hidden="true"></span>
      <span class="relic-caption"><strong>${titles[i]}</strong>${i === 3 ? '<small>ステータス自動計算</small>' : ''}</span>
      <span class="relic-open">${locked ? '実装予定' : '開く<span aria-hidden="true"></span>'}</span>`;
    portal.append(link);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.relic = i;
    button.className = 'relic-choice';
    button.setAttribute('aria-label', names[i] + (locked ? '（実装予定）を表示' : 'を選ぶ'));
    button.innerHTML = `<span class="relic-float"><span class="relic-gem" aria-hidden="true"><span class="relic-scene"></span></span>
      <span class="relic-name">${labels[i]}</span></span>`;
    options.append(button);
    return button;
  });
  let current = -1;
  let flight, previewed = false;
  function select(i, animate = true) {
    current = (i + links.length) % links.length;
    const button = choices[current], selected = links[current];
    for (const [j, link] of links.entries()) {
      link.hidden = current !== j;
      choices[j].setAttribute('aria-pressed', String(current === j));
    }
    stage.dataset.active = current;
    if (!animate) return;
    previewed = true;
    status.textContent = names[current] + (selected === planned ? 'は実装予定です。' : 'を選択。円の中か、同じひし形を押すと開きます。');
    flight?.remove();
    selected.getAnimations?.().forEach(anim => anim.cancel());
    if (reduced.matches || !stage.animate || !stage.offsetWidth) return;
    const target = selected.getBoundingClientRect();
    const source = button.querySelector('.relic-gem').getBoundingClientRect();
    const x = source.left + source.width/2 - (target.left + target.width/2);
    const y = source.top + source.height/2 - (target.top + target.height/2);
    const ghost = document.createElement('span');
    ghost.className = 'relic-flight';
    ghost.dataset.relic = current;
    ghost.setAttribute('aria-hidden', 'true');
    ghost.innerHTML = '<span class="relic-scene"></span>';
    portal.append(ghost);
    flight = ghost;
    const anim = ghost.animate([
      { transform: `translate(${x}px,${y}px) scale(${source.width/target.width})`, borderRadius:'10%', opacity:.8 },
      { transform:'translate(0,0) scale(1)', borderRadius:'50%', opacity:1, offset:.83 },
      { transform:'translate(0,0) scale(1)', borderRadius:'50%', opacity:0 }
    ], { duration:480, easing:'cubic-bezier(.22,.72,.22,1)' });
    anim.onfinish = anim.oncancel = () => ghost.remove();
    selected.animate([{ opacity:.12 },{ opacity:1 }], {duration:310, easing:'ease-out'});
  }
  choices.forEach((button, i) => button.addEventListener('click', () => {
    if (i === current && previewed) {
      if (links[i] !== planned) links[i].click();
    }
    else select(i);
  }));
  stage.querySelector('.relic-prev').onclick = () => select(current - 1);
  stage.querySelector('.relic-next').onclick = () => select(current + 1);
  options.addEventListener('keydown', event => {
    const step = { ArrowLeft:-1, ArrowUp:-1, ArrowRight:1, ArrowDown:1 }[event.key];
    if (!step || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    select(choices.indexOf(event.target) + step);
    choices[current].focus({preventScroll:true});
  });
  select(0, false);
  const backdrop = document.createElement('div');
  backdrop.className = 'relic-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.innerHTML = '<span class="relic-seven"></span><span class="relic-sweep"></span>';
  const note = document.createElement('div');
  note.className = 'relic-note';
  note.setAttribute('role', 'note');
  note.setAttribute('aria-label', 'ツール利用時の注意');
  note.innerHTML = `<strong><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M10.35 3.65a1.9 1.9 0 0 1 3.3 0l8.5 14.75a1.9 1.9 0 0 1-1.65 2.85h-17a1.9 1.9 0 0 1-1.65-2.85z"/>
      <path d="M12 9v5m0 3v.1" stroke-width="2.4"/>
    </svg>デジタル移行途中です。</strong>各ツールには不備や不具合が想定されます。以前さばえが作成した、<a href="#library" data-menu-page="library">PDF版</a>も併せてご活用くださいませ。`;
  home.append(backdrop, stage, note);
  home.classList.add('relic-ready');
})();
