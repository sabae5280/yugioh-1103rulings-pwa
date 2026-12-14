// 遊戯王GB裁定アーカイブ／MR2 ③・④・汎用　カードデータのみ
// Load after other ruling/metadata scripts, before app.js. No network writes.
(() => {
  "use strict";
  const batch = {
  "cards": [
    {
      "type": "monster",
      "cardClass": "xyz",
      "monsterTags": [
        "効果モンスター",
        "エクシーズ"
      ],
      "attribute": "風属性",
      "race": "悪魔族",
      "rank": 3,
      "attack": 1500,
      "defense": 1000,
      "name": "弦魔人ムズムズリズム",
      "reading": "げんまじんムズムズリズム",
      "environments": [
        "1209",
        "1402"
      ],
      "specialTags": [
        "【魔人】"
      ],
      "image": "./mr2-34-images/10125.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■「魔人」エクシーズモンスターの攻撃力を倍にする\n▷自分の「魔人」エクシーズモンスターが相手モンスターを攻撃する[DS表①ダメージステップ開始時]から[DS表③ダメージ計算時]までに、このカードのエクシーズ素材を１つ取り除いて発動できる。攻撃モンスターの攻撃力をエンドフェイズ時まで倍にする。\n▷このカード自身の攻撃でも発動できる。同名カードを含めて１ターンに１度しか使用できない。\n[[補足:ダメージ計算時の発動に関する記録]]\n2012年3月17日付の遊戯王カードWikiの回答では、ダメージ計算時にも発動できる。2014年3月の版にもこの回答が残っている。2015年10月8日付の公式補足情報ではダメージ計算前までとなっているため、マスタールール２では当時の回答を採用する。\n遊戯王カードWiki（2014/03/15 版）\n公式カードデータベース　補足情報（2015/10/08）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-58019DC3",
          "question": "このカードが相手モンスターを攻撃し、相手がダメージ計算時に《オネスト》の効果を発動しました。自分はその効果にチェーンしてこのカードの効果を発動できますか？",
          "answer": "はい、発動できます。このカードの効果で攻撃力を倍にした後、《オネスト》の効果で相手モンスターの攻撃力がその数値分アップします。",
          "environments": [
            "1209",
            "1402"
          ],
          "supportedEnvironments": [
            "1209",
            "1402"
          ]
        },
        {
          "managementId": "R-25C3C28E",
          "question": "相手フィールドにモンスターが存在せず、このカードで直接攻撃する場合にも発動できますか？",
          "answer": "いいえ、発動できません。相手モンスターを攻撃する場合に限ります。",
          "environments": [
            "1209",
            "1402"
          ],
          "supportedEnvironments": [
            "1209",
            "1402"
          ]
        }
      ],
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2014/03/15 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%B8%B9%CB%E2%BF%CD%A5%E0%A5%BA%A5%E0%A5%BA%A5%EA%A5%BA%A5%E0%A1%D5&age=32"
        },
        {
          "label": "公式カードデータベース　補足情報（2015/10/08）",
          "href": "https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=10125&ope=4&request_locale=ja"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "炎属性",
      "race": "獣戦士族",
      "level": 4,
      "attack": 1700,
      "defense": 1400,
      "name": "空炎星－サイチョウ",
      "reading": "くうえんせい－サイチョウ",
      "environments": [
        "1402"
      ],
      "specialTags": [
        "【炎星】"
      ],
      "image": "./mr2-34-images/10509.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■「炎星」モンスターの攻撃力を上げる\n▷自分の「炎星」モンスターが戦闘を行う[DS表③ダメージ計算時]に１度、自分フィールドの表側表示の「炎舞」魔法・罠カード１枚と手札の「炎星」モンスター１体を墓地へ送って発動できる。そのダメージ計算時のみ、戦闘を行う自分のモンスターの攻撃力は、手札から墓地へ送ったモンスターの元々の攻撃力分アップする。",
      "qa": [
        {
          "managementId": "R-F74C3B9F",
          "question": "このカード自身が相手モンスターに攻撃された場合にも、手札の「炎星」モンスターを墓地へ送って発動できますか？",
          "answer": "はい、発動できます。自分フィールドの表側表示の「炎舞」魔法・罠カード１枚も併せて墓地へ送ります。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        },
        {
          "managementId": "R-7A5FA702",
          "question": "《炎舞－「天璣」》を墓地へ送った場合、その効果でアップしていた攻撃力はどうなりますか？",
          "answer": "コストとして墓地へ送った時点で《炎舞－「天璣」》による攻撃力のアップはなくなります。その後、このカードの効果を処理します。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        }
      ],
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "通常罠",
      "name": "プライドの咆哮",
      "reading": "プライドのほうこう",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/7922.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■攻撃力の差に応じて攻撃力を上げる\n▷自分のモンスターの攻撃力が戦闘を行う相手モンスターの攻撃力より低い場合、[DS表③ダメージ計算時]にその差分のライフポイントを払って発動できる。効果処理時に改めて攻撃力の差を確認し、そのダメージ計算時のみ、自分のモンスターの攻撃力をその差に３００を加えた数値分アップする。",
      "qa": [
        {
          "managementId": "R-B605AAC7",
          "question": "自分の攻撃力１６００のモンスターが相手の攻撃力２０００のモンスターと戦闘を行います。このカードの効果処理時に相手の攻撃力が２５００になっている場合、どうなりますか？",
          "answer": "発動時に４００ライフポイントを払います。効果処理時の差は９００ですので、自分のモンスターの攻撃力は１２００アップし、２８００になります。",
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
          "managementId": "R-EE8F0886",
          "question": "このカードの効果処理時に自分のモンスターの攻撃力が相手モンスターの攻撃力を上回っている場合、３００だけアップしますか？",
          "answer": "いいえ、攻撃力はアップしません。発動時に払ったライフポイントも戻りません。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "速攻魔法",
      "name": "禁じられた聖典",
      "reading": "きんじられたせいてん",
      "environments": [
        "1402"
      ],
      "specialTags": [
        "【禁じられた】"
      ],
      "image": "./mr2-34-images/11096.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■フィールドの効果を無効にしてダメージ計算を行う\n▷自分と相手のモンスターが戦闘を行う[DS表③ダメージ計算時]に発動できる。ダメージステップ終了時まで、このカード以外のフィールドのカードの効果を無効にする。その戦闘のダメージ計算は元々の攻撃力・守備力で行う。",
      "qa": [
        {
          "managementId": "R-A33E5BA2",
          "question": "相手の《毒蛇神ヴェノミナーガ》と自分のモンスターが戦闘を行う場合、このカードを発動すると、相手の攻撃力はいくつとしてダメージ計算を行いますか？",
          "answer": "０として計算します。《毒蛇神ヴェノミナーガ》の効果は無効になりませんが、元々の攻撃力・守備力でダメージ計算を行う処理は適用されます。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        },
        {
          "managementId": "R-C504E430",
          "question": "相手モンスターの直接攻撃に対してこのカードを発動できますか？",
          "answer": "いいえ、発動できません。お互いのモンスターが戦闘を行う必要があります。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        }
      ],
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "光属性",
      "race": "天使族",
      "level": 6,
      "attack": 2400,
      "defense": 2400,
      "name": "アルカナフォースⅩⅣ－ＴＥＭＰＥＲＡＮＣＥ",
      "reading": "アルカナフォースフォーティーン－テンパランス",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【アルカナフォース】"
      ],
      "image": "./mr2-34-images/7587.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■手札から捨てて戦闘ダメージを０にする\n▷[DS表③ダメージ計算時]に手札のこのカードを捨てて発動できる。その戦闘で自分が受ける戦闘ダメージを０にする。\n\n■コイントスで得る効果\n▷召喚・反転召喚・特殊召喚に成功した時に必ず発動する。コイントスを１回行い、表の場合は自分、裏の場合は相手が受ける戦闘ダメージを、このカードが表側表示で存在する限り半分にする。",
      "qa": [
        {
          "managementId": "R-8F94D6C5",
          "question": "相手モンスターの直接攻撃に対して、手札のこのカードの効果を発動できますか？",
          "answer": "はい、発動できます。その直接攻撃で受ける戦闘ダメージは０になります。",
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
          "managementId": "R-DDB9047B",
          "question": "手札のこのカードの効果で戦闘ダメージを０にした場合、自分のモンスターは戦闘で破壊されますか？",
          "answer": "はい。戦闘で破壊される場合はそのまま破壊されます。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター",
        "チューナー"
      ],
      "attribute": "地属性",
      "race": "戦士族",
      "level": 1,
      "attack": 300,
      "defense": 700,
      "name": "紫炎の寄子",
      "reading": "シエンのよりこ",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【六武衆】"
      ],
      "image": "./mr2-34-images/9317.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■「六武衆」モンスターの戦闘破壊を防ぐ\n▷自分の「六武衆」モンスターが戦闘を行う[DS表③ダメージ計算時]に、手札のこのカードを墓地へ送って発動できる。そのモンスターはこのターン、戦闘では破壊されない。",
      "qa": [
        {
          "managementId": "R-A12BAE56",
          "question": "このカードの効果を適用した「六武衆」モンスターが同じターン中にもう１度攻撃された場合も、戦闘で破壊されませんか？",
          "answer": "はい。表側表示で存在する限り、そのターン中は戦闘で破壊されません。戦闘ダメージは通常通り受けます。",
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
          "managementId": "R-00BF21F9",
          "question": "このカードの効果を適用したモンスターが《月の書》で裏側守備表示になった場合も、戦闘で破壊されませんか？",
          "answer": "いいえ。裏側守備表示になった時点でこのカードの効果の適用がなくなります。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "フィールド魔法",
      "name": "摩天楼 －スカイスクレイパー－",
      "reading": "まてんろう　－スカイスクレイパー－",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【Ｅ・ＨＥＲＯ】"
      ],
      "image": "./mr2-34-images/6399.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■攻撃する「Ｅ・ＨＥＲＯ」の攻撃力を上げる\n▷「Ｅ・ＨＥＲＯ」モンスターが攻撃する[DS表③ダメージ計算時]に、攻撃モンスターの攻撃力が攻撃対象モンスターの攻撃力より低い場合、そのダメージ計算時のみ攻撃力が１０００アップする。どちらのプレイヤーの「Ｅ・ＨＥＲＯ」にも適用する。",
      "qa": [
        {
          "managementId": "R-3331FDE6",
          "question": "自分の攻撃力１６００の光属性の「Ｅ・ＨＥＲＯ」が攻撃力２０００のモンスターを攻撃し、ダメージ計算時に自分が《オネスト》の効果を発動しました。攻撃力はいくつになりますか？",
          "answer": "４６００になります。このカードの効果で２６００になり、《オネスト》の効果でさらに２０００アップします。このカードによる１０００アップは適用されたままです。",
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
          "managementId": "R-520B9ACE",
          "question": "自分の攻撃力８００の「Ｅ・ＨＥＲＯ」が相手の攻撃力６００の光属性モンスターを攻撃し、ダメージ計算時に相手が《オネスト》の効果を発動しました。どうなりますか？",
          "answer": "相手の攻撃力が１４００になった時点でこのカードの効果を適用します。自分の「Ｅ・ＨＥＲＯ」の攻撃力は１８００になります。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "地属性",
      "race": "岩石族",
      "level": 8,
      "attack": 2800,
      "defense": 1000,
      "name": "地球巨人 ガイア・プレート",
      "reading": "ちきゅうきょじん　ガイア・プレート",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/7558.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■墓地の岩石族モンスターを除外して特殊召喚する\n▷自分の墓地の岩石族モンスター２体を除外して手札から特殊召喚できる。この特殊召喚はチェーンブロックを作らない。通常召喚もできる。\n\n■戦闘を行う相手モンスターの攻撃力・守備力を半分にする\n▷このカードが戦闘を行う[DS表③ダメージ計算時]に、戦闘を行う相手モンスターの攻撃力・守備力を半分にする。相手モンスターの攻撃力・守備力が変化した場合は再計算する。\n[[補足:《プライドの咆哮》《お注射天使リリー》との併用]]\n2012年12月16日付ではいずれも調整中。2013年10月23日付では、それぞれの効果の適用後に半分にし直すとの回答がある。旧回答が調整中のため、反対の処理から変更されたとは断定できない。\n遊戯王カードWiki（2012/12/16 版）\n遊戯王カードWiki（2013/11/18 版）\n[[/補足]]\n\n■スタンバイフェイズの維持コスト\n▷自分のスタンバイフェイズ毎に、自分の墓地の岩石族モンスター１体を除外する。除外しない場合、このカードを墓地へ送る。《スキルドレイン》の適用中もこの処理を行う。",
      "qa": [
        {
          "managementId": "R-D7ACFECF",
          "question": "自分の攻撃力１４００のモンスターが相手のこのカードと戦闘を行い、自分が《プライドの咆哮》を発動する場合、ライフポイントの支払いと攻撃力はどうなりますか？",
          "answer": "２１００ライフポイントを払います。攻撃力は７００になっているので、２８００との差は２１００です。２４００アップした後、元の１４００に２４００を加えた３８００を半分にし、１９００でダメージ計算を行います。",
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
          "managementId": "R-D3D1DF57",
          "question": "相手の《お注射天使リリー》がこのカードと戦闘を行い、ダメージ計算時に自身の効果を発動しました。相手の攻撃力はいくつになりますか？",
          "answer": "１７００になります。４００に３０００を加えた３４００の半分です。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2012/12/16 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C3%CF%B5%E5%B5%F0%BF%CD%20%A5%AC%A5%A4%A5%A2%A1%A6%A5%D7%A5%EC%A1%BC%A5%C8%A1%D5&age=64"
        },
        {
          "label": "遊戯王カードWiki（2013/11/18 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C3%CF%B5%E5%B5%F0%BF%CD%20%A5%AC%A5%A4%A5%A2%A1%A6%A5%D7%A5%EC%A1%BC%A5%C8%A1%D5&age=74"
        }
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "通常罠",
      "name": "メタル化・魔法反射装甲",
      "reading": "メタルか・まほうはんしゃそうこう",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/4664.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■モンスターに装備する\n▷フィールドの表側表示モンスター１体を対象として発動できる。装備カード扱いとなり、装備モンスターの攻撃力・守備力は３００アップする。ダメージステップでは[DS表①ダメージステップ開始時]から[DS表②ダメージ計算前]まで発動できる。\n\n■相手モンスターを攻撃する場合\n▷装備モンスターがモンスターを攻撃する[DS表③ダメージ計算時]のみ、装備モンスターの攻撃力は攻撃対象モンスターの攻撃力の半分の数値分、さらにアップする。この処理はチェーンブロックを作らない。\n[[補足:攻撃力の計算を確定できない組み合わせ]]\n《邪神ドレッド・ルート》《地球巨人 ガイア・プレート》《サイバー・シャドー・ガードナー》との戦闘は、2012年3月18日付の個別回答がいずれも調整中。マスタールール２期間内に結論を確認できないため、最終的な攻撃力は保留とする。\n遊戯王カードWiki（2013/11/23 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-F82F06DE",
          "question": "このカードを装備した自分の《青眼の白龍》で相手の《青眼の白龍》を攻撃し、ダメージ計算時に相手が《オネスト》の効果を発動しました。攻撃力はどうなりますか？",
          "answer": "自分は６４５０、相手は６３００になります。相手の攻撃力は３０００に３３００を加えた６３００です。自分の攻撃力は３３００に６３００の半分の３１５０を加えた数値になります。",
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
          "managementId": "R-7A9A3D71",
          "question": "装備モンスターが相手モンスターに攻撃された場合も、相手の攻撃力の半分だけアップしますか？",
          "answer": "いいえ。攻撃された場合は装備による攻撃力・守備力の３００アップのみを適用します。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2013/11/23 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%E1%A5%BF%A5%EB%B2%BD%A1%A6%CB%E2%CB%A1%C8%BF%BC%CD%C1%F5%B9%C3%A1%D5&age=78"
        }
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "フィールド魔法",
      "name": "ヴァンパイア帝国",
      "reading": "ヴァンパイアエンパイア",
      "environments": [
        "1402"
      ],
      "specialTags": [
        "【ヴァンパイア】"
      ],
      "image": "./mr2-34-images/10795.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■アンデット族モンスターの攻撃力を上げる\n▷[DS表③ダメージ計算時]のみ、お互いのフィールドのアンデット族モンスターの攻撃力が５００アップする。チェーンブロックを作らない。\n\n■相手のデッキからカードが墓地へ送られた時\n▷１ターンに１度、フィールドのカード１枚を対象として必ず発動する。ダメージステップでも発動する。自分の手札・デッキから「ヴァンパイア」と名のついた闇属性モンスター１体を墓地へ送り、対象のカードを破壊する。この２つの処理は同時に行う扱いとなる。",
      "qa": [
        {
          "managementId": "R-71C94F7B",
          "question": "自分の手札にもデッキにも「ヴァンパイア」と名のついた闇属性モンスターが存在しない場合、破壊する効果は発動しますか？",
          "answer": "はい、発動します。効果処理時に該当するモンスターを墓地へ送れない場合、対象のカードも破壊しません。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        },
        {
          "managementId": "R-2EF88440",
          "question": "相手が《おろかな埋葬》で自身のデッキからモンスターを墓地へ送った場合も発動しますか？",
          "answer": "はい、発動します。どちらのプレイヤーの効果で墓地へ送られたかは問いません。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        }
      ],
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "闇属性",
      "race": "悪魔族",
      "level": 10,
      "attack": "?",
      "defense": "?",
      "name": "邪神アバター",
      "reading": "じゃしんアバター",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【邪神】"
      ],
      "image": "./mr2-34-images/7091.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■通常召喚の方法\n▷特殊召喚できない。自分フィールドのモンスター３体をリリースした場合のみ通常召喚できる。\n\n■相手の魔法・罠カードの発動を封じる\n▷召喚に成功した場合に必ず発動する。効果の適用後、相手ターンで数えて２ターン目の終了時まで、相手は魔法・罠カードを発動できない。既に表側表示で存在する魔法・罠カードの効果は発動できる。\n\n■攻撃力・守備力の決定\n▷お互いのフィールドの表側表示モンスターのうち、《邪神アバター》を除いて最も高い攻撃力に１００を加えた数値が、このカードの攻撃力・守備力になる。参照できるモンスターが存在しない場合はどちらも１００になる。[DS表③ダメージ計算時]に攻撃力が変化した場合も再計算する。\n[[補足:《地球巨人 ガイア・プレート》との戦闘と未解決の例]]\n2010年10月13日付では調整中だった《地球巨人 ガイア・プレート》との戦闘は、2011年12月19日付で半減後にこのカードの効果を再適用するとの回答がある。一方、このカードだけが存在する場合の《ヴェノム・スワンプ》との処理は2014年2月14日付でも調整中。\n遊戯王カードWiki（2011/06/17 版）\n遊戯王カードWiki（2012/11/28 版）\n遊戯王カードWiki（2014/02/14 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-94FAD8A9",
          "question": "このカードの召喚に成功した時、相手はその誘発効果にチェーンして《激流葬》を発動できますか？",
          "answer": "はい、発動できます。《激流葬》でこのカードが破壊されても、発動した効果が無効にならなければ、相手はその後、相手ターンで数えて２ターン目の終了時まで魔法・罠カードを発動できません。",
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
          "managementId": "R-62F9112E",
          "question": "フィールドにこのカードと《邪神ドレッド・ルート》だけが表側表示で存在する場合、このカードの攻撃力はいくつになりますか？",
          "answer": "先にこのカードの効果が適用されていた場合は２０５０、先に《邪神ドレッド・ルート》の効果が適用されていた場合は４１００になります。",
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
          "managementId": "R-A7C278CB",
          "question": "このカードと《地球巨人 ガイア・プレート》だけが表側表示で存在し、戦闘を行う場合、このカードの攻撃力はいくつになりますか？",
          "answer": "２９００になります。半分にする効果を適用した後、このカードの効果を再び適用します。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/06/17 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%A2%A5%D0%A5%BF%A1%BC%A1%D5&age=12"
        },
        {
          "label": "遊戯王カードWiki（2012/11/28 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%A2%A5%D0%A5%BF%A1%BC%A1%D5&age=35"
        },
        {
          "label": "遊戯王カードWiki（2014/02/14 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%A2%A5%D0%A5%BF%A1%BC%A1%D5&age=48"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "闇属性",
      "race": "悪魔族",
      "level": 10,
      "attack": 4000,
      "defense": 4000,
      "name": "邪神ドレッド・ルート",
      "reading": "じゃしんドレッド・ルート",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【邪神】"
      ],
      "image": "./mr2-34-images/6405.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■通常召喚の方法\n▷特殊召喚できない。自分フィールドのモンスター３体をリリースした場合のみ通常召喚できる。\n\n■他のモンスターの攻撃力・守備力を半分にする\n▷このカードがモンスターゾーンに表側表示で存在する限り、このカード以外のお互いの表側表示モンスターの攻撃力・守備力を半分にする。[DS表③ダメージ計算時]に攻撃力・守備力が変化する場合も適用する。\n[[補足:《突進》２枚をチェーンした場合の回答の変遷]]\n元々の攻撃力２０００のモンスターに対する回答は、2010年7月17日付で１７００、2012年1月18日付で７７５、2014年1月25日付で再び１７００となっている。2013年12月21日の版にも７７５の回答が残る。各環境では、その時期に確認できる個別回答を採用する。日付は回答の記録であり、事務局が取扱いを変更した正確な日付までは確認できない。\n遊戯王カードWiki（2011/07/30 版）\n遊戯王カードWiki（2012/01/19 版）\n遊戯王カードWiki（2013/12/21 版）\n遊戯王カードWiki（2014/01/26 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-BD6F1B4C",
          "question": "このカードの効果で元々の攻撃力２０００のモンスターの攻撃力が１０００になっています。そのモンスターを対象に《突進》２枚をチェーンして発動した場合、最終的な攻撃力はいくつになりますか？",
          "answer": "1103・1402では１７００です。２０００に７００を２回加えた３４００を半分にします。\n1209では７７５です。１０００に７００を加えて半分にすると８５０になり、さらに７００を加えて半分にすると７７５になります。",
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
          "managementId": "R-5506CCA4",
          "question": "このカードと《邪神アバター》が《停戦協定》の効果で同時に表側表示になった場合、どちらの効果を先に適用しますか？",
          "answer": "同じプレイヤーが両方をコントロールしている場合、そのプレイヤーが適用する順番を決めます。お互いが１体ずつコントロールしている場合、ターンプレイヤーがコントロールするモンスターの効果を先に適用します。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/07/30 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%C9%A5%EC%A5%C3%A5%C9%A1%A6%A5%EB%A1%BC%A5%C8%A1%D5&age=33"
        },
        {
          "label": "遊戯王カードWiki（2012/01/19 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%C9%A5%EC%A5%C3%A5%C9%A1%A6%A5%EB%A1%BC%A5%C8%A1%D5&age=40"
        },
        {
          "label": "遊戯王カードWiki（2013/12/21 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%C9%A5%EC%A5%C3%A5%C9%A1%A6%A5%EB%A1%BC%A5%C8%A1%D5&age=53"
        },
        {
          "label": "遊戯王カードWiki（2014/01/26 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%BC%D9%BF%C0%A5%C9%A5%EC%A5%C3%A5%C9%A1%A6%A5%EB%A1%BC%A5%C8%A1%D5&age=54"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "光属性",
      "race": "ドラゴン族",
      "level": 6,
      "attack": 2000,
      "defense": 1600,
      "name": "ライトロード・ドラゴン グラゴニス",
      "reading": "ライトロード・ドラゴン　グラゴニス",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【ライトロード】"
      ],
      "image": "./mr2-34-images/7598.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■墓地の「ライトロード」の種類に応じて攻撃力・守備力を上げる\n▷自分の墓地の「ライトロード」モンスターの種類が変わる度に、攻撃力・守備力のアップする数値を計算し直す。１種類につき３００アップする。\n\n■守備表示モンスターを攻撃した場合\n▷[DS表③ダメージ計算時]にこのカードの攻撃力が攻撃対象の守備力を超えていれば、その差分の戦闘ダメージを相手に与える。\n\n■デッキの上からカードを墓地へ送る\n▷自分のエンドフェイズ毎に必ず発動する。自分のデッキの上からカードを３枚墓地へ送る。",
      "qa": [
        {
          "managementId": "R-62AEA43F",
          "question": "自分の墓地に同名の「ライトロード」モンスターが２体と、別のカード名の「ライトロード」モンスターが１体存在します。このカードが守備力２０００のモンスターを攻撃した場合、戦闘ダメージはいくつですか？",
          "answer": "６００です。２種類なのでこのカードの攻撃力は２６００になります。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "fusion",
      "monsterTags": [
        "効果モンスター",
        "融合"
      ],
      "attribute": "光属性",
      "race": "機械族",
      "level": 10,
      "attack": 4000,
      "defense": 2800,
      "name": "サイバー・エンド・ドラゴン",
      "reading": "サイバー・エンド・ドラゴン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【サイバー・ドラゴン】"
      ],
      "image": "./mr2-34-images/6397.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■融合素材の指定\n▷融合召喚する場合、《サイバー・ドラゴン》３体を融合素材とする。融合素材の代わりにできるモンスターは使用できない。\n\n■守備表示モンスターを攻撃した場合\n▷[DS表③ダメージ計算時]にこのカードの攻撃力が攻撃対象の守備力を超えていれば、その差分の戦闘ダメージを相手に与える。チェーンブロックを作らない。",
      "qa": [
        {
          "managementId": "R-F7B46680",
          "question": "攻撃力４０００のこのカードで、戦闘では破壊されない守備力１０００のモンスターを攻撃した場合、戦闘ダメージを与えますか？",
          "answer": "はい、３０００の戦闘ダメージを与えます。攻撃対象を戦闘で破壊する必要はありません。",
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
          "managementId": "R-9FA542FD",
          "question": "フィールドでカード名を《サイバー・ドラゴン》として扱う《プロト・サイバー・ドラゴン》を融合素材にできますか？",
          "answer": "はい。融合素材にする時点でカード名を《サイバー・ドラゴン》として扱う場合は使用できます。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "xyz",
      "monsterTags": [
        "効果モンスター",
        "エクシーズ"
      ],
      "attribute": "闇属性",
      "race": "魔法使い族",
      "rank": 4,
      "attack": 2100,
      "defense": 200,
      "name": "ダウナード・マジシャン",
      "reading": "ダウナード・マジシャン",
      "environments": [
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/10943.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■自分のエクシーズモンスターに重ねてエクシーズ召喚する\n▷魔法使い族のレベル４モンスター２体でエクシーズ召喚できる。自分のメインフェイズ２には、自分のランク３以下のエクシーズモンスター１体に重ねてエクシーズ召喚する事もできる。そのモンスターが持っていたエクシーズ素材も引き継ぐ。\n\n■攻撃力のアップと守備表示モンスターへの攻撃\n▷このカードの攻撃力は、エクシーズ素材の数×２００アップする。守備表示モンスターを攻撃した[DS表③ダメージ計算時]に攻撃力が守備力を超えていれば、その差分の戦闘ダメージを相手に与える。\n\n■エクシーズ素材を取り除く\n▷このカードが戦闘を行った[DS表④ダメージ計算後]に必ず発動する。効果処理時にこのカードのエクシーズ素材を１つ取り除く。相手から攻撃された場合も発動する。",
      "qa": [
        {
          "managementId": "R-E09D0813",
          "question": "エクシーズ素材を２つ持つこのカードが守備力２０００のモンスターを攻撃しました。素材を取り除くのは戦闘ダメージを与える前ですか？",
          "answer": "いいえ。攻撃力２５００でダメージ計算を行い、５００の戦闘ダメージを与えます。その後、素材を１つ取り除き、攻撃力は２３００になります。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        },
        {
          "managementId": "R-40191B11",
          "question": "このカードがエクシーズ素材を持っていない場合も、素材を取り除く効果は発動しますか？",
          "answer": "はい、発動します。効果処理時にも素材がなければ何も取り除きません。",
          "environments": [
            "1402"
          ],
          "supportedEnvironments": [
            "1402"
          ]
        }
      ],
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時",
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "monster",
      "cardClass": "synchro",
      "monsterTags": [
        "効果モンスター",
        "シンクロ"
      ],
      "attribute": "風属性",
      "race": "サイキック族",
      "level": 6,
      "attack": 2000,
      "defense": 1300,
      "name": "ダイガスタ・スフィアード",
      "reading": "ダイガスタ・スフィアード",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【ガスタ】"
      ],
      "image": "./mr2-34-images/9395.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■墓地の「ガスタ」カードを手札に加える\n▷シンクロ召喚に成功した時、自分の墓地の「ガスタ」カード１枚を対象として発動できる。そのカードを手札に加える。\n\n■自分が受ける戦闘ダメージを代わりに相手が受ける\n▷自分の「ガスタ」モンスターが戦闘を行う[DS表③ダメージ計算時]に、自分が受ける戦闘ダメージを代わりに相手が受ける。チェーンブロックを作らない。\n\n■このカードの戦闘破壊\n▷このカードは戦闘では破壊されない。他の「ガスタ」モンスターにはこの効果を適用しない。",
      "qa": [
        {
          "managementId": "R-50D9E2EF",
          "question": "自分の攻撃力５００の「ガスタ」モンスターで相手の攻撃力２０００の攻撃表示モンスターを攻撃した場合、どちらがダメージを受けますか？",
          "answer": "相手が１５００の戦闘ダメージを受けます。攻撃したモンスターは通常通り戦闘で破壊されます。",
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
          "managementId": "R-E8A4C757",
          "question": "お互いのフィールドにこのカードが存在する場合、戦闘ダメージは自分に戻ってきますか？",
          "answer": "いいえ。本来その戦闘ダメージを受けるプレイヤーの《ダイガスタ・スフィアード》の効果だけを適用します。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "xyz",
      "monsterTags": [
        "効果モンスター",
        "エクシーズ"
      ],
      "attribute": "光属性",
      "race": "サイキック族",
      "rank": 3,
      "attack": 2100,
      "defense": 1000,
      "name": "先史遺産クリスタル・エイリアン",
      "reading": "オーパーツクリスタル・エイリアン",
      "environments": [
        "1209",
        "1402"
      ],
      "specialTags": [
        "【先史遺産】"
      ],
      "image": "./mr2-34-images/10172.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■攻撃対象に選択された時に発動する効果\n▷１ターンに１度、バトルステップにこのカードが攻撃対象に選択された時、エクシーズ素材を１つ取り除いて発動できる。戦闘の巻き戻しによって選択された場合も発動できる。\n▷このターン、このカードは戦闘・効果では破壊されない。[DS表③ダメージ計算時]にこのカードの戦闘で自分が受ける戦闘ダメージを代わりに相手が受ける。この時に改めて効果を発動する事はない。",
      "qa": [
        {
          "managementId": "R-D8E34475",
          "question": "攻撃対象になった時にこのカードの効果を発動しなかった場合、ダメージ計算時に発動できますか？",
          "answer": "いいえ、発動できません。攻撃対象に選択された時に発動する必要があります。",
          "environments": [
            "1209",
            "1402"
          ],
          "supportedEnvironments": [
            "1209",
            "1402"
          ]
        },
        {
          "managementId": "R-EFD083E0",
          "question": "このカードの効果が適用された後に《スキルドレイン》が発動した場合も、そのターン中の効果は残りますか？",
          "answer": "はい。既に適用された効果は残ります。",
          "environments": [
            "1209",
            "1402"
          ],
          "supportedEnvironments": [
            "1209",
            "1402"
          ]
        }
      ],
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "フィールド魔法",
      "name": "虹の古代都市－レインボー・ルイン",
      "reading": "にじのこだいとし－レインボー・ルイン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【宝玉獣】"
      ],
      "image": "./mr2-34-images/7079.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■魔法＆罠カードゾーンの「宝玉獣」の数\n▷自分の魔法＆罠カードゾーンに存在する「宝玉獣」カードの枚数に応じて、条件を満たしている効果を全て得る。１枚以上の場合、このカードは効果では破壊されない。\n\n■２枚以上で戦闘ダメージを半分にする\n▷１ターンに１度、[DS表③ダメージ計算時]に自分が戦闘ダメージを受ける際、そのダメージを半分にできる。直接攻撃でも適用できる。チェーンブロックを作らない。\n\n■３枚以上で魔法・罠カードの発動を無効にする\n▷魔法・罠カードの発動に直接チェーンし、自分のモンスターゾーンの「宝玉獣」モンスター１体を墓地へ送って発動できる。その発動を無効にし破壊する。ダメージステップには発動できない。\n\n■４枚以上でドローする\n▷１ターンに１度、自分のメインフェイズに発動できる。自分はデッキから１枚ドローする。\n\n■５枚で「宝玉獣」を特殊召喚する\n▷１ターンに１度、自分のメインフェイズに自分の魔法＆罠カードゾーンの「宝玉獣」カード１枚を対象として発動できる。そのカードを特殊召喚する。\n[[補足:《封魔の呪印》で発動を禁止された場合]]\n《ラスト・リゾート》でこのカードを出せるかについて、2010年11月17日付では調整中。2012年2月29日付では《ラスト・リゾート》自体を発動できないと回答されている。\n遊戯王カードWiki（2011/08/09 版）\n遊戯王カードWiki（2012/09/02 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-FABCAAD1",
          "question": "このカードで２０００の戦闘ダメージを半分にし、《ダメージ・コンデンサー》を発動する場合、攻撃力の上限はいくつですか？",
          "answer": "１０００です。半分にした後に実際に受けた戦闘ダメージを参照します。",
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
          "managementId": "R-337CDD53",
          "question": "自分の魔法＆罠カードゾーンに「宝玉獣」カードが３枚存在します。ダメージステップに相手が発動した《収縮》の発動を無効にできますか？",
          "answer": "いいえ。３枚以上の場合の効果はダメージステップに発動できません。",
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
          "managementId": "R-0C38A70B",
          "question": "自分の魔法＆罠カードゾーンに「宝玉獣」カードが１枚存在します。このカードの発動に相手が《サイクロン》をチェーンした場合、このカードは破壊されますか？",
          "answer": "はい。破壊されない効果が適用される前に《サイクロン》の効果が処理されます。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/08/09 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C6%FA%A4%CE%B8%C5%C2%E5%C5%D4%BB%D4%A1%DD%A5%EC%A5%A4%A5%F3%A5%DC%A1%BC%A1%A6%A5%EB%A5%A4%A5%F3%A1%D5&age=74"
        },
        {
          "label": "遊戯王カードWiki（2012/09/02 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C6%FA%A4%CE%B8%C5%C2%E5%C5%D4%BB%D4%A1%DD%A5%EC%A5%A4%A5%F3%A5%DC%A1%BC%A1%A6%A5%EB%A5%A4%A5%F3%A1%D5&age=81"
        }
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "通常罠",
      "name": "和睦の使者",
      "reading": "わぼくのししゃ",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/4886.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■戦闘ダメージと戦闘破壊を防ぐ\n▷このターン、相手モンスターから自分が受ける戦闘ダメージは０になり、自分のモンスターは相手モンスターとの戦闘では破壊されない。効果適用後に自分フィールドに出たモンスターにも適用する。\n▷[DS表③ダメージ計算時]に適用するには、ダメージステップに入る前に発動しておく必要がある。攻撃やダメージ計算は通常通り行う。",
      "qa": [
        {
          "managementId": "R-EEA328A1",
          "question": "このカードを発動したターン、自分のモンスターで相手の同じ攻撃力の攻撃表示モンスターを攻撃すると、どちらが破壊されますか？",
          "answer": "お互いの攻撃力が０でない場合、相手モンスターだけが戦闘で破壊されます。",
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
          "managementId": "R-8E5873A6",
          "question": "相手の攻撃を受ける自分のモンスターに《禁じられた聖槍》の効果が適用されている場合、このカードで戦闘破壊を防げますか？",
          "answer": "はい。自分のモンスターは戦闘では破壊されず、自分が受ける戦闘ダメージも０になります。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "通常罠",
      "name": "ホーリーライフバリアー",
      "reading": "ホーリーライフバリアー",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/6149.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■相手から受けるダメージを０にする\n▷手札を１枚捨てて発動できる。このターン、相手から受ける戦闘ダメージ・効果ダメージは０になり、自分のモンスターは相手モンスターとの戦闘では破壊されない。\n▷[DS表③ダメージ計算時]に適用するには、ダメージステップに入る前に発動しておく必要がある。\n[[補足:旧テキストに戦闘破壊の記載がない点]]\n当時の日本語版テキストには戦闘破壊を防ぐ旨の記載がない。遊戯王カードWikiの2011年7月22日付の回答では、自分のモンスターも戦闘で破壊されない。2015年2月5日付の公式補足情報も同じ処理を示す。\n遊戯王カードWiki（2014/02/08 版）\n公式カードデータベース　補足情報（2015/02/05）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-139941CD",
          "question": "このカードを発動したターン、相手の攻撃力３０００のモンスターが自分の攻撃力１０００の攻撃表示モンスターを攻撃しました。自分のモンスターは破壊されますか？",
          "answer": "いいえ、戦闘では破壊されません。自分が受ける戦闘ダメージも０になります。",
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
          "managementId": "R-936ED203",
          "question": "このカードを発動するために手札から《暗黒界の狩人 ブラウ》を捨てた場合、その効果は発動しますか？",
          "answer": "いいえ。手札を捨てるのは発動コストですので、カードの効果で捨てられた場合には該当しません。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2014/02/08 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%DB%A1%BC%A5%EA%A1%BC%A5%E9%A5%A4%A5%D5%A5%D0%A5%EA%A5%A2%A1%BC%A1%D5&age=63"
        },
        {
          "label": "公式カードデータベース　補足情報（2015/02/05）",
          "href": "https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=6149&ope=4&request_locale=ja"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "闇属性",
      "race": "ドラゴン族",
      "level": 8,
      "attack": 2400,
      "defense": 3000,
      "name": "ヴィクトリー・ドラゴン",
      "reading": "ヴィクトリー・ドラゴン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/5868.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■アドバンス召喚の方法\n▷特殊召喚できない。自分フィールドのドラゴン族モンスター３体をリリースしてアドバンス召喚する。\n\n■直接攻撃によるマッチの勝利\n▷[DS表③ダメージ計算時]にこのカードの直接攻撃による戦闘ダメージで相手のライフポイントが０になった場合、このカードのコントローラーはマッチに勝利する。チェーンブロックを作らない。\n[[補足:マッチに勝利する効果の分類]]\n2011年6月17日付では効果分類が調整中。2012年3月31日付では《スキルドレイン》適用中はマッチに勝利しないと回答され、2013年5月22日付ではチェーンブロックを作らないとの回答がある。３環境とも禁止カード。\n遊戯王カードWiki（2011/08/14 版）\n遊戯王カードWiki（2012/12/04 版）\n遊戯王カードWiki（2014/02/06 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-7B8DDB6A",
          "question": "相手の攻撃表示モンスターをこのカードで攻撃し、戦闘ダメージで相手のライフポイントが０になりました。マッチに勝利しますか？",
          "answer": "いいえ。直接攻撃ではないため、この効果によるマッチの勝利にはなりません。そのデュエルには勝利します。",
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
          "managementId": "R-5F766319",
          "question": "《スキルドレイン》の適用中、このカードの直接攻撃で相手のライフポイントが０になった場合はどうなりますか？",
          "answer": "このカードの効果は無効になっているため、そのデュエルに勝利します。この効果によるマッチの勝利にはなりません。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/08/14 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%F4%A5%A3%A5%AF%A5%C8%A5%EA%A1%BC%A1%A6%A5%C9%A5%E9%A5%B4%A5%F3%A1%D5&age=50"
        },
        {
          "label": "遊戯王カードWiki（2012/12/04 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%F4%A5%A3%A5%AF%A5%C8%A5%EA%A1%BC%A1%A6%A5%C9%A5%E9%A5%B4%A5%F3%A1%D5&age=66"
        },
        {
          "label": "遊戯王カードWiki（2014/02/06 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%F4%A5%A3%A5%AF%A5%C8%A5%EA%A1%BC%A1%A6%A5%C9%A5%E9%A5%B4%A5%F3%A1%D5&age=75"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "水属性",
      "race": "海竜族",
      "level": 3,
      "attack": 1200,
      "defense": 200,
      "name": "シー・アーチャー",
      "reading": "シー・アーチャー",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/8188.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■自分のモンスターを装備する\n▷１ターンに１度、自分フィールドのこのカード以外の表側表示のレベル３以下のモンスター１体を対象として発動できる。そのモンスターを装備カード扱いとしてこのカードに装備する。この効果で装備できるのは１体のみ。\n\n■攻撃力を上げる\n▷この効果でモンスターを装備している間、このカードの攻撃力は８００アップする。\n\n■装備したモンスターを代わりに破壊する\n▷このカードが戦闘・効果で破壊される場合、このカードの効果で装備したモンスターを代わりに破壊できる。戦闘の場合は[DS表③ダメージ計算時]に適用するかどうかを決める。チェーンブロックを作らない。",
      "qa": [
        {
          "managementId": "R-A951967B",
          "question": "攻撃力２０００のこのカードと相手の攻撃力２３００のモンスターが攻撃表示で戦闘を行い、装備したモンスターを代わりに破壊しました。戦闘ダメージを計算し直しますか？",
          "answer": "いいえ。自分が受ける戦闘ダメージは３００です。装備がなくなって攻撃力が１２００に戻っても、ダメージ計算はやり直しません。",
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
          "managementId": "R-2DEFAE2F",
          "question": "このカードと装備したモンスターが同じ効果で同時に破壊される場合も、代わりに破壊できますか？",
          "answer": "いいえ。その装備カードも破壊される事が決まっているため、身代わりにできません。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "光属性",
      "race": "魔法使い族",
      "level": 4,
      "attack": 1600,
      "defense": 2000,
      "name": "魔導騎士 ディフェンダー",
      "reading": "まどうきし　ディフェンダー",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【魔力カウンター】"
      ],
      "image": "./mr2-34-images/8134.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■魔力カウンターを置く\n▷召喚に成功した時に必ず発動する。このカードに魔力カウンターを１つ置く。このカードに置く事ができる魔力カウンターは１つまで。\n\n■魔法使い族モンスターの破壊を防ぐ\n▷１ターンに１度、フィールドの表側表示の魔法使い族モンスターが戦闘・効果で破壊される場合、代わりに自分フィールドの魔力カウンターをそのモンスター１体につき１つ取り除く事ができる。戦闘の場合は[DS表③ダメージ計算時]に適用する。魔力カウンターを取り除く処理はチェーンブロックを作らない。",
      "qa": [
        {
          "managementId": "R-D7A971F3",
          "question": "《ブラック・ホール》で表側表示の魔法使い族モンスター２体が同時に破壊される場合、魔力カウンターを１つだけ取り除いて１体だけを守れますか？",
          "answer": "いいえ。破壊される魔法使い族モンスター２体分の魔力カウンターを取り除く必要があります。２つ取り除いた場合も、効果の使用は１回です。",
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
          "managementId": "R-1E38E056",
          "question": "裏側守備表示のこのカードが相手モンスターに攻撃されました。《魔法都市エンディミオン》の魔力カウンターを取り除いてこのカードの戦闘破壊を防げますか？",
          "answer": "はい。ダメージ計算時にはこのカードが表側表示になっているため、自分フィールドの《魔法都市エンディミオン》の魔力カウンターを１つ取り除いて破壊を防げます。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "地属性",
      "race": "機械族",
      "level": 6,
      "attack": 2000,
      "defense": 2000,
      "name": "古代の機械獣",
      "reading": "アンティーク・ギアビースト",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【古代の機械】"
      ],
      "image": "./mr2-34-images/6316.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■特殊召喚の制限\n▷このカードは特殊召喚できない。\n\n■戦闘で破壊した相手モンスターの効果を無効にする\n▷[DS表③ダメージ計算時]にこのカードとの戦闘で相手の効果モンスターの破壊が確定した時点から、そのモンスターの効果を無効にする。戦闘で墓地へ送られた時に発動する効果にも適用する。\n\n■相手の魔法・罠カードの発動を封じる\n▷このカードが攻撃する場合、攻撃宣言時からダメージステップ終了時まで相手は魔法・罠カードを発動できない。既に表側表示で存在する魔法・罠カードの効果の発動は封じない。",
      "qa": [
        {
          "managementId": "R-F5F6BADF",
          "question": "このカードが裏側守備表示の《ライトロード・ハンター ライコウ》を攻撃し、戦闘で破壊した場合、リバース効果は発動しますか？",
          "answer": "はい、発動します。ただし、戦闘破壊が既に確定しているため効果は無効になり、カードの破壊もデッキから墓地へ送る処理も行いません。",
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
          "managementId": "R-78E8D690",
          "question": "相手のこのカードが攻撃を宣言した時、自分は《聖なるバリア －ミラーフォース－》を発動できますか？",
          "answer": "いいえ。攻撃宣言時には既に発動を封じる効果が適用されています。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "fusion",
      "monsterTags": [
        "効果モンスター",
        "融合"
      ],
      "attribute": "闇属性",
      "race": "悪魔族",
      "level": 5,
      "attack": 2000,
      "defense": 1200,
      "name": "魔人 ダーク・バルター",
      "reading": "まじん　ダーク・バルター",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/5302.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■融合素材の指定\n▷融合召喚には《憑依するブラッド・ソウル》と《辺境の大賢者》を使用する。融合素材の代わりにできるモンスターは使用できない。\n\n■通常魔法カードの効果を無効にする\n▷通常魔法カードの発動に直接チェーンし、１０００ライフポイントを払って発動できる。その通常魔法カードの効果を無効にする。\n\n■戦闘で破壊したモンスターの効果を無効にする\n▷[DS表③ダメージ計算時]にこのカードとの戦闘で効果モンスターの破壊が確定した時点から、そのモンスターの効果を無効にする。チェーンブロックを作らない。",
      "qa": [
        {
          "managementId": "R-0E53D2B3",
          "question": "このカードで《光の護封剣》の効果を無効にした場合、《光の護封剣》はすぐに墓地へ送られますか？",
          "answer": "いいえ。カードの発動は無効になっていないため、《光の護封剣》は効果が無効のまま、テキストに記載された期間フィールドに残ります。",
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
          "managementId": "R-1FE4AC00",
          "question": "このカードが相手の《クリッター》を戦闘で破壊した場合、効果を無効にするために１０００ライフポイントを払いますか？",
          "answer": "いいえ。ライフポイントを払うのは通常魔法カードの効果を無効にする場合だけです。",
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
      "referenceStage": "③ ダメージ計算時",
      "originalReferenceStage": "③ ダメージ計算時",
      "referenceStages": [
        "③ ダメージ計算時"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "闇属性",
      "race": "悪魔族",
      "level": 4,
      "attack": 1800,
      "defense": 400,
      "name": "暗黒界の狂王 ブロン",
      "reading": "あんこくかいのきょうおう　ブロン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【暗黒界】"
      ],
      "image": "./mr2-34-images/6503.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■戦闘ダメージを与えた時に手札を捨てる\n▷このカードが相手に戦闘ダメージを与えた時、[DS表④ダメージ計算後]に発動できる。効果処理時に自分の手札を１枚選んで捨てる。直接攻撃でなくても発動できる。",
      "qa": [
        {
          "managementId": "R-5EF2E8FB",
          "question": "このカードの効果で手札の《暗黒界の狩人 ブラウ》を捨てた場合、いつドローしますか？",
          "answer": "このカードの効果を含む一連のチェーン処理が終了した後、改めて《暗黒界の狩人 ブラウ》の効果が発動します。自分のカードの効果で捨てたので、１枚ドローします。",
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
          "managementId": "R-DB3172A9",
          "question": "攻撃力の高いこのカードで守備表示モンスターを戦闘で破壊しましたが、相手に戦闘ダメージを与えていません。効果を発動できますか？",
          "answer": "いいえ。相手に戦闘ダメージを与える必要があります。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター",
        "特殊召喚"
      ],
      "attribute": "闇属性",
      "race": "爬虫類族",
      "level": 10,
      "attack": 0,
      "defense": 0,
      "name": "毒蛇神ヴェノミナーガ",
      "reading": "どくじゃしんヴェノミナーガ",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【ヴェノム】"
      ],
      "image": "./mr2-34-images/7184.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■特殊召喚の条件\n▷通常召喚できない。《蛇神降臨》またはこのカード自身の効果でのみ特殊召喚できる。\n\n■攻撃力のアップと他のカードの効果に対する耐性\n▷自分の墓地の爬虫類族モンスター１体につき攻撃力が５００アップする。フィールドに表側表示で存在する限り、他のカードの効果の対象にならず、他のカードの効果を受けない。\n\n■戦闘で破壊された場合に墓地から特殊召喚する\n▷戦闘で破壊され墓地へ送られた時、[DS表⑥ダメージステップ終了時]に自分の墓地の他の爬虫類族モンスター１体を除外して発動できる。墓地からこのカードを特殊召喚する。\n\n■ハイパーヴェノムカウンターによる勝利\n▷このカードが相手に戦闘ダメージを与えた時、[DS表④ダメージ計算後]に必ず発動する。このカードにハイパーヴェノムカウンターを１つ置く。３つ置かれた時、このカードのコントローラーはデュエルに勝利する。勝利の判定はチェーンブロックを作らない。\n[[補足:発動の制限と調整中の個別例]]\n2012年4月9日付では《Ｎｏ．１６ 色の支配者ショック・ルーラー》や《暴君の暴言》の適用中も、カウンターを置く効果が発動すると回答されている。一方、《エレキツネ》の効果を適用したターンについては同年5月26日付で調整中。《あまのじゃくの呪い》との攻撃力の処理も同年7月12日付で調整中。また、《スキルドレイン》の適用中に２枚目を発動し、チェーンして１枚目を《サイクロン》で破壊した場合に耐性が適用されるかは2013年3月24日付で調整中。これら３例は個別の結論を保留する。\n遊戯王カードWiki（2014/03/08 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-6CF77C5B",
          "question": "ハイパーヴェノムカウンターを３つ置くには、このカードで３回直接攻撃する必要がありますか？",
          "answer": "いいえ。相手モンスターとの戦闘で相手に戦闘ダメージを与えた場合も、カウンターを１つ置きます。",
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
          "managementId": "R-2725C976",
          "question": "《スキルドレイン》が既に適用されている状況でこのカードが特殊召喚された場合、攻撃力はどうなりますか？",
          "answer": "０になります。このカードの効果が適用される前に無効になるためです。反対に、このカードの耐性が既に適用されている状態で《スキルドレイン》が発動しても、このカードの効果は無効になりません。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2014/03/08 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C6%C7%BC%D8%BF%C0%A5%F4%A5%A7%A5%CE%A5%DF%A5%CA%A1%BC%A5%AC%A1%D5&age=42"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター",
        "スピリット"
      ],
      "attribute": "炎属性",
      "race": "ドラゴン族",
      "level": 7,
      "attack": 2600,
      "defense": 3100,
      "name": "八俣大蛇",
      "reading": "ヤマタノドラゴン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【スピリット】"
      ],
      "image": "./mr2-34-images/5377.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■特殊召喚の制限と手札に戻る効果\n▷特殊召喚できない。召喚・リバースしたターンのエンドフェイズに必ず発動する。このカードを元々の持ち主の手札に戻す。\n\n■手札が５枚になるまでドローする\n▷このカードが相手に戦闘ダメージを与えた時、[DS表④ダメージ計算後]に必ず発動する。効果処理時の自分の手札が５枚になるまでドローする。",
      "qa": [
        {
          "managementId": "R-318A6BBF",
          "question": "このカードが相手に戦闘ダメージを与えた時、自分の手札が既に５枚ある場合も効果は発動しますか？",
          "answer": "はい、発動します。効果処理時にも５枚以上ある場合はドローしません。",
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
          "managementId": "R-3D7869C7",
          "question": "自分の手札が２枚の状態でこのカードが相手に戦闘ダメージを与えました。このカード自身が手札に戻る分も含めてドローしますか？",
          "answer": "いいえ。効果処理時の手札が２枚なら３枚ドローします。このカードが手札に戻る効果はエンドフェイズに別に発動します。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "永続罠",
      "name": "追い剥ぎゴブリン",
      "reading": "おいはぎゴブリン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/4876.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■相手の手札をランダムに捨てる\n▷自分のモンスターが相手に戦闘ダメージを与えた時、既に表側表示のこのカードの効果が[DS表④ダメージ計算後]に必ず発動する。相手の手札をランダムに１枚捨てる。\n▷ダメージステップに入ってからセットされているこのカードを発動する事はできない。",
      "qa": [
        {
          "managementId": "R-0977AA21",
          "question": "自分のモンスターが相手に戦闘ダメージを与え、相手が《冥府の使者ゴーズ》の効果を発動する場合、どちらを先に処理しますか？",
          "answer": "このカードの強制効果がチェーン１、相手の《冥府の使者ゴーズ》の任意効果がチェーン２となります。先に《冥府の使者ゴーズ》を特殊召喚し、その後、相手の手札が残っていればランダムに１枚捨てます。",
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
          "managementId": "R-1ECFF186",
          "question": "自分のモンスターの効果で相手にダメージを与えた場合にも発動しますか？",
          "answer": "いいえ。効果ダメージでは発動しません。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "永続罠",
      "name": "門前払い",
      "reading": "もんぜんばらい",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/5918.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■戦闘ダメージを与えたモンスターを手札に戻す\n▷どちらかのモンスターがプレイヤーに戦闘ダメージを与えた場合、既に表側表示のこのカードの効果が[DS表④ダメージ計算後]に必ず発動する。戦闘ダメージを与えたモンスターを元々の持ち主の手札に戻す。\n▷ダメージステップに入ってからセットされているこのカードを発動する事はできない。",
      "qa": [
        {
          "managementId": "R-14A9DD5D",
          "question": "自分の攻撃力１５００のモンスターが相手の守備力２０００の守備表示モンスターを攻撃し、自分が５００の戦闘ダメージを受けました。どちらが手札に戻りますか？",
          "answer": "相手の守備表示モンスターが元々の持ち主の手札に戻ります。戦闘ダメージを与えたのはそのモンスターです。",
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
          "managementId": "R-529403CF",
          "question": "相手のエクシーズモンスターから戦闘ダメージを受けた場合、そのモンスターとエクシーズ素材はどうなりますか？",
          "answer": "エクシーズモンスターは元々の持ち主のエクストラデッキに戻り、エクシーズ素材は墓地へ送られます。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "monster",
      "cardClass": "ritual",
      "monsterTags": [
        "効果モンスター",
        "儀式"
      ],
      "attribute": "光属性",
      "race": "天使族",
      "level": 8,
      "attack": 2300,
      "defense": 2000,
      "name": "破滅の女神ルイン",
      "reading": "はめつのめがみルイン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/6612.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■儀式召喚\n▷《エンド・オブ・ザ・ワールド》で儀式召喚する場合、自分の手札・フィールドからレベルの合計が８になるようにモンスターをリリースする。\n\n■続けて攻撃する\n▷このカードの攻撃で相手モンスターの戦闘破壊が確定した場合、1103・1209・1402のいずれも[DS表④ダメージ計算後]に発動できる。次のバトルステップに、このカードでもう１度だけ続けて攻撃できる。\n[[補足:1103を含めてダメージ計算後とする理由]]\n遊戯王カードWikiの2012年10月24日付の個別回答はダメージ計算後。1103に該当する版にはこの質問への回答がなく、同時期の《コアキメイル・ベルグザーク》の旧回答だけを根拠にこのカードも終了時だったとは断定できない。当サイトでは、このカードのマスタールール２期間内の個別回答を1103にもさかのぼって適用し、1103・1209・1402の全てで④ダメージ計算後として扱う。2018年4月1日付の公式補足情報ではダメージステップ終了時となっている。\n遊戯王カードWiki（2011/08/09 版）\n遊戯王カードWiki（2012/10/25 版）\n公式カードデータベース　補足情報（2018/04/01）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-8E5E4CA0",
          "question": "このカードで相手の《キラー・トマト》を戦闘で破壊しました。もう１度攻撃する効果と《キラー・トマト》の効果は同じチェーンで発動しますか？",
          "answer": "いいえ。1103・1209・1402ともに、このカードの効果はダメージ計算後に発動します。《キラー・トマト》の効果は戦闘で破壊され墓地へ送られたダメージステップ終了時に発動します。\n[[補足:裁定の経緯]]\n1103当時の個別回答は未確認。類似する《コアキメイル・ベルグザーク》には発動時期の異なる記録があるため、当サイトでは《破滅の女神ルイン》自身の2012年10月24日付の回答を３環境に採用している。\n[[/補足]]",
          "environments": [
            "1103",
            "1209",
            "1402"
          ],
          "supportedEnvironments": [
            "1103",
            "1209",
            "1402"
          ],
          "difficult": true
        },
        {
          "managementId": "R-CDFCEB27",
          "question": "このカードの攻撃で相手モンスターを戦闘で破壊しました。次のバトルステップに相手フィールドにモンスターが存在しない場合、直接攻撃できますか？",
          "answer": "はい。もう１度攻撃する効果を適用していれば、このカードで続けて直接攻撃できます。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/08/09 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C7%CB%CC%C7%A4%CE%BD%F7%BF%C0%A5%EB%A5%A4%A5%F3%A1%D5&age=64"
        },
        {
          "label": "遊戯王カードWiki（2012/10/25 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%C7%CB%CC%C7%A4%CE%BD%F7%BF%C0%A5%EB%A5%A4%A5%F3%A1%D5&age=66"
        },
        {
          "label": "公式カードデータベース　補足情報（2018/04/01）",
          "href": "https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=6612&ope=4&request_locale=ja"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "地属性",
      "race": "戦士族",
      "level": 4,
      "attack": 2000,
      "defense": 200,
      "name": "コアキメイル・ベルグザーク",
      "reading": "コアキメイル・ベルグザーク",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【コアキメイル】"
      ],
      "image": "./mr2-34-images/8516.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■エンドフェイズの維持コスト\n▷自分のエンドフェイズ毎に手札の《コアキメイルの鋼核》１枚を墓地へ送るか、手札の戦士族モンスター１体を相手に見せる。どちらも行わない場合、このカードを破壊する。チェーンブロックを作らない。\n\n■続けて攻撃する\n▷このカードの攻撃で相手モンスターを戦闘で破壊した場合、続けてもう１度だけ攻撃する効果を発動できる。発動時期は、1103では[DS表⑥ダメージステップ終了時]、1209・1402では[DS表④ダメージ計算後]となる。実際に攻撃を宣言するのは次のバトルステップとなる。\n[[補足:連続攻撃の発動時期に関する回答の変遷]]\n2010年2月15日付の回答ではダメージステップ終了時で、《キラー・トマト》などと同じチェーンを組む。2011年9月16日の版にもこの記載がある。2011年12月30日付の回答でダメージ計算後となり、2012年10月24日付も同じ。2016年11月10日付の公式補足情報は再びダメージステップ終了時。実際に取扱いが変わった日付までは確認できない。\n遊戯王カードWiki（2011/09/16 版）\n遊戯王カードWiki（2011/12/31 版）\n遊戯王カードWiki（2012/10/25 版）\n公式カードデータベース　補足情報（2016/11/10）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-8DF1998F",
          "question": "このカードで相手の《キラー・トマト》を戦闘で破壊しました。もう１度攻撃する効果と《キラー・トマト》の効果は同じチェーンで発動しますか？",
          "answer": "1103では、両方の効果を発動する場合、ダメージステップ終了時に同じチェーンを組みます。\n1209・1402では、このカードの効果がダメージ計算後に先に発動します。《キラー・トマト》の効果はダメージステップ終了時に別のチェーンで発動します。",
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
          "managementId": "R-84D3E2C4",
          "question": "このカードの効果で２回目の攻撃を行い、さらに相手モンスターを戦闘で破壊しました。３回目の攻撃はできますか？",
          "answer": "いいえ。この効果で続けて攻撃できるのは１度だけです。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/09/16 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%B3%A5%A2%A5%AD%A5%E1%A5%A4%A5%EB%A1%A6%A5%D9%A5%EB%A5%B0%A5%B6%A1%BC%A5%AF%A1%D5&age=47"
        },
        {
          "label": "遊戯王カードWiki（2011/12/31 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%B3%A5%A2%A5%AD%A5%E1%A5%A4%A5%EB%A1%A6%A5%D9%A5%EB%A5%B0%A5%B6%A1%BC%A5%AF%A1%D5&age=48"
        },
        {
          "label": "遊戯王カードWiki（2012/10/25 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%B3%A5%A2%A5%AD%A5%E1%A5%A4%A5%EB%A1%A6%A5%D9%A5%EB%A5%B0%A5%B6%A1%BC%A5%AF%A1%D5&age=50"
        },
        {
          "label": "公式カードデータベース　補足情報（2016/11/10）",
          "href": "https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=8516&ope=4&request_locale=ja"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "炎属性",
      "race": "炎族",
      "level": 3,
      "attack": 300,
      "defense": 1300,
      "name": "ヴォルカニック・カウンター",
      "reading": "ヴォルカニック・カウンター",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【ヴォルカニック】"
      ],
      "image": "./mr2-34-images/7415.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■墓地の自身を除外してダメージを与える\n▷このカードが自分の墓地に存在し、自分が戦闘ダメージを受けた時、[DS表④ダメージ計算後]に必ず発動する。効果処理時に墓地のこのカードを除外し、自分の墓地に同名カード以外の炎属性モンスターが存在する場合、受けた戦闘ダメージと同じ数値の効果ダメージを相手に与える。除外とダメージは同時に行う扱いとなる。",
      "qa": [
        {
          "managementId": "R-D76E8073",
          "question": "自分の墓地に炎属性モンスターがこのカードしか存在しない場合、墓地に残しておく事はできますか？",
          "answer": "いいえ。効果は必ず発動し、このカードを除外します。他のカード名の炎属性モンスターが存在しなければ、ダメージは与えません。",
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
          "managementId": "R-A619CED9",
          "question": "自分の墓地にこのカードが２枚と別の炎属性モンスターが１体存在します。１０００の戦闘ダメージを受けた場合、相手が受けるダメージはいくつですか？",
          "answer": "合計２０００です。２枚がそれぞれ発動し、各効果の処理時に条件を満たしていれば１０００ずつ与えます。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "速攻魔法",
      "name": "ヘル・テンペスト",
      "reading": "ヘル・テンペスト",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/6090.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■お互いのデッキ・墓地のモンスターを除外する\n▷自分が１度の戦闘で３０００以上の戦闘ダメージを受けた時、[DS表④ダメージ計算後]に発動できる。お互いのデッキ・墓地のモンスターを全て除外する。\n[[補足:《墓守の使い魔》と《次元の裂け目》が適用されている場合]]\nこのカードの処理で相手のデッキにモンスターが存在しない事が確定し、その後に《次元の裂け目》と《墓守の使い魔》を発動した例。2011年6月26日付は調整中で、2012年3月7日付の回答では相手は攻撃宣言できない。\n遊戯王カードWiki（2011/08/29 版）\n遊戯王カードWiki（2012/11/27 版）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-E78CE8B3",
          "question": "攻撃力０の自分のモンスターで攻撃力３０００の相手モンスターを攻撃し、自分が３０００の戦闘ダメージを受けました。戦闘で破壊される自分のモンスターも除外されますか？",
          "answer": "いいえ。このカードの効果処理時には、戦闘で破壊されるモンスターはまだフィールドに存在します。その後、ダメージステップ終了時に墓地へ送られます。",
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
          "managementId": "R-98658B15",
          "question": "同じバトルフェイズに１５００の戦闘ダメージを２回受けた場合も発動できますか？",
          "answer": "いいえ。１度に３０００以上の戦闘ダメージを受ける必要があります。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/08/29 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%D8%A5%EB%A1%A6%A5%C6%A5%F3%A5%DA%A5%B9%A5%C8%A1%D5&age=69"
        },
        {
          "label": "遊戯王カードWiki（2012/11/27 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%D8%A5%EB%A1%A6%A5%C6%A5%F3%A5%DA%A5%B9%A5%C8%A1%D5&age=71"
        }
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "通常罠",
      "name": "ダメージ・コンデンサー",
      "reading": "ダメージ・コンデンサー",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/6582.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■受けた戦闘ダメージ以下の攻撃力のモンスターを特殊召喚する\n▷自分が戦闘ダメージを受けた時、[DS表④ダメージ計算後]に手札を１枚捨てて発動できる。実際に受けた戦闘ダメージの数値以下の攻撃力を持つモンスター１体を、効果処理時に自分のデッキから選んで表側攻撃表示で特殊召喚する。",
      "qa": [
        {
          "managementId": "R-C4340A1D",
          "question": "自分のモンスターゾーンが全て埋まっている状況で、自分のモンスター１体が戦闘で破壊される事が決まり、自分が戦闘ダメージを受けました。このカードを発動できますか？",
          "answer": "いいえ。ダメージ計算後には戦闘で破壊されるモンスターがまだ存在し、特殊召喚するための空きがありません。",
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
          "managementId": "R-DB9E2A17",
          "question": "このカードの効果で、受けた戦闘ダメージと同じ攻撃力のモンスターを守備表示で特殊召喚できますか？",
          "answer": "いいえ。受けた戦闘ダメージと同じ攻撃力のモンスターを選ぶ事はできますが、表側攻撃表示で特殊召喚します。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "永続罠",
      "name": "ダメージ＝レプトル",
      "reading": "ダメージイコールレプトル",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/7167.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■爬虫類族モンスターの戦闘でダメージを受けた時\n▷１ターンに１度、爬虫類族モンスターの戦闘で自分が戦闘ダメージを受けた時、既に表側表示のこのカードの効果を[DS表④ダメージ計算後]に発動できる。受けたダメージの数値以下の攻撃力を持つ爬虫類族モンスター１体を自分のデッキから特殊召喚する。\n▷この効果を使用するには、ダメージステップに入る前にこのカードを発動しておく必要がある。\n[[補足:セットした状態から発動できるか]]\nマスタールール２期間中の遊戯王カードWiki本文には、ダメージステップに入る前に表側表示にしておく必要があると記載されている。2015年3月26日付の公式補足情報では、特殊召喚する効果も同時に発動する場合に限り、ダメージ計算後にカードの発動も可能。当時の本文に従い、後年の処理は採用しない。期間内に変更された日付は確認できない。\n遊戯王カードWiki（2011/07/04 版）\n遊戯王カードWiki（2013/08/10 版）\n公式カードデータベース　補足情報（2015/03/26）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-8E0A834C",
          "question": "相手の爬虫類族モンスターの直接攻撃で自分が戦闘ダメージを受けた場合にも、このカードの効果を発動できますか？",
          "answer": "はい。戦闘を行った爬虫類族モンスターは自分・相手のどちらのモンスターでも構いません。",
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
          "managementId": "R-9C479927",
          "question": "《ダメージ・コンデンサー》と同じようにセットされているこのカードをダメージ計算後に表側表示にして特殊召喚できますか？",
          "answer": "いいえ。ダメージステップに入る前にカードの発動を済ませておく必要があります。\n[[補足:裁定の経緯]]\n当時の遊戯王カードWikiはカードの発動をダメージステップ前までとしている。2015年3月の公式補足情報では、特殊召喚する効果と同時であればカードの発動も可能だが、マスタールール２では当時の記録を採用する。\n[[/補足]]",
          "environments": [
            "1103",
            "1209",
            "1402"
          ],
          "supportedEnvironments": [
            "1103",
            "1209",
            "1402"
          ],
          "difficult": true
        }
      ],
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2011/07/04 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%C0%A5%E1%A1%BC%A5%B8%A1%E1%A5%EC%A5%D7%A5%C8%A5%EB%A1%D5&age=54"
        },
        {
          "label": "遊戯王カードWiki（2013/08/10 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%C0%A5%E1%A1%BC%A5%B8%A1%E1%A5%EC%A5%D7%A5%C8%A5%EB%A1%D5&age=59"
        },
        {
          "label": "公式カードデータベース　補足情報（2015/03/26）",
          "href": "https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=7167&ope=4&request_locale=ja"
        }
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター",
        "チューナー"
      ],
      "attribute": "地属性",
      "race": "獣族",
      "level": 3,
      "attack": 1600,
      "defense": 200,
      "name": "Ｘ－セイバー エアベルン",
      "reading": "エックス－セイバー　エアベルン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【Xセイバー】"
      ],
      "image": "./mr2-34-images/7537.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■直接攻撃で戦闘ダメージを与えた時\n▷このカードが直接攻撃で相手に戦闘ダメージを与えた時、[DS表④ダメージ計算後]に必ず発動する。相手の手札をランダムに１枚捨てる。",
      "qa": [
        {
          "managementId": "R-24A75BD7",
          "question": "このカードが相手の攻撃表示モンスターを戦闘で破壊し、相手に戦闘ダメージを与えた場合も手札を捨てさせますか？",
          "answer": "いいえ。直接攻撃で戦闘ダメージを与えた場合に限ります。",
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
          "managementId": "R-511FE950",
          "question": "このカードの効果で相手の手札から《暗黒界の狩人 ブラウ》を捨てた場合、相手は何枚ドローしますか？",
          "answer": "２枚です。自分のカードの効果で相手の手札から墓地へ捨てたため、相手は通常の１枚に加えてさらに１枚ドローします。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター",
        "チューナー"
      ],
      "attribute": "光属性",
      "race": "雷族",
      "level": 3,
      "attack": 300,
      "defense": 0,
      "name": "エレキンメダイ",
      "reading": "エレキンメダイ",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [
        "【エレキ】"
      ],
      "image": "./mr2-34-images/9322.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■直接攻撃で戦闘ダメージを与えた時\n▷このカードが直接攻撃で相手に戦闘ダメージを与えた時、[DS表④ダメージ計算後]に必ず発動する。相手の手札をランダムに１枚捨てる。このカード自身には相手モンスターが存在する場合に直接攻撃できる効果はない。",
      "qa": [
        {
          "managementId": "R-20CA0742",
          "question": "他のカードの効果でこのカードが直接攻撃し、相手に戦闘ダメージを与えた場合も発動しますか？",
          "answer": "はい。直接攻撃によって戦闘ダメージを与えているため、発動します。",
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
          "managementId": "R-15D8DB3B",
          "question": "相手の手札が０枚の場合もこのカードの効果は発動しますか？",
          "answer": "はい、発動します。効果処理時にも手札が０枚の場合、捨てる処理は行いません。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "水属性",
      "race": "海竜族",
      "level": 4,
      "attack": 1800,
      "defense": 400,
      "name": "アームズ・シーハンター",
      "reading": "アームズ・シーハンター",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/8316.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■戦闘を行った効果モンスターの効果を無効にする\n▷このカード以外の水属性モンスターが自分フィールドに表側表示で存在する場合、[DS表④ダメージ計算後]に必ず発動する。このカードと戦闘を行った効果モンスターの効果を無効にする。効果処理時にも自分フィールドに他の水属性モンスターが必要となる。\n\n■他の水属性モンスターを代わりに破壊する\n▷表側表示のこのカードが戦闘・効果で破壊される場合、代わりに自分フィールドの表側表示のレベル３以下の水属性モンスター１体を破壊できる。戦闘の場合、[DS表③ダメージ計算時]に適用するかどうかを決め、[DS表④ダメージ計算後]にそのモンスターを破壊する。チェーンブロックを作らない。",
      "qa": [
        {
          "managementId": "R-CF762D73",
          "question": "自分の他の水属性モンスターが存在し、このカードだけが戦闘で破壊される場合も、戦闘を行った相手モンスターの効果を無効にできますか？",
          "answer": "はい。このカードが戦闘で破壊される場合も効果は発動します。効果処理時にも他の水属性モンスターが自分フィールドに存在していれば、無効になります。",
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
          "managementId": "R-E05A1738",
          "question": "自分フィールドの他の水属性モンスターが１体だけで、そのモンスターをこのカードの代わりに破壊しました。相手モンスターの効果を無効にできますか？",
          "answer": "いいえ。代わりに破壊した結果、自分フィールドにこのカード以外の水属性モンスターが存在しなくなるためです。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ]
    },
    {
      "type": "monster",
      "cardClass": "effect",
      "monsterTags": [
        "効果モンスター"
      ],
      "attribute": "炎属性",
      "race": "植物族",
      "level": 8,
      "attack": 2200,
      "defense": 0,
      "name": "フェニキシアン・クラスター・アマリリス",
      "reading": "フェニキシアン・クラスター・アマリリス",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/8159.webp",
      "damageStepGuide": true,
      "basicHeading": "基本情報",
      "overview": "■特殊召喚の制限\n▷通常召喚できる。特殊召喚できるのは《フェニキシアン・シード》またはこのカード自身の効果による場合に限る。\n\n■攻撃した場合に自身を破壊する\n▷このカードが攻撃した場合、[DS表④ダメージ計算後]にこのカードを破壊する。チェーンブロックを作らない。このカードの戦闘破壊が確定している場合は適用しない。\n\n■破壊され墓地へ送られた時\n▷自分フィールドのこのカードが破壊され墓地へ送られた時、墓地で必ず発動し、相手に８００ダメージを与える。自身の効果で破壊された場合は[DS表④ダメージ計算後]、戦闘で破壊され墓地へ送られた場合は[DS表⑥ダメージステップ終了時]に発動する。\n\n■墓地から特殊召喚する\n▷自分のエンドフェイズに、自分の墓地の他の植物族モンスター１体を除外して発動できる。このカードを自分の墓地から表側守備表示で特殊召喚する。\n[[補足:墓地から特殊召喚する効果の分類]]\n遊戯王カードWikiの2009年2月19日付の個別回答と2013年11月の本文では起動効果とされている。2016年12月1日付の公式補足情報では誘発効果。マスタールール２では当時の分類を採用し、発動時期は自分のエンドフェイズに限る。\n遊戯王カードWiki（2013/11/25 版）\n公式カードデータベース　補足情報（2016/12/01）\n[[/補足]]",
      "qa": [
        {
          "managementId": "R-9FD7F8FA",
          "question": "このカードで攻撃力の高い相手モンスターを攻撃し、このカードの戦闘破壊が確定しました。ダメージ計算後に自身の効果で破壊されますか？",
          "answer": "いいえ。戦闘で破壊され、ダメージステップ終了時に墓地へ送られます。８００ダメージを与える効果はその時に発動します。",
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
          "managementId": "R-A7A78C35",
          "question": "《おろかな埋葬》でこのカードをデッキから墓地へ送った場合、そのターンのエンドフェイズに自身の効果で特殊召喚できますか？",
          "answer": "はい。自分の墓地の他の植物族モンスター１体を除外できれば発動できます。あらかじめ《フェニキシアン・シード》の効果で特殊召喚しておく必要はありません。",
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
      "referenceStage": "④ ダメージ計算後",
      "originalReferenceStage": "④ ダメージ計算後",
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2013/11/25 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%A5%D5%A5%A7%A5%CB%A5%AD%A5%B7%A5%A2%A5%F3%A1%A6%A5%AF%A5%E9%A5%B9%A5%BF%A1%BC%A1%A6%A5%A2%A5%DE%A5%EA%A5%EA%A5%B9%A1%D5&age=76"
        },
        {
          "label": "公式カードデータベース　補足情報（2016/12/01）",
          "href": "https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=8159&ope=4&request_locale=ja"
        }
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "速攻魔法",
      "name": "サイクロン",
      "reading": "サイクロン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/4909.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■魔法・罠カード１枚を破壊する\n▷フィールドの魔法・罠カード１枚を対象として発動できる。表側表示・裏側表示のどちらも選べる。発動したこのカード自身は対象にできない。\n▷自分のターンは手札から発動できる。セットしたターンには発動できず、次のターン以降は相手ターンでも発動できる。カードを破壊しても、その発動や効果を無効にはしない。",
      "qa": [
        {
          "managementId": "R-D47CF492",
          "question": "相手の《おろかな埋葬》の発動にチェーンし、このカードで《おろかな埋葬》を破壊した場合、相手はモンスターを墓地へ送りますか？",
          "answer": "はい。《おろかな埋葬》は破壊されますが、その効果は通常通り処理されます。",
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
          "managementId": "R-4682B622",
          "question": "相手の《リビングデッドの呼び声》の発動にチェーンし、このカードで破壊した場合、対象のモンスターは特殊召喚されますか？",
          "answer": "いいえ。永続罠の《リビングデッドの呼び声》が効果処理時にフィールドに表側表示で存在しないため、特殊召喚する処理は行いません。",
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
      "referenceStage": "汎用カード",
      "originalReferenceStage": "汎用カード",
      "referenceStages": [
        "汎用カード"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "通常魔法",
      "name": "大嵐",
      "reading": "おおあらし",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/4891.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■フィールドの魔法・罠カードを全て破壊する\n▷自分のメインフェイズに、このカード以外の魔法・罠カードがフィールドに存在する場合に発動できる。効果処理時にお互いのフィールドの魔法・罠カードを全て同時に破壊する。対象を取らない。",
      "qa": [
        {
          "managementId": "R-3F64BE12",
          "question": "相手の魔法・罠カードが１枚だけ存在する時、自分がこのカードを発動しました。相手がチェーンして《リビングデッドの呼び声》を発動した場合、どうなりますか？",
          "answer": "先に《リビングデッドの呼び声》の効果でモンスターが特殊召喚されます。その後、このカードで《リビングデッドの呼び声》が破壊され、その効果で特殊召喚されたモンスターも破壊されます。",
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
          "managementId": "R-D6F78E6A",
          "question": "このカードで自分フィールドの魔法・罠カード２枚と相手フィールドの魔法・罠カード１枚が破壊される場合、自分は《スターライト・ロード》を発動できますか？",
          "answer": "はい。このカードの効果で自分フィールドのカードが２枚以上破壊される場合、自分が発動したこのカードにもチェーンできます。",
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
      "referenceStage": "汎用カード",
      "originalReferenceStage": "汎用カード",
      "referenceStages": [
        "汎用カード"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "通常魔法",
      "name": "ハリケーン",
      "reading": "ハリケーン",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/4910.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■フィールドの魔法・罠カードを全て手札に戻す\n▷自分のメインフェイズに、このカード以外の魔法・罠カードがフィールドに存在する場合に発動できる。お互いのフィールドの魔法・罠カードを全て元々の持ち主の手札に戻す。対象を取らない。\n▷発動後にフィールドに残らない通常罠・速攻魔法など、既に発動して一連のチェーン処理後に墓地へ送られるカードは手札に戻らない。このカード自身も手札に戻らない。",
      "qa": [
        {
          "managementId": "R-B9494D9E",
          "question": "このカードにチェーンして相手がセットしていた《サイクロン》を発動しました。その《サイクロン》は手札に戻りますか？",
          "answer": "いいえ。発動した《サイクロン》は一連のチェーン処理後に墓地へ送られます。",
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
          "managementId": "R-FE8DE18B",
          "question": "このカードの発動にチェーンして相手が《リビングデッドの呼び声》を発動した場合、そのカードは手札に戻りますか？",
          "answer": "はい。特殊召喚する処理を行った後、《リビングデッドの呼び声》は手札に戻ります。通常はフィールドを離れた事により、特殊召喚したモンスターも破壊されます。",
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
      "referenceStage": "汎用カード",
      "originalReferenceStage": "汎用カード",
      "referenceStages": [
        "汎用カード"
      ]
    },
    {
      "type": "trap",
      "monsterTags": [],
      "trapType": "通常罠",
      "name": "サンダー・ブレイク",
      "reading": "サンダー・ブレイク",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/5544.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■フィールドのカード１枚を破壊する\n▷手札を１枚捨て、フィールドのカード１枚を対象として発動できる。自分・相手のどちらのカードも対象にでき、裏側表示のカードも選べる。ダメージステップには発動できない。",
      "qa": [
        {
          "managementId": "R-B261FF41",
          "question": "このカードの発動コストとして《暗黒界の狩人 ブラウ》を捨てました。ドローする効果は発動しますか？",
          "answer": "いいえ。カードの効果で捨てられた場合には該当しません。",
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
          "managementId": "R-9421742B",
          "question": "このカードの発動コストとして《ダンディライオン》を墓地へ捨てました。綿毛トークンを特殊召喚する効果はいつ発動しますか？",
          "answer": "このカードの発動を含む一連のチェーン処理が終了した後、改めて墓地で発動します。コストとして墓地へ送られた場合も発動します。",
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
      "referenceStage": "汎用カード",
      "originalReferenceStage": "汎用カード",
      "referenceStages": [
        "汎用カード"
      ]
    },
    {
      "type": "spell",
      "monsterTags": [],
      "spellType": "通常魔法",
      "name": "おろかな埋葬",
      "reading": "おろかなまいそう",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "specialTags": [],
      "image": "./mr2-34-images/5236.webp",
      "damageStepGuide": false,
      "basicHeading": "基本情報",
      "overview": "■デッキからモンスターを墓地へ送る\n▷自分のメインフェイズに、自分のデッキにモンスターが存在する場合に発動できる。効果処理時に自分のデッキからモンスター１体を選んで墓地へ送る。墓地へ送るモンスターは発動時に選ばない。",
      "qa": [
        {
          "managementId": "R-F18F4458",
          "question": "《マクロコスモス》の適用中にこのカードを発動できますか？",
          "answer": "はい、発動できます。選んだモンスターは墓地へ送られずに除外されます。",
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
          "managementId": "R-4AD16C1A",
          "question": "このカードの効果で《ダンディライオン》を墓地へ送った場合、綿毛トークンを特殊召喚する効果をこのカードにチェーンして発動しますか？",
          "answer": "いいえ。このカードの効果処理が終了した後、改めて墓地で発動します。",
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
      "referenceStage": "汎用カード",
      "originalReferenceStage": "汎用カード",
      "referenceStages": [
        "汎用カード"
      ]
    }
  ],
  "append": [
    {
      "name": "冥界の魔王 ハ・デス",
      "qa": [
        {
          "managementId": "R-308B924E",
          "question": "自分フィールドにこのカードが存在し、自分の他の悪魔族モンスターが相手の《キラー・トマト》を戦闘で破壊して墓地へ送りました。相手はデッキからモンスターを特殊召喚できますか？",
          "answer": "いいえ。《キラー・トマト》の効果を発動する事はできますが、戦闘破壊が確定した時点からこのカードの効果が適用されているため、効果は無効になります。",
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
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "addendum": "[[補足:《グレイヴ・キーパー》の適用中に《ナーガ》を戦闘で破壊した場合]]\nこのカードが《ナーガ》を戦闘で破壊し、《グレイヴ・キーパー》の効果で《ナーガ》がデッキに戻った場合に、その効果が発動するかは2012年4月13日付で調整中。墓地へ送られた場合の処理からは結論を出さず、保留とする。\n遊戯王カードWiki（2013/07/01 版）\n[[/補足]]",
      "overviewLinks": [
        {
          "label": "遊戯王カードWiki（2013/07/01 版）",
          "href": "https://yugioh-wiki.net/?cmd=backup&page=%A1%D4%CC%BD%B3%A6%A4%CE%CB%E2%B2%A6%20%A5%CF%A1%A6%A5%C7%A5%B9%A1%D5&age=62"
        }
      ]
    },
    {
      "name": "蘇りし魔王 ハ・デス",
      "qa": [
        {
          "managementId": "R-5A0A640D",
          "question": "自分フィールドにこのカードと《アンデットワールド》が存在します。元々は戦士族である自分のモンスターが相手の《クリッター》を戦闘で破壊して墓地へ送った場合、その効果は無効になりますか？",
          "answer": "はい。戦闘破壊が確定した時点で自分のモンスターはアンデット族です。《クリッター》の効果は発動しますが、無効になります。",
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
      "referenceStages": [
        "③ ダメージ計算時"
      ],
      "addendum": "",
      "overviewLinks": []
    },
    {
      "name": "エレキングコブラ",
      "qa": [
        {
          "managementId": "R-8704DC43",
          "question": "このカードの直接攻撃によって相手に戦闘ダメージを与えました。\nこのカードの効果で、デッキから別の《エレキングコブラ》を手札に加えることはできますか？",
          "answer": "はい、できます。\n《エレキングコブラ》自身も「エレキ」モンスターに含まれます。",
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
          "managementId": "R-014WD1D3",
          "question": "このカードの直接攻撃によって相手に戦闘ダメージを与えました。\n自分のデッキに「エレキ」モンスターが存在しない場合、どうすればよいですか？",
          "answer": "強制効果のため効果は発動しますが、不発となります。\n対戦相手にデッキの確認を依頼し、「エレキ」モンスターがデッキに存在しないことを確認してもらう必要があります。ただし、対戦相手が口頭での説明のみで了承した場合は、その限りではありません。\n\n[[補足:デッキを確認する側の注意点]]\n基本的には、手札に加えられるモンスターが存在しないことの確認を目的として、対戦相手に迷惑をかけない範囲で速やかに処理してください。\n\nただし、円滑な進行を妨げない範囲で制限カード等を把握することについては、テクニックの一つとして禁止・否定はしません。一方で、記憶することを目的として何度も繰り返しデッキを見直すことは控えてください。\n[[/補足]]",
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
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "addendum": "",
      "overviewLinks": []
    },
    {
      "name": "魔鏡導士リフレクト・バウンダー",
      "qa": [
        {
          "managementId": "R-F6515C67",
          "question": "表側攻撃表示のこのカードが相手の《フェニキシアン・クラスター・アマリリス》に攻撃され、相手に効果ダメージを与えました。\n[DS表④ダメージ計算後]に、どちらのモンスターが先に自身の効果で破壊されますか？",
          "answer": "先に《フェニキシアン・クラスター・アマリリス》が破壊されます。\n\n《フェニキシアン・クラスター・アマリリス》の自身を破壊する効果は、チェーンブロックを作らない永続効果です。\n\nその効果が適用された後、このカードの自身を破壊する誘発効果が発動します。",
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
      "referenceStages": [
        "④ ダメージ計算後"
      ],
      "addendum": "",
      "overviewLinks": []
    }
  ],
  "records": {
    "弦魔人ムズムズリズム": [
      {
        "name": "弦魔人ムズムズリズム",
        "en": "Muzurhythm the String Djinn",
        "cid": 10125,
        "passcode": "26563200",
        "stats": {
          "type": "monster",
          "kind": "エクシーズ・効果",
          "historicalCategory": "エクシーズ・効果",
          "attribute": "風属性",
          "race": "悪魔族",
          "rank": 3,
          "atk": 1500,
          "defense": 1000
        },
        "limits": [
          "未登場",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "レベル３モンスター×２\n自分フィールド上の「魔人」と名のついたエクシーズモンスターが相手モンスターを攻撃するダメージステップ時に、このカードのエクシーズ素材を１つ取り除いて発動できる。その攻撃モンスターの攻撃力はエンドフェイズ時まで倍になる。\n「弦魔人ムズムズリズム」の効果は１ターンに１度しか使用できない。"
        },
        "selected": 0,
        "sets": [
          [
            "2012-03-17",
            "ST12-JP040",
            "STARTER DECK 2012",
            "日本語版OCG",
            "v1",
            "st12",
            []
          ]
        ],
        "image": 0
      }
    ],
    "空炎星－サイチョウ": [
      {
        "name": "空炎星－サイチョウ",
        "en": "Brotherhood of the Fire Fist - Rhino",
        "cid": 10509,
        "passcode": "66084673",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "炎属性",
          "race": "獣戦士族",
          "level": 4,
          "atk": 1700,
          "defense": 1400
        },
        "limits": [
          "未登場",
          "未登場",
          "無制限"
        ],
        "texts": {
          "v1": "自分フィールド上の「炎星」と名のついたモンスターが戦闘を行うダメージ計算時に１度だけ、自分フィールド上に表側表示で存在する「炎舞」と名のついた魔法・罠カード１枚と手札の「炎星」と名のついたモンスター１体を墓地へ送って発動できる。戦闘を行う自分のモンスターの攻撃力は、そのダメージ計算時のみ墓地へ送ったモンスターの元々の攻撃力分アップする。"
        },
        "selected": 0,
        "sets": [
          [
            "2013-02-16",
            "LTGY-JP028",
            "ロード・オブ・ザ・タキオンギャラクシー [ LORD OF THE TACHYON GALAXY ]",
            "日本語版OCG",
            "v1",
            "ltgy",
            []
          ]
        ],
        "image": 0
      }
    ],
    "プライドの咆哮": [
      {
        "name": "プライドの咆哮",
        "en": "Prideful Roar",
        "cid": 7922,
        "passcode": "66518841",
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
          "v1": "戦闘ダメージ計算時、自分のモンスターの攻撃力が相手モンスターより低い場合、その攻撃力の差分のライフポイントを払って発動する。ダメージ計算時のみ、自分のモンスターの攻撃力は相手モンスターとの攻撃力の差の数値＋３００ポイントアップする。"
        },
        "selected": 1,
        "sets": [
          [
            "2008-07-19",
            "CSOC-JP067",
            "クロスローズ・オブ・カオス [ CROSSROADS OF CHAOS ]",
            "日本語版OCG",
            "v1",
            "csoc",
            []
          ],
          [
            "2008-12-04",
            "DT04-JP047",
            "デュエルターミナル 「魔轟神復活！！」",
            "日本語版OCG",
            "v1",
            "dt04",
            []
          ]
        ],
        "image": 1
      }
    ],
    "禁じられた聖典": [
      {
        "name": "禁じられた聖典",
        "en": "Forbidden Scripture",
        "cid": 11096,
        "passcode": "54773234",
        "stats": {
          "type": "spell",
          "kind": "速攻魔法",
          "historicalCategory": "速攻魔法"
        },
        "limits": [
          "未登場",
          "未登場",
          "無制限"
        ],
        "texts": {
          "v1": "お互いのモンスターが戦闘を行うダメージ計算時に発動できる。ダメージステップ終了時まで、このカード以外のフィールド上のカードの効果は無効化され、その戦闘のダメージ計算は元々の攻撃力・守備力で行う。"
        },
        "selected": 0,
        "sets": [
          [
            "2014-02-15",
            "PRIO-JP067",
            "プライマル・オリジン [ PRIMAL ORIGIN ]",
            "日本語版OCG",
            "v1",
            "prio",
            []
          ]
        ],
        "image": 0
      }
    ],
    "アルカナフォースⅩⅣ－ＴＥＭＰＥＲＡＮＣＥ": [
      {
        "name": "アルカナフォースⅩⅣ－ＴＥＭＰＥＲＡＮＣＥ",
        "en": "Arcana Force XIV - Temperance",
        "cid": 7587,
        "passcode": "60953118",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "光属性",
          "race": "天使族",
          "level": 6,
          "atk": 2400,
          "defense": 2400
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "手札からこのカードを捨てる事で、自分が受ける戦闘ダメージを１度だけ０にする。\nこのカードが召喚・反転召喚・特殊召喚に成功した時、コイントスを１回行い以下の効果を得る。\n●表：自分が受ける戦闘ダメージは半分になる。\n●裏：相手が受ける戦闘ダメージは半分になる。",
          "v2": "戦闘ダメージ計算時、このカードを手札から捨てて発動できる。その戦闘によって発生する自分への戦闘ダメージは０になる。\nこのカードが召喚・反転召喚・特殊召喚に成功した時、コイントスを１回行い、その裏表によって以下の効果を得る。\n●表：このカードがフィールド上に表側表示で存在する限り、自分が受ける戦闘ダメージは半分になる。\n●裏：このカードがフィールド上に表側表示で存在する限り、相手が受ける戦闘ダメージは半分になる。"
        },
        "selected": 1,
        "sets": [
          [
            "2008-02-23",
            "LODT-JP014",
            "ライト・オブ・デストラクション [ LIGHT OF DESTRUCTION ]",
            "日本語版OCG",
            "v1",
            "lodt",
            []
          ],
          [
            "2012-05-12",
            "DE02-JP117",
            "DUELIST EDITION Volume 2",
            "日本語版OCG",
            "v2",
            "de02",
            []
          ]
        ],
        "image": 0
      }
    ],
    "紫炎の寄子": [
      {
        "name": "紫炎の寄子",
        "en": "Shien's Squire",
        "cid": 9317,
        "passcode": "33883834",
        "stats": {
          "type": "monster",
          "kind": "チューナー・効果",
          "historicalCategory": "チューナー・効果",
          "attribute": "地属性",
          "race": "戦士族",
          "level": 1,
          "atk": 300,
          "defense": 700
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "自分フィールド上に存在する「六武衆」と名のついたモンスターが戦闘を行う場合、そのダメージ計算時にこのカードを手札から墓地へ送って発動する。そのモンスターはこのターン戦闘では破壊されない。"
        },
        "selected": 0,
        "sets": [
          [
            "2010-11-13",
            "STOR-JP026",
            "ストーム・オブ・ラグナロク [ STORM OF RAGNAROK ]",
            "日本語版OCG",
            "v1",
            "stor",
            []
          ]
        ],
        "image": 0
      }
    ],
    "摩天楼 －スカイスクレイパー－": [
      {
        "name": "摩天楼 －スカイスクレイパー－",
        "en": "Skyscraper",
        "cid": 6399,
        "passcode": "63035430",
        "stats": {
          "type": "spell",
          "kind": "フィールド魔法",
          "historicalCategory": "フィールド魔法"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "「Ｅ・ＨＥＲＯ」と名のつくモンスターが攻撃する時、攻撃モンスターの攻撃力が攻撃対象モンスターの攻撃力よりも低い場合、攻撃モンスターの攻撃力はダメージ計算時のみ１０００ポイントアップする。"
        },
        "selected": 3,
        "sets": [
          [
            "2005-05-26",
            "CRV-JP048",
            "サイバネティック・レボリューション [ CYBERNETIC REVOLUTION ]",
            "日本語版OCG",
            "v1",
            "crv",
            []
          ],
          [
            "2005-10-20",
            "DP1-JP021",
            "デュエリストパック － 十代編 －",
            "日本語版OCG",
            "v1",
            "dp1",
            []
          ],
          [
            "2007-03-21",
            "YSD2-JP030",
            "STARTER DECK 2007",
            "日本語版OCG",
            "v1",
            "ysd2",
            []
          ],
          [
            "2007-09-22",
            "EE04-JP048",
            "EXPERT EDITION Volume 4",
            "日本語版OCG",
            "v1",
            "ee04",
            []
          ]
        ],
        "image": 2
      }
    ],
    "地球巨人 ガイア・プレート": [
      {
        "name": "地球巨人 ガイア・プレート",
        "en": "Gaia Plate the Earth Giant",
        "cid": 7558,
        "passcode": "14258627",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "地属性",
          "race": "岩石族",
          "level": 8,
          "atk": 2800,
          "defense": 1000
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは自分の墓地の岩石族モンスター２体をゲームから除外して特殊召喚する事ができる。\nこのカードと戦闘を行う相手モンスターの攻撃力・守備力を半分にする。\n自分のスタンバイフェイズ時に自分の墓地の岩石族モンスター１体をゲームから除外する。除外しない場合、このカードを墓地へ送る。"
        },
        "selected": 1,
        "sets": [
          [
            "2007-11-30",
            "LE11-JP002",
            "LIMITED EDITION 11",
            "日本語版OCG",
            "v1",
            "le11",
            []
          ],
          [
            "2012-04-01",
            "TP21-JP002",
            "トーナメントパック2012 Vol.1",
            "日本語版OCG",
            "v1",
            "tp21",
            []
          ]
        ],
        "image": 0
      }
    ],
    "メタル化・魔法反射装甲": [
      {
        "name": "メタル化・魔法反射装甲",
        "en": "Metalmorph",
        "cid": 4664,
        "passcode": "68540058",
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
          "v1": "モンスター１体の攻撃力・守備力を３００ポイントアップ！\nこのカードを装備したモンスターで攻撃した時、相手の攻撃力の半分を装備モンスターの攻撃力にプラス！",
          "v2": "モンスター１体の攻撃力・守備力を３００ポイントアップ！\nさらに装備モンスターが攻撃した時、ダメージ計算時の攻撃力に相手モンスターの攻撃力の半分をプラスする。",
          "v3": "発動後このカードは攻撃力・守備力３００ポイントアップの装備カードとなり、モンスター１体に装備する。\n装備モンスターが攻撃を行う場合、そのダメージ計算時のみ装備モンスターの攻撃力は攻撃対象モンスターの攻撃力の半分の数値分アップする。",
          "v4": "発動後このカードは攻撃力・守備力３００ポイントアップの装備カードとなり、フィールド上のモンスター１体に装備する。\n装備モンスターがモンスターを攻撃するダメージ計算時のみ、装備モンスターの攻撃力は攻撃対象モンスターの攻撃力の半分の数値分アップする。"
        },
        "selected": 5,
        "sets": [
          [
            "1999-12-09",
            "",
            "遊戯王真デュエルモンスターズ 封印されし記憶 同梱カード",
            "日本語版OCG",
            "v1",
            "S1",
            []
          ],
          [
            "2001-12-22",
            "P5-06",
            "PREMIUM PACK 5",
            "日本語版OCG",
            "v2",
            "pp5",
            []
          ],
          [
            "2007-07-01",
            "TP02-JP011",
            "トーナメントパック2007 Vol.2",
            "日本語版OCG",
            "v3",
            "tp02",
            []
          ],
          [
            "2008-09-22",
            "DT03-JP046",
            "デュエルターミナル 「反撃のジャスティス！！」",
            "日本語版OCG",
            "v3",
            "dt03",
            []
          ],
          [
            "2009-12-12",
            "SD18-JP033",
            "ストラクチャーデッキ － マシンナーズ・コマンド －",
            "日本語版OCG",
            "v3",
            "sd18",
            []
          ],
          [
            "2013-11-23",
            "DS14-JPM27",
            "デュエリストセット Ver.マシンギア・トルーパーズ",
            "日本語版OCG",
            "v4",
            "ds14m",
            []
          ]
        ],
        "image": 5
      }
    ],
    "ヴァンパイア帝国": [
      {
        "name": "ヴァンパイア帝国",
        "en": "Vampire Kingdom",
        "cid": 10795,
        "passcode": "52188962",
        "stats": {
          "type": "spell",
          "kind": "フィールド魔法",
          "historicalCategory": "フィールド魔法"
        },
        "limits": [
          "未登場",
          "未登場",
          "無制限"
        ],
        "texts": {
          "v1": "フィールド上のアンデット族モンスターの攻撃力はダメージ計算時のみ５００ポイントアップする。\nまた、１ターンに１度、相手のデッキからカードが墓地へ送られた時、自分の手札・デッキから「ヴァンパイア」と名のついた闇属性モンスター１体を墓地へ送り、フィールド上のカード１枚を選択して破壊する。"
        },
        "selected": 0,
        "sets": [
          [
            "2013-07-20",
            "SHSP-JP064",
            "シャドウ・スペクターズ [ SHADOW SPECTERS ]",
            "日本語版OCG",
            "v1",
            "shsp",
            []
          ]
        ],
        "image": 0
      }
    ],
    "邪神アバター": [
      {
        "name": "邪神アバター",
        "en": "The Wicked Avatar",
        "cid": 7091,
        "passcode": "21208154",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "悪魔族",
          "level": 10,
          "atk": "?",
          "defense": "?"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは特殊召喚できない。\n自分フィールド上に存在するモンスター３体を生け贄に捧げた場合のみ通常召喚する事ができる。\nこのカードが召喚に成功した場合、相手ターンで数えて２ターンの間、相手は魔法・罠カードを発動できない。\nこのカードの攻撃力・守備力は、フィールド上に表側表示で存在する「邪神アバター」を除く、攻撃力が一番高いモンスターの攻撃力＋１００ポイントの数値になる。"
        },
        "selected": 0,
        "sets": [
          [
            "2006-12-16",
            "VJMP-JP020",
            "Vジャンプ 2007年 2月号 付録カード",
            "日本語版OCG",
            "v1",
            "vj",
            []
          ]
        ],
        "image": -1
      }
    ],
    "邪神ドレッド・ルート": [
      {
        "name": "邪神ドレッド・ルート",
        "en": "The Wicked Dreadroot",
        "cid": 6405,
        "passcode": "62180201",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "悪魔族",
          "level": 10,
          "atk": 4000,
          "defense": 4000
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは特殊召喚できない。\n自分フィールド上に存在するモンスター３体を生け贄に捧げた場合のみ通常召喚する事ができる。\nこのカードがフィールド上に表側表示で存在する限り、このカード以外のフィールド上のモンスターの攻撃力・守備力は半分になる。"
        },
        "selected": 0,
        "sets": [
          [
            "2005-04-21",
            "VJC-JP009",
            "Vジャンプ 2005年 6月号 付録カード",
            "日本語版OCG",
            "v1",
            "vj",
            []
          ]
        ],
        "image": -1
      }
    ],
    "ライトロード・ドラゴン グラゴニス": [
      {
        "name": "ライトロード・ドラゴン グラゴニス",
        "en": "Gragonith, Lightsworn Dragon",
        "cid": 7598,
        "passcode": "21785144",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "光属性",
          "race": "ドラゴン族",
          "level": 6,
          "atk": 2000,
          "defense": 1600
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードの攻撃力と守備力は、自分の墓地に存在する「ライトロード」と名のついたモンスターの種類×３００ポイントアップする。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。\nこのカードが自分フィールド上に表側表示で存在する限り、自分のエンドフェイズ毎に、自分のデッキの上からカードを３枚墓地に送る。",
          "v2": "このカードの攻撃力と守備力は、自分の墓地の「ライトロード」と名のついたモンスターの種類×３００ポイントアップする。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。\nこのカードが自分フィールド上に表側表示で存在する限り、自分のエンドフェイズ毎に、自分のデッキの上からカードを３枚墓地へ送る。",
          "v3": "このカードの攻撃力・守備力は、自分の墓地の「ライトロード」と名のついたモンスターの種類×３００ポイントアップする。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。\nまた、このカードが自分フィールド上に表側表示で存在する限り、自分のエンドフェイズ毎に、自分のデッキの上からカードを３枚墓地へ送る。",
          "v4": "このカードの攻撃力・守備力は、自分の墓地の「ライトロード」と名のついたモンスターの種類×３００ポイントアップする。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。\nまた、自分のエンドフェイズ毎に発動する。自分のデッキの上からカードを３枚墓地へ送る。"
        },
        "selected": 3,
        "sets": [
          [
            "2008-02-23",
            "LODT-JP025",
            "ライト・オブ・デストラクション [ LIGHT OF DESTRUCTION ]",
            "日本語版OCG",
            "v1",
            "lodt",
            []
          ],
          [
            "2011-12-10",
            "SD22-JP010",
            "ストラクチャーデッキ － ドラゴニック・レギオン －",
            "日本語版OCG",
            "v2",
            "sd22",
            []
          ],
          [
            "2012-05-12",
            "DE02-JP126",
            "DUELIST EDITION Volume 2",
            "日本語版OCG",
            "v3",
            "de02",
            []
          ],
          [
            "2013-11-23",
            "DS14-JPL02",
            "デュエリストセット Ver.ライトロード・ジャッジメント",
            "日本語版OCG",
            "v4",
            "ds14l",
            []
          ]
        ],
        "image": 3
      }
    ],
    "サイバー・エンド・ドラゴン": [
      {
        "name": "サイバー・エンド・ドラゴン",
        "en": "Cyber End Dragon",
        "cid": 6397,
        "passcode": "01546123",
        "stats": {
          "type": "monster",
          "kind": "融合・効果",
          "historicalCategory": "融合・効果",
          "attribute": "光属性",
          "race": "機械族",
          "level": 10,
          "atk": 4000,
          "defense": 2800
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "「サイバー・ドラゴン」＋「サイバー・ドラゴン」＋「サイバー・ドラゴン」\nこのモンスターの融合召喚は、上記のカードでしか行えない。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。",
          "v2": "「サイバー・ドラゴン」＋「サイバー・ドラゴン」＋「サイバー・ドラゴン」\nこのカードの融合召喚は上記のカードでしか行えない。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。"
        },
        "selected": 5,
        "sets": [
          [
            "2005-05-26",
            "CRV-JP036",
            "サイバネティック・レボリューション [ CYBERNETIC REVOLUTION ]",
            "日本語版OCG",
            "v1",
            "crv",
            []
          ],
          [
            "2006-03-16",
            "MC2-JP001",
            "MASTER COLLECTION Volume 2",
            "日本語版OCG",
            "v1",
            "mc2",
            []
          ],
          [
            "2006-10-26",
            "DP04-JP012",
            "デュエリストパック － ヘルカイザー編 －",
            "日本語版OCG",
            "v1",
            "dp04",
            []
          ],
          [
            "2006-11-09",
            "ADDS-JP002",
            "アカデミーデュエルディスク スペシャルセット",
            "日本語版OCG",
            "v1",
            "adds",
            []
          ],
          [
            "2007-09-22",
            "EE04-JP036",
            "EXPERT EDITION Volume 4",
            "日本語版OCG",
            "v1",
            "ee04",
            []
          ],
          [
            "2010-05-29",
            "MFC2-JP003",
            "モンスターフィギュアコレクション Volume 2",
            "日本語版OCG",
            "v2",
            "mfc2",
            []
          ]
        ],
        "image": 5
      }
    ],
    "ダウナード・マジシャン": [
      {
        "name": "ダウナード・マジシャン",
        "en": "Downerd Magician",
        "cid": 10943,
        "passcode": "72167543",
        "stats": {
          "type": "monster",
          "kind": "エクシーズ・効果",
          "historicalCategory": "エクシーズ・効果",
          "attribute": "闇属性",
          "race": "魔法使い族",
          "rank": 4,
          "atk": 2100,
          "defense": 200
        },
        "limits": [
          "未登場",
          "未登場",
          "無制限"
        ],
        "texts": {
          "v1": "魔法使い族レベル４モンスター×２\nこのカードは自分のランク３以下のエクシーズモンスターの上にこのカードを重ねてエクシーズ召喚する事もできる。この方法によるエクシーズ召喚は自分のメインフェイズ２にしかできない。\nこのカードの攻撃力は、このカードのエクシーズ素材の数×２００ポイントアップする。\nこのカードが守備表示モンスターを攻撃した時、その守備力を攻撃力が超えていれば、その数値だけ相手ライフに戦闘ダメージを与える。\nこのカードが戦闘を行ったダメージ計算後、このカードのエクシーズ素材を１つ取り除く。"
        },
        "selected": 0,
        "sets": [
          [
            "2013-11-16",
            "LVAL-JP057",
            "レガシー・オブ・ザ・ヴァリアント [ LEGACY OF THE VALIANT ]",
            "日本語版OCG",
            "v1",
            "lval",
            []
          ]
        ],
        "image": 0
      }
    ],
    "ダイガスタ・スフィアード": [
      {
        "name": "ダイガスタ・スフィアード",
        "en": "Daigusto Sphreez",
        "cid": 9395,
        "passcode": "29552709",
        "stats": {
          "type": "monster",
          "kind": "シンクロ・効果",
          "historicalCategory": "シンクロ・効果",
          "attribute": "風属性",
          "race": "サイキック族",
          "level": 6,
          "atk": 2000,
          "defense": 1300
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "チューナー＋チューナー以外の「ガスタ」と名のついたモンスター１体以上\nこのカードがシンクロ召喚に成功した時、自分の墓地に存在する「ガスタ」と名のついたカード１枚を選択して手札に戻す事ができる。\nこのカードがフィールド上に表側表示で存在する限り、自分フィールド上に表側表示で存在する「ガスタ」と名のついたモンスターの戦闘によって発生する自分への戦闘ダメージは代わりに相手が受ける。\nまた、このカードは戦闘では破壊されない。",
          "v2": "チューナー＋チューナー以外の「ガスタ」と名のついたモンスター１体以上\nこのカードがシンクロ召喚に成功した時、自分の墓地の「ガスタ」と名のついたカード１枚を選択して手札に加える事ができる。\nこのカードがフィールド上に表側表示で存在する限り、自分フィールド上の「ガスタ」と名のついたモンスターの戦闘によって発生する自分への戦闘ダメージは代わりに相手が受ける。\nまた、このカードは戦闘では破壊されない。"
        },
        "selected": 1,
        "sets": [
          [
            "2010-12-01",
            "DT11-JP040",
            "デュエルターミナル 「オメガの裁き！！」",
            "日本語版OCG",
            "v1",
            "dt11",
            []
          ],
          [
            "2013-02-26",
            "DTC4-JP054",
            "デュエルターミナル クロニクルⅣ 「対極の章」",
            "日本語版OCG",
            "v2",
            "dtc4",
            []
          ]
        ],
        "image": 0
      }
    ],
    "先史遺産クリスタル・エイリアン": [
      {
        "name": "先史遺産クリスタル・エイリアン",
        "en": "Chronomaly Crystal Chrononaut",
        "cid": 10172,
        "passcode": "93730230",
        "stats": {
          "type": "monster",
          "kind": "エクシーズ・効果",
          "historicalCategory": "エクシーズ・効果",
          "attribute": "光属性",
          "race": "サイキック族",
          "rank": 3,
          "atk": 2100,
          "defense": 1000
        },
        "limits": [
          "未登場",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "レベル３モンスター×２\n１ターンに１度、このカードが攻撃対象に選択された時、このカードのエクシーズ素材を１つ取り除いて発動できる。このターン、このカードは戦闘及びカードの効果では破壊されず、このカードの戦闘によって発生する自分への戦闘ダメージは代わりに相手が受ける。"
        },
        "selected": 0,
        "sets": [
          [
            "2012-04-14",
            "REDU-JP042",
            "リターン・オブ・ザ・デュエリスト [ RETURN OF THE DUELIST ]",
            "日本語版OCG",
            "v1",
            "redu",
            []
          ]
        ],
        "image": 0
      }
    ],
    "虹の古代都市－レインボー・ルイン": [
      {
        "name": "虹の古代都市－レインボー・ルイン",
        "en": "Ancient City - Rainbow Ruins",
        "cid": 7079,
        "passcode": "34487429",
        "stats": {
          "type": "spell",
          "kind": "フィールド魔法",
          "historicalCategory": "フィールド魔法"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "自分の魔法＆罠カードゾーンに存在する「宝玉獣」と名のついたカードの数により以下の効果を得る。\n●１枚以上：このカードはカードの効果によっては破壊されない。\n●２枚以上：１ターンに１度だけプレイヤーが受ける戦闘ダメージを半分にする事ができる。\n●３枚以上：自分フィールド上の「宝玉獣」と名のついたモンスター１体を墓地へ送る事で、魔法・罠カードの発動を無効にし破壊する。\n●４枚以上：１ターンに１度だけ自分のメインフェイズ時に自分のデッキからカードを１枚ドローする事ができる。\n●５枚：１ターンに１度だけ自分のメインフェイズ時に魔法＆罠カードゾーンに存在する「宝玉獣」と名のついたカード１枚を特殊召喚する事ができる。",
          "v2": "自分の魔法＆罠カードゾーンの「宝玉獣」と名のついたカードの数によって、このカードは以下の効果を得る。\n●１枚以上：このカードはカードの効果では破壊されない。\n●２枚以上：１ターンに１度、自分が受ける戦闘ダメージを半分にできる。\n●３枚以上：自分のモンスターカードゾーンの「宝玉獣」と名のついたモンスター１体を墓地へ送る事で、魔法・罠カードの発動を無効にし破壊する。\n●４枚以上：１ターンに１度、自分のメインフェイズ時にデッキからカードを１枚ドローできる。\n●５枚：１ターンに１度、自分のメインフェイズ時に魔法＆罠カードゾーンの「宝玉獣」と名のついたカード１枚を選択して特殊召喚できる。"
        },
        "selected": 2,
        "sets": [
          [
            "2007-02-15",
            "FOTB-JP045",
            "フォース・オブ・ザ・ブレイカー [ FORCE OF THE BREAKER ]",
            "日本語版OCG",
            "v1",
            "fotb",
            []
          ],
          [
            "2007-10-20",
            "DP07-JP021",
            "デュエリストパック － ヨハン編 －",
            "日本語版OCG",
            "v1",
            "dp07",
            []
          ],
          [
            "2012-05-12",
            "DE01-JP150",
            "DUELIST EDITION Volume 1",
            "日本語版OCG",
            "v2",
            "de01",
            []
          ]
        ],
        "image": 1
      }
    ],
    "和睦の使者": [
      {
        "name": "和睦の使者",
        "en": "Waboku",
        "cid": 4886,
        "passcode": "12607053",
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
          "v1": "このカードを発動したターン、相手モンスターから受ける全ての戦闘ダメージを０にする。このターン自分モンスターは戦闘によって破壊されない。",
          "v2": "このカードを発動したターン、相手モンスターから受ける全ての戦闘ダメージは０になる。このターン自分のモンスターは戦闘では破壊されない。",
          "v3": "このターン、相手モンスターから受ける全ての戦闘ダメージは０になり、自分のモンスターは戦闘では破壊されない。",
          "v0": "相手モンスターからの戦闘ダメージを、発動ターンだけ０にする。ターン終了後、このカードを破壊する。"
        },
        "selected": 4,
        "sets": [
          [
            "1999-12-16",
            "",
            "EX",
            "日本語版OCG",
            "v0",
            "ex",
            []
          ],
          [
            "2005-12-08",
            "SD7-JP026",
            "ストラクチャーデッキ － 守護神の砦 －",
            "日本語版OCG",
            "v1",
            "sd7",
            []
          ],
          [
            "2008-06-21",
            "SD15-JP036",
            "ストラクチャーデッキ － アンデットワールド －",
            "日本語版OCG",
            "v2",
            "sd15",
            []
          ],
          [
            "2009-07-01",
            "DT06-JP050",
            "デュエルターミナル 「疾風のドラグニティ！！」",
            "日本語版OCG",
            "v2",
            "dt06",
            []
          ],
          [
            "2013-12-07",
            "SD26-JP035",
            "ストラクチャーデッキ － 機光竜襲雷 －",
            "日本語版OCG",
            "v3",
            "sd26",
            []
          ]
        ],
        "image": 4
      }
    ],
    "ホーリーライフバリアー": [
      {
        "name": "ホーリーライフバリアー",
        "en": "Hallowed Life Barrier",
        "cid": 6149,
        "passcode": "88789641",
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
          "v1": "手札を１枚捨てる。このカードを発動したターン、相手から受ける全てのダメージを０にする。"
        },
        "selected": 1,
        "sets": [
          [
            "2004-05-27",
            "SOD-JP060",
            "ソウル・オブ・ザ・デュエリスト [ SOUL OF THE DUELIST ]",
            "日本語版OCG",
            "v1",
            "sod",
            []
          ],
          [
            "2005-12-08",
            "EE3-JP060",
            "EXPERT EDITION Volume 3",
            "日本語版OCG",
            "v1",
            "ee3",
            []
          ]
        ],
        "image": 0
      }
    ],
    "ヴィクトリー・ドラゴン": [
      {
        "name": "ヴィクトリー・ドラゴン",
        "en": "Victory Dragon",
        "cid": 5868,
        "passcode": "44910027",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "ドラゴン族",
          "level": 8,
          "atk": 2400,
          "defense": 3000
        },
        "limits": [
          "禁止",
          "禁止",
          "禁止"
        ],
        "texts": {
          "v1": "このカードは特殊召喚できない。\n自分フィールド上のドラゴン族モンスター３体を生け贄にして生け贄召喚しなければならない。\nこのカードの直接攻撃によって相手ライフを０にした場合、このカードのコントローラーはマッチに勝利する。"
        },
        "selected": 0,
        "sets": [
          [
            "2003-05-01",
            "LE5-010",
            "LIMITED EDITION 5 － 海馬パック －",
            "日本語版OCG",
            "v1",
            "le5",
            []
          ]
        ],
        "image": 0
      }
    ],
    "シー・アーチャー": [
      {
        "name": "シー・アーチャー",
        "en": "Mermaid Archer",
        "cid": 8188,
        "passcode": "04252828",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "水属性",
          "race": "海竜族",
          "level": 3,
          "atk": 1200,
          "defense": 200
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "１ターンに１度、自分フィールド上に表側表示で存在するレベル３以下のモンスターを装備カード扱いとしてこのカードに１体のみ装備する事ができる。\nこの効果でモンスターを装備している場合、このカードの攻撃力は８００ポイントアップする。\nこのカードが破壊される場合、代わりに装備したモンスターを破壊する事ができる。",
          "v2": "１ターンに１度、自分フィールド上のレベル３以下のモンスター１体を選択し、装備カード扱いとしてこのカードに１体のみ装備できる。\nこの効果でモンスターを装備している場合、このカードの攻撃力は８００ポイントアップする。\nまた、フィールド上のこのカードが破壊される場合、代わりにこのカードの効果で装備したモンスターを破壊できる。"
        },
        "selected": 2,
        "sets": [
          [
            "2009-02-14",
            "RGBT-JP036",
            "レイジング・バトル [ RAGING BATTLE ]",
            "日本語版OCG",
            "v1",
            "rgbt",
            []
          ],
          [
            "2012-06-16",
            "SD23-JP011",
            "ストラクチャーデッキ － 海皇の咆哮 －",
            "日本語版OCG",
            "v2",
            "sd23",
            []
          ],
          [
            "2012-08-11",
            "DE03-JP134",
            "DUELIST EDITION Volume 3",
            "日本語版OCG",
            "v2",
            "de03",
            []
          ]
        ],
        "image": 1
      }
    ],
    "魔導騎士 ディフェンダー": [
      {
        "name": "魔導騎士 ディフェンダー",
        "en": "Defender, the Magical Knight",
        "cid": 8134,
        "passcode": "02525268",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "光属性",
          "race": "魔法使い族",
          "level": 4,
          "atk": 1600,
          "defense": 2000
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが召喚に成功した時、このカードに魔力カウンターを１つ置く（最大１つまで）。\nフィールド上に表側表示で存在する魔法使い族モンスターが破壊される場合、代わりに自分フィールド上に存在する魔力カウンターを、破壊される魔法使い族モンスター１体につき１つ取り除く事ができる。この効果は１ターンに１度しか使用できない。"
        },
        "selected": 0,
        "sets": [
          [
            "2008-12-13",
            "SD16-JP003",
            "ストラクチャーデッキ － ロード・オブ・マジシャン －",
            "日本語版OCG",
            "v1",
            "sd16",
            []
          ]
        ],
        "image": 0
      }
    ],
    "古代の機械獣": [
      {
        "name": "古代の機械獣",
        "en": "Ancient Gear Beast",
        "cid": 6316,
        "passcode": "10509340",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "地属性",
          "race": "機械族",
          "level": 6,
          "atk": 2000,
          "defense": 2000
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは特殊召喚できない。\nこのカードが戦闘によって破壊した相手効果モンスターの効果は無効化される。\nこのカードが攻撃する場合、相手はダメージステップ終了時まで魔法・罠カードを発動できない。"
        },
        "selected": 2,
        "sets": [
          [
            "2005-02-24",
            "TLM-JP007",
            "ザ・ロスト・ミレニアム [ THE LOST MILLENNIUM ]",
            "日本語版OCG",
            "v1",
            "tlm",
            []
          ],
          [
            "2005-12-08",
            "EE3-JP187",
            "EXPERT EDITION Volume 3",
            "日本語版OCG",
            "v1",
            "ee3",
            []
          ],
          [
            "2006-09-14",
            "SD10-JP013",
            "ストラクチャーデッキ － 機械の叛乱 －",
            "日本語版OCG",
            "v1",
            "sd10",
            []
          ]
        ],
        "image": 2
      }
    ],
    "魔人 ダーク・バルター": [
      {
        "name": "魔人 ダーク・バルター",
        "en": "Dark Balter the Terrible",
        "cid": 5302,
        "passcode": "80071763",
        "stats": {
          "type": "monster",
          "kind": "融合・効果",
          "historicalCategory": "融合・効果",
          "attribute": "闇属性",
          "race": "悪魔族",
          "level": 5,
          "atk": 2000,
          "defense": 1200
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "「憑依するブラッド・ソウル」＋「辺境の大賢者」\nこのモンスターの融合召喚は、上記のカードでしか行えない。\n通常魔法の発動時に１０００ライフを払う事で、その効果を無効化する。\nまた、このモンスターが戦闘で破壊した効果モンスターの効果は無効化される。",
          "v2": "「憑依するブラッド・ソウル」＋「辺境の大賢者」\nこのモンスターの融合召喚は、上記のカードでしか行えない。\n通常魔法の発動時に１０００ライフポイントを払う事で、その効果を無効化する。\nまた、このモンスターが戦闘で破壊した効果モンスターの効果は無効化される。",
          "v3": "「憑依するブラッド・ソウル」＋「辺境の大賢者」\nこのカードの融合召喚は上記のカードでしか行えない。\n通常魔法カードが発動した時、１０００ライフポイントを払う事でその効果を無効にする。\nまた、このモンスターが戦闘で破壊した効果モンスターの効果は無効化される。"
        },
        "selected": 3,
        "sets": [
          [
            "2001-09-20",
            "SC-02",
            "Struggle of Chaos － 闇を制する者 －",
            "日本語版OCG",
            "v1",
            "sc",
            []
          ],
          [
            "2003-04-24",
            "DL5-002",
            "DUELIST LEGACY Volume 5",
            "日本語版OCG",
            "v2",
            "dl5",
            []
          ],
          [
            "2004-12-09",
            "BE2-JP125",
            "BEGINNER'S EDITION 2",
            "日本語版OCG",
            "v2",
            "be2",
            []
          ],
          [
            "2011-08-13",
            "BE02-JP099",
            "BEGINNER'S EDITION 2 [ 2011 ]",
            "日本語版OCG",
            "v3",
            "be02",
            []
          ]
        ],
        "image": 0
      }
    ],
    "暗黒界の狂王 ブロン": [
      {
        "name": "暗黒界の狂王 ブロン",
        "en": "Brron, Mad King of Dark World",
        "cid": 6503,
        "passcode": "06214884",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "闇属性",
          "race": "悪魔族",
          "level": 4,
          "atk": 1800,
          "defense": 400
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが相手ライフに戦闘ダメージを与えた時、自分の手札からカードを１枚選択して墓地に捨てる事ができる。",
          "v2": "このカードが相手ライフに戦闘ダメージを与えた時、自分は手札を１枚選択して捨てる事ができる。"
        },
        "selected": 2,
        "sets": [
          [
            "2005-08-11",
            "EEN-JP022",
            "エレメンタル・エナジー [ ELEMENTAL ENERGY ]",
            "日本語版OCG",
            "v1",
            "een",
            []
          ],
          [
            "2007-09-22",
            "EE04-JP082",
            "EXPERT EDITION Volume 4",
            "日本語版OCG",
            "v1",
            "ee04",
            []
          ],
          [
            "2011-06-18",
            "SD21-JP009",
            "ストラクチャーデッキ － デビルズ・ゲート －",
            "日本語版OCG",
            "v2",
            "sd21",
            []
          ]
        ],
        "image": 2
      }
    ],
    "毒蛇神ヴェノミナーガ": [
      {
        "name": "毒蛇神ヴェノミナーガ",
        "en": "Vennominaga the Deity of Poisonous Snakes",
        "cid": 7184,
        "passcode": "08062132",
        "stats": {
          "type": "monster",
          "kind": "特殊召喚・効果",
          "historicalCategory": "特殊召喚・効果",
          "attribute": "闇属性",
          "race": "爬虫類族",
          "level": 10,
          "atk": 0,
          "defense": 0
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは通常召喚できない。\nこのカードは「蛇神降臨」の効果及びこのカードの効果でのみ特殊召喚する事ができる。\nこのカードの攻撃力は、自分の墓地の爬虫類族モンスター１枚につき５００ポイントアップする。\nこのカードはフィールド上で表側表示で存在する限り、このカード以外のモンスター・魔法・罠の効果の対象にする事はできず効果を受けない。\nこのカードが戦闘によって破壊され墓地へ送られた時、自分の墓地のこのカード以外の爬虫類族モンスター１体をゲームから除外する事でこのカードを特殊召喚する。\nこのカードが相手プレイヤーに戦闘ダメージを与える度に、このカードにハイパーヴェノムカウンターを１つ置く。\nこのカードにハイパーヴェノムカウンターが３つ乗った時、このカードのコントローラーはデュエルに勝利する。",
          "v2": "このカードは通常召喚できない。\n「蛇神降臨」の効果及びこのカードの効果でのみ特殊召喚できる。\nこのカードの攻撃力は、自分の墓地の爬虫類族モンスターの数×５００ポイントアップする。\nこのカードはフィールド上に表側表示で存在する限り、このカード以外のカードの効果の対象にならず、効果も受けない。\nこのカードが戦闘によって破壊され墓地へ送られた時、このカード以外の自分の墓地の爬虫類族モンスター１体をゲームから除外する事で、このカードを特殊召喚する。\nこのカードが相手ライフに戦闘ダメージを与えた時、このカードにハイパーヴェノムカウンターを１つ置く。\nこのカードにハイパーヴェノムカウンターが３つ乗った時、このカードのコントローラーはデュエルに勝利する。"
        },
        "selected": 1,
        "sets": [
          [
            "2007-05-12",
            "TAEV-JP013",
            "タクティカル・エボリューション [ TACTICAL EVOLUTION ]",
            "日本語版OCG",
            "v1",
            "taev",
            []
          ],
          [
            "2012-05-12",
            "DE02-JP006",
            "DUELIST EDITION Volume 2",
            "日本語版OCG",
            "v2",
            "de02",
            []
          ]
        ],
        "image": 0
      }
    ],
    "八俣大蛇": [
      {
        "name": "八俣大蛇",
        "en": "Yamata Dragon",
        "cid": 5377,
        "passcode": "76862289",
        "stats": {
          "type": "monster",
          "kind": "スピリット・効果",
          "historicalCategory": "スピリット・効果",
          "attribute": "炎属性",
          "race": "ドラゴン族",
          "level": 7,
          "atk": 2600,
          "defense": 3100
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは特殊召喚できない。\n召喚・リバースしたターンのエンドフェイズに持ち主の手札に戻る。\nこのカードが相手プレイヤーにダメージを与えた場合、手札が５枚になるまでデッキからカードをドローする。",
          "v2": "このカードは特殊召喚できない。\n召喚・リバースしたターンのエンドフェイズ時に持ち主の手札に戻る。\nこのカードが相手プレイヤーに戦闘ダメージを与えた時、手札が５枚になるまでデッキからカードをドローする。",
          "v3": "このカードは特殊召喚できない。\n召喚・リバースしたターンのエンドフェイズ時に持ち主の手札に戻る。\nこのカードが相手ライフに戦闘ダメージを与えた時、自分の手札が５枚になるまでデッキからカードをドローする。"
        },
        "selected": 4,
        "sets": [
          [
            "2001-11-29",
            "MA-19",
            "Mythological Age － 蘇りし魂 －",
            "日本語版OCG",
            "v1",
            "ma",
            []
          ],
          [
            "2003-04-24",
            "DL5-060",
            "DUELIST LEGACY Volume 5",
            "日本語版OCG",
            "v2",
            "dl5",
            []
          ],
          [
            "2004-12-09",
            "BE2-JP179",
            "BEGINNER'S EDITION 2",
            "日本語版OCG",
            "v2",
            "be2",
            []
          ],
          [
            "2007-06-23",
            "SD13-JP008",
            "ストラクチャーデッキ － 巨竜の復活 －",
            "日本語版OCG",
            "v2",
            "sd13",
            []
          ],
          [
            "2011-08-13",
            "BE02-JP145",
            "BEGINNER'S EDITION 2 [ 2011 ]",
            "日本語版OCG",
            "v3",
            "be02",
            []
          ]
        ],
        "image": 3
      }
    ],
    "追い剥ぎゴブリン": [
      {
        "name": "追い剥ぎゴブリン",
        "en": "Robbin' Goblin",
        "cid": 4876,
        "passcode": "88279736",
        "stats": {
          "type": "trap",
          "kind": "永続罠",
          "historicalCategory": "永続罠"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "モンスターが相手にダメージを与える度に、相手は指定された手札を１枚捨てる。",
          "v2": "自分のモンスターが相手プレイヤーに戦闘ダメージを与える度に、相手はランダムに手札を１枚捨てる。",
          "v3": "自分フィールド上のモンスターが相手プレイヤーに戦闘ダメージを与える度に、相手はランダムに手札を１枚捨てる。",
          "v4": "自分フィールド上に存在するモンスターが相手ライフに戦闘ダメージを与えた時、相手の手札をランダムに１枚捨てる。"
        },
        "selected": 5,
        "sets": [
          [
            "2000-01-27",
            "",
            "Vol.7",
            "日本語版OCG",
            "v1",
            "107",
            []
          ],
          [
            "2001-02-22",
            "ME-74",
            "鋼鉄の襲撃者 － METAL RAIDERS －",
            "日本語版OCG",
            "v2",
            "me",
            []
          ],
          [
            "2003-01-23",
            "DL4-064",
            "DUELIST LEGACY Volume 4",
            "日本語版OCG",
            "v3",
            "dl4",
            []
          ],
          [
            "2004-12-09",
            "BE2-JP080",
            "BEGINNER'S EDITION 2",
            "日本語版OCG",
            "v3",
            "be2",
            []
          ],
          [
            "2005-12-08",
            "SD7-JP029",
            "ストラクチャーデッキ － 守護神の砦 －",
            "日本語版OCG",
            "v3",
            "sd7",
            []
          ],
          [
            "2011-08-13",
            "BE02-JP064",
            "BEGINNER'S EDITION 2 [ 2011 ]",
            "日本語版OCG",
            "v4",
            "be02",
            []
          ]
        ],
        "image": 4
      }
    ],
    "門前払い": [
      {
        "name": "門前払い",
        "en": "Begone, Knave!",
        "cid": 5918,
        "passcode": "20374520",
        "stats": {
          "type": "trap",
          "kind": "永続罠",
          "historicalCategory": "永続罠"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "フィールド上のモンスターがプレイヤーに戦闘ダメージを与えた場合、そのモンスターを持ち主の手札に戻す。"
        },
        "selected": 1,
        "sets": [
          [
            "2003-07-17",
            "307-052",
            "暗黒の侵略者",
            "日本語版OCG",
            "v1",
            "307",
            []
          ],
          [
            "2005-03-17",
            "EE2-JP108",
            "EXPERT EDITION Volume 2",
            "日本語版OCG",
            "v1",
            "ee2",
            []
          ]
        ],
        "image": 0
      }
    ],
    "破滅の女神ルイン": [
      {
        "name": "破滅の女神ルイン",
        "en": "Ruin, Queen of Oblivion",
        "cid": 6612,
        "passcode": "46427957",
        "stats": {
          "type": "monster",
          "kind": "儀式・効果",
          "historicalCategory": "儀式・効果",
          "attribute": "光属性",
          "race": "天使族",
          "level": 8,
          "atk": 2300,
          "defense": 2000
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "「エンド・オブ・ザ・ワールド」により降臨。\nフィールドか手札から、レベルの合計が８になるようカードを生け贄に捧げなければならない。\nこのカードが戦闘によって相手モンスターを破壊した場合、もう１度だけ続けて攻撃を行う事ができる。"
        },
        "selected": 1,
        "sets": [
          [
            "2005-11-17",
            "SOI-JP034",
            "シャドウ・オブ・インフィニティ [ SHADOW OF INFINITY ]",
            "日本語版OCG",
            "v1",
            "soi",
            []
          ],
          [
            "2007-09-22",
            "EE04-JP154",
            "EXPERT EDITION Volume 4",
            "日本語版OCG",
            "v1",
            "ee04",
            []
          ]
        ],
        "image": 0
      }
    ],
    "コアキメイル・ベルグザーク": [
      {
        "name": "コアキメイル・ベルグザーク",
        "en": "Koa'ki Meiru Bergzak",
        "cid": 8516,
        "passcode": "80367387",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "地属性",
          "race": "戦士族",
          "level": 4,
          "atk": 2000,
          "defense": 200
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードのコントローラーは自分のエンドフェイズ毎に手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の戦士族モンスター１体を相手に見せる。または、どちらも行わずにこのカードを破壊する。\nこのカードが戦闘によって相手モンスターを破壊した場合、もう１度だけ続けて攻撃する事ができる。"
        },
        "selected": 0,
        "sets": [
          [
            "2009-04-21",
            "VJMP-JP042",
            "Vジャンプ 2009年 6月号 付録カード",
            "日本語版OCG",
            "v1",
            "vj",
            []
          ]
        ],
        "image": -1
      }
    ],
    "ヴォルカニック・カウンター": [
      {
        "name": "ヴォルカニック・カウンター",
        "en": "Volcanic Counter",
        "cid": 7415,
        "passcode": "66436257",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "炎属性",
          "race": "炎族",
          "level": 3,
          "atk": 300,
          "defense": 1300
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "自分が戦闘ダメージを受けた時、墓地に存在するこのカードをゲームから除外する。その時、自分の墓地に「ヴォルカニック・カウンター」以外の炎属性モンスターが存在する場合、自分が受けた戦闘ダメージと同じダメージを相手ライフに与える。",
          "v2": "自分が戦闘ダメージを受けた時に発動する。墓地に存在するこのカードをゲームから除外し、自分の墓地に「ヴォルカニック・カウンター」以外の炎属性モンスターが存在する場合、自分が受けた戦闘ダメージと同じダメージを相手ライフに与える。",
          "v3": "このカードが墓地に存在し、自分が戦闘ダメージを受けた時に発動する。墓地のこのカードをゲームから除外し、自分の墓地に「ヴォルカニック・カウンター」以外の炎属性モンスターが存在する場合、自分が受けた戦闘ダメージと同じ数値のダメージを相手ライフに与える。"
        },
        "selected": 3,
        "sets": [
          [
            "2007-11-23",
            "PTDN-JP012",
            "ファントム・ダークネス [ PHANTOM DARKNESS ]",
            "日本語版OCG",
            "v1",
            "ptdn",
            []
          ],
          [
            "2010-08-03",
            "DT10-JP010",
            "デュエルターミナル 「インヴェルズの侵略！！」",
            "日本語版OCG",
            "v2",
            "dt10",
            []
          ],
          [
            "2012-05-12",
            "DE02-JP072",
            "DUELIST EDITION Volume 2",
            "日本語版OCG",
            "v3",
            "de02",
            []
          ],
          [
            "2012-12-08",
            "SD24-JP014",
            "ストラクチャーデッキ － 炎王の急襲 －",
            "日本語版OCG",
            "v3",
            "sd24",
            []
          ]
        ],
        "image": 3
      }
    ],
    "ヘル・テンペスト": [
      {
        "name": "ヘル・テンペスト",
        "en": "Inferno Tempest",
        "cid": 6090,
        "passcode": "14391920",
        "stats": {
          "type": "spell",
          "kind": "速攻魔法",
          "historicalCategory": "速攻魔法"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "３０００ポイント以上の戦闘ダメージを受けた時に発動する事ができる。お互いのデッキと墓地のモンスターを全てゲームから除外する。"
        },
        "selected": 1,
        "sets": [
          [
            "2004-08-05",
            "PP7-JP007",
            "PREMIUM PACK 7",
            "日本語版OCG",
            "v1",
            "pp7",
            []
          ],
          [
            "2007-04-01",
            "TP01-JP010",
            "トーナメントパック2007 Vol.1",
            "日本語版OCG",
            "v1",
            "tp01",
            []
          ]
        ],
        "image": 0
      }
    ],
    "ダメージ・コンデンサー": [
      {
        "name": "ダメージ・コンデンサー",
        "en": "Damage Condenser",
        "cid": 6582,
        "passcode": "28378427",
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
          "v1": "自分が戦闘ダメージを受けた時、手札を１枚捨てて発動する事ができる。その時に受けたダメージの数値以下の攻撃力を持つモンスター１体をデッキから攻撃表示で特殊召喚する。",
          "v2": "自分が戦闘ダメージを受けた時、手札を１枚捨てて発動できる。受けたそのダメージの数値以下の攻撃力を持つモンスター１体をデッキから攻撃表示で特殊召喚する。"
        },
        "selected": 3,
        "sets": [
          [
            "2005-11-17",
            "SOI-JP052",
            "シャドウ・オブ・インフィニティ [ SHADOW OF INFINITY ]",
            "日本語版OCG",
            "v1",
            "soi",
            []
          ],
          [
            "2007-09-22",
            "EE04-JP172",
            "EXPERT EDITION Volume 4",
            "日本語版OCG",
            "v1",
            "ee04",
            []
          ],
          [
            "2009-04-14",
            "DT05-JP048",
            "デュエルターミナル 「混沌の覇者！！」",
            "日本語版OCG",
            "v1",
            "dt05",
            []
          ],
          [
            "2013-06-15",
            "SD25-JP037",
            "ストラクチャーデッキ － 青眼龍轟臨 －",
            "日本語版OCG",
            "v2",
            "sd25",
            []
          ]
        ],
        "image": 3
      }
    ],
    "ダメージ＝レプトル": [
      {
        "name": "ダメージ＝レプトル",
        "en": "Damage = Reptile",
        "cid": 7167,
        "passcode": "44584775",
        "stats": {
          "type": "trap",
          "kind": "永続罠",
          "historicalCategory": "永続罠"
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "爬虫類族モンスターの戦闘によってダメージを受けた時、そのダメージの数値以下の攻撃力を持つ爬虫類族モンスター１体をデッキから特殊召喚する事ができる。この効果は１ターンに１度しか使用できない。",
          "v2": "１ターンに１度、爬虫類族モンスターの戦闘によって自分が戦闘ダメージを受けた時に発動できる。その時に受けたダメージの数値以下の攻撃力を持つ爬虫類族モンスター１体をデッキから特殊召喚する。"
        },
        "selected": 1,
        "sets": [
          [
            "2007-05-12",
            "TAEV-JP067",
            "タクティカル・エボリューション [ TACTICAL EVOLUTION ]",
            "日本語版OCG",
            "v1",
            "taev",
            []
          ],
          [
            "2012-05-12",
            "DE02-JP027",
            "DUELIST EDITION Volume 2",
            "日本語版OCG",
            "v2",
            "de02",
            []
          ]
        ],
        "image": 0
      }
    ],
    "Ｘ－セイバー エアベルン": [
      {
        "name": "Ｘ－セイバー エアベルン",
        "en": "X-Saber Airbellum",
        "cid": 7537,
        "passcode": "90508760",
        "stats": {
          "type": "monster",
          "kind": "チューナー・効果",
          "historicalCategory": "チューナー・効果",
          "attribute": "地属性",
          "race": "獣族",
          "level": 3,
          "atk": 1600,
          "defense": 200
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが直接攻撃によって相手ライフに戦闘ダメージを与えた時、相手の手札をランダムに１枚捨てる。"
        },
        "selected": 2,
        "sets": [
          [
            "2008-03-12",
            "DT01-JP020",
            "デュエルターミナル 「シンクロ覚醒！！」",
            "日本語版OCG",
            "v1",
            "dt01",
            []
          ],
          [
            "2009-03-14",
            "YSD4-JP019",
            "STARTER DECK 2009",
            "日本語版OCG",
            "v1",
            "ysd4",
            []
          ],
          [
            "2012-06-01",
            "DTC1-JP011",
            "デュエルターミナル クロニクルⅠ 「覚醒の章」",
            "日本語版OCG",
            "v1",
            "dtc1",
            []
          ]
        ],
        "image": 2
      }
    ],
    "エレキンメダイ": [
      {
        "name": "エレキンメダイ",
        "en": "Wattberyx",
        "cid": 9322,
        "passcode": "05554990",
        "stats": {
          "type": "monster",
          "kind": "チューナー・効果",
          "historicalCategory": "チューナー・効果",
          "attribute": "光属性",
          "race": "雷族",
          "level": 3,
          "atk": 300,
          "defense": 0
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードが直接攻撃によって相手ライフに戦闘ダメージを与えた時、相手の手札をランダムに１枚捨てる。"
        },
        "selected": 0,
        "sets": [
          [
            "2010-11-13",
            "STOR-JP031",
            "ストーム・オブ・ラグナロク [ STORM OF RAGNAROK ]",
            "日本語版OCG",
            "v1",
            "stor",
            []
          ]
        ],
        "image": 0
      }
    ],
    "アームズ・シーハンター": [
      {
        "name": "アームズ・シーハンター",
        "en": "Armed Sea Hunter",
        "cid": 8316,
        "passcode": "20470500",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "水属性",
          "race": "海竜族",
          "level": 4,
          "atk": 1800,
          "defense": 400
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "自分フィールド上にこのカード以外の水属性モンスターが表側表示で存在する場合、このカードと戦闘を行った効果モンスターの効果をダメージ計算後に無効化する。\nこのカードが破壊される場合、代わりに自分フィールド上に表側表示で存在するレベル３以下の水属性モンスター１体を破壊する事ができる。",
          "v2": "自分フィールド上にこのカード以外の水属性モンスターが存在する場合、このカードと戦闘を行った効果モンスターの効果をダメージ計算後に無効化する。\nまた、フィールド上に表側表示で存在するこのカードが破壊される場合、代わりに自分フィールド上に表側表示で存在するレベル３以下の水属性モンスター１体を破壊できる。"
        },
        "selected": 2,
        "sets": [
          [
            "2009-04-18",
            "ANPR-JP025",
            "エンシェント・プロフェシー [ ANCIENT PROPHECY ]",
            "日本語版OCG",
            "v1",
            "anpr",
            []
          ],
          [
            "2012-06-16",
            "SD23-JP008",
            "ストラクチャーデッキ － 海皇の咆哮 －",
            "日本語版OCG",
            "v2",
            "sd23",
            []
          ],
          [
            "2012-08-11",
            "DE04-JP013",
            "DUELIST EDITION Volume 4",
            "日本語版OCG",
            "v2",
            "de04",
            []
          ]
        ],
        "image": 1
      }
    ],
    "フェニキシアン・クラスター・アマリリス": [
      {
        "name": "フェニキシアン・クラスター・アマリリス",
        "en": "Phoenixian Cluster Amaryllis",
        "cid": 8159,
        "passcode": "23558733",
        "stats": {
          "type": "monster",
          "kind": "効果",
          "historicalCategory": "効果",
          "attribute": "炎属性",
          "race": "植物族",
          "level": 8,
          "atk": 2200,
          "defense": 0
        },
        "limits": [
          "無制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "このカードは「フェニキシアン・シード」またはこのカードの効果でしか特殊召喚できない。\nこのカードは攻撃した場合、ダメージ計算後に破壊される。\n自分フィールド上に存在するこのカードが破壊され墓地へ送られた時、８００ポイントダメージを相手ライフに与える。\n自分のエンドフェイズ時にこのカードが墓地に存在する場合、自分の墓地に存在する植物族モンスター１体をゲームから除外する事で、このカードを墓地から守備表示で特殊召喚する事ができる。",
          "v2": "このカードは「フェニキシアン・シード」またはこのカードの効果でしか特殊召喚できない。\nこのカードは攻撃した場合、そのダメージ計算後に破壊される。\n自分フィールド上のこのカードが破壊され墓地へ送られた時、相手ライフに８００ポイントダメージを与える。\nまた、自分のエンドフェイズ時、このカード以外の自分の墓地の植物族モンスター１体をゲームから除外する事で、このカードを墓地から守備表示で特殊召喚できる。"
        },
        "selected": 1,
        "sets": [
          [
            "2009-02-14",
            "RGBT-JP006",
            "レイジング・バトル [ RAGING BATTLE ]",
            "日本語版OCG",
            "v1",
            "rgbt",
            []
          ],
          [
            "2012-08-11",
            "DE03-JP115",
            "DUELIST EDITION Volume 3",
            "日本語版OCG",
            "v2",
            "de03",
            []
          ]
        ],
        "image": 0
      }
    ],
    "サイクロン": [
      {
        "name": "サイクロン",
        "en": "Mystical Space Typhoon",
        "cid": 4909,
        "passcode": "05318639",
        "stats": {
          "type": "spell",
          "kind": "速攻魔法",
          "historicalCategory": "速攻魔法"
        },
        "limits": [
          "準制限",
          "無制限",
          "無制限"
        ],
        "texts": {
          "v1": "全フィールド上の魔法・罠カード１枚を破壊する。",
          "v2": "フィールド上の魔法または罠カード１枚を破壊する。",
          "v3": "フィールド上に存在する魔法・罠カード１枚を選択して破壊する。",
          "v4": "フィールド上の魔法・罠カード１枚を選択して破壊する。"
        },
        "selected": 31,
        "sets": [
          [
            "2000-04-20",
            "MR-47",
            "Magic Ruler － 魔法の支配者 －",
            "日本語版OCG",
            "v1",
            "mr",
            []
          ],
          [
            "2001-06-28",
            "YU-25",
            "ストラクチャーデッキ － 遊戯編 －",
            "日本語版OCG",
            "v1",
            "yu",
            []
          ],
          [
            "2002-06-20",
            "DL1-036",
            "DUELIST LEGACY Volume 1",
            "日本語版OCG",
            "v2",
            "dl1",
            []
          ],
          [
            "2003-03-01",
            "PC1-005",
            "2003/03 プロモーションカード",
            "日本語版OCG",
            "v2",
            "pc1",
            []
          ],
          [
            "2003-05-22",
            "SY2-030",
            "ストラクチャーデッキ － 遊戯編 － Volume 2",
            "日本語版OCG",
            "v2",
            "sy2",
            []
          ],
          [
            "2003-08-07",
            "SJ2-026",
            "ストラクチャーデッキ － 城之内編 － Volume 2",
            "日本語版OCG",
            "v2",
            "sj2",
            []
          ],
          [
            "2004-03-25",
            "SDM-022",
            "ストラクチャーデッキ － マリク編 －",
            "日本語版OCG",
            "v2",
            "sdm",
            []
          ],
          [
            "2004-06-24",
            "BE1-JP031",
            "BEGINNER'S EDITION 1",
            "日本語版OCG",
            "v2",
            "be1",
            []
          ],
          [
            "2004-12-09",
            "SD2-JP014",
            "ストラクチャーデッキ － アンデットの脅威 －",
            "日本語版OCG",
            "v2",
            "sd2",
            []
          ],
          [
            "2004-12-09",
            "SD1-JP011",
            "ストラクチャーデッキ － ドラゴンの力 －",
            "日本語版OCG",
            "v2",
            "sd1",
            []
          ],
          [
            "2005-01-20",
            "SD3-JP015",
            "ストラクチャーデッキ － 灼熱の大地 －",
            "日本語版OCG",
            "v2",
            "sd3",
            []
          ],
          [
            "2005-03-17",
            "SD4-JP016",
            "ストラクチャーデッキ － 海竜神の怒り －",
            "日本語版OCG",
            "v2",
            "sd4",
            []
          ],
          [
            "2005-06-16",
            "SD5-JP020",
            "ストラクチャーデッキ － 戦士の伝説 －",
            "日本語版OCG",
            "v2",
            "sd5",
            []
          ],
          [
            "2005-09-22",
            "SD6-JP018",
            "ストラクチャーデッキ － 魔法使いの裁き －",
            "日本語版OCG",
            "v2",
            "sd6",
            []
          ],
          [
            "2005-12-08",
            "SD7-JP017",
            "ストラクチャーデッキ － 守護神の砦 －",
            "日本語版OCG",
            "v2",
            "sd7",
            []
          ],
          [
            "2006-03-16",
            "SD8-JP019",
            "ストラクチャーデッキ － 烈風の覇者 －",
            "日本語版OCG",
            "v2",
            "sd8",
            []
          ],
          [
            "2006-06-22",
            "SD09-JP023",
            "ストラクチャーデッキ － 恐竜の鼓動 －",
            "日本語版OCG",
            "v2",
            "sd09",
            []
          ],
          [
            "2006-09-14",
            "SD10-JP024",
            "ストラクチャーデッキ － 機械の叛乱 －",
            "日本語版OCG",
            "v2",
            "sd10",
            []
          ],
          [
            "2006-10-26",
            "DP04-JP015",
            "デュエリストパック － ヘルカイザー編 －",
            "日本語版OCG",
            "v2",
            "dp04",
            []
          ],
          [
            "2006-12-14",
            "SD11-JP019",
            "ストラクチャーデッキ － 閃光の波動 －",
            "日本語版OCG",
            "v2",
            "sd11",
            []
          ],
          [
            "2007-03-08",
            "SD12-JP018",
            "ストラクチャーデッキ － 暗闇の呪縛 －",
            "日本語版OCG",
            "v2",
            "sd12",
            []
          ],
          [
            "2008-06-24",
            "DT02-JP043",
            "デュエルターミナル 「ワームの侵攻！！」",
            "日本語版OCG",
            "v2",
            "dt02",
            []
          ],
          [
            "2009-01-17",
            "GS01-JP011",
            "GOLD SERIES",
            "日本語版OCG",
            "v2",
            "gs01",
            []
          ],
          [
            "2011-03-19",
            "YSD6-JP024",
            "STARTER DECK 2011",
            "日本語版OCG",
            "v3",
            "ysd6",
            []
          ],
          [
            "2011-05-14",
            "BE01-JP027",
            "BEGINNER'S EDITION 1 [ 2011 ]",
            "日本語版OCG",
            "v3",
            "be01",
            []
          ],
          [
            "2011-11-26",
            "DB12-JP021",
            "デュエリストボックス2012",
            "日本語版OCG",
            "v3",
            "db12",
            []
          ],
          [
            "2012-03-17",
            "ST12-JP024",
            "STARTER DECK 2012",
            "日本語版OCG",
            "v4",
            "st12",
            []
          ],
          [
            "2012-08-25",
            "GDB1-JP011",
            "THE GOLD BOX",
            "日本語版OCG",
            "v4",
            "gdb1",
            []
          ],
          [
            "2012-11-23",
            "DS13-JPL28",
            "デュエリストセットDX ダブルユニオン",
            "日本語版OCG",
            "v4",
            "ds13l",
            []
          ],
          [
            "2012-11-23",
            "DS13-JPL28",
            "デュエリストセット Ver.ライトニングスター",
            "日本語版OCG",
            "v4",
            "ds13l",
            []
          ],
          [
            "2013-03-16",
            "ST13-JPV12",
            "STARTER DECK 2013 スターターデッキ強化パック",
            "日本語版OCG",
            "v4",
            "st13",
            []
          ],
          [
            "2013-12-07",
            "SD26-JP027",
            "ストラクチャーデッキ － 機光竜襲雷 －",
            "日本語版OCG",
            "v2",
            "sd26",
            []
          ]
        ],
        "image": 31
      }
    ],
    "大嵐": [
      {
        "name": "大嵐",
        "en": "Heavy Storm",
        "cid": 4891,
        "passcode": "19613556",
        "stats": {
          "type": "spell",
          "kind": "通常魔法",
          "historicalCategory": "通常魔法"
        },
        "limits": [
          "禁止",
          "制限",
          "制限"
        ],
        "texts": {
          "v1": "フィールド上の魔法・罠カードを全て破壊する。",
          "v2": "フィールド上に存在する魔法・罠カードを全て破壊する。",
          "v0": "全フィールド上の魔法・罠カードを全て破壊する。"
        },
        "selected": 24,
        "sets": [
          [
            "2000-03-01",
            "",
            "Booster 7",
            "日本語版OCG",
            "v0",
            "bo7",
            []
          ],
          [
            "2001-02-22",
            "ME-81",
            "鋼鉄の襲撃者 － METAL RAIDERS －",
            "日本語版OCG",
            "v1",
            "me",
            []
          ],
          [
            "2002-01-24",
            "KA-17",
            "ストラクチャーデッキ － 海馬編 －",
            "日本語版OCG",
            "v1",
            "ka",
            []
          ],
          [
            "2002-03-21",
            "PE-26",
            "ストラクチャーデッキ － ペガサス・J・クロフォード編 －",
            "日本語版OCG",
            "v1",
            "pe",
            []
          ],
          [
            "2003-01-23",
            "DL4-071",
            "DUELIST LEGACY Volume 4",
            "日本語版OCG",
            "v1",
            "dl4",
            []
          ],
          [
            "2003-12-11",
            "SK2-023",
            "ストラクチャーデッキ － 海馬編 － Volume 2",
            "日本語版OCG",
            "v1",
            "sk2",
            []
          ],
          [
            "2004-08-01",
            "PC4-004",
            "2004/08 プロモーションカード",
            "日本語版OCG",
            "v1",
            "pc4",
            []
          ],
          [
            "2004-12-09",
            "SD2-JP019",
            "ストラクチャーデッキ － アンデットの脅威 －",
            "日本語版OCG",
            "v1",
            "sd2",
            []
          ],
          [
            "2004-12-09",
            "SD1-JP016",
            "ストラクチャーデッキ － ドラゴンの力 －",
            "日本語版OCG",
            "v1",
            "sd1",
            []
          ],
          [
            "2004-12-09",
            "BE2-JP084",
            "BEGINNER'S EDITION 2",
            "日本語版OCG",
            "v1",
            "be2",
            []
          ],
          [
            "2005-01-20",
            "SD3-JP021",
            "ストラクチャーデッキ － 灼熱の大地 －",
            "日本語版OCG",
            "v1",
            "sd3",
            []
          ],
          [
            "2005-03-17",
            "SD4-JP019",
            "ストラクチャーデッキ － 海竜神の怒り －",
            "日本語版OCG",
            "v1",
            "sd4",
            []
          ],
          [
            "2005-06-16",
            "SD5-JP023",
            "ストラクチャーデッキ － 戦士の伝説 －",
            "日本語版OCG",
            "v1",
            "sd5",
            []
          ],
          [
            "2005-09-22",
            "SD6-JP023",
            "ストラクチャーデッキ － 魔法使いの裁き －",
            "日本語版OCG",
            "v1",
            "sd6",
            []
          ],
          [
            "2006-03-16",
            "SD8-JP022",
            "ストラクチャーデッキ － 烈風の覇者 －",
            "日本語版OCG",
            "v1",
            "sd8",
            []
          ],
          [
            "2006-03-23",
            "YSD-JP027",
            "STARTER DECK 2006",
            "日本語版OCG",
            "v1",
            "ysd",
            []
          ],
          [
            "2006-06-22",
            "SD09-JP025",
            "ストラクチャーデッキ － 恐竜の鼓動 －",
            "日本語版OCG",
            "v1",
            "sd09",
            []
          ],
          [
            "2006-09-14",
            "SD10-JP026",
            "ストラクチャーデッキ － 機械の叛乱 －",
            "日本語版OCG",
            "v1",
            "sd10",
            []
          ],
          [
            "2006-12-14",
            "SD11-JP023",
            "ストラクチャーデッキ － 閃光の波動 －",
            "日本語版OCG",
            "v1",
            "sd11",
            []
          ],
          [
            "2007-03-08",
            "SD12-JP022",
            "ストラクチャーデッキ － 暗闇の呪縛 －",
            "日本語版OCG",
            "v1",
            "sd12",
            []
          ],
          [
            "2007-03-21",
            "YSD2-JP026",
            "STARTER DECK 2007",
            "日本語版OCG",
            "v1",
            "ysd2",
            []
          ],
          [
            "2009-01-17",
            "GS01-JP014",
            "GOLD SERIES",
            "日本語版OCG",
            "v2",
            "gs01",
            []
          ],
          [
            "2011-08-13",
            "BE02-JP068",
            "BEGINNER'S EDITION 2 [ 2011 ]",
            "日本語版OCG",
            "v2",
            "be02",
            []
          ],
          [
            "2012-08-25",
            "GDB1-JP014",
            "THE GOLD BOX",
            "日本語版OCG",
            "v1",
            "gdb1",
            []
          ],
          [
            "2013-12-07",
            "SD26-JP028",
            "ストラクチャーデッキ － 機光竜襲雷 －",
            "日本語版OCG",
            "v1",
            "sd26",
            []
          ]
        ],
        "image": 24
      }
    ],
    "ハリケーン": [
      {
        "name": "ハリケーン",
        "en": "Giant Trunade",
        "cid": 4910,
        "passcode": "42703248",
        "stats": {
          "type": "spell",
          "kind": "通常魔法",
          "historicalCategory": "通常魔法"
        },
        "limits": [
          "制限",
          "禁止",
          "禁止"
        ],
        "texts": {
          "v1": "全フィールド上の魔法・罠カードを全て手札に戻す。",
          "v2": "フィールド上の魔法・罠カードを全て持ち主の手札に戻す。",
          "v3": "フィールド上に存在する魔法・罠カードを全て持ち主の手札に戻す。"
        },
        "selected": 15,
        "sets": [
          [
            "2000-04-20",
            "MR-48",
            "Magic Ruler － 魔法の支配者 －",
            "日本語版OCG",
            "v1",
            "mr",
            []
          ],
          [
            "2001-06-28",
            "YU-46",
            "ストラクチャーデッキ － 遊戯編 －",
            "日本語版OCG",
            "v1",
            "yu",
            []
          ],
          [
            "2001-10-25",
            "JY-25",
            "ストラクチャーデッキ － 城之内編 －",
            "日本語版OCG",
            "v1",
            "jy",
            []
          ],
          [
            "2002-03-21",
            "PE-33",
            "ストラクチャーデッキ － ペガサス・J・クロフォード編 －",
            "日本語版OCG",
            "v1",
            "pe",
            []
          ],
          [
            "2002-06-20",
            "DL1-037",
            "DUELIST LEGACY Volume 1",
            "日本語版OCG",
            "v2",
            "dl1",
            []
          ],
          [
            "2003-08-07",
            "SJ2-022",
            "ストラクチャーデッキ － 城之内編 － Volume 2",
            "日本語版OCG",
            "v2",
            "sj2",
            []
          ],
          [
            "2004-06-24",
            "BE1-JP032",
            "BEGINNER'S EDITION 1",
            "日本語版OCG",
            "v2",
            "be1",
            []
          ],
          [
            "2004-12-09",
            "SD2-JP015",
            "ストラクチャーデッキ － アンデットの脅威 －",
            "日本語版OCG",
            "v2",
            "sd2",
            []
          ],
          [
            "2005-06-16",
            "SD5-JP021",
            "ストラクチャーデッキ － 戦士の伝説 －",
            "日本語版OCG",
            "v2",
            "sd5",
            []
          ],
          [
            "2007-03-08",
            "SD12-JP019",
            "ストラクチャーデッキ － 暗闇の呪縛 －",
            "日本語版OCG",
            "v2",
            "sd12",
            []
          ],
          [
            "2007-03-21",
            "YSD2-JP024",
            "STARTER DECK 2007",
            "日本語版OCG",
            "v2",
            "ysd2",
            []
          ],
          [
            "2008-12-13",
            "SD16-JP025",
            "ストラクチャーデッキ － ロード・オブ・マジシャン －",
            "日本語版OCG",
            "v3",
            "sd16",
            []
          ],
          [
            "2009-03-14",
            "YSD4-JP023",
            "STARTER DECK 2009",
            "日本語版OCG",
            "v3",
            "ysd4",
            []
          ],
          [
            "2010-01-23",
            "GS02-JP015",
            "GOLD SERIES 2010",
            "日本語版OCG",
            "v3",
            "gs02",
            []
          ],
          [
            "2011-05-14",
            "BE01-JP028",
            "BEGINNER'S EDITION 1 [ 2011 ]",
            "日本語版OCG",
            "v3",
            "be01",
            []
          ],
          [
            "2012-08-25",
            "GDB1-JP035",
            "THE GOLD BOX",
            "日本語版OCG",
            "v2",
            "gdb1",
            []
          ]
        ],
        "image": 15
      }
    ],
    "サンダー・ブレイク": [
      {
        "name": "サンダー・ブレイク",
        "en": "Raigeki Break",
        "cid": 5544,
        "passcode": "04178474",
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
          "v1": "手札からカードを１枚捨てる。フィールド上のカード１枚を破壊する。",
          "v2": "手札を１枚捨て、フィールド上に存在するカード１枚を選択して発動する。選択したカードを破壊する。",
          "v3": "手札を１枚捨て、フィールド上のカード１枚を選択して発動できる。選択したカードを破壊する。"
        },
        "selected": 7,
        "sets": [
          [
            "2002-05-16",
            "301-044",
            "新たなる支配者",
            "日本語版OCG",
            "v1",
            "301",
            []
          ],
          [
            "2003-05-22",
            "SY2-040",
            "ストラクチャーデッキ － 遊戯編 － Volume 2",
            "日本語版OCG",
            "v1",
            "sy2",
            []
          ],
          [
            "2004-09-23",
            "EE1-JP044",
            "EXPERT EDITION Volume 1",
            "日本語版OCG",
            "v1",
            "ee1",
            []
          ],
          [
            "2009-03-14",
            "YSD4-JP036",
            "STARTER DECK 2009",
            "日本語版OCG",
            "v2",
            "ysd4",
            []
          ],
          [
            "2010-03-20",
            "YSD5-JP035",
            "STARTER DECK 2010",
            "日本語版OCG",
            "v2",
            "ysd5",
            []
          ],
          [
            "2011-03-19",
            "YSD6-JP037",
            "STARTER DECK 2011",
            "日本語版OCG",
            "v2",
            "ysd6",
            []
          ],
          [
            "2011-11-26",
            "DB12-JP036",
            "デュエリストボックス2012",
            "日本語版OCG",
            "v2",
            "db12",
            []
          ],
          [
            "2012-03-17",
            "ST12-JP031",
            "STARTER DECK 2012",
            "日本語版OCG",
            "v3",
            "st12",
            []
          ]
        ],
        "image": 7
      }
    ],
    "おろかな埋葬": [
      {
        "name": "おろかな埋葬",
        "en": "Foolish Burial",
        "cid": 5236,
        "passcode": "81439173",
        "stats": {
          "type": "spell",
          "kind": "通常魔法",
          "historicalCategory": "通常魔法"
        },
        "limits": [
          "制限",
          "制限",
          "制限"
        ],
        "texts": {
          "v1": "自分のデッキからモンスター１体を選択して墓地へ送る。その後デッキをシャッフルする。",
          "v2": "自分のデッキからモンスター１体を選択して墓地へ送る。",
          "v3": "デッキからモンスター１体を墓地へ送る。"
        },
        "selected": 4,
        "sets": [
          [
            "2003-08-07",
            "SJ2-029",
            "ストラクチャーデッキ － 城之内編 － Volume 2",
            "日本語版OCG",
            "v1",
            "sj2",
            []
          ],
          [
            "2007-06-23",
            "SD13-JP019",
            "ストラクチャーデッキ － 巨竜の復活 －",
            "日本語版OCG",
            "v1",
            "sd13",
            []
          ],
          [
            "2010-04-27",
            "DT09-JP042",
            "デュエルターミナル 「ヴァイロン降臨！！」",
            "日本語版OCG",
            "v2",
            "dt09",
            []
          ],
          [
            "2010-06-19",
            "SD19-JP028",
            "ストラクチャーデッキ － ドラグニティ・ドライブ －",
            "日本語版OCG",
            "v2",
            "sd19",
            []
          ],
          [
            "2013-11-23",
            "DS14-JPL39",
            "デュエリストセット Ver.ライトロード・ジャッジメント",
            "日本語版OCG",
            "v3",
            "ds14l",
            []
          ]
        ],
        "image": 4
      }
    ]
  },
  "effects": {
    "10125:v1": [
      1747471447,
      3676959086,
      [
        [
          "誘発即時効果",
          [
            "マスタールール２ではダメージ計算時にも発動できる。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "13",
            "cost": "このカードのエクシーズ素材を１つ取り除いて",
            "namedLimit": true
          }
        ],
        [
          "回数制限",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "10509:v1": [
      1257660366,
      775676260,
      [
        [
          "誘発即時効果",
          [
            "「炎舞」を墓地へ送った時点で、そのカードによる攻撃力のアップはなくなる。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "3",
            "cost": "自分フィールド上に表側表示で存在する「炎舞」と名のついた魔法・罠カード１枚と手札の「炎星」と名のついたモンスター１体を墓地へ送って"
          }
        ]
      ]
    ],
    "7922:v1": [
      1637496262,
      2182224141,
      [
        [
          "カードの発動",
          [],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "3",
            "cost": "その攻撃力の差分のライフポイントを払って",
            "conditions": [
              [
                "発動時",
                "攻撃力の差",
                "ライフポイントは発動時の差分を払う。攻撃力のアップする数値は処理時の差で決める。"
              ]
            ]
          }
        ]
      ]
    ],
    "11096:v1": [
      3192585706,
      726485451,
      [
        [
          "カードの発動",
          [],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "3",
            "lingering": true
          }
        ]
      ]
    ],
    "7587:v2": [
      3661145639,
      1941820031,
      [
        [
          "誘発即時効果",
          [
            "戦闘ダメージを０にしてもモンスターの戦闘破壊は防げない。"
          ],
          {
            "chain": true,
            "location": "手札",
            "targets": false,
            "damageStep": "3",
            "cost": "このカードを手札から捨てて"
          }
        ],
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "9317:v1": [
      1382636778,
      122335260,
      [
        [
          "誘発即時効果",
          [
            "裏側守備表示になると適用されなくなる。"
          ],
          {
            "chain": true,
            "location": "手札",
            "targets": false,
            "damageStep": "3",
            "cost": "このカードを手札から墓地へ送って",
            "lingering": true
          }
        ]
      ]
    ],
    "6399:v1": [
      1410220125,
      932045362,
      [
        [
          "効果の適用",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "7558:v1": [
      645110216,
      2419049086,
      [
        [
          "分類されない効果：召喚ルール",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [
            "ダメージ計算時に攻撃力が変化した場合は、半分にする処理を再計算する。"
          ],
          {
            "chain": false
          }
        ],
        [
          "維持コスト",
          [],
          {
            "chain": false,
            "cost": "自分の墓地の岩石族モンスター１体をゲームから除外する"
          }
        ]
      ]
    ],
    "4664:v4": [
      4042572370,
      1508947208,
      [
        [
          "カードの発動",
          [],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": true,
            "damageStep": "12",
            "activation": true
          }
        ],
        [
          "装備中の効果",
          [
            "装備モンスターが攻撃された場合には適用しない。"
          ],
          {
            "chain": false
          }
        ]
      ]
    ],
    "10795:v1": [
      389964351,
      2834435748,
      [
        [
          "効果の適用",
          [],
          {
            "chain": false
          }
        ],
        [
          "効果の発動",
          [],
          {
            "chain": true,
            "location": "フィールドゾーン",
            "targets": true,
            "damageStep": true,
            "conditions": [
              [
                "処理時",
                "闇属性の「ヴァンパイア」",
                "該当するモンスターが存在しない場合も発動するが、墓地へ送れない場合は破壊しない。"
              ]
            ]
          }
        ]
      ]
    ],
    "7091:v1": [
      3053856499,
      1804377181,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（強制）",
          [
            "適用後にこのカードがフィールドを離れても効果は残る。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "lingering": true
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "6405:v1": [
      1521306396,
      3561426604,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [
            "《突進》２枚をチェーンした場合の計算結果は環境によって異なる。"
          ],
          {
            "chain": false,
            "environmentQa": "R-BD6F1B4C"
          }
        ]
      ]
    ],
    "7598:v4": [
      783108425,
      1879623486,
      [
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false
          }
        ]
      ]
    ],
    "6397:v2": [
      2342687023,
      3915011193,
      [
        [
          "融合素材の制限",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "10943:v1": [
      2228916801,
      3814246087,
      [
        [
          "特殊召喚の手順",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（強制）",
          [
            "素材が０でも発動する。取り除くのは効果処理時。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "9395:v2": [
      1440829229,
      3102174520,
      [
        [
          "誘発効果（任意）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": true,
            "timing": "時の任意"
          }
        ],
        [
          "永続効果",
          [
            "相手が受けるダメージも戦闘ダメージとして扱う。"
          ],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "10172:v1": [
      2499574523,
      2711535948,
      [
        [
          "誘発効果（任意）",
          [
            "戦闘の巻き戻しで選択された場合も発動できる。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": false,
            "cost": "このカードのエクシーズ素材を１つ取り除いて",
            "lingering": true
          }
        ]
      ]
    ],
    "7079:v2": [
      3030991830,
      3583514886,
      [
        [
          "効果の適用条件",
          [],
          {
            "chain": true,
            "location": "フィールドゾーン",
            "targets": false
          }
        ],
        [
          "効果の適用",
          [],
          {
            "chain": false
          }
        ],
        [
          "効果の適用",
          [
            "実際に受けたダメージを基に《ダメージ・コンデンサー》を処理する。"
          ],
          {
            "chain": false
          }
        ],
        [
          "効果の発動",
          [],
          {
            "chain": true,
            "location": "フィールドゾーン",
            "targets": false,
            "damageStep": false,
            "cost": "自分のモンスターカードゾーンの「宝玉獣」と名のついたモンスター１体を墓地へ送る"
          }
        ],
        [
          "効果の発動",
          [],
          {
            "chain": true,
            "location": "フィールドゾーン",
            "targets": false
          }
        ],
        [
          "効果の発動",
          [
            "相手の魔法＆罠カードゾーンのカードは選べない。"
          ],
          {
            "chain": true,
            "location": "フィールドゾーン",
            "targets": true
          }
        ]
      ]
    ],
    "4886:v3": [
      1119917087,
      951712488,
      [
        [
          "カードの発動",
          [],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": false,
            "lingering": true
          }
        ]
      ]
    ],
    "6149:v1": [
      1084633362,
      2274942321,
      [
        [
          "カードの発動",
          [
            "相手モンスターとの戦闘では自分のモンスターも破壊されない。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": false,
            "cost": "手札を１枚捨てる",
            "lingering": true
          }
        ]
      ]
    ],
    "5868:v1": [
      1124128690,
      1301831515,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "マッチの勝利",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "8188:v2": [
      2702466265,
      965866148,
      [
        [
          "起動効果",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": true
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [
            "同時に破壊される装備カードは身代わりにできない。"
          ],
          {
            "chain": false
          }
        ]
      ]
    ],
    "8134:v1": [
      2138137382,
      3821304131,
      [
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false
          }
        ],
        [
          "永続効果",
          [
            "同時に破壊される魔法使い族の数だけ魔力カウンターが必要。"
          ],
          {
            "chain": false
          }
        ]
      ]
    ],
    "6316:v1": [
      3509031098,
      3883501728,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "5302:v3": [
      691594518,
      2649005352,
      [
        [
          "融合素材の制限",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発即時効果",
          [
            "無効にするのは通常魔法の効果。カードの発動は無効にしない。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "cost": "１０００ライフポイントを払う"
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "6503:v2": [
      2900902115,
      79337181,
      [
        [
          "誘発効果（任意）",
          [
            "手札は効果処理時に選んで捨てる。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "7184:v2": [
      3981107032,
      84592507,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（任意）",
          [],
          {
            "chain": true,
            "location": "墓地",
            "targets": false,
            "damageStep": "6",
            "cost": "このカード以外の自分の墓地の爬虫類族モンスター１体をゲームから除外する"
          }
        ],
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ],
        [
          "勝利条件",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "5377:v3": [
      1530060286,
      1510332487,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false
          }
        ],
        [
          "誘発効果（強制）",
          [
            "処理時に手札が５枚以上ならドローしない。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "4876:v4": [
      147228988,
      3589210597,
      [
        [
          "効果の発動",
          [
            "ダメージステップに入る前にカードの発動を済ませておく。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "5918:v1": [
      3286783053,
      1018561755,
      [
        [
          "効果の発動",
          [
            "ダメージステップに入る前にカードの発動を済ませておく。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "6612:v1": [
      4157572689,
      583119382,
      [
        [
          "儀式召喚の手順",
          [],
          {
            "chain": false
          }
        ],
        [
          "儀式召喚の手順",
          [],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（任意）",
          [
            "1103・1209・1402ともに④ダメージ計算後に発動する。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "8516:v1": [
      3248114305,
      928540155,
      [
        [
          "維持コスト",
          [],
          {
            "chain": false,
            "cost": "手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の戦士族モンスター１体を相手に見せる"
          }
        ],
        [
          "誘発効果（任意）",
          [
            "1103は⑥ダメージステップ終了時、1209・1402は④ダメージ計算後。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": true,
            "environmentQa": "R-8DF1998F"
          }
        ]
      ]
    ],
    "7415:v3": [
      2232821469,
      2133091446,
      [
        [
          "誘発効果（強制）",
          [
            "自身を除外するのは効果処理。他のカード名の炎属性が存在しなくても発動する。"
          ],
          {
            "chain": true,
            "location": "墓地",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "6090:v1": [
      2244019510,
      1881069525,
      [
        [
          "カードの発動",
          [
            "戦闘で破壊が確定したモンスターはこの時点ではまだフィールドに存在する。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "6582:v2": [
      1090459474,
      1680484551,
      [
        [
          "カードの発動",
          [
            "表側攻撃表示で特殊召喚する。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "4",
            "cost": "手札を１枚捨てて"
          }
        ]
      ]
    ],
    "7167:v2": [
      938903724,
      2563452797,
      [
        [
          "効果の発動",
          [
            "当時の記録ではダメージステップに入る前にカードの発動が必要。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "7537:v1": [
      2825716238,
      1937456744,
      [
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "9322:v1": [
      2825716238,
      461575193,
      [
        [
          "誘発効果（強制）",
          [
            "相手の手札が０枚でも発動する。"
          ],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4"
          }
        ]
      ]
    ],
    "8316:v2": [
      3223713,
      1500155340,
      [
        [
          "誘発効果（強制）",
          [],
          {
            "chain": true,
            "location": "フィールド",
            "targets": false,
            "damageStep": "4",
            "conditions": [
              [
                "発動時・処理時",
                "他の水属性モンスター",
                "どちらの時点でも自分フィールドにこのカード以外の表側表示の水属性モンスターが必要。"
              ]
            ]
          }
        ],
        [
          "永続効果",
          [],
          {
            "chain": false
          }
        ]
      ]
    ],
    "8159:v2": [
      4124376,
      2640194093,
      [
        [
          "召喚条件",
          [],
          {
            "chain": false
          }
        ],
        [
          "永続効果",
          [
            "自身の戦闘破壊が確定している場合は適用しない。"
          ],
          {
            "chain": false
          }
        ],
        [
          "誘発効果（強制）",
          [
            "自身の効果による破壊なら④、戦闘破壊で墓地へ送られる場合は⑥。"
          ],
          {
            "chain": true,
            "location": "墓地",
            "targets": false,
            "damageStep": true
          }
        ],
        [
          "起動効果",
          [
            "マスタールール２当時の分類。自分のエンドフェイズに限り発動できる。"
          ],
          {
            "chain": true,
            "location": "墓地",
            "targets": false,
            "cost": "このカード以外の自分の墓地の植物族モンスター１体をゲームから除外する"
          }
        ]
      ]
    ],
    "4909:v2": [
      2687268659,
      2587218047,
      [
        [
          "カードの発動",
          [
            "発動したこのカード自身は対象にできない。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": true
          }
        ]
      ]
    ],
    "4891:v1": [
      3374815499,
      3524149138,
      [
        [
          "カードの発動",
          [],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false
          }
        ]
      ]
    ],
    "4910:v2": [
      1552748331,
      2870173600,
      [
        [
          "カードの発動",
          [
            "発動後にフィールドに残らない速攻魔法や通常罠は手札に戻らない。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false
          }
        ]
      ]
    ],
    "5544:v3": [
      4263937177,
      1377636303,
      [
        [
          "カードの発動",
          [],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": true,
            "cost": "手札を１枚捨て"
          }
        ]
      ]
    ],
    "5236:v3": [
      1570372994,
      3388786648,
      [
        [
          "カードの発動",
          [
            "モンスターを選ぶのは効果処理時。"
          ],
          {
            "chain": true,
            "location": "魔法＆罠ゾーン",
            "targets": false
          }
        ]
      ]
    ]
  },
  "ruby": {
    "弦魔人ムズムズリズム": [
      [
        "弦魔人",
        "げんまじん"
      ],
      [
        "ムズムズリズム"
      ]
    ],
    "空炎星－サイチョウ": [
      [
        "空炎星",
        "くうえんせい"
      ],
      [
        "－サイチョウ"
      ]
    ],
    "プライドの咆哮": [
      [
        "プライドの"
      ],
      [
        "咆哮",
        "ほうこう"
      ]
    ],
    "禁じられた聖典": [
      [
        "禁",
        "き"
      ],
      [
        "じられた"
      ],
      [
        "聖典",
        "せいてん"
      ]
    ],
    "アルカナフォースⅩⅣ－ＴＥＭＰＥＲＡＮＣＥ": [
      [
        "アルカナフォース"
      ],
      [
        "ⅩⅣ",
        "フォーティーン"
      ],
      [
        "－"
      ],
      [
        "ＴＥＭＰＥＲＡＮＣＥ",
        "テンパランス"
      ]
    ],
    "紫炎の寄子": [
      [
        "紫炎",
        "シエン"
      ],
      [
        "の"
      ],
      [
        "寄子",
        "よりこ"
      ]
    ],
    "摩天楼 －スカイスクレイパー－": [
      [
        "摩天楼",
        "まてんろう"
      ],
      [
        " －スカイスクレイパー－"
      ]
    ],
    "地球巨人 ガイア・プレート": [
      [
        "地球巨人",
        "ちきゅうきょじん"
      ],
      [
        " ガイア・プレート"
      ]
    ],
    "メタル化・魔法反射装甲": [
      [
        "メタル"
      ],
      [
        "化",
        "か"
      ],
      [
        "・"
      ],
      [
        "魔法反射装甲",
        "まほうはんしゃそうこう"
      ]
    ],
    "ヴァンパイア帝国": [
      [
        "ヴァンパイア"
      ],
      [
        "帝国",
        "エンパイア"
      ]
    ],
    "邪神アバター": [
      [
        "邪神",
        "じゃしん"
      ],
      [
        "アバター"
      ]
    ],
    "邪神ドレッド・ルート": [
      [
        "邪神",
        "じゃしん"
      ],
      [
        "ドレッド・ルート"
      ]
    ],
    "先史遺産クリスタル・エイリアン": [
      [
        "先史遺産",
        "オーパーツ"
      ],
      [
        "クリスタル・エイリアン"
      ]
    ],
    "虹の古代都市－レインボー・ルイン": [
      [
        "虹",
        "にじ"
      ],
      [
        "の"
      ],
      [
        "古代都市",
        "こだいとし"
      ],
      [
        "－レインボー・ルイン"
      ]
    ],
    "和睦の使者": [
      [
        "和睦",
        "わぼく"
      ],
      [
        "の"
      ],
      [
        "使者",
        "ししゃ"
      ]
    ],
    "魔導騎士 ディフェンダー": [
      [
        "魔導騎士",
        "まどうきし"
      ],
      [
        " ディフェンダー"
      ]
    ],
    "古代の機械獣": [
      [
        "古代の機械",
        "アンティーク・ギア"
      ],
      [
        "獣",
        "ビースト"
      ]
    ],
    "魔人 ダーク・バルター": [
      [
        "魔人",
        "まじん"
      ],
      [
        " ダーク・バルター"
      ]
    ],
    "暗黒界の狂王 ブロン": [
      [
        "暗黒界",
        "あんこくかい"
      ],
      [
        "の"
      ],
      [
        "狂王",
        "きょうおう"
      ],
      [
        " ブロン"
      ]
    ],
    "毒蛇神ヴェノミナーガ": [
      [
        "毒蛇神",
        "どくじゃしん"
      ],
      [
        "ヴェノミナーガ"
      ]
    ],
    "八俣大蛇": [
      [
        "八俣大蛇",
        "ヤマタノドラゴン"
      ]
    ],
    "追い剥ぎゴブリン": [
      [
        "追",
        "お"
      ],
      [
        "い"
      ],
      [
        "剥",
        "は"
      ],
      [
        "ぎゴブリン"
      ]
    ],
    "門前払い": [
      [
        "門前払",
        "もんぜんばら"
      ],
      [
        "い"
      ]
    ],
    "破滅の女神ルイン": [
      [
        "破滅",
        "はめつ"
      ],
      [
        "の"
      ],
      [
        "女神",
        "めがみ"
      ],
      [
        "ルイン"
      ]
    ],
    "ダメージ＝レプトル": [
      [
        "ダメージ"
      ],
      [
        "＝",
        "イコール"
      ],
      [
        "レプトル"
      ]
    ],
    "Ｘ－セイバー エアベルン": [
      [
        "Ｘ",
        "エックス"
      ],
      [
        "－セイバー エアベルン"
      ]
    ],
    "大嵐": [
      [
        "大嵐",
        "おおあらし"
      ]
    ],
    "おろかな埋葬": [
      [
        "おろかな"
      ],
      [
        "埋葬",
        "まいそう"
      ]
    ]
  },
  "index": [
    {
      "name": "弦魔人ムズムズリズム",
      "cid": 10125,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1209",
        "1402"
      ],
      "limits": [
        "未登場",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "ダメージ計算時の発動に関する記録"
      ]
    },
    {
      "name": "空炎星－サイチョウ",
      "cid": 10509,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1402"
      ],
      "limits": [
        "未登場",
        "未登場",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "プライドの咆哮",
      "cid": 7922,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "禁じられた聖典",
      "cid": 11096,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1402"
      ],
      "limits": [
        "未登場",
        "未登場",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "アルカナフォースⅩⅣ－ＴＥＭＰＥＲＡＮＣＥ",
      "cid": 7587,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "紫炎の寄子",
      "cid": 9317,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "摩天楼 －スカイスクレイパー－",
      "cid": 6399,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "地球巨人 ガイア・プレート",
      "cid": 7558,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "《プライドの咆哮》《お注射天使リリー》との併用"
      ]
    },
    {
      "name": "メタル化・魔法反射装甲",
      "cid": 4664,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "攻撃力の計算を確定できない組み合わせ"
      ]
    },
    {
      "name": "ヴァンパイア帝国",
      "cid": 10795,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1402"
      ],
      "limits": [
        "未登場",
        "未登場",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "邪神アバター",
      "cid": 7091,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 3,
      "folds": [
        "《地球巨人 ガイア・プレート》との戦闘と未解決の例"
      ]
    },
    {
      "name": "邪神ドレッド・ルート",
      "cid": 6405,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "《突進》２枚をチェーンした場合の回答の変遷"
      ]
    },
    {
      "name": "ライトロード・ドラゴン グラゴニス",
      "cid": 7598,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 1,
      "folds": []
    },
    {
      "name": "サイバー・エンド・ドラゴン",
      "cid": 6397,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "ダウナード・マジシャン",
      "cid": 10943,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時",
        "④ ダメージ計算後"
      ],
      "envs": [
        "1402"
      ],
      "limits": [
        "未登場",
        "未登場",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "ダイガスタ・スフィアード",
      "cid": 9395,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "先史遺産クリスタル・エイリアン",
      "cid": 10172,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1209",
        "1402"
      ],
      "limits": [
        "未登場",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "虹の古代都市－レインボー・ルイン",
      "cid": 7079,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 3,
      "folds": [
        "《封魔の呪印》で発動を禁止された場合"
      ]
    },
    {
      "name": "和睦の使者",
      "cid": 4886,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "ホーリーライフバリアー",
      "cid": 6149,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "旧テキストに戦闘破壊の記載がない点"
      ]
    },
    {
      "name": "ヴィクトリー・ドラゴン",
      "cid": 5868,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "禁止",
        "禁止",
        "禁止"
      ],
      "qa": 2,
      "folds": [
        "マッチに勝利する効果の分類"
      ]
    },
    {
      "name": "シー・アーチャー",
      "cid": 8188,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "魔導騎士 ディフェンダー",
      "cid": 8134,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "冥界の魔王 ハ・デス",
      "cid": 5301,
      "operation": "追記",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 1,
      "folds": [
        "《グレイヴ・キーパー》の適用中に《ナーガ》を戦闘で破壊した場合"
      ]
    },
    {
      "name": "蘇りし魔王 ハ・デス",
      "cid": 7851,
      "operation": "追記",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 1,
      "folds": []
    },
    {
      "name": "古代の機械獣",
      "cid": 6316,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "魔人 ダーク・バルター",
      "cid": 5302,
      "operation": "新規",
      "stages": [
        "③ ダメージ計算時"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "暗黒界の狂王 ブロン",
      "cid": 6503,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "毒蛇神ヴェノミナーガ",
      "cid": 7184,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "発動の制限と調整中の個別例"
      ]
    },
    {
      "name": "八俣大蛇",
      "cid": 5377,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "追い剥ぎゴブリン",
      "cid": 4876,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "門前払い",
      "cid": 5918,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "破滅の女神ルイン",
      "cid": 6612,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "1103を含めてダメージ計算後とする理由"
      ]
    },
    {
      "name": "コアキメイル・ベルグザーク",
      "cid": 8516,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "連続攻撃の発動時期に関する回答の変遷"
      ]
    },
    {
      "name": "ヴォルカニック・カウンター",
      "cid": 7415,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "ヘル・テンペスト",
      "cid": 6090,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "《墓守の使い魔》と《次元の裂け目》が適用されている場合"
      ]
    },
    {
      "name": "ダメージ・コンデンサー",
      "cid": 6582,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "ダメージ＝レプトル",
      "cid": 7167,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "セットした状態から発動できるか"
      ]
    },
    {
      "name": "Ｘ－セイバー エアベルン",
      "cid": 7537,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "エレキングコブラ",
      "cid": 9746,
      "operation": "追記",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "デッキを確認する側の注意点"
      ]
    },
    {
      "name": "エレキンメダイ",
      "cid": 9322,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "アームズ・シーハンター",
      "cid": 8316,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "魔鏡導士リフレクト・バウンダー",
      "cid": 4762,
      "operation": "追記",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 1,
      "folds": []
    },
    {
      "name": "フェニキシアン・クラスター・アマリリス",
      "cid": 8159,
      "operation": "新規",
      "stages": [
        "④ ダメージ計算後"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": [
        "墓地から特殊召喚する効果の分類"
      ]
    },
    {
      "name": "サイクロン",
      "cid": 4909,
      "operation": "新規",
      "stages": [
        "汎用カード"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "準制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "大嵐",
      "cid": 4891,
      "operation": "新規",
      "stages": [
        "汎用カード"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "禁止",
        "制限",
        "制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "ハリケーン",
      "cid": 4910,
      "operation": "新規",
      "stages": [
        "汎用カード"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "制限",
        "禁止",
        "禁止"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "サンダー・ブレイク",
      "cid": 5544,
      "operation": "新規",
      "stages": [
        "汎用カード"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "qa": 2,
      "folds": []
    },
    {
      "name": "おろかな埋葬",
      "cid": 5236,
      "operation": "新規",
      "stages": [
        "汎用カード"
      ],
      "envs": [
        "1103",
        "1209",
        "1402"
      ],
      "limits": [
        "制限",
        "制限",
        "制限"
      ],
      "qa": 2,
      "folds": []
    }
  ],
  "evidence": {
    "R-8E5E4CA0": [
      "X",
      "1103当時の個別回答は未確認。《コアキメイル・ベルグザーク》の時期別回答と比較し、《破滅の女神ルイン》の2012年10月の回答を全環境に採用。"
    ],
    "R-9C479927": [
      "X",
      "ダメージ計算後のカードの発動について、2015年3月の公式補足情報と当時のWiki本文に違いがあるため、当時の記述を採用。"
    ]
  }
};
  const w=window;
  if (!Array.isArray(w.RULINGS) || !w.GBCardRecords || !w.GBEffectRows)
    throw new Error('カードデータの読込順を確認してください。');
  const readings = w.CARD_READINGS ||= {};
  const ruby = w.CARD_TITLE_RUBY ||= {};
  const byName = new Map(w.RULINGS.map(x=>[x.name,x]));
  for (const r of batch.cards) {
    if (byName.has(r.name)) {
      if (!byName.get(r.name).qa?.some(x=>x.managementId===r.qa[0].managementId))
        console.warn('新規登録が競合したため既存カードを保持しました',r.name);
      continue;
    }
    const rec=batch.records[r.name][0];
    const key=rec.cid+':'+rec.sets[rec.selected][4];
    if (w.GBCardRecords[r.name] || w.GBEffectRows[key]) {
      console.warn('カード情報の競合を確認してください',r.name);continue;
    }
    w.GBCardRecords[r.name]=[rec];
    w.GBEffectRows[key]=batch.effects[key];
    readings[r.name] ??= r.reading;
    if (batch.ruby[r.name]) ruby[r.name] ??= batch.ruby[r.name];
    w.RULINGS.push(r);byName.set(r.name,r);
  }
  for (const p of batch.append) {
    const orig=byName.get(p.name);
    if (!orig) {console.warn('追記先の読込を確認してください',p.name);continue;}
    if (p.addendum && !(orig.overview || "").includes(p.addendum)) {
      orig.overview=(orig.overview||"")+"\n\n"+p.addendum;
      orig.overviewLinks=[...(orig.overviewLinks||[]), ...p.overviewLinks];
    }
    orig.qa ||= [];
    for(const q of p.qa) if (!orig.qa.some(e=>e.managementId===q.managementId || e.question===q.question)) orig.qa.push(q);
    orig.referenceStages = [...new Set([orig.referenceStage,...(orig.referenceStages||[]),...p.referenceStages].filter(Boolean))];
  }
  w.GBMr2Battle34Index=batch.index;
  w.GBMr2Battle34Evidence=batch.evidence;
})();
