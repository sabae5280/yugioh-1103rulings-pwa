// node scripts/test-simulator-chain.cjs
// 攻守と履歴を検査する。カードプール、コストの支払い可否、個別裁定の確定は含まない。
"use strict";
const assert = require("node:assert/strict");
require("../simulator-engine.js");
require("../simulator-chain.js");
const {actions, choices, run} = ShrinkChain;
const blue = {name:"青眼の白龍",kind:"通常",atk:3000,def:2500};
const gunner = {name:"カードガンナー",kind:"効果",atk:400,def:400};
const warrior = {name:"暗炎星－ユウシ",kind:"効果",atk:1600,def:1200};
const slot = (id,key,params={}) => ({id,key,...params});
const op = (key,targetId,id="r") => slot(id,key,{targetId});
const gun = slot("g","gunner",{value:3});
const drain = slot("d","drain");
const axe = slot("a","axe");
const shrink = slot("s","shrink");
const rush = slot("u","rush");
const mirror = slot("m","mirror");
const gale = slot("b","gale");
const gachi = slot("gg","gachi",{value:2});
const mst = op("mst","d");
const pleiades = op("pleiades","d");
const veiler = op("veiler","monster");
const thunder = op("thunder","monster");
const book = op("moon","monster");
const deck = (chain=[],aura=[],prior=[]) => ({chain,aura,prior});
const ids = (key,slots,target=gunner) => choices(slots,"chain",slots.chain.length,target,key).map(item=>item.id);

assert.deepEqual(ids("mst",deck([gun,drain],[axe,gachi],[rush])),["a","d"]);
assert.deepEqual(ids("mst",deck([rush,slot("a","c186",{mode:"grave"})])),["u"]);
assert.deepEqual(ids("pleiades",deck([rush,drain])),["d","monster"]);
assert.deepEqual(ids("phoenix",deck([rush,drain],[gachi])),["gg","d","monster"]);
assert.deepEqual(ids("veiler",deck([pleiades]),blue),["r"]);
assert.deepEqual(ids("veiler",deck([pleiades],[drain])),[]);
assert.deepEqual(ids("veiler",deck([drain])),["monster"]);
assert.deepEqual(ids("moon",deck(),{...blue,kind:"トークン"}),[]);
assert.deepEqual(ids("scrap",deck([rush],[axe])),[]);
assert.deepEqual(ids("thunder",deck([],[],[slot("dress","c114")])),[]);
assert.deepEqual(choices(deck(),"aura",0,gunner,"mst"),[]);
for (const key of Object.keys(actions)) assert.ok(ids(key,deck([],[axe])).length,key);

