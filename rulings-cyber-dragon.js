// 添付画像とカードテキストは初出の CRV-JP015。
(() => {
  "use strict";
  const card = {
    "name": "サイバー・ドラゴン",
    "reading": "サイバー・ドラゴン",
    "type": "monster",
    "cardClass": "effect",
    "monsterTags": [
      "効果モンスター"
    ],
    "race": "機械族",
    "attribute": "光属性",
    "level": 5,
    "attack": 2100,
    "defense": 1600,
    "environments": [
      "1103",
      "1209",
      "1402"
    ],
    "specialTags": [
      "【サイバー・ドラゴン】"
    ],
    "image": "./cyber-dragon-crv-jp015.jpg",
    "damageStepGuide": false,
    "basicHeading": "基本情報",
    "overview": "■手札から自身を特殊召喚する効果\n▷起動効果・誘発効果・誘発即時効果・永続効果のいずれにも分類されない効果。\n▷相手フィールドにモンスターが存在し、自分フィールドにモンスターが存在しない場合、このカードを手札から特殊召喚できる。\n▷この効果によって特殊召喚を行う際に、チェーンブロックは作らない。",
    "qa": [],
    "overviewManagementId": "81669"
  };
  const record = {
    "name": "サイバー・ドラゴン",
    "en": "Cyber Dragon",
    "cid": 6390,
    "passcode": "70095154",
    "stats": {
      "type": "monster",
      "kind": "効果",
      "historicalCategory": "効果",
      "attribute": "光属性",
      "race": "機械族",
      "level": 5,
      "atk": 2100,
      "defense": 1600
    },
    "limits": [
      "無制限",
      "無制限",
      "無制限"
    ],
    "texts": {
      "v1": "相手フィールド上にモンスターが存在し、自分フィールド上にモンスターが存在しない場合、このカードは手札から特殊召喚する事ができる。"
    },
    "selected": 0,
    "sets": [
      [
        "2005-05-26",
        "CRV-JP015",
        "サイバネティック・レボリューション [ CYBERNETIC REVOLUTION ]",
        "通常パック",
        "v1",
        "crv",
        [
          "SR",
          "UL"
        ]
      ]
    ],
    "image": 0
  };
  const { name, reading } = card;
  if (window.RULINGS.some(item => item.name === name) || window.GBCardRecords[name]) {
    throw new Error("Duplicate card: " + name);
  }
  window.GBCardRecords[name] = [record];
  window.CARD_READINGS[name] = reading;
  window.CARD_TITLE_READINGS[name] = reading;
  window.CARD_TITLE_RUBY[name] = [[name]];
  window.RULINGS.push(card);
})();
