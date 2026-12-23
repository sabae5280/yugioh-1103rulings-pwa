// 《爆導索》は３環境ともエラッタ前の初版を表示する。ネタQ&Aは humor-qa.js で管理。
(() => {
  const name = "爆導索";
  const reading = "ばくどうさく";
  if (window.RULINGS.some(card => card.name === name) || window.GBCardRecords[name]) {
    throw new Error("Duplicate card: " + name);
  }
  const environments = ["1103", "1209", "1402"];
  const overview = [
    "■このカードと同じ縦列のカードを全て破壊する効果",
    "▷このカードをセットした縦列の他の３か所全てにカードが存在する場合に発動できる。",
    "▷ダメージステップには発動できない。",
    "▷対象を取らない。",
    "▷発動した《爆導索》自身はこの効果では破壊されない。",
    "▷効果処理時にその縦列に空きができていても、同じ縦列に残っている他のカードを全て破壊する。"
  ].join("\n");
  const errataNotice = {
    text: "このカードには、裁定・効果処理に影響するテキストの変更（エラッタ）があります。使用する環境に対応したテキストを確認してください。",
    detail: "1103・1209・1402環境では、いずれもエラッタ前のテキストを使用します。《爆導索》をセットした縦列で、自分・相手のモンスターゾーンと魔法＆罠ゾーンの計４か所全てにカードがあるかを確認します。"
  };
  const qa = [
    {
      managementId: "R-BF691001",
      question: "《爆導索》の効果処理時に、同じ縦列の他の３枚のうち１枚が既に破壊されていた場合、残りのカードは破壊されますか？",
      answer: "はい。《爆導索》自身を除く、残りの２枚を破壊します。"
    },
    {
      managementId: "R-BF691002",
      question: "デュエルフィールドを使わずにデュエルを行い、カードを置いた位置について相手と認識が食い違った場合、どうすればいいですか？",
      answer: "デュエルフィールドを使わない場合でも、カードを置く位置は常に明確にしておきます。公式大会で相手と意見が食い違った場合は、ジャッジに相談してください。"
    },
    {
      managementId: "R-BF691003",
      question: "装備魔法を装備モンスターに重ねて置いた場合、その装備魔法は装備モンスターの真後ろにあるものとして扱いますか？",
      answer: "いいえ、装備魔法は発動時に置いた魔法＆罠ゾーンに存在するものとして扱います。"
    }
  ].map(entry => ({...entry, environments: [...environments], supportedEnvironments: [...environments]}));

  window.GBCardRecords[name] = [{
    name, en: "Blasting Fuse", cid: 6910, passcode: "99788587",
    stats: {type: "trap", kind: "通常罠", historicalCategory: "通常罠"},
    limits: ["無制限", "無制限", "無制限"],
    texts: {
      v1: "このカードがセットされた自分・相手フィールド上の縦列全てにカードが存在する場合に発動する事ができる。この縦列のカードを全て破壊する。",
      v2: "このカードがセットされた自分・相手フィールド上の縦列全てにカードが存在する場合に発動できる。その縦列に存在するカードを全て破壊する。"
    },
    selected: 0, image: 0,
    sets: [
      ["2006-08-10","CDIP-JP049","サイバーダーク・インパクト [ CYBERDARK IMPACT ]","通常パック","v1","cdip",["R"]],
      ["2012-05-12","DE01-JP067","DUELIST EDITION Volume 1","再録・特別パック","v2","de01",["N"]]
    ]
  }];
  window.CARD_READINGS[name] = reading;
  window.CARD_TITLE_READINGS[name] = reading;
  window.CARD_TITLE_RUBY[name] = [["爆","ばく"],["導","どう"],["索","さく"]];
  window.RULINGS.push({
    name, reading, type: "trap", trapType: "通常罠", environments,
    basicHeading: "基本情報", image: "./card-cdip-jp049.webp",
    damageStepGuide: false, errataNotice, overview, qa
  });
})();
