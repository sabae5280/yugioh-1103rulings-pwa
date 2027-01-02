// 収縮ちゃん用。公開中のカード情報と検索表記を使い、計算状態は持たない。
window.ShrinkCards = (() => {
  "use strict";

  // 「？」は手入力の対象。印刷された０とは区別する。
  const stat = value => Number.isFinite(value) ? value : null;

  function get(name) {
    const item = findCard(name);
    if (!item) return null;
    const member = profileMembers.get(normalize(name));
    const records = window.GBCardRecords[item.name];
    const record = member ? records[member.index] : item.type === "category" ? null : records?.[0];
    const stats = record?.stats || {};
    const img = (member ? item.cardImages?.[member.index]
      : item.imageVariants?.[0]?.src || item.image || item.cardImages?.[0]) || "";
    return {
      name: member?.name || item.name, target: item.name,
      type: member ? stats.type : item.type, kind: stats.kind || "",
      atk: stat(stats.atk), def: stat(stats.defense),
      attribute: stats.attribute || "", race: stats.race || "",
      level: stats.level ?? null, rank: stats.rank ?? null,
      search: [...(member ? [record?.reading, item.reading] : cardSearchReadings(item)),
        ...(item.aliases || []), record?.passcode].filter(Boolean),
      cid: record?.cid ?? null, en: record?.en || "",
      img, thumb: window.CARD_IMAGE_PREVIEWS?.[img] || img
    };
  }

  function href(cardOrName) {
    const card = typeof cardOrName === "string" ? get(cardOrName) : cardOrName;
    if (!card?.target) return "";
    const member = card.name !== card.target ? "&member=" + encodeURIComponent(card.name) : "";
    return "#card=" + encodeURIComponent(card.target) + member;
  }

  // 初めて検索した時だけ索引を作る。共通ページでは各カード固有の読みを使う。
  let monsters;
  function buildIndex() {
    const index = [];
    for (const item of allRulings) {
      const group = hasProfileMembers(item);
      if (item.type !== "monster" && !group) continue;
      for (const record of window.GBCardRecords[item.name] || []) {
        const card = get(group ? record.name : item.name);
        if (card?.type !== "monster") continue;
        const keys = [card.name, ...card.search, card.en];
        index.push({card, keys: [...new Set(keys.map(normalize).filter(Boolean))]});
      }
    }
    return index;
  }

  function search(query, limit = 12) {
    monsters ??= buildIndex();
    const tokens = searchTokens(query);
    const whole = tokens.join("");
    const exact = [], prefix = [], other = [];
    for (const {card, keys} of monsters) {
      if (keys.includes(whole)) exact.push(card);
      else if (keys.some(key => key.startsWith(whole))) prefix.push(card);
      else if (tokens.every(t => keys.some(key => key.includes(t)))) other.push(card);
    }
    return [...exact, ...prefix, ...other].slice(0, Math.max(0, limit));
  }

  return {get, href, search};
})();
