// MR2 の通常罠２枚。初版の画像と本文を使用。v481 の直後に読み込む。
(() => {
  "use strict";

  const life = "ライフチェンジャー";
  const explosion = "マジカル・エクスプロージョン";

  const example = `[[補足:２枚を同じチェーンで発動する例]]
▷自分のLPが１０００、相手のLPが９０００で、自分の手札は０枚、墓地の魔法カードは１５枚とする。２枚とも前のターンからセットされている。
▷チェーン１で《${explosion}》を発動する。相手がチェーンしなければ、チェーン２で《${life}》を発動する。
▷先にチェーン２の《${life}》を処理し、お互いのLPが３０００になる。
▷次にチェーン１の《${explosion}》を処理する。自分の墓地に魔法カードが１５枚あれば、相手に３０００ダメージを与え、相手のLPは０になる。
▷逆に、チェーン１で《${life}》を発動し、相手がチェーンせず、チェーン２で自分が《${explosion}》を発動した場合、先に相手に３０００ダメージを与える。自分のLPは１０００、相手のLPは６０００で差は５０００になるが、続いて《${life}》を処理し、お互いのLPは３０００になる。
[[/補足]]`;

  const entries = [
    {
      name: life,
      en: "Life Equalizer",
      cid: 6708,
      passcode: "17178486",
      overviewManagementId: "73360",
      image: "./life-equalizer-eoj-jp049.jpg",
      text: "お互いのライフポイントに８０００ポイント以上の差があった場合に発動する事ができる。お互いのライフポイントは３０００になる。",
      sets: [
        ["2006-02-16", "EOJ-JP049", "エネミー・オブ・ジャスティス [ ENEMY OF JUSTICE ]", "通常パック", "v1", "eoj", ["R"]],
        ["2007-09-22", "EE04-JP229", "EXPERT EDITION Volume 4", "再録・特別パック", "v1", "ee04", ["R"]]
      ],
      limit: "無制限",
      overview: `■お互いのLPを３０００にする効果
▷お互いのLPの差が８０００以上の場合に発動できる。自分と相手のどちらのLPが多くてもよい。
▷ダメージステップには発動できない。発動コストはなく、対象を取らない。
▷発動後にLPの差が８０００未満になっても、お互いのLPを３０００にする。
▷この効果でLPが減ってもダメージを受けた扱いにはならず、LPが増えても回復した扱いにはならない。
${example}`
    },
    {
      name: explosion,
      en: "Magical Explosion",
      cid: 6444,
      passcode: "32723153",
      overviewManagementId: "28265",
      image: "./magical-explosion-crv-jp055.jpg",
      text: "自分の手札が０枚の時に発動する事ができる。自分の墓地に存在する魔法カードの枚数×２００ポイントダメージを相手ライフに与える。",
      sets: [
        ["2005-05-26", "CRV-JP055", "サイバネティック・レボリューション [ CYBERNETIC REVOLUTION ]", "通常パック", "v1", "crv", ["R"]],
        ["2007-09-22", "EE04-JP055", "EXPERT EDITION Volume 4", "再録・特別パック", "v1", "ee04", ["N"]]
      ],
      limit: "制限",
      overview: `■自分の墓地の魔法カードの枚数に応じて相手にダメージを与える効果
▷自分の手札が０枚の時に発動できる。自分の墓地に魔法カードが１枚も存在しない場合は発動できない。
▷ダメージステップには発動できない。発動コストはなく、対象を取らない。
▷発動後に自分の手札が増えても、効果を処理する。
▷効果処理時に自分の墓地に存在する魔法カードの枚数×２００ダメージを相手に与える。
▷例えば、発動時に１５枚あった魔法カードが処理時に１４枚に減っていれば、相手に与えるダメージは２８００になる。
${example}`
    }
  ];

  for (const {name, en, cid, passcode, overviewManagementId, image, text, sets, limit, overview} of entries) {
    if (window.RULINGS.some(item => item.name === name || item.overviewManagementId === overviewManagementId)
        || window.GBCardRecords[name]) {
      throw new Error("Duplicate card or ID: " + name);
    }
    window.GBCardRecords[name] = [{
      name, en, cid, passcode,
      stats: {type: "trap", kind: "通常罠", historicalCategory: "通常罠"},
      limits: [limit, limit, limit],
      texts: {v1: text}, sets, image: 0, selected: 0
    }];
    window.CARD_READINGS[name] = name;
    window.CARD_TITLE_READINGS[name] = name;
    window.CARD_TITLE_RUBY[name] = [[name]];
    window.RULINGS.push({
      name, reading: name, type: "trap", trapType: "通常罠",
      environments: ["1103", "1209", "1402"],
      basicHeading: "基本情報", overviewManagementId, damageStepGuide: false,
      specialTags: [], monsterTags: [], image, overview, qa: []
    });
  }
})();
