const list = document.querySelector("#rulingList");
const count = document.querySelector("#resultCount");
const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#submitSearch");
let searchCueTimer;
const clearButton = document.querySelector("#clearButton");
const resetButton = document.querySelector("#resetButton");
const emptyState = document.querySelector("#emptyState");
const filters = document.querySelector("#filters");
const installButton = document.querySelector("#installButton");
const imageLightbox = document.querySelector("#imageLightbox");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxClose = document.querySelector("#lightboxClose");
const advancedToggle = document.querySelector("#advancedToggle");
const advancedPanel = document.querySelector("#advancedPanel");
const advancedFilters = document.querySelector("#advancedFilters");
const siteMenu = document.querySelector("#siteMenu");
const menuPageTitle = document.querySelector("#menuPageTitle");
const menuPageBody = document.querySelector("#menuPageBody");
const homeButton = document.querySelector("#homeButton");
const backToTopButton = document.querySelector("#backToTop");
const rowNavigation = document.querySelector("#rowNavigation");
const shareStatus = document.querySelector("#shareStatus");

let submittedQuery = "";
let pairSearch = null;
const cardSearchAliases = new Map(Object.entries(window.RULING_SEARCH_CONFIG?.cardAliases || {})
  .map(([alias, name]) => [normalize(alias), normalize(name)]));
let currentFilter = "all";
let activeQaSearchItem = null;
let activeQaSearchId = null;
let activeDifficultSearch = false;
let deferredPrompt = null;
let referencedCardName = null;
const selectedEnvironments = new Set(['1103', '1209', '1402']);
const environmentModes = {
  'all': ['1103', '1209', '1402'], '1103': ['1103'],
  '1209': ['1103', '1209'], '1209-only': ['1209'], '1402-only': ['1402']
};
const environmentNames = { all: '全ての掲載カード', '1103': '1103環境', '1209': '1209環境', '1209-only': '1209新規カード・新規裁定', '1402-only': '1402新規カード・新規裁定' };
// Each new visit starts with all cards; old saved environment filters must not hide results.
let environmentMode = 'all';
function setEnvironmentMode(mode) {
  environmentMode = Object.hasOwn(environmentModes, mode) ? mode : 'all';
  updateMerrowExamples(environmentMode);
  window.applyDisclosureUpdates615([merrowCard], environmentMode);
  applyCardStyle(merrowCard);
  window.applyCopyEdits623([merrowCard]);
  selectedEnvironments.clear();
  environmentModes[environmentMode].forEach(e => selectedEnvironments.add(e));
  document.querySelectorAll('input[name="environmentMode"]').forEach(input => {
    input.checked = input.value === environmentMode;
    input.closest('label').classList.toggle('is-primary', input.checked);
  });
  document.querySelector('#environmentSummary').textContent = environmentNames[environmentMode];
}
const advancedSelections = new Map();
const cardNavigationStack = [];
const backToCardButton = document.querySelector("#backToCard");

const isStandaloneDisplay = (typeof window.matchMedia === "function" && (
  window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: fullscreen)").matches
)) || navigator.standalone === true;
document.documentElement.classList.toggle("is-standalone", Boolean(isStandaloneDisplay));

const typeLabels = { monster: "モンスター", spell: "魔法", trap: "罠", category: "テーマ共通効果", guide: "詳細解説" };
const kanaRows = [
  { id: "a", label: "ア行", pattern: /^[あいうえおぁぃぅぇぉ]/ },
  { id: "ka", label: "カ行", pattern: /^[かきくけこがぎぐげご]/ },
  { id: "sa", label: "サ行", pattern: /^[さしすせそざじずぜぞ]/ },
  { id: "ta", label: "タ行", pattern: /^[たちつてとだぢづでど]/ },
  { id: "na", label: "ナ行", pattern: /^[なにぬねの]/ },
  { id: "ha", label: "ハ行", pattern: /^[はひふへほばびぶべぼぱぴぷぺぽ]/ },
  { id: "ma", label: "マ行", pattern: /^[まみむめも]/ },
  { id: "ya", label: "ヤ行", pattern: /^[やゆよゃゅょ]/ },
  { id: "ra", label: "ラ行", pattern: /^[らりるれろ]/ },
  { id: "wa", label: "ワ行", pattern: /^[わをん]/ }
];

const searchConfig = window.RULING_SEARCH_CONFIG || { terms: [], aliases: {}, cardTags: {}, qaTags: {} };
const filterGroups = [
  { id: 'rulingTerms', label: '裁定関連用語（非公式含む）', options: searchConfig.terms.map(term => term.label) },
  { id: 'monsterTags', label: 'モンスターの分類', options: ['通常モンスター', '効果モンスター', 'リバース効果', 'チューナー', '儀式', '融合', 'シンクロ', 'エクシーズ', 'トゥーン', 'スピリット', 'ユニオン', 'デュアル'] },
  { id: 'spellType', label: '魔法の分類', options: ['通常魔法', '速攻魔法', '装備魔法', '永続魔法', 'フィールド魔法', '儀式魔法'] },
  { id: 'trapType', label: '罠の分類', options: ['通常罠', '永続罠', 'カウンター罠'] },
  { id: 'otherTags', label: '裁定の特徴', options: ['難解な裁定・ジャッジ確認案件', 'エラッタ'] }
];


const handTrapArticle = {
  title: "〖1103〗TGワーウルフはいつ出せるのか？〖裁定〗",
  url: "https://oo-arashi.hatenablog.com/entry/2025/03/23/194630",
  image: "https://cdn-ak.f.st-hatena.com/images/fotolife/o/oo-arashi/20250311/20250311113030.jpg",
  description: "《TG ワーウルフ》の発動タイミングと、1103当時の手札誘発の扱いを検討する記事。",
  siteName: "oo-arashi’s blog"
};
const mysterySpaceArticle = {
  title: "謎空間 (召喚無効、魔法罠のカードの発動無効) について",
  url: "https://andal-po.blog.jp/archives/1079147390.html",
  image: "./article-mystery-space.png",
  description: "召喚や魔法・罠カードの発動が無効になった際の処理をまとめた記事。",
  siteName: "Andal-po Blog"
};

function articleTextFor(item) {
  return [item.name, item.overview, item.summary, ...(item.details || []), ...rulingEntries(item).flatMap((entry) => [entry.question, entry.answer])]
    .filter(Boolean).join(" ");
}

function withMatchingArticles(item) {
  const text = articleTextFor(item);
  const articles = [...(item.externalArticles || [])];
  const appendUnique = (article) => {
    if (!articles.some((existing) => existing.url === article.url)) articles.push(article);
  };
  if (/手札で発動する誘発効果|手札誘発/.test(text) || /TG\s*ワーウルフ/i.test(item.name)) appendUnique(handTrapArticle);
  if (/謎空間/.test(text)) appendUnique(mysterySpaceArticle);
  return articles;
}

