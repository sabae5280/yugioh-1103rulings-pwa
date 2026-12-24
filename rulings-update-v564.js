(() => {
  "use strict";
  const card = name => window.RULINGS.find(item => item.name === name);
  for (const name of ["終焉のカウントダウン", "封印されしエクゾディア"]) {
    const item = card(name);
    item.specialTags = [...new Set([...(item.specialTags || []), "【特殊勝利】"])];
  }

  function insertAfter(name, precedingId, managementId, question, answer) {
    const { qa } = card(name);
    const index = qa.findIndex(entry => entry.managementId === precedingId);
    if (index < 0) throw new Error(name + " の挿入先が見つかりません " + precedingId);
    const environments = ["1103", "1209", "1402"];
    qa.splice(index + 1, 0, { managementId, question, answer, environments, supportedEnvironments: [...environments] });
  }

  // 既存のQ&Aは管理IDの変換前なので、挿入位置には元のIDを使う。
  insertAfter("ジェルエンデュオ", "R-PIYQ8", "R-JE564001",
    "このカードが《ＢＦ－蒼炎のシュラ》や《ジュラック・グアイバ》に攻撃され、自分が戦闘ダメージを受けてこのカードが破壊されました。これらのモンスターのリクルート効果は発動できますか？",
    "いいえ、発動できません。このカードは自身の効果によって破壊されるため、戦闘で破壊された扱いにはなりません。"
  );
  insertAfter("ヘルウェイ・パトロール", "R-F8630123", "R-HP564001",
    "このカードが相手フィールドの最後のモンスターを戦闘で破壊し墓地へ送りました。相手フィールドに他のカードが存在せず、このカードの効果がチェーン1で発動しました。破壊したモンスターの元々のレベル×100のダメージを受けた相手は、《冥府の使者ゴーズ》の効果を発動できますか？",
    "はい、発動できます。戦闘ダメージを受ける時点では、戦闘で破壊されるモンスターがまだ相手フィールドに存在します。その後、[DS表⑥ダメージステップ終了時]にそのモンスターが墓地へ送られ、このカードの効果でダメージを受ける時点では、相手フィールドにカードが存在しません。そのため、この効果ダメージをきっかけに発動できます。"
  );
})();
