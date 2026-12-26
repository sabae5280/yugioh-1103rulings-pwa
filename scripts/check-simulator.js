// node scripts/check-simulator.js
// 本サイトのＱ＆Ａと再計算表を基準に、効果の解決順で途中の数値も確認する。
"use strict";
const assert = require("node:assert/strict");
require("../simulator-engine.js");
const {run} = globalThis.ShrinkEngine;
const monster = (name, atk, def, count) => ({name, atk, def, count});
const mega = {key:"mega", value:"less"};
const remove = ref => ({key:"break", ref});
const adjust = (ref, value) => ({key:"adjust", ref, value});
const cyber = monster("サイバー・ドラゴン", 2100, 1600);
const blue = monster("青眼の白龍", 3000, 2500);
const nano = monster("ナノブレイカー", 1600, 1800);
const sphere = monster("神聖なる球体", 500, 500);
const gunner = monster("カードガンナー", 400, 400);
const trag = monster("トラゴエディア", 0, 0, 5);
const token = monster("冥府の使者カイエントークン", 0, 0, 2400);
const barb = monster("神獣王バルバロス", 3000, 1200, 1);
const fortress = monster("キメラテック・フォートレス・ドラゴン", 2000, 0, 2);
const mill = {key:"gunner", value:3};
const united = {key:"united", value:2};
const equip = [united, "gale"];

