(() => {
  const storageKey = 'gb-archive.favorite-rulings.v1';
  const pageSize = 25;
  const renamedCards = new Map([
    ['真六武衆-シエン', '真六武衆－シエン'],
    ['ワンハンドレット・アイ・ドラゴン', 'ワンハンドレッド・アイ・ドラゴン'],
    ['XX-セイバー ガトムズ', 'XX－セイバー ガトムズ']
  ]);
  let pageIndex = 0;
  let selectedCard = null;
  window.SITE_MENU_PAGES.favorites = {
    title: 'お気に入りカード',
    html: '<section class="favorite-help" aria-label="お気に入りの使い方"></section><div id="favoriteRulings"></div>'
  };

  function setSpeech(help, expanded) {
    help.classList.toggle('is-compact', !expanded);
    for (const button of help.querySelectorAll('.favorite-actor')) {
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', button.dataset.name + (expanded ? 'のセリフを閉じる' : 'のセリフを表示') + '（2体とも）');
    }
  }

  function showGuides(help, hasSaved) {
    if (!help.childElementCount) addGuides(help);
    if (help.dataset.saved === String(hasSaved)) return;
    help.dataset.saved = String(hasSaved);
    setSpeech(help, !hasSaved);
  }

  function addGuides(help) {
    const guide = (kind,src,label,lines) => {
      const row = document.createElement('div');
      row.className = 'favorite-guide ' + kind;
      const bubble = document.createElement('div');
      bubble.className = 'favorite-bubble';
      bubble.innerHTML = lines.map(line=>'<p>'+window.ArchivePhrases(line)+'</p>').join('');
      bubble.id = kind + '-speech';
      const actor = document.createElement('button');
      actor.type = 'button';
      actor.className = 'favorite-actor';
      actor.dataset.name = label;
      actor.setAttribute('aria-controls','favorite-ruby-speech favorite-ribbon-speech');
      actor.append(window.ArchiveCharacter(src,label));
      actor.addEventListener('click', () => setSpeech(help, help.classList.contains('is-compact')));
      row.append(actor,bubble);
      help.append(row);
    };
    guide('favorite-ruby','./images/guide/RubyStar.webp?v=648','赤い星のタコモンスター',[
      '自分が使う|カードの裁定や、|対戦相手から|よく聞かれる質問は、|お気に入り登録して|おくと便利だよ♪',
      '★を押すと登録、|もう一度押すと|解除できるよ〜'
    ]);
    guide('favorite-ribbon','./images/guide/RibbonStar.webp?v=648','黄色い星のモンスター',[
      'カードを選ぶと、|保存した質問と回答を|まとめて読めるぜ。',
      '対戦中に相手と|素早く裁定を|確認できるな！'
    ]);
    help.insertAdjacentHTML('beforeend','<small class="favorite-storage">保存先はこのブラウザです。</small>');
  }

  function currentLocation(record) {
    const moved = window.findRelocatedQa?.(record.card, record.id);
    const current = moved ? { ...record, ...moved } : record;
    return { ...current, card: publishedCategoryTitle(current.card) };
  }

  function readSaved() {
    const raw = localStorage.getItem(storageKey);
    let records;
    try { records = JSON.parse(raw || '[]'); } catch { return []; }
    if (!Array.isArray(records)) return [];
    return records
      .filter(record => typeof record?.card === 'string' && typeof record.id === 'string')
      .map(record => ({ ...record, card: renamedCards.get(record.card) || record.card }))
      .map(currentLocation);
  }
  let saved = [];
  try { saved = readSaved(); } catch { /* The archive is readable even when storage is blocked. */ }

  function sameRuling(record, card, id) {
    if (record.card !== card) return false;
    if (record.id === id) return true;
    const entry = findCard(card)?.qa?.find(qa => qa.managementId === id);
    return Boolean(entry && qaMatchesId(entry, normalizedManagementId(record.id)));
  }

  function starButton(card, id, pressed) {
    const title = pressed ? 'お気に入りから外す' : 'お気に入りに保存';
    return `<button type="button" class="ruling-star" data-favorite-id="${escapeHtml(id)}" data-favorite-card="${escapeHtml(card)}" aria-label="この裁定のお気に入り" title="${title}" aria-pressed="${pressed}"><span aria-hidden="true">${pressed ? '★' : '☆'}</span></button>`;
  }

  function rulingStar(item, entry) {
    const id = entry.managementId;
    return id ? starButton(item.name, id, saved.some(record => sameRuling(record, item.name, id))) : '';
  }

  function cardTile(name) {
    const item = findCard(name);
    const original = item?.imageVariants?.[0]?.src || item?.image || item?.cardImages?.[0] || item?.coverImage;
    const preview = original && (window.CARD_IMAGE_PREVIEWS?.[original] || original);
    const image = preview ? `<img src="${escapeHtml(preview)}" data-original="${escapeHtml(original)}" alt="" loading="lazy" decoding="async">` : '';
    const label = escapeHtml(displayBfText(name));
    return `<button type="button" class="favorite-tile" data-favorite-select="${escapeHtml(name)}" aria-label="${label}に関する保存済みの裁定" title="${label}">${image}<span${image ? ' hidden' : ''}>${label}</span></button>`;
  }

  function savedQuestions(name, records) {
    const item = findCard(name);
    const shownIds = new Set();
    const rows = records.map(record => {
      const entry = item?.qa?.find(qa => qaMatchesId(qa, normalizedManagementId(record.id)));
      const id = entry?.managementId || record.id;
      if (shownIds.has(id)) return '';
      shownIds.add(id);
      let question = `<span>掲載終了の裁定（${escapeHtml(id)}）</span>`;
      if (entry) {
        const href = qaShareUrl(name, id, '', record.mode || 'all');
        const answers = entry.answers?.length ? entry.answers : [entry];
        const body = answers.map(part => {
          const label = entry.humor ? '' : environmentLabel(qaEnvironments(part, item));
          return `<div class="favorite-answer"><b>A</b><div class="answer-body">${renderAnswer(part.answer, null, part.qaReference, part.answerLinks)}
            ${part.displayRulingDate ? `<small>（${escapeHtml(part.displayRulingDate)}）</small>` : ''}
            ${label ? `<small class="favorite-format">対応：${escapeHtml(label)}</small>` : ''}</div></div>`;
        }).join('');
        const note = entry.sharedAnswerNote && entry.answers?.length ? renderAnswer(entry.answer) : '';
        question = `<div class="favorite-qa"><a class="favorite-question" href="${escapeHtml(href)}" data-favorite-open="${escapeHtml(id)}"><b>Q</b><span>${isDifficultQa(entry) ? '【難解】' : ''}${escapeHtml(cleanQaText(entry.question).replaceAll('**', ''))}</span></a>
          ${body}${note}${qaImagesPanel(entry, item)}
          <a class="favorite-source" href="${escapeHtml(href)}" data-favorite-open="${escapeHtml(id)}">元のQ&amp;Aを開く ›</a></div>`;
      }
      return `<li>${question}${starButton(name, id, true)}</li>`;
    });
    return `<section class="favorite-card"><button type="button" data-favorite-back>‹ カード一覧に戻る</button><h3 tabindex="-1">${escapeHtml(displayBfText(name))}</h3><ul>${rows.join('')}</ul></section>`;
  }

  function renderSaved() {
    const host = document.getElementById('favoriteRulings');
    if (!host) return;
    const help = host.previousElementSibling;
    const names = [...new Set(saved.map(record => record.card))];
    const pageCount = Math.ceil(names.length / pageSize);
    const selectedIndex = names.indexOf(selectedCard);
    if (help) {
      help.hidden = selectedIndex >= 0;
      if (!help.hidden) showGuides(help, names.length > 0);
    }
    if (selectedIndex >= 0) {
      pageIndex = Math.floor(selectedIndex / pageSize);
      host.innerHTML = savedQuestions(selectedCard, saved.filter(record => record.card === selectedCard));
      return;
    }
    selectedCard = null;
    pageIndex = Math.max(0, Math.min(pageIndex, pageCount - 1));
    if (!pageCount) {
      host.innerHTML = '<p class="favorites-empty">お気に入りに登録した裁定はまだありません。</p>';
      return;
    }
    const start = pageIndex * pageSize;
    const tiles = names.slice(start, start + pageSize).map(cardTile).join('');
    const pages = pageCount > 1 ? `<nav class="favorite-pages" aria-label="お気に入りのページ"><button type="button" data-favorite-page="-1"${pageIndex === 0 ? ' disabled' : ''}>‹ 前へ</button><span>${pageIndex + 1} / ${pageCount}</span><button type="button" data-favorite-page="1"${pageIndex === pageCount - 1 ? ' disabled' : ''}>次へ ›</button></nav>` : '';
    host.innerHTML = `<div class="favorite-deck">${tiles}</div>${pages}`;
  }

  function openSaved(name = null) {
    selectedCard = name;
    pageIndex = 0;
    renderSaved();
  }

  document.addEventListener('click', event => {
    const host = event.target.closest('#favoriteRulings');
    if (!host) return;
    const tile = event.target.closest('[data-favorite-select]');
    if (tile) {
      selectedCard = tile.dataset.favoriteSelect;
      renderSaved();
      host.querySelector('h3')?.focus();
      return;
    }
    const back = event.target.closest('[data-favorite-back]');
    const page = event.target.closest('[data-favorite-page]');
    if (!back && !page) return;
    const previous = selectedCard;
    selectedCard = null;
    if (page) pageIndex += Number(page.dataset.favoritePage);
    renderSaved();
    const tiles = [...host.querySelectorAll('[data-favorite-select]')];
    (tiles.find(t => t.dataset.favoriteSelect === previous) || tiles[0])?.focus();
  });

  function refresh() {
    for (const button of document.querySelectorAll('.result-section .ruling-star')) {
      const pressed = saved.some(record => sameRuling(record, button.dataset.favoriteCard, button.dataset.favoriteId));
      button.setAttribute('aria-pressed', String(pressed));
      button.title = pressed ? 'お気に入りから外す' : 'お気に入りに保存';
      button.firstElementChild.textContent = pressed ? '★' : '☆';
    }
    renderSaved();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.ruling-star');
    if (!button) return;
    const card = button.dataset.favoriteCard;
    const id = button.dataset.favoriteId;
    const inMenu = button.closest('#favoriteRulings');
    const buttons = inMenu && [...inMenu.querySelectorAll('.ruling-star')];
    const index = buttons ? buttons.indexOf(button) : -1;
    try {
      const records = readSaved();
      const remaining = records.filter(record => !sameRuling(record, card, id));
      if (remaining.length === records.length && !inMenu) remaining.unshift({card, id, mode: environmentMode});
      localStorage.setItem(storageKey, JSON.stringify(remaining));
      saved = remaining;
    } catch {
      let error = button.parentElement.querySelector('.favorite-error');
      if (!error) {
        error = document.createElement('span');
        error.className = 'favorite-error';
        error.setAttribute('role', 'alert');
        button.after(error);
      }
      error.textContent = '保存できませんでした。ブラウザのストレージ設定をご確認ください。';
      return;
    }
    refresh();
    if (inMenu) {
      const remaining = inMenu.querySelectorAll('.ruling-star');
      (remaining[Math.min(index, remaining.length - 1)] || inMenu.querySelector('[data-favorite-select]') || menuPageTitle).focus();
    }
  });

  document.addEventListener('error', event => {
    const img = event.target;
    if (!img.matches?.('.favorite-tile img')) return;
    if (img.getAttribute('src') !== img.dataset.original) img.src = img.dataset.original;
    else {
      img.hidden = true;
      img.nextElementSibling.hidden = false;
    }
  }, true);

  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    try { saved = readSaved(); } catch { return; }
    refresh();
  });

  window.RulingFavorites = {rulingStar, openSaved, resolveMovedQuestions() { saved = saved.map(currentLocation); }};
})();
