// The archive owns the images and rulings. This panel only reads them.
window.GBProfile = (() => {
  const envs = ['1103', '1209', '1402'];
  const labels = ['禁止', '制限', '準制限', '無制限', '未登場'];
  const colors = {風属性:'#6ce2c0', 炎属性:'#ff9f88', 水属性:'#8ecaff', 光属性:'#f7d77e', 闇属性:'#c5abff', 地属性:'#e8b994', 神属性:'#efcf89', spell:'#60e1c4', trap:'#f09fc7'};
  const gadgets = {6155:['レッド','#ff9489','イエロー'],6156:['イエロー','#f5d364','グリーン'],6151:['グリーン','#80dfa7','レッド']};
  const esc = value => escapeHtml(value ?? '');
  const date = d => `<time datetime="${d}">${d.replaceAll('-','.')}<\/time>`;
  const link = (url,text,attr='') => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" ${attr}>${text}</a>`;
  const db = id => 'https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid='+id+'&ope=2&request_locale=ja';

  function stats(d) {
    const s=d.stats;
    const kind=[s.attribute, s.rank ? 'ランク '+s.rank : s.level ? 'レベル '+s.level : '',s.race,s.kind.replaceAll('／','・')].filter(Boolean);
    const values = s.atk == null ? '' : `<div class="gbp-stats"><span>ATK <strong>${esc(s.atk)}</strong></span><i></i><span>DEF <strong>${esc(s.defense)}</strong></span></div>`;
    const limits = !d.limits ? '' : `<div class="gbp-limits" aria-label="環境別の禁止・制限">${d.limits.map((status,i) =>
      link('https://www.yugioh-card.com/japan/event/limitregulation/index.php?list=20'+envs[i],
        `<b>${envs[i]}</b><span>${esc(status)}</span>`,`class="gbp-limit l${labels.indexOf(status)}" title="${envs[i]}の公式リストを開く"`)).join('')}</div>`;
    return `<div class="gbp-main"><div class="gbp-eyebrow">${esc(d.en || '冥府の使者ゴーズ')}</div>
      <div class="gbp-kind"><b>${esc(kind[0])}</b>${kind.slice(1).map(x=>`<span>${esc(x)}</span>`).join('')}</div>${values}${limits}</div>`;
  }

  // Each row describes one passage in the archived printing, in reading order.
  const effectTags = {
    9755: { // レスキュー・ラビット
      versions: ['v1'],
      breakBefore: 'この効果で特殊召喚したモンスターは',
      rows: [
        {type: '効果外テキスト', tone: 'rule'},
        {type: '起動効果', location: 'フィールド'},
        {type: '残存効果（非公式）', tone: 'residual'},
        {type: '効果外テキスト', tone: 'rule'}
      ]
    },
    8469: { // 鬼ガエル
      versions: ['v1', 'v2'],
      rows: [
        {type: '分類されない効果（召喚ルール）', tone: 'rule'},
        {type: '誘発効果（任意）', location: 'フィールド'},
        {type: '起動効果', location: 'フィールド'}
      ]
    }
  };

  function effectPassage(text, {type, tone = 'active', location}) {
    const place = location
      ? `<span class="gbp-tag gbp-tag-place">${esc(location)}で発動</span>`
      : '';
    return `<div class="gbp-passage">
      <div class="gbp-tags"><span class="gbp-tag gbp-tag-${tone}">${esc(type)}</span>${place}</div>
      <p>${esc(text)}</p>
    </div>`;
  }

  function bodyText(d,index) {
    const version = d.sets[index][4];
    const text = d.texts[version];
    const tags = effectTags[d.cid];
    if (tags?.versions.includes(version)) {
      const passages = tags.breakBefore
        ? text.replace(tags.breakBefore, '\n' + tags.breakBefore).split('\n')
        : text.split('\n');
      if (passages.length === tags.rows.length && passages.every(Boolean)) {
        return passages.map((part, i) => effectPassage(part, tags.rows[i])).join('');
      }
    }
    const lines = text.split('\n');
    const material=lines.length>1 && /シンクロ|エクシーズ|融合/.test(d.stats.kind);
    return lines.map((p,i)=>`<p${!i && material?' class="gbp-material"':''}>${esc(p)}</p>`).join('');
  }
  function firstPrint(d) {
    return d.sets.filter(p=>p[0]===d.sets[0][0]).map(([day,code,title,route])=>
      `<div class="gbp-origin"><div><b>初出</b>${date(day)}<strong>${esc(code || '型番なし')}</strong></div><p>${esc(title)}</p><small>${esc(route)}</small></div>`).join('');
  }
  function effects(item) {
    // Use existing site wording without inferring rulings from printed text.
    const lines=String(item.overview || '').split('\n').map(x=>x.trim().replace(/^[▷・]\s*/, ''));
    const hits=lines.filter(t=>t && !t.startsWith('■') && /誘発即時効果|誘発効果|起動効果|永続効果|リバース効果|効果外テキスト|コスト|対象に取|対象を取|強制効果|任意効果/.test(t));
    if(!hits.length) return '';
    return `<details><summary>効果の分類・発動条件</summary><div><p class="gbp-note">基本情報から抜粋</p>${[...new Set(hits)].map(t=>`<p>${esc(t)}</p>`).join('')}</div></details>`;
  }
  function historyList(d,index) {
    const rows=d.sets.map(([day,code,title,route,version,slug],i)=>{
      const other=version!==d.sets[index][4];
      const compare=other ? `<details class="gbp-original"><summary>この版のテキスト</summary><div>${bodyText(d,i)}</div></details>` : '';
      return `<li><div>${date(day)}<strong>${esc(code || '型番なし')}</strong>${i===d.image?'<b>画像</b>':''}${i===index?'<b>本文</b>':''}</div>
        <p>${esc(title)}</p><small>${esc(route)}　${link('https://ocg-card.com/list/'+slug+'/','収録別資料 ↗')}</small>${compare}</li>`;
    }).join('');
    return `<details><summary>収録履歴・テキストの違い <small>${d.sets.length}件</small></summary><div>
      <p class="gbp-note">日本語版　2014年3月19日まで</p><ol>${rows}</ol>
      <div class="gbp-links">${d.passcode?`<span>パスワード　${esc(d.passcode)}</span>`:''}${link(db(d.cid),'公式DBで現行版を見る ↗')}</div></div></details>`;
  }
  function sheet(d,item,art,i,index,hidden) {
    const token=!!d.parent;
    const tone=gadgets[d.cid]?.[1] || colors[d.stats.attribute || d.stats.type] || '#86dce0';
    const name=gadgets[d.cid] ? `<div class="gbp-identity"><h4>${esc(d.name)}</h4></div>` : '';
    return `<div class="gbp-sheet" data-gbp-sheet="${i}"${hidden?" hidden":""} style="--tone:${tone}">
      ${art?`<div class="gbp-art">${art}</div>`:''}${name}${stats(d)}
      <div class="gbp-copy"><div class="gbp-caption"><span>${token?'生成条件・ステータス':'カードテキスト'}</span></div>
      ${token?`<p>${esc(d.note)}</p>`:bodyText(d,index)}</div>
      ${token?'':firstPrint(d)}
      <div class="gbp-folds">${effects(item)}${token?`<p class="gbp-links">${link(db(d.parent),'生成元の公式DBを見る ↗')}</p>`:historyList(d,index)}</div></div>`;
  }
  function render(item,art,mode) {
    const records=window.GBCardRecords?.[item.name];
    if(!Array.isArray(records))return '';
    const many=records.length>1, variants=records[0].before != null;
    const multi=many||variants;
    const entries=variants?[records[0],records[0]]:records;
    const active=variants && (mode==='all'||mode==='1402-only') ? 1 : 0;
    const controls=multi ? `<div class="gbp-images">${art}</div><div class="gbp-switch-title">${variants?'環境別テキスト':'カードを選択<span>矢印は手札に加えるカード</span>'}</div>
      <div class="gbp-tabs${variants?' gbp-pair':''}" role="group" aria-label="カード情報の切り替え">${entries.map((d,i)=>{
        const [name,tone,to]=gadgets[d.cid]||[i?'1402':'1103・1209','#90d9ff'];
        return `<button type="button" data-gbp-tab="${i}" aria-pressed="${i===active}" style="--tone:${tone}"><strong>${name}</strong>${variants?`<small>${i?'エラッタ後':'エラッタ前'}</small>`:`<span>攻 ${d.stats.atk} <i>／</i> 守 ${d.stats.defense}</span><small>→ ${to}</small>`}</button>`;
      }).join('')}</div>` : '';
    const sheets=entries.map((d,i)=>{
      return sheet(d,item,multi?'':art,i,variants && !i ? d.before : d.selected, i!==active);
    }).join('');
    return `<section class="gbp${multi?' gbp-multi':''}" aria-label="カード情報">${controls}${sheets}</section>`;
  }
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-gbp-tab]');
    if(!btn)return;
    const panel=btn.closest('.gbp');
    panel.querySelectorAll('[data-gbp-tab]').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
    panel.querySelectorAll('[data-gbp-sheet]').forEach(el=>el.hidden=el.dataset.gbpSheet!==btn.dataset.gbpTab);
  });
  return {render};
})();
