// Display order follows this array. Definitions are supplied by the site owner.
window.RULING_SEARCH_CONFIG = {
  aliases: { '重ねがけ': '重ね掛け', 'ダメステ': 'ダメージステップ', 'DDアサイラント': 'D.D.アサイラント' },
  // Whole search terms only. Partial card names already match without an alias.
  cardAliases: {
    'ヘルパト': 'ヘルウェイ・パトロール',
    'スタダ': 'スターダスト・ドラゴン', 'ダムド': 'ダーク・アームド・ドラゴン',
    '魔デッキ': '魔のデッキ破壊ウイルス', '闇デッキ': '闇のデッキ破壊ウイルス',
    '強謙': '強欲で謙虚な壺', '剛健': '強欲で謙虚な壺',
    'トラスタ': 'トラップ・スタン', 'スタロ': 'スターライト・ロード',
    '神宣': '神の宣告', '神警': '神の警告', 'リビデ': 'リビングデッドの呼び声',
    'メタポ': 'メタモルポット'
  },
  terms: [
    { label: '召喚ルール効果', aliases: ['召喚ルール'], description: '条件によるCBを作らない特殊召喚を可能にする分類されない効果を指す俗称。' },
    { label: '手札誘発', description: '手札に存在する状態で発動する誘発効果・誘発即時効果の俗称。通常の優先権のルールに従い発動するなど、特殊なルールが存在。' },
    { label: '一連の効果（処理）', aliases: ['一連の効果', '一連の処理'] },
    { label: '同時に処理する効果' },
    { label: '召喚権追加' },
    { label: '謎空間' },
    { label: '残存効果' },
    { label: '制約効果' },
    { label: '効果外テキスト' },
    { label: '分類されない効果' },
    { label: '妥協召喚' },
    { label: '対象を選ぶ（対象を取らない効果）', aliases: ['対象を選ぶ', '対象を取らない効果'] },
    { label: '複数のモンスターを特殊召喚する効果' },
    { label: 'ダメージステップ', aliases: ['ダメステ'] },
    { label: 'エンドフェイズの処理', aliases: ['エンドフェイズ'] }
  ],
  // Explicit additions can be keyed by card name or Q&A management ID.
  cardTags: {},
  qaTags: {},
  // Optional additional overrides; Q&A environment tags also select later-environment rulings.
  // Keys: Q&A management IDs; values: ['1209'] and/or ['1402'].
  newRulings: {}
};
