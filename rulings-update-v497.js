// v497  ８枚のカードを登録。カードの読みによる索引作成前に追加する。
(() => {
  "use strict";
  const entries = [
    [
      {
        "name": "UFOタートル",
        "reading": "ユーフォータートル",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター"
        ],
        "specialTags": [],
        "race": "機械族",
        "attribute": "炎属性",
        "level": 4,
        "attack": 1400,
        "defense": 1200,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./ufo-turtle-be1-jp047.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "58106",
        "overview": "■デッキから攻撃力１５００以下の炎属性モンスターを特殊召喚する効果\n▷墓地で発動する誘発効果。対象を取らない。\n▷このカードが戦闘で破壊され墓地へ送られた[DS表⑥ダメージステップ終了時]に発動できる。\n▷効果処理時に、自分のデッキから攻撃力１５００以下の炎属性モンスター１体を選び、表側攻撃表示で特殊召喚する。\n▷同名カードを特殊召喚することもできる。\n▷相手フィールドで戦闘によって破壊され、自分の墓地へ送られた場合も、自分がこの効果を発動できる。\n▷戦闘で破壊されても、墓地へ送られずに除外された場合は発動できない。",
        "damageStepGuide": true,
        "qa": [],
        "hideEmptyQa": true
      },
      {
        "name": "UFOタートル",
        "en": "UFO Turtle",
        "cid": 4917,
        "passcode": "60806437",
        "stats": {
          "type": "monster",
          "atk": 1400,
          "kind": "効果",
          "historicalCategory": "効果",
          "race": "機械族",
          "attribute": "炎属性",
          "level": 4,
          "defense": 1200
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが戦闘によって墓地へ送られた時、デッキから攻撃力１５００以下の炎属性モンスター１体をフィールド上に召喚（表向き攻撃表示。レベル５以上でも生け贄不要）してもよい。その後デッキをシャッフルする。",
          "v2": "このカードが戦闘によって墓地へ送られた時、デッキから攻撃力１５００以下の炎属性モンスター１体を自分のフィールド上に表側攻撃表示で特殊召喚する事ができる。その後デッキをシャッフルする。",
          "v3": "このカードが戦闘によって破壊され墓地へ送られた時、自分のデッキから攻撃力１５００以下の炎属性モンスター１体を自分フィールド上に表側攻撃表示で特殊召喚する事ができる。",
          "v4": "このカードが戦闘によって破壊され墓地へ送られた時、デッキから攻撃力１５００以下の炎属性モンスター１体を表側攻撃表示で特殊召喚できる。"
        },
        "sets": [
          [
            "2000-07-13",
            "PS-30",
            "Pharaoh's Servant － ファラオのしもべ －",
            "通常パック",
            "v1",
            "ps",
            [
              "N"
            ]
          ],
          [
            "2002-06-20",
            "DL1-065",
            "DUELIST LEGACY Volume 1",
            "再録・特別パック",
            "v2",
            "dl1",
            [
              "N"
            ]
          ],
          [
            "2004-06-24",
            "BE1-JP047",
            "BEGINNER'S EDITION 1",
            "再録・特別パック",
            "v2",
            "be1",
            [
              "N"
            ]
          ],
          [
            "2005-01-20",
            "SD3-JP004",
            "ストラクチャーデッキ － 灼熱の大地 －",
            "構築済みデッキ",
            "v2",
            "sd3",
            [
              "N"
            ]
          ],
          [
            "2008-03-15",
            "YSD3-JP016",
            "STARTER DECK 2008",
            "構築済みデッキ",
            "v3",
            "ysd3",
            [
              "N"
            ]
          ],
          [
            "2011-05-14",
            "BE01-JP042",
            "BEGINNER'S EDITION 1 [ 2011 ]",
            "再録・特別パック",
            "v3",
            "be01",
            [
              "N"
            ]
          ],
          [
            "2012-12-08",
            "SD24-JP021",
            "ストラクチャーデッキ － 炎王の急襲 －",
            "構築済みデッキ",
            "v4",
            "sd24",
            [
              "N"
            ]
          ]
        ],
        "image": 2,
        "selected": 6
      },
      [
        [
          "UFO",
          "ユーフォー"
        ],
        [
          "タートル"
        ]
      ]
    ],
    [
      {
        "name": "ラヴァル炎樹海の妖女",
        "reading": "ラヴァルえんじゅかいのようじょ",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター",
          "チューナー"
        ],
        "specialTags": [
          "【ラヴァル】"
        ],
        "race": "炎族",
        "attribute": "炎属性",
        "level": 2,
        "attack": 300,
        "defense": 200,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./laval-forest-sprite-dtc3-jp071.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "36258",
        "overview": "■自分の「ラヴァル」モンスターの攻撃力をアップする効果\n▷このカードがフィールドから墓地へ送られた時に、墓地で必ず発動する誘発効果。対象を取らない。\n▷ダメージステップでも発動する。戦闘で破壊されて墓地へ送られた場合は、[DS表⑥ダメージステップ終了時]に発動する。\n▷効果処理時に自分のモンスターゾーンに表側表示で存在する全ての「ラヴァル」モンスターの攻撃力は、エンドフェイズ時まで、自分の墓地の「ラヴァル」モンスターの数×２００ポイントアップする。\n▷効果適用後に召喚・特殊召喚された「ラヴァル」モンスターには適用されない。\n▷このカードが墓地へ送られた後、効果の発動前に別の場所へ移動した場合の処理は、【墓地に送られた場合に発動する強制効果】を参照。",
        "damageStepGuide": true,
        "qa": [],
        "hideEmptyQa": true,
        "related": [
          "【墓地に送られた場合に発動する強制効果】"
        ]
      },
      {
        "name": "ラヴァル炎樹海の妖女",
        "en": "Laval Forest Sprite",
        "cid": 8903,
        "passcode": "15169262",
        "stats": {
          "type": "monster",
          "kind": "チューナー／効果",
          "historicalCategory": "チューナー",
          "attribute": "炎属性",
          "race": "炎族",
          "level": 2,
          "atk": 300,
          "defense": 200
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードがフィールド上から墓地へ送られた時、自分フィールド上の全ての「ラヴァル」と名のついたモンスターの攻撃力はエンドフェイズ時まで、自分の墓地の「ラヴァル」と名のついたモンスターの数×２００ポイントアップする。"
        },
        "sets": [
          [
            "2010-04-27",
            "DT09-JP026",
            "デュエルターミナル 「ヴァイロン降臨！！」",
            "デュエルターミナル",
            "v1",
            "dt09",
            [
              "N"
            ]
          ],
          [
            "2012-11-06",
            "DTC3-JP071",
            "デュエルターミナル クロニクルⅢ 「破滅の章」",
            "デュエルターミナル",
            "v1",
            "dtc3",
            [
              "N"
            ]
          ]
        ],
        "image": 1,
        "selected": 1
      },
      [
        [
          "ラヴァル"
        ],
        [
          "炎樹海",
          "えんじゅかい"
        ],
        [
          "の"
        ],
        [
          "妖女",
          "ようじょ"
        ]
      ]
    ],
    [
      {
        "name": "ラヴァルの炎車回し",
        "reading": "ラヴァルのえんしゃまわし",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター"
        ],
        "specialTags": [
          "【ラヴァル】"
        ],
        "race": "炎族",
        "attribute": "炎属性",
        "level": 3,
        "attack": 300,
        "defense": 400,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./laval-miller-dtc3-jp067.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "74346",
        "overview": "■デッキから「ラヴァル」モンスター２体を墓地へ送る効果\n▷墓地で発動する任意の誘発効果。対象を取らない。\n▷このカードが戦闘で破壊され墓地へ送られた[DS表⑥ダメージステップ終了時]に発動できる。\n▷自分のデッキに「ラヴァル」モンスターが２体以上存在しない場合は発動できない。\n▷効果処理時に、自分のデッキから「ラヴァル」モンスター２体を選んで墓地へ送る。\n▷このカードが相手のモンスターゾーンで戦闘によって破壊され、自分の墓地へ送られた場合も、元々の持ち主である自分がこの効果を発動できる。",
        "damageStepGuide": true,
        "qa": [],
        "hideEmptyQa": true
      },
      {
        "name": "ラヴァルの炎車回し",
        "en": "Laval Miller",
        "cid": 8899,
        "passcode": "89893715",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "炎属性",
          "race": "炎族",
          "level": 3,
          "atk": 300,
          "defense": 400
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが戦闘によって破壊され墓地へ送られた時、デッキから「ラヴァル」と名のついたモンスター２体を墓地へ送る事ができる。"
        },
        "sets": [
          [
            "2010-04-27",
            "DT09-JP022",
            "デュエルターミナル 「ヴァイロン降臨！！」",
            "デュエルターミナル",
            "v1",
            "dt09",
            [
              "R"
            ]
          ],
          [
            "2012-11-06",
            "DTC3-JP067",
            "デュエルターミナル クロニクルⅢ 「破滅の章」",
            "デュエルターミナル",
            "v1",
            "dtc3",
            [
              "R"
            ]
          ]
        ],
        "image": 1,
        "selected": 1
      },
      [
        [
          "ラヴァルの"
        ],
        [
          "炎車",
          "えんしゃ"
        ],
        [
          "回",
          "まわ"
        ],
        [
          "し"
        ]
      ]
    ],
    [
      {
        "name": "浮上",
        "reading": "ふじょう",
        "type": "spell",
        "spellType": "通常魔法",
        "monsterTags": [],
        "specialTags": [],
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./surface-genf-jp049.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "51856",
        "overview": "■自分の墓地のモンスター１体を特殊召喚する効果\n▷自分の墓地のレベル３以下の魚族・海竜族・水族モンスター１体を対象に取る。\n▷効果処理時に、対象のモンスターを自分フィールドに表側守備表示で特殊召喚する。",
        "damageStepGuide": false,
        "qa": [],
        "hideEmptyQa": true
      },
      {
        "name": "浮上",
        "en": "Surface",
        "cid": 9666,
        "passcode": "33057951",
        "stats": {
          "type": "spell",
          "kind": "通常魔法",
          "historicalCategory": "通常魔法"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "自分の墓地に存在するレベル３以下の魚族・海竜族・水族モンスター１体を選択して発動する。選択したモンスターを自分フィールド上に表側守備表示で特殊召喚する。",
          "v2": "自分の墓地のレベル３以下の魚族・海竜族・水族モンスター１体を選択して発動できる。選択したモンスターを表側守備表示で特殊召喚する。"
        },
        "sets": [
          [
            "2011-04-16",
            "GENF-JP049",
            "ジェネレーション・フォース [ GENERATION FORCE ]",
            "通常パック",
            "v1",
            "genf",
            [
              "R"
            ]
          ],
          [
            "2012-06-16",
            "SD23-JP027",
            "ストラクチャーデッキ － 海皇の咆哮 －",
            "構築済みデッキ",
            "v2",
            "sd23",
            [
              "N"
            ]
          ],
          [
            "2013-10-19",
            "DP15-JP025",
            "デュエリストパック － 神代兄妹編 －",
            "デュエリストパック",
            "v2",
            "dp15",
            [
              "N",
              "P"
            ]
          ]
        ],
        "image": 0,
        "selected": 2
      },
      [
        [
          "浮上",
          "ふじょう"
        ]
      ]
    ],
    [
      {
        "name": "重爆撃禽 ボム・フェネクス",
        "reading": "じゅうばくげきん ボム・フェネクス",
        "type": "monster",
        "cardClass": "fusion",
        "monsterTags": [
          "融合",
          "効果モンスター"
        ],
        "specialTags": [],
        "race": "炎族",
        "attribute": "炎属性",
        "level": 8,
        "attack": 2800,
        "defense": 2300,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./blaze-fenix-pp13-jp004.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "95357",
        "overview": "■相手にダメージを与える効果\n▷自分のメインフェイズにモンスターゾーンで発動できる起動効果。対象を取らない。\n▷この効果は１ターンに１度しか使用できない。\n▷効果処理時に、自分・相手フィールドのカードの合計枚数×３００のダメージを相手に与える。\n\n■攻撃の制限\n▷このカードが既に攻撃を行ったターン、このカードの効果は発動できない。\n▷この効果を発動したターン、このカードは攻撃できない。",
        "damageStepGuide": false,
        "qa": [
          {
            "question": "自分のメインフェイズ１に、このカードの効果の発動を《光と闇の竜》の効果で無効にされました。同じターンにもう一度この効果を発動できますか？また、このカードで攻撃できますか？",
            "answer": "同じターンにもう一度この効果を発動することはできませんが、このカードで攻撃することはできます。\n\nこの効果は１ターンに１度しか「使用」できません。発動を無効にされても、１度使用したことに変わりはありません。\n\n一方、攻撃できないのは、この効果を「発動」したターンです。今回は発動そのものが無効になったため、攻撃の制限は適用されません。",
            "managementId": "R-496BF001",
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
          "光と闇の竜"
        ]
      },
      {
        "name": "重爆撃禽 ボム・フェネクス",
        "en": "Blaze Fenix, the Burning Bombardment Bird",
        "cid": 9256,
        "passcode": "06602300",
        "stats": {
          "type": "monster",
          "kind": "融合／効果",
          "historicalCategory": "融合／効果",
          "attribute": "炎属性",
          "race": "炎族",
          "level": 8,
          "atk": 2800,
          "defense": 2300
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "機械族モンスター＋炎族モンスター\n自分のメインフェイズ時、フィールド上に存在するカード１枚につき３００ポイントダメージを相手ライフに与える事ができる。この効果を発動するターンこのカードは攻撃する事ができない。この効果は１ターンに１度しか使用できない。"
        },
        "sets": [
          [
            "2010-12-18",
            "PP13-JP004",
            "PREMIUM PACK 13",
            "プレミアムパック",
            "v1",
            "pp13",
            [
              "SE"
            ]
          ]
        ],
        "image": 0,
        "selected": 0
      },
      [
        [
          "重爆撃禽",
          "じゅうばくげきん"
        ],
        [
          " ボム・フェネクス"
        ]
      ]
    ],
    [
      {
        "name": "インヴェルズを呼ぶ者",
        "reading": "インヴェルズヲヨブモノ",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター"
        ],
        "specialTags": [
          "【インヴェルズ】",
          "【ヴェルズ】"
        ],
        "race": "悪魔族",
        "attribute": "闇属性",
        "level": 4,
        "attack": 1700,
        "defense": 0,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./steelswarm-caller-dtc4-jp016.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "41334",
        "overview": "■デッキから「インヴェルズ」モンスターを特殊召喚する効果\n▷このカードがリリースされ、「インヴェルズ」モンスターが表側表示でアドバンス召喚に成功した時に発動できる誘発効果。対象を取らない。\n▷裏側守備表示のこのカードをリリースした場合でも発動できる。\n▷自分のデッキからレベル４以下の「インヴェルズ」モンスター１体を特殊召喚する。",
        "damageStepGuide": false,
        "qa": [],
        "hideEmptyQa": true
      },
      {
        "name": "インヴェルズを呼ぶ者",
        "en": "Steelswarm Caller",
        "cid": 9173,
        "passcode": "53116300",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "悪魔族",
          "level": 4,
          "atk": 1700,
          "defense": 0
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードをリリースして「インヴェルズ」と名のついたモンスターのアドバンス召喚に成功した時、自分のデッキからレベル４以下の「インヴェルズ」と名のついたモンスター１体を特殊召喚する事ができる。",
          "v2": "このカードをリリースして「インヴェルズ」と名のついたモンスターのアドバンス召喚に成功した時、デッキからレベル４以下の「インヴェルズ」と名のついたモンスター１体を特殊召喚できる。"
        },
        "sets": [
          [
            "2010-08-03",
            "DT10-JP029",
            "デュエルターミナル 「インヴェルズの侵略！！」",
            "デュエルターミナル",
            "v1",
            "dt10",
            [
              "R"
            ]
          ],
          [
            "2013-02-26",
            "DTC4-JP016",
            "デュエルターミナル クロニクルⅣ 「対極の章」",
            "デュエルターミナル",
            "v2",
            "dtc4",
            [
              "R"
            ]
          ]
        ],
        "selected": 1,
        "image": 1
      },
      [
        [
          "インヴェルズを"
        ],
        [
          "呼",
          "よ"
        ],
        [
          "ぶ"
        ],
        [
          "者",
          "もの"
        ]
      ]
    ],
    [
      {
        "name": "インヴェルズ・モース",
        "reading": "インヴェルズモース",
        "type": "monster",
        "cardClass": "effect",
        "monsterTags": [
          "効果モンスター"
        ],
        "specialTags": [
          "【インヴェルズ】",
          "【ヴェルズ】"
        ],
        "race": "悪魔族",
        "attribute": "闇属性",
        "level": 6,
        "attack": 2400,
        "defense": 0,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./steelswarm-moth-dtc4-jp018.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "92639",
        "overview": "■相手フィールドのカードを手札に戻す効果\n▷「インヴェルズ」モンスターをリリースし、このカードが表側表示でアドバンス召喚に成功した時に、モンスターゾーンで発動できる誘発効果。\n▷発動時にコストとして１０００ライフポイントを払い、相手フィールドのカード１枚または２枚を対象に取る。\n▷対象のカードを持ち主の手札に戻す。",
        "damageStepGuide": false,
        "qa": [
          {
            "question": "このカードの効果で相手フィールドのカード２枚を対象に取りました。効果処理時に、そのうち１枚がフィールドを離れていた場合、残りの１枚は手札に戻りますか？",
            "answer": "はい、残りの１枚は持ち主の手札に戻ります。",
            "managementId": "R-496IM001",
            "environments": [
              "1103"
            ],
            "supportedEnvironments": [
              "1103",
              "1209",
              "1402"
            ]
          }
        ]
      },
      {
        "name": "インヴェルズ・モース",
        "en": "Steelswarm Moth",
        "cid": 9175,
        "passcode": "22009013",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "悪魔族",
          "level": 6,
          "atk": 2400,
          "defense": 0
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "「インヴェルズ」と名のついたモンスターをリリースしてこのカードのアドバンス召喚に成功した時、１０００ライフポイントを払う事で、相手フィールド上に存在するカードを２枚まで選択して持ち主の手札に戻す。",
          "v2": "「インヴェルズ」と名のついたモンスターをリリースしてこのカードのアドバンス召喚に成功した時、１０００ライフポイントを払う事で、相手フィールド上のカードを２枚まで選択して持ち主の手札に戻す。"
        },
        "sets": [
          [
            "2010-08-03",
            "DT10-JP031",
            "デュエルターミナル 「インヴェルズの侵略！！」",
            "デュエルターミナル",
            "v1",
            "dt10",
            [
              "R"
            ]
          ],
          [
            "2012-11-23",
            "DS13-JPD17",
            "デュエリストセット Ver.ダークリターナー",
            "セット商品",
            "v2",
            "ds13d",
            [
              "N"
            ]
          ],
          [
            "2012-11-23",
            "DS13-JPD17",
            "デュエリストセットDX ダブルユニオン",
            "セット商品",
            "v2",
            "ds13d",
            [
              "N"
            ]
          ],
          [
            "2013-02-26",
            "DTC4-JP018",
            "デュエルターミナル クロニクルⅣ 「対極の章」",
            "デュエルターミナル",
            "v2",
            "dtc4",
            [
              "R"
            ]
          ]
        ],
        "selected": 3,
        "image": 3
      },
      [
        [
          "インヴェルズ・モース"
        ]
      ]
    ],
    [
      {
        "name": "エーリアン・ソルジャー",
        "reading": "エーリアン・ソルジャー",
        "type": "monster",
        "cardClass": "normal",
        "monsterTags": [
          "通常モンスター"
        ],
        "specialTags": [
          "【エーリアン】"
        ],
        "race": "爬虫類族",
        "attribute": "地属性",
        "level": 4,
        "attack": 1900,
        "defense": 800,
        "summonRule": false,
        "environments": [
          "1103",
          "1209",
          "1402"
        ],
        "image": "./alien-shocktrooper-taev-jp001.webp",
        "basicHeading": "基本情報",
        "overviewManagementId": "64157",
        "overview": "■ステータス\n▷地属性・爬虫類族・レベル４の通常モンスター。\n▷攻撃力１９００／守備力８００。",
        "damageStepGuide": false,
        "qa": [],
        "hideEmptyQa": true
      },
      {
        "name": "エーリアン・ソルジャー",
        "en": "Alien Shocktrooper",
        "cid": 7190,
        "passcode": "97127906",
        "stats": {
          "type": "monster",
          "kind": "通常",
          "historicalCategory": "通常",
          "attribute": "地属性",
          "race": "爬虫類族",
          "level": 4,
          "atk": 1900,
          "defense": 800
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "謎の生命体、エーリアンの上級戦士。比較的高い攻撃力を持つが、反面特殊な能力は身につけていない。"
        },
        "sets": [
          [
            "2007-05-12",
            "TAEV-JP001",
            "タクティカル・エボリューション [ TACTICAL EVOLUTION ]",
            "通常パック",
            "v1",
            "taev",
            [
              "N"
            ]
          ],
          [
            "2012-05-12",
            "DE02-JP001",
            "DUELIST EDITION Volume 2",
            "再録・特別パック",
            "v1",
            "de02",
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
          "エーリアン・ソルジャー"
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

// 既存カードの公開用管理 ID が確定した後に適用する。
(() => {
  "use strict";
  const overviews = {
    "インヴェルズの先鋭": "■儀式・融合・シンクロモンスターを破壊する効果\n▷このカードが自分フィールドから自分の墓地へ送られた時に、墓地で必ず発動する誘発効果。ダメージステップでも発動する。\n▷自分・相手のモンスターゾーンの表側表示の儀式・融合・シンクロモンスターのうち1体を対象として発動し、そのモンスターを破壊する。"
  };
  window.applyRulingUpdates497 = items => {
    for (const item of items) {
      if (overviews[item.name]) item.overview = overviews[item.name];
    }
  };
})();
