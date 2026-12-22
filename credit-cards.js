// 1103環境　監修カードとサンプルレシピ（表示順）。
(() => {
"use strict";
const galleries = {
  "1103-gimmicks": [
    "ライフチェンジャー",
    "マジカル・エクスプロージョン",
    "カイザーコロシアム",
    "群雄割拠",
    "御前試合",
    "禁止令",
    "王家の眠る谷-ネクロバレー",
    "カオス・インフィニティ",
    "毒蛇神ヴェノミナーガ",
    "BF－精鋭のゼピュロス",
    "幻想召喚師",
    "極神聖帝オーディン",
    "W星雲隕石",
    "洗脳解除",
    "ブラック・ガーデン",
    "邪神アバター",
    "邪神ドレッド・ルート",
    "銀幕の鏡壁",
    "ＢＦ－疾風のゲイル",
    "メタル化・魔法反射装甲",
    "イビリチュア・メロウガイスト",
    "時械神メタイオン",
    "ゼンマイジャグラー",
    "デモンズ・チェーン",
    "転生の予言",
    "死者転生",
    "貪欲な壺",
    "サイ・ガール",
    "ファントム・オブ・カオス",
    "ヴァイロン・ディシグマ",
    "TG1-EM1",
    "王家の呪い",
    "アンノウン・シンクロン"
  ]
};

const gearRecipe = {
  Main: [
    ["マシンナーズ・カノン", 1],
    ["マシンナーズ・フォートレス", 2],
    ["マシンナーズ・ギアフレーム", 3],
    ["グリーン・ガジェット", 2],
    ["レッド・ガジェット", 2],
    ["イエロー・ガジェット", 2],
    ["トラゴエディア", 1],
    ["エフェクト・ヴェーラー", 1],
    ["ＴＧ ストライカー", 1],
    ["魔導戦士ブレイカー", 1],
    ["古代の機械巨竜", 2],
    ["強欲で謙虚な壺", 3],
    ["貪欲な壺", 1],
    ["月の書", 1],
    ["歯車街", 3],
    ["ブラック・ガーデン", 1],
    ["ブラック・ホール", 1],
    ["死者蘇生", 1],
    ["サイクロン", 2],
    ["血の代償", 1],
    ["マジカルシルクハット", 1],
    ["王宮のお触れ", 1],
    ["奈落の落とし穴", 1],
    ["神の警告", 1],
    ["スキル・サクセサー", 2],
    ["激流葬", 1],
    ["聖なるバリア －ミラーフォース－", 1],
    ["リビングデッドの呼び声", 1]
  ],
  Side: [
    ["魔導戦士ブレイカー", 2],
    ["スノーマンイーター", 3],
    ["D.D.クロウ", 2],
    ["エフェクト・ヴェーラー", 1],
    ["パペット・プラント", 3],
    ["強制転移", 2],
    ["王宮の弾圧", 1],
    ["砂塵の大竜巻", 1]
  ],
  Extra: [
    ["氷結界の龍 トリシューラ", 1],
    ["スクラップ・ドラゴン", 1],
    ["氷結界の龍 ブリューナク", 1],
    ["ナチュル・パルキオン", 1],
    ["A・O・J カタストル", 1],
    ["アームズ・エイド", 1],
    ["ブラック・ローズ・ドラゴン", 1],
    ["No.16 色の支配者ショック・ルーラー", 1],
    ["イビリチュア・メロウガイスト", 1],
    ["No.39 希望皇ホープ", 1],
    ["インヴェルズ・ローチ", 1],
    ["発条機甲ゼンマイスター", 1],
    ["ジェムナイト・パール", 1],
    ["Ｎｏ．１７ リバイス・ドラゴン", 1],
    ["ヴァイロン・ディシグマ", 1]
  ]
};

// 画像の左上から順に並べ、同じカードが続く場合だけ枚数をまとめる。
const recipes = {
  "1103-gear": gearRecipe,
  "1103-falconbeat": {
    Main: [
      ["霞の谷のファルコン",3], ["BF－精鋭のゼピュロス",3], ["キラー・トマト",1],
      ["ＢＦ－疾風のゲイル",1], ["クリッター",1], ["N・グラン・モール",1],
      ["カードガンナー",2], ["ＢＦ－極北のブリザード",3], ["死者蘇生",1],
      ["光の護封剣",1], ["マジック・プランター",3], ["強欲で謙虚な壺",3],
      ["スワローズ・ネスト",3], ["ゴッドバードアタック",2], ["神の宣告",1],
      ["リビングデッドの呼び声",1], ["王宮の弾圧",1], ["リミット・リバース",3],
      ["デモンズ・チェーン",3], ["安全地帯",3],
    ],
    Side: [
      ["素早いビッグハムスター",3], ["ライトロード・ハンター ライコウ",3], ["サイクロン",2],
      ["ダスト・シュート",1], ["心鎮壷",3], ["御前試合",3],
    ],
    Extra: [
      ["Ａ・Ｏ・Ｊ ディサイシブ・アームズ",1], ["氷結界の龍 トリシューラ",1], ["スクラップ・ドラゴン",1],
      ["霞の谷の雷神鬼",1], ["ＢＦ－アーマード・ウィング",1], ["ブラック・ローズ・ドラゴン",1],
      ["大地の騎士ガイアナイト",1], ["氷結界の龍 ブリューナク",1], ["ＢＦ－アームズ・ウィング",1],
      ["ＴＧハイパー・ライブラリアン",1], ["A・O・J カタストル",1], ["No.39 希望皇ホープ",1],
      ["イビリチュア・メロウガイスト",1], ["インヴェルズ・ローチ",1], ["Ｎｏ．１７ リバイス・ドラゴン",1],
    ],
  },
  "1103-darkworld": {
    Main: [
      ["暗黒界の狩人 ブラウ",3], ["暗黒界の術師 スノウ",3], ["暗黒界の龍神 グラファ",3],
      ["魔轟神レイヴン",2], ["メタモルポット",1], ["BF－精鋭のゼピュロス",1],
      ["暗黒界の尖兵 ベージ",1], ["暗黒界の武神 ゴルド",1], ["暗黒界の軍神 シルバ",1],
      ["暗黒界の取引",3], ["墓穴の道連れ",3], ["成金ゴブリン",3],
      ["暗黒界の門",3], ["死者蘇生",1], ["ハリケーン",1],
      ["おろかな埋葬",1], ["手札抹殺",1], ["暗黒界の雷",1],
      ["闇のデッキ破壊ウイルス",3], ["スキルドレイン",2], ["激流葬",1],
      ["王宮の弾圧",1],
    ],
    Side: [
      ["暗黒界の策士 グリン",3], ["暗黒界の刺客 カーキ",3], ["サイクロン",2],
      ["罰則金",3], ["ダスト・シュート",1], ["マインド・クラッシュ",1],
      ["魔のデッキ破壊ウイルス",1], ["スキルドレイン",1],
    ],
    Extra: [
      ["魔轟神レイジオン",1], ["ヘル・ツイン・コップ",1], ["大地の騎士ガイアナイト",1],
      ["エンシェント・フェアリー・ドラゴン",1], ["ブラック・ローズ・ドラゴン",1], ["デーモン・カオス・キング",1],
      ["天刑王ブラック・ハイランダー",1], ["スターダスト・ドラゴン",1], ["メンタルスフィア・デーモン",1],
      ["スクラップ・ドラゴン",1], ["氷結界の龍 トリシューラ",1], ["魔轟神レヴュアタン",1],
      ["インヴェルズ・ローチ",1], ["イビリチュア・メロウガイスト",1], ["ジェムナイト・パール",1],
    ],
  },
  "1103-laggia": {
    Main: [
      ["レスキュー・ラビット",3], ["セイバーザウルス",3], ["ジェネティック・ワーウルフ",3],
      ["ライオウ",3], ["魔導戦士ブレイカー",3], ["N・グラン・モール",1],
      ["強欲で謙虚な壺",3], ["禁じられた聖槍",3], ["サイクロン",2],
      ["ブラック・ホール",1], ["死者蘇生",1], ["盗賊の七つ道具",3],
      ["強制脱出装置",3], ["次元幽閉",2], ["神の警告",2],
      ["奈落の落とし穴",2], ["聖なるバリア －ミラーフォース－",1], ["神の宣告",1],
      ["王宮の弾圧",1],
    ],
    Side: [
      ["サイバー・ドラゴン",2], ["フォッシル・ダイナ パキケファロ",2], ["禁じられた聖杯",3],
      ["精神操作",1], ["砂塵の大竜巻",2], ["ダスト・シュート",1],
      ["激流葬",1], ["次元幽閉",1], ["マクロコスモス",1],
      ["スキル・サクセサー",1],
    ],
    Extra: [
      ["キメラテック・フォートレス・ドラゴン",1], ["ジェムナイト・パール",1], ["No.39 希望皇ホープ",1],
      ["イビリチュア・メロウガイスト",1], ["インヴェルズ・ローチ",1], ["カチコチドラゴン",1],
      ["発条機甲ゼンマイスター",1], ["ヴァイロン・ディシグマ",1], ["No.16 色の支配者ショック・ルーラー",1],
      ["エヴォルカイザー・ラギア",2], ["氷結界の龍 トリシューラ",1], ["ナチュル・パルキオン",1],
      ["フレムベル・ウルキサス",1], ["ブラック・ローズ・ドラゴン",1],
    ],
  },
  "1103-tggadget": {
    Main: [
      ["イエロー・ガジェット",3], ["グリーン・ガジェット",3], ["レッド・ガジェット",3],
      ["ＴＧ ストライカー",3], ["TG ワーウルフ",3], ["トラゴエディア",1],
      ["冥府の使者ゴーズ",1], ["強欲で謙虚な壺",3], ["貪欲な壺",3],
      ["サイクロン",2], ["精神操作",1], ["月の書",1],
      ["死者蘇生",1], ["ブラック・ホール",1], ["ソウルテイカー",1],
      ["リビングデッドの呼び声",1], ["聖なるバリア －ミラーフォース－",1], ["激流葬",1],
      ["血の代償",2], ["神の警告",2], ["神の宣告",1],
      ["奈落の落とし穴",2], ["トゥルース・リインフォース",2], ["砂塵の大竜巻",2],
    ],
    Side: [
      ["D.D.クロウ",2], ["TG ラッシュ・ライノ",1], ["エレクトリック・ワーム",3],
      ["パペット・プラント",3], ["エフェクト・ヴェーラー",1], ["カオスポッド",3],
      ["レベル制限B地区",1], ["ダスト・シュート",1],
    ],
    Extra: [
      ["発条機甲ゼンマイスター",1], ["インヴェルズ・ローチ",1], ["イビリチュア・メロウガイスト",1],
      ["No.39 希望皇ホープ",1], ["ジェムナイト・パール",1], ["ヴァイロン・ディシグマ",1],
      ["No.16 色の支配者ショック・ルーラー",1], ["ＴＧ ワンダー・マジシャン",1], ["ナチュル・パルキオン",1],
      ["氷結界の龍 ブリューナク",1], ["大地の騎士ガイアナイト",1], ["ブラック・ローズ・ドラゴン",1],
      ["ギガンテック・ファイター",1], ["氷結界の龍 トリシューラ",1], ["XX－セイバー ガトムズ",1],
    ],
  },
  "1103-hero": {
    Main: [
      ["E・HERO アナザー・ネオス",3], ["E・HERO エアーマン",1], ["E・HERO バブルマン",3],
      ["BF－精鋭のゼピュロス",1], ["増援",1], ["E－エマージェンシーコール",3],
      ["強欲で謙虚な壺",3], ["未来融合－フューチャー・フュージョン",1], ["デュアルスパーク",3],
      ["超融合",3], ["ミラクル・フュージョン",3], ["Ｒ－ライトジャスティス",2],
      ["死者蘇生",1], ["次元幽閉",2], ["くず鉄のかかし",2],
      ["奈落の落とし穴",2], ["王宮の弾圧",1], ["ヒーロー・ブラスト",3],
      ["盗賊の七つ道具",1], ["神の宣告",1],
    ],
    Side: [
      ["冥府の使者ゴーズ",1], ["オネスト",1], ["ニュードリュア",2],
      ["スノーマンイーター",3], ["サイクロン",2], ["スキルドレイン",3],
      ["異次元からの帰還",1], ["盗賊の七つ道具",1], ["群雄割拠",1],
    ],
    Extra: [
      ["E・HERO アブソルートZero",1], ["E・HERO ガイア",2], ["E・HERO The シャイニング",3],
      ["E・HERO Great TORNADO",1], ["E・HERO ノヴァマスター",1], ["Ｅ・ＨＥＲＯ エスクリダオ",1],
      ["No.39 希望皇ホープ",1], ["イビリチュア・メロウガイスト",1], ["インヴェルズ・ローチ",1],
      ["ヴァイロン・ディシグマ",1], ["ジェムナイト・パール",1], ["No.16 色の支配者ショック・ルーラー",1],
    ],
  },
  "1103-samurai": {
    Main: [
      ["真六武衆－キザン",3], ["真六武衆－カゲキ",3], ["六武衆の影武者",3],
      ["六武衆のご隠居",1], ["六武衆の師範",2], ["六武衆の露払い",1],
      ["六武衆－ヤイチ",1], ["紫炎の狼煙",3], ["六武衆の結束",3],
      ["サイクロン",2], ["月の書",1], ["六武衆の荒行",1],
      ["六武の門",1], ["ハリケーン",1], ["死者蘇生",1],
      ["増援",1], ["奈落の落とし穴",2], ["諸刃の活人剣術",3],
      ["神の警告",2], ["神の宣告",1], ["王宮の弾圧",1],
      ["ダスト・シュート",1], ["聖なるバリア －ミラーフォース－",1], ["究極・背水の陣",1],
    ],
    Side: [
      ["スノーマンイーター",3], ["カオスポッド",1], ["冥府の使者ゴーズ",1],
      ["D.D.クロウ",1], ["ブラック・ホール",1], ["レベル制限B地区",1],
      ["群雄割拠",2], ["心鎮壷",2], ["くず鉄のかかし",1],
      ["次元幽閉",1], ["激流葬",1],
    ],
    Extra: [
      ["真六武衆－シエン",2], ["Ａ・Ｏ・Ｊ ディサイシブ・アームズ",1], ["氷結界の龍 トリシューラ",1],
      ["スクラップ・ドラゴン",1], ["ブラック・ローズ・ドラゴン",1], ["大地の騎士ガイアナイト",1],
      ["ナチュル・パルキオン",1], ["氷結界の龍 ブリューナク",1], ["ナチュル・ビースト",1],
      ["A・O・J カタストル",1], ["No.39 希望皇ホープ",1], ["インヴェルズ・ローチ",1],
      ["Ｎｏ．１７ リバイス・ドラゴン",1], ["No.20 蟻岩土ブリリアント",1],
    ],
  },
  "1103-karakuri": {
    Main: [
      ["カラクリ商人 壱七七",3], ["カラクリ小町 弐弐四",3], ["カラクリ兵 弐参六",3],
      ["カラクリ忍者 九壱九",2], ["カラクリ参謀 弐四八",2], ["カラクリ守衛 参壱参",1],
      ["カラクリ解体新書",3], ["借カラクリ蔵",3], ["簡易融合",3],
      ["死者蘇生",1], ["ハリケーン",1], ["サイクロン",2],
      ["聖なるバリア －ミラーフォース－",1], ["強制脱出装置",2], ["リビングデッドの呼び声",1],
      ["盗賊の七つ道具",1], ["心鎮壷",3], ["奈落の落とし穴",2],
      ["神の警告",2], ["神の宣告",1],
    ],
    Side: [
      ["スノーマンイーター",2], ["カラクリ忍者 参参九",1], ["我が身を盾に",2],
      ["ブラック・ホール",1], ["群雄割拠",1], ["御前試合",3],
      ["ダスト・シュート",1], ["次元幽閉",2], ["砂塵の大竜巻",2],
    ],
    Extra: [
      ["A・O・J カタストル",1], ["ナチュル・ビースト",1], ["ナチュル・ランドオルス",1],
      ["ブラック・ローズ・ドラゴン",1], ["カラクリ将軍 無零",2], ["カラクリ大将軍 無零怒",2],
      ["スクラップ・ドラゴン",1], ["スターダスト・ドラゴン",1], ["氷結界の龍 トリシューラ",1],
      ["メカ・ザウルス",1], ["カルボナーラ戦士",1], ["Ｎｏ．１７ リバイス・ドラゴン",1],
      ["インヴェルズ・ローチ",1],
    ],
  },
  "1103-blackwing": {
    Main: [
      ["BF－暁のシロッコ",3], ["ＢＦ－蒼炎のシュラ",3], ["ＢＦ－黒槍のブラスト",3],
      ["BF－精鋭のゼピュロス",1], ["ＢＦ－月影のカルート",1], ["ＢＦ－疾風のゲイル",1],
      ["ＢＦ－極北のブリザード",3], ["BF－大旆のヴァーユ",1], ["クリッター",1],
      ["終末の騎士",1], ["ダーク・アームド・ドラゴン",1], ["エフェクト・ヴェーラー",2],
      ["死者蘇生",1], ["ブラック・ホール",1], ["月の書",1],
      ["闇の誘惑",1], ["黒い旋風",1], ["サイクロン",2],
      ["強欲で謙虚な壺",2], ["神の宣告",1], ["聖なるバリア －ミラーフォース－",1],
      ["激流葬",1], ["くず鉄のかかし",2], ["ゴッドバードアタック",2],
      ["スキル・サクセサー",2], ["盗賊の七つ道具",3], ["リビングデッドの呼び声",1],
      ["王宮の弾圧",1],
    ],
    Side: [
      ["D.D.クロウ",1], ["パペット・プラント",3], ["N・グラン・モール",1],
      ["冥府の使者ゴーズ",1], ["奈落の落とし穴",2], ["砂塵の大竜巻",2],
      ["ダスト・シュート",1], ["魔のデッキ破壊ウイルス",1], ["昇天の黒角笛",1],
      ["御前試合",2],
    ],
    Extra: [
      ["A・O・J カタストル",1], ["ＴＧハイパー・ライブラリアン",1], ["氷結界の龍 ブリューナク",1],
      ["大地の騎士ガイアナイト",1], ["ＢＦ－アームズ・ウィング",1], ["ＢＦ－アーマード・ウィング",1],
      ["ＢＦ－孤高のシルバー・ウィンド",1], ["ブラック・ローズ・ドラゴン",1], ["スターダスト・ドラゴン",1],
      ["スクラップ・ドラゴン",1], ["氷結界の龍 トリシューラ",1], ["インヴェルズ・ローチ",1],
      ["イビリチュア・メロウガイスト",1], ["ジェムナイト・パール",1], ["No.16 色の支配者ショック・ルーラー",1],
    ],
  },
  "1103-dragunity": {
    Main: [
      ["ドラグニティ－レギオン",3], ["ドラグニティ-アキュリス",3], ["ドラグニティ－ファランクス",2],
      ["BF－精鋭のゼピュロス",1], ["ドラグニティ－ドゥクス",2], ["デブリ・ドラゴン",2],
      ["シールド・ウィング",3], ["竜の渓谷",3], ["テラ・フォーミング",2],
      ["調和の宝札",2], ["サイクロン",2], ["ブラック・ホール",1],
      ["禁じられた聖槍",1], ["貪欲な壺",1], ["奈落の落とし穴",2],
      ["神の警告",2], ["神の宣告",1], ["リビングデッドの呼び声",1],
      ["聖なるバリア －ミラーフォース－",1], ["王家の呪い",1], ["くず鉄のかかし",1],
      ["激流葬",1], ["強制脱出装置",1], ["ゴッドバードアタック",1],
    ],
    Side: [
      ["コアキメイル・ドラゴ",3], ["D.D.クロウ",1], ["スノーマンイーター",2],
      ["ハリケーン",1], ["禁じられた聖槍",1], ["砂塵の大竜巻",2],
      ["御前試合",2], ["王宮の弾圧",1], ["強制脱出装置",1],
      ["ダスト・シュート",1],
    ],
    Extra: [
      ["ドラグニティナイト-ガジャルグ",1], ["ドラグニティナイト-ヴァジュランダ",3], ["スターダスト・ドラゴン",1],
      ["スクラップ・ドラゴン",1], ["メンタルスフィア・デーモン",1], ["トライデント・ドラギオン",1],
      ["氷結界の龍 トリシューラ",1], ["ブラック・ローズ・ドラゴン",1], ["A・O・J カタストル",1],
      ["ＴＧハイパー・ライブラリアン",1], ["アームズ・エイド",1], ["インヴェルズ・ローチ",1],
      ["ダイガスタ・フェニクス",1],
    ],
  },
  "1103-worm": {
    Main: [
      ["ワーム・ゼクス",3], ["ワーム・ヤガン",3], ["ワーム・カルタロス",3],
      ["オネスト",1], ["ワーム・キング",2], ["魂を削る死霊",1],
      ["強欲で謙虚な壺",3], ["ブラック・ホール",1], ["死者蘇生",1],
      ["サイクロン",2], ["禁じられた聖槍",1], ["W星雲隕石",3],
      ["毒蛇の供物",3], ["次元幽閉",3], ["奈落の落とし穴",2],
      ["聖なるバリア －ミラーフォース－",1], ["激流葬",1], ["マインド・クラッシュ",1],
      ["盗賊の七つ道具",2], ["神の警告",2], ["神の宣告",1],
    ],
    Side: [
      ["D.D.クロウ",2], ["N・グラン・モール",1], ["エレキタリス",1],
      ["フォッシル・ダイナ パキケファロ",1], ["ライオウ",1], ["サイバー・ドラゴン",2],
      ["冥府の使者ゴーズ",1], ["つり天井",1], ["砂塵の大竜巻",2],
      ["ダスト・シュート",1], ["御前試合",2],
    ],
    Extra: [
      ["キメラテック・フォートレス・ドラゴン",2], ["氷結界の龍 ブリューナク",1], ["ブラック・ローズ・ドラゴン",1],
      ["氷結界の龍 トリシューラ",1], ["Ｎｏ．１７ リバイス・ドラゴン",1], ["インヴェルズ・ローチ",1],
      ["発条機甲ゼンマイスター",1], ["イビリチュア・メロウガイスト",1], ["カチコチドラゴン",1],
      ["No.39 希望皇ホープ",2], ["ジェムナイト・パール",1], ["No.16 色の支配者ショック・ルーラー",1],
      ["ヴァイロン・ディシグマ",1],
    ],
  },
  "1103-morphtronic": {
    Main: [
      ["D・モバホン",3], ["D・ラジカッセン",3], ["Ｄ・ラジオン",3],
      ["Ｄ・ステープラン",1], ["D・リモコン",3], ["D・ボードン",3],
      ["Ｄ・スコープン",3], ["マジック・ストライカー",1], ["団結の力",3],
      ["D・リペアユニット",3], ["ジャンクBOX",3], ["ハリケーン",1],
      ["機械複製術",3], ["ワン・フォー・ワン",1], ["死者蘇生",1],
      ["二重召喚",1], ["名推理",1], ["おろかな埋葬",1],
      ["封印の黄金櫃",1], ["リミッター解除",1],
    ],
    Side: [
      ["ヂェミナイ・デビル",3], ["D.D.クロウ",2], ["パペット・プラント",1],
      ["シャイニング・アブソーブ",2], ["サイクロン",2], ["禁じられた聖杯",1],
      ["禁止令",1], ["王宮のお触れ",2], ["邪神の大災害",1],
    ],
    Extra: [
      ["アームズ・エイド",2], ["ナチュル・ビースト",1], ["氷結界の龍 ブリューナク",1],
      ["ナチュル・パルキオン",1], ["パワー・ツール・ドラゴン",2], ["ナチュル・ランドオルス",1],
      ["ブラック・ローズ・ドラゴン",1], ["スクラップ・ドラゴン",1], ["氷結界の龍 トリシューラ",1],
      ["虚空海竜リヴァイエール",2], ["Ｎｏ．１７ リバイス・ドラゴン",1], ["No.39 希望皇ホープ",1],
    ],
  },
  "1103-gravekeeper": {
    Main: [
      ["墓守の番兵",1], ["墓守の偵察者",3], ["墓守の末裔",2],
      ["墓守の暗殺者",1], ["墓守の司令官",3], ["魔導戦士ブレイカー",2],
      ["D.D.アサイラント",1], ["ライオウ",2], ["ブラック・ホール",1],
      ["強欲で謙虚な壺",3], ["墓守の石版",3], ["王家の眠る谷-ネクロバレー",3],
      ["サイクロン",2], ["月の書",1], ["激流葬",1],
      ["奈落の落とし穴",2], ["聖なるバリア －ミラーフォース－",1], ["次元幽閉",3],
      ["王宮の弾圧",1], ["盗賊の七つ道具",2], ["神の警告",2],
      ["神の宣告",1],
    ],
    Side: [
      ["フォッシル・ダイナ パキケファロ",2], ["ニュードリュア",2], ["ライオウ",1],
      ["王家の生け贄",2], ["禁じられた聖杯",1], ["超融合",2],
      ["くず鉄のかかし",2], ["強制脱出装置",2], ["ダスト・シュート",1],
    ],
    Extra: [
      ["キメラテック・フォートレス・ドラゴン",1], ["E・HERO The シャイニング",1], ["E・HERO ガイア",1],
      ["Ｅ・ＨＥＲＯ エスクリダオ",1], ["E・HERO アブソルートZero",1], ["V・HERO アドレイション",1],
      ["インヴェルズ・ローチ",1], ["発条機甲ゼンマイスター",1], ["カチコチドラゴン",1],
      ["イビリチュア・メロウガイスト",1], ["No.39 希望皇ホープ",1], ["ジェムナイト・パール",2],
      ["No.16 色の支配者ショック・ルーラー",1], ["ヴァイロン・ディシグマ",1],
    ],
  },
  "1103-gladiator": {
    Main: [
      ["サイバー・ドラゴン",2], ["E・HERO プリズマー",3], ["剣闘獣エクイテ",2],
      ["剣闘獣ダリウス",2], ["剣闘獣ベストロウリィ",1], ["剣闘獣ホプロムス",1],
      ["剣闘獣ラクエル",2], ["スレイブタイガー",3], ["剣闘獣ムルミロ",1],
      ["剣闘獣レティアリィ",1], ["ハリケーン",1], ["ヒーローアライブ",2],
      ["ブラック・ホール",1], ["死者蘇生",1], ["サイクロン",2],
      ["禁じられた聖槍",3], ["月の書",1], ["くず鉄のかかし",1],
      ["トラップ・スタン",2], ["激流葬",1], ["聖なるバリア －ミラーフォース－",1],
      ["奈落の落とし穴",2], ["剣闘獣の戦車",2], ["神の宣告",1],
      ["リビングデッドの呼び声",1], ["盗賊の七つ道具",2],
    ],
    Side: [
      ["サイバー・ドラゴン",1], ["スノーマンイーター",3], ["ライトロード・ハンター ライコウ",3],
      ["グレイブ・スクワーマー",1], ["D.D.クロウ",3], ["ヒーローアライブ",1],
      ["超融合",2], ["剣闘獣の戦車",1],
    ],
    Extra: [
      ["Ｅ・ＨＥＲＯ エスクリダオ",1], ["V・HERO アドレイション",1], ["キメラテック・フォートレス・ドラゴン",2],
      ["剣闘獣ヘラクレイノス",1], ["剣闘獣ガイザレス",2], ["No.16 色の支配者ショック・ルーラー",1],
      ["ジェムナイト・パール",1], ["No.39 希望皇ホープ",1], ["インヴェルズ・ローチ",2],
      ["Ｎｏ．１７ リバイス・ドラゴン",1], ["No.30 破滅のアシッド・ゴーレム",1], ["虚空海竜リヴァイエール",1],
    ],
  },
  "1103-infernity": {
    Main: [
      ["インフェルニティ・デーモン",3], ["インフェルニティ・ネクロマンサー",3], ["インフェルニティ・ビートル",3],
      ["インフェルニティ・リベンジャー",1], ["ダーク・グレファー",2], ["終末の騎士",1],
      ["ヘルウェイ・パトロール",1], ["ZERO-MAX",3], ["シンクロキャンセル",2],
      ["インフェルニティ・ガン",1], ["増援",1], ["死者蘇生",1],
      ["ハリケーン",1], ["サイクロン",2], ["おろかな埋葬",1],
      ["月の書",1], ["インフェルニティ・インフェルノ",3], ["インフェルニティ・ブレイク",3],
      ["聖なるバリア －ミラーフォース－",1], ["激流葬",1], ["奈落の落とし穴",2],
      ["強制脱出装置",2], ["砂塵の大竜巻",2],
    ],
    Side: [
      ["キラー・トマト",1], ["ニュードリュア",1], ["スノーマンイーター",2],
      ["ブラック・ホール",1], ["精神操作",1], ["ソウルテイカー",1],
      ["砂塵の大竜巻",1], ["次元幽閉",1], ["御前試合",1],
      ["デモンズ・チェーン",1], ["神の警告",2], ["神の宣告",1],
      ["ダスト・シュート",1],
    ],
    Extra: [
      ["A・O・J カタストル",1], ["氷結界の龍 ブリューナク",1], ["スターダスト・ドラゴン",1],
      ["インフェルニティ・デス・ドラゴン",1], ["氷結界の龍 トリシューラ",1], ["虚空海竜リヴァイエール",1],
      ["発条機甲ゼンマイスター",1], ["イビリチュア・メロウガイスト",1], ["No.16 色の支配者ショック・ルーラー",1],
      ["No.39 希望皇ホープ",1], ["ＴＧハイパー・ライブラリアン",2], ["フレムベル・ウルキサス",1],
      ["アーカナイト・マジシャン",1], ["ガチガチガンテツ",1],
    ],
  },
  "1103-scrap": {
    Main: [
      ["スクラップ・キマイラ",3], ["スクラップ・ビースト",3], ["ライオウ",2],
      ["魔導戦士ブレイカー",3], ["サイバー・ドラゴン",1], ["スクラップ・エリア",3],
      ["スクラップ・スコール",3], ["強欲で謙虚な壺",3], ["禁じられた聖槍",3],
      ["サイクロン",2], ["ブラック・ホール",1], ["死者蘇生",1],
      ["月の書",1], ["盗賊の七つ道具",2], ["奈落の落とし穴",2],
      ["神の警告",2], ["神の宣告",1], ["激流葬",1],
      ["聖なるバリア －ミラーフォース－",1], ["次元幽閉",2], ["強制脱出装置",2],
    ],
    Side: [
      ["サイバー・ドラゴン",2], ["D.D.クロウ",1], ["エフェクト・ヴェーラー",1],
      ["フォッシル・ダイナ パキケファロ",1], ["禁じられた聖杯",2], ["砂塵の大竜巻",2],
      ["連鎖除外",1], ["昇天の黒角笛",1], ["転生の予言",1],
      ["次元幽閉",1], ["盗賊の七つ道具",1], ["透破抜き",1],
    ],
    Extra: [
      ["スクラップ・ツイン・ドラゴン",1], ["スクラップ・ドラゴン",3], ["メンタルスフィア・デーモン",1],
      ["ダークエンド・ドラゴン",1], ["スターダスト・ドラゴン",1], ["No.16 色の支配者ショック・ルーラー",1],
      ["ジェムナイト・パール",1], ["No.39 希望皇ホープ",1], ["イビリチュア・メロウガイスト",1],
      ["カチコチドラゴン",1], ["インヴェルズ・ローチ",1], ["キメラテック・フォートレス・ドラゴン",2],
    ],
  },
  "1103-laval": {
    Main: [
      ["ラヴァル炎火山の侍女",3], ["ラヴァル炎湖畔の淑女",2], ["ラヴァル炎樹海の妖女",1],
      ["ラヴァルの炎車回し",2], ["ラヴァルのマグマ砲兵",2], ["ラヴァル・キャノン",3],
      ["フレムベル・ヘルドッグ",3], ["UFOタートル",1], ["カードガンナー",1],
      ["ライトロード・ハンター ライコウ",2], ["真炎の爆発",3], ["おろかな埋葬",1],
      ["封印の黄金櫃",3], ["サイクロン",2], ["ハリケーン",1],
      ["月の書",1], ["増援",1], ["未来融合－フューチャー・フュージョン",1],
      ["炎塵爆発",3], ["激流葬",1], ["聖なるバリア －ミラーフォース－",1],
      ["神の宣告",1], ["異次元からの帰還",1], ["トラップ・スタン",1],
      ["奈落の落とし穴",1],
    ],
    Side: [
      ["カオスポッド",2], ["D.D.クロウ",2], ["エフェクト・ヴェーラー",1],
      ["パペット・プラント",1], ["冥府の使者ゴーズ",1], ["サイバー・ドラゴン",1],
      ["砂塵の大竜巻",1], ["連鎖除外",1], ["御前試合",2],
      ["奈落の落とし穴",1], ["トラップ・スタン",1], ["ダスト・シュート",1],
    ],
    Extra: [
      ["ラヴァルバル・ドラゴン",1], ["ラヴァル・ツインスレイヤー",1], ["ラヴァルバル・ドラグーン",2],
      ["ラヴァル・ステライド",1], ["エンシェント・ゴッド・フレムベル",1], ["ＴＧハイパー・ライブラリアン",1],
      ["氷結界の龍 ブリューナク",1], ["ブラック・ローズ・ドラゴン",1], ["スクラップ・ドラゴン",1],
      ["氷結界の龍 トリシューラ",1], ["インヴェルズ・ローチ",1], ["No.39 希望皇ホープ",1],
      ["重爆撃禽 ボム・フェネクス",1], ["キメラテック・フォートレス・ドラゴン",1],
    ],
  },
  "1103-alien": {
    Main: [
      ["エーリアン・ウォリアー",3], ["エーリアン・テレパス",2], ["エーリアン・キッズ",2],
      ["エーリアン・グレイ",1], ["エーリアン・ドッグ",2], ["エーリアンモナイト",3],
      ["エーリアン・ソルジャー",3], ["サイクロン",1], ["死者蘇生",1],
      ["強欲で謙虚な壺",2], ["トライアングル・エリア",2], ["ブラック・ホール",1],
      ["一族の結束",1], ["古代遺跡コードA",3], ["惑星汚染ウイルス",2],
      ["神の宣告",1], ["激流葬",1], ["くず鉄のかかし",2],
      ["聖なるバリア －ミラーフォース－",1], ["毒蛇の供物",3], ["盗賊の七つ道具",1],
      ["洗脳光線",1], ["リビングデッドの呼び声",1], ["デモンズ・チェーン",2],
      ["エーリアン・ブレイン",1],
    ],
    Side: [
      ["D.D.クロウ",2], ["サイバー・ドラゴン",1], ["超融合",2],
      ["サイクロン",1], ["禁じられた聖杯",2], ["砂塵の大竜巻",1],
      ["群雄割拠",2], ["連鎖除外",1], ["超古代生物の墓場",1],
      ["盗賊の七つ道具",1], ["ダスト・シュート",1],
    ],
    Extra: [
      ["アームズ・エイド",1], ["宇宙砦ゴルガー",2], ["A・O・J カタストル",1],
      ["氷結界の龍 ブリューナク",1], ["ブラック・ローズ・ドラゴン",1], ["スクラップ・ドラゴン",1],
      ["氷結界の龍 トリシューラ",1], ["ジェムナイト・パール",1], ["No.39 希望皇ホープ",1],
      ["インヴェルズ・ローチ",1], ["キメラテック・フォートレス・ドラゴン",1], ["V・HERO アドレイション",1],
      ["E・HERO アブソルートZero",1], ["E・HERO The シャイニング",1],
    ],
  },
  "1103-convulsion": {
    Main: [
      ["リチュア・ディバイナー",3], ["深海のディーヴァ",3], ["霞の谷のファルコン",3],
      ["Ａ・ジェネクス・バードマン",3], ["クリッター",1], ["魔導戦士ブレイカー",1],
      ["デーモンの宣告",3], ["天変地異",2], ["浮上",1],
      ["サイクロン",2], ["死者蘇生",1], ["ブラック・ホール",1],
      ["強欲で謙虚な壺",3], ["デモンズ・チェーン",3], ["次元幽閉",3],
      ["奈落の落とし穴",2], ["神の警告",2], ["リビングデッドの呼び声",1],
      ["聖なるバリア －ミラーフォース－",1], ["強制脱出装置",2], ["神の宣告",1],
    ],
    Side: [
      ["スノーマンイーター",2], ["魔導戦士ブレイカー",2], ["エフェクト・ヴェーラー",2],
      ["D.D.クロウ",2], ["パペット・プラント",2], ["サイバー・ドラゴン",1],
      ["砂塵の大竜巻",3], ["連鎖除外",1],
    ],
    Extra: [
      ["ＴＧハイパー・ライブラリアン",1], ["A・O・J カタストル",2], ["氷結界の龍 ブリューナク",1],
      ["氷結界の虎王ドゥローレン",2], ["霞の谷の雷神鬼",1], ["アーカナイト・マジシャン",1],
      ["ブラック・ローズ・ドラゴン",1], ["スクラップ・ドラゴン",1], ["氷結界の龍 トリシューラ",1],
      ["虚空海竜リヴァイエール",1], ["Ｎｏ．１７ リバイス・ドラゴン",1], ["No.30 破滅のアシッド・ゴーレム",1],
      ["キメラテック・フォートレス・ドラゴン",1],
    ],
  },
  "1103-steelswarm": {
    Main: [
      ["インヴェルズ・ギラファ",3], ["インヴェルズの斥候",2], ["インヴェルズの先鋭",3],
      ["インヴェルズを呼ぶ者",1], ["インヴェルズ・モース",3], ["キラー・トマト",2],
      ["ヘルウェイ・パトロール",1], ["ヘル・セキュリティ",2], ["冥府の使者ゴーズ",1],
      ["トラゴエディア",1], ["グレイブ・スクワーマー",1], ["ダーク・グレファー",1],
      ["終末の騎士",1], ["ダーク・アームド・ドラゴン",1], ["エフェクト・ヴェーラー",2],
      ["インヴェルズの魔細胞",1], ["強制転移",2], ["悪夢再び",3],
      ["サイクロン",2], ["おろかな埋葬",1], ["死者蘇生",1],
      ["闇の誘惑",1], ["ブラック・ホール",1], ["ワン・フォー・ワン",1],
      ["激流葬",1], ["邪神の大災害",1],
    ],
    Side: [
      ["グレイブ・スクワーマー",2], ["D.D.クロウ",2], ["サイバー・ドラゴン",2],
      ["エフェクト・ヴェーラー",1], ["ヂェミナイ・デビル",2], ["パペット・プラント",1],
      ["ツイスター",1], ["砂塵の大竜巻",1], ["魔のデッキ破壊ウイルス",1],
      ["邪神の大災害",1], ["ダスト・シュート",1],
    ],
    Extra: [
      ["ヘル・ツイン・コップ",1], ["A・O・J カタストル",1], ["ＴＧハイパー・ライブラリアン",1],
      ["氷結界の龍 ブリューナク",1], ["ブラック・ローズ・ドラゴン",1], ["天刑王ブラック・ハイランダー",1],
      ["スターダスト・ドラゴン",1], ["メンタルスフィア・デーモン",1], ["スクラップ・ドラゴン",1],
      ["氷結界の龍 トリシューラ",1], ["インヴェルズ・ローチ",1], ["イビリチュア・メロウガイスト",1],
      ["No.39 希望皇ホープ",1], ["ジェムナイト・パール",1], ["キメラテック・フォートレス・ドラゴン",1],
    ],
  },
  "1103-agents": {
    Main: [
      ["大天使クリスティア",2], ["マスター・ヒュペリオン",3], ["創造の代行者 ヴィーナス",3],
      ["神秘の代行者 アース",3], ["神聖なる球体",3], ["朱光の宣告者",2],
      ["サイバー・ドラゴン",1], ["ジェルエンデュオ",1], ["オネスト",1],
      ["ヘカテリス",1], ["魔導戦士ブレイカー",1], ["クリッター",1],
      ["強欲で謙虚な壺",3], ["サイクロン",2], ["ブラック・ホール",1],
      ["死者蘇生",1], ["月の書",1], ["神の居城－ヴァルハラ",1],
      ["禁じられた聖槍",2], ["ハリケーン",1], ["神の警告",2],
      ["神の宣告",1], ["激流葬",1], ["盗賊の七つ道具",1],
      ["聖なるバリア －ミラーフォース－",1],
    ],
    Side: [
      ["冥府の使者ゴーズ",1], ["サイバー・ドラゴン",1], ["ライオウ",2],
      ["スノーマンイーター",2], ["D.D.クロウ",2], ["連鎖除外",1],
      ["砂塵の大竜巻",2], ["強制脱出装置",2], ["ダスト・シュート",1],
      ["昇天の黒角笛",1],
    ],
    Extra: [
      ["氷結界の龍 トリシューラ",1], ["スクラップ・ドラゴン",1], ["ブラック・ローズ・ドラゴン",1],
      ["氷結界の龍 ブリューナク",1], ["大地の騎士ガイアナイト",1], ["A・O・J カタストル",1],
      ["ＴＧハイパー・ライブラリアン",1], ["アームズ・エイド",1], ["Ｎｏ．１７ リバイス・ドラゴン",1],
      ["虚空海竜リヴァイエール",1], ["ダイガスタ・フェニクス",2], ["ガチガチガンテツ",1],
      ["シャインエルフ",1], ["キメラテック・フォートレス・ドラゴン",1],
    ],
  },
  "1103-debris": {
    Main: [
      ["カオス・ソーサラー",3], ["ライトロード・ハンター ライコウ",3], ["デブリ・ドラゴン",2],
      ["ローンファイア・ブロッサム",2], ["カードガンナー",2], ["エフェクト・ヴェーラー",2],
      ["ライトロード・マジシャン ライラ",1], ["BF－精鋭のゼピュロス",1], ["終末の騎士",1],
      ["キラー・トマト",1], ["ジャンク・シンクロン",1], ["クリッター",1],
      ["ドッペル・ウォリアー",1], ["スポーア",1], ["ダンディライオン",1],
      ["グローアップ・バルブ",1], ["おろかな埋葬",1], ["死者蘇生",1],
      ["スケープ・ゴート",1], ["ハリケーン",1], ["光の援軍",1],
      ["ブラック・ホール",1], ["ワン・フォー・ワン",1], ["貪欲な壺",1],
      ["サイクロン",2], ["神の宣告",1], ["激流葬",1],
      ["リビングデッドの呼び声",1], ["神の警告",1], ["奈落の落とし穴",1],
      ["デモンズ・チェーン",1], ["リミット・リバース",3],
    ],
    Side: [
      ["エフェクト・ヴェーラー",1], ["グレイブ・スクワーマー",1], ["D.D.クロウ",1],
      ["A・ボム",1], ["魔導戦士ブレイカー",1], ["サイバー・ドラゴン",1],
      ["ダスト・シュート",1], ["神の警告",1], ["奈落の落とし穴",1],
      ["強制脱出装置",1], ["次元幽閉",2], ["砂塵の大竜巻",3],
    ],
    Extra: [
      ["フォーミュラ・シンクロン",2], ["アームズ・エイド",1], ["A・O・J カタストル",1],
      ["ＴＧハイパー・ライブラリアン",2], ["氷結界の龍 ブリューナク",1], ["C・ドラゴン",1],
      ["アーカナイト・マジシャン",1], ["ブラック・ローズ・ドラゴン",1], ["スクラップ・ドラゴン",1],
      ["氷結界の龍 トリシューラ",1], ["虚空海竜リヴァイエール",1], ["イビリチュア・メロウガイスト",1],
      ["No.39 希望皇ホープ",1],
    ],
  },
};

// 未掲載のカードは公式DBの見本画像と詳細ページを使う。サイトに登録されたらそちらを優先。
const recipeOnly = {
  "マジック・プランター": {"cid":8200,"en":"Magic Planter","kind":"通常魔法","stats":"魔法カード"},
  "スワローズ・ネスト": {"cid":8378,"en":"Swallow's Nest","kind":"速攻魔法","stats":"魔法カード"},
  "スクラップ・エリア": {"cid":8978,"en":"Scrapyard","kind":"通常魔法","stats":"魔法カード"},
  "ラヴァル炎樹海の妖女": {"cid":8903,"en":"Laval Forest Sprite","kind":"チューナー／効果","stats":"炎　炎族　レベル2"},
  "ラヴァルの炎車回し": {"cid":8899,"en":"Laval Miller","kind":"効果","stats":"炎　炎族　レベル3"},
  "UFOタートル": {"cid":4917,"en":"UFO Turtle","kind":"効果","stats":"炎　機械族　レベル4"},
  "重爆撃禽 ボム・フェネクス": {"cid":9256,"en":"Blaze Fenix, the Burning Bombardment Bird","kind":"融合／効果","stats":"炎　炎族　レベル8"},
  "エーリアン・ソルジャー": {"cid":7190,"en":"Alien Soldier","kind":"通常","stats":"地　爬虫類族　レベル4"},
  "深海のディーヴァ": {"cid":8187,"en":"Deep Sea Diva","kind":"チューナー／効果","stats":"水　海竜族　レベル2"},
  "浮上": {"cid":9666,"en":"Surface","kind":"通常魔法","stats":"魔法カード"},
  "インヴェルズを呼ぶ者": {"cid":9173,"en":"Steelswarm Caller","kind":"効果","stats":"闇　悪魔族　レベル4"},
  "インヴェルズ・モース": {"cid":9175,"en":"Steelswarm Moth","kind":"効果","stats":"闇　悪魔族　レベル6"},
  "インヴェルズの魔細胞": {"cid":9170,"en":"Steelswarm Cell","kind":"効果","stats":"闇　悪魔族　レベル1"},
  "剣闘獣エクイテ": {"cid":7722,"en":"Gladiator Beast Equeste","kind":"効果","stats":"風　鳥獣族　レベル4"},
  "剣闘獣ホプロムス": {"cid":7287,"en":"Gladiator Beast Hoplomus","kind":"効果","stats":"地　岩石族　レベル4"},
  "剣闘獣ムルミロ": {"cid":7284,"en":"Gladiator Beast Murmillo","kind":"効果","stats":"水　魚族　レベル3"},
  "剣闘獣レティアリィ": {"cid":8083,"en":"Gladiator Beast Retiari","kind":"効果","stats":"水　水族　レベル3"},
  "成金ゴブリン": {"cid":4895,"en":"Upstart Goblin","kind":"通常魔法","stats":"魔法カード"},
  "暗黒界の策士 グリン": {"cid":6975,"en":"Gren, Tactician of Dark World","kind":"効果","stats":"闇　悪魔族　レベル2"},
  "暗黒界の刺客 カーキ": {"cid":6974,"en":"Kahkki, Guerilla of Dark World","kind":"効果","stats":"闇　悪魔族　レベル2"},
  "E－エマージェンシーコール": {"cid":6672,"en":"E - Emergency Call","kind":"通常魔法","stats":"魔法カード"},
  "六武衆のご隠居": {"cid":9499,"en":"Elder of the Six Samurai","kind":"効果","stats":"地　戦士族　レベル3"},
  "紫炎の狼煙": {"cid":9339,"en":"Shien's Smoke Signal","kind":"通常魔法","stats":"魔法カード"},
  "No.20 蟻岩土ブリリアント": {"cid":9760,"en":"Number 20: Giga-Brilliant","kind":"エクシーズ／効果","stats":"光　昆虫族　ランク3"},
  "メカ・ザウルス": {"cid":4514,"en":"Cyber Saurus","kind":"融合","stats":"地　機械族　レベル5"},
  "カルボナーラ戦士": {"cid":4049,"en":"Karbonala Warrior","kind":"融合","stats":"地　戦士族　レベル4"},
  "ドラグニティ－レギオン": {"cid":8389,"en":"Dragunity Legionnaire","kind":"効果","stats":"風　鳥獣族　レベル3"},
  "ドラグニティ－ドゥクス": {"cid":8388,"en":"Dragunity Dux","kind":"効果","stats":"風　鳥獣族　レベル4"},
  "テラ・フォーミング": {"cid":5537,"en":"Terraforming","kind":"通常魔法","stats":"魔法カード"},
  "調和の宝札": {"cid":8656,"en":"Cards of Consonance","kind":"通常魔法","stats":"魔法カード"},
  "マジック・ストライカー": {"cid":7093,"en":"Spell Striker","kind":"効果","stats":"地　戦士族　レベル3"},
  "墓守の番兵": {"cid":5511,"en":"Gravekeeper's Guard","kind":"リバース／効果","stats":"闇　魔法使い族　レベル4"},
  "墓守の石版": {"cid":8667,"en":"Gravekeeper's Stele","kind":"通常魔法","stats":"魔法カード"},
  "C・ドラゴン": {"cid":7899,"en":"Iron Chain Dragon","kind":"シンクロ／効果","stats":"地　ドラゴン族　レベル6"},
};

// Case colour, shaded side, control accent and opening flash.
const colors = {
  "代行天使": ["#ffffff","#a9bfd5","#ffdc8a","#a6e5ff"],
  "ラギア": ["#fb6139","#8b1c19","#ffc25b","#fd7331"],
  "暗黒界": ["#5c4388","#1c1037","#cbadff","#b478ff"],
  "六武衆": ["#a82129","#340e19","#ffda78","#ff7650"],
  "HERO": ["#266cce","#102754","#ffe092","#7dbdff"],
  "TGガジェット": ["#d53231","#621321","#ffdb5e","#95ecbc"],
  "デブリ・ジャンド": ["#289d87","#123953","#e6d797","#4ef6d0"],
  "カラクリ": ["#c79552","#59361e","#ffe6a6","#f0bc7e"],
  "水シンクロ": ["#2694d4","#0b355c","#c0fafa","#5bdcfb"],
  "BF": ["#353c52","#07091b","#d7cdf9","#9faeff"],
  "ドラグニティ": ["#92d9ca","#235754","#e6fffd","#8dffce"],
  "剣闘獣": ["#b2391e","#501a16","#fbc775","#f99045"],
  "墓守": ["#452a70","#1b132f","#ffd373","#b586fd"],
  "インフェルニティ": ["#4e5261","#181526","#ff806c","#fd5146"],
  "ワーム": ["#d6e78a","#54714c","#fff4a8","#c9fb8a"],
  "ディフォーマー": ["#f9b929","#854322","#ffeca3","#ff783b"],
  "ファルコンビート": ["#247672","#122d3d","#ffda70","#8de4c0"],
  "歯車街・ギミック系": ["#a26d42","#38251f","#eac480","#ffb467"],
  "スクラップ": ["#7da7ba","#293e4c","#eac498","#a4e0ff"],
  "ラヴァル": ["#ff572a","#741a10","#ffdb88","#ff6b30"],
  "エーリアン": ["#8fc956","#254128","#ccffa9","#adff47"],
  "天変地異": ["#287897","#181645","#ffdc6d","#fcc259"],
  "インヴェルズ": ["#583561","#180c29","#d4a3ff","#be70ff"],
  "特殊ギミック・難解系": ["#3da5b0","#1d3350","#c3eef1","#6cf0fb"],
  "ヴェルズ": ["#433168","#12112b","#e8c6ff","#aa81fc"],
  "S・F・X": ["#e8aa43","#6c4109","#ffe9bc","#ffbd5d"],
  "マドルチェ": ["#ffbad4","#c06188","#fff2c0","#ff9ec7"],
  "征竜": ["#277ac3","#1c3152","#ffcd78","#fb9967"]
};

// The lid opens independently of the case and the top of the card stack.
const caseArt = `<svg class="case" viewBox="0 0 260 260" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="front" x2=".25" y2="1">
      <stop offset=".36" stop-color="var(--shell)"/><stop offset="1" stop-color="var(--shade)"/>
    </linearGradient>
    <linearGradient id="shadow" x2="0" y2="1">
      <stop offset=".44" stop-color="#090e17" stop-opacity=".32"/><stop offset="1" stop-color="#090e17" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="side" x2=".92" y2=".36">
      <stop stop-color="var(--shell)"/><stop offset="1" stop-color="var(--shade)"/>
    </linearGradient>
    <linearGradient id="matte" x2=".28" y2="1">
      <stop stop-color="#fff" stop-opacity=".19"/><stop offset=".68" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".09"/>
    </linearGradient>
    <path id="body" d="M27 47L181 60V234Q181 246 169 244L36 228Q27 227 27 217Z"/>
    <path id="flap" d="M23 49Q23 40 33 41L176 54Q185 55 185 64V125Q185 134 175 133L127 129C121 107 89 104 81 125L32 121Q23 120 23 111Z"/>
  </defs>
  <g stroke-linejoin="round">
    <path d="M170 67L232 41V207Q232 215 225 219L178 243Z" fill="var(--shade)"/>
    <path d="M170 67L232 41V207Q232 215 225 219L178 243Z" fill="url(#side)" opacity=".45"/>
    <use href="#body" fill="var(--shell)"/>
    <use href="#body" fill="url(#front)" opacity=".53"/>
    <path d="M28 47L79 25 232 40 181 60Z" fill="#11171c"/>
    <path d="M38 46L80 31 218 43 178 55Z" fill="#a8b4c2"/>
    <path d="M47 43L185 54M57 40L193 51M67 36L203 47" stroke="#f8fafc" stroke-width="2.4"/>
    <path d="M0 0H154V47H0Z" transform="translate(27 98) skewY(5)" fill="url(#shadow)"/>
    <g class="lid">
      <path d="M24 46Q25 42 31 40L76 21Q81 19 87 20L227 32Q236 33 236 41V102Q236 109 230 112L180 132 176 61Z" fill="var(--shell)"/>
      <path d="M182 58L235 36 236 42V102Q236 109 230 112L180 132Z" fill="url(#side)"/>
      <path d="M182 58L235 36 236 42V102Q236 109 230 112L180 132Z" opacity=".16"/>
      <path d="M26 43L76 21Q81 19 87 20L227 32Q232 32 234 35L182 57Z" fill="#e6edf3" opacity=".29"/>
      <use href="#flap" fill="var(--shell)"/>
      <use href="#flap" fill="url(#matte)"/>
      <path d="M24 56V50Q24 41 33 42L175 55Q184 56 184 65V123" fill="none" stroke="#fff" stroke-opacity=".24" stroke-width="1.5"/>
    </g>
  </g>
</svg>`;

const tap = `<span class="cue" aria-hidden="true">
  <svg viewBox="0 0 74 80" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle class="pulse" cx="24" cy="19" r="15" stroke="#fff2b0" stroke-width="3"/>
    <g stroke="#ffdb72" stroke-width="4"><path d="M23 5V0M9 9L4 4M6 21H0M36 8L41 3"/></g>
    <path d="M19 45V20C19 12 30 12 30 20V35C30 27 41 27 41 35V38C41 31 52 31 52 39V42C52 35 63 36 63 44V55C63 62 58 66 57 72H27C26 63 16 59 9 50Q4 40 12 40Z" fill="#fffdf0" stroke="#161321" stroke-width="4"/>
    <path d="M31 69H54M56 49V54Q56 59 52 62" stroke="#c1c6cc" stroke-width="4"/>
  </svg>
  <b>TAP!</b>
</span>`;

const styles = `
:host{display:block;--ink:#171e23;--serif:"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif;font:15px/1.45 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans CJK JP",sans-serif;color:#fff;text-align:left}
:host([hidden]),[hidden]{display:none!important}
*{box-sizing:border-box}
button,a{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;text-decoration:none}
button{border:0;background:none;padding:0}
button:focus-visible,a:focus-visible{outline:2px solid var(--metal);outline-offset:1px}
.showcase{isolation:isolate;position:relative;background:var(--ink);overflow:hidden;container-type:inline-size;border-bottom:1px solid #ffffff24}
#stage{position:relative;height:clamp(222px,58cqw,55svh);overflow:hidden;container-type:size;background:linear-gradient(160deg,#222c33,#171e23 85%)}
#stage.illustrated{background:linear-gradient(#ffffff70,#ffffff70),#e4eff6 var(--art) center var(--art-y) / cover no-repeat}
.illustrated #detail{background:#0c1728d9}
.bar{display:flex;align-items:center;gap:9px;padding:0 15px;height:47px;border-bottom:1px solid #ffffff1f;background:#151b20}
.bar strong{font-size:15px;letter-spacing:.05em}
.bar>svg,#count{color:var(--metal)}
#count{font-size:14px;white-space:nowrap}
.bar>button,.round,#ruling{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:40px;min-height:40px;border-radius:20px;font-size:13px}
.bar>button:hover,.round:hover{background:#ffffff18}
.icon{width:21px;height:21px;stroke:currentColor;fill:none;stroke-linejoin:round;stroke-linecap:round;stroke-width:1.8;pointer-events:none}
#repack,#skip{margin-left:auto}
#skip{padding:0 9px;color:var(--metal)}
#enlarge{margin-right:-8px}
.launch,.idle,.flash,.particles{position:absolute;inset:0;display:grid;place-items:center}
.flash,.particles{pointer-events:none}
.launch{width:100%;height:100%;outline-offset:-3px!important}
.deck{position:relative;display:block;width:min(56cqw,67cqh,260px);aspect-ratio:1;flex:none;filter:drop-shadow(0 8px 12px #0208178c)}
.case{width:100%;height:100%;display:block;overflow:visible}
.lid{transform-box:fill-box;transform-origin:50% 0}
.launch .case{animation:arrive .58s cubic-bezier(.24,.98,.27,1.25) both}
@keyframes arrive{from{opacity:0;transform:translateY(19%) rotate(-8deg) scale(.7)}to{opacity:1;transform:none}}
.cue{position:absolute;right:-25%;bottom:6%;width:58%;color:#fff;transform:rotate(-10deg);transform-origin:21% 25%;animation:beat 1.36s ease-in-out infinite;filter:drop-shadow(0 3px 1px #000b)}
.cue svg{display:block;width:58%;margin-left:4%;transform:rotate(-13deg);transform-origin:30% 24%}
.cue b{display:block;margin-top:-14%;position:relative;color:#ffdf63;font:italic 1000 clamp(24px,12.8cqh,46px)/1 Arial,sans-serif;letter-spacing:-.035em;paint-order:stroke fill;-webkit-text-stroke:.145em #10121e;text-shadow:0 .07em #f28a1b,0 .13em #181421}
.pulse{transform-origin:24px 19px;animation:ring 1.36s ease-out infinite;filter:drop-shadow(0 0 3px #fff4a5)}
@keyframes beat{0%,35%,100%{transform:rotate(-10deg) scale(1)}10%{transform:rotate(-10deg) scale(1.18)}18%{transform:rotate(-10deg) scale(.95)}26%{transform:rotate(-10deg) scale(1.11)}}
@keyframes ring{0%{transform:scale(.4);opacity:.95}44%,100%{transform:scale(2.3);opacity:0}}
@media(hover:hover){.launch:hover .deck{filter:drop-shadow(0 10px 12px #020817aa) brightness(1.06)}}
.launch:active .deck{scale:.96}
.waiting #stage{height:clamp(116px,29cqw,164px)}
.waiting .idle{display:flex;align-items:center;justify-content:center;gap:4cqw}
.waiting .deck{width:min(29cqw,85cqh);animation:arrive .45s ease-out both}
.waiting p{margin:0;font-size:clamp(12px,3.3cqw,15px);color:#d1ddeb}
.waiting .illustrated .idle p{padding:.4em .75em;border-radius:6px;background:#0c1728d9;color:#fff}
#pack{position:absolute;inset:0;margin:auto;display:grid;grid-template-columns:repeat(var(--columns,10),minmax(0,1fr));width:min(97%,var(--grid-limit));height:max-content;align-content:center;isolation:isolate}
.card{position:relative;width:100%;aspect-ratio:59/86;display:block;border-radius:4%;user-select:none;touch-action:pan-y}
.face,.reverse{display:block;position:absolute;inset:3% 4%;border-radius:4%;overflow:hidden;pointer-events:none;background:#172133;box-shadow:0 2px 5px #000b,0 0 0 1px #ffffff30}
.face img{position:absolute;display:block;top:0;left:0;width:100%;height:100%;max-width:none;-webkit-user-drag:none}
.missing{container-type:inline-size;background:linear-gradient(154deg,#795265,#361a3c);border:1px solid #e7ce94;display:grid;place-items:center}
.missing b{font:700 19cqw/1.35 var(--serif);text-align:center;color:#fff7db;word-break:break-all;}
.card:focus-visible .face{outline:2px solid var(--metal)}
@media(hover:hover){#pack:not([inert]) .card:hover{z-index:4;transform:translateY(-4%) scale(1.09)}.card:hover .face{outline:1px solid var(--metal)}}
.dealing #pack{pointer-events:none}
.dealing .cue{visibility:hidden}
.dealing .lid{animation:flipLid .55s cubic-bezier(.32,.04,.25,1) both}
.dealing .deck{animation:release .86s ease-out both}
@keyframes flipLid{0%,14%{transform:none}65%,100%{transform:translate(-5%,-30%) skewX(-12deg) scaleY(-.65)}}
@keyframes release{0%{transform:none}12%{transform:translateY(4%) scale(1.08,.88)}33%{transform:translateY(6%) scale(1.04)}60%{opacity:1}100%{transform:translateY(38%) scale(.62);opacity:0}}
.flash{background:radial-gradient(ellipse closest-side at 50% 39%,#fff 0 8%,var(--metal) 17%,transparent 75%);animation:burst .64s .12s ease-out both}
@keyframes burst{0%{opacity:0;transform:scale(.12)}27%{opacity:.96}100%{opacity:0;transform:scale(1.9)}}
.particles{color:var(--metal);overflow:hidden}
.particles:before{content:"";position:absolute;top:39%;left:50%;width:24cqh;aspect-ratio:1;border-radius:50%;border:3px solid #fff8ce;box-shadow:0 0 22px var(--glow),inset 0 0 17px var(--metal);animation:shock .73s .18s ease-out both}
@keyframes shock{from{opacity:.99;transform:translate(-50%,-50%) scale(.1)}to{opacity:0;transform:translate(-50%,-50%) scale(5.4)}}
.particles i{position:absolute;top:39%;left:50%;width:3px;height:16cqh;background:linear-gradient(transparent,white 80%,var(--metal));transform-origin:50% 0;animation:ray .73s ease-out both}
@keyframes ray{0%{opacity:0;transform:rotate(var(--a)) translateY(0) scale(.1)}22%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(var(--d)) scale(.35,1.9)}}
.recipe:not(.focused) #stage{height:clamp(276px,calc(69cqw + 56px),min(66svh,650px))}
.recipe #stage{--rail:clamp(46px,7cqw,54px)}
.recipe #pack{top:var(--rail);width:min(97%,calc((100cqh - var(--rail) - 12px)*var(--fit)))}
#sections{position:absolute;display:flex;inset:0 0 auto;height:var(--rail);align-items:stretch;justify-content:center;gap:5px;z-index:2;padding:5px max(6px,calc(50% - 238px));background:#10151ef5;border-bottom:1px solid #eeddb530}
#sections button{--tab:#ffcf7a;position:relative;display:flex;justify-content:center;align-items:center;gap:7px;flex:1;min-width:0;font-size:15px;font-weight:750;letter-spacing:.025em;border:1px solid #93a6b338;border-radius:6px;color:#e8edf3;background:linear-gradient(#242d3c,#1a212e)}
#sections button[data-deck=Side]{--tab:#71e3df}
#sections button[data-deck=Extra]{--tab:#c9b0ff}
#sections button .icon{width:25px;height:25px;color:var(--tab);stroke-width:1.7}
#sections button[aria-pressed=true]{border-color:var(--tab);background:linear-gradient(135deg,#fff6,var(--tab) 72%),var(--tab);color:#121622;box-shadow:inset 0 1px #fffffff0}
#sections button[aria-pressed=true] .icon{color:inherit}
#sections button:focus-visible{outline-color:#fff}
@media(hover:hover){#sections button:hover{border-color:var(--tab)}}
@media(max-width:420px){
 #sections button{font-size:14px;gap:5px}
 #sections button .icon{width:22px;height:22px}
 .recipe .bar{gap:4px}
 .recipe #repack{font-size:12px;gap:2px;white-space:nowrap}
 .recipe .bar strong{font-size:13px;white-space:nowrap}
}
@media(max-width:355px){.recipe .bar>svg{display:none}}
.dealing .card{visibility:hidden}
.dealing .card.flying,.dealing .card.landed{visibility:visible}
.dealing .card.flying{z-index:2}
.dealing .deck,.dealing .case{filter:none}
.dealing .card .face{box-shadow:0 0 0 1px #fff5}
.dealing .card.landed:after{content:"";position:absolute;inset:3% 4%;border-radius:4%;pointer-events:none;background:linear-gradient(117deg,#fff3,#fff9dc 42%,#fff2);animation:land .19s ease-out both}
@keyframes land{0%,100%{opacity:0}22%{opacity:.75}}

:host(.expanded) .showcase{display:flex;flex-direction:column;height:100dvh;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
:host(.expanded) #stage{flex:1}
:host(.expanded) .bar{flex-shrink:0}
#detail{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:4%;padding:8px 9%;overflow:auto}
.focused #stage{height:clamp(330px,57cqw,60svh)}
.round{position:absolute;top:50%;transform:translateY(-50%);z-index:1;background:#0b1423e3;border:1px solid #96adbf66}
#prev{left:1.5%}
#next{right:1.5%}
#next svg{transform:rotate(180deg)}
#zoom{perspective:700px;width:min(42cqw,58cqh);flex:none;transform-style:preserve-3d}
#zoom .face,#zoom .reverse{backface-visibility:hidden;transition:transform .36s ease}
.reverse{background:var(--museum-card-back);border:1px solid #8bd5da70;transform:rotateY(-180deg)}
#zoom.turned .face{transform:rotateY(180deg)}
#zoom.turned .reverse{transform:none}
#details{width:44cqw}
#meta{color:var(--metal);font-size:13px}
#details h2{font:700 clamp(17px,3.4cqw,29px)/1.32 var(--serif);margin:.33em 0;color:#fff7e5;text-wrap:balance}
#en{font:italic 16px/1.25 Georgia,serif;color:#aabcca;margin:0}
#stats{font-size:13px;color:#dce7f1;margin:14px 0}
#ruling[target="_blank"] .icon{transform:rotate(-45deg)}
#ruling{padding:0 17px;background:var(--metal);color:#151312;font-weight:700}
@container (max-width:560px) and (orientation:portrait){
 #detail{flex-direction:column;padding:5px 8px 13px;gap:2%}
 #zoom{width:min(57cqw,40cqh)}
 :host(.expanded) #zoom{width:min(70cqw,42cqh)}
 #details{width:94%;text-align:center}
 #en{display:none}#stats{margin:4px 0 7px;font-size:12px}
 #details h2{font-size:clamp(16px,4.9cqw,22px);margin:4px 0}
 .round{top:33%}
}
@media(max-width:560px){
 .focused #stage{height:clamp(380px,59svh,510px)}
 .bar{padding:0 10px;gap:6px;height:44px}
 .bar>svg{width:17px}
 .bar strong{font-size:14px}
 #count{font-size:12px}
}
@media(max-height:480px) and (orientation:landscape){
 .focused #stage{height:70svh}
 #stats{margin:6px 0}#en{display:none}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
`;
const symbols = `
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<symbol id="chev" viewBox="0 0 24 24"><path d="m14.5 5-7 7 7 7"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
<symbol id="expand" viewBox="0 0 24 24"><path d="M15 4h5v5M9 4H4v5m11 11h5v-5M9 20H4v-5"/></symbol>
<symbol id="shrink" viewBox="0 0 24 24"><path d="M20 9h-5V4M4 9h5V4m11 11h-5v5M4 15h5v5"/></symbol>
<symbol id="cards" viewBox="0 0 24 24"><rect x="9.5" y="4.5" width="11" height="16" rx="1.7" transform="rotate(10 15 12)"/><path d="M5.7 18.3 2.4 5.8Q2 4.5 3.6 4L12 2"/></symbol>
<symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
<symbol id="Main" viewBox="0 0 24 24"><path d="M8 4H3a1 1 0 0 0-1 1v12M12 2H7a1 1 0 0 0-1 1v16"/><rect x="10" y="4.5" width="12" height="17" rx="1.7"/><path d="M16 8.5 19 13l-3 4.5-3-4.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="Side" viewBox="0 0 24 24"><rect x="1.5" y="4" width="8.5" height="11.5" rx="1.4"/><rect x="14" y="8.5" width="8.5" height="11.5" rx="1.4"/><path d="M13 4h8m-3-3 3 3-3 3M11 20H3l3-3m-3 3 3 3"/></symbol>
<symbol id="Extra" viewBox="0 0 24 24"><path d="m12 1 10.5 6.5L12 14 1.5 7.5Z"/><path d="m2 12 10 6 10-6M2 16.4l10 6 10-6"/><path fill="currentColor" stroke="none" d="M12 3.4q.45 3.65 4.65 4.1Q12.45 8 12 11.6 11.55 8 7.35 7.5 11.55 7 12 3.4Z"/></symbol>
<symbol id="return" viewBox="0 0 24 24"><path d="M4 7v6h6M5 12a8 8 0 1 1 2 6"/></symbol>
</defs></svg>`;
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

function cardData(name) {
  // The three Gadgets have distinct scans but share a single ruling page.
  const shared = /^(グリーン|レッド|イエロー)・ガジェット$/.test(name);
  const card = findCard(shared ? "《ガジェット》共通効果" : name);
  const sample = recipeOnly[name];
  if (!card && sample) {
    return {name, ...sample, img:"./recipe-" + sample.cid + ".png",
      url:"https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid=" + sample.cid + "&ope=2&request_locale=ja"};
  }
  const records = window.GBCardRecords?.[card?.name] || [];
  const index = shared ? records.findIndex(item => item.name === name) : 0;
  const record = records[index];
  const s = record?.stats || {};
  const type = s.type || card?.type;
  const stats = type === "monster"
    ? [s.attribute, s.race, s.rank ? "ランク"+s.rank : s.level != null ? "レベル"+s.level : ""].filter(Boolean).join("　")
    : type === "spell" ? "魔法カード" : type === "trap" ? "罠カード" : "";
  const img = shared ? card?.cardImages?.[index] : card?.imageVariants?.[0]?.src || card?.image || card?.cardImages?.[0];
  return { name:shared ? name : card?.name || name, target:card?.name || name,
    en:record?.en || "", kind:s.kind || "", stats, qa:card?.qa?.length || 0, img };
}

// Show the card name for missing scans. Reserve full-resolution requests for the zoomed card.
function showFace(face, card, full = false, retried = false) {
  const preview = window.CARD_IMAGE_PREVIEWS?.[card.img];
  const fallback = () => {
    const label = document.createElement("b");
    label.textContent = card.name;
    face.classList.add("missing");
    face.replaceChildren(label);
  };
  if (!card.img) return fallback();
  const img = new Image();
  face.classList.remove("missing");
  img.alt = "";
  img.draggable = false;
  img.decoding = "async";
  face.replaceChildren(img);
  const src = full ? card.img : preview || card.img;
  if (full && preview) img.style.background = 'center / cover url("' + preview + '")';
  img.onload = () => {
    img.style.background = "";
    const [t,r,b,l] = window.getCardScanMargins?.(src) || [0,0,0,0];
    const w = img.naturalWidth - l - r, h = img.naturalHeight - t - b;
    if (w > 0 && h > 0) Object.assign(img.style, {
      width:100*img.naturalWidth/w+"%", height:100*img.naturalHeight/h+"%",
      left:-100*l/w+"%", top:-100*t/h+"%"
    });
  };
  img.onerror = () => {
    if (img.parentElement !== face) return;
    if (!retried && preview && preview !== card.img) showFace(face,card,!full,true);
    else fallback();
  };
  img.src = src;
}

// Only the first few cards take part in the burst. The others stay hidden until
// their turn. Read layout once and keep each movement on transform and opacity.
function deal(cards, stage, deck, columns, done) {
  const bounds = stage.getBoundingClientRect(), origin = deck?.getBoundingClientRect() || bounds;
  const grid = cards[0].parentElement.getBoundingClientRect();
  const w = bounds.width, h = bounds.height, cell = grid.width/columns;
  const rowHeight = grid.height / Math.ceil(cards.length/columns);
  const x = bounds.x + w/2, y = grid.y + grid.height/2;
  const x0 = origin.x + origin.width*.5, y0 = origin.y + origin.height*.26;
  const sx = x + w*.29, sy = y + h*.22;
  // A tab switch deals from the stack without reopening the case.
  const burstCount = deck ? Math.min(cards.length, w < 600 ? 10 : 14) : 0;
  const delay = deck ? 80 : Math.min(68, 1200 / cards.length), start = deck ? 880 : 0;
  const active = new Set();
  let timer;
  function fly(i) {
    const node = cards[i];
    const cx = grid.left + (i%columns + .5)*cell;
    const cy = grid.top + (Math.floor(i/columns) + .5)*rowHeight;
    const burst = i < burstCount;
    const wait = burst ? start + i*delay : 0;
    const duration = wait + 365;
    const angle = i*2.399963 - Math.PI/2;
    const spin = (i%2 ? -1 : 1) * (16 + i*23%37);
    const pose = (time, px, py, rotation, scale, opacity=1, easing="ease-out") => ({
      offset: time/duration, opacity, easing,
      transform: `translate(${px-cx}px,${py-cy}px) rotate(${rotation}deg) scale(${scale})`
    });
    const frames = [];
    if (burst) {
      const dx = Math.cos(angle)*w*(.28 + (i%4)*.045);
      const dy = Math.sin(angle)*grid.height*.32;
      frames.push(
        pose(140+i%5*14,x0,y0,-spin,.2,0),
        pose(320,x0+dx*.43,y0-h*.08+dy*.42,spin*.4,.95),
        pose(500,x+dx,y+dy,spin,1.39),
        pose(628,x+dx*.96,y+dy*.97,spin*.77,1.25,1,"ease-in-out"),
        pose(870,sx,sy,-8+i%5,1)
      );
      // Start fully transparent at the seam, even during the lid opening.
      frames.unshift({...frames[0], offset:0});
    }
    frames.push(
      pose(wait,sx,sy,-8,1,burst ? 1 : .05),
      pose(wait+138,(sx+cx)/2,(sy+cy)/2-h*.105,spin*.2,1.16),
      pose(wait+268,cx,cy,0,.93),
      pose(wait+321,cx,cy,0,1.04),
      pose(duration,cx,cy,0,1)
    );
    node.classList.add("flying");
    const flight = node.animate(frames,{duration});
    active.add(flight);
    flight.onfinish = () => {
      active.delete(flight);
      node.classList.remove("flying");
      node.classList.add("landed");
      if (i === cards.length-1) done();
    };
  }
  for (let i=0; i<burstCount; i++) fly(i);
  let next = burstCount;
  function launchNext() {
    fly(next++);
    if (next < cards.length) timer = setTimeout(launchNext,delay);
  }
  if (next < cards.length) timer = setTimeout(launchNext,start + next*delay);
  return () => {
    clearTimeout(timer);
    for (const flight of active) {
      flight.onfinish = null;
      flight.cancel();
    }
    for (const card of cards) card.classList.remove("flying","landed");
    active.clear();
  };
}

// レシピの有無を環境別に管理。複数の環境で共用する監修者データには書き込まない。
const recipes1103 = new Map([
  ["ドラグニティ", "1103-dragunity"], ["ワーム", "1103-worm"],
  ["D", "1103-morphtronic"], ["墓守", "1103-gravekeeper"],
  ["剣闘獣", "1103-gladiator"],
  ["スクラップ", "1103-scrap"],
  ["ラヴァル", "1103-laval"],
  ["エーリアン", "1103-alien"],
  ["天変地異", "1103-convulsion"],
  ["インヴェルズ", "1103-steelswarm"],
  ["インフェルニティ", "1103-infernity"], ["デブリ・ジャンド", "1103-debris"],
]);
const deckTitle = name => name === "D" ? "ディフォーマー" : name;
const active1103 = root => root.querySelector("#creditTab1103")?.getAttribute("aria-selected") === "true";

window.bindCreditRecipes = function(directory) {
  const tabs = directory.querySelector(".credit-tabs");
  function bindTiles() {
    if (!active1103(directory)) return;
    for (const tile of directory.querySelectorAll(".credit-tile:not([data-gallery])")) {
      const caption = tile.querySelector(".credit-caption strong");
      const name = caption.textContent.slice(1, -1);
      const key = recipes1103.get(name);
      if (!key) continue;
      tile.dataset.gallery = key;
      tile.dataset.credit = key;
      const label = "【" + deckTitle(name) + "】";
      tile.setAttribute("aria-label", tile.getAttribute("aria-label").replace(caption.textContent, label));
      caption.textContent = label;
    }
  }
  bindTiles();
  // タブの切替時に一覧が作り直される。
  tabs.addEventListener("click", bindTiles);
  tabs.addEventListener("keydown", bindTiles);
  directory.querySelector(".credit-dialog").addEventListener("close", () => {
    if ([...recipes1103.values()].some(key => location.hash === "#credit=" + key)) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });
};

const backgrounds = {
  "1103-agents": ["credit-agents-sanctuary.jpg","10%"],
  "1103-darkworld": ["credit-darkworld.webp","55%"],
  "1103-samurai": ["credit-samurai.png","75%"],
  "1103-laggia": ["credit-laggia.png","42%"],
  "1103-debris": ["credit-debris.jpg","28%"],
  "1103-tggadget": ["credit-tggadget.jpg","45%"],
  "1103-hero": ["images/credit-backgrounds/1103-hero.webp","42%"], // ミラクル・フュージョン
  "1103-karakuri": ["images/credit-backgrounds/1103-karakuri.webp","20%"], // 借カラクリ蔵
  "1103-blackwing": ["images/credit-backgrounds/1103-blackwing.webp","55%"], // 黒い旋風
  "1103-dragunity": ["images/credit-backgrounds/1103-dragunity.webp","20%"], // 竜の渓谷
  "1103-gladiator": ["images/credit-backgrounds/1103-gladiator.webp","59%"], // 剣闘獣の戦車
  "1103-gravekeeper": ["images/credit-backgrounds/1103-gravekeeper.webp","43%"], // 王家の眠る谷-ネクロバレー
  "1103-worm": ["images/credit-backgrounds/1103-worm.webp","44%"], // W星雲隕石
  "1103-morphtronic": ["images/credit-backgrounds/1103-morphtronic.webp","28%"], // ジャンクBOX
  "1103-infernity": ["images/credit-backgrounds/1103-infernity.webp","45%"], // インフェルニティ・ガン
  "1103-falconbeat": ["images/credit-backgrounds/1103-falconbeat.webp","48%"], // 安全地帯
  "1103-gear": ["images/credit-backgrounds/1103-gear.webp","40%"], // 歯車街
  "1103-scrap": ["images/credit-backgrounds/1103-scrap.webp","55%"], // スクラップ・スコール
  "1103-laval": ["images/credit-backgrounds/1103-laval.webp","38%"], // 真炎の爆発
  "1103-alien": ["images/credit-backgrounds/1103-alien.webp","42%"], // 古代遺跡コードA
  "1103-convulsion": ["images/credit-backgrounds/1103-convulsion.webp","50%"], // 天変地異
  "1103-steelswarm": ["images/credit-backgrounds/1103-steelswarm.webp","28%"], // 悪夢再び
  "1103-gimmicks": ["images/credit-backgrounds/1103-gimmicks.webp","48%"], // ブラック・ガーデン
  "1209-evilswarm": ["images/credit-backgrounds/1209-evilswarm.webp","40%"], // 侵略の汎発感染
  "1209-sfx": ["images/credit-backgrounds/1209-sfx.webp","49%"], // 簡易融合
  "1209-infernity": ["images/credit-backgrounds/1209-infernity.webp","35%"], // インフェルニティ・バリア
  "1402-madolche": ["images/credit-backgrounds/1402-madolche.webp","52%"], // マドルチェ・シャトー
  "1402-dragon-ruler": ["images/credit-backgrounds/1402-dragon-ruler.webp","52%"] // 七星の宝刀
};

// 同じ監修者でも環境ごとに背景を分ける。未登録のレシピには環境とデッキ名で対応する。
const pendingBackgrounds = {
  "1209": {"ヴェルズ":"1209-evilswarm", "S・F・X":"1209-sfx", "インフェルニティ":"1209-infernity"},
  "1402": {"マドルチェ":"1402-madolche", "征竜":"1402-dragon-ruler"}
};

window.mountCreditCards = function(host, person, onOpen) {
  const directory = host.closest("#contributorDirectory");
  const recipeKey = person.gallery || (directory && active1103(directory) && recipes1103.get(person.deck));
  const recipe = recipes[recipeKey];
  const deckName = recipe ? deckTitle(person.deck) : person.deck;
  if (recipe) {
    host.classList.remove("pending");
    directory.querySelector("#creditDeck").textContent = "【" + deckName + "】";
  }
  const label = recipe ? "サンプルレシピ" : "監修カード";
  const groups = recipe ? Object.keys(recipe) : [];
  let section = groups[0];
  function sectionData(key) {
    if (!recipe) return (galleries[person.gallery] || []).map(cardData);
    return recipe[key].flatMap(([name, copies]) => Array(copies).fill(cardData(name)));
  }
  let data = sectionData(section);
  const switcher = recipe ? `<div id="sections" role="group" aria-label="デッキ切り替え" hidden>
    ${groups.map(key => `<button type="button" data-deck="${key}" aria-pressed="${key===section}" aria-controls="pack">${icon(key)}${key}</button>`).join("")}
  </div>` : "";
  const root = host.shadowRoot || host.attachShadow({mode:"open"});
  const dialog = host.closest("dialog");
  const $ = selector => root.querySelector(selector);
  const [shell, shade, metal, glow] = colors[deckName] || [person.accent || "#8ac3d5","#264562","#ffde8a","#a1e6ff"];
  host.hidden = false;
  const deck = `<span class="deck">${caseArt}${data.length ? tap : ""}</span>`;
  root.innerHTML = `<style>${styles}</style>${symbols}
    <section class="showcase${recipe ? " recipe" : ""}${data.length ? "" : " waiting"}" style="--shell:${shell};--shade:${shade};--metal:${metal};--glow:${glow}" aria-label="${label}">
      <div class="bar" ${data.length ? "" : "hidden"}>
        ${icon("cards")}<strong>${label}</strong>${recipe ? "" : `<span id="count">${data.length}枚</span>`}
        <button id="skip" hidden>スキップ ${icon("arrow")}</button>
        <button id="repack" hidden>${icon("return")}ケースに戻す</button>
        <button id="enlarge" aria-label="大きく表示" hidden>${icon("expand")}</button>
      </div>
      <div id="stage">
        <div class="idle">
          ${data.length ? `<button class="launch" type="button" aria-controls="pack">${deck}</button>` :
             `${deck}<p>監修カードは準備中です</p>`}
        </div>
        <div class="particles" aria-hidden="true" hidden></div><div class="flash" hidden></div>
        ${switcher}
        <div id="pack" role="group" aria-label="${label}一覧" hidden></div>
        <div id="detail" hidden>
          <button class="round" id="prev" aria-label="前のカード">${icon("chev")}</button>
          <button class="card" id="zoom"><span class="face"></span><span class="reverse"></span></button>
          <div id="details" aria-live="polite">
            <small id="meta"></small><h2></h2><p id="en"></p><p id="stats"></p>
            <a id="ruling"><span></span>${icon("arrow")}</a>
          </div>
          <button class="round" id="next" aria-label="次のカード">${icon("chev")}</button>
        </div>
      </div>
    </section>`;
  const events = new AbortController();
  const {signal} = events;
  const box = $(".showcase"), launch = $(".launch"), stage = $("#stage"), pack = $("#pack");
  const era = directory?.querySelector(".credit-tabs [aria-selected=true]")?.textContent;
  const background = backgrounds[recipeKey || pendingBackgrounds[era]?.[person.deck]];
  if (background) {
    const [image, y] = background;
    stage.classList.add("illustrated");
    stage.style.setProperty("--art", 'url("./' + image + '")');
    stage.style.setProperty("--art-y", y);
  }
  const idle = $(".idle"), skip = $("#skip"), repack = $("#repack"), enlarge = $("#enlarge");
  const particles = $(".particles"), flash = $(".flash"), zoom = $("#zoom");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const sections = $("#sections");
  let cancelDeal, selected = -1, expanded = false, cards = [], columns = 10;
  const cleanup = () => {
    events.abort();
    cancelDeal?.();
    delete host.restoreView;
    root.replaceChildren();
    host.hidden = true;
    host.classList.remove("expanded");
  };
  if (!data.length) return cleanup;

  const trial = recipe && window.mountCreditDraw({
    box, main:data, showFace, icon, reduced, signal
  });
  launch.setAttribute("aria-label",deckName+"のデッキケースを開く　"+label+(recipe ? "" : data.length+"枚"));

  function drawCards() {
    columns = recipe && section !== "Main" ? 5 : 10;
    const fit = columns * 59 / 86 / Math.ceil(data.length / columns);
    pack.style.setProperty("--columns",columns);
    pack.style.setProperty("--fit",fit);
    pack.style.setProperty("--grid-limit",96*fit+"cqh");
    pack.setAttribute("aria-label",section || "監修カード一覧");
    cards = data.map((card,i) => {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "card";
      node.dataset.i = i;
      node.title = card.name;
      node.setAttribute("aria-label",card.name+"を拡大");
      node.innerHTML = '<span class="face"></span>';
      showFace(node.firstChild,card);
      node.onclick = () => inspect(i);
      return node;
    });
    pack.replaceChildren(...cards);
  }

  function switchDeck(key, animate = false) {
    if (!recipe || !groups.includes(key) || key === section) return;
    if (cancelDeal) finish();
    section = key;
    data = sectionData(section);
    for (const tab of sections.children) tab.setAttribute("aria-pressed",String(tab.dataset.deck===key));
    drawCards();
    if (animate) startDeal(null);
  }
  if (recipe) {
    for (const tab of sections.children) tab.onclick = () => switchDeck(tab.dataset.deck,true);
  }
  drawCards();

  function finish(moveFocus = false) {
    cancelDeal?.();
    cancelDeal = null;
    box.classList.remove("dealing");
    idle.hidden = skip.hidden = particles.hidden = flash.hidden = true;
    particles.replaceChildren();
    if (recipe) {
      sections.hidden = false;
      trial.hidden = section !== "Main";
    }
    repack.hidden = enlarge.hidden = pack.hidden = pack.inert = false;
    if (moveFocus) cards[0].focus({preventScroll:true});
  }

  function startDeal(source, keyboard = false) {
    if (recipe) {
      sections.hidden = false;
      trial.hidden = true;
    }
    pack.hidden = skip.hidden = false;
    if (reduced.matches || !stage.animate) return finish(keyboard);
    repack.hidden = enlarge.hidden = pack.inert = idle.inert = true;
    box.classList.add("dealing");
    if (keyboard) skip.focus({preventScroll:true});
    cancelDeal = deal(cards,stage,source,columns,() => {
      if (!signal.aborted) finish(root.activeElement === skip);
    });
  }
  function openCase(event) {
    if (!pack.hidden) return;
    startDeal($(".deck"), !event.detail);
    if (!cancelDeal) return;
    particles.hidden = flash.hidden = false;
    const rays = stage.clientWidth < 600 ? 10 : 16;
    for (let i=0;i<rays;i++) {
      const ray = document.createElement("i");
      ray.style.cssText = `--a:${i*360/rays}deg;--d:${36+i%5*12}cqh;animation-delay:${160+i%4*38}ms`;
      particles.append(ray);
    }
  }
  launch.onclick = openCase;
  skip.onclick = () => finish(true);
  const endMotion = () => { if (cancelDeal) finish(root.activeElement === skip); };
  reduced.addEventListener?.("change",endMotion,{signal});
  window.addEventListener("resize",endMotion,{signal});
  document.addEventListener("visibilitychange",() => { if (document.hidden) endMotion(); },{signal});

  function setExpanded(value) {
    expanded = value;
    host.classList.toggle("expanded",value);
    enlarge.innerHTML = icon(value ? "shrink" : "expand");
    enlarge.setAttribute("aria-label",value ? "元の大きさに戻す" : "大きく表示");
    dialog.scrollTop = 0;
  }
  enlarge.onclick = () => setExpanded(!expanded);

  function flip(turn) {
    zoom.classList.toggle("turned",turn);
    zoom.setAttribute("aria-label",data[selected].name+(turn ? "の表面を表示" : "を裏返す"));
  }
  zoom.onclick = () => flip(!zoom.classList.contains("turned"));

  function inspect(i) {
    const card = data[i], opening = selected < 0;
    selected = i;
    box.classList.add("focused");
    if (recipe) sections.hidden = trial.hidden = true;
    pack.hidden = true;
    $("#detail").hidden = false;
    repack.innerHTML = icon("chev")+"一覧に戻る";
    showFace($("#zoom .face"),card,true);
    flip(false);
    $("#meta").textContent = (recipe ? section : (i+1)+" / "+data.length)+"　"+card.kind;
    $("#details h2").textContent = card.name;
    $("#en").textContent = card.en;
    $("#stats").textContent = card.stats;
    const link = $("#ruling");
    link.href = card.url || "#card="+encodeURIComponent(card.target);
    link.target = card.url ? "_blank" : "_self";
    link.rel = card.url ? "noopener noreferrer" : "";
    link.querySelector("span").textContent = card.url ? "公式カードDBを見る"
      : card.target !== card.name ? "共通の裁定を見る"
      : card.qa ? "裁定を見る（"+card.qa+"件）" : "カード情報を見る";
    if (opening) {
      dialog.scrollTop = 0;
      repack.focus({preventScroll:true});
    }
  }
  function back() {
    if (selected >= 0) {
      const item = cards[selected];
      selected = -1;
      box.classList.remove("focused");
      $("#detail").hidden = true;
      repack.innerHTML = icon("return")+"ケースに戻す";
      if (recipe) {
        sections.hidden = false;
        trial.hidden = section !== "Main";
      }
      pack.hidden = false;
      item.focus({preventScroll:true});
    } else {
      setExpanded(false);
      if (recipe) {
        sections.hidden = trial.hidden = true;
        switchDeck("Main");
      }
      pack.hidden = repack.hidden = enlarge.hidden = true;
      idle.hidden = idle.inert = false;
      launch.focus({preventScroll:true});
    }
  }
  repack.onclick = back;
  const wrap = i => (i + data.length) % data.length;
  $("#prev").onclick = () => inspect(wrap(selected-1));
  $("#next").onclick = () => inspect(wrap(selected+1));
  $("#ruling").onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || selected<0 || data[selected].url) return;
    event.preventDefault();
    onOpen(data[selected].target,{expanded, section, index:selected, recipeKey});
  };
  host.restoreView = view => {
    switchDeck(view.section);
    const i = data[view.index]?.target === view.name ? view.index : data.findIndex(card => card.target === view.name);
    if (i<0) return;
    finish();
    setExpanded(!!view.expanded);
    inspect(i);
  };
  dialog.addEventListener("keydown",event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Escape" && (selected>=0 || expanded || cancelDeal)) {
      event.preventDefault();
      if (cancelDeal) finish(true);
      else if (selected>=0) back();
      else setExpanded(false);
      return;
    }
    const step = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key];
    if (!step) return;
    if (selected>=0 && Math.abs(step)===1) {
      event.preventDefault();
      inspect(wrap(selected+step));
    } else if (root.activeElement?.hasAttribute("data-i")) {
      event.preventDefault();
      const i = Number(root.activeElement.dataset.i)+step;
      cards[Math.abs(step)===1 ? wrap(i) : i]?.focus({preventScroll:true});
    }
  },{signal});
  return cleanup;
};
})();
