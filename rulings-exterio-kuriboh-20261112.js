// ナチュル・エクストリオを追加し、クリボーと無効化するモンスターの戦闘ダメージQAを整理。
(function () {
  const exterio = {
  "name": "ナチュル・エクストリオ",
  "reading": "ナチュルエクストリオ",
  "type": "monster",
  "cardClass": "fusion",
  "monsterTags": [
    "融合",
    "効果モンスター"
  ],
  "race": "獣族",
  "attribute": "地属性",
  "level": 10,
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "image": "./naturia-exterio-1103.jpg",
  "overviewManagementId": "79058",
  "source": "ユーザー提供資料",
  "summonRule": true,
  "damageStepGuide": true,
  "overview": "■融合召喚について\n▷融合召喚する場合、《ナチュル・ビースト》と《ナチュル・パルキオン》を融合素材にする必要がある。この制限は効果として扱わない。\n▷融合素材代用モンスターは使用できない。《幻想召喚師》等によって、融合召喚以外の方法で特殊召喚することはできる。\n\n■魔法・罠カードの発動を無効にする効果\n▷モンスターゾーンで発動できる誘発即時効果。魔法・罠カードの発動に直接チェーンし、その発動を無効にして破壊する。\n▷既に表側表示の魔法・罠カードや、墓地の魔法・罠カードの「効果の発動」には発動できない。\n▷ダメージステップでも発動できる。同一チェーン上で複数回発動することもできる。\n▷処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、発動を無効にして破壊する処理は行わない。\n\n■発動コスト\n▷自分の墓地のカード1枚を除外し、その後、自分のデッキの一番上のカード1枚を墓地へ送る。\n▷先にデッキからカードを墓地へ送り、そのカードを除外して発動することはできない。",
  "qa": [
    {
      "question": "既に表側表示の永続魔法・永続罠や、墓地の魔法・罠カードが効果を発動した場合、このカードで無効にできますか？",
      "answer": "いいえ、できません。このカードは魔法・罠カードの「カードの発動」にのみ対応し、「効果の発動」には対応しません。",
      "environments": [
        "1103"
      ],
      "managementId": "R-YCI80Q3U"
    },
    {
      "question": "このカードの効果にチェーンして《月の書》や《強制脱出装置》が発動し、処理時にこのカードがモンスターゾーンに表側表示で存在しなくなった場合、魔法・罠カードの発動を無効にできますか？",
      "answer": "いいえ、発動を無効にする処理も、破壊する処理も行いません。",
      "environments": [
        "1103"
      ],
      "managementId": "R-DLU24GCB"
    },
    {
      "question": "自分の墓地にカードが存在しない場合、先にデッキの一番上のカードを墓地へ送り、そのカードを除外して効果を発動できますか？",
      "answer": "いいえ、発動できません。先に墓地のカードを除外し、その後にデッキの一番上のカードを墓地へ送る必要があります。",
      "environments": [
        "1103"
      ],
      "managementId": "R-1F1ZVIEF"
    }
  ]
};
  const kuriboh = window.RULINGS.find(card => card.name === "クリボー");
  const doom = window.RULINGS.find(card => card.name === "死霊騎士デスカリバー・ナイト");
  const assault = window.RULINGS.find(card => card.name === "スターダスト・ドラゴン／バスター");
  const kuribohQa = kuriboh?.qa.find(entry => entry.managementId === "R-HQ8J6AAE");
  const doomIndex = doom?.qa.findIndex(entry => entry.managementId === "R-LSSL4P12");
  if (!kuribohQa || !doom || !assault || doomIndex < 0 || window.RULINGS.some(card => card.name === exterio.name)) throw new Error("Unexpected card data");
  const assaultBasis = `
[[補足:裁定の根拠]]
▷2012年6月の《死霊騎士デスカリバー・ナイト》の裁定では、自身をリリースして《クリボー》の効果の発動を無効にした場合、チェーン処理後にダメージ計算を行います。
▷《スターダスト・ドラゴン／バスター》も、自身が戦闘を行うダメージ計算時に自身をリリースして効果を発動できます。ただし、《クリボー》との組み合わせについては、マスタールール2当時の個別回答を確認できていません。
[[/補足]]`;
  Object.assign(kuribohQa, {
  "question": "相手の《死霊騎士デスカリバー・ナイト》や《スターダスト・ドラゴン／バスター》の攻撃に対して、このカードの効果を発動しました。攻撃モンスターが自身をリリースしてその発動を無効にした場合、自分は戦闘ダメージを受けますか？",
  "answer": "はい、どちらの場合も受けます。《死霊騎士デスカリバー・ナイト》がフィールドを離れていても、チェーン処理後にダメージ計算を行います。\n\n《スターダスト・ドラゴン／バスター》については、当サイトでは《死霊騎士デスカリバー・ナイト》の裁定に準じて同じ処理を行います。" + assaultBasis,
  "difficult": true
});
  doom.qa.splice(doomIndex + 1, 0, {
  "question": "このカードの攻撃に対して相手が《クリボー》の効果を発動し、このカードが自身をリリースして、その発動を無効にしました。相手は戦闘ダメージを受けますか？",
  "answer": "はい、受けます。《クリボー》の効果の発動を無効にした場合は、このカードがフィールドを離れていても、チェーン処理後にダメージ計算を行います。これはマスタールール2での特殊裁定です。",
  "environments": [
    "1103"
  ],
  "managementId": "R-RC9SZMNE"
});
  assault.qa.splice(2, 0, {
  "question": "このカードの攻撃に対して相手が《クリボー》の効果を発動し、このカードが自身をリリースして、その発動を無効にしました。相手は戦闘ダメージを受けますか？",
  "answer": "はい、受けます。当サイトでは《死霊騎士デスカリバー・ナイト》の裁定に準じて、このカードがフィールドを離れていても、チェーン処理後にダメージ計算を行います。" + assaultBasis,
  "difficult": true,
  "environments": [
    "1103"
  ],
  "managementId": "R-X11X6C3U"
});
  window.RULINGS.push(exterio);
})();
