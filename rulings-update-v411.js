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
    "overview": "■手札からモンスターを特殊召喚する効果\n▷モンスターゾーンで発動する誘発効果。\n▷このカードの召喚成功直後にのみ発動できる。チェーン２以降の効果で召喚された場合など、召喚後に別の処理が続いた場合は発動できない。\n▷効果処理時に、手札からレベル４以下のモンスター１体を特殊召喚する。特殊召喚に成功し、このカードが攻撃表示の場合、その後このカードを守備表示にする。\n▷特殊召喚する処理と、このカードを守備表示にする処理は同時に行わない。",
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
        "question": "このカードで《Ｅ・ＨＥＲＯ エアーマン》を特殊召喚する効果にチェーンして、相手がこのカードを対象に《強制脱出装置》を発動しました。この場合、《Ｅ・ＨＥＲＯ エアーマン》の効果は発動できますか？",
        "answer": "いいえ、発動できません。\n\n[[補足:裁定の経緯]]\n本来、効果解決時にこのカードがフィールド上に存在しない場合、守備表示にする処理を行わないため、特殊召喚したモンスターの「時」の任意効果はタイミングを逃さないのが正しい処理と考えられます。\n\nしかし、このカードの登場から2017年まで、公式の回答は一貫してタイミングを逃すというものでした。\n\nその後、2019年にタイミングを逃さないという裁定が出ていますが、本サイトでは当時の公式回答に則り、タイミングを逃す扱いとします。\n[[/補足]]",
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
    "overview": "■維持コストについて\n▷自分のエンドフェイズに、手札の《コアキメイルの鋼核》1枚を墓地へ送るか、手札の岩石族モンスター1体を相手に見せることで維持できる。\n▷維持コストに関する記述は効果外テキストであり、チェーンブロックを作らない。\n▷《スキルドレイン》《エフェクト・ヴェーラー》等で効果が無効になっていても、維持コストの扱いは変わらない。\n▷維持コストを支払わなかった場合、このカードは自壊する。この破壊はカードの効果による破壊として扱わず、「カードの効果を受けない」耐性では防げない。\n▷《コアキメイルの金剛核》等の破壊を防ぐ効果が適用されている場合は、維持コストを支払わなくても自壊を防ぐことができる。\n\n■罠カードの発動を無効にして破壊する効果\n▷相手が罠カードを発動した時に、このカード自身をリリースして発動できる誘発即時効果。罠カードの発動を無効にして、そのカードを破壊する。対象を取らず、ダメージステップ中でも発動できる。",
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
  for (const card of cards) {
    if (w.RULINGS.some(x => x.name === card.name) || w.GBCardRecords[card.name]) {
      throw new Error("Duplicate card: " + card.name);
    }
    w.GBCardRecords[card.name] = records[card.name];
    w.CARD_READINGS ||= {};
    w.CARD_READINGS[card.name] = card.reading;
    w.RULINGS.push(card);
  }
})();
