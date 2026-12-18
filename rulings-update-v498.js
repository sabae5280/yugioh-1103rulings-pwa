// v498  ３枚のカードを読みによる索引の作成前に登録する。
(() => {
  "use strict";
  const entries = [
    [
      {
        "name": "深海のディーヴァ",
        "reading": "しんかいのディーヴァ",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター",
          "チューナー"
        ],
        "specialTags": [],
        "race": "海竜族",
        "attribute": "水属性",
        "level": 2,
        "attack": 200,
        "defense": 400,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./deep-sea-diva-rgbt-jp035.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "19907",
        "overview": "■デッキから海竜族モンスターを特殊召喚する効果\n▷このカードが召喚に成功した時に、モンスターゾーンで発動できる誘発効果。対象を取らない。\n▷チェーン２以降に発動したカードの効果でこのカードの召喚に成功した場合、タイミングを逃して発動できない。\n▷自分のデッキにレベル３以下の海竜族モンスターが存在しない場合は発動できない。\n▷効果処理時に、自分のデッキからレベル３以下の海竜族モンスター１体を特殊召喚する。",
        "damageStepGuide": false,
        "qa": [],
        "hideEmptyQa": true
      },
      {
        "name": "深海のディーヴァ",
        "en": "Deep Sea Diva",
        "cid": 8187,
        "passcode": "78868119",
        "stats": {
          "type": "monster",
          "kind": "チューナー／効果",
          "historicalCategory": "チューナー",
          "attribute": "水属性",
          "race": "海竜族",
          "level": 2,
          "atk": 200,
          "defense": 400
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが召喚に成功した時、自分のデッキからレベル３以下の海竜族モンスター１体を特殊召喚する事ができる。",
          "v2": "このカードが召喚に成功した時、デッキからレベル３以下の海竜族モンスター１体を特殊召喚できる。"
        },
        "sets": [
          [
            "2009-02-14",
            "RGBT-JP035",
            "レイジング・バトル [ RAGING BATTLE ]",
            "通常パック",
            "v1",
            "rgbt",
            [
              "R"
            ]
          ],
          [
            "2012-06-16",
            "SD23-JP010",
            "ストラクチャーデッキ － 海皇の咆哮 －",
            "構築済みデッキ",
            "v2",
            "sd23",
            [
              "N"
            ]
          ],
          [
            "2012-08-11",
            "DE03-JP133",
            "DUELIST EDITION Volume 3",
            "再録・特別パック",
            "v2",
            "de03",
            [
              "R"
            ]
          ]
        ],
        "image": 0,
        "selected": 2
      },
      [
        [
          "深海",
          "しんかい"
        ],
        [
          "のディーヴァ"
        ]
      ]
    ],
    [
      {
        "name": "エアジャチ",
        "reading": "エアジャチ",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター"
        ],
        "specialTags": [],
        "race": "海竜族",
        "attribute": "風属性",
        "level": 3,
        "attack": 1400,
        "defense": 300,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./airorca-genf-jp021.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "83702",
        "overview": "■相手フィールドのカードを破壊し、自身を一時的に除外する効果\n▷１ターンに１度、自分のメインフェイズにモンスターゾーンで発動できる起動効果。\n▷発動時にコストとして、自分の手札から魚族・海竜族・水族モンスターのいずれか１体を除外する。\n▷相手フィールドの表側表示のカード１枚を対象に取る。\n▷対象のカードを破壊する。その後、このカードを次の自分のスタンバイフェイズまで除外する。破壊と除外は同時に行う扱いではない。\n▷対象のカードを破壊できなかった場合、このカードは除外されない。\n\n■除外時の表示形式とフィールドに戻る処理\n▷このカードは、次の自分のスタンバイフェイズに除外された時と同じ表示形式でフィールドに戻る。\n▷裏側守備表示の場合は裏側表示で除外され、裏側守備表示でフィールドに戻る。\n▷フィールドに戻る処理ではチェーンブロックを作らない。",
        "damageStepGuide": false,
        "qa": [
          {
            "question": "効果処理時に対象のカードがフィールドを離れていた場合、このカードは除外されますか？",
            "answer": "いいえ、除外されません。対象のカードを破壊できなかったため、このカードを除外する処理は行いません。",
            "managementId": "R-498AO001",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "question": "このカードの効果で相手の《E・HERO The シャイニング》を破壊して墓地へ送り、その後、このカードを除外しました。相手は《E・HERO The シャイニング》の回収効果を発動できますか？",
            "answer": "いいえ、発動できません。《E・HERO The シャイニング》が墓地へ送られた後に、このカードを除外する処理が続くため、発動のタイミングを逃します。",
            "managementId": "R-498AO002",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "question": "このカードが相手の《グレイモヤ不発弾》の対象になっています。このカードの効果でその《グレイモヤ不発弾》を破壊した場合、このカードは破壊されますか？それとも除外されますか？",
            "answer": "このカードは破壊され、除外されません。《グレイモヤ不発弾》が破壊された時、対象のモンスターを破壊する処理がチェーンブロックを作らずに直ちに行われます。そのため、このカードは自身を除外する処理の前に破壊されます。",
            "managementId": "R-498AO003",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "question": "このカードの効果にチェーンして《王宮の鉄壁》が発動した場合、どう処理しますか？",
            "answer": "対象のカードは破壊します。《王宮の鉄壁》の効果でカードを除外できないため、このカードはフィールドに残ります。",
            "managementId": "R-498AO004",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "question": "このカードの効果にチェーンして《月の書》が発動し、このカードが裏側守備表示になった場合、どう処理しますか？",
            "answer": "対象のカードを破壊した後、このカードを裏側表示で除外します。次の自分のスタンバイフェイズに、このカードは裏側守備表示でフィールドに戻ります。",
            "managementId": "R-498AO005",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          },
          {
            "question": "自身の効果で除外されたこのカードが次の自分のスタンバイフェイズにフィールドに戻る際、チェーンブロックは作られますか？",
            "answer": "いいえ、チェーンブロックは作られません。",
            "managementId": "R-498AO006",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          }
        ],
        "related": [
          "E・HERO The シャイニング",
          "王宮の鉄壁",
          "月の書"
        ]
      },
      {
        "name": "エアジャチ",
        "en": "Airorca",
        "cid": 9638,
        "passcode": "84747429",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "風属性",
          "race": "海竜族",
          "level": 3,
          "atk": 1400,
          "defense": 300
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "１ターンに１度、手札から魚族・海竜族・水族モンスター１体をゲームから除外する事で、相手フィールド上に表側表示で存在するカード１枚を選択して破壊する。その後、このカードを次の自分のスタンバイフェイズ時までゲームから除外する。"
        },
        "sets": [
          [
            "2011-04-16",
            "GENF-JP021",
            "ジェネレーション・フォース [ GENERATION FORCE ]",
            "通常パック",
            "v1",
            "genf",
            [
              "R"
            ]
          ]
        ],
        "image": 0,
        "selected": 0
      },
      [
        [
          "エアジャチ"
        ]
      ]
    ],
    [
      {
        "name": "レプティレス・ヴァースキ",
        "reading": "レプティレス・ヴァースキ",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "特殊召喚",
          "効果モンスター"
        ],
        "specialTags": [
          "【レプティレス】"
        ],
        "race": "爬虫類族",
        "attribute": "闇属性",
        "level": 8,
        "attack": 2600,
        "defense": 0,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./reptilianne-vaskii-abpf-jp018.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "47737",
        "overview": "■特殊召喚の条件・手順\n▷このカードは通常召喚できない。\n▷自分・相手のモンスターゾーンに表側表示で存在する攻撃力０のモンスターを合計２体リリースした場合のみ、手札から特殊召喚できる。\n▷自分または相手のフィールドから２体ともリリースすることも、お互いのフィールドから１体ずつリリースすることもできる。\n▷この特殊召喚の手順は効果として扱わず、チェーンブロックを作らない。\n▷リリースと特殊召喚は同時に行わない。\n▷この手順で特殊召喚した後に墓地へ送られた場合でも、《死者蘇生》等の効果で墓地から特殊召喚できない。\n\n■相手の表側表示モンスター１体を破壊する効果\n▷１ターンに１度、自分のメインフェイズにモンスターゾーンで発動できる起動効果。\n▷相手のモンスターゾーンの表側表示モンスター１体を対象に取り、そのモンスターを破壊する。\n\n■フィールドに存在できる枚数を制限する効果\n▷《レプティレス・ヴァースキ》は、自分・相手フィールドを合わせて１体しか表側表示で存在できない。\n▷起動効果・誘発効果・誘発即時効果・永続効果のいずれにも分類されない効果。",
        "damageStepGuide": false,
        "qa": [
          {
            "question": "このカードを特殊召喚するために、元々の攻撃力が０の自分フィールドの裏側守備表示モンスターをリリースできますか？",
            "answer": "いいえ、リリースできません。自分フィールドのモンスターであっても、表側表示で攻撃力が０のモンスターに限られます。",
            "managementId": "R-498RV001",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          }
        ],
        "related": [
          "死者蘇生"
        ]
      },
      {
        "name": "レプティレス・ヴァースキ",
        "en": "Reptilianne Vaskii",
        "cid": 8629,
        "passcode": "16886617",
        "stats": {
          "type": "monster",
          "kind": "特殊召喚／効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "爬虫類族",
          "level": 8,
          "atk": 2600,
          "defense": 0
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは通常召喚できない。\n自分または相手フィールド上に表側表示で存在する攻撃力０のモンスター２体をリリースした場合のみ特殊召喚する事ができる。\n１ターンに１度、相手フィールド上に表側表示で存在するモンスター１体を選択して破壊する事ができる。\n「レプティレス・ヴァースキ」はフィールド上に１体しか表側表示で存在できない。",
          "v2": "このカードは通常召喚できない。\n自分・相手フィールド上の攻撃力０のモンスター２体をリリースした場合のみ特殊召喚できる。\n１ターンに１度、相手フィールド上に表側表示で存在するモンスター１体を選択して破壊できる。\n「レプティレス・ヴァースキ」はフィールド上に１体しか表側表示で存在できない。"
        },
        "sets": [
          [
            "2009-11-14",
            "ABPF-JP018",
            "アブソリュート・パワーフォース [ ABSOLUTE POWERFORCE ]",
            "通常パック",
            "v1",
            "abpf",
            [
              "SR"
            ]
          ],
          [
            "2012-08-11",
            "DE04-JP092",
            "DUELIST EDITION Volume 4",
            "再録・特別パック",
            "v2",
            "de04",
            [
              "N"
            ]
          ]
        ],
        "image": 0,
        "selected": 1
      },
      [
        [
          "レプティレス・ヴァースキ"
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
