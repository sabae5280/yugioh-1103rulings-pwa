// v527 《ならず者傭兵部隊》と《強欲な瓶》の追加
(() => {
  "use strict";
  const entries = [
    [
      {
        "name": "ならず者傭兵部隊",
        "reading": "ならずものようへいぶたい",
        "type": "monster",
        "monsterTags": [
          "効果モンスター"
        ],
        "specialTags": [],
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./card-be2-jp143.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "95944",
        "overview": "■フィールドのモンスター1体を破壊する効果\n▷自分のメインフェイズにモンスターゾーンで発動できる起動効果。\n▷発動時にコストとしてこのカード自身をリリースし、自分または相手フィールドのモンスター1体を対象に取る。裏側守備表示のモンスターも対象にできる。\n▷フィールドにこのカード以外のモンスターが存在しない場合、発動できない。\n▷対象のモンスターを破壊する。",
        "damageStepGuide": false,
        "qa": [],
        "hideEmptyQa": true,
        "attribute": "地属性",
        "race": "戦士族",
        "level": 4,
        "defense": 1000,
        "attack": 1000,
        "cardClass": "effect"
      },
      {
        "name": "ならず者傭兵部隊",
        "en": "Exiled Force",
        "cid": 5323,
        "passcode": "74131780",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "地属性",
          "race": "戦士族",
          "level": 4,
          "defense": 1000,
          "atk": 1000
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードを生け贄に捧げる。フィールド上のモンスター１体を破壊する。",
          "v2": "このカードをリリースして発動する。フィールド上に存在するモンスター１体を破壊する。",
          "v3": "このカードをリリースして発動する。フィールド上に存在するモンスター１体を選択して破壊する。",
          "v4": "このカードをリリースして発動できる。フィールド上のモンスター１体を選択して破壊する。"
        },
        "sets": [
          [
            "2001-09-20",
            "SC-23",
            "Struggle of Chaos － 闇を制する者 －",
            "通常パック",
            "v1",
            "sc",
            [
              "N"
            ]
          ],
          [
            "2003-04-24",
            "DL5-022",
            "DUELIST LEGACY Volume 5",
            "再録・特別パック",
            "v1",
            "dl5",
            [
              "R"
            ]
          ],
          [
            "2003-08-07",
            "SJ2-014",
            "ストラクチャーデッキ － 城之内編 － Volume 2",
            "構築済みデッキ",
            "v1",
            "sj2",
            [
              "N"
            ]
          ],
          [
            "2004-12-09",
            "BE2-JP143",
            "BEGINNER'S EDITION 2",
            "再録・特別パック",
            "v1",
            "be2",
            [
              "N"
            ]
          ],
          [
            "2005-06-16",
            "SD5-JP010",
            "ストラクチャーデッキ － 戦士の伝説 －",
            "構築済みデッキ",
            "v1",
            "sd5",
            [
              "N"
            ]
          ],
          [
            "2008-03-15",
            "YSD3-JP019",
            "STARTER DECK 2008",
            "構築済みデッキ",
            "v2",
            "ysd3",
            [
              "N"
            ]
          ],
          [
            "2009-06-20",
            "SD17-JP011",
            "ストラクチャーデッキ － ウォリアーズ・ストライク －",
            "構築済みデッキ",
            "v2",
            "sd17",
            [
              "N"
            ]
          ],
          [
            "2010-01-23",
            "GS02-JP007",
            "GOLD SERIES 2010",
            "再録・特別パック",
            "v2",
            "gs02",
            [
              "N",
              "GR"
            ]
          ],
          [
            "2011-08-13",
            "BE02-JP114",
            "BEGINNER'S EDITION 2 [ 2011 ]",
            "再録・特別パック",
            "v3",
            "be02",
            [
              "R"
            ]
          ],
          [
            "2011-11-26",
            "DB12-JP012",
            "デュエリストボックス2012",
            "セット商品",
            "v3",
            "db12",
            [
              "N"
            ]
          ],
          [
            "2012-08-25",
            "GDB1-JP027",
            "THE GOLD BOX",
            "再録・特別パック",
            "v4",
            "gdb1",
            [
              "GR"
            ]
          ]
        ],
        "image": 3,
        "selected": 10
      },
      [
        [
          "ならず"
        ],
        [
          "者",
          "もの"
        ],
        [
          "傭",
          "よう"
        ],
        [
          "兵",
          "へい"
        ],
        [
          "部",
          "ぶ"
        ],
        [
          "隊",
          "たい"
        ]
      ]
    ],
    [
      {
        "name": "強欲な瓶",
        "reading": "ごうよくなかめ",
        "type": "trap",
        "monsterTags": [],
        "specialTags": [],
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./card-be1-jp242.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "47793",
        "overview": "■デッキから1枚ドローする効果\n▷魔法＆罠ゾーンで発動できる通常罠。対象を取らない。\n▷ダメージステップには発動できない。\n▷自分のデッキが0枚の場合、発動できない。\n▷自分はデッキから1枚ドローする。",
        "damageStepGuide": false,
        "qa": [],
        "hideEmptyQa": true,
        "trapType": "通常罠"
      },
      {
        "name": "強欲な瓶",
        "en": "Jar of Greed",
        "cid": 5210,
        "passcode": "83968380",
        "stats": {
          "type": "trap",
          "kind": "通常罠",
          "historicalCategory": "通常罠"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "デッキからカードを１枚ドローする。",
          "v2": "自分のデッキからカードを１枚ドローする。"
        },
        "sets": [
          [
            "2001-04-19",
            "SM-46",
            "Spell Of Mask － 仮面の呪縛 －",
            "通常パック",
            "v1",
            "sm",
            [
              "N"
            ]
          ],
          [
            "2002-03-21",
            "PE-39",
            "ストラクチャーデッキ － ペガサス・J・クロフォード編 －",
            "構築済みデッキ",
            "v1",
            "pe",
            [
              "N"
            ]
          ],
          [
            "2002-12-12",
            "DL3-083",
            "DUELIST LEGACY Volume 3",
            "再録・特別パック",
            "v2",
            "dl3",
            [
              "R"
            ]
          ],
          [
            "2003-08-07",
            "SJ2-054",
            "ストラクチャーデッキ － 城之内編 － Volume 2",
            "構築済みデッキ",
            "v2",
            "sj2",
            [
              "N"
            ]
          ],
          [
            "2004-03-01",
            "PC3-005",
            "2004/03 プロモーションカード",
            "大会・配布・プロモ",
            "v2",
            "pc3",
            [
              "N",
              "P"
            ]
          ],
          [
            "2004-06-24",
            "BE1-JP242",
            "BEGINNER'S EDITION 1",
            "再録・特別パック",
            "v2",
            "be1",
            [
              "R"
            ]
          ],
          [
            "2005-01-20",
            "SD3-JP029",
            "ストラクチャーデッキ － 灼熱の大地 －",
            "構築済みデッキ",
            "v2",
            "sd3",
            [
              "N"
            ]
          ],
          [
            "2006-03-23",
            "YSD-JP036",
            "STARTER DECK 2006",
            "構築済みデッキ",
            "v2",
            "ysd",
            [
              "N"
            ]
          ],
          [
            "2007-03-21",
            "YSD2-JP035",
            "STARTER DECK 2007",
            "構築済みデッキ",
            "v2",
            "ysd2",
            [
              "N"
            ]
          ],
          [
            "2011-05-14",
            "BE01-JP201",
            "BEGINNER'S EDITION 1 [ 2011 ]",
            "再録・特別パック",
            "v2",
            "be01",
            [
              "N"
            ]
          ]
        ],
        "image": 5,
        "selected": 9
      },
      [
        [
          "強",
          "ごう"
        ],
        [
          "欲",
          "よく"
        ],
        [
          "な"
        ],
        [
          "瓶",
          "かめ"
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
