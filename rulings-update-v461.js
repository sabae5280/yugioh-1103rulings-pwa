// 1103・高等儀式術（STON-JP045）
(() => {
  "use strict";
  const entries = [
    [
      {
        "name": "高等儀式術",
        "reading": "こうとうぎしきじゅつ",
        "type": "spell",
        "environments": [
          "1103"
        ],
        "basicHeading": "基本情報",
        "overviewManagementId": "46101",
        "damageStepGuide": false,
        "specialTags": [],
        "spellType": "儀式魔法",
        "overview": "■通常モンスターをデッキから墓地へ送り、儀式召喚する効果\n▷対象を取らない効果。\n▷儀式召喚するモンスターとレベルの合計が同じになるように、自分のデッキから通常モンスターを墓地へ送る。\n▷レベルの合計が儀式召喚するモンスターのレベルを超えるように墓地へ送ることはできない。\n▷手札・フィールドの通常モンスターを使用することはできない。",
        "qa": [
          {
            "managementId": "R-461AR001",
            "question": "このカードの効果で、手札の通常モンスターを墓地へ送ることはできますか？",
            "answer": "いいえ、できません。\n\nこのカードの効果で墓地へ送ることができるのは、自分のデッキの通常モンスターだけです。",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103"
            ]
          },
          {
            "managementId": "R-461AR002",
            "question": "このカードの効果で、デッキからレベル２とレベル４の通常モンスターを１体ずつ墓地へ送り、手札のレベル６の儀式モンスターを特殊召喚できますか？",
            "answer": "はい、特殊召喚できます。\n\n墓地へ送る通常モンスターのレベルの合計が６となり、儀式召喚するモンスターのレベルと同じになるためです。",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103"
            ]
          },
          {
            "managementId": "R-461AR003",
            "question": "このカードの効果で、デッキからレベル４の通常モンスター２体を墓地へ送り、手札のレベル６の儀式モンスターを特殊召喚できますか？",
            "answer": "いいえ、特殊召喚できません。\n\n墓地へ送る通常モンスターのレベルの合計が８となり、儀式召喚するモンスターのレベルを超えてしまうためです。",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103"
            ]
          }
        ],
        "image": "./advanced-ritual-art-ston-jp045.webp"
      },
      {
        "name": "高等儀式術",
        "en": "Advanced Ritual Art",
        "cid": 6996,
        "passcode": "46052429",
        "stats": {
          "type": "spell",
          "kind": "儀式魔法",
          "historicalCategory": "儀式魔法"
        },
        "limits": [
          "制限",
          "制限",
          "無制限"
        ],
        "texts": {
          "v1": "手札の儀式モンスター１体を選択し、そのカードとレベルの合計が同じになるように自分のデッキから通常モンスターを選択して墓地に送る。選択した儀式モンスター１体を特殊召喚する。",
          "v2": "手札の儀式モンスター１体を選択し、そのカードとレベルの合計が同じになるように自分のデッキから通常モンスターを墓地へ送る。選択した儀式モンスター１体を特殊召喚する。",
          "v3": "手札の儀式モンスター１体を選び、そのカードとレベルの合計が同じになるようにデッキから通常モンスターを墓地へ送る。その後、選んだ儀式モンスター１体を特殊召喚する。"
        },
        "sets": [
          [
            "2006-11-16",
            "STON-JP045",
            "ストライク・オブ・ネオス [ STRIKE OF NEOS ]",
            "通常パック",
            "v1",
            "ston",
            [
              "N"
            ]
          ],
          [
            "2006-11-16",
            "STON-JP045",
            "ベンダー版 STRIKE OF NEOS [ ストライク・オブ・ネオス ]",
            "通常パック",
            "v1",
            "ston",
            [
              "N"
            ]
          ],
          [
            "2010-12-01",
            "DT11-JP042",
            "デュエルターミナル 「オメガの裁き！！」",
            "デュエルターミナル",
            "v2",
            "dt11",
            [
              "N"
            ]
          ],
          [
            "2012-05-12",
            "DE01-JP102",
            "DUELIST EDITION Volume 1",
            "再録・特別パック",
            "v3",
            "de01",
            [
              "UR"
            ]
          ]
        ],
        "selected": 0,
        "image": 0
      },
      [
        [
          "高等",
          "こうとう"
        ],
        [
          "儀式術",
          "ぎしきじゅつ"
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
    window.CARD_TITLE_READINGS[name] = reading;
    window.CARD_TITLE_RUBY[name] = ruby;
    window.RULINGS.push(card);
  }
})();
