// The four original links remain usable if this enhancement cannot load.
(() => {
  const home = document.getElementById('toolsHome');
  const links = [...home.querySelectorAll('.tool-row')];
  const labels = ['ダメステ表', '収縮ちゃん', '裁定資料', '裁定決定'];
  const captions = ['発動できるタイミングを確認', '攻撃力・守備力の変化を計算', '早見表と原本の画像・PDF', '裁定を決める手順を確認'];
  if (links.length !== labels.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = document.createElement('div');
  stage.className = 'relic-stage';
  stage.innerHTML = `
    <div class="relic-view">
      <div class="relic-window"></div>
      <span class="relic-frame" aria-hidden="true"></span>
      <button class="relic-prev" type="button" aria-label="前のツール"></button>
      <button class="relic-next" type="button" aria-label="次のツール"></button>
    </div>
    <div class="relic-choices" role="group" aria-label="ツールを選ぶ">
      <div class="relic-compass" aria-hidden="true"><i></i></div>
    </div>
    <span class="visually-hidden" role="status" aria-live="polite"></span>`;
  const portal = stage.querySelector('.relic-window');
  const options = stage.querySelector('.relic-choices');
  const status = stage.querySelector('[role="status"]');
  const titles = links.map(a => a.querySelector('span').firstChild.textContent.trim());
  const choices = links.map((link, i) => {
    link.className = 'relic-door';
    link.dataset.relic = i;
    link.setAttribute('aria-label', titles[i] + 'を開く　' + captions[i]);
    link.innerHTML = `<span class="relic-scene" aria-hidden="true"></span>
      <span class="relic-caption"><strong>${titles[i]}</strong><small>${captions[i]}</small></span>
      <span class="relic-open">開く<span aria-hidden="true"></span></span>`;
    portal.append(link);
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.relic = i;
    button.className = 'relic-choice';
    button.setAttribute('aria-label', titles[i] + 'を選ぶ');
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
    status.textContent = titles[current] + 'を選択。円の中か、同じひし形を押すと開きます。';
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
    if (i === current && previewed) links[i].click();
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
  home.append(stage);
  home.classList.add('relic-ready');
})();