let count = 0;
for (const era of ["1103","1209","1402"]) {
  function check(target,slots,expected) {
    const original = JSON.stringify([target,slots]);
    const got = run(target,era,slots);
    const context = era+" "+original;
    assert.equal(JSON.stringify([target,slots]),original);
    assert.deepEqual(got.rows.map(row=>row.after.gone ? row.after.reason : row.after.atk),expected,context);
    assert.deepEqual(got.current,got.rows.at(-1)?.after || got.initial,context);
    got.rows.forEach((row,i) => {
      assert.deepEqual(row.before, i ? got.rows[i-1].after : got.initial,context);
      assert.ok(Number.isFinite(row.after.atk) && Number.isFinite(row.after.def),context);
    });
    count++;
    return got;
  }
  check(blue,deck(),[]);
  check(blue,deck([rush,shrink]),[1500,2200]);
  check(blue,deck([shrink,rush]),[3700,era==="1402"?2200:1500]);
  for (const value of [1,2,3]) check(gunner,deck([{...gun,value}]),[400,400+value*500]);
  for (const key of ["mst","dust","thunder","pleiades","phoenix"]) {
    const result = check(gunner,deck([gun,drain,op(key,"d")]),[400,400,400,1900]);
    assert.deepEqual(result.rows.map(r=>r.id),["cost","r","d","g"]);
    assert.equal(result.rows[1].affectedId,"d");
    assert.equal(result.rows[2].skipped,true);
    assert.equal(result.current.sent,3);
    assert.equal(result.current.waiting,false);
    assert.equal(result.current.drain,false);
  }
  check(gunner,deck([gun,drain]),[400,400,400]);
  check(gunner,deck([gun,mst],[drain]),[400,400,400,1900]);
  check(gunner,deck([gun,mst],[drain,slot("d2","drain")]),[400,400,400,400,400]);
  check(gunner,deck([mst],[drain],[gun]),[1900,400,400]);
  check(gunner,deck([gun,pleiades],[drain]),[400,400,400,400]);
  check(gunner,deck([gun,drain,pleiades],[slot("d2","drain")]),[400,400,400,400,400]);
  check(gunner,deck([gun,drain,pleiades,op("veiler","r","v")]),[400,400,400,400,400]);
  check(gunner,deck([gun,drain,pleiades,op("thunder","r","x"),op("veiler","r","v")]),[400,400,400,400,400,400]);
  check(gunner,deck([gun,drain,pleiades,op("moon","r","x"),op("veiler","r","v")]),[400,400,400,400,400,1900]);
  check(gunner,deck([gun,pleiades,op("moon","r","b")],[drain]),[400,400,400,400,1900]);
  check(gunner,deck([gun,veiler]),[400,400,400]);
  check(gunner,deck([gun,op("mst","a")],[axe]),[1400,1400,400,1900]);
  check(gunner,deck([gun,drain,mst,op("mst","d","r2")]),[400,400,400,400,1900]);
  const twice = check(blue,deck([op("mst","a"),op("thunder","a","r2")],[axe,slot("a2","axe")]),[4000,5000,4000,4000]);
  assert.equal(twice.rows[3].skipped,true);
  const stale = check(blue,deck([op("mst","a")],[slot("a2","axe")]),[4000,4000]);
  assert.equal(stale.rows[1].affectedId,undefined);
  check(blue,deck([mst,drain]),[3000,3000]);
  check(blue,deck([rush,op("mst","u")]),[3000,3700]);
  check(blue,deck([rush,op("mst","u"),op("thunder","r","r2")]),[3000,3000,3700]);
  check(blue,deck([shrink,op("mst","s")]),[3000,1500]);
  check(blue,deck([op("mst","bg")],[],[slot("bg","garden")]),[1500,1500]);
  check(warrior,deck([op("mst","p")],[],[slot("p","c110",{x:4})]),[1200,1600]);
  check(blue,deck([axe,op("mst","a")]),[3000,3000]);
  check(blue,deck([gale,op("thunder","b")],[drain]),[3000,3000,1500]);
  check(blue,deck([gale,op("veiler","b")]),[3000,3000]);
  check(blue,deck([op("scrap","a")],[axe]),[4000,3000]);
  check(blue,deck([op("scrap","a")],[axe,drain]),[4000,4000,4000]);
  check(blue,deck([op("veiler","gg")],[gachi]),[3400,3000]);
  check(blue,deck([op("karma","gg")],[gachi]),[3400,3000]);
  check(blue,deck([op("mst","a")],[axe],[gale]),[1500,2500,1500]);
  check(blue,deck([op("mst","a")],[{...axe,order:1}],[{...gale,order:2}]),[4000,2000,2000]);
  check({...blue,name:"デーモンの召喚",atk:2500},deck([op("mst","a")],[axe,mirror]),[3500,1750,1250]);
  const tensen = slot("t","c57",{mode:"both"});
  check(warrior,deck([op("mst","t")],[tensen]),[2600,2300]);
  check(warrior,deck([tensen,op("mst","t")]),[1600,1600]);
  check(blue,deck([thunder,slot("l","lance")]),[2200,2200]);
  check(blue,deck([thunder,slot("dress","c114")]),[2400,2400]);
  check(blue,deck([op("compulsory","monster"),slot("dress","c114")]),[2400,"手札へ"]);
  check(gunner,deck([gun,thunder]),[400,"破壊","破壊"]);
  check(gunner,deck([gun,book]),[400,"裏側守備表示","裏側守備表示"]);
  check(gunner,deck([gun,op("karma","monster"),{...book,id:"q"}]),[400,"裏側守備表示","裏側守備表示","裏側守備表示"]);
  check(gunner,deck([gun,thunder,{...book,id:"q"}]),[400,"裏側守備表示","破壊","破壊"]);
  check(gunner,deck([op("phoenix","monster")]),["デッキの一番上へ"]);
  check({...warrior,kind:"シンクロ／効果"},deck([op("compulsory","monster")]),["エクストラデッキへ"]);
}
console.log("収縮ちゃん チェーン解決 "+count+"件、対象選択の検査に合格");