function cleanOverviewText(value) {
  if (value === undefined || value === null) return value;
  return String(value)
    .replace(/^【基本情報】/gm, "【基本情報 ＋ 補足】")
    .split(/\r?\n/)
    .filter((line) => !/^[■◾◾️]\s*効果補足\s*$/.test(line.trim()))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function enrichItem(item) {
  const metadata = window.CARD_METADATA?.[item.name] || {};
  const enriched = {
    ...metadata,
    ...item,
    reading: item.reading || window.CARD_READINGS?.[item.name] || metadata.reading || "",
    environments: item.environments || metadata.environments || ["1103"],
    monsterTags: item.monsterTags || metadata.monsterTags || []
  };
  if (enriched.type === "monster" && enriched.monsterTags.includes("儀式")) enriched.cardClass = "ritual";
  if (enriched.type === "monster") {
    const name = enriched.name.normalize("NFKC");
    for (const theme of ["ジャンク", "ジュラック"]) {
      if (name.includes(theme)) {
        enriched.specialTags = [...new Set([...(enriched.specialTags || []), `【${theme}】`])];
      }
    }
  }
  enriched.overview = cleanOverviewText(enriched.overview);
  enriched.summary = cleanOverviewText(enriched.summary);
  enriched.details = (enriched.details || []).map(cleanOverviewText);
  enriched.externalArticles = withMatchingArticles(enriched);
  return enriched;
}

const japaneseCollator = new Intl.Collator("ja", { numeric: true, sensitivity: "base" });
function kanaSortKey(item) {
  return (item.reading || item.name).normalize("NFKC").replace(/[・\s]/g, "");
}

const allRulings = window.RULINGS
  .map(enrichItem)
  .sort((a, b) => japaneseCollator.compare(kanaSortKey(a), kanaSortKey(b)));

// Keep Q&A IDs stable across reloads and reserve IDs already assigned to entries.
const previousManagementIds = new WeakMap();
const usedManagementIds = new Set();
const usedQaIds = new Set();
for (const item of allRulings) {
  for (const entry of item.qa || []) {
    if (entry.managementId) {
      const rawId = String(entry.managementId).replace(/^ID\s*:\s*/i, "");
      const normalizedId = rawId.startsWith("R-") ? rawId : `R-${rawId}`;
      entry.managementId = normalizedId;
      usedQaIds.add(normalizedId.slice(2).toUpperCase());
    }
  }
}

function managementIdFor(key) {
  let hash = 2166136261;
  for (const character of key) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  const range = 90000;
  let candidate = 10000 + (hash >>> 0) % range;
  while (usedManagementIds.has(String(candidate).padStart(5, "0"))) {
    candidate = 10000 + ((candidate - 10000 + 1) % range);
  }
  const id = String(candidate).padStart(5, "0");
  usedManagementIds.add(id);
  return id;
}

function qaManagementIdFor(key) {
  const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let hash = 2166136261;
  for (const character of key) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  let value = (hash >>> 0) % (36 ** 5);
  let id = "";
  for (let index = 0; index < 5; index += 1) {
    id = alphabet[value % 36] + id;
    value = Math.floor(value / 36);
  }
  while (usedQaIds.has(id)) {
    value = (value + 1) % (36 ** 5);
    let next = value;
    id = "";
    for (let index = 0; index < 5; index += 1) {
      id = alphabet[next % 36] + id;
      next = Math.floor(next / 36);
    }
  }
  usedQaIds.add(id);
  return `R-${id}`;
}

const missingQaIds = allRulings.flatMap((item) => (item.qa || [])
  .map((entry, index) => ({ entry, key: `qa:${window.managementIdSeedName(item.name)}:${index + 1}` }))
  .filter(({ entry }) => !entry.managementId))
  .sort((a, b) => a.key.localeCompare(b.key, "ja"));
for (const { entry, key } of missingQaIds) entry.managementId = qaManagementIdFor(key);

for (const item of [...allRulings].sort((a, b) => window.managementIdSeedName(a.name).localeCompare(window.managementIdSeedName(b.name), "ja"))) {
  item.overviewManagementId = item.overviewManagementId || managementIdFor(`overview:${window.managementIdSeedName(item.name)}`);
}

function normalizedManagementId(value) {
  return String(value || "").replace(/^ID\s*:\s*/i, "").replace(/^R-/i, "").replace(/[^a-z0-9]/gi, "").toUpperCase();
}
function itemByManagementId(value) {
  const wanted = normalizedManagementId(value);
  return allRulings.find((item) => [item.id, item.managementId, item.overviewManagementId, previousManagementIds.get(item)]
    .some((id) => normalizedManagementId(id) === wanted)) || null;
}
function qaMatchesId(entry, wanted) {
  return [entry.managementId, previousManagementIds.get(entry), ...(entry.managementIdAliases || [])]
    .some(id => id && normalizedManagementId(id) === wanted);
}
function rulingByManagementId(value) {
  const raw = String(value || "").trim().replace(/^ID\s*:\s*/i, "");
  if (!/^R-/i.test(raw)) {
    const item = itemByManagementId(raw);
    if (item) return { item, entry: null };
  }
  const wanted = normalizedManagementId(raw);
  for (const card of allRulings) {
    for (const entry of card.qa || []) {
      if (qaMatchesId(entry, wanted)) return { item: card, entry };
    }
  }
  return null;
}
function qaManagementSetting(settings, entry) {
  return settings?.[entry.managementId] || settings?.[previousManagementIds.get(entry)] || [];
}

function directManagementIdQuery(value) {
  const raw = String(value || "").trim().replace(/^ID\s*:\s*/i, "");
  if (/^R-[A-Z0-9-]{4,}$/i.test(raw) || /^\d{5}$/.test(raw)) {
    return rulingByManagementId(raw);
  }
  return null;
}
function appendUniqueQa(item, qa) {
  item.qa ||= [];
  const prior = item.qa.find((entry) => normalize(entry.question) === normalize(qa.question));
  if (prior) Object.assign(prior, qa);
  else item.qa.push(qa);
}
function applyAttachedDataCorrections() {
  const patch = window.CARD_DATA_CORRECTIONS || {};
  const replaceAnswerStar = (target) => {
    if (!target?.entry) return false;
    const answer = String(target.entry.answer || "");
    if (/^.*★.*$/m.test(answer)) target.entry.answer = answer.replace(/^.*★.*$/m, patch.answerSentence);
    else target.entry.answer = `${answer}${answer ? "\n" : ""}${patch.answerSentence}`;
    return true;
  };
  const answerTarget = rulingByManagementId("R-VVG6M");
  if (!replaceAnswerStar(answerTarget)) {
    const fallback = allRulings.flatMap((item) => (item.qa || []).map((entry) => ({ item, entry })))
      .find(({ entry }) => /王宮の弾圧/.test(entry.answer || "") && /⑤/.test(entry.answer || "") && /★/.test(entry.answer || ""));
    if (fallback) replaceAnswerStar(fallback);
  }

  const 露払い = allRulings.find((item) => normalize(item.name) === normalize("六武衆の露払い"));
  if (露払い) {
    露払い.overview = [露払い.overview || "", "▶このカードは発動時に他に表側表示の《六武衆》名称モンスターがあればよい。効果処理時の他の《六武衆》名称モンスターの所在は問わない。※他の旧《六武衆》モンスターは、発動時及び効果処理時まで《六武衆》名称が他に表側表示で存在しないと不発となるため注意."].filter(Boolean).join("\n");
    const target = rulingByManagementId("R-GSVXI");
    if (target?.entry) {
      target.entry.question = patch.yaitaQuestion;
      target.entry.answer = patch.yaitaAnswer;
    } else appendUniqueQa(露払い, { question: patch.yaitaQuestion, answer: patch.yaitaAnswer });
  }

  let targetCard = itemByManagementId("65733") || allRulings.find((item) => /装備ユニオン|ジュラック・グアイバ/.test(item.overview || ""));
  if (targetCard) targetCard.overview = patch["65733Overview"];

  const idTarget = rulingByManagementId("R-I75NP");
  if (idTarget?.entry) idTarget.entry.answer = patch.rI75npAnswer;
  else {
    const fallback = allRulings.flatMap((item) => (item.qa || []).map((entry) => ({ item, entry })))
      .find(({ entry }) => /墓地の《六武衆》モンスターを２体対象/.test(entry.question || ""));
    if (fallback) fallback.entry.answer = patch.rI75npAnswer;
  }

  const sixShield = allRulings.find((item) => normalize(item.name) === normalize("六尺瓊勾玉"));
  if (sixShield) appendUniqueQa(sixShield, { question: patch.sixShieldQuestion, answer: patch.sixShieldAnswer });

  const ultimate = allRulings.find((item) => normalize(item.name) === normalize("究極・背水の陣"));
  if (ultimate) {
    ultimate.overview = patch.ultimateOverview;
    for (const qa of patch.ultimateQas || []) appendUniqueQa(ultimate, qa);
  }

  targetCard = itemByManagementId("32650") || allRulings.find((item) => item.type === "category" && /六武衆/.test(item.name) && /身代わり効果/.test(item.overview || ""));
  if (targetCard) targetCard.overview = patch["32650Overview"];
}
applyAttachedDataCorrections();

// 読み込み後の旧補正に上書きされないよう、整理済みの概要・QAを最後に適用する。
for (const update of window.SAMURAI_OVERVIEW_QA_UPDATES_20261106 || []) {
  const target = itemByManagementId(update.overviewManagementId);
  if (!target) throw new Error("Missing updated card: " + update.name);
  Object.assign(target, JSON.parse(JSON.stringify(update)));
}

window.assignStandardManagementIds?.(
  allRulings,
  new Set(missingQaIds.map(({ entry }) => entry)),
  previousManagementIds,
  normalizedManagementId
);

window.applyRulingRevisions20261205?.(allRulings, [
  ...(window.H_ROW_REVISIONS_20261205 || []),
  ...(window.MERROW_TO_PUPPET_REVISIONS_20261205 || []),
  ...(window.M_ROW_QA_REVISIONS_20261205 || []),
  ...(window.VIRUS_TO_ONE_FOR_ONE_REVISIONS_20261206 || []),
  ...(window.NEGATION_OVERLAP_REVISIONS || [])
], previousManagementIds);

window.applyEndPhaseResidualEffects(allRulings);
window.applyNegationTopic(allRulings, previousManagementIds);
window.applyCardUpdates430(allRulings);
window.applyCardUpdates442(allRulings);
allRulings.find(item => item.name === "武神帝－カグツチ").qa.splice(4, 0, {
  "question": "このカードを対象に《武神器－サグサ》の効果を適用しました。\n\nこのターン、このカードが最初に戦闘・効果で破壊される際に、《武神器－サグサ》の効果を温存し、代わりにこのカードのエクシーズ素材を１つ取り除くことはできますか？",
  "answer": "いいえ、できません。\n《武神器－サグサ》の効果によってこのカードは破壊されないため、このカードの身代わり効果を適用することはできません。",
  "environments": [
    "1402"
  ],
  "managementId": "R-KG7M3Z9T"
});
allRulings.find(item => item.name === "武神器－ムラクモ").qa.push({
  "question": "このカードの効果の発動にチェーンして《強制脱出装置》が発動し、効果処理時に自分フィールド上に表側表示の獣戦士族「武神」モンスターが存在しなくなった場合、対象のカードを破壊しますか？",
  "answer": "はい、破壊します。獣戦士族「武神」モンスターが自分フィールド上に表側表示で存在する必要があるのは、この効果の発動時のみです。",
  "environments": [
    "1402"
  ],
  "managementId": "R-M9K3Z27D"
});
allRulings.find(item => item.name === "武神器－ハチ").qa.push({
  "question": "このカードの効果の発動にチェーンして《強制脱出装置》が発動し、効果処理時に自分フィールド上に表側表示の獣戦士族「武神」モンスターが存在しなくなった場合、対象の魔法・罠カードを破壊しますか？",
  "answer": "はい、破壊します。獣戦士族「武神」モンスターが自分フィールド上に表側表示で存在する必要があるのは、この効果の発動時のみです。",
  "environments": [
    "1402"
  ],
  "managementId": "R-H8C4F5WP"
});
allRulings.find(item => item.name === "武神器－ヤサカニ").qa.push({
  "question": "このカードの効果の発動にチェーンして、相手が墓地の《ライオウ》を対象に《リビングデッドの呼び声》を発動しました。\n\nこの時、さらにチェーンして自分はその《リビングデッドの呼び声》を対象に《サイクロン》を発動できますか？",
  "answer": "いいえ、発動できません。このカードの効果を発動するターン、自分は「武神」カード以外の魔法・罠・効果モンスターの効果を発動できないため、このカードの効果処理が完了する前であっても《サイクロン》を発動することはできません。",
  "environments": [
    "1402"
  ],
  "managementId": "R-Y5N7DA3J"
});
allRulings.find(item => item.name === "武神器－サグサ").qa.push({
  "question": "《武神－ヤマト》を対象に、このカードと《閃珖竜 スターダスト》の効果を適用しました。このターン、《武神－ヤマト》は２回まで破壊されなくなりますか？",
  "answer": "いいえ、１度だけ破壊されません。\n破壊される処理を行う前に両方の効果を適用した場合、最初に破壊される際に両方の効果が適用されます。\nなお、どちらか一方の効果で１度破壊を防いだ後、もう一方の効果を適用することで、次の破壊を防ぐことは可能です。",
  "environments": [
    "1402"
  ],
  "managementId": "R-S7GK9Q2A"
});
allRulings.find(item => item.name === "【破壊耐性と身代わり効果】").qa.push({
  "question": "自分の《安全地帯》の対象となっている《閃珖竜 スターダスト》が、自身を対象に効果を発動しました。\n\nその後、相手が《ブラック・ホール》を発動し、《閃珖竜 スターダスト》は破壊されませんでした。\n\n同じターンに《サイクロン》によって《安全地帯》が破壊された場合、《安全地帯》の効果によって《閃珖竜 スターダスト》は破壊されますか？",
  "answer": "いいえ、《安全地帯》は破壊されますが、《閃珖竜 スターダスト》は自身の効果によって破壊されず、フィールド上に残ります。\n[[補足:回数制限のある破壊耐性と回数制限のない破壊耐性の重複について]]\nこのサイトでは以下の根拠から、このように整理して案内します。\n▷回数制限のある破壊耐性が重複した場合、破壊処理時にそれぞれの破壊耐性が同時に適用される裁定記録が確認できます。\n▷一方、適用中は何度でも破壊を防ぐことができる効果と、回数制限のある破壊耐性が重複した場合の処理については、当時の裁定記録を確認できませんでした。\n▷現代の類似カードの裁定では、回数制限のない破壊耐性で破壊を免れた場合、回数制限のある破壊耐性は消費されません。\n▷また、TF6及びマスターデュエルでの検証においても、回数制限のない破壊耐性によって破壊を防ぐことができる場合、回数制限のある破壊耐性は消費されないことを確認しています。\n▷以上のことから、《ブラック・ホール》による破壊は《安全地帯》の効果によって防がれ、《閃珖竜 スターダスト》の破壊耐性は消費されずに残るものとして扱います。\n[[/補足]]",
  "environments": [
    "1209",
    "1402"
  ],
  "managementId": "R-S7GK9Q2C",
  "difficult": true
});
window.prepareDestinationGuide509(allRulings);
const updateMerrowExamples = window.prepareMerrowExamples(allRulings);
updateMerrowExamples(environmentMode);
allRulings.find(item => item.name === "武神－アラスダ").qa.splice(1, 0, {
  "question": "自分フィールド上にこのカードが表側表示で存在する状態で、自分のエンドフェイズに《武神－ヤマト》の効果でデッキから「武神」モンスターを手札に加えました。同じエンドフェイズに、このカードのドローする効果を発動できますか？",
  "answer": "はい、発動できます。《武神－ヤマト》の効果処理が終了した後、同じエンドフェイズ中にこのカードの効果を発動できます。",
  "environments": [
    "1402"
  ],
  "managementId": "R-6HJ2PW9T"
});
allRulings.find(item => item.name === "武神－ヒルメ").qa.splice(2, 0, {
  "question": "効果処理時に相手の手札が０枚になっていた場合、自分は手札を捨てますか？",
  "answer": "はい、自分は手札を１枚捨てます。その後、相手が手札を捨てる処理は行いません。",
  "environments": [
    "1402"
  ],
  "managementId": "R-LH7M9D2X"
});
// Keep the original names through ID assignment and the historical data revisions.
applyCategoryTitles(allRulings);
window.applyDestructionLinks(allRulings);
window.applyRulingUpdates490(allRulings);
window.applyRulingUpdates492(allRulings);
window.applyRulingUpdates494(allRulings);
window.applyRulingUpdates495(allRulings);
window.applyRulingUpdates497(allRulings);
window.applyRulingUpdates499(allRulings);
window.applyRulingUpdates503(allRulings);
window.applyRulingUpdates508(allRulings);
window.applyRulingUpdates509(allRulings, previousManagementIds);
window.applyRulingUpdates511(allRulings);
window.applyRulingUpdates521(allRulings);
window.applyRulingUpdates542(allRulings);
window.applyRulingUpdates543(allRulings);
window.applyRulingUpdates545(allRulings);
window.applyRulingUpdates546(allRulings);
// v518 《E・HERO ガイア》の半減処理
{
  const gaia = allRulings.find(item => item.name === "E・HERO ガイア");
  const barbaros = gaia.qa.find(entry => entry.managementId === "R-VUVNL15P");
  const reasoning = `
[[補足:裁定の経緯と当サイトでの取り扱い]]
▷2010年8月10日付の裁定では、リリースなしで召喚した《神獣王バルバロス》の攻撃力をこのカードの効果で半分にした後、《スキルドレイン》が適用された場合、攻撃力は3000になると回答されている。
▷また、同日付の《コマンド・ナイト》に関する裁定でも、攻撃力が半分になった後、自身の永続効果によって再び攻撃力が400アップすると回答されている。
▷一方、2014年2月12日付の裁定では、これらの回答が変更され、既に適用されている攻撃力の変動を含めて半分にし、その数値を固定する処理となっている。正確な裁定変更時期は確認できていない。
▷《ＢＦ－疾風のゲイル》等については、1103環境以前から半減後の数値を固定する裁定が存在しており、2014年2月12日付の回答の方が、これらのカードの処理と整合する。
▷また、WCS2011及びTF6における実機検証でも、このカードの効果によって半減後の数値が固定される挙動を確認している。
▷以上のことから、当サイトでは1103・1209・1402環境のいずれにおいても、2014年2月12日付の裁定を採用する。
▷半減によるステータス固定については、【攻守を一定の数値にする効果に伴うステータス固定】を参照。
[[/補足]]`;
  Object.assign(barbaros, { difficult: true, answer: "《神獣王バルバロス》は950、このカードは3150のままです。\n\nこのカードの効果処理で、《神獣王バルバロス》の攻撃力は1900から950になり、このカードの攻撃力は2200から3150になります。その後に《スキルドレイン》が適用されても、既に適用された半減と上昇はターン終了時まで残ります。\n\nターン終了時に半減と上昇の適用が終了すると、このカードの攻撃力は2200に戻ります。《スキルドレイン》が引き続き適用されていれば、《神獣王バルバロス》の攻撃力は3000になります。" + reasoning });
  gaia.qa.push(
    { managementId: "R-518GA001", environments: ["1103"], question: "《団結の力》や《魔導師の力》を装備しているモンスターを対象にこのカードの効果を発動した場合、攻撃力はどうなりますか？", answer: "《団結の力》や《魔導師の力》の効果によってアップしている攻撃力を半分にします。\n\nその後、このカードの効果が適用されている間は、既に装備されていた《団結の力》や《魔導師の力》の効果によって攻撃力が再びアップすることはありません。" + reasoning, difficult: true },
    { managementId: "R-518GA002", environments: ["1103"], question: "《団結の力》や《魔導師の力》を装備しているモンスターの攻撃力をこのカードの効果で半分にした後、自分フィールドのモンスターや魔法・罠カードの数が増減した場合、そのモンスターの攻撃力は変化しますか？", answer: "いいえ、このカードの効果が適用されている間は、半分になった数値のまま変化しません。" + reasoning, difficult: true },
    { managementId: "R-518GA003", environments: ["1103"], question: "このカードの効果で攻撃力が半分になったモンスターに《進化する人類》を装備した場合、そのモンスターの攻撃力はいくつになりますか？", answer: "自分のライフポイントが相手より少ない場合は2400、多い場合は1000になります。" }
  );
}

allRulings.sort((a, b) => japaneseCollator.compare(kanaSortKey(a), kanaSortKey(b)));
window.applyRulingUpdates551(allRulings);
const applyEditorialStyle = window.prepareEditorialStyle(allRulings);
window.RulingFavorites?.resolveMovedQuestions();

// 《禁止令》では概要に案内があるため、個別QAへの追記は不要。
const difficultRulingNotice = "※この裁定は難解なルールを含むため、大会当日のジャッジの判断を優先してください。";
for (const item of allRulings) {
  if (item.name === "禁止令") continue;
  for (const entry of item.qa || []) {
    if (!entry.difficult) continue;
    const answers = entry.answers?.length ? [...entry.answers] : [entry];
    if (entry.sharedAnswerNote) answers.push(entry);
    if (answers.some(part => part.answer?.includes(difficultRulingNotice))) continue;
    const flagged = entry.difficultEnvironments?.length
      ? answers.filter(part => part.environments?.some(env => entry.difficultEnvironments.includes(env)))
      : [answers[answers.length - 1]];
    for (const part of flagged) {
      part.answer = [part.answer, difficultRulingNotice].filter(Boolean).join("\n\n");
    }
  }
}

// Count the published questions after revisions. Multiple answers to a question count once.
const registeredCards = allRulings.filter(item => item.type !== 'category');
function rulingEntries(item) {
  return (item?.qa || []).filter(entry => !entry.humor);
}
const rulingTotal = allRulings.reduce((sum, item) => sum + rulingEntries(item).length, 0);
const archiveTotals = `全${registeredCards.length.toLocaleString('ja-JP')}枚　裁定 ${rulingTotal.toLocaleString('ja-JP')}件`;

applyTopicTitles629(allRulings);
function filterType(item) {
  return item.type === "category" && item.name.startsWith("【") ? "guide" : item.type;
}
const commonEffectTitles = new Set(allRulings
  .filter(item => item.type === "category" && /^《[^》]+》共通効果$/.test(item.name))
  .map(item => item.name));
categoryReferenceTitles.set("【破壊耐性と身代わり効果】", "【破壊耐性と身代わり効果】");
const categorySpellings = [...categoryReferenceTitles.keys()].sort((a, b) => b.length - a.length)
  .map(spelling => spelling.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const referencePattern = new RegExp(`(${categorySpellings.join("|")})|《([^《》]+)》(の?共通効果)?`, "g");

function referencedName(category, name, suffix) {
  if (category) return categoryReferenceTitles.get(category);
  const title = `《${name}》共通効果`;
  return suffix && commonEffectTitles.has(title) ? title : name;
}

function normalize(value) {
  const normalized = String(value || "")
    .normalize("NFKC")
    .toLowerCase();

  // カタカナをひらがなへ統一し、表記ゆれを吸収する。
  const hiragana = normalized.replace(/[ァ-ヶ]/g, (character) =>
    String.fromCharCode(character.charCodeAt(0) - 0x60)
  );

  // 中黒、空白、長音・ハイフン、カード名を囲う記号の差を吸収する。
  return hiragana.replace(/[\s・･•·－―—–ー_＿《》「」『』【】-]/g, "");
}

// 裁定文中の《カード名》を拾い、参照先と参照元の両方に関連リンクを作る。
// Strip answer/check stamps from the runtime data as well as rendered text.
for (const card of allRulings) for (const entry of card.qa || []) {
  entry.question = stripQaDates(entry.question);
  entry.answer = stripQaDates(entry.answer);
}

window.applyRulingUpdates550(allRulings);
const applyCardStyle = applyEditorialStyle(allRulings);
window.applyGraveyardLinks611(allRulings);
window.applyFusionRulings612(allRulings);
window.applyDisclosureUpdates613(allRulings);
window.applyDisclosureUpdates614(allRulings, difficultRulingNotice);
window.applyDisclosureUpdates615(allRulings);
window.applyCopyEdits623(allRulings);
window.applyUpdates628(allRulings);
window.linkStatOverlap(allRulings);

// 分類はカード自身の種別から取得する。共通ページでは収録カード全体を対象にする。
const monsterClasses = filterGroups.find(group => group.id === 'monsterTags').options;
const classNames = { 通常: '通常モンスター', トークン: '通常モンスター', 効果: '効果モンスター', リバース: 'リバース効果' };
function syncSearchClasses(item) {
  const records = window.GBCardRecords?.[item.name];
  if (!records?.length) return;
  const kind = records[0].stats.kind;
  if (item.type === 'spell') {
    item.spellType = kind;
    return;
  }
  if (item.type === 'trap') {
    item.trapType = kind;
    delete item.spellType;
    return;
  }
  const tags = new Set();
  for (const record of records) {
    for (const part of record.stats.kind.split(/[／・]/)) {
      tags.add(classNames[part] || part);
    }
    // 旧テキストでのみリバース効果と分かるカードも含める。
    if (Object.values(record.texts || {}).some(text => /リバース[：:]/.test(text))) tags.add('リバース効果');
  }
  const extra = (item.monsterTags || []).filter(tag =>
    !monsterClasses.includes(tag) && !['リバース', 'エクシーズ・効果モンスター'].includes(tag));
  item.monsterTags = [...monsterClasses.filter(tag => tags.has(tag)), ...extra];
}
allRulings.forEach(syncSearchClasses);

const merrowCard = allRulings.find(item => item.name === "イビリチュア・メロウガイスト");

const relatedCardsByName = new Map(allRulings.map((item) => [normalize(item.name), new Map()]));
const cardsByNormalizedName = new Map();
for (const item of allRulings) {
  const key = normalize(item.name);
  if (!cardsByNormalizedName.has(key)) cardsByNormalizedName.set(key, item);
}
// Individual card names on a shared profile are valid destinations, including in Q&A.
function hasProfileMembers(item) {
  return item.memberProfiles || (commonEffectTitles.has(item.name) && window.GBCardRecords?.[item.name]?.length > 1);
}
const profileMembers = new Map();
for (const item of allRulings) {
  if (!hasProfileMembers(item)) continue;
  (window.GBCardRecords[item.name] || []).forEach((record, index) => {
    const key = normalize(record.name);
    if (cardsByNormalizedName.has(key)) return;
    profileMembers.set(key, { name: record.name, index });
    cardsByNormalizedName.set(key, item);
  });
}
for (const [oldName, title] of categoryRenames) {
  const key = normalize(title);
  const item = cardsByNormalizedName.get(key);
  if (!item) continue;
  const oldKey = normalize(oldName);
  cardsByNormalizedName.set(oldKey, item);
  cardSearchAliases.set(oldKey, key);
}
// 訂正前のカード名を含む共有URL・履歴からも同じカードを開く。
cardsByNormalizedName.set(normalize("ワンハンドレット・アイ・ドラゴン"), cardsByNormalizedName.get(normalize("ワンハンドレッド・アイ・ドラゴン")));
function addRelatedPair(source, targetName) {
  const target = cardsByNormalizedName.get(normalize(targetName));
  if (!target || target === source) return;
  relatedCardsByName.get(normalize(source.name)).set(normalize(target.name), target);
  if (!source.exampleOnlyCards?.includes(target.name)) {
    relatedCardsByName.get(normalize(target.name)).set(normalize(source.name), source);
  }
}
for (const item of allRulings) {
  const text = [
    item.overview, item.summary, ...(item.details || []),
    ...(item.qa || []).flatMap((entry) => [entry.question, entry.answer])
  ].filter(Boolean).join(" ");
  for (const match of text.matchAll(referencePattern)) addRelatedPair(item, referencedName(match[1], match[2], match[3]));
  for (const relatedName of item.related || []) addRelatedPair(item, relatedName);
}

// 通常裁定の修正・関連カードの集計が完了してから、管理者指定の原稿を別枠で加える。
const humorNotice = "※ネタです";
for (const { card, ...qa } of window.HUMOR_QA || []) {
  const item = findCard(card);
  if (!item) continue;
  const entry = Object.freeze({ supportedEnvironments: item.environments, ...qa, humor: true });
  item.qa = [...(item.qa || []), entry];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function searchableText(item) {
  const qaText = (item.qa || []).filter(entry => environmentMode === "all" || environmentMatches(qaEnvironments(entry, item))).flatMap((entry) => [entry.question, answerSearchText(entry, item), entry.managementId, isDifficultQa(entry) ? "難解" : ""]);
  return [
    item.name,
    ...cardSearchReadings(item),
    item.overview,
    item.overviewGuide?.text,
    item.summary,
    ...(item.details || []),
    ...qaText,
    item.overviewManagementId,
    ...(item.related || []),
    ...(item.monsterTags || []),
    ...(item.specialTags || []),
    item.race,
    item.attribute,
    item.spellType,
    item.trapType,
    ...(item.environments || []).map((environment) => `${environment}環境`)
  ].join(" ");
}

function kanaRowFor(item) {
  let source = item.reading || item.name || "";
  if (item.type === "category") source = source.match(/《([^》]+)》/)?.[1] || source;
  const first = normalize(source).slice(0, 1).replace("ゔ", "う");
  return kanaRows.find((row) => row.pattern.test(first)) || null;
}

function renderKanaNavigation(availableRows) {
  rowNavigation.innerHTML = kanaRows.map((row) => availableRows.has(row.id)
    ? `<a href="#row-${row.id}">${row.label}</a>`
    : `<span aria-disabled="true">${row.label}</span>`).join("");
  rowNavigation.hidden = false;
}

function findCard(name) {
  const target = normalize(name);
  return cardsByNormalizedName.get(target);
}

// カード名・テーマ名の表示だけを揃え、検索やリンクには登録名を使う。
function displayBfText(text) {
  return String(text ?? "").replace(/ＢＦ(?=[－-]|」)/g, "BF");
}

function referenceLabel(name) {
  if (profileMembers.has(normalize(name))) return `《${name}》`;
  const target = findCard(name);
  return target?.type === "category" ? target.name : `《${name}》`;
}

function cardReference(name, displayName, highlightCurrent = false) {
  const target = findCard(name);
  let visible = displayName ?? referenceLabel(name);
  if (displayName && target?.previousTitle) {
    visible = displayName.startsWith("（") ? `（${target.name}）` : target.name;
  }
  const label = escapeHtml(displayBfText(visible));
  if (!target) return `<span class="card-reference is-pending" title="カードページ準備中">${label}</span>`;
  const member = profileMembers.get(normalize(name));
  if (member) {
    const dest = `#card=${encodeURIComponent(target.name)}&member=${encodeURIComponent(member.name)}`;
    return `<a class="card-reference" href="${dest}" data-card="${escapeHtml(target.name)}" data-member="${escapeHtml(member.name)}">${label}</a>`;
  }
  const modifier = highlightCurrent ? " card-reference--current" : "";
  return `<a class="card-reference${modifier}" href="#card=${encodeURIComponent(target.name)}" data-card="${escapeHtml(target.name)}">${label}</a>`;
}

function linkedText(value, currentCardName = null, preserveSingleLines = false) {
  // Rendering-only spacing: keep source wording and punctuation untouched.
  const source = String(value || "").replace(/\r\n?/g, "\n");
  const readable = preserveSingleLines ? source : source.replace(
    /(?<!\n)\n(?!\n)(?=(?:▶|■|◆|●|★|①|②|③|④|⑤|⑥|⑦|⑧|⑨|⑩|※|・))/g,
    "\n\n"
  );
  return escapeHtml(displayBfText(readable)).replace(referencePattern, (match, category, name, suffix) => {
    const target = referencedName(category, name, suffix);
    const isCurrentCard = Boolean(currentCardName && normalize(target) === normalize(currentCardName));
    if (target !== name) return cardReference(target, match, isCurrentCard);
    return cardReference(name, undefined, isCurrentCard) + (suffix || "");
  }).replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
}

function stripQaDates(value) {
  return String(value || '').replace(/[（(]\s*(?:(?:回答|確認|更新)日?[：:]?\s*)?\d{2,4}[\/．.]\d{1,2}[\/．.]\d{1,2}\s*[）)](?=\s*(?:$|※))/gm, '')
    .replace(/^(?:回答|確認|更新)日[：:]\s*\d{2,4}(?:年|[\/.-])\d{1,2}(?:月|[\/.-])\d{1,2}日?\s*$/gm, '');
}
function isCardWikiLink(href) {
  return /^https?:\/\/(?:www\.)?yugioh-wiki\.net(?:[/?#]|$)/i.test(href || "");
}

function renderAnswer(value, currentCardName = null, qaReference = null, answerLinks = []) {
  function renderInline(line) {
    if (line === humorNotice) return `<small>${humorNotice}</small>`;
    const source = answerLinks.find(link => cleanQaText(link.label) === line.trim());
    if (source && isCardWikiLink(source.href)) return "";
    if (source && /^https:\/\//i.test(source.href)) {
      return `<a href="${escapeHtml(source.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>`;
    }
    if (!qaReference?.text || !line.includes(qaReference.text)) return linkedText(line, currentCardName);
    const url = qaShareUrl(qaReference.card, qaReference.id, qaReference.answer, qaReference.environment);
    const link = `<a class="card-reference" href="${escapeHtml(url)}">${escapeHtml(qaReference.text)}</a>`;
    return line.split(qaReference.text).map(part => linkedText(part, currentCardName)).join(link);
  }
  const text = String(value || "");
  const pattern = /\[\[補足:([^\]\n]+)\]\]([\s\S]*?)\[\[\/補足\]\]/g;
  let html = "", cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const before = text.slice(cursor, match.index);
    html += renderAnswerBody((cursor ? before.trimStart() : before).trimEnd(), renderInline);
    html += `<details class="answer-disclosure"><summary>${escapeHtml(match[1])}</summary><div class="answer-disclosure__body">${renderAnswerBody(match[2].trim(), renderInline)}</div></details>`;
    cursor = match.index + match[0].length;
  }
  return html + renderAnswerBody(cursor ? text.slice(cursor).trimStart() : text, renderInline);
}

function renderAnswerBody(value, renderInline) {
  if (value.includes("[[表]]")) {
    const blocks = value.split(/(\[\[表\]\]\s*\n[\s\S]*?\n\[\[\/表\]\])/g);
    if (blocks.length > 1) return blocks.filter(part => part.trim()).map(part => {
      if (!part.startsWith("[[表]]")) return renderAnswerBody(part.trim(), renderInline);
      const [head, ...rows] = part.trim().split("\n").slice(1, -1).map(row => row.split("|"));
      const headings = head.map(cell => `<th scope="col">${renderInline(cell)}</th>`).join("");
      const body = rows.map(row => `<tr>${row.map(cell => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("");
      return `<table class="overview-table answer-table"><thead><tr>${headings}</tr></thead><tbody>${body}</tbody></table>`;
    }).join("");
  }
  const blocks = [];
  for (const line of cleanQaText(value).split('\n')) {
    const marked = line.match(/^\s*([①②③④⑤⑥⑦⑧⑨⑩▷■])\s*(.*)$/);
    if (marked) blocks.push({marker:marked[1],text:marked[2]});
    else if (line.trim() && blocks.at(-1)?.marker) blocks.at(-1).text += '\n' + line;
    else blocks.push({text:line});
  }
  return blocks.map(block => block.marker
    ? `<div class="answer-point"><span>${block.marker}</span><div>${renderInline(block.text)}</div></div>`
    : `<div class="answer-line">${renderInline(block.text) || '<br>'}</div>`).join('');
}
function cleanQaText(value) {
  const cardNames = [];
  let cleaned = stripQaDates(String(value || "")).replace(/《[^》]+》/g, (name) => {
    const token = `\u0000CARD_NAME_${cardNames.length}\u0000`;
    cardNames.push(name);
    return token;
  });
  cleaned = cleaned
    .replace(/\[\[補足:([^\]\n]+)\]\]/g, "$1")
    .replace(/\[\[\/補足\]\]/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+([、。，．！？：；）】])/g, "$1")
    .replace(/([（「『]) +/g, "$1")
    .replace(/([ぁ-んァ-ヶ一-龯々]) +([ぁ-んァ-ヶ一-龯々、。，．！？：；「」『』（）])/g, "$1$2")
    .replace(/([0-9０-９]) +(?=[ぁ-んァ-ヶ一-龯々])/g, "$1")
    .replace(/([ぁ-んァ-ヶ一-龯々]) +(?=[0-9０-９])/g, "$1");
  return cleaned
    .replace(/\u0000CARD_NAME_(\d+)\u0000/g, (_match, index) => cardNames[Number(index)])
    .replace(/([、。，．！？：；]) +/g, "$1")
    .replace(/》 +(?=[ぁ-んァ-ヶ一-龯々])/g, "》")
    .replace(/([ぁ-んァ-ヶ一-龯々]) +(?=《)/g, "$1");
}

function linkedQaText(value, currentCardName = null) {
  return linkedText(cleanQaText(value), currentCardName);
}

function qaActions(item, entry) {
  const parts = displayedAnswers(entry, item);
  const key = parts.length === 1 ? qaAnswerKey(parts[0], item, entry.answers || [entry]) : "";
  const url = qaShareUrl(item.name, entry.managementId, key);
  return `<div class="qa-bottom">
    <button type="button" class="qa-action qa-copy copy-icon">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2"></rect><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path></svg>
      <span aria-live="polite">Q&A全文をコピー</span>
    </button>
    <button type="button" class="qa-action qa-share-ruling" data-qa-url="${escapeHtml(url)}" data-qa-source="${escapeHtml(item.name)}">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 15V3m-4 4 4-4 4 4M7 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/></svg>
      <span>Q&amp;Aを共有</span>
    </button>
    <span class="qa-site-status" role="status"></span>
  </div>`;
}

// Copy only the rendered ruling, including the text inside closed supplements.
function qaPlainText(qa) {
  function plainText(element) {
    const copy = element.cloneNode(true);
    copy.querySelectorAll("br").forEach(br => br.replaceWith("\n"));
    copy.querySelectorAll(".answer-line, .answer-point, .qa-environment, summary, tr").forEach(line => line.append("\n"));
    copy.querySelectorAll("th + th, td + td").forEach(cell => cell.prepend(" | "));
    return copy.textContent.trim().replace(/\n{3,}/g, "\n\n");
  }
  const title = qa.querySelector(".qa-card-top") || qa.closest(".related-ruling-card").querySelector(".related-ruling-card__name");
  const question = plainText(qa.querySelector(".qa-question"));
  const answers = [...qa.querySelectorAll(".answer-body")].map(body => {
    const answer = plainText(body);
    if (body.closest(".answer--shared-note")) return answer;
    const environment = body.closest(".qa-answer-part")?.querySelector(".qa-environment");
    return `A. ${answer}` + (environment ? `\n${environment.textContent}` : "");
  });
  return `${title.textContent}\nQ. ${question}\n\n${answers.join("\n\n")}`;
}

function cardSearchReadings(item) {
  if (hasProfileMembers(item)) {
    const records = window.GBCardRecords[item.name] || [];
    return [item.reading, ...records.flatMap(d => [d.name, d.reading])].filter(Boolean);
  }
  return [...new Set([item.reading, ...(item.alternateReadings || []), item.previousTitle, window.CARD_TITLE_READINGS?.[item.previousTitle || item.name]].filter(Boolean))];
}

function cardTitle(item) {
  const isCategory = item.type === "category";
  const parts = window.CARD_TITLE_RUBY?.[item.name];
  // 未登録の名前を機械的に分割せず、誤ったルビや名前の欠落を防ぐ。
  if (!Array.isArray(parts) || parts.map(part => part[0]).join("") !== item.name) {
    const name = escapeHtml(displayBfText(item.name));
    return isCategory ? name : `《${name}》`;
  }
  const name = parts.map(([text, reading]) => {
    // 略称の表示だけを統一し、カード名・リンク・検索用データは保持する。
    const abbreviation = text.normalize("NFKC");
    if ((abbreviation === "BF" && reading === "ブラックフェザー") ||
        (abbreviation === "TG" && reading === "テックジーナス")) {
      const className = "card-title-" + abbreviation.toLowerCase();
      return `<ruby class="${className}"><span class="${className}-base">${abbreviation}</span><rt>${escapeHtml(reading)}</rt></ruby>`;
    }
    return reading
      ? `<ruby>${escapeHtml(text)}<rt>${escapeHtml(reading)}</rt></ruby>`
      : escapeHtml(text);
  }).join("");
  return isCategory ? name : `《${name}》`;
}

function typeBadge(item) {
  const label = typeLabels[filterType(item)];
  const modifier = item.type === "monster" ? ` monster-${item.cardClass || "effect"}` : "";
  return `<span class="type-badge type-${escapeHtml(filterType(item))}${modifier}">${escapeHtml(label)}</span>`;
}

function effectIcon(item) {
  const iconMap = {
    "装備魔法": ["equip", "装備魔法"],
    "フィールド魔法": ["field", "フィールド魔法"],
    "速攻魔法": ["quick", "速攻魔法"],
    "儀式魔法": ["ritual", "儀式魔法"],
    "永続魔法": ["continuous", "永続魔法"],
    "永続罠": ["continuous", "永続罠"],
    "カウンター罠": ["counter", "カウンター罠"]
  };
  const icon = iconMap[item.spellType || item.trapType];
  if (!icon) return "";
  return `<span class="effect-icon effect-icon-${icon[0]}" role="img" aria-label="${icon[1]}" title="${icon[1]}"></span>`;
}

function imagePanel(item) {
  if (item.imageVariants?.length) {
    return `<div class="card-image-variants">${item.imageVariants.map(image => `
      <figure class="card-image-variant">
        ${imagePanel({ ...item, imageVariants: null, image: image.src })}
        <figcaption>${escapeHtml(image.caption || "")}</figcaption>
      </figure>`).join("")}</div>`;
  }
  if (item.image) {
    const preview = window.CARD_IMAGE_PREVIEWS[item.image] || item.image;
    return `
      <button class="image-zoom-button" type="button" data-image-src="${escapeHtml(item.image)}" data-image-name="${escapeHtml(item.name)}" aria-label="${escapeHtml(referenceLabel(item.name))}のカード画像を拡大表示">
        <img class="card-image" src="${escapeHtml(preview)}" alt="${escapeHtml(referenceLabel(item.name))}のカード画像" decoding="async">
        <span>クリックで拡大</span>
      </button>`;
  }
  return `<div class="image-placeholder" aria-label="カード画像準備中"><span>IMAGE</span><small>画像準備中</small></div>`;
}

function environmentMatches(environments) {
  if (environmentMode === "all") return true;
  const values = environments?.length ? environments : ['1103'];
  return values.some((environment) => selectedEnvironments.has(environment));
}

function isDifficultQa(entry) {
  if (!entry.difficult) return false;
  const scope = entry.difficultEnvironments;
  return !scope?.length || environmentMode === "all" || scope.includes(environmentMode.split("-")[0]);
}

function qaEnvironments(entry, item) {
  return window.supportedQaEnvironments(entry, item);
}

function orderedQa(item) {
  const outsideReference = referencedCardName === item.name && !environmentMatches(item.environments);
  const entries = (item.qa || []).filter((entry) => environmentMode === "all" || outsideReference || environmentMatches(qaEnvironments(entry, item)));
  const pinnedFirst = entries.filter((entry) => entry.pinFirst);
  const pinnedLast = entries.filter((entry) => (previousManagementIds.get(entry) ?? entry.managementId) === "R-W79LJTECPZ" && !entry.pinFirst);
  const pinnedFirstSet = new Set(pinnedFirst);
  const pinnedLastSet = new Set(pinnedLast);
  return [
    ...pinnedFirst,
    ...entries.filter((entry) => !entry.humor && !pinnedFirstSet.has(entry) && !pinnedLastSet.has(entry)),
    ...pinnedLast,
    ...entries.filter(entry => entry.humor)
  ];
}

function environmentLabel(environments) {
  return !environments || environments.length === 0 ? "全環境" : environments.map((environment) => `${environment}環境`).join("・");
}

function qaImagesPanel(entry, item) {
  const images = entry.images || [];
  if (!images.length) return "";
  return `<div class="qa-supplemental-images">${images.map((source, index) => {
    const image = typeof source === "string" ? { src: source } : source;
    const alt = image.alt || `${item.name}のQ&A参考画像${index + 1}`;
    return `<button class="supplemental-image qa-supplemental-image" type="button" data-image-src="${escapeHtml(image.src)}" data-image-name="${escapeHtml(alt)}" aria-label="${escapeHtml(alt)}を拡大表示"><img src="${escapeHtml(image.src)}" alt="${escapeHtml(alt)}" loading="lazy">${image.caption ? `<span>${escapeHtml(image.caption)}</span>` : ""}</button>`;
  }).join("")}</div>`;
}

function visibleQaEntries(item) {
  let entries = orderedQa(item);
  if (activeDifficultSearch) entries = entries.filter(isDifficultQa);
  if (activeQaSearchItem === item && activeQaSearchId) {
    entries = entries.filter((entry) => normalizedManagementId(entry.managementId) === activeQaSearchId);
  }
  return entries;
}

// Keep comparison Q&As together. Only opt-in entries narrow answers by environment.
function displayedAnswers(entry, item) {
  if (!entry.answers?.length) return [entry];
  if (!entry.filterAnswersByEnvironment || environmentMode === "all") return entry.answers;
  const visible = entry.answers.filter(answer => {
    const formats = qaEnvironments(answer, item);
    return entry.filterAnswersByEnvironment === "exact"
      ? formats.includes(environmentMode.split("-")[0])
      : environmentMatches(formats);
  });
  return visible.length ? visible : entry.answers;
}

function answerSearchText(entry, item) {
  if (!entry.filterAnswersByEnvironment) return entry.answer;
  return displayedAnswers(entry, item).map(answer =>
    qaEnvironments(answer, item).join("・") + "　" + answer.answer
  ).join("\n");
}

function qaAnswerKey(answer, item, answers) {
  if (answers.length < 2) return "";
  const key = qaEnvironments(answer, item).slice().sort().join("-");
  const same = answers.filter(part => qaEnvironments(part, item).slice().sort().join("-") === key);
  return same.length === 1 ? key : `${key}-${same.indexOf(answer) + 1}`;
}

function qaShareUrl(card, id, answer, mode = environmentMode) {
  const url = new URL(location.href);
  url.search = "";
  const params = new URLSearchParams({ card });
  if (id) { params.set("qa", id); params.set("env", mode); }
  if (answer) params.set("answer", answer);
  url.hash = params.toString();
  return url.href;
}

const kaiserBoardSections = new Map([
  ["モンスターの数の制限", "overview-1"],
  ["適用時に既に相手のモンスターの数が自分のモンスターの数を超えている場合", "overview-2"],
  ["アドバンス召喚・アドバンスセット", "overview-3"],
  ["補足　リリースするモンスターの数を選べる場合", "overview-4"],
  ["相手フィールドのモンスターを使用する特殊召喚の手順", "overview-5"],
  ["相手が発動コストで相手フィールドのモンスターを減らす場合", "overview-6"],
  ["融合・儀式・シンクロ・エクシーズ召喚", "overview-7"],
  ["効果の発動から処理までにモンスターの数が変わる場合", "overview-8"],
  ["特殊召喚を行うプレイヤーとコントロールの変更", "overview-9"],
  ["一時的に除外されたモンスターをフィールドに戻す場合", "overview-10"],
  ["補足　相手が相手フィールドの１体を別の１体と入れ替える処理の根拠", "overview-11"],
]);
const kaiserBoardQuestions = new Set([
  "R-V5Z71NLF", "R-T30DNW1V", "R-CNPJ3MH0", "R-72A00568", "R-91D4C92F", "R-7PVUIZF8",
  "R-5081ACBC", "R-237ZNC2D", "R-HFL7BCKY", "R-51B60421", "R-13E588C3", "R-590BD4FA",
  "R-80E21CE8", "R-272C15FA", "R-708EF105", "R-HK5OYAB9", "R-27B173CF", "R-7613DF39",
  "R-QHA66O1W", "R-67BA360D", "R-Q19D2UJR", "R-F8C8B598", "R-1U15DIQK", "R-S6A6DBNA",
  "R-D5EF0AE6", "R-6C0FD0D4", "R-2950F8D9", "R-98204539", "R-50C7C214", "R-A5270B5E",
  "R-LNBXQJZF", "R-DFD9E792", "R-GYOQLGHV", "R-12FKGR0J", "R-617D20C6", "R-8C90334D",
  "R-21NSV1P7", "R-BBBDF8A6", "R-495AA99C", "R-20C39334", "R-8KARZA7Q", "R-VMMHDG2V",
  "R-9605B776", "R-FA1734AB", "R-0EA22235", "R-OUEUQHQL", "R-66AB3B17", "R-L8D93PYC",
  "R-2MUKP8HA", "R-MSUBS8GF", "R-O4D5B2OM", "R-9199B594", "R-3B9C045D", "R-D2FA7AAC",
]);

function kaiserBoardLink(item, section, environments = item?.environments) {
  if (item?.name !== "カイザーコロシアム") return "";
  const target = section === null ? "overview-1" : kaiserBoardSections.get(section) ||
    (kaiserBoardQuestions.has(section) ? section : null);
  if (!target) return "";
  const choices = environments?.length ? environments : ["1103", "1209", "1402"];
  const selected = environmentMode.split("-")[0];
  const environment = choices.includes(selected) ? selected : choices[0];
  return `<p><a class="overview-table-link" href="./kaiser-board.html?v=644#${environment}/${target}/1/1">盤面図解を見る →</a></p>`;
}

function qaCardLink(item) {
  const label = displayBfText(item.type === "category" ? item.name : `《${item.name}》`);
  return `<a class="qa-card-top" href="#card=${encodeURIComponent(item.name)}" data-qa-top="${escapeHtml(item.name)}" aria-label="${escapeHtml(label)}の先頭へ">${escapeHtml(label)}</a>`;
}

function qaPanel(item, entries = visibleQaEntries(item)) {
  if (entries.length) {
    return `
      <section class="card-section">
        <h3 class="qa-section-heading" tabindex="-1">Q&amp;A</h3>
        ${item.qaIntro ? `<p>${escapeHtml(item.qaIntro)}</p>` : ""}
        <div class="qa-list${item.qaIntro ? ' kaiser-questions' : ''}">
          ${entries.map((entry, index) => {
            const answers = entry.answers?.length ? entry.answers : [entry];
            return `
            ${entry.group && entry.group !== entries[index - 1]?.group ? `<h4 class="kaiser-sign">${escapeHtml(entry.group)}</h4>` : ""}
            <div class="favorite-ruling"><details class="qa-item"${entry.humor ? " data-humor" : ""} data-qa-id="${escapeHtml(entry.managementId || '')}"${activeQaSearchItem === item && activeQaSearchId ? " open" : ""}>
              <summary>
                <span class="qa-heading">
                  <span class="qa-marker">Q</span>
                  ${isDifficultQa(entry) ? '<span class="qa-difficult-badge" title="難解な裁定" aria-label="難解な裁定">!</span>' : ""}
                  ${qaCardLink(item)}
                </span>
                <span class="qa-question">${entry.managementId === "R-7IW4A57R" ? linkedText(cleanQaText(entry.question), null, true) : linkedQaText(entry.question)}</span>
              </summary>
              ${displayedAnswers(entry, item).map((answerEntry, answerIndex, visibleAnswers) => {
                const key = qaAnswerKey(answerEntry, item, answers);
                const url = qaShareUrl(item.name, entry.managementId, key);
                return `<div class="qa-answer-part" data-answer-key="${escapeHtml(key)}" tabindex="-1">
                  <div class="answer"><span>A</span><div class="answer-body">${renderAnswer(answerEntry.answer, null, answerEntry.qaReference, answerEntry.answerLinks)}${answerEntry.displayRulingDate ? `<small>(${escapeHtml(answerEntry.displayRulingDate)})</small>` : ""}</div></div>
                  ${entry.sharedAnswerNote && answerIndex === visibleAnswers.length - 1 ? `<div class="answer answer--shared-note"><div class="answer-body">${renderAnswer(entry.answer)}</div></div>` : ""}
                  <div class="qa-answer-footer">${entry.humor ? "" : `<p class="qa-environment">対応：${escapeHtml(environmentLabel(qaEnvironments(answerEntry, item)))}</p>`}
                    ${visibleAnswers.length > 1 ? `<a class="qa-share" href="${escapeHtml(url)}">この回答を共有</a>
                    <span class="qa-share-status" role="status"></span>` : ""}</div>
                </div>`;
              }).join("")}
              ${kaiserBoardLink(item, entry.managementId, qaEnvironments(entry, item))}
              ${qaImagesPanel(entry, item)}
              ${qaActions(item, entry)}
            </details>${window.RulingFavorites?.rulingStar(item, entry) || ''}</div>`;
          }).join("")}
        </div>
      </section>`;
  }
  if (item.type === "category" || (item.hideEmptyQa && !item.details?.length)) return "";
  return `
    <section class="card-section">
      <h3>裁定メモ</h3>
      <ul class="details">${(item.details || ["Q&Aは今後追記予定です。"]).map((detail) => `<li>${linkedText(detail)}</li>`).join("")}</ul>
    </section>`;
}

function containsCardReference(text, card) {
  const target = normalize(card.name);
  return [...String(text || "").matchAll(referencePattern)].some((match) => {
    const ref = referencedName(match[1], match[2], match[3]);
    return normalize(ref) === target || (hasProfileMembers(card) && findCard(ref) === card);
  });
}

function relatedRulings(source, target) {
  const entries = [];
  const seen = new Set();
  const addOverview = (text, label = "概要") => {
    // Keep a disclosure or table intact even when it contains blank lines.
    const blocks = String(text || "").split(/(\[\[補足:[^\]\n]+\]\][\s\S]*?\[\[\/補足\]\]|\[\[表\]\][\s\S]*?\[\[\/表\]\])/g)
      .flatMap((part, index) => index % 2 ? [part] : part.split(/\n\s*\n/))
      .map(block => block.trim()).filter(Boolean);
    for (const block of blocks) {
      if (!containsCardReference(block, target)) continue;
      const key = `overview:${normalize(block)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      entries.push({ type: "overview", label, text: block });
    }
  };

  addOverview(source.overview || source.summary);
  for (const detail of source.details || []) addOverview(detail, "裁定メモ");
  for (const qa of rulingEntries(source)) {
    if (!environmentMatches(qaEnvironments(qa, source))) continue;
    if (!containsCardReference(`${qa.question || ""}\n${qa.answer || ""}`, target)) continue;
    const key = `qa:${normalize(qa.question)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    entries.push({ type: "qa", question: qa.question, answer: qa.answer, entry: qa });
  }
  return entries;
}

function relatedAnswer(entry, source, currentName) {
  if (entry.filterAnswersByEnvironment || (entry.sharedAnswerNote && entry.answers?.length)) {
    const parts = displayedAnswers(entry, source).map(part =>
      `<p class="qa-environment">${escapeHtml(environmentLabel(qaEnvironments(part, source)))}</p>${renderAnswer(part.answer, currentName, null, part.answerLinks)}`
    ).join("");
    return parts + (entry.sharedAnswerNote ? renderAnswer(entry.answer, currentName) : "");
  }
  return renderAnswer(entry.answer, currentName, null, entry.answerLinks) +
    (entry.displayRulingDate ? `<small>(${escapeHtml(entry.displayRulingDate)})</small>` : "");
}

function relatedPanel(item) {
  const inferredNames = [...(relatedCardsByName.get(normalize(item.name))?.values() || [])].map((related) => related.name);
  const names = [...(item.related || []), ...inferredNames].map(publishedCategoryTitle);
  const relatedNames = [...new Map(names.map(name => [normalize(name), name])).values()];
  if (!relatedNames.length) return "";

  const cards = relatedNames.map((name) => ({ card: findCard(name), name }))
    .filter((entry) => entry.card)
    .map(({ card }) => ({ card, rulings: relatedRulings(card, item) }));
  if (!cards.length) return "";

  return `
    <section class="card-section">
      <h3>関連カード・裁定</h3>
      <div class="related-list related-ruling-list">${cards.map(({ card, rulings }) => `
        <div class="related-ruling-card">
          <div class="related-ruling-card__name">${cardReference(card.name)}</div>
          ${rulings.length ? `<div class="related-ruling-card__items">${rulings.map((ruling) => ruling.type === "qa" ? `
            <details class="related-ruling">
              <summary><span class="qa-marker">Q</span><span class="qa-question">${linkedQaText(ruling.question, item.name)}</span></summary>
              <div class="answer"><span>A</span><div class="answer-body">${relatedAnswer(ruling.entry, card, item.name)}</div></div>
              ${qaActions(card, ruling.entry)}
            </details>` : `
            <details class="related-ruling related-ruling--overview">
              <summary>${escapeHtml(ruling.label)}内の関連記述</summary>
              <blockquote>${ruling.text.includes("[[") ? renderAnswer(ruling.text, item.name) : linkedText(ruling.text, item.name)}</blockquote>
            </details>`).join("")}</div>` : `<p class="related-ruling-card__empty">このカードに関連する個別裁定はありません。</p>`}
        </div>`).join("")}</div>
    </section>`;
}

function tagsFor(item) {
  const articleText = articleTextFor(item);
  const autoTags = [];
  if (item.summonRule || /召喚ルール効果|召喚ルールによる特殊召喚/.test(articleText)) autoTags.push("召喚ルール効果");
  if (/手札で発動する誘発効果|手札誘発/.test(articleText)) autoTags.push("手札誘発");
  if (/一連の効果/.test(articleText)) autoTags.push("一連の効果");
  if (/ダメージステップ|ダメステ|DS表/.test(articleText)) autoTags.push("ダメージステップ");
  if (/エンドフェイズ/.test(articleText)) autoTags.push("エンドフェイズの処理");
  if (/暫定回答/.test(articleText)) autoTags.push("暫定回答あり");
  if (/調整中|ジャッジ案件/.test(articleText)) autoTags.push("調整中・ジャッジ案件");
  let baseTags = [];
  if (item.type === "category") baseTags = [typeLabels[filterType(item)]];
  if (item.type === "monster") {
    const tags = [...(item.monsterTags || [])].map((tag) => tag === "召喚ルール" ? "召喚ルール効果" : tag);
    if (item.summonRule && !tags.includes("召喚ルール効果")) tags.push("召喚ルール効果");
    if (item.race) tags.push(item.race);
    if (item.attribute) tags.push(item.attribute);
    baseTags = tags;
  }
  if (item.type === "spell") baseTags = item.spellType ? [item.spellType] : ["魔法"];
  if (item.type === "trap") baseTags = item.trapType ? [item.trapType] : ["罠"];
  return [...new Set([...baseTags, ...(item.specialTags || []), ...autoTags])];
}

function tagsPanel(item) {
  const tags = tagsFor(item);
  if (!tags.length) return "";
  return `
    <section class="card-section tag-section">
      <h3>関連タグ</h3>
      <div class="tag-list">${tags.map((tag) => `<span class="tag-chip">${profileMembers.has(normalize(tag)) ? cardReference(tag, "#" + tag) : "#" + escapeHtml(tag)}</span>`).join("")}</div>
    </section>`;
}

function inquiryPanel(item) {
  if (item.type === "category") return "";
  return `
    <section class="card-section card-inquiry">
      <button class="card-inquiry__button" type="button" data-card-inquiry="${escapeHtml(item.name)}">
        このカードについて問い合わせる
      </button>

    </section>`;
}

function damageStepReferencePanel(item) {
  if (item.trapType === "カウンター罠") return "";
  const corrected = window.DAMAGE_STEP_GUIDE_CORRECTIONS?.[item.previousTitle || item.name];
  const showGuide = corrected ?? (item.damageStepGuide && !item.hideDamageStepReference);
  if (!showGuide) return "";

  return `
    <section class="card-section damage-step-reference">
      <h3>ダメージステップ早見表</h3>
      <a class="damage-step-reference__link" href="./damage-step-reference.png" target="_blank" rel="noopener" aria-label="ダメージステップ早見表を拡大表示">
        <img src="./ds-reference-preview.webp" alt="1103・1209環境 ダメージステップ完全解説マニュアル" loading="lazy">
        <span>タップして拡大表示</span>
      </a>
    </section>`;
}

function supplementalImagesPanel(item) {
  const images = item.supplementalImages || [];
  if (!images.length) return "";

  return `
    <section class="card-section supplemental-images">
      <h3>${escapeHtml(item.supplementalImagesTitle || "参考画像")}</h3>
      <div class="supplemental-images__grid">
        ${images.map((entry, index) => {
          const image = typeof entry === "string" ? { src: entry } : entry;
          const alt = image.alt || `${item.name}の参考画像${index + 1}`;
          const caption = image.caption ? `<span>${escapeHtml(image.caption)}</span>` : "";
          return `
            <button class="supplemental-image" type="button" data-image-src="${escapeHtml(image.src)}" data-image-name="${escapeHtml(alt)}" aria-label="${escapeHtml(alt)}を拡大表示">
              <img src="${escapeHtml(image.src)}" alt="${escapeHtml(alt)}" loading="lazy">
              ${caption}
            </button>`;
        }).join("")}
      </div>
    </section>`;
}

function overviewImagesPanel(item) {
  const images = item.overviewImages || [];
  if (!images.length) return "";

  return `
    <div class="overview-images">
      ${images.map((entry, index) => {
        const image = typeof entry === "string" ? { src: entry } : entry;
        const alt = image.alt || `${item.name}の概要参考画像${index + 1}`;
        if (image.openOriginal) {
          return `
            <a class="supplemental-image" href="${escapeHtml(image.src)}" target="_blank" rel="noopener" aria-label="${escapeHtml(alt)}の原寸画像を別タブで開く">
              <img src="${escapeHtml(image.src)}" alt="${escapeHtml(alt)}" loading="lazy">
              <span>${escapeHtml(image.caption || alt)}（原寸画像を開く）</span>
            </a>`;
        }
        return `
          <button class="supplemental-image" type="button" data-image-src="${escapeHtml(image.src)}" data-image-name="${escapeHtml(alt)}" aria-label="${escapeHtml(alt)}を拡大表示">
            <img src="${escapeHtml(image.src)}" alt="${escapeHtml(alt)}" loading="lazy">
            ${image.caption ? `<span>${escapeHtml(image.caption)}</span>` : ""}
          </button>`;
      }).join("")}
    </div>`;
}

function externalArticlesPanel(item) {
  const articles = item.externalArticles || [];
  if (!articles.length) return "";

  return `
    <section class="card-section external-articles">
      <h3>外部記事</h3>
      <div class="external-article-list">
        ${articles.map((article) => `
          <a class="external-article-card" href="${escapeHtml(article.url)}" target="_blank" rel="noopener noreferrer">
            ${article.image ? `<img src="${escapeHtml(article.image)}" alt="" loading="lazy">` : `<span class="external-article-card__placeholder" aria-hidden="true">ARTICLE</span>`}
            <span class="external-article-card__content">
              <strong>${escapeHtml(article.title)}</strong>
              ${article.description ? `<span>${escapeHtml(article.description)}</span>` : ""}
              <small>${escapeHtml(article.siteName || new URL(article.url).hostname)}</small>
            </span>
          </a>`).join("")}
      </div>
    </section>`;
}

function categoryCoverPanel(item) {
  if (item.memberProfiles && item.cardImages?.length) {
    const records = window.GBCardRecords[item.name];
    return `<div class="category-card-images">${item.cardImages.map((image,i) => imagePanel({...item, name:records[i].name, image})).join('')}</div>`;
  }
  if (item.cardImages?.length) return `<div class="category-card-images">${item.cardImages.map(image => imagePanel({...item, image})).join('')}</div>`;
  if (!item.coverImage) return "";
  const alt = item.coverImageAlt || `${item.name}のカバー画像`;
  return `
    <button class="category-cover" type="button" data-image-src="${escapeHtml(item.coverImage)}" data-image-name="${escapeHtml(alt)}" aria-label="${escapeHtml(alt)}を拡大表示">
      <img src="${escapeHtml(item.coverImage)}" alt="${escapeHtml(alt)}" loading="lazy">
    </button>`;
}

function convertOverviewToPlainStyle(value) {
  const protectedParts = [];
  let text = String(value || "").replace(/『選び』ます/g, "『選ぶ』");
  text = text.replace(/「[^」]*」|『[^』]*』|《[^》]*》/g, (part) => {
    const token = `\u0000OVERVIEW_PROTECTED_${protectedParts.length}\u0000`;
    protectedParts.push(part);
    return token;
  });
  const fixed = [
    ["ではありませんでした", "ではなかった"], ["じゃありませんでした", "ではなかった"],
    ["ありませんでした", "なかった"], ["できませんでした", "できなかった"],
    ["ではありません", "ではない"], ["じゃありません", "ではない"],
    ["できません", "できない"], ["しません", "しない"], ["行いません", "行わない"],
    ["なりません", "ならない"], ["されません", "されない"], ["られません", "られない"],
    ["ありません", "ない"], ["行われます", "行われる"], ["行います", "行う"],
    ["できました", "できた"], ["できています", "できている"], ["できています", "できている"],
    ["できます", "できる"], ["なります", "なる"], ["あります", "ある"],
    ["されています", "されている"], ["していました", "していた"], ["ています", "ている"],
    ["されます", "される"], ["られます", "られる"], ["します", "する"],
    ["可能です", "可能である"], ["ですので", "であるため"], ["ですが", "だが"],
    ["ですけど", "だが"], ["でした", "であった"], ["でしょう", "だろう"],
    ["してください", "する"], ["ください", "する"]
  ];
  for (const [from, to] of fixed) text = text.replaceAll(from, to);
  text = text.replace(/のです(?=([。、！？\n）)]|$))/g, "のだ");
  text = text.replace(/([ぁ-ん]+)ませんでした/g, (_match, stem) => {
    const negativePast = {い:"わ",き:"か",ぎ:"が",し:"さ",ち:"た",に:"な",び:"ば",み:"ま",り:"ら"};
    if (stem.endsWith("し")) return `${stem.slice(0, -1)}しなかった`;
    const kana = stem.slice(-1);
    return `${negativePast[kana] ? stem.slice(0, -1) + negativePast[kana] : stem}なかった`;
  });
  text = text.replace(/([ぁ-ん]+)ません/g, (_match, stem) => {
    const negative = {い:"わ",き:"か",ぎ:"が",し:"さ",ち:"た",に:"な",び:"ば",み:"ま",り:"ら"};
    if (stem.endsWith("し")) return `${stem.slice(0, -1)}しない`;
    const kana = stem.slice(-1);
    return `${negative[kana] ? stem.slice(0, -1) + negative[kana] : stem}ない`;
  });
  text = text.replace(/([ぁ-ん])ました/g, (_match, kana) => {
    const past = {い:"った",き:"いた",ぎ:"いだ",し:"した",ち:"った",に:"んだ",び:"んだ",み:"んだ",り:"った"};
    return past[kana] || `${kana}た`;
  });
  text = text.replace(/([ぁ-ん])ます/g, (_match, kana) => {
    const plain = {い:"う",き:"く",ぎ:"ぐ",し:"す",ち:"つ",に:"ぬ",び:"ぶ",み:"む",り:"る",え:"える",け:"ける",せ:"せる",て:"てる",ね:"ねる",へ:"へる",め:"める",れ:"れる"};
    return plain[kana] || kana;
  });
  text = text.replace(/ですか(?=([？?。、！？\n）)]|$))/g, "であるか")
    .replace(/です(?=([。、！？\n）)]|$))/g, "である")
    .replace(/いである(?=([。、！？\n）)]|$))/g, "い")
    .replace(/ ([、。，．！？])/g, "$1");
  return text.replace(/\u0000OVERVIEW_PROTECTED_(\d+)\u0000/g, (_match, index) => protectedParts[Number(index)]);
}

function overviewSegments(value) {
  const lines = String(value || "").replace(/\r\n?/g, "\n").split("\n");
  const segments = [];
  let current = { title: null, lines: [] };
  const flush = () => {
    current.lines = current.lines.join("\n").trim();
    if (current.title !== null || current.lines) segments.push(current);
    current = { title: null, lines: [] };
  };
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed === "－区切り線－" || /^[─━—–－ｰー_=]{3,}$/.test(trimmed)) continue;
    if (/^[■◾◾️]\s*効果補足\s*$/.test(trimmed)) continue;
    const tap = trimmed.match(/^【タップで開く】\s*(.*)$/);
    const heading = trimmed.match(/^【([^】]+)】\s*(.*)$/);
    if (tap || heading) {
      flush();
      current = { title: tap ? (tap[1] || "詳細") : heading[1], lines: [] };
      const remainder = tap ? "" : heading[2];
      if (remainder) current.lines.push(remainder);
    } else {
      current.lines.push(line.trim());
    }
  }
  flush();
  return segments;
}

function renderOverviewBody(value, links = []) {
  const disclosures = [];
  const tables = [];
  const text = convertOverviewToPlainStyle(value).replace(/▶/g, "■")
    .replace(/\[\[補足:([^\]\n]+)\]\]([\s\S]*?)\[\[\/補足\]\]/g, (_match, title, body) => {
      const index = disclosures.push({ title, body: body.trim() }) - 1;
      return `\n\u0000OVERVIEW_DISCLOSURE_${index}\u0000\n`;
    })
    .replace(/\[\[表\]\]\s*\n([\s\S]*?)\n\[\[\/表\]\]/g, (_match, body) => {
      const rows = body.trim().split("\n").map(line => line.split("|").map(cell => cell.trim()));
      return `\n\u0000OVERVIEW_TABLE_${tables.push(rows) - 1}\u0000\n`;
    });
  const lines = text.split("\n");
  const output = [];
  let point = null;
  let headingCount = 0;
  let prose = [];
  const flushPoint = () => {
    if (!point) return;
    const marker = point.marker;
    const section = marker === "■" && headingCount++ > 0 ? " overview-point--section" : "";
    output.push(`<div class="overview-point overview-point--${marker === "▷" ? "sub" : "main"}${section}"><span class="overview-point__marker">${escapeHtml(marker)}</span><span class="overview-point__text">${linkedText(point.lines.join("\n"), null, true)}</span></div>`);
    point = null;
  };
  const flushProse = () => {
    const body = prose.join("\n").trim();
    if (body) output.push(`<div class="overview-prose">${linkedText(body, null, true)}</div>`);
    prose = [];
  };
  for (const line of lines) {
    const trimmed = line.trim();
    const table = trimmed.match(/^\u0000OVERVIEW_TABLE_(\d+)\u0000$/);
    if (table) {
      flushPoint();
      flushProse();
      const [head, ...rows] = tables[Number(table[1])];
      const fusion = head[0] === "幻想召喚師" && head[1] === "デス・デーモン・ドラゴン";
      const headings = head.map(cell => `<th scope="col">${fusion ? escapeHtml(cell).replace("デス・デーモン・ドラゴン","<span>デス・</span><span>デーモン・</span><span>ドラゴン</span>").replace("1103・1209","1103<wbr>・1209") : escapeHtml(cell)}</th>`).join("");
      const body = rows.map(([label, ...values]) => {
        const cells = values.map((cell, index) => {
          if (fusion && index > 0) return `<td class="${cell === "残る" ? "survive" : "destroy"}">${escapeHtml(cell)}</td>`;
          const content = linkedText(cell.replaceAll("<br>", "\n"), null, true);
          if (head[index + 1] !== "解決時の関係") return `<td>${content}</td>`;
          const items = content.split("<br><br>").map(item => `<span class="resolution-item">${item}</span>`);
          return `<td>${items.join("<br><br>")}</td>`;
        }).join("");
        return `<tr><th scope="row">${escapeHtml(label)}</th>${cells}</tr>`;
      }).join("");
      const markup = `<table class="overview-table${fusion ? " fusion-outcomes" : ""}">${fusion ? '<caption>エンドフェイズの融合モンスターの処理</caption>' : ''}<thead><tr>${headings}</tr></thead><tbody>${body}</tbody></table>`;
      if (head.join("|") === "変動する数値|適用範囲|基準カード|裁定日") {
        output.push(`<div class="status-examples">
          <div class="status-examples-hint" aria-hidden="true">↔ 左右にスライドできます</div>
          <div class="status-examples-scroll" role="region" aria-label="類例の判断に用いる裁定（横スクロール）" tabindex="0">${markup}</div>
        </div>`);
      } else {
        output.push(markup);
      }
      continue;
    }
    const inline = trimmed.match(/^\u0000OVERVIEW_DISCLOSURE_(\d+)\u0000$/);
    if (inline) {
      flushPoint();
      flushProse();
      const disclosure = disclosures[Number(inline[1])];
      output.push(`<details class="overview-disclosure${disclosure.title === "英語版の接続詞から分かること" ? " overview-conjunctions" : ""}"><summary><span class="overview-heading-icon" aria-hidden="true">◆</span><span class="overview-heading-text">${escapeHtml(disclosure.title)}</span></summary><div class="overview-disclosure__body">${renderOverviewBody(disclosure.body, links)}</div></details>`);
      continue;
    }
    if (!trimmed) { flushPoint(); flushProse(); continue; }
    const link = links.find(entry => entry.label === trimmed);
    if (link && isCardWikiLink(link.href)) continue;
    if (link) {
      flushPoint();
      flushProse();
      const anchor = link.qaId
        ? `<a class="card-reference" href="${escapeHtml(qaShareUrl(link.card, link.qaId, null, "all"))}">${escapeHtml(link.label)}</a>`
        : link.card ? cardReference(link.card, link.label)
        : `<a href="${escapeHtml(link.href)}" target="_blank" rel="noopener">${escapeHtml(link.label)}</a>`;
      output.push(`<p>${anchor}</p>`);
      continue;
    }
    const marker = trimmed.match(/^(■|▷|◆|○|●|★|▼|▽|※|①|②|③|④|⑤|⑥|⑦|⑧|⑨|⑩|→)\s*(.*)$/);
    if (marker) {
      flushProse();
      flushPoint();
      point = { marker: marker[1], lines: [marker[2]] };
    } else if (point) {
      point.lines.push(trimmed);
    } else {
      prose.push(trimmed);
    }
  }
  flushPoint();
  flushProse();
  return output.join("");
}

function errataNoticePanel(notice) {
  if (!notice) return "";
  return `<aside class="errata-notice" aria-label="エラッタに関する注意">
    <strong class="errata-notice__title"><span aria-hidden="true">⚠</span> エラッタに関する注意</strong>
    <p>${escapeHtml(notice.text)}</p>
    ${notice.detail ? `<p class="errata-notice__detail">▷${escapeHtml(notice.detail)}</p>` : ""}
  </aside>`;
}

function renderOverviewText(value, errataNotice = null, links = [], basicHeading = "基本情報 ＋ 補足", guide = null, item = null) {
  const segments = overviewSegments(value);
  const isBasicHeading = (title) => /^基本情報(?:\s*[＋+]\s*補足)?$/.test(String(title || "").trim());
  const basicIndex = segments.findIndex((segment) => isBasicHeading(segment.title));
  let basicText = "";
  let details = [];
  if (basicIndex >= 0) {
    basicText = [...segments.slice(0, basicIndex).filter((segment) => segment.title === null).map((segment) => segment.lines), segments[basicIndex].lines].filter(Boolean).join("\n");
    details = segments.slice(basicIndex + 1);
  } else if (segments.length && segments[0].title === null) {
    basicText = segments[0].lines;
    details = segments.slice(1);
  } else {
    details = segments;
  }
  if (guide) {
    const start = guide.before ? basicText.indexOf(guide.before) : -1;
    basicText = start < 0 ? [basicText, guide.text].filter(Boolean).join("\n\n")
      : basicText.slice(0, start) + guide.text + "\n\n" + basicText.slice(start);
  }
  if (!basicText && !errataNotice) basicText = "後日追加予定";
  const basic = `<section class="overview-basic"><div class="overview-heading-row"><span class="overview-heading-label"><span class="overview-heading-icon" aria-hidden="true">◆</span><span class="overview-heading-text">${escapeHtml(basicHeading)}</span></span></div><div class="overview-basic__body">${errataNoticePanel(errataNotice)}${renderOverviewBody(basicText, links)}</div></section>`;
  const folded = details.filter((segment) => !isBasicHeading(segment.title)).map((segment) => `
    <details class="overview-disclosure">
      <summary><span class="overview-heading-icon" aria-hidden="true">◆</span><span class="overview-heading-text">${escapeHtml(displayBfText(segment.title || "詳細"))}</span></summary>
      <div class="overview-disclosure__body">${kaiserBoardLink(item, segment.title)}${renderOverviewBody(segment.lines, links)}</div>
    </details>`).join("");
  const prohibition = item?.prohibitionNotice
    ? `<aside class="prohibition-notice" aria-label="禁止カード"><strong>禁止カード</strong><p>${escapeHtml(item.prohibitionNotice)}</p></aside>`
    : "";
  const usageNotice = item?.usageNotice?.length
    ? `<aside class="usage-notice" aria-label="使用は非推奨"><strong><span aria-hidden="true">⚠ </span>使用は非推奨</strong>${item.usageNotice.map(line => '<p>' + escapeHtml(line) + '</p>').join('')}</aside>`
    : "";
  return `${prohibition}${usageNotice}${basic}${folded}`;
}

function overviewPanel(item) {
  const text = item.overview || item.summary || "";
  if (!text) return "";
  return `
    <section class="card-section overview-section">
      <h3>概要</h3>
      ${kaiserBoardLink(item, null)}
      <blockquote class="overview-copy">${renderOverviewText(text, item.errataNotice, item.overviewLinks, item.basicHeading, item.overviewGuide, item)}</blockquote>
      ${item.name === window.DestinationGuide?.topic ? "" : overviewImagesPanel(item)}
    </section>`;
}

// Name lookups are independent of the current format. Do not process the full
// rulings until the visitor actually submits a query.
const searchNames = new WeakMap();
function searchName(item) {
  if (!searchNames.has(item)) {
    searchNames.set(item, {name: normalize(item.name), reading: normalize(cardSearchReadings(item).join(" "))});
  }
  return searchNames.get(item);
}

let rulingSearchIndex = new WeakMap();
let indexedEnvironmentMode;
let searchGeneration = 0;
let currentQaMatches = new WeakMap();
function searchRecord(item) {
  if (indexedEnvironmentMode !== environmentMode) {
    indexedEnvironmentMode = environmentMode;
    rulingSearchIndex = new WeakMap();
  }
  const cached = rulingSearchIndex.get(item);
  if (cached) return cached;
  let all, overview, qaEntries;
  const record = {
    get all() { return all ??= expandSearchText(searchableText(item), item); },
    get overview() {
      return overview ??= expandSearchText([item.name, ...cardSearchReadings(item), item.overview,
        item.overviewGuide?.text, item.summary, ...(item.details || [])].join(" "));
    },
    get qaEntries() {
      return qaEntries ??= new Map(orderedQa(item).map(entry => [entry, expandSearchText([
        item.name, ...cardSearchReadings(item), entry.question, answerSearchText(entry, item),
        ...(entry.tags || [])
      ].join(" "))]));
    }
  };
  rulingSearchIndex.set(item, record);
  return record;
}

const cardSearchForm = document.querySelector('#cardSearchForm');
let searchIsComposing = cardSearchForm.dataset.composing === '1';
let deferMuseum = window.ArchivePages.isPage(location.hash.slice(1));
function syncSearchGallery() {
  syncBackToCardButton();
  if (deferMuseum) return;
  window.syncCardMuseum?.(!submittedQuery && !referencedCardName &&
    currentFilter === 'all' && environmentMode === 'all' && advancedPanel.hidden &&
    ![...advancedSelections.values()].some(values => values.size));
}

function guidePositionLinks(name) {
  const links = [];
  if (window.DAMAGE_MANUAL_CARDS?.has(name)) {
    links.push(['damage-step', 'ダメージステップ表', './damage-step.html?v=644&card=' + encodeURIComponent(name)]);
  }
  for (const [key, guide] of Object.entries(window.MR2Guides || {})) {
    if (guide.names.includes(name)) links.push([key, guide.title, window.mr2GuideURL(key, name)]);
  }
  return links.map(([key, title, href]) =>
    `<a class="manual-position-link" data-guide="${key}" href="${escapeHtml(href)}">${escapeHtml(title)}で位置を確認<span aria-hidden="true">›</span></a>`
  ).join('');
}

function renderCardBody(item, sharedEntry = null) {
  if (activeQaSearchItem === item && activeQaSearchId) {
    return `<div class="full-width-content id-search-qa-only">${qaPanel(item)}</div>`;
  }
  const entries = visibleQaEntries(item);
  // A ruling listed under an existing card's new rulings can have separate environment metadata.
  if (sharedEntry && !entries.includes(sharedEntry)) entries.push(sharedEntry);
  function memberSections(renderSection) {
    if (!item.memberOverviews) return renderSection(item, entries);
    return Object.entries(item.memberOverviews).map(([name, overview], index) => {
      const content = renderSection({...item, overview}, entries.filter(entry => entry.memberName === name));
      return `<div data-member-content="${escapeHtml(name)}"${index ? " hidden" : ""}>${content}</div>`;
    }).join("");
  }
  const jump = memberSections((card, entries) => entries.length ? `<button type="button" class="qa-section-jump">Q&amp;A ${entries.length}件 ↓</button>` : "");
  const category = item.type === "category";
  const art = (category ? categoryCoverPanel(item) : imagePanel(item)).replaceAll("クリックで拡大", "拡大表示");
  const profile = window.GBProfile?.render(item, art, environmentMode);
  const cover = profile || (category ? art :
    `<div class="image-column${item.imageVariants?.length ? " image-column--variants" : ""}">${art}</div>`);
  const content = `<div class="${category ? 'category-overview' : 'card-profile'}">
    ${cover}${memberSections(overviewPanel)}
  </div>`;

  return `${jump}${content}
    <div class="full-width-content">
      ${window.DestinationGuide?.link(item.name) || ""}
      ${guidePositionLinks(item.name)}
      ${damageStepReferencePanel(item)}
      ${supplementalImagesPanel(item)}
      ${memberSections((card, subset) => qaPanel(item, subset))}
      ${relatedPanel(item)}
      ${externalArticlesPanel(item)}
      ${tagsPanel(item)}
      ${inquiryPanel(item)}
    </div>`;
}

function qaSearchPreviews(item) {
  const tokens = searchTokens(submittedQuery);
  if (referencedCardName || !tokens.length || (!pairSearch && nameMatchesTokens(item, tokens))) return '';
  const matches = matchingQa(item, tokens);
  if (!matches.length) return '';
  function answerPreview(entry) {
    const snippet = searchSnippet(cleanQaText(answerSearchText(entry, item)), tokens);
    return entry.humor && !snippet.replace(/<\/?mark>/g, "").includes(humorNotice)
      ? snippet + "　" + humorNotice : snippet;
  }
  return `<div class="qa-search-previews" aria-label="検索に該当するQ&A">${matches.map(entry => `<button class="qa-search-preview" type="button" data-qa-jump="${escapeHtml(entry.managementId)}"><span><b class="qa-marker">Q</b>${searchSnippet(cleanQaText(entry.question), tokens)}</span><small>回答：${answerPreview(entry)}</small><strong>このQ&Aを開く →</strong></button>`).join('')}</div>`;
}

function renderCard(item, index) {
  const longTitleModifier = [...String(item.name || "")].length >= 15 ? " card-name--long" : "";
  const titleModifier = normalize(item.name) === normalize("未来融合－フューチャー・フュージョン")
    ? " card-name--future-fusion"
    : "";
  return `
    <article class="ruling-card" data-card-name="${escapeHtml(item.name)}">
      <button class="ruling-toggle" type="button" aria-expanded="false" aria-controls="ruling-${index}">
        ${typeBadge(item)}
        <span class="card-name${titleModifier}${longTitleModifier}">${cardTitle(item)}</span>
        ${effectIcon(item)}
        <span class="chevron" aria-hidden="true">⌄</span>
      </button>
      ${qaSearchPreviews(item)}
      <div id="ruling-${index}" class="ruling-body" data-card-name="${escapeHtml(item.name)}" hidden></div>
    </article>`;
}

function populateCardBody(body, sharedEntry = null) {
  if (body.dataset.loaded === "true") return;
  const item = findCard(body.dataset.cardName);
  if (!item) return;
  body.innerHTML = renderCardBody(item, sharedEntry);
  body.dataset.loaded = "true";
}

// All card-to-card navigation replaces the current history entry.
const sourceGuide = new URLSearchParams(location.search).get('from');
const guideCard = new URLSearchParams(location.hash.slice(1)).get('card') || '';
let fromGuide = sourceGuide === 'damage-step' || Object.hasOwn(window.MR2Guides || {}, sourceGuide);
const guideBackLabel = sourceGuide === 'damage-step' ? 'ダメステ表に戻る' : '早見表に戻る';
function returnToGuide() {
  const damage = sourceGuide === 'damage-step';
  const page = damage ? './damage-step.html' : './mr2-guide.html';
  if (history.length > 1 && document.referrer.split('?')[0] === new URL(page, location.href).href) {
    history.back();
  } else {
    location.replace(damage ? page + '?v=644&resume=1' : window.mr2GuideURL(sourceGuide, guideCard));
  }
}
function syncBackToCardButton() {
  const inSection = !siteMenu.hidden;
  const filtered = submittedQuery || referencedCardName || currentFilter !== 'all' ||
    environmentMode !== 'all' || !advancedPanel.hidden || [...advancedSelections.values()].some(group => group.size);
  backToCardButton.hidden = !inSection && !filtered && !cardNavigationStack.length && !location.hash.startsWith('#row-');
  const label = !inSection && fromGuide && cardNavigationStack.length === 1 ? guideBackLabel : '前のページに戻る';
  backToCardButton.title = label;
  backToCardButton.setAttribute('aria-label', label);
}

function backOneView() {
  if (!siteMenu.hidden) return window.ArchivePages.back();
  if (cardNavigationStack.length) return goBackToCard();
  if (!advancedPanel.hidden) return advancedToggle.click();
  goHome();
}

function clearCardNavigation() {
  if (fromGuide) {
    fromGuide = false;
    const address = new URL(location.href);
    address.searchParams.delete('from');
    history.replaceState(null, '', address);
  }
  referencedCardName = null;
  if (location.hash.startsWith('#card=')) history.replaceState(null, '', `${location.pathname}${location.search}`);
  cardNavigationStack.length = 0;
  syncBackToCardButton();
}

async function goBackToCard() {
  // Follow the same history entry as the browser Back button. The hashchange
  // handler below then restores the source form, saved Q&A or selected recipe.
  const sourcePage = cardNavigationStack.at(-1)?.sourcePage;
  if (sourcePage && sourcePage !== location.hash) {
    history.back();
    return;
  }
  if (fromGuide && cardNavigationStack.length === 1) return returnToGuide();
  const previous = cardNavigationStack.pop();
  if (!previous) return;
  if (previous.poolOrigin) setEnvironmentMode(previous.poolOrigin.mode);
  if (previous.simOrigin) setEnvironmentMode(previous.simOrigin.mode);
  if (previous.flowOrigin) setEnvironmentMode(previous.flowOrigin.mode);
  if (previous.favoriteOrigin) setEnvironmentMode(previous.favoriteOrigin.mode);
  currentFilter = previous.filter;
  referencedCardName = previous.reference;
  submittedQuery = previous.query;
  searchInput.value = previous.draft ?? submittedQuery;
  filters.querySelectorAll(".filter").forEach((item) => item.classList.toggle("is-active", item.dataset.filter === currentFilter));
  const hash = previous.linkedHash || (previous.cardName ? `#card=${encodeURIComponent(previous.cardName)}` : "");
  if (!sourcePage) history.replaceState(null, "", `${location.pathname}${location.search}${hash}`);
  const restored = render();
  const generation = searchGeneration;
  await restored;
  if (generation !== searchGeneration) return;
  appendCards(previous.shown);
  syncBackToCardButton();
  requestAnimationFrame(() => {
    for (const saved of previous.openCards || []) {
      const article = [...document.querySelectorAll('.result-section .ruling-card')].find(item => item.dataset.cardName === saved.name);
      if (!article) continue;
      const toggle = article.querySelector(".ruling-toggle");
      const body = document.getElementById(toggle.getAttribute("aria-controls"));
      populateCardBody(body);
      toggle.setAttribute("aria-expanded", "true");
      body.hidden = false;
      body.querySelectorAll('details').forEach((detail, index) => { detail.open = saved.details.includes(index); });
    }
    window.scrollTo({ top: previous.scrollY, behavior: "instant" });
    if (previous.destinationOrigin) window.DestinationGuide.restore(previous.destinationOrigin);
    if (previous.creditOrigin) {
      const view = previous.creditOrigin;
      window.ArchivePages.credit(sourcePage?.slice("#credit=".length) || view.gallery || view.recipeKey, true);
      menuPageBody.querySelector(".credit-gallery")?.restoreView?.(view);
    }
    if (previous.simOrigin) {
      openMenu("simulator");
      const {scrollTop, index} = previous.simOrigin;
      const link = menuPageBody.querySelectorAll("[data-sim-link]")[index];
      if (link?.closest("details")) link.closest("details").open = true;
      link?.focus({preventScroll:true});
      siteMenu.querySelector(".site-menu__drawer").scrollTop = scrollTop;
    }
    if (previous.flowOrigin) {
      openMenu('decision');
      window.DecisionFlow.restore(previous.flowOrigin);
    }
    if (previous.favoriteOrigin) {
      openMenu('favorites', previous.favoriteOrigin.card);
      const links = menuPageBody.querySelectorAll('[data-favorite-open], #favoriteRulings a.card-reference');
      const origin = [...links].find(link => link.getAttribute('href') === previous.favoriteOrigin.href && link.className === previous.favoriteOrigin.className);
      origin?.focus({preventScroll: true});
      siteMenu.querySelector('.site-menu__drawer').scrollTop = previous.favoriteOrigin.scrollTop;
    }
    if (sourcePage && siteMenu.hidden) window.ArchivePages.follow();
    if (previous.poolOrigin) {
      const {scrollTop, index} = previous.poolOrigin;
      const panel = menuPageBody.querySelector('.fm-vjump');
      if (panel) {
        panel.open = true;
        panel.querySelectorAll('[data-pool-card]')[index]?.focus({preventScroll:true});
        siteMenu.querySelector('.site-menu__drawer').scrollTop = scrollTop;
      }
    }
  });
}

function advancedFilterMatches(item) {
  for (const group of filterGroups) {
    const selected = advancedSelections.get(group.id);
    if (!selected?.size) continue;
    const values = group.id === 'monsterTags' ? (item.monsterTags || [])
      : ['rulingTerms', 'otherTags'].includes(group.id) ? filterTagsFor(item) : [item[group.id]].filter(Boolean);
    if (!values.some(value => selected.has(value))) return false;
  }
  return true;
}

function buildAdvancedFilters() {
  // Keep the term index for free-text search. The two direct checkboxes sit just below card type.
  advancedFilters.innerHTML = filterGroups.filter(group => !['rulingTerms','otherTags'].includes(group.id)).map(group => `
    <details class="filter-section filter-section--${group.id}">
      <summary>${escapeHtml(group.label)} <span class="selection-summary" data-group-summary="${group.id}">指定なし</span></summary>
      <fieldset class="advanced-filter-group"><legend class="visually-hidden">${escapeHtml(group.label)}</legend>
      <p class="filter-help">同じ項目で複数選ぶと、どれかに当てはまるカードを表示します。別の項目も選ぶと、両方の条件に合うカードに絞り込みます。</p>
      <div class="advanced-filter-options">${group.options.map((option, index) => {
        const id = `filter-${group.id}-${index}`;
        const term = searchConfig.terms.find(term => term.label === option);
        return `<div class="filter-option"><input id="${id}" type="checkbox" data-filter-group="${group.id}" value="${escapeHtml(option)}" aria-label="${escapeHtml(option)}で絞り込む">${term
          ? `<button type="button" class="term-help" aria-expanded="false" aria-controls="${id}-help">${escapeHtml(option)} <span aria-hidden="true">ⓘ</span></button><span id="${id}-help" class="term-tooltip" role="tooltip" hidden>${escapeHtml(term.description || '説明準備中です。')}</span>`
          : `<label for="${id}">${escapeHtml(option)}${effectIcon({spellType: group.id === 'spellType' ? option : '', trapType: group.id === 'trapType' ? option : ''})}</label>`}</div>`;
      }).join('')}</div></fieldset>
    </details>`).join('');
}

function resetAdvancedFilters() {
  advancedSelections.clear();
  advancedPanel.querySelectorAll("input[type='checkbox']").forEach(input => { input.checked = false; });
  setEnvironmentMode('all');
}

function goHome() {
  deferMuseum = false;
  clearCardNavigation();
  submittedQuery = "";
  searchInput.value = "";
  currentFilter = "all";
  resetAdvancedFilters();
  filters.querySelectorAll(".filter").forEach((item) => item.classList.toggle("is-active", item.dataset.filter === "all"));
  advancedToggle.setAttribute("aria-expanded", "false");
  advancedPanel.hidden = true;
  history.replaceState(null, "", `${location.pathname}${location.search}`);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openMenu(page = 'menu', favoriteCard = null) {
  window.ArchivePages.open(page, false, favoriteCard);
}
siteMenu.addEventListener('click', event => {
  const link = event.target.closest('[data-pool-card]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const origin = {
    mode: environmentMode, scrollTop: siteMenu.querySelector('.site-menu__drawer').scrollTop,
    index: [...menuPageBody.querySelectorAll('[data-pool-card]')].indexOf(link)
  };
  closeMenu();
  setEnvironmentMode('1402-only');
  navigateToCard(link.dataset.poolCard);
  cardNavigationStack.at(-1).poolOrigin = origin;
});

function closeMenu() {
  window.ArchivePages.closeForCard();
}

function firstCardEnvironment(item) {
  return ['1103', '1209', '1402'].find(env => (item.environments || ['1103']).includes(env)) || '1103';
}

function newRulingsFor(item, environment) {
  return (item.qa || []).filter(entry => {
    const marked = [...(entry.newInEnvironments || []), ...qaManagementSetting(searchConfig.newRulings, entry), ...(entry.environments || [])];
    return marked.includes(environment);
  });
}

function existingNewRulingGroups(records, tokens, directIdMatch) {
  if (!environmentMode.endsWith('-only')) return [];
  const environment = environmentMode.split('-')[0];
  const rank = { '1103': 0, '1209': 1, '1402': 2 };
  return records.flatMap(item => {
    if (rank[firstCardEnvironment(item)] >= rank[environment]) return [];
    if (currentFilter !== 'all' && filterType(item) !== currentFilter) return [];
    if (directIdMatch && directIdMatch.item !== item) return [];
    const entries = newRulingsFor(item, environment).filter(entry => {
      if (directIdMatch?.entry && directIdMatch.entry !== entry) return false;
      if (activeDifficultSearch && !isDifficultQa(entry)) return false;
      if (directIdMatch?.entry || !tokens.length) return true;
      if (pairSearch) return pairMatchesEntry(item, entry);
      const text = expandSearchText([item.name, ...cardSearchReadings(item), entry.question, answerSearchText(entry, item), entry.managementId, isDifficultQa(entry) ? '難解' : ''].join(' '));
      return tokens.every(token => text.includes(token));
    });
    if (!entries.length) return [];
    // Restrict Q&A tags to the entries that will actually be shown in this section.
    const scoped = { ...item, qa: entries.map(entry => ({ ...entry, environments: [environment] })) };
    if (!advancedFilterMatches(scoped)) return [];
    return [{ item, entries }];
  });
}

function existingRulingCard({item, entries}, index) {
  return `
      <article class="ruling-card existing-ruling" data-card-name="${escapeHtml(item.name)}">
        <button class="ruling-toggle" type="button" aria-expanded="true" aria-controls="existing-ruling-${index}">
          ${typeBadge(item)}<span class="card-name">${cardTitle(item)}</span>${effectIcon(item)}<span class="chevron" aria-hidden="true">⌄</span>
        </button>
        <div id="existing-ruling-${index}" class="ruling-body" data-loaded="true" data-card-name="${escapeHtml(item.name)}">${qaPanel(item, entries)}</div>
      </article>`;
}

// A broad term can match hundreds of older cards. Split both lookup and DOM work.
async function showExistingNewRulings(tokens, directIdMatch, generation) {
  const environment = environmentMode.split('-')[0];
  const section = document.createElement('section');
  section.className = 'existing-rulings-section';
  section.setAttribute('aria-labelledby', 'existing-rulings-title');
  section.innerHTML = `<h3 id="existing-rulings-title" class="row-section__title">既存カードの新規裁定 <small>${environment}環境</small></h3>`;
  let total = 0, index = 0, until = performance.now() + 7;
  for (let i = 0; i < allRulings.length; i += 64) {
    const batch = existingNewRulingGroups(allRulings.slice(i, i + 64), tokens, directIdMatch);
    for (const group of batch) {
      section.insertAdjacentHTML('beforeend', existingRulingCard(group, index++));
      total += group.entries.length;
      if (performance.now() >= until) {
        await yieldSearch();
        if (searchGeneration !== generation) return;
        until = performance.now() + 7;
      }
    }
    if (performance.now() >= until) {
      await yieldSearch();
      if (searchGeneration !== generation) return;
      until = performance.now() + 7;
    }
  }
  if (!total) section.insertAdjacentHTML('beforeend', '<p class="existing-rulings-empty">この条件に合う新規裁定は、まだ登録されていません。</p>');
  extraRulings.replaceChildren(section);
  return total;
}

const pageSize = 32;
const moreCards = document.querySelector('#moreCards');
const extraRulings = document.querySelector('#environmentAdditions');
let resultPage = null;
const pageObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting) && !moreCards.hidden && document.activeElement !== moreCards) appendCards();
}, {rootMargin: '320px 0px'}) : null;

function appendCards(limit = (resultPage?.shown || 0) + pageSize) {
  if (!resultPage) return;
  const page = resultPage;
  const end = Math.min(limit, page.total);
  while (page.shown < end) {
    const group = page.groups[page.groupIndex];
    const from = page.shown - group.start;
    const next = Math.min(end - group.start, group.items.length);
    group.section.hidden = false;
    group.cards.insertAdjacentHTML('beforeend', group.items.slice(from, next)
      .map((item, offset) => renderCard(item, page.shown + offset)).join(''));
    page.shown = group.start + next;
    if (next === group.items.length) page.groupIndex++;
  }
  moreCards.hidden = page.shown === page.total;
  if (moreCards.hidden) pageObserver?.unobserve(moreCards);
}
function showCardGroups(groups, append = false) {
  if (!append) list.replaceChildren();
  const page = append ? resultPage : { groups: [], total: 0, shown: 0, groupIndex: 0 };
  for (const group of groups) {
    if (!group.items.length) continue;
    const section = document.createElement('section');
    section.hidden = true;
    const heading = document.createElement('h3');
    const cards = document.createElement('div');
    section.className = group.row ? 'row-section' : 'search-group';
    heading.className = section.className + '__title';
    cards.className = section.className + '__cards';
    heading.textContent = group.title;
    if (group.row) {
      section.id = 'row-' + group.row;
      heading.id = 'row-title-' + group.row;
      section.setAttribute('aria-labelledby', heading.id);
    } else {
      const size = document.createElement('span');
      size.textContent = group.items.length + '件';
      heading.append(size);
    }
    section.append(heading, cards);
    list.append(section);
    page.groups.push({...group, section, cards, start: page.total});
    page.total += group.items.length;
  }
  resultPage = page;
  appendCards(pageSize);
  if (!moreCards.hidden) pageObserver?.observe(moreCards);
}
moreCards.addEventListener('click', () => {
  const start = resultPage.shown;
  appendCards();
  list.querySelectorAll('.ruling-toggle')[start]?.focus();
});
window.addEventListener('beforeprint', () => { if (resultPage) appendCards(resultPage.total); });

// Keep input, scrolling and opening early results responsive, including on
// browsers without scheduler.yield. Every render supersedes any earlier scan.
function yieldSearch() {
  return window.scheduler?.yield ? window.scheduler.yield() : new Promise(resolve => setTimeout(resolve, 0));
}

function primarySearchGroups(items, tokens, query) {
  const names = [];
  const readings = [];
  for (const item of items) {
    const key = searchName(item);
    if (tokens.every(t => key.name.includes(t))) names.push(item);
    else if (tokens.every(t => key.reading.includes(t))) readings.push(item);
  }
  names.sort((a,b) => (searchName(b).name === query) - (searchName(a).name === query) || a.name.localeCompare(b.name, 'ja'));
  return [
    { title: "カード名に該当", items: names },
    { title: "読みがなに該当", items: readings }
  ];
}

function setSearchBusy(busy) {
  if (busy) cardSearchForm.setAttribute('aria-busy', 'true');
  else cardSearchForm.removeAttribute('aria-busy');
  if (searchButton.dataset.feedback === 'sent') searchButton.textContent = busy ? '検索中' : '検索済';
}

async function render() {
  const generation = ++searchGeneration;
  setSearchBusy(false);
  currentQaMatches = new WeakMap();
  syncFilterSummary();
  if (!searchInput.value.trim()) resetSearchFeedback();
  clearButton.hidden = !searchInput.value;
  pageObserver?.disconnect();
  resultPage = null;
  moreCards.hidden = true;
  extraRulings.replaceChildren();
  pairSearch = null;
  const pairNotice = document.querySelector('#pairNotice');
  const queryNotice = document.querySelector('#queryNotice');
  pairNotice.hidden = queryNotice.hidden = true;
  pairNotice.replaceChildren();
  document.querySelector('.result-heading h2').textContent = submittedQuery && !referencedCardName ? `「${submittedQuery}」の検索結果` : '裁定一覧';
  syncSearchGallery();
  if (referencedCardName) {
    activeQaSearchItem = null;
    activeQaSearchId = null;
    activeDifficultSearch = false;
    rowNavigation.hidden = true;
    emptyState.hidden = true;
    const target = findCard(referencedCardName);
    count.textContent = target ? 'カード参照中' : '未掲載';
    const outside = target && !environmentMatches(target.environments);
    list.innerHTML = `<div class="reference-notice" role="status">${outside ? `このカードは選択中の${escapeHtml(environmentMode.split('-')[0])}環境${environmentMode.endsWith('-only') ? '（新規のみ）' : ''}の表示対象外です。参考として表示しています。` : '環境の設定はそのままです。'}<button type="button" data-reference-back>${fromGuide && cardNavigationStack.length === 1 ? guideBackLabel : cardNavigationStack.at(-1)?.destinationOrigin ? '早見表に戻る' : '元の裁定へ戻る'}</button></div>` + (target ? renderCard(target, 'reference') : '<p>このカードは未掲載です。</p>');
    return;
  }
  const tokens = searchTokens(submittedQuery);
  pairSearch = resolveCardPair(submittedQuery);
  const query = tokens.join('');
  const directIdMatch = directManagementIdQuery(submittedQuery);
  activeDifficultSearch = query === normalize("難解");
  activeQaSearchItem = directIdMatch?.entry ? directIdMatch.item : null;
  activeQaSearchId = directIdMatch?.entry ? normalizedManagementId(directIdMatch.entry.managementId) : null;
  const candidates = allRulings.filter((item) => {
    const typeMatches = currentFilter === "all" || filterType(item) === currentFilter;
    const environmentMatchesItem = environmentMode.endsWith('-only')
      ? firstCardEnvironment(item) === environmentMode.split('-')[0]
      : environmentMatches(item.environments);
    return typeMatches && environmentMatchesItem && advancedFilterMatches(item)
      && (!directIdMatch || item === directIdMatch.item)
      && (!directIdMatch?.entry || environmentMatches(qaEnvironments(directIdMatch.entry, item)));
  });

  const staged = Boolean(query && !directIdMatch);
  let items = candidates;
  let primary = [];
  const qaMatches = [], otherMatches = [];
  if (staged) {
    setSearchBusy(true);
    emptyState.hidden = rowNavigation.hidden = true;
    primary = pairSearch ? [] : primarySearchGroups(candidates, tokens, query);
    showCardGroups(primary);
    const initial = new Set(primary.flatMap(group => group.items));
    count.textContent = (initial.size ? initial.size + '件を先に表示　' : '') + '裁定を検索中…';
    document.querySelector('#showResults').textContent = '裁定を検索中…';
    items = [...initial];
    // Yield before the first batch so a name hit can be opened immediately.
    await yieldSearch();
    let until = performance.now() + 7;
    for (const item of candidates) {
      if (generation !== searchGeneration) return;
      if (!initial.has(item) && matchesSearch(item, tokens)) {
        items.push(item);
        (matchingQa(item, tokens).length ? qaMatches : otherMatches).push(item);
      }
      if (performance.now() >= until) {
        await yieldSearch();
        until = performance.now() + 7;
      }
    }
    if (generation !== searchGeneration) return;
  }
  let existingCount = 0;
  if (environmentMode.endsWith('-only')) {
    setSearchBusy(true);
    if (!staged) {
      list.replaceChildren();
      emptyState.hidden = rowNavigation.hidden = true;
      count.textContent = '裁定を読み込み中…';
    }
    existingCount = await showExistingNewRulings(tokens, directIdMatch, generation);
    if (generation !== searchGeneration) return;
  }
  setSearchBusy(false);
  count.textContent = !query && items.length === allRulings.length && !existingCount
    ? archiveTotals
    : `${items.length}件${existingCount ? ` ＋ 既存カードの新規裁定 ${existingCount}件` : ''}`;
  document.querySelector('#showResults').textContent = `${items.length + existingCount}件の結果を見る`;
  emptyState.hidden = items.length + existingCount !== 0;

  if (pairSearch) {
    rowNavigation.hidden = true;
    const qaItems = items.filter(item => matchingQa(item, tokens).length);
    const total = qaItems.reduce((sum, item) => sum + matchingQa(item, tokens).length, existingCount);
    pairNotice.innerHTML = pairSearch.map(card => cardReference(card.name)).join(' ／ ');
    pairNotice.hidden = false;
    count.textContent = `Q&A ${total}件`;
    if (!total) {
      pairNotice.insertAdjacentHTML('afterbegin','<p>この組み合わせのQ&Aは見つかりませんでした。</p>');
    }
    emptyState.hidden = true;
    document.querySelector('#showResults').textContent = `${total}件の結果を見る`;
    showCardGroups([{title:'この組み合わせのQ&A', items:qaItems}]);
    return;
  }
  if (submittedQuery && !emptyState.hidden && searchInput.value.trim() === submittedQuery) {
    queryNotice.textContent = 'カードや裁定が見つかりませんでした。カード名や絞り込み条件を変えて、もう一度検索してください。';
    queryNotice.hidden = false;
  }
  if (!query) {
    const rows = new Map(kanaRows.map(row => [row.id, {row: row.id, title: row.label, items: []}]));
    for (const item of items) rows.get(kanaRowFor(item)?.id)?.items.push(item);
    const groups = [...rows.values()].filter(group => group.items.length);
    renderKanaNavigation(new Set(groups.map(group => group.row)));
    showCardGroups(groups);
    return;
  }

  rowNavigation.hidden = true;

  // ID lookups still complete synchronously. For keyword searches, leave
  // the already displayed DOM (open cards, focus and scroll position) intact.
  if (!staged) {
    primary = primarySearchGroups(items, tokens, query);
    const initial = new Set(primary.flatMap(group => group.items));
    for (const item of items) {
      if (!initial.has(item)) (matchingQa(item, tokens).length ? qaMatches : otherMatches).push(item);
    }
  }
  showCardGroups([
    ...(staged ? [] : primary),
    { title: "Q&Aが検索条件に合うカード", items: qaMatches },
    { title: "その他の該当カード", items: otherMatches }
  ], staged);
}

document.querySelector(".result-section").addEventListener("click", async (event) => {
  if (event.target.closest('[data-reference-back]')) {
    if (cardNavigationStack.length) goBackToCard(); else goHome();
    return;
  }
  const topLink = event.target.closest('[data-qa-top]');
  if (topLink) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const article = topLink.closest('.ruling-card');
    const name = topLink.dataset.qaTop;
    // ID検索・既存カードの新規裁定ではカード本体が描画されていない。
    if (article?.dataset.cardName !== name || !article.querySelector('.card-profile, .category-overview')) {
      navigateToCard(name);
      return;
    }
    const title = article.querySelector('.ruling-toggle');
    title.focus({preventScroll: true});
    title.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
    return;
  }
  const sectionJump = event.target.closest('.qa-section-jump');
  if (sectionJump) {
    const heading = [...sectionJump.closest('.ruling-body').querySelectorAll('.qa-section-heading')].find(el => !el.closest('[data-member-content][hidden]'));
    heading.focus({preventScroll: true});
    heading.scrollIntoView({block: 'start'});
    return;
  }
  const inquiry = event.target.closest('[data-card-inquiry]');
  if (inquiry) {
    const name = inquiry.dataset.cardInquiry;
    const url = qaShareUrl(name);
    openMenu("contact");
    menuPageBody.insertAdjacentHTML("afterbegin", `<section class="card-contact-link"><h3>《${escapeHtml(name)}》のお問い合わせ</h3>
      <p>お問い合わせの際は、下にあるカードのリンクを添えてください。</p>
      <a class="inquiry-share" href="${escapeHtml(url)}">カードリンクを共有・コピー</a>
      <span role="status"></span></section>`);
    return;
  }
  const rulingShare = event.target.closest(".qa-share-ruling");
  if (rulingShare) {
    const {qaUrl, qaSource} = rulingShare.dataset;
    await shareLink({title: referenceLabel(qaSource) + "のQ&A", url: qaUrl}, rulingShare.nextElementSibling);
    return;
  }
  const share = event.target.closest('.qa-share');
  if (share) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    const card = share.closest('.ruling-card').dataset.cardName;
    const label = share.closest("[data-humor]") ? "のQ&A（ネタ）" : "の裁定";
    await shareLink({title: `${referenceLabel(card)}${label}`, url: share.href}, share.nextElementSibling);
    return;
  }
  const qaJump = event.target.closest('[data-qa-jump]');
  if (qaJump) {
    const article = qaJump.closest('.ruling-card');
    const toggle = article.querySelector('.ruling-toggle');
    const body = article.querySelector('.ruling-body');
    populateCardBody(body);
    body.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    const qa = [...body.querySelectorAll('[data-qa-id]')].find(el => el.dataset.qaId === qaJump.dataset.qaJump);
    if (qa) { focusProfileMember(body, qa.closest('[data-member-content]')?.dataset.memberContent); qa.open = true; qa.scrollIntoView({behavior:'smooth', block:'start'}); qa.querySelector('summary').focus({preventScroll:true}); }
    return;
  }
  const copyButton = event.target.closest(".qa-copy");
  if (copyButton) {
    event.preventDefault();
    event.stopPropagation();
    const copyText = qaPlainText(copyButton.closest(".qa-item, .related-ruling"));
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(copyText);
        copied = true;
      }
    } catch (_error) {
      copied = false;
    }
    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = copyText;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.append(helper);
      helper.select();
      try { copied = document.execCommand("copy"); } catch (_error) { copied = false; }
      helper.remove();
    }
    const label = copyButton.querySelector("span");
    label.textContent = copied ? "コピーしました" : "コピーできませんでした";
    copyButton.classList.toggle("is-copied", copied);
    window.setTimeout(() => {
      label.textContent = "Q&A全文をコピー";
      copyButton.classList.remove("is-copied");
    }, 1600);
    return;
  }
  const imageButton = event.target.closest("[data-image-src]");
  if (imageButton) {
    if (imageButton.classList.contains('supplemental-image') && window.openChartReference?.(imageButton)) return;
    openLightbox(imageButton.dataset.imageSrc, imageButton.dataset.imageName);
    return;
  }
  const cardLink = event.target.closest("[data-card]");
  if (cardLink) {
    event.preventDefault();
    const sourceCardName = cardLink.closest(".ruling-card")?.dataset.cardName || "";
    if (cardLink.dataset.member && sourceCardName === cardLink.dataset.card) {
      const article = cardLink.closest(".ruling-card");
      if (focusProfileMember(article, cardLink.dataset.member, true)) return;
    }
    navigateToCard(cardLink.dataset.card, sourceCardName, null, null, cardLink.dataset.member);
    return;
  }
  const button = event.target.closest(".ruling-toggle");
  if (!button) return;
  const body = document.getElementById(button.getAttribute("aria-controls"));
  const open = button.getAttribute("aria-expanded") === "true";
  if (!open) populateCardBody(body);
  button.setAttribute("aria-expanded", String(!open));
  body.hidden = open;
});

