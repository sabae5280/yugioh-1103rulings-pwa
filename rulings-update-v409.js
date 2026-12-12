// v409の7枚。環境判定・管理ID変換・検索用データの作成前に適用する。
(() => {
  "use strict";
  const cards = new Map(window.RULINGS.map(item => [item.name, item]));
  function add(cardName, entry, afterId) {
    const card = cards.get(cardName);
    if (!card) return;
    const rows = card.qa ||= [];
    if (rows.some(row => row.managementId === entry.managementId)) return;
    const at = afterId ? rows.findIndex(row => row.managementId === afterId) : -1;
    rows.splice(at < 0 ? rows.length : at + 1, 0, entry);
  }
  // 既存Q&Aは原稿のIDで参照。公開用IDへの変換はmanagement-ids.jsで行う。
  function existing(cardName, sourceId, publicId) {
    return cards.get(cardName)?.qa?.find(row => row.managementId === sourceId || row.managementId === publicId);
  }
  add("天狼王ブルーセイリオス", {
    managementId: "R-QNM8C5L2",
    question: "このカードの効果を受けたモンスターに《収縮》を発動した場合、攻撃力はどうなりますか？",
    environments: ["1209", "1402"],
    filterAnswersByEnvironment: true,
    answers: [
      {
        environments: ["1209"],
        answer: "元々の攻撃力の半分になります。このカードの効果による2400の攻撃力ダウンは再計算しません。\n《収縮》の効果が切れた後も、このカードの効果は消えたままです。他に攻撃力・守備力を変動させる効果を受けていなければ、元々の攻撃力に戻ります。"
      },
      {
        environments: ["1402"],
        answer: "元々の攻撃力を半分にした後、このカードの効果による2400の攻撃力ダウンを再計算します。\n《収縮》の効果が切れた後も、攻撃力は2400ダウンしたままです。"
      }
    ]
  });
  add("トーラの魔導書", {
    managementId: "R-T7F3BV8X",
    question: "このカードの効果で「罠カードの効果を受けない」を選択しました。そのターンのエンドフェイズに、この効果を受けた魔法使い族モンスターを《ヒーロー・ブラスト》で破壊できますか？",
    answer: "いいえ、できません。このカードの効果は「このターン」適用されます。エンドフェイズ中の優先権の確認や効果の発動タイミングを経て、次のターンに移るまで、罠カードの効果を受けない状態が続きます。",
    environments: ["1209"],
    supportedEnvironments: ["1209", "1402"]
  });
  add("トリック・デーモン", {
    managementId: "R-KH3W7JYA",
    question: "《ダーク・グレファー》の効果を発動し、コストとしてこのカードを手札から捨て、デッキから《ヘルウェイ・パトロール》を墓地へ送りました。その後、このカードの効果で《インフェルニティ・デーモン》を手札に加えられますか？",
    answer: "いいえ、できません。このカードの効果は「場合」の任意効果なのでタイミングを逃しませんが、今回は発動条件を満たしていません。このカードは《ダーク・グレファー》の効果を発動するためのコストで捨てられており、効果によって墓地へ送られたのは《ヘルウェイ・パトロール》です。\n\n一方、《ダーク・グレファー》の効果でこのカードをデッキから墓地へ送った場合は、このカードの効果を発動して《インフェルニティ・デーモン》を手札に加えることができます。",
    environments: ["1402"]
  });
  const lucky = existing("No.7 ラッキー・ストライプ", "R-UPFJCVIY", "R-LZE1PABZ");
  if (lucky) {
    lucky.answer = "はい。英語版を使用する場合も、日本語版のテキストに従います。このカードには日本語版があるため、英語版も公認大会等で使用できます。\n\n英語版のテキストには、攻撃力を元に戻す処理が記載されていません。また、英語版では、サイコロの出た目の合計が７だった場合に、効果を１つ選んで適用するかどうかは任意です。(13/01/31)";
  }
  add("No.8 紋章王ゲノム・ヘリター", {
    managementId: "R-J9VD6R3M",
    question: "相手モンスターの効果をコピーした後、このカードの効果が無効になった場合、既に適用されたコピーは打ち消されますか？",
    answer: "いいえ、既に適用されたコピー自体は打ち消されません。",
    environments: ["1209"],
    supportedEnvironments: ["1209", "1402"]
  }, "R-DAXQUWCD");
  const plainName = "No.18 紋章祖プレイン・コート";
  const plain = cards.get(plainName);
  if (plain) {
    plain.overview = plain.overview.replace(
      "（[DS表④ダメージ計算後]または[DS表⑥ダメージステップ終了時]など、墓地へ送られたタイミングに応じて発動）",
      "（戦闘で破壊されて墓地へ送られた場合は[DS表⑥ダメージステップ終了時]に発動できる。効果で破壊されて墓地へ送られた場合は、[DS表④ダメージ計算後]など、破壊されて墓地へ送られたタイミングで発動できる。）"
    );
  }
  const stardust = existing(plainName, "R-XKIE3OW5", "R-6EYT077L");
  if (stardust) {
    stardust.answer = "いいえ。効果解決時に破壊できなかった《閃珖竜 スターダスト》は、２体ともフィールドに残ります。\nただし、このカードの永続効果が適用されている間、相手は新たに《閃珖竜 スターダスト》を特殊召喚できません。(13/11/24)";
  }
  const machu = existing("No.33 先史遺産－超兵器マシュ＝マック", "R-AV4V6YQL", "R-A8ACN6F5");
  if (machu) {
    machu.answer = "はい、発動できます。相手に1500のダメージを与え、このカードの攻撃力も1500アップします。";
    machu.displayRulingDate = "12/04/23";
  }
})();
