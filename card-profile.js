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

  // Only reviewed printings get the switch. Cost spans belong to individual
  // effects, and never change the wording stored in GBCardRecords.
  const effectTags = {
    9755: { // レスキュー・ラビット
      versions: ['v1'],
      breakBefore: 'この効果で特殊召喚したモンスターは',
      rows: [
        {type: '効果外テキスト', tone: 'rule'},
        {type: '起動効果', location: 'フィールド', targets: false,
          cost: {kind: '自身を除外', text: '自分フィールド上に表側表示で存在するこのカードをゲームから除外'},
          activation: '特殊召喚できる同名の通常モンスター２体がデッキに必要',
          resolution: '２体を特殊召喚できなければ１体も特殊召喚しない'},
        {type: '残存効果（付与）', tone: 'residual', unofficial: true,
          resolution: '裏側表示になると破壊の適用がなくなる'},
        {type: '効果外テキスト', tone: 'rule', namedLimit: true}
      ]
    },
    8469: { // 鬼ガエル
      versions: ['v1', 'v2'],
      rows: [
        {type: '分類されない効果（召喚ルール）', tone: 'rule',
          procedure: '手札の水属性モンスターを捨てるのは特殊召喚の手順'},
        {type: '誘発効果（任意）', location: 'フィールド', targets: false,
          timing: '時の任意', damageStep: true,
          activation: '召喚・反転召喚・特殊召喚に成功した時',
          resolution: '墓地へ送るモンスターを処理時に選ぶ'},
        {type: '起動効果', location: 'フィールド', targets: false,
          cost: {kind: '手札に戻す', text: {
            v1: '自分フィールド上に存在するモンスター１体を手札に戻す',
            v2: '自分フィールド上のモンスター１体を手札に戻す'
          }},
          activation: '自分メインフェイズ。追加召喚前の再発動は環境による',
          resolution: 'このターンに追加で召喚できるのは１体まで',
          environmentQa: 'R-LLDPSZ9B'}
      ]
    },
    5399: { // 王宮の弾圧。カードの発動だけなら無効にする効果のコストは不要。
      versions: ['v1','v2','v3'],
      breakBefore: 'この効果は相手プレイヤーも使用する事ができる。',
      rows: [
        {type: '効果の発動', location: '魔法＆罠ゾーン', targets: false, chain: true, damageStep: false,
          cost: {kind: 'ＬＰを払う', text: {v1: '８００ライフを払う', v2: '８００ライフポイントを払う', v3: '８００ライフポイントを払う'}},
          activation: '特殊召喚を無効にするタイミング、または特殊召喚を含む効果に直接チェーン',
          resolution: '魔法＆罠ゾーンに表側表示で存在する必要がある'},
        {type: '効果を使えるプレイヤー', tone: 'rule'}
      ],
      rowCounts: {v1: 1},
      cardActivationQa: 'R-EMV9FYAB'
    }
  };

  const preferenceKey = 'gb.showEffectTags';
  let tagsOn = false;
  try { tagsOn = localStorage.getItem(preferenceKey) === '1'; } catch {}
  const printViews = new Map();

  function badge(text, tone, title = '') {
    return `<span class="gbp-tag gbp-tag-${tone}"${title ? ` title="${esc(title)}"` : ''}>${esc(text)}</span>`;
  }

  function qaTag(name, id, label) {
    const hash = new URLSearchParams({card: name, qa: id, env: 'all'});
    return `<a class="gbp-tag gbp-tag-alert gbp-tag-link" href="#${esc(hash.toString())}" data-gbp-qa="${id}" aria-label="${esc(label)}のQ&Aを開く">${esc(label)}<span aria-hidden="true">↘</span></a>`;
  }

  function effectPassage(text, row, version, name) {
    const tags = [badge(row.type, row.tone || 'active', row.unofficial ? '非公式用語' : '')];
    if (row.location) tags.push(badge(row.location + 'で発動', 'place'));
    if (row.targets != null) tags.push(badge(row.targets ? '対象を取る' : '対象を取らない', 'target'));
    if (row.chain != null) tags.push(badge(row.chain ? 'チェーンブロックを作る' : 'チェーンブロックを作らない', 'rule'));
    if (row.damageStep === true) {
      tags.push('<a class="gbp-tag gbp-tag-ds gbp-tag-link" href="./damage-step-reference.png" data-gbp-ds aria-label="ダメステ発動可。ダメージステップ早見表へ">ダメステ発動可<span aria-hidden="true">↘</span></a>');
    } else if (row.damageStep === false) {
      tags.push(badge('ダメステ発動不可', 'rule'));
    }
    if (row.timing === '時の任意') tags.push(badge('時の任意（タイミングを逃す場合あり）', 'alert'));
    if (row.namedLimit) tags.push(badge('注意：名称ターン1', 'alert'));
    if (row.environmentQa) tags.push(qaTag(name, row.environmentQa, '注意：環境による裁定差あり'));

    let body = esc(text);
    if (row.cost) {
      const cost = typeof row.cost.text === 'string' ? row.cost.text : row.cost.text[version];
      if (!cost || !text.includes(cost)) return '';
      const start = text.indexOf(cost);
      // Keep the last word and its marker together even across mobile line breaks.
      const tail = cost.slice(-2);
      body = esc(text.slice(0, start)) + `<span class="gbp-cost">${esc(cost.slice(0, -tail.length))}<span class="gbp-cost-end">${esc(tail)}<span class="gbp-cost-label">コスト</span></span></span>` + esc(text.slice(start + cost.length));
    }
    return `<div class="gbp-passage"><div class="gbp-tags">${tags.join('')}</div><p>${body}</p></div>`;
  }

  function printView(d,index) {
    const version = d.sets[index][4];
    const text = d.texts[version];
    const key = d.cid + ':' + version;
    const config = effectTags[d.cid];
    if (printViews.has(key)) return printViews.get(key);
    const lines = text.split('\n');
    const material=lines.length>1 && /シンクロ|エクシーズ|融合/.test(d.stats.kind);
    const plain = lines.map((p,i)=>`<p${!i && material?' class="gbp-material"':''}>${esc(p)}</p>`).join('');
    if (!config?.versions.includes(version)) return {plain};
    const parts = config.breakBefore ? text.replace(config.breakBefore, '\n' + config.breakBefore).split('\n') : lines;
    if (parts.length !== (config.rowCounts?.[version] ?? config.rows.length) || !parts.every(Boolean)) return {plain};
    const rows = parts.map((part, i) => effectPassage(part, config.rows[i], version, d.name));
    if (!rows.every(Boolean)) return {plain};
    if (config.cardActivationQa) {
      rows.push(`<div class="gbp-activation-note">${qaTag(d.name, config.cardActivationQa, 'カードの発動のみならLP不要')}<small>特殊召喚を無効にするタイミングでは、カードの発動と同時に無効にする効果も発動する。</small></div>`);
    }
    const view = {key, plain, tagged: rows.join('')};
    printViews.set(key, view);
    return view;
  }

  function bodyText(d,index) {
    const view = printView(d,index);
    if (!view.tagged) return view.plain;
    return `<div data-gbp-print="${view.key}">${tagsOn ? view.tagged : view.plain}</div>`;
  }
  function effectSwitch() {
    return `<button type="button" class="gbp-effect-switch" role="switch" aria-label="効果タグ表示" aria-checked="${tagsOn}">
      <span>効果タグ表示</span><span class="gbp-track" aria-hidden="true"><span>${tagsOn ? 'ON' : 'OFF'}</span></span>
    </button>`;
  }
  function setTags(on) {
    tagsOn = on;
    try { localStorage.setItem(preferenceKey, on ? '1' : '0'); } catch {}
    document.querySelectorAll('.gbp-effect-switch').forEach(btn => {
      btn.setAttribute('aria-checked', String(on));
      btn.querySelector('.gbp-track span').textContent = on ? 'ON' : 'OFF';
    });
    document.querySelectorAll('[data-gbp-print]').forEach(el => {
      const view = printViews.get(el.dataset.gbpPrint);
      if (view) el.innerHTML = on ? view.tagged : view.plain;
    });
  }

  // Keep the source records and comparison view available for future use.
  const showProfileExtras = false;
  function firstPrint(d) {
    return d.sets.filter(p=>p[0]===d.sets[0][0]).map(([day,code,title,,version,slug])=>{
      // A future pack image can be registered by product slug, shared by all cards.
      const cover=window.GBPackImages?.[slug];
      return `<details class="gbp-origin">
        <summary><b>初出</b>${date(day)}<strong>${esc(code || '型番なし')}</strong><span class="visually-hidden">収録商品名</span></summary>
        <p>${esc(title)}</p>
        ${cover?`<img loading="lazy" decoding="async" src="${esc(cover)}" alt="${esc(title)}のパッケージ">`:''}
      </details>`;
    }).join('');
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
      <div class="gbp-copy"><div class="gbp-caption"><span>${token?'生成条件・ステータス':'カードテキスト'}</span>${!token && effectTags[d.cid] && printView(d,index).tagged ? effectSwitch() : ''}</div>
      ${token?`<p>${esc(d.note)}</p>`:bodyText(d,index)}</div>
      ${token?'':firstPrint(d)}
      ${token || showProfileExtras ? `<div class="gbp-folds">${showProfileExtras ? effects(item) : ''}${token?`<p class="gbp-links">${link(db(d.parent),'生成元の公式DBを見る ↗')}</p>`:historyList(d,index)}</div>` : ''}</div>`;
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
    const toggle = e.target.closest('.gbp-effect-switch');
    if (toggle) { setTags(!tagsOn); return; }
    const jump = e.target.closest('[data-gbp-qa], [data-gbp-ds]');
    if (jump && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      const body = jump.closest('.ruling-body');
      const qa = jump.dataset.gbpQa;
      const dest = body?.querySelector(qa ? `.qa-item[data-qa-id="${qa}"]` : '.damage-step-reference__link');
      // The link itself still works when a search filter hides the target Q&A.
      if (dest) {
        e.preventDefault();
        if (qa) dest.open = true;
        (qa ? dest.querySelector('summary') : dest).focus({preventScroll: true});
        dest.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
      return;
    }
    const btn=e.target.closest('[data-gbp-tab]');
    if(!btn)return;
    const panel=btn.closest('.gbp');
    panel.querySelectorAll('[data-gbp-tab]').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
    panel.querySelectorAll('[data-gbp-sheet]').forEach(el=>el.hidden=el.dataset.gbpSheet!==btn.dataset.gbpTab);
  });
  return {render};
})();