function materializeRow(hash) {
  const group = resultPage?.groups.find(group => '#row-' + group.row === hash);
  if (!group) return null;
  appendCards(group.start + Math.min(group.items.length, pageSize));
  return group.section;
}
function scrollToLinkedRow() {
  if (!location.hash.startsWith('#row-')) return;
  window.showMuseumList?.();
  materializeRow(location.hash)?.scrollIntoView({block: 'start'});
}
window.addEventListener('hashchange', openLinkedLocation);

rowNavigation.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#row-']");
  if (!link) return;
  const target = materializeRow(link.hash);
  if (!target) return;
  event.preventDefault();
  advancedPanel.hidden = true;
  advancedToggle.setAttribute('aria-expanded', 'false');
  window.showMuseumList?.();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});

function openLightbox(src, name) {
  lightboxImage.src = src;
  lightboxImage.alt = `${referenceLabel(name)}の拡大カード画像`;
  imageLightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  lightboxClose.focus();
}

// Older offline installs may have only the original, or only the compact preview.
document.querySelector(".result-section").addEventListener("error", event => {
  const img = event.target;
  if (!img.matches?.("img.card-image")) return;
  const original = img.closest("[data-image-src]")?.dataset.imageSrc;
  if (original && img.getAttribute("src") !== original) img.src = original;
}, true);
lightboxImage.addEventListener("error", () => {
  const preview = window.CARD_IMAGE_PREVIEWS[lightboxImage.getAttribute("src")];
  if (preview) lightboxImage.src = preview;
});

