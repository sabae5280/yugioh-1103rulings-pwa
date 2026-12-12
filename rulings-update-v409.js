// v409: ブルーセイリオス、トーラの魔導書、トリック・デーモン、No.7/8/18/33の裁定更新
(function () {
  const rulings = window.RULINGS || [];
  const normalize = value => String(value || "").normalize("NFKC").replace(/[\s　]/g, "");
  const card = name => rulings.find(item => item.name === name);
  const addQa = (cardName, qa) => {
    const target = card(cardName);
    if (!target) return;
    target.qa ||= [];
    const key = normalize(qa.question);
    const env = qa.environments || [];
    if (target.qa.some(item => normalize(item.question) === key && env.every(value => (item.environments || []).includes(value))) return;
    target.qa.push(qa);
  };

  addQa("天狼王ブルーセイリオス", {
    question: "このカードの効果を受けたモンスターに《収縮》を発動した場合、攻撃力はどうなりますか？",
    answer: "元々の攻撃力の半分になります。このカードによる2400の攻撃力ダウンは再計算しません。《収縮》の適用が終了しても、このカードの効果は消えたままです。他に攻撃力・守備力を変動させる効果を受けていなければ、元々の攻撃力に戻ります。",
    environments: ["1209"]
  });
  addQa("天狼王ブルーセイリオス", {
    question: "このカードの効果を受けたモンスターに《収縮》を発動した場合、攻撃力はどうなりますか？",
    answer: "元々の攻撃力の半分にした後、このカードによる2400の攻撃力ダウンを再計算します。《収縮》の適用が終了しても、2400の攻撃力ダウンは適用されたままです。",
    environments: ["1402"]
  });

  addQa("トーラの魔導書", {
    question: "このカードの効果で「罠カードの効果を受けない」を選択しました。そのターンのエンドフェイズに、この効果を受けた魔法使い族モンスターを《ヒーロー・ブラスト》で破壊できますか？",
    answer: "いいえ、できません。このカードの効果の適用範囲は「このターン」です。エンドフェイズ中の優先権確認や効果の発動タイミングを経て、次のターンに切り替わるまで、罠カードの効果を受けない状態が続きます。",
    environments: ["1209"]
  });

  addQa("トリック・デーモン", {
    question: "《ダーク・グレファー》の効果を発動し、コストとしてこのカードを手札から捨て、《ヘルウェイ・パトロール》を墓地へ送りました。その後、このカードの効果で《インフェルニティ・デーモン》を手札に加えられますか？",
    answer: "いいえ、できません。このカードの効果は場合の任意効果であり、タイミングを逃しません。しかし、この場合は《ダーク・グレファー》の効果発動コストとしてこのカードを捨てており、《ヘルウェイ・パトロール》を墓地へ送るのは《ダーク・グレファー》の効果処理です。このカードは効果によって墓地へ送られたのではないため、発動条件を満たしません。\n\n一方、《ダーク・グレファー》の効果処理でこのカードをデッキから墓地へ送った場合は、《インフェルニティ・デーモン》を手札に加える効果を発動できます。",
    environments: ["1402"]
  });

  const lucky = card("No.7 ラッキー・ストライプ");
  if (lucky) {
    const item = (lucky.qa || []).find(qa => qa.managementId === "R-UPFJCVIY");
    if (item) item.answer = "英語版のテキストでは、攻撃力を元に戻す処理がなく、出た目の合計が７だった場合に適用する効果も任意です。ただし、英語表記のこのカードを使用する場合も日本語表記のテキストに従います。また、日本語表記のテキストが存在する英語表記のこのカードは、公認大会等でも使用できます。(13/01/31)";
  }

  addQa("No.8 紋章王ゲノム・ヘリター", {
    question: "効果をコピーした後、このカードの効果が無効になった場合、コピーした効果はどうなりますか？",
    answer: "既にコピーした効果は打ち消されません。",
    environments: ["1209"]
  });

  const plain = card("No.18 紋章祖プレイン・コート");
  if (plain) {
    plain.overview = String(plain.overview || "").replace(
      "（[DS表④ダメージ計算後]または[DS表⑥ダメージステップ終了時]など、墓地へ送られたタイミングに応じて発動）",
      "（戦闘破壊されて墓地へ送られた場合は[DS表⑥ダメージステップ終了時]、効果で破壊されて墓地へ送られた場合は[DS表④ダメージ計算後]など、破壊されたタイミングで発動）"
    );
    const stardust = (plain.qa || []).find(qa =>
      qa.managementId === "R-6EYT077L" || qa.managementId === "R-XKIE3OW5" ||
      (String(qa.question || "").includes("《閃珖竜 スターダスト》が２体") && String(qa.question || "").includes("効果解決後"))
    );
    if (stardust && !String(stardust.answer || "").includes("新たに《閃珖竜 スターダスト》を特殊召喚")) {
      const note = "なお、このカードの永続効果が適用されているため、相手は新たに《閃珖竜 スターダスト》を特殊召喚できません。";
      const date = String(stardust.answer || "").match(/\(\d{2}\/\d{2}\/\d{2}\)$/);
      stardust.answer = date ? String(stardust.answer).replace(date[0], "\n" + note + date[0]) : String(stardust.answer || "").trimEnd() + "\n" + note;
    }
  }

  const mash = card("No.33 先史遺産－超兵器マシュ＝マック");
  if (mash) {
    const qa = (mash.qa || []).find(item => item.managementId === "R-AV4V6YQL");
    if (qa) qa.answer = "はい、発動できます。相手に1500のダメージを与え、このカードの攻撃力も1500アップします。(12/04/23)";
  }
})();
