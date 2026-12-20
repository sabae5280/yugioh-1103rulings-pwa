// Keep the comparison and the card index tied to the same registered card names.
window.DestinationGuide = (() => {
  const title = 'カードの種類と行き先を変更する効果';
  const topic = '【' + title + '】';
  const traps = '【罠（トラップ）モンスター】';
  const beasts = '《宝玉獣》共通効果';
  const hat = 'マジカルシルクハット', fissure = '次元の裂け目';
  const zoma = '死霊ゾーマ', slime = 'メタル・リフレクト・スライム';
  const phalanx = 'ドラグニティ－ファランクス', relinquished = 'サクリファイス';
  const pegasus = '宝玉獣 サファイア・ペガサス', ruby = '宝玉獣 ルビー・カーバンクル';
  const battle = [
    { effect: '永続効果', rows: [
      { cards: ['アマゾネス訓練生'], result: 'bottom' },
      { cards: ['グレイヴ・キーパー'], result: 'deck' },
      { cards: ['レッサー・デーモン', '混沌の黒魔術師'], result: 'banish' }
    ] },
    { effect: '誘発効果', rows: [
      { cards: ['イビリチュア・メロウガイスト'], result: 'deck' },
      { cards: ['聖導騎士イシュザーク', '異次元の狂獣'], result: 'banish' }
    ] }
  ];
  const groups = [
    ...battle.map(group => [group.effect, group.rows.flatMap(row => row.cards)]),
    ['行き先を変更する魔法', [fissure]],
    ['モンスターとして扱う魔法・罠', [hat, zoma, slime]],
    ['装備魔法に関するカード', [phalanx, relinquished]],
    ['永続魔法として扱う宝玉獣', [pegasus, ruby]]
  ];
  const cards = new Set(groups.flatMap(([, names]) => names));
  const related = new Set([...cards, topic, traps, beasts]);

  function link(name) {
    if (!related.has(name)) return '';
    return `<a class="dest-open" href="#destinations" data-dest-open aria-haspopup="dialog">
      <span>早見表</span><span>${title}</span><span aria-hidden="true">›</span></a>`;
  }
  function card(name, label = name, art = name) {
    const src = findCard(art)?.image;
    const image = src ? `<span class="dest-art"><img alt="" src="${escapeHtml(src)}"></span>` : '';
    const text = escapeHtml(label).replace(/(アマゾネス|・(?!罠)|聖導騎士|異次元の|シルクハット|で出た|^罠)/g, '$1<wbr>');
    return `<a class="dest-card" data-dest-card="${escapeHtml(name)}" href="#card=${encodeURIComponent(name)}">
      ${image}<span>${text}${name === '混沌の黒魔術師' ? '<small>（旧効果）</small>' : ''}</span></a>`;
  }
  function result(key, note = '') {
    const labels = { bottom:'デッキの<wbr>一番下', deck:'デッキ', banish:'除外', grave:'墓地' };
    return `<td class="dest-${key}">${labels[key]}${note}</td>`;
  }
  function comparison() {
    return `<section aria-labelledby="dest-battle">
      <h3 id="dest-battle"><span>01</span>戦闘で破壊されたカードの行き先</h3>
      <table class="dest-battle" aria-labelledby="dest-battle">
        <thead><tr><th scope="col" class="dest-type">効果の種類</th><th scope="col">効果を適用するカード</th>
          <th scope="col">一般的な<wbr>モンスター</th>
          <th scope="col">${card(hat,'シルクハットで出た魔法・罠')}</th>
          <th scope="col">${card(traps, '罠モンスター', zoma)}</th>
        </tr></thead>
        ${battle.map(({effect, rows}, i) => `<tbody class="dest-effect-${i}">
          <tr class="dest-narrow"><th colspan="4" scope="rowgroup">${effect}</th></tr>
          ${rows.map(({cards, result:key}, j) => `<tr>
            ${j === 0 ? `<th scope="rowgroup" class="dest-type" rowspan="${rows.length}">${effect}</th>` : ''}
            <th scope="row" class="dest-example">${cards.map(name => card(name)).join('')}</th>
            ${result(key)}${result(key)}${result(i === 0 ? 'grave' : key)}</tr>`).join('')}
        </tbody>`).join('')}
      </table>
      <ul>
        <li>グレイヴ・キーパーは、他のモンスター同士の戦闘にも適用する。</li>
        <li>メロウガイストは、デッキに戻す効果を発動し、適用した場合。</li>
        <li>混沌の黒魔術師は3環境とも禁止カード。比較のため、エラッタ前の効果を掲載。</li>
      </ul>
    </section>
    <section aria-labelledby="dest-fissure">
      <h3 id="dest-fissure"><span>02</span><span>${card(fissure,'《次元の裂け目》')}適用中のカードの行き先</span></h3>
      <p class="dest-callout">上表のモンスター効果が適用される場合、《次元の裂け目》で行き先は変わらない。</p>
      <p>他に行き先を変更する効果が適用されていない場合は、下表のとおり処理する。</p>
      <table class="dest-status" aria-labelledby="dest-fissure">
        <thead><tr><th scope="col">フィールド<wbr>での扱い</th><th scope="col">カードの例</th><th scope="col">行き先</th></tr></thead>
        <tbody>
          <tr><th scope="rowgroup" rowspan="2">モンスター<wbr>のみ</th><td class="dest-example">一般的なモンスター</td>${result('banish')}</tr>
          <tr><td class="dest-example">${card(hat, '《マジカルシルクハット》で出た魔法・罠')}</td>${result('banish','※')}</tr>
        </tbody><tbody>
          <tr><th scope="row">モンスター<wbr>兼罠</th><td class="dest-example">${card(zoma,'自身の効果で特殊召喚した《死霊ゾーマ》等の「罠モンスター」')}</td>${result('grave')}</tr>
        </tbody><tbody>
          <tr><th scope="rowgroup" rowspan="2">装備魔法</th><td class="dest-example">${card(phalanx,'装備中の《ドラグニティ－ファランクス》')}</td>${result('grave')}</tr>
          <tr><td class="dest-example">${card(relinquished,'《サクリファイス》に装備されたモンスター')}</td>${result('grave')}</tr>
        </tbody><tbody>
          <tr><th scope="row">永続魔法</th><td class="dest-example">${card(beasts,'魔法＆罠ゾーンに置かれた「宝玉獣」',pegasus)}</td>${result('grave')}</tr>
        </tbody>
      </table>
      <p class="dest-foot">※ 3環境とも除外。1402環境のみ、当時は調整中だったため「難解」扱い。</p>
    </section>`;
  }
  function index() {
    return [...groups, ['共通解説', [traps, beasts]]].map(([label, names]) =>
      `<section><h3>${label}</h3><div class="dest-grid">${names.map(name => card(name)).join('')}</div></section>`
    ).join('');
  }

  let dialog, body, opener, library, view;
  const scroll = {};
  function select(next, position = 0) {
    if (view) scroll[view] = body.scrollTop;
    view = next;
    dialog.querySelectorAll('[data-dest-view]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.destView === view));
    });
    body.querySelectorAll('[data-dest-panel]').forEach(panel => panel.hidden = panel.dataset.destPanel !== view);
    body.scrollTop = position;
  }
  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'dest-guide';
    dialog.setAttribute('aria-labelledby', 'dest-title');
    dialog.innerHTML = `<header>
      <div class="dest-head"><div><p>1103 ・ 1209 ・ 1402 環境</p><h2 id="dest-title">${title}</h2></div>
        <button type="button" class="dest-close" aria-label="早見表を閉じる" autofocus>×</button></div>
      <div class="dest-switch" role="group" aria-label="表示切り替え">
        <button type="button" data-dest-view="table">早見表</button>
        <button type="button" data-dest-view="cards">カード一覧 <span>${cards.size}</span></button>
      </div>
    </header>
    <div class="dest-body" tabindex="0">
      <div data-dest-panel="table">${comparison()}</div>
      <div data-dest-panel="cards" hidden>${index()}</div>
      <footer>${card(topic,'この早見表の解説・Q&Aを見る　›')}</footer>
    </div>`;
    document.body.append(dialog);
    body = dialog.querySelector('.dest-body');
    dialog.querySelector('.dest-close').onclick = () => dialog.close();
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('dest-active');
      if (location.hash === '#destinations') history.replaceState(null, '', location.pathname + location.search);
      if (opener?.isConnected) opener.focus({preventScroll:true});
    });
    dialog.addEventListener('click', event => {
      const tab = event.target.closest('[data-dest-view]');
      if (tab) {
        const key = tab.dataset.destView;
        if (key !== view) select(key, scroll[key]);
        return;
      }
      const target = event.target.closest('[data-dest-card]');
      if (!target || modified(event)) return;
      event.preventDefault();
      const origin = { view, scroll:{...scroll, [view]:body.scrollTop}, library,
        focus: [...body.querySelectorAll('[data-dest-card]')].indexOf(target),
        source: opener?.closest('.ruling-card')?.dataset.cardName };
      opener = null;
      dialog.close();
      if (library) {
        document.querySelector('.reference-dialog[open]')?.close();
        if (!siteMenu.hidden) closeMenu();
      }
      navigateToCard(target.dataset.destCard, '', null, origin);
    });
  }
  function open(trigger, origin) {
    if (!dialog) build();
    if (dialog.open) return;
    opener = trigger;
    library = !!trigger?.closest('.reference-dialog');
    view = null;
    Object.assign(scroll, {table:0, cards:0}, origin?.scroll);
    dialog.showModal();
    document.documentElement.classList.add('dest-active');
    const key = origin?.view || 'table';
    select(key, scroll[key]);
    if (origin) body.querySelectorAll('[data-dest-card]')[origin.focus]?.focus({preventScroll:true});
  }
  function restore(origin) {
    let trigger;
    if (origin.library) {
      openMenu();
      document.querySelector('[data-open-library]').click();
      trigger = document.querySelector('.reference-dialog [data-dest-open]');
    } else if (origin.source) {
      trigger = [...document.querySelectorAll('.ruling-card')].find(item =>
        item.dataset.cardName === origin.source)?.querySelector('[data-dest-open]');
    }
    open(trigger, origin);
  }
  function modified(event) {
    return event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  }
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-dest-open]');
    if (!trigger || modified(event)) return;
    event.preventDefault();
    open(trigger);
  });
  function followHash() {
    if (location.hash === '#destinations') open();
  }
  document.addEventListener('DOMContentLoaded', followHash);
  window.addEventListener('hashchange', followHash);
  return { link, restore, topic };
})();