function closeLightbox() {
  imageLightbox.hidden = true;
  lightboxImage.removeAttribute("src");
  document.body.classList.remove("lightbox-open");
}

lightboxClose.addEventListener("click", closeLightbox);
imageLightbox.addEventListener("click", (event) => {
  if (event.target === imageLightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !imageLightbox.hidden) closeLightbox();
  if (event.key === "Escape" && !event.defaultPrevented && !siteMenu.hidden &&
      !document.querySelector("dialog:modal")) window.ArchivePages.back();
});

function openLinkedLocation() {
  if (siteMenu.hidden && location.hash && cardNavigationStack.at(-1)?.sourcePage === location.hash) {
    goBackToCard();
    return;
  }
  if (window.ArchivePages.follow()) return;
  if (!location.hash.startsWith('#card=')) {
    scrollToLinkedRow();
    return;
  }
  const params = new URLSearchParams(location.hash.slice(1));
  const name = params.get("card");
  if (!name) return;
  if (params.has("qa")) setEnvironmentMode(params.get("env"));
  navigateToCard(name, "", params.has("qa") ? params : null, null, params.get("member"));
}

function focusProfileMember(root, member, scroll = false) {
  const match = member && profileMembers.get(normalize(member));
  if (!match) return false;
  const button = root?.querySelector(`[data-gbp-tab="${match.index}"][data-profile-name="${match.name}"]`);
  if (!button) return false;
  button.click();
  if (scroll) {
    button.focus({preventScroll:true});
    button.closest('.gbp-tabs').scrollIntoView({block:'center'});
  }
  return true;
}
function navigateToCard(name, sourceCardName = "", shared = null, destinationOrigin = null, member = null) {
  document.dispatchEvent(new Event("gb-leave-home"));
  if (profileMembers.has(normalize(name))) member = name;
  if (!profileMembers.has(normalize(member)) || findCard(name) !== findCard(member)) member = null;
  const moved = shared && window.findRelocatedQa(name, shared.get("qa"));
  if (moved) {
    name = moved.card;
    shared = new URLSearchParams(shared);
    shared.set("card", name);
    shared.set("qa", moved.id);
    history.replaceState(null, "", "#" + shared.toString());
  }
  if (sourceCardName && normalize(sourceCardName) === normalize(name)) return;
  if (normalize(sourceCardName) !== normalize(name)) {
    cardNavigationStack.push({
      sourcePage: history.state?.sourcePage,
      reference: referencedCardName,
      linkedHash: destinationOrigin || referencedCardName === sourceCardName ? location.hash : "",
      destinationOrigin,
      shown: resultPage?.shown || 0,
      openCards: [...document.querySelectorAll('.result-section .ruling-card')].filter(article => !article.querySelector('.ruling-body').hidden).map(article => ({name: article.dataset.cardName, details: [...article.querySelectorAll('.ruling-body details')].flatMap((el,i) => el.open ? [i] : [])})),
      cardName: sourceCardName,
      query: submittedQuery,
      draft: searchInput.value,
      filter: currentFilter,
      scrollY: window.scrollY
    });
  }
  syncBackToCardButton();
  const target = findCard(name);
  referencedCardName = target?.name || name;
  render();
  const memberHash = member ? `&member=${encodeURIComponent(member)}` : "";
  if (!shared) history.replaceState(null, "", `#card=${encodeURIComponent(referencedCardName)}${memberHash}`);
  requestAnimationFrame(() => {
    if (referencedCardName !== (target?.name || name)) return;
    const article = [...document.querySelectorAll('.result-section .ruling-card')].find(el => el.dataset.cardName === target?.name);
    const button = article?.querySelector(".ruling-toggle");
    if (!button) return;
    const body = document.getElementById(button.getAttribute("aria-controls"));
    const entry = shared && target.qa?.find(qa => qaMatchesId(qa, normalizedManagementId(shared.get("qa"))));
    populateCardBody(body, entry);
    if (entry?.memberName || member) focusProfileMember(body, entry?.memberName || member);
    button.setAttribute("aria-expanded", "true");
    body.hidden = false;
    if (entry) {
      const detail = [...body.querySelectorAll('.qa-item')].find(el => el.dataset.qaId === entry.managementId);
      detail.open = true;
      const part = shared.get("answer") && [...detail.querySelectorAll('.qa-answer-part')].find(el => el.dataset.answerKey === shared.get("answer"));
      const destination = part || detail.querySelector("summary");
      if (part) part.classList.add("is-shared-answer");
      destination.focus({preventScroll: true});
      destination.scrollIntoView({behavior: 'instant', block: 'start'});
      return;
    }
    if (shared) article.previousElementSibling.prepend("共有されたQ&Aが見つかりません。 ");
    article.previousElementSibling?.classList.contains('reference-notice')
      ? article.previousElementSibling.scrollIntoView({ behavior: 'smooth', block: 'start' })
      : button.scrollIntoView({ behavior: 'smooth', block: 'start' });
    button.focus({preventScroll:true});
  });
}

