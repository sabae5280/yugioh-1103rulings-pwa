// 2026-10-07 追加指示：昇霊術師 ジョウゲン
(function () {
  const source = {
    name: "昇霊術師 ジョウゲン",
    reading: "しょうれいじゅつし ジョウゲン",
    type: "monster",
    environments: ["1103"],
    image: "./images/additional-20261007-05/01.png",
    cardClass: "effect",
    monsterTags: ["効果モンスター"],
    race: "魔法使い族",
    attribute: "光属性",
    overview: "■特殊召喚されたモンスターを破壊する効果\n▷自分のメインフェイズにモンスターゾーンで発動できる起動効果。発動時にコストとして自分の手札をランダムに1枚墓地へ捨てる。《マクロコスモス》の適用中は、このコストを払えないため発動できない。\n▷対象を取らず、お互いのフィールドの特殊召喚されたモンスターを全て破壊する。このカード自身が特殊召喚されている場合は、このカードも破壊する。\n\n■お互いの特殊召喚を封じる効果\n▷このカードがモンスターゾーンに表側表示で存在する間、お互いにモンスターを特殊召喚できない永続効果。このカードをリリースしたり素材にしたりして特殊召喚を行うこともできない。\n▷特殊召喚を行う効果の発動にチェーンしてこのカードが特殊召喚された場合、その時点から永続効果を適用する。先に発動していた効果を処理する時も、このカードの永続効果が適用されていれば特殊召喚は行わない。",
    qa: [
      {
        question: "特殊召喚された後に《月の書》や《月読命》で裏側守備表示になったモンスターも、このカードの起動効果で破壊しますか？",
        answer: "はい。裏側守備表示になっても、特殊召喚されたモンスターとして扱います。《亜空間物質転送装置》で一時的に除外されて戻ったモンスターも破壊します。《フォッシル・ダイナ パキケファロ》のリバース効果でも同様です。",
        environments: ["1103"],
        managementId: "R-CO9SD"
      },
      {
        question: "このカードの永続効果が適用されている間、《名推理》や《モンスターゲート》を発動できますか？",
        answer: "いいえ。どちらもモンスターを特殊召喚する効果なので発動できません。《モンスターゲート》の発動コストとして、このカードをリリースすることもできません。",
        environments: ["1103"],
        managementId: "R-IPGPG"
      },
      {
        question: "このカードの永続効果が適用されている間、このカードを含むモンスターをリリースして《溶岩魔神ラヴァ・ゴーレム》や《Ｄ－ＨＥＲＯ Ｂｌｏｏ－Ｄ》を特殊召喚できますか？",
        answer: "いいえ。お互いに特殊召喚の手順を開始できないため、その手順でこのカードをリリースすることもできません。",
        environments: ["1103"],
        managementId: "R-SP2EF"
      },
      {
        question: "このカードの永続効果が適用されている間、このカードを融合・シンクロ・エクシーズ召喚の素材にできますか？",
        answer: "いいえ。いずれも特殊召喚のため行えません。このカード自身を素材にする場合も同じです。",
        environments: ["1103"],
        managementId: "R-2OO3E"
      },
      {
        question: "モンスターを特殊召喚する効果にチェーンして《リビングデッドの呼び声》を発動し、このカードを特殊召喚した場合、先に発動した効果はどう処理しますか？",
        answer: "《リビングデッドの呼び声》でこのカードが特殊召喚された時点で、お互いに特殊召喚できなくなります。先に発動した効果を処理する時には、その効果による特殊召喚は行いません。",
        environments: ["1103"],
        managementId: "R-OQNMJ"
      },
      {
        question: "自分が墓地の《BF－精鋭のゼピュロス》の効果を発動し、相手がチェーンした《リビングデッドの呼び声》でこのカードを特殊召喚しました。《BF－精鋭のゼピュロス》はどうなりますか？",
        answer: "《BF－精鋭のゼピュロス》は特殊召喚されず、墓地に残ります。自分は400ダメージを受けません。発動コストとして手札に戻したカードは手札に残り、デュエル中に1度の効果は使用した扱いになります。",
        environments: ["1103"],
        managementId: "R-YQ9BI"
      },
      {
        question: "《水精鱗－メガロアビス》や《魔導法士 ジュノン》が手札で自身を特殊召喚する効果を発動し、それにチェーンした《リビングデッドの呼び声》でこのカードが特殊召喚された場合、効果を発動したモンスターはどうなりますか？",
        answer: "特殊召喚できないため、効果を発動した《水精鱗－メガロアビス》や《魔導法士 ジュノン》は手札に残ります。",
        environments: ["1103"],
        managementId: "R-8PV0H"
      },
      {
        question: "このカードの永続効果が適用されている間に《カオスポッド》がリバースした場合、モンスターは特殊召喚されますか？",
        answer: "はい。《カオスポッド》は、先にフィールドのモンスターを持ち主のデッキに戻します。この処理で《昇霊術師 ジョウゲン》がフィールドを離れるため、その後の特殊召喚は通常通り行います。",
        environments: ["1103"],
        managementId: "R-6U8DS"
      }
    ]
  };

  const normalize = (value) => String(value || "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s・･－―—–ー_＿《》「」『』【】]/g, "");
  const rulings = window.RULINGS || (window.RULINGS = []);
  const item = rulings.find((candidate) => normalize(candidate.name) === normalize(source.name));

  if (!item) {
    rulings.push(source);
    return;
  }

  for (const key of ["reading", "type", "environments", "image", "cardClass", "monsterTags", "race", "attribute", "overview"]) {
    item[key] = source[key];
  }
  item.qa ||= [];
  for (const qa of source.qa) {
    const prior = item.qa.find((entry) => normalize(entry.question) === normalize(qa.question));
    if (prior) Object.assign(prior, qa);
    else item.qa.push(qa);
  }
})();