let checks = 0;
for (const era of ["1103", "1209", "1402"]) {
  // 期待値は各操作後の攻撃力、または［攻撃力、守備力］。
  function check(label, target, actions, expected) {
    const events = actions.map(event => typeof event === "string" ? {key:event} : event);
    const result = run(target, era, events);
    const actual = result.rows.map(({after, destroyed}, i) =>
      destroyed ? "破壊" : Array.isArray(expected[i]) ? [after.atk, after.def] : after.atk);
    assert.deepEqual(actual, expected, era + "　" + target.name + "　" + label);
    checks++;
  }

  const later = era === "1402";
  check("収縮の重複", cyber, ["shrink", "shrink", "end"], [1050, 1050, 2100]);
  check("突進と収縮の環境差", blue, ["rush", "shrink"], [3700, later ? 2200 : 1500]);
  check("聖杯と固定の上書き", blue, ["chalice", "gale", "shrink", "end"],
    [3400, [1700, 1250], [later ? 1900 : 1500, 1250], [3000, 1250]]);
  check("収縮後の装備分", blue, ["axe", "shrink", remove(1)], [4000, 2500, 1500]);
  check("R-V4Y74FYC 巨大化が先", nano, [mega, "shrink", "end"], [3200, 800, 3200]);
  check("R-V4Y74FYC 収縮が先", nano, ["shrink", mega, remove(2)], [800, 3200, 800]);
  check("巨大化とライフポイント", nano, [mega, adjust(1, "equal"), adjust(1, "more")], [3200, 1600, 800]);
  check("R-2D4C8B52 先行した突進の復帰", cyber, ["rush", mega, remove(2)], [2800, 4200, 2800]);
  check("R-9HNOPRSM 収縮の終了後も固定", cyber, ["shrink", "gale", "end"], [1050, 525, 525]);
  check("R-CSXFRLDB 攻撃力の固定だけを上書き", cyber, ["gale", "shrink", "end"],
    [[1050, 800], [1050, 800], [2100, 800]]);
  check("R-V95HN6J8 突進が先", cyber, ["rush", "gale", "end"], [2800, 1400, 1400]);
  check("R-73IY5POM ゲイルが先", cyber, ["gale", "rush", "end"], [1050, 1750, 1050]);
  check("R-C99KN0HY 固定後の枚数変更と装備解除", cyber, [...equip, adjust(1, 3), remove(1)],
    [[3700, 3200], [1850, 1600], [1850, 1600], [1850, 1600]]);
  check("装備解除を取り消す", cyber, equip, [[3700, 3200], [1850, 1600]]);
  check("装備操作自体を取り消して再計算", cyber, equip.slice(1), [[1050, 800]]);
  check("０未満の減少分を保持", sphere, ["lance", {key:"honest", value:1900}], [0, 1600]);
  check("固定時は０を参照", sphere, ["lance", "gale", {key:"honest", value:1000}], [0, 0, 1000]);
  check("聖槍中は装備を中断し魔法を受けない", cyber, ["axe", "lance", "rush", "end"], [3100, 1300, 1300, 3100]);
  check("ブラック・ガーデンは攻撃力のみ", cyber, ["garden", "end"], [[1050, 1600], [1050, 1600]]);
  check("R-ARYHSWEY 収縮後に倍化", nano, ["shrink", "limiter"], [800, 1600]);
  check("R-S0O4QY5Q 倍化を上書きしても破壊", nano, ["limiter", "shrink", "end"], [3200, 800, "破壊"]);
  check("破壊を免れて倍化終了", cyber, ["limiter", {key:"end", survives:true}], [4200, 2100]);
  check("R-Z8VP5F8K 倍化後の聖槍", cyber, ["limiter", "lance"], [4200, 3400]);
  check("R-511ST002 自己強化は無効が解けても戻らない", gunner, [mill, "drain", remove(2)], [1900, 400, 400]);
  check("R-490GB001 全体強化を解決した後の無効化", monster("No.20 蟻岩土ブリリアント", 1800, 1800),
    ["brilliant", "drain"], [2100, 2100]);
  check("巨大化と自己強化の環境差", gunner, [mill, mega], [1900, later ? 800 : 2300]);
  check("永続効果の復帰", trag, ["drain", remove(1)], [[0, 0], [3000, 3000]]);
  check("R-R1EFL0DT 固定後の手札変更", trag, ["gale", adjust(0, 2)], [[1500, 1500], [1500, 1500]]);
  check("R-ADC5756C 巨大化終了時の復帰", token, [mega, remove(1)], [[0, 2400], [2400, 2400]]);
  check("R-V17VJO2I 収縮終了時は復帰しない", token, ["shrink", "end"], [[0, 2400], [0, 2400]]);
  check("R-UEVI7KWR 加算０のまま固定", monster("魔導戦士ブレイカー", 1600, 1000, 0),
    ["gale", adjust(0, 1)], [800, 800]);
  check("装備の一時無効と復帰", cyber, ["axe", {key:"toggle", ref:1}, {key:"toggle", ref:1}], [3100, 2100, 3100]);
  check("汎用の増減と適用期間", cyber, [{key:"plus", value:300, scope:"both", duration:"turn"},
    {key:"minus", value:800, scope:"def", duration:"continuous"}, "end"], [[2400, 1900], [2400, 1100], [2100, 800]]);
  check("汎用の固定と現在の攻守の交換", cyber, [{key:"fix", value:1200}, {key:"swap"}], [[1200, 1600], [1600, 1200]]);
  check("汎用の元々の数値と現在値の違い", cyber, [{key:"original", value:1800}, "shrink",
    {key:"half"}, {key:"double"}], [1800, 900, 450, 900]);
  check("R-OC8266Q4 元々の攻守を交換して装備分を加算", monster("ライオウ", 1900, 800),
    ["axe", {key:"swap", original:true}], [[2900, 800], [1800, 1900]]);
  check("R-4SPYXKRS 収縮中に召喚時の効果を無効化", barb, ["shrink", "drain", "end"], [950, 950, 3000]);
  check("R-4SPYXKRS 収縮中に聖杯で無効化", barb, ["shrink", "chalice", "end"], [950, 1350, 3000]);
  check("R-TSLMWN9O 素材数による元々の攻撃力", fortress, ["shrink", "end"], [1000, 2000]);
  check("R-7YPEZGNU 無効解除後も０", fortress, ["drain", remove(1)], [0, 0]);
}
console.log("収縮ちゃん　" + checks + "件の計算を確認しました。");