let siteShareTimer;
document.getElementById('shareButton').addEventListener('click', async () => {
  const status = document.getElementById('siteShareResult');
  clearTimeout(siteShareTimer);
  await shareSite(status);
  siteShareTimer = setTimeout(() => { status.textContent = ''; }, 3800);
});

async function shareSite(status) {
  const url = new URL("./", location.href).href;
  const shareData = { title: "遊戯王GB RULINGS ARCHIVE", text: "遊戯王GB RULINGS ARCHIVE", url };
  return shareLink(shareData, status);
}

async function shareLink(shareData, status) {
  status.textContent = "";
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      status.textContent = "共有メニューを開きました。";
      return;
    }
    await navigator.clipboard.writeText(shareData.url);
    status.textContent = "共有リンクをコピーしました。";
  } catch (error) {
    if (error?.name === "AbortError") return;
    const helper = document.createElement("textarea");
    helper.value = shareData.url;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.append(helper);
    helper.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch (_error) { copied = false; }
    helper.remove();
    status.textContent = copied ? "共有リンクをコピーしました。" : "共有リンクをコピーできませんでした。";
  }
}

const searchHelp = document.querySelector('#searchHelp');
const searchHelpBody = document.querySelector('#searchHelpBody');
const searchHelpWrap = searchHelp.parentElement;
let searchHelpPinned = false;
function setSearchHelp(open) {
  searchHelpBody.hidden = !open;
  searchHelp.setAttribute('aria-expanded', String(open));
  if (!open) searchHelpPinned = false;
}
searchHelp.addEventListener('click', () => {
  searchHelpPinned = !searchHelpPinned;
  setSearchHelp(searchHelpPinned);
});
searchHelpWrap.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') setSearchHelp(true);
});
searchHelpWrap.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !searchHelpPinned && !searchHelpWrap.contains(document.activeElement)) setSearchHelp(false);
});
searchHelpWrap.addEventListener('focusin', () => setSearchHelp(true));
searchHelpWrap.addEventListener('focusout', event => {
  if (!searchHelpWrap.contains(event.relatedTarget)) setSearchHelp(false);
});
document.addEventListener('pointerdown', event => {
  if (!searchHelpBody.hidden && !searchHelpWrap.contains(event.target)) setSearchHelp(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || searchHelpBody.hidden) return;
  if (searchHelpBody.contains(document.activeElement)) searchHelp.focus({preventScroll:true});
  setSearchHelp(false);
});
document.querySelector('#searchExample').addEventListener('click', () => {
  searchInput.value = 'スタダ　弾圧';
  searchInput.dispatchEvent(new Event('input'));
  setSearchHelp(false);
  searchInput.focus();
});
function resetSearchFeedback() {
  clearTimeout(searchCueTimer);
  delete searchButton.dataset.feedback;
  searchButton.textContent = "検索";
}
function scheduleSearchCue() {
  resetSearchFeedback();
  const draft = searchInput.value.trim();
  if (!draft || searchIsComposing || draft === submittedQuery) return;
  searchCueTimer = setTimeout(() => {
    if (!document.hidden && !searchIsComposing && searchInput.value.trim() === draft && draft !== submittedQuery) {
      searchButton.dataset.feedback = 'ready';
    }
  }, 2600);
}
searchInput.addEventListener('compositionstart', () => { searchIsComposing = true; resetSearchFeedback(); });
searchInput.addEventListener('compositionend', () => { searchIsComposing = false; scheduleSearchCue(); });
searchInput.addEventListener('input', () => {
  scheduleSearchCue();
  clearButton.hidden = !searchInput.value;
  document.querySelector('#queryNotice').hidden = true;
});
function submitCardSearch() {
  resetSearchFeedback();
  advancedToggle.setAttribute('aria-expanded', 'false');
  advancedPanel.hidden = true;
  submittedQuery = searchInput.value.trim();
  if (submittedQuery) document.dispatchEvent(new Event("gb-leave-home"));
  if (submittedQuery) {
    searchButton.dataset.feedback = 'sent';
    searchButton.textContent = '検索済';
  }
  clearCardNavigation();
  setSearchHelp(false);
  searchInput.blur();
  render();
  if (!submittedQuery && !document.querySelector('.card-museum')?.hidden) {
    document.querySelector('.card-museum')?.scrollIntoView({block:'start'});
    return;
  }
  if (!document.querySelector('#queryNotice').hidden) {
    document.querySelector('#cardSearchForm').scrollIntoView({block:'nearest'});
    return;
  }
  const heading = document.querySelector('.result-heading');
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:'start'});
}
cardSearchForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!searchIsComposing) submitCardSearch();
});
clearButton.addEventListener("click", () => {
  clearCardNavigation();
  submittedQuery = "";
  searchInput.value = "";
  searchInput.focus();
  render();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  clearCardNavigation();
  currentFilter = button.dataset.filter;
  filters.querySelectorAll(".filter").forEach((item) => item.classList.toggle("is-active", item === button));
  render();
});

