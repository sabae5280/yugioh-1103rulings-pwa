// デス・ラクーダ（TP03-JP004）。カード一覧を生成する前に読み込む。
(() => {
  "use strict";
  const card = {
    "name": "デス・ラクーダ",
    "reading": "デス・ラクーダ",
    "type": "monster",
    "cardClass": "effect",
    "monsterTags": [
      "効果モンスター"
    ],
    "race": "アンデット族",
    "attribute": "地属性",
    "level": 3,
    "attack": 500,
    "defense": 600,
    "environments": [
      "1103",
      "1209",
      "1402"
    ],
    "specialTags": [],
    "image": "./des-lacooda-tp03-jp004.jpg",
    "damageStepGuide": false,
    "basicHeading": "基本情報",
    "overview": "■自身を裏側守備表示にする効果\n▷モンスターゾーンで発動する起動効果。対象を取らない。\n▷１ターンに１度、自分メインフェイズに発動できる。\n▷効果処理時に、このカードを裏側守備表示にする。\n\n■反転召喚に成功した時にカードを１枚ドローする効果\n▷モンスターゾーンで発動する誘発効果。対象を取らない。\n▷このカードが反転召喚に成功した時に必ず発動する。\n▷効果処理時に、自分はデッキからカードを１枚ドローする。",
    "qa": [],
    "hideEmptyQa": true
  };
  const record = {
    "name": "デス・ラクーダ",
    "en": "Des Lacooda",
    "cid": 5427,
    "passcode": "02326738",
    "stats": {
      "type": "monster",
      "kind": "効果",
      "historicalCategory": "効果",
      "attribute": "地属性",
      "race": "アンデット族",
      "level": 3,
      "atk": 500,
      "defense": 600
    },
    "limits": [
      "無制限",
      "無制限",
      "無制限"
    ],
    "texts": {
      "v1": "このカードは１ターンに１度だけ裏側守備表示にする事ができる。\nこのカードが反転召喚に成功した時、デッキからカードを１枚引く。",
      "v2": "このカードは１ターンに１度だけ裏側守備表示にする事ができる。\nこのカードが反転召喚に成功した時、自分のデッキからカードを１枚ドローする。"
    },
    "selected": 1,
    "sets": [
      [
        "2002-03-21",
        "PH-30",
        "Pharaonic Guardian － 王家の守護者 －",
        "通常パック",
        "v1",
        "ph",
        [
          "N"
        ]
      ],
      [
        "2007-10-01",
        "TP03-JP004",
        "トーナメントパック2007 Vol.3",
        "大会・配布・プロモ",
        "v2",
        "tp03",
        [
          "N"
        ]
      ],
      [
        "2008-06-21",
        "SD15-JP005",
        "ストラクチャーデッキ － アンデットワールド －",
        "構築済みデッキ",
        "v2",
        "sd15",
        [
          "N"
        ]
      ]
    ],
    "image": 1
  };
  const { name } = card;
  if (window.RULINGS.some(item => item.name === name) || window.GBCardRecords[name]) {
    throw new Error("Duplicate card: " + name);
  }
  window.GBCardRecords[name] = [record];
  window.CARD_READINGS[name] = card.reading;
  window.CARD_TITLE_READINGS[name] = card.reading;
  window.CARD_TITLE_RUBY[name] = [[name]];
  window.RULINGS.push(card);
})();
