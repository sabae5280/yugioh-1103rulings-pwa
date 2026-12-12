// v411: ゴブリンドバーグ、コアキメイル・サンドマンのカード追加
(() => {
  "use strict";
  const w=window;
  if (!Array.isArray(w.RULINGS) || !w.GBCardRecords || !w.GBEffectRows) throw new Error("カードデータの読込順を確認してください。");
  const cards=[
  {
    "name": "ゴブリンドバーグ",
    "reading": "ゴブリンドバーグ",
    "type": "monster",
    "cardClass": "effect",
    "monsterTags": [
      "効果モンスター"
    ],
    "race": "戦士族",
    "attribute": "地属性",
    "level": 4,
    "attack": 1400,
    "defense": 0,
    "environments": [
      "1209",
      "1402"
    ],
    "specialTags": [],
    "image": "./goblindbergh-1209.jpg",
    "damageStepGuide": false,
    "basicHeading": "基本情報",
    "overview": "■召喚成功時に手札から特殊召喚する効果\n▷召喚成功時に任意で発動する誘発効果。発動時に対象は選ばず、処理時に手札からレベル４以下のモンスター１体を特殊召喚する。\n▷特殊召喚後、この効果の処理としてこのカードを守備表示にする。処理時に手札から特殊召喚できるモンスターがなくなっていた場合は手札を相手に確認させ、モンスターを特殊召喚できなくてもこのカードは守備表示になる。",
    "qa": [
      {
        "managementId": "R-G9B1N001",
        "question": "このカードの効果で特殊召喚した《E・HERO エアーマン》の効果を発動できますか？",
        "answer": "いいえ、発動できません。《E・HERO エアーマン》の効果は「時」の任意効果です。特殊召喚された後にこのカードが守備表示になる処理が続くため、発動タイミングを逃します。",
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
        "managementId": "R-G9B1N002",
        "question": "このカードの効果にチェーンして《強制脱出装置》が発動し、効果処理時にこのカードがフィールドを離れていた場合、このカードの効果で特殊召喚した《グリーン・ガジェット》の効果を発動できますか？",
        "answer": "いいえ、発動できません。《ゴブリンドバーグ》がフィールドを離れていても、効果処理の途中で《グリーン・ガジェット》を特殊召喚した後に続く処理があるため、《グリーン・ガジェット》の「時」の任意効果はタイミングを逃します。\n\n[[補足:裁定の経緯]]\n2017年以前の公式回答では、《ゴブリンドバーグ》がフィールドを離れていても、その後の処理が続くためタイミングを逃す扱いでした。2019年の公式回答では、フィールドを離れたことで表示形式を変更できず、特殊召喚までで処理が終わる場合はタイミングを逃さない扱いに変わっています。当サイトのマスタールール2環境では、当時の回答に基づき発動できない扱いを採用します。\n[[/補足]]",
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
        "managementId": "R-G9B1N003",
        "question": "このカードの効果を発動した後、効果処理時に手札から特殊召喚できるモンスターがなくなっていた場合、どうなりますか？",
        "answer": "相手に手札を確認させます。モンスターは特殊召喚されませんが、このカードは守備表示になります。",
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
        "managementId": "R-G9B1N004",
        "question": "このカードの効果処理時に、このカードが破壊されてフィールドを離れていた場合、手札からモンスターを特殊召喚できますか？",
        "answer": "はい、特殊召喚できます。発動した効果は、このカードがフィールドを離れても通常どおり解決します。",
        "environments": [
          "1209",
          "1402"
        ],
        "supportedEnvironments": [
          "1209",
          "1402"
        ]
      }
    ]
  },
  {
    "name": "コアキメイル・サンドマン",
    "reading": "コアキメイルサンドマン",
    "type": "monster",
    "cardClass": "effect",
    "monsterTags": [
      "効果モンスター"
    ],
    "race": "岩石族",
    "attribute": "地属性",
    "level": 4,
    "attack": 1900,
    "defense": 1200,
    "environments": [
      "1103",
      "1209",
      "1402"
    ],
    "specialTags": [
      "【コアキメイル】"
    ],
    "image": "./koaki-meiru-sandman-1103.jpg",
    "damageStepGuide": true,
    "basicHeading": "基本情報",
    "overview": "■維持コスト\n▷自分のエンドフェイズに、手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の岩石族モンスター１体を相手に見せる。どちらも行わなかった場合、このカードは破壊される。これらはチェーンブロックを作らない。\n\n■罠カードの発動を無効にして破壊する効果\n▷相手が罠カードを発動した時に、このカード自身をリリースして発動できる誘発即時効果。罠カードの発動だけを無効にして、そのカードを破壊する。対象を取らず、ダメージステップ中でも発動できる。",
    "qa": [
      {
        "managementId": "R-K8S4M001",
        "question": "相手が表側表示の《王宮の弾圧》の効果を発動した場合や、墓地の《スキル・サクセサー》の効果を発動した場合、このカードの効果をチェーンして発動できますか？",
        "answer": "いいえ、発動できません。このカードは罠カードの発動を無効にする効果です。既に表側表示の罠カードの効果や、墓地で発動する罠カードの効果の発動を無効にすることはできません。(10/02/26)",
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
    ]
  }
];
  const records={
  "ゴブリンドバーグ": [
    {
      "name": "ゴブリンドバーグ",
      "en": "Goblindbergh",
      "cid": 9621,
      "passcode": "25259669",
      "stats": {
        "type": "monster",
        "kind": "効果",
        "historicalCategory": "効果",
        "attribute": "地属性",
        "race": "戦士族",
        "level": 4,
        "atk": 1400,
        "defense": 0
      },
      "limits": [
        "未登場",
        "無制限",
        "無制限"
      ],
      "texts": {
        "v1": "このカードが召喚に成功した時、手札からレベル４以下のモンスター１体を特殊召喚する事ができる。この効果を使用した場合、このカードは守備表示になる。"
      },
      "selected": 0,
      "sets": [
        [
          "2011-10-15",
          "DP12-JP006",
          "デュエリストパック － 遊馬編 －",
          "日本語版OCG",
          "v1",
          "dp12",
          []
        ]
      ],
      "image": -1
    }
  ],
  "コアキメイル・サンドマン": [
    {
      "name": "コアキメイル・サンドマン",
      "en": "Koa'ki Meiru Sandman",
      "cid": 8804,
      "passcode": "49680980",
      "stats": {
        "type": "monster",
        "kind": "効果",
        "historicalCategory": "効果",
        "attribute": "地属性",
        "race": "岩石族",
        "level": 4,
        "atk": 1900,
        "defense": 1200
      },
      "limits": [
        "無制限",
        "無制限",
        "無制限"
      ],
      "texts": {
        "v1": "このカードのコントローラーは自分のエンドフェイズ毎に、手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の岩石族モンスター１体を相手に見せる。または、どちらも行わずにこのカードを破壊する。\n相手の罠カードが発動した時、このカードをリリースして発動できる。その発動を無効にし破壊する。"
      },
      "selected": 0,
      "sets": [
        [
          "2010-02-20",
          "TSHD-JP028",
          "ザ・シャイニング・ダークネス [ THE SHINING DARKNESS ]",
          "日本語版OCG",
          "v1",
          "tshd",
          []
        ]
      ],
      "image": -1
    }
  ]
};
  const effects={
  "9621:v1": [
    778167364,
    380624732,
    [
      [
        "誘発効果（任意）",
        [
          0,
          1,
          2
        ],
        {
          "location": "フィールド",
          "chain": true,
          "targets": false,
          "damageStep": false,
          "timing": "時の任意"
        }
      ]
    ]
  ],
  "8804:v1": [
    2440691654,
    1012195438,
    [
      [
        "維持コスト",
        [
          0,
          1
        ],
        {
          "chain": false,
          "cost": "手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の岩石族モンスター１体を相手に見せる"
        }
      ],
      [
        "誘発即時効果",
        [
          2,
          3
        ],
        {
          "location": "フィールド",
          "chain": true,
          "targets": false,
          "damageStep": true,
          "cost": "このカードをリリースして",
          "timing": "時の任意"
        }
      ]
    ]
  ]
};
  for (const card of cards) {
    if (w.RULINGS.some(x=>x.name===card.name)) throw new Error("Duplicate card: "+card.name);
    const record=records[card.name][0], key=record.cid+":"+record.sets[record.selected][4];
    if (w.GBCardRecords[card.name] || w.GBEffectRows[key]) throw new Error("Duplicate card record: "+card.name);
    w.GBCardRecords[card.name]=records[card.name]; w.GBEffectRows[key]=effects[key];
    w.CARD_READINGS ||= {}; w.CARD_READINGS[card.name]=card.reading;
    w.RULINGS.push(card);
  }
})();