resetButton.addEventListener("click", () => {
  clearCardNavigation();
  submittedQuery = "";
  searchInput.value = "";
  currentFilter = "all";
  resetAdvancedFilters();
  filters.querySelectorAll(".filter").forEach((item) => item.classList.toggle("is-active", item.dataset.filter === "all"));
  render();
});

advancedToggle.addEventListener("click", () => {
  const open = advancedToggle.getAttribute("aria-expanded") === "true";
  advancedToggle.setAttribute("aria-expanded", String(!open));
  advancedPanel.hidden = open;
  syncSearchGallery();
});

document.querySelector(".search-panel").addEventListener("change", (event) => {
  const input = event.target.closest("input[type='checkbox'], input[name='environmentMode']");
  if (!input) return;
  clearCardNavigation();

  if (input.closest(".environment-filter")) {
    setEnvironmentMode(input.value);
    document.querySelector("#formatPicker").open = false;
    document.querySelector("#formatPicker summary").focus();
  } else {
    const groupId = input.dataset.filterGroup;
    if (!advancedSelections.has(groupId)) advancedSelections.set(groupId, new Set());
    const selection = advancedSelections.get(groupId);
    if (input.checked) selection.add(input.value);
    else selection.delete(input.value);
  }
  render();
});

homeButton.addEventListener("click", goHome);
backToTopButton.addEventListener("click", () => {
  const target = siteMenu.hidden ? window : siteMenu.querySelector(".site-menu__drawer");
  target.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
});
backToCardButton.addEventListener("click", backOneView);
siteMenu.addEventListener("click", (event) => {
  const simLink = event.target.closest("[data-sim-link]");
  if (simLink && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
    event.preventDefault();
    const origin = {mode:environmentMode, scrollTop:siteMenu.querySelector(".site-menu__drawer").scrollTop,
      index:[...menuPageBody.querySelectorAll("[data-sim-link]")].indexOf(simLink)};
    const linkedHash = location.hash;
    const params = new URLSearchParams(simLink.hash.slice(1));
    simLink.closest("dialog")?.close();
    closeMenu();
    setEnvironmentMode("all");
    navigateToCard(params.get("card"), "", null, null, params.get("member"));
    Object.assign(cardNavigationStack.at(-1), {simOrigin:origin, linkedHash});
    syncBackToCardButton();
    const back = list.querySelector("[data-reference-back]");
    if (back) back.textContent = "収縮ちゃんに戻る";
    return;
  }
  const flowLink = event.target.closest('[data-flow-qa]');
  if (flowLink && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
    event.preventDefault();
    const url = new URL(flowLink.href);
    const target = new URLSearchParams(url.hash.slice(1));
    const origin = window.DecisionFlow.save(flowLink);
    const oldHash = location.hash;
    closeMenu();
    setEnvironmentMode('all');
    navigateToCard(target.get('card'), '', target);
    Object.assign(cardNavigationStack.at(-1), {flowOrigin: origin, linkedHash: oldHash});
    syncBackToCardButton();
    const back = list.querySelector('[data-reference-back]');
    if (back) back.textContent = 'フローチャートに戻る';
    history.replaceState(null, '', url);
    return;
  }
  const favorite = event.target.closest('[data-favorite-open], #favoriteRulings a.card-reference[href*=\"#card=\"]');
  if (favorite && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
    event.preventDefault();
    const url = new URL(favorite.href);
    const target = new URLSearchParams(url.hash.slice(1));
    const oldHash = location.hash;
    const origin = {mode: environmentMode, card: favorite.closest('.favorite-card')?.querySelector('[data-favorite-card]')?.dataset.favoriteCard || target.get('card'), href: favorite.getAttribute('href'), className: favorite.className, scrollTop: siteMenu.querySelector('.site-menu__drawer').scrollTop};
    closeMenu();
    setEnvironmentMode(target.get('env') || 'all');
    navigateToCard(target.get('card'), '', target.has('qa') ? target : null, null, target.get('member'));
    Object.assign(cardNavigationStack.at(-1), {favoriteOrigin: origin, linkedHash: oldHash});
    history.replaceState(null, '', url);
    return;
  }
  const cardLink = event.target.closest(".inquiry-share");
  if (cardLink && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
    event.preventDefault();
    shareLink({ title: siteMenu.querySelector(".card-contact-link h3").textContent, url: cardLink.href }, cardLink.nextElementSibling);
    return;
  }
  const pageButton = event.target.closest("[data-menu-page]");
  if (!pageButton || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  openMenu(pageButton.dataset.menuPage);
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installButton.hidden = true;
});


if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const firstInstall = !navigator.serviceWorker.controller;
      const registration = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
      if (firstInstall) {
        navigator.serviceWorker.ready.then(({active}) => {
          const urls = performance.getEntriesByType('resource').map(r => r.name)
            .filter(url => /\.(?:png|jpe?g|gif|webp|svg|pdf)(?:\?|$)/i.test(url));
          active?.postMessage({type:'GB_SAVE_VISIBLE_MEDIA', urls});
        }).catch(() => {});
      }
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) registration.update().catch(() => {});
      });
    } catch (_) { /* Offline use continues with the installed worker. */ }
  });
}

