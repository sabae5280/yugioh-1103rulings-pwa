(() => {
  const storageKey = 'gb-archive.favorite-rulings.v1';
  window.SITE_MENU_PAGES.favorites = {
    title: 'お気に入りカード',
    html: '<p class="favorites-note">対戦中によく聞かれる裁定は、質問の横にある☆で保存できます。質問をタップすると、その裁定を開けます。カード画像からは、そのカードで最後に保存した裁定を開けます。</p><p class="favorites-device">このブラウザに保存されます。</p><div id="favoriteRulings"></div>'
  };

  function readSaved() {
    const raw = localStorage.getItem(storageKey);
    let records;
    try { records = JSON.parse(raw || '[]'); } catch { return []; }
    return Array.isArray(records) ? records.filter(record => typeof record?.card === 'string' && typeof record.id === 'string') : [];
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

  function favoriteLink(item, entry, mode, content, className, label = '') {
    const href = qaShareUrl(item.name, entry.managementId, '', mode || 'all');
    return `<a class="${className}" href="${escapeHtml(href)}" data-favorite-open="${escapeHtml(entry.managementId)}"${label ? ` aria-label="${escapeHtml(label)}"` : ''}>${content}</a>`;
  }

  function cardGroup(name, records) {
    const item = findCard(name);
    const rows = records.map(record => ({record, entry: item?.qa?.find(qa => qaMatchesId(qa, normalizedManagementId(record.id)))}));
    const first = rows.find(row => row.entry);
    const original = item?.imageVariants?.[0]?.src || item?.image || item?.cardImages?.[0] || item?.coverImage;
    const thumbnail = original ? `<img src="${escapeHtml(window.CARD_IMAGE_PREVIEWS?.[original] || original)}" data-original="${escapeHtml(original)}" alt="" loading="lazy" decoding="async">` : '';
    const cover = thumbnail && first ? favoriteLink(item, first.entry, first.record.mode, thumbnail, 'favorite-cover', `${name}の裁定を開く：${cleanQaText(first.entry.question)}`) : '';
    return `<section class="favorite-card">${cover}<div class="favorite-card-body"><h3>${escapeHtml(displayBfText(name))}</h3>
      <ul>${rows.map(({record, entry}) => {
        const question = entry ? favoriteLink(item, entry, record.mode, escapeHtml(cleanQaText(entry.question).replaceAll('**', '')), 'favorite-question') : `<span>掲載終了の裁定（${escapeHtml(record.id)}）</span>`;
        return `<li>${question}${starButton(name, entry?.managementId || record.id, true)}</li>`;
      }).join('')}</ul></div></section>`;
  }

  function renderSaved() {
    const host = document.getElementById('favoriteRulings');
    if (!host) return;
    const groups = new Map();
    for (const record of saved) {
      if (!groups.has(record.card)) groups.set(record.card, []);
      groups.get(record.card).push(record);
    }
    host.innerHTML = [...groups].map(([name, records]) => cardGroup(name, records)).join('') || '<p class="favorites-empty">まだ保存した裁定はありません。</p>';
  }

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
      (remaining[Math.min(index, remaining.length - 1)] || menuPageTitle).focus();
    }
  });

  document.addEventListener('error', event => {
    const img = event.target;
    if (!img.matches?.('.favorite-cover img')) return;
    if (img.getAttribute('src') !== img.dataset.original) img.src = img.dataset.original;
    else img.closest('.favorite-cover').hidden = true;
  }, true);

  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    try { saved = readSaved(); } catch { return; }
    refresh();
  });

  window.RulingFavorites = {rulingStar, renderSaved};
})();
