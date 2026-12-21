// v535 《異次元の一角戦士》の追加
(() => {
  "use strict";
  const entries = [
    [
      {
        "name": "異次元の一角戦士",
        "reading": "いじげんのユニコーンナイト",
        "type": "monster",
        "monsterTags": [
          "効果モンスター",
          "特殊召喚"
        ],
        "specialTags": [],
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./card-drev-jp011.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "73513",
        "overview": "■特殊召喚の手順\n▷このカードは通常召喚できない。\n▷相手フィールドにモンスターが存在し、自分フィールドに表側表示のチューナーが存在する場合に、手札から特殊召喚できる。\n▷この特殊召喚の手順は効果として扱わず、チェーンブロックを作らない。\n▷この手順で特殊召喚に成功した後、墓地へ送られた場合は、《死者蘇生》等の効果で特殊召喚できる。\n\n■通常召喚の制限\n▷効果として扱わない。既に通常召喚を行ったターンには、このカードを特殊召喚できない。また、このカードを特殊召喚したターンには通常召喚できない。\n▷モンスターの通常のセットも通常召喚に含まれる。\n▷自身の手順で特殊召喚する場合だけでなく、《死者蘇生》等の他のカードの効果で特殊召喚する場合も同様。\n▷自身の手順による特殊召喚を《神の宣告》等で無効にされた場合も、そのターンは通常召喚できない。\n\n■除外されているモンスターを特殊召喚する効果\n▷自身の手順で手札から特殊召喚に成功した時に、モンスターゾーンで発動できる誘発効果。\n▷除外されている自分のチューナー以外のレベル３以下のモンスター１体を対象に取る。\n▷対象のモンスターを特殊召喚し、そのモンスターの効果を無効にする。\n▷《死者蘇生》等の他のカードの効果で特殊召喚された場合は発動できない。",
        "damageStepGuide": false,
        "qa": [
          {
            "managementId": "R-WYXT7JP4",
            "question": "正規の手順で特殊召喚した後、墓地へ送られたこのカードを《死者蘇生》等の効果で特殊召喚できますか？",
            "answer": "はい、できます。\n\nただし、この場合も通常召喚の制限が適用されます。",
            "environments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "managementId": "R-X47ME5DP",
            "question": "正規の手順で特殊召喚されずに墓地へ送られたこのカードを《死者蘇生》等の効果で特殊召喚できますか？",
            "answer": "いいえ、できません。\n\n正規の手順で特殊召喚に成功しておらず、蘇生制限を満たしていないためです。",
            "environments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "managementId": "R-6EJ3ZQ72",
            "question": "このカード自身の手順による特殊召喚を《神の宣告》等で無効にされた場合、そのターンに通常召喚できますか？",
            "answer": "いいえ、できません。\n\n特殊召喚を無効にされた場合でも、通常召喚の制限は適用されます。",
            "environments": [
              "1103",
              "1209",
              "1402"
            ]
          }
        ],
        "attribute": "光属性",
        "race": "戦士族",
        "level": 4,
        "defense": 900,
        "attack": 1800,
        "cardClass": "effect",
        "summonRule": false
      },
      {
        "name": "異次元の一角戦士",
        "en": "D.D. Unicorn Knight",
        "cid": 8942,
        "passcode": "95291684",
        "stats": {
          "type": "monster",
          "kind": "特殊召喚／効果",
          "historicalCategory": "効果",
          "attribute": "光属性",
          "race": "戦士族",
          "level": 4,
          "defense": 900,
          "atk": 1800
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは通常召喚できず、このカードを特殊召喚するターン自分は通常召喚できない。\nこのカードは相手フィールド上にモンスターが存在し、自分フィールド上にチューナーが表側表示で存在する場合に特殊召喚する事ができる。\nこの方法で特殊召喚に成功した時、ゲームから除外されているチューナー以外のレベル３以下の自分のモンスター１体を選択して特殊召喚する事ができる。この効果で特殊召喚したモンスターの効果は無効化される。"
        },
        "sets": [
          [
            "2010-04-17",
            "DREV-JP011",
            "デュエリスト・レボリューション [ DUELIST REVOLUTION ]",
            "通常パック",
            "v1",
            "drev",
            [
              "R"
            ]
          ]
        ],
        "selected": 0,
        "image": 0
      },
      [
        [
          "異次元",
          "いじげん"
        ],
        [
          "の"
        ],
        [
          "一角戦士",
          "ユニコーンナイト"
        ]
      ]
    ]
  ];
  for (const [card, record, ruby] of entries) {
    const { name, reading } = card;
    if (window.RULINGS.some(item => item.name === name) || window.GBCardRecords[name]) {
      throw new Error("Duplicate card: " + name);
    }
    window.GBCardRecords[name] = [record];
    window.CARD_READINGS[name] = reading;
    window.CARD_TITLE_READINGS[name] = ruby.map(([part, kana]) => kana || part).join("");
    window.CARD_TITLE_RUBY[name] = ruby;
    window.RULINGS.push(card);
  }

})();