// This is deliberately separate from card-name identity normalization.
function searchTokens(value) {
  return [...String(value || '').normalize('NFKC').matchAll(/"([^"]+)"|([^\s]+)/g)]
    .map(match => {
      let token = normalize(match[1] || match[2]);
      for (const [alias, full] of Object.entries(searchConfig.aliases)) token = token.replaceAll(normalize(alias), normalize(full));
      return cardSearchAliases.get(token) || token;
    }).filter(Boolean);
}

function resolveCardPair(value) {
  // Official names can contain spaces (e.g. E・HERO). Resolve whole names
  // first and accept a split only if it identifies two distinct cards.
  const words = value.trim().normalize('NFKC').match(/"[^"]+"|[^\s]+/g) || [];
  if (words.length < 2 || words.length > 12 || findCard(value)) return null;
  function resolve(words) {
    const key = normalize(words.join('').replaceAll('"', ''));
    if (!key) return null;
    const exact = cardsByNormalizedName.get(cardSearchAliases.get(key) || key);
    if (exact) return exact;
    const candidates = allRulings.filter(card => searchName(card).name.includes(key));
    return candidates.length === 1 ? candidates[0] : null;
  }
  const pairs = new Map();
  for (let i = 1; i < words.length; i++) {
    const a = resolve(words.slice(0, i)), b = resolve(words.slice(i));
    if (a && b && a !== b) pairs.set([a.name,b.name].sort().join('|'),[a,b]);
  }
  return pairs.size === 1 ? [...pairs.values()][0] : null;
}

