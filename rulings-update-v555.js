// 《ジャンク・ガードナー》の収録情報と裁定。テーマタグはカード名から付与する。
(() => {
  const name = "ジャンク・ガードナー";
  if (window.RULINGS.some(card => card.name === name) || window.GBCardRecords[name]) {
    throw new Error("Duplicate card: " + name);
  }
  const environments = ["1103", "1209", "1402"];
  // 旧IDの自動採番が《侵略の侵喰崩壊》の公開ID 94197 と重なるため、初めから公開IDを使う。
  const overviewManagementId = "72468";
  window.STANDARD_MANAGEMENT_IDS.cards[name] = overviewManagementId;
  const stats = {
    type: "monster", kind: "シンクロ／効果", historicalCategory: "シンクロ／効果",
    attribute: "地属性", race: "戦士族", level: 6, atk: 1400, defense: 2600
  };
  const text = [
    "「ジャンク・シンクロン」＋チューナー以外のモンスター１体以上",
    "１ターンに１度、相手フィールド上に存在するモンスター１体を選択し、表示形式を変更する事ができる。この効果は相手ターンでも発動する事ができる。",
    "また、このカードがフィールド上から墓地へ送られた場合、フィールド上に存在するモンスター１体を選択し、表示形式を変更する事ができる。"
  ].join("\n");
  const resolution = "▷効果処理時に対象のモンスターが攻撃表示なら表側守備表示に、表側・裏側いずれかの守備表示なら表側攻撃表示にする。";
  const overview = [
    "■相手モンスター１体の表示形式を変更する効果",
    "▷１ターンに１度、モンスターゾーンで発動できる誘発即時効果。相手ターンでも発動できる。",
    "▷ダメージステップには発動できない。",
    "▷相手フィールドのモンスター１体を対象に取る。",
    resolution,
    "",
    "■フィールドから墓地へ送られた場合にモンスター１体の表示形式を変更する効果",
    "▷このカードがフィールドから墓地へ送られた場合に、墓地で発動できる誘発効果。",
    "▷ダメージステップでも発動できる。戦闘で破壊され墓地へ送られた場合は、[DS表⑥ダメージステップ終了時]に発動できる。",
    "▷自分・相手フィールドのモンスター１体を対象に取る。",
    resolution
  ].join("\n");
  const qa = [
    {
      managementId: "R-JG904501",
      question: "お互いのターンに１度、相手モンスターの表示形式を変更できる効果をダメージステップに発動できますか？",
      answer: "いいえ、ダメージステップには発動できません。"
    },
    {
      managementId: "R-JG904502",
      question: "このカードが裏側表示のままフィールドから墓地へ送られた場合でも、表示形式を変更する効果を発動できますか？",
      answer: "はい、発動できます。"
    },
    {
      managementId: "R-JG904503",
      question: "チェーン２以降の効果処理でこのカードがフィールドから墓地へ送られた場合や、墓地へ送られた後に別の処理が続いた場合でも、表示形式を変更する効果を発動できますか？",
      answer: "はい、いずれの場合も一連のチェーン処理が終了した後に発動できます。"
    }
  ].map(entry => ({...entry, environments: [...environments], supportedEnvironments: [...environments]}));

  window.GBCardRecords[name] = [{
    name, en: "Junk Gardna", cid: 9045, passcode: "37993923", stats,
    limits: ["無制限", "無制限", "無制限"], texts: {v1: text}, selected: 0, image: 0,
    sets: [["2011-02-26", "YMP1-JP006", "遊戯王 ～超融合！時空を越えた絆～ MOVIE PACK", "再録・特別パック", "v1", "ymp1", ["SE"]]]
  }];
  window.CARD_READINGS[name] = name;
  window.CARD_TITLE_READINGS[name] = name;
  window.CARD_TITLE_RUBY[name] = [[name]];
  window.RULINGS.push({
    name, reading: name, overviewManagementId, type: "monster", cardClass: "synchro",
    monsterTags: ["効果モンスター", "シンクロ"],
    attribute: stats.attribute, race: stats.race, level: stats.level, environments,
    basicHeading: "基本情報", image: "./card-ymp1-jp006.webp",
    damageStepGuide: true, overview, qa
  });
})();
