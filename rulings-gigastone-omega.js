// RGBT-JP032 の掲載版。
(() => {
  "use strict";
  const entries = [
    [
      {
        "name": "ギガストーン・オメガ",
        "reading": "ギガストーン・オメガ",
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "specialTags": [],
        "image": "./gigastone-omega-rgbt-jp032.jpg",
        "damageStepGuide": true,
        "basicHeading": "基本情報",
        "overview": "■手札からの特殊召喚手順\n▷このカードは通常召喚できない。\n▷自分の墓地から地属性モンスター２体を除外し、手札から特殊召喚する。\n▷墓地のモンスターを除外するのは特殊召喚の手順であり、モンスター効果として扱わない。この特殊召喚はチェーンブロックを作らない。\n▷墓地のモンスターを除外する処理と、このカードの特殊召喚は同時に行われない。\n▷正規の手順で特殊召喚に成功した後、墓地へ送られている場合は、《死者蘇生》等の効果で特殊召喚できる。\n\n■相手フィールドの魔法・罠カードを全て破壊する効果\n▷墓地で発動する誘発効果。対象を取らない。\n▷自分フィールドに表側表示で存在するこのカードが、カードの効果によって墓地へ送られた時に、必ず発動する。\n▷ダメージステップ中でも発動する。\n▷効果処理時に、相手フィールドの魔法・罠カードを全て破壊する。セットされている魔法・罠カードも破壊する。\n▷裏側守備表示のまま墓地へ送られた場合は発動しない。\n▷装備カード扱いで表側表示で存在する場合も、カードの効果によって墓地へ送られた場合は発動する。",
        "qa": [
          {
            "managementId": "R-2581AD36",
            "question": "裏側守備表示のこのカードが《ミスティック・ソードマン ＬＶ２》の効果によって、裏側守備表示のまま破壊され墓地へ送られました。\n\nこの場合、相手フィールドの魔法・罠カードを全て破壊する効果は発動しますか？",
            "answer": "いいえ、発動しません。\n\nこのカードがフィールドに表側表示で存在している状態で、カードの効果によって墓地へ送られる必要があるためです。",
            "environments": [
              "1103",
              "1209",
              "1402"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "managementId": "R-BAF7ABE5",
            "question": "装備カード扱いで自分の魔法＆罠ゾーンに表側表示で存在するこのカードが、カードの効果によって墓地へ送られた場合、相手フィールドの魔法・罠カードを全て破壊する効果は発動しますか？",
            "answer": "はい、発動します。\n\n装備カード扱いであっても、自分フィールドに表側表示で存在するこのカードが、カードの効果によって墓地へ送られているためです。",
            "environments": [
              "1103",
              "1209",
              "1402"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          }
        ],
        "overviewManagementId": "21303",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター",
          "特殊召喚"
        ],
        "race": "岩石族",
        "attribute": "地属性",
        "level": 5,
        "attack": 1000,
        "defense": 2300
      },
      {
        "name": "ギガストーン・オメガ",
        "en": "Gigastone Omega",
        "cid": 8184,
        "passcode": "79080761",
        "stats": {
          "type": "monster",
          "kind": "特殊召喚／効果",
          "historicalCategory": "効果",
          "attribute": "地属性",
          "race": "岩石族",
          "level": 5,
          "atk": 1000,
          "defense": 2300
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは通常召喚できない。\n自分の墓地に存在する地属性モンスター２体をゲームから除外した場合に特殊召喚する事ができる。\n自分フィールド上に表側表示で存在するこのカードが、カードの効果によって墓地へ送られた時、相手フィールド上に存在する魔法・罠カードを全て破壊する。"
        },
        "selected": 0,
        "sets": [
          [
            "2009-02-14",
            "RGBT-JP032",
            "レイジング・バトル [ RAGING BATTLE ]",
            "通常パック",
            "v1",
            "rgbt",
            [
              "N"
            ]
          ]
        ],
        "image": 0
      },
      [
        [
          "ギガストーン・オメガ"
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
