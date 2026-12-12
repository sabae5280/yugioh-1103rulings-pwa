// v407: ヴェルズ・コッペリアルQ&A追加、Ｍ.Ｘ－セイバー インヴォーカー概要整理
(function () {
  const rulings = window.RULINGS || [];
  const coppelial = rulings.find(card => card.name === "ヴェルズ・コッペリアル");
  if (coppelial) {
    const addedQa = [
      {
        managementId: "R-RSJHV252",
        question: "このカードが自分から相手の攻撃表示モンスターに攻撃して破壊された時、このカードの効果は発動できますか？",
        answer: "はい、その場合でも発動できます。",
        environments: ["1209"]
      },
      {
        managementId: "R-KRDWYZ9P",
        question: "このカードが相手のカードの効果によって手札に戻った場合、効果は発動しますか？",
        answer: "はい、発動します。",
        environments: ["1209"]
      },
      {
        managementId: "R-K73HPM5S",
        question: "このカードが相手のカードの効果によってデッキに戻った場合、効果は発動しますか？",
        answer: "いいえ、発動しません。",
        environments: ["1209"]
      },
      {
        managementId: "R-F7Q88TBX",
        question: "《溶岩魔神ラヴァ・ゴーレム》や《キメラテック・フォートレス・ドラゴン》の特殊召喚のために相手によってこのカードが墓地へ送られた場合、効果は発動しますか？",
        answer: "どちらの場合も発動します。",
        environments: ["1209"]
      },
      {
        managementId: "R-DUJW4SU6",
        question: "相手の《クロス・ソウル》の効果によりこのカードが相手によってリリースされた場合、効果は発動しますか？",
        answer: "はい、発動します。",
        environments: ["1209"]
      },
      {
        managementId: "R-APYHC6RG",
        question: "相手にコントロールが移っているこのカードが相手によってフィールドを離れた場合、効果は発動しますか？\n同じ条件で自分がフィールドから離した場合はどうなりますか？",
        answer: "どちらの場合も発動しません。",
        environments: ["1209"]
      },
      {
        managementId: "R-HHA79Q6W",
        question: "このカードの効果が自分のターン中に発動した場合、「次の自分のエンドフェイズ時まで」とはいつまででしょうか？",
        answer: "効果が発動したそのターンのエンドフェイズまでになります。また、自分のターンのエンドフェイズ時に発動した場合は、次の自分のターンのエンドフェイズ時までになります。",
        environments: ["1209"]
      }
    ];
    const normalize = value => String(value || "").normalize("NFKC").replace(/[\s　]/g, "");
    coppelial.qa ||= [];
    for (const qa of addedQa) {
      if (!coppelial.qa.some(item => normalize(item.question) === normalize(qa.question))) coppelial.qa.push(qa);
    }
  }

  const invoker = rulings.find(card => card.name === "Ｍ.Ｘ－セイバー インヴォーカー");
  if (invoker) {
    invoker.overview = "■デッキからモンスターを特殊召喚する効果\n▷起動効果。エクシーズ素材１つを取り除くのはコスト。対象を取らない。\n▷デッキから地属性・レベル４の戦士族または獣戦士族モンスター１体を表側守備表示で特殊召喚する。\n\n■特殊召喚したモンスターをエンドフェイズに破壊する処理\n▷チェーンブロックを作らず、対象を取らない。\n▷特殊召喚したモンスターが裏側表示になった場合や、一度フィールドを離れた場合は破壊されない。";
  }
})();
