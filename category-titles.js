// Old names identify published records, saved questions and external links.
const categoryRenames = new Map([
  ["甲虫装機の装備カード扱いのルール", "《甲虫装機》の装備カード扱いのルール"],
  ["六武衆の身代わり効果", "《六武衆》の身代わり効果"],
  ["召喚権について", "【召喚権の追加】"],
  ["【召喚権】", "【召喚権の追加】"],
  ["無効化の重ね掛け", "【モンスター効果の無効化の重ね掛け】"],
  ["【攻守を一定の数値にする効果に伴うステータス固定について】", "【攻守を一定の数値にする効果に伴うステータス固定】"],
  ["エンドフェイズにモンスターを破壊・除外する残存効果", "【エンドフェイズにモンスターを破壊・除外する残存効果】"],
  ["墓地に送られた場合に発動する強制効果", "【墓地に送られた時に発動する強制効果】"],
  ["【墓地に送られた場合に発動する強制効果】", "【墓地に送られた時に発動する強制効果】"],
  ["罠（トラップ）モンスター", "【罠（トラップ）モンスター】"],
  ["《ユニオン》共通効果", "【ユニオンの共通効果】"]
]);

function publishedCategoryTitle(name) {
  return categoryRenames.get(name) || name;
}

// Match complete titles before ordinary 《card》 links, including historical markup.
const categoryReferenceTitles = new Map();
for (const [oldName, title] of categoryRenames) {
  const bare = oldName.replace(/^【|】$/g, "");
  for (const spelling of [title, `《${oldName}》`, `《${bare}》`, `【${bare}】`]) {
    categoryReferenceTitles.set(spelling, title);
  }
  if (oldName.startsWith("《")) categoryReferenceTitles.set(oldName, title);
}
categoryReferenceTitles.set("《ユニオン》の共通効果", "【ユニオンの共通効果】");

function applyCategoryTitles(items) {
  for (const item of items) {
    if (item.type !== "category" || !categoryRenames.has(item.name)) continue;
    item.previousTitle = item.name;
    item.name = publishedCategoryTitle(item.name);
    if (item.previousTitle === "無効化の重ね掛け") {
      item.reading = "もんすたーこうかのむこうかのかさねがけ";
    } else if (item.previousTitle === "召喚権について") {
      item.reading = "しょうかんけんのついか";
    } else {
      item.reading = item.reading.replace(/について$/, "");
    }
  }
  for (const entry of window.RECENT_UPDATES || []) entry.card = publishedCategoryTitle(entry.card);
}

// Keep the existing readings on each kanji while updating the surrounding title.
const titleRuby = window.CARD_TITLE_RUBY;
for (const [oldName, title] of categoryRenames) {
  const parts = titleRuby[oldName];
  if (!parts) continue;
  if (title.startsWith("《")) {
    titleRuby[title] = [["《"], parts[0], ["》"], ...parts.slice(1)];
  } else if (oldName === "召喚権について") {
    titleRuby[title] = [["【"], parts[0], ["の"], ["追加", "ついか"], ["】"]];
  } else if (oldName === "《ユニオン》共通効果") {
    titleRuby[title] = [["【ユニオンの"], parts[1], ["】"]];
  } else {
    const core = parts.map(([word, reading]) => [word.replace(/^【|について】?$/g, ""), reading]).filter(([word]) => word);
    titleRuby[title] = [["【"], ...core, ["】"]];
  }
}