function pairMatchesEntry(item, entry) {
  const body = entry.question + ' ' + answerSearchText(entry, item);
  const plain = normalize(body.replace(referencePattern, ' '));
  return pairSearch.every(card => item === card || containsCardReference(body, card) || plain.includes(normalize(card.name)));
}

// The optional build output stores only extra readings, never a second copy
// of the rulings. A missing file, a new release or a changed text uses the
// normal matcher. A search never waits for this fetch.
let readingIndex;
const readingSource = document.getElementById('searchReadings')?.dataset.offlineCore;
if (readingSource) {
  fetch(readingSource).then(r => r.ok && r.json()).then(index => {
    if (index?.version === window.SITE_RELEASE?.version && index.cards && Array.isArray(index.words)) {
      readingIndex = index;
    }
  }).catch(() => {});
}

function searchTextKey(text) {
  let key = 0;
  for (let i = 0; i < text.length; i++) key = (Math.imul(key, 31) + text.charCodeAt(i)) >>> 0;
  return key;
}

const normalizedAliases = Object.entries(searchConfig.aliases).map(([alias, full]) => [normalize(alias), normalize(full)]);
function searchBaseText(value) {
  let text = normalize(value);
  for (const [alias, full] of normalizedAliases) text = text.replaceAll(alias, full);
  return text;
}

function expandSearchText(value, item) {
  const text = searchBaseText(value);
  const stored = item && environmentMode === 'all' && readingIndex?.cards[item.name];
  if (stored && stored[0] === searchTextKey(text)) {
    return [text, ...stored.slice(1).map(i => readingIndex.words[i])].join(' ');
  }
  // Add the registered reading of mentioned cards, including references in Q&A.
  if (!expandSearchText.names) {
    const names = new Map();
    for (const card of allRulings) {
      const name = normalize(card.name), readings = cardSearchReadings(card).map(normalize);
      const aliases = [name, ...readings].filter(Boolean);
      if (hasProfileMembers(card)) {
        const owner = [name, normalize(card.reading)].filter(Boolean);
        for (const key of owner) names.set(key, owner.join(' '));
        for (const record of window.GBCardRecords[card.name]) {
          const member = [record.name, record.reading].map(normalize).filter(Boolean);
          for (const key of member) names.set(key, member.join(' '));
        }
        continue;
      }
      const expanded = aliases.join(' ');
      for (const alias of aliases) names.set(alias, expanded);
    }
    expandSearchText.names = names;
    expandSearchText.pattern = new RegExp([...names.keys()].sort((a,b) => b.length-a.length).map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  }
  const additions = new Set();
  for (const match of text.matchAll(expandSearchText.pattern)) additions.add(expandSearchText.names.get(match[0]));
  return [text, ...additions].join(' ');
}

function nameMatchesTokens(item, tokens) {
  const key = searchName(item);
  return tokens.every(token => key.name.includes(token) || key.reading.includes(token));
}

function matchingQa(item, tokens) {
  const saved = currentQaMatches.get(item);
  if (saved) return saved;
  const matches = pairSearch
    ? orderedQa(item).filter(entry => pairMatchesEntry(item, entry))
    : [...searchRecord(item).qaEntries].filter(([, text]) => tokens.every(token => text.includes(token))).map(([entry]) => entry);
  currentQaMatches.set(item, matches);
  return matches;
}

function matchesSearch(item, tokens) {
  if (pairSearch) return matchingQa(item, tokens).length > 0;
  const indexed = searchRecord(item);
  if (nameMatchesTokens(item, tokens)) return true;
  // Multiple terms must occur in one Q&A (including its owning card) or overview.
  // Never combine unrelated Q&As into a false A+B match.
  if (tokens.length > 1) return matchingQa(item, tokens).length > 0 || tokens.every(token => indexed.overview.includes(token));
  return tokens.every(token => indexed.all.includes(token));
}

let snippetNeedlesKey = null;
let snippetNeedlesCache = null;
function snippetNeedlesFor(tokens) {
  const key = JSON.stringify(tokens);
  if (key === snippetNeedlesKey) return snippetNeedlesCache;
  const needles = new Set(tokens);
  for (const [alias, full] of Object.entries(searchConfig.aliases)) {
    if (tokens.some(token => normalize(full).includes(token))) needles.add(normalize(alias));
  }
  for (const card of allRulings) {
    if (tokens.some(token => searchName(card).reading.includes(token))) needles.add(normalize(card.name));
  }
  snippetNeedlesKey = key;
  snippetNeedlesCache = needles;
  return needles;
}

const snippetCharacters = new Map();
function searchSnippet(value, tokens) {
  const text = displayBfText(value).replace(/\s+/g, ' ');
  let flat = '';
  const positions = [];
  for (let i = 0; i < text.length; i++) {
    if (!snippetCharacters.has(text[i])) snippetCharacters.set(text[i], normalize(text[i]));
    const chars = snippetCharacters.get(text[i]);
    flat += chars;
    for (let j = 0; j < chars.length; j++) positions.push(i);
  }
  const needles = snippetNeedlesFor(tokens);
  const spans = [];
  for (const needle of needles) {
    if (!needle) continue;
    for (let at = flat.indexOf(needle); at >= 0; at = flat.indexOf(needle, at + needle.length)) {
      spans.push([positions[at], positions[at + needle.length - 1] + 1]);
    }
  }
  spans.sort((a,b) => a[0] - b[0]);
  const start = Math.max(0, (spans[0]?.[0] || 0) - 30), end = Math.min(text.length, start + 150);
  const merged = [];
  for (const [from,to] of spans) {
    if (to <= start || from >= end) continue;
    const last = merged.at(-1);
    if (last && from <= last[1]) last[1] = Math.max(last[1], Math.min(end,to));
    else merged.push([Math.max(start,from),Math.min(end,to)]);
  }
  let out = start ? '…' : '', cursor = start;
  for (const [from,to] of merged) {
    out += escapeHtml(text.slice(cursor,from)) + '<mark>' + escapeHtml(text.slice(from,to)) + '</mark>';
    cursor = to;
  }
  return out + escapeHtml(text.slice(cursor,end)) + (end < text.length ? '…' : '');
}

function filterTagsFor(item) {
  const tags = new Set([...tagsFor(item), ...(item.tags || []), ...(item.rulingTags || []), ...(searchConfig.cardTags[item.name] || [])]);
  if (item.errataNotice) tags.add('エラッタ');
  for (const entry of orderedQa(item)) {
    for (const tag of [...(entry.tags || []), ...(entry.specialTags || []), ...qaManagementSetting(searchConfig.qaTags, entry)]) tags.add(tag);
  }
  for (const term of searchConfig.terms) {
    if ((term.aliases || []).some(alias => tags.has(alias))) tags.add(term.label);
  }
  // 統合項目は、表示対象のQAへの明示的な難解登録だけで判定する。
  // 本文・検索タグ・ジャッジ確認フラグや個別カードの例外からは追加しない。
  for (const label of ['難解な裁定・暫定回答', '難解な裁定', 'ジャッジ確認案件', '難解な裁定・ジャッジ確認案件']) tags.delete(label);
  if (orderedQa(item).some(isDifficultQa)) tags.add('難解な裁定・ジャッジ確認案件');
  return [...tags];
}

function syncFilterSummary() {
  filters.querySelectorAll('.filter').forEach(button => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const chips = [];
  if (currentFilter !== 'all') chips.push(`<button type="button" data-clear-type>${escapeHtml(typeLabels[currentFilter])} ×</button>`);
  if (environmentMode !== 'all') chips.push(`<button type="button" data-clear-environment>${escapeHtml(environmentNames[environmentMode])} ×</button>`);
  for (const group of filterGroups) {
    const selected = advancedSelections.get(group.id) || new Set();
    const summary = document.querySelector(`[data-group-summary="${group.id}"]`);
    if (summary) summary.textContent = selected.size ? `${selected.size}件選択` : '指定なし';
    for (const value of selected) chips.push(`<button type="button" data-clear-group="${group.id}" data-clear-value="${escapeHtml(value)}">${escapeHtml(value)} ×</button>`);
  }
  const active = document.querySelector('#activeConditions');
  active.innerHTML = chips.join('');
  active.hidden = !chips.length;
  document.querySelector('#filterSelectionCount').textContent = chips.length ? `${chips.length}件選択` : '指定なし';
}

function clearConditions() {
  clearCardNavigation();
  currentFilter = 'all';
  resetAdvancedFilters();
  render();
}

document.querySelector('#resetFilters').addEventListener('click', clearConditions);
document.querySelector('#clearConditions').addEventListener('click', clearConditions);
document.querySelector('#showResults').addEventListener('click', () => {
  advancedPanel.hidden = true;
  advancedToggle.setAttribute('aria-expanded', 'false');
  submitCardSearch();
});
document.querySelector('#activeConditions').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  clearCardNavigation();
  if (button.hasAttribute('data-clear-type')) currentFilter = 'all';
  if (button.hasAttribute('data-clear-environment')) setEnvironmentMode('all');
  if (button.dataset.clearGroup) {
    advancedSelections.get(button.dataset.clearGroup)?.delete(button.dataset.clearValue);
    advancedPanel.querySelectorAll('input[type="checkbox"]').forEach(input => {
      input.checked = advancedSelections.get(input.dataset.filterGroup)?.has(input.value) || false;
    });
  }
  render();
});

let activeTermButton = null;
let pinnedTermButton = null;
function closeTermHelp() {
  if (!activeTermButton) return;
  document.getElementById(activeTermButton.getAttribute('aria-controls')).hidden = true;
  activeTermButton.setAttribute('aria-expanded', 'false');
  activeTermButton = pinnedTermButton = null;
}
function openTermHelp(button) {
  if (activeTermButton !== button) closeTermHelp();
  activeTermButton = button;
  const tip = document.getElementById(button.getAttribute('aria-controls'));
  tip.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  const box = button.getBoundingClientRect();
  const width = Math.min(300, window.innerWidth - 24);
  tip.style.width = `${width}px`;
  tip.style.left = `${Math.max(12, Math.min(box.left, window.innerWidth - width - 12))}px`;
  tip.style.top = `${Math.max(8, Math.min(box.bottom + 6, window.innerHeight - tip.offsetHeight - 12))}px`;
}
advancedFilters.addEventListener('click', event => {
  const button = event.target.closest('.term-help');
  if (!button) return;
  if (pinnedTermButton === button) closeTermHelp();
  else { openTermHelp(button); pinnedTermButton = button; }
});
advancedFilters.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse') return;
  const button = event.target.closest('.term-help');
  if (button && !pinnedTermButton) openTermHelp(button);
});
advancedFilters.addEventListener('pointerout', event => {
  if (pinnedTermButton || !activeTermButton) return;
  if (!event.target.closest('.filter-option')?.contains(event.relatedTarget)) closeTermHelp();
});
advancedFilters.addEventListener('focusin', event => {
  const button = event.target.closest('.term-help');
  if (button) openTermHelp(button);
});
advancedFilters.addEventListener('focusout', event => {
  if (!event.target.closest('.filter-option')?.contains(event.relatedTarget)) closeTermHelp();
});
document.addEventListener('click', event => {
  if (!event.target.closest('.term-help, .term-tooltip')) closeTermHelp();
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeTermHelp(); });
window.addEventListener('resize', closeTermHelp);
window.addEventListener('scroll', closeTermHelp, { passive: true });

setEnvironmentMode(environmentMode);
buildAdvancedFilters();
cardSearchForm.dispatchEvent(new Event('gb-search-ready'));
delete cardSearchForm.dataset.composing;
if (cardSearchForm.dataset.pending) {
  delete cardSearchForm.dataset.pending;
  submitCardSearch();
} else {
  render();
  if (searchInput.value.trim()) scheduleSearchCue();
  if (deferMuseum || document.activeElement !== searchInput) openLinkedLocation();
}

document.querySelector('#formatPicker').addEventListener('click', event => {
  if (event.target.matches('input[name="environmentMode"]')) {
    document.querySelector('#formatPicker').open = false;
    document.querySelector('#formatPicker summary').focus();
  }
});

