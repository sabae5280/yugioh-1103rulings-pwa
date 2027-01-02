// 同じカードでも、③－ⅰでの発動と後の数値への適用とを区別する。
(() => {
  'use strict';
  const from = (group, id) => groups[group][4].find(item => item[0] === id);
  function lead(group, ids) {
    const items = groups[group][4];
    groups[group][4] = [...ids.map(id => from(group, id)), ...items.filter(([id]) => !ids.includes(id))];
  }

  const kuriboh = '相手モンスターの攻撃で戦闘ダメージを受けるダメージ計算時、手札から捨てて発動します。《ガード・ヘッジ》等と併用する場合は同じチェーンに組みます。';
  groups[31][3] = '《クリボー》は自分への戦闘ダメージを０にし、《ガード・ヘッジ》は自分のモンスターの攻撃力を半分にして戦闘破壊を防ぎます。両方使う場合は同じチェーンに組みます。《武神器－ハバキリ》は攻撃力を変え、《紫炎の寄子》は戦闘破壊を防ぎます。';
  groups[31][4].push([173, kuriboh]);
  occurrenceInfo[31][173] = ['J','手札',''];
  lead(31, [173,145,141]);

  groups[93] = [groups[30][0], '攻撃力の変動', '最終発動機会',
    '通称「オネスト・カルートタイミング」。このタイミングで発動する効果は１つのチェーンに組みます。《お注射天使リリー》も《オネスト》も優先度３です。リリー側のTPが一度見送っても、相手が《オネスト》を発動すれば、それにチェーンしてリリーの効果を発動できます。双方が続けて見送った後や、効果処理を終えた後には発動できません。',
    [139,140,135].map(id => from(81, id)), '③－ⅰ'];
  occurrenceInfo[93] = Object.fromEntries(groups[93][4].map(([id]) => [id, occurrenceInfo[81][id]]));

  groups[78][3] = '戦闘を行った「剣闘獣」の交代効果は、バトルフェイズ終了時に１体ずつ発動します。まずターンプレイヤーに優先権があり、発動を見送ると相手に優先権が移ります。複数の交代効果を同じチェーンには組みません。個々の発動に対しては、条件を満たすカードをチェーンできます。';
  window.damageGroupCases[78] = [
    ['例　双方の「剣闘獣」が戦闘後も残った場合', '自分の《剣闘獣ラクエル》が守備表示の《剣闘獣ホプロムス》を攻撃し、どちらも場に残りました。自分が先にラクエルの交代効果を発動した場合、相手がホプロムスの交代効果を発動できるのは、そのチェーンの処理後です。'],
    ['交代で《剣闘獣ムルミロ》を特殊召喚すると？', 'ムルミロの誘発効果を新たなチェーンで先に処理します。ここでホプロムスを破壊すると、既に場を離れたホプロムスは交代効果を発動できません。', 9209]
  ];

  lead(33, [147,150,148]);
  groups[33][3] = '《摩天楼 －スカイスクレイパー－》は、攻撃する「Ｅ・ＨＥＲＯ」の攻撃力が攻撃対象より低い場合に１０００アップします。《ニトロ・ウォリアー》は自分が魔法カードを発動したターンに、１度だけ攻撃時に１０００アップします。装備中の《メタル化・魔法反射装甲》は攻撃対象の攻撃力の半分を加えます。《ヴァンパイア帝国》は双方のアンデット族の攻撃力を５００アップします。';

  lead(36, [162,163,159]);
  // ⓪－ⅰの直接攻撃の掲載例を共有し、条件に使う《海》自体は除く。
  for (const [id, note] of groups[88][4]) {
    if (catalog[id].name === '海' || from(38, id)) continue;
    groups[38][4].push([id, note]);
    occurrenceInfo[38][id] = occurrenceInfo[88][id];
  }

  const special = '《死霊騎士デスカリバー・ナイト》自身の攻撃に対し、相手が③－ⅰで《クリボー》を発動。デスカリが自身をリリースしてその発動を無効にしても、ダメージ計算を行い、相手は戦闘ダメージを受けます。';
  const analogous = '《スターダスト・ドラゴン／バスター》自身の攻撃時に、自身をリリースして《クリボー》の発動を無効にした場合も、当サイトではデスカリの裁定に準じてダメージ計算を行います。この組み合わせの個別回答は未確認です。';
  groups[92] = [groups[36][0], '特殊裁定', 'クリボーの無効', special, [
    [173, kuriboh + special], [396, special + '《オネスト》《サイコ・コマンダー》《ガード・ヘッジ》の発動を無効にした場合は、ダメージ計算を行いません。'], [405, analogous]
  ], '③－ⅲ'];
  occurrenceInfo[92] = {173:['O','',''],396:['O','','12'],405:['O','','23']};
  from(39,173)[1] = '③－ⅰで発動した効果により、自分が受ける戦闘ダメージが０になります。③－ⅳから新たに発動することはできません。';
  occurrenceInfo[39][173] = ['D','',''];

  // 詳細はカテゴリを開いたときに表示。印刷する表には結論を残す。
  window.showDamageException = container => {
    const table = document.createElement('table');
    table.className = 'damageException';
    table.createCaption().textContent = 'デスカリ自身が戦闘中にリリースされた場合';
    const head = table.createTHead().insertRow();
    for (const label of ['発動を無効にしたカード','ダメージ計算','回答日']) {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = label;
      head.append(th);
    }
    const body = table.createTBody();
    for (const [id, result, date] of [[173,'○ 行う','2012/06/22'], [139,'× 行わない','2012/06/22'],[136,'× 行わない','2012/03/08'],[145,'× 行わない','2012/08/23']]) {
      const row = body.insertRow();
      const link = document.createElement('button');
      link.type = 'button';
      link.textContent = catalog[id].name;
      const group = id === 136 ? 30 : id === 139 ? 93 : 31;
      link.onclick = () => openCard(group, from(group,id));
      row.insertCell().append(link);
      row.insertCell().textContent = result;
      row.insertCell().textContent = date;
    }
    const explanation = document.createElement('p');
    explanation.textContent = 'この違いの理由は当時の記録からは判別できません。';
    const other = document.createElement('p');
    other.textContent = '【類例】' + analogous;
    container.append(table,explanation,other);
    window.decorateDamageReferences?.(other);
  };
})();
