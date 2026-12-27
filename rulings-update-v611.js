// v611　ジェムナイト・プリズムオーラと墓地の誘発効果の参照案内
(() => {
  "use strict";
  function add(card, ruby, record) {
    const {name, reading} = card;
    if (window.RULINGS.some(item => item.name === name) || window.GBCardRecords[name]) throw new Error("Duplicate card: " + name);
    window.GBCardRecords[name] = [{name, reading, limits: ["無制限", "無制限", "無制限"], ...record}];
    window.CARD_READINGS[name] = reading;
    window.CARD_TITLE_READINGS[name] = ruby.map(([part, kana]) => kana || part).join("");
    window.CARD_TITLE_RUBY[name] = ruby;
    window.RULINGS.push(card);
  }

  add({
    name: "ジェムナイト・プリズムオーラ",
    reading: "ジェムナイトプリズムオーラ",
    image: "./card-dtc4-jp050.webp",
    basicHeading: "基本情報",
    damageStepGuide: false,
    environments: ["1103","1209","1402"],
    overview: `■特殊召喚の条件
▷エクストラデッキからは、原則として融合召喚でのみ特殊召喚できる。この制限は効果として扱わない。
▷召喚条件を無視して特殊召喚する効果であれば、エクストラデッキから特殊召喚できる。
▷正規の方法で特殊召喚された後に墓地へ送られた場合や、表側表示で除外された場合は、他のカードの効果で特殊召喚できる。

■フィールドの表側表示のカード１枚を破壊する効果
▷１ターンに１度、自分のメインフェイズにモンスターゾーンで発動できる起動効果。
▷発動コストとして、手札から「ジェムナイト」カード１枚を墓地へ送る。
▷自分・相手フィールドの表側表示のカード１枚を対象に取る。
▷対象のカードを破壊する。効果処理時に対象のカードが裏側表示になっている場合、破壊する処理は行わない。`,
    qa: [
      {"managementId":"R-09391Q01","question":"このカードの効果の発動にチェーンして《月の書》等が発動され、対象のモンスターが裏側守備表示になった場合、そのモンスターは破壊されますか？","answer":"いいえ、破壊されません。効果処理時にも対象のカードが表側表示で存在する必要があります。","environments":["1103","1209","1402"],"supportedEnvironments":["1103","1209","1402"]},
    ],
    type: "monster",
    cardClass: "fusion",
    monsterTags: ["融合","効果モンスター"],
    attribute: "地属性",
    level: 7,
    race: "雷族",
    attack: 2450,
    defense: 1400,
    specialTags: ["【ジェムナイト】","【ジェム】"],
  }, [["ジェムナイト・プリズムオーラ"]], {
    cid: 9391,
    passcode: "93379652",
    en: "Gem-Knight Prismaura",
    stats: {"type":"monster","kind":"融合／効果","attribute":"地属性","race":"雷族","level":7,"atk":2450,"defense":1400,"historicalCategory":"融合／効果"},
    sets: [
      ["2010-12-01","DT11-JP036","デュエルターミナル 「オメガの裁き！！」","デュエルターミナル","v1","dt11",["SR"]],
      ["2013-02-26","DTC4-JP050","デュエルターミナル クロニクルⅣ 「対極の章」","デュエルターミナル","v2","dtc4",["SR"]],
    ],
    texts: {"v1":"「ジェムナイト」と名のついたモンスター＋雷族モンスター\nこのカードは融合召喚でのみエクストラデッキから特殊召喚する事ができる。\n１ターンに１度、手札から「ジェムナイト」と名のついたカード１枚を墓地へ送って発動する事ができる。フィールド上に表側表示で存在するカード１枚を選択して破壊する。","v2":"「ジェムナイト」と名のついたモンスター＋雷族モンスター\nこのカードは融合召喚でのみエクストラデッキから特殊召喚できる。\n１ターンに１度、手札から「ジェムナイト」と名のついたカード１枚を墓地へ送って発動できる。フィールド上に表側表示で存在するカード１枚を選択して破壊する。"},
    selected: 1,
    image: 1,
  });
})();

// 個別の概要がすべて整った後、該当する効果の直後に共通項目への案内を置く。
window.applyGraveyardLinks611 = function (items) {
  const byName = new Map(items.map(item => [item.name, item]));
  const title = "【墓地に送られた場合に発動する誘発効果】";
  const heading = "■墓地へ送られた後、効果の発動前に移動した場合";
  const normal = heading + "\n▷このカードが墓地へ送られた後、効果の発動前に別の場所へ移動した場合の処理は、" + title + "を参照。";
  const movesSelf = heading + "\n▷この効果は墓地の自身を移動させる効果のため、発動前にこのカードが墓地から離れた場合は発動できない。\n▷詳細は" + title + "を参照。";
  const synchro = "■シンクロ召喚に成功する前に墓地から移動した場合\n▷シンクロ召喚に成功する前にこのカードが墓地から移動した場合、効果を発動できない。\n▷詳細は" + title + "を参照。";

  function link(name, note = normal, before = "") {
    const card = byName.get(name);
    if (card.overview.includes(title)) {
      // 《ラヴァル炎樹海の妖女》には参照文があるため見出しだけ補う。
      if (!card.overview.includes(heading)) {
        card.overview = card.overview.replace(/\n(▷[^\n]*【墓地に送られた場合に発動する誘発効果】)/, "\n\n" + heading + "\n$1");
      }
      return;
    }
    const at = before ? card.overview.indexOf(before) : -1;
    if (at < 0) {
      card.overview += "\n\n" + note;
    } else {
      card.overview = card.overview.slice(0, at).trimEnd() + "\n\n" + note + "\n\n" + card.overview.slice(at);
    }
  }

  link("紋章獣レオ");
  link("水精鱗－アビスグンデ");
  link("水精鱗－アビスヒルデ");
  link("ラヴァル炎樹海の妖女");
  link("シンクロ・フュージョニスト", synchro);
  link("魔轟神獣ケルベラル", movesSelf);
  link("魔轟神獣ガナシア", movesSelf);
  link("ヴァイロン・プリズム", movesSelf, "■装備モンスターの攻撃力");
  link("墓守の召喚師");
  link("オイスターマイスター");
  link("インヴェルズの先鋭");
  link("スーペルヴィス");
  link("甲虫装機の魔剣 ゼクトキャリバー");
  link("ライトロード・メイデン ミネルバ", normal, "■自分のエンドフェイズに");
  link("捷炎星－セイヴン", normal, "■「炎舞」魔法・罠カード");
  link("ジャンク・ガードナー");
  link("ゴーストリック・デュラハン");
  link("No.18 紋章祖プレイン・コート");
  link("甲虫装機 ギガマンティス");
  link("甲虫装機 ギガウィービル");
  link("ライトロード・アーチャー フェリス", movesSelf, "■自身をリリースし、相手");
};
