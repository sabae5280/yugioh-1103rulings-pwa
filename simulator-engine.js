// 収縮ちゃん　１体分の解決履歴。盤面・発動の可否は入力する側で確認する。
// 元々の数値、解決時の固定値、継続して参照する増減を分けて扱う。
globalThis.ShrinkEngine = (() => {
  "use strict";
  const rules = {
    fix: "【攻守を一定の数値にする効果に伴うステータス固定】",
    add: "【攻撃力・守備力の増減とマイナスの概念】",
    self: "【自身の効果によるステータスの変動と効果の無効化】"
  };
  const effects = {
    shrink: {name:"収縮", hint:"元々の攻撃力を半分に", spell:true, turn:true},
    gale: {name:"ＢＦ－疾風のゲイル", short:"ゲイル", hint:"現在の攻守を半分に固定", fieldMonster:true},
    mirror: {name:"銀幕の鏡壁", hint:"攻撃したモンスターの攻撃力を最後に半減", spell:true, aura:true, input:"attacker"},
    chalice: {name:"禁じられた聖杯", short:"聖杯", hint:"攻＋400・効果無効", spell:true, turn:true, delta:400},
    lance: {name:"禁じられた聖槍", short:"聖槍", hint:"攻−800・他の魔法・罠を受けない", spell:true, turn:true, delta:-800},
    mega: {name:"巨大化", hint:"ライフポイントに応じて元々の攻撃力の倍・半分", equip:true, input:"lp"},
    rush: {name:"突進", hint:"攻＋700", spell:true, turn:true, delta:700},
    honest: {name:"オネスト", hint:"光属性の攻＋戦闘相手の攻撃力", turn:true, input:"opponent"},
    kalut: {name:"ＢＦ－月影のカルート", short:"カルート", hint:"ＢＦの攻＋1400", delta:1400, turn:true},
    limiter: {name:"リミッター解除", short:"リミッター解除", hint:"機械族の攻を倍に固定・エンドフェイズに破壊", spell:true, turn:true},
    united: {name:"団結の力", hint:"攻守＋表側モンスター数×800", equip:true, input:"monsters", per:800, both:true},
    mage: {name:"魔導師の力", hint:"攻守＋魔法・罠の数×500", equip:true, input:"spells", per:500, both:true},
    garden: {name:"ブラック・ガーデン", short:"黒庭", hint:"処理時の攻撃力を半分に固定", spell:true},
    axe: {name:"デーモンの斧", hint:"攻＋1000", equip:true, delta:1000},
    drain: {name:"スキルドレイン", short:"スキドレ", hint:"フィールドのモンスター効果を無効化", aura:true, spell:true},
    gunner: {name:"カードガンナー", hint:"自身の攻＋墓地へ送った枚数×500", input:"sent", per:500, self:true, turn:true},
    junk: {name:"ジャンク・ウォリアー", hint:"自身の攻＋レベル２以下の合計攻撃力", input:"total", self:true},
    arms: {name:"アームズ・エイド", hint:"装備モンスターの攻＋1000", equip:true, delta:1000},
    solidarity: {name:"一族の結束", hint:"墓地の１種族と同じ種族の攻＋800", spell:true, aura:true, delta:800},
    tenki: {name:"炎舞－「天璣」", hint:"獣戦士族の攻＋100", spell:true, aura:true, delta:100},
    valley: {name:"王家の眠る谷-ネクロバレー", hint:"墓守の攻守＋500", spell:true, aura:true, both:true, delta:500},
    gachi: {name:"ガチガチガンテツ", hint:"攻守＋エクシーズ素材数×200", input:"material", per:200, both:true, aura:true, fieldMonster:true},
    brilliant: {name:"No.20 蟻岩土ブリリアント", hint:"自分のモンスターの攻＋300", delta:300, fieldMonster:true, group:true},
    // 汎用操作にはカード名を割り当てない。
    plus: {name:"アップ", generic:true, input:"amount", hint:"＋"},
    minus: {name:"ダウン", generic:true, input:"amount", hint:"−"},
    half: {name:"現在値を半分", generic:true, input:"scope", hint:"÷2"},
    double: {name:"現在値を倍", generic:true, input:"scope", hint:"×2"},
    fix: {name:"数値を固定", generic:true, input:"amount", hint:"＝"},
    original: {name:"元々の数値を変更", generic:true, input:"amount", hint:"元"},
    swap: {name:"攻守を入れ替え", generic:true, input:"swap", hint:"⇄"},
    negate: {name:"自身の効果を無効", generic:true, input:"duration", hint:"無効"}
  };
  const special = {
    "トラゴエディア": {label:"手札の枚数", min:0, max:100, initial:3, per:600, both:true},
    "魔導戦士ブレイカー": {label:"魔力カウンター", min:0, max:1, initial:1, per:300},
    "ガチガチガンテツ": {label:"エクシーズ素材の数", min:0, max:99, initial:2, per:200, both:true},
    "冥府の使者カイエントークン": {label:"受けた戦闘ダメージ", min:1, max:999999, initial:2400},
    "神獣王バルバロス": {label:"召喚方法", min:0, max:1, initial:0},
    "キメラテック・フォートレス・ドラゴン": {label:"融合素材の数", min:2, max:99, initial:2}
  };
  const axes = ["atk","def"];
  const half = n => Math.round(n / 2);
  const floorZero = n => Math.max(0,n);
  const covers = (part,axis) => part.scope === "both" || part.scope === axis;
  const active = p => !p.ended && !p.disabled;
  const applies = p => active(p) && !p.paused;
  function resolveFlags(parts) {
    const on = key => parts.some(p=>p.key === key && active(p));
    const lance = on("lance");
    const drain = on("drain");
    const negated = on("chalice") || on("negate") || (drain && !lance);
    for (const p of parts) {
      if (!active(p)) continue;
      p.paused = lance && (p.equip || (p.spell && p.aura)) ? "聖槍で中断"
        : (p.fieldMonster && p.aura && drain) || (p.own && negated) ? "無効中" : "";
      if (negated && p.self) p.ended = "無効で消失";
    }
    return {lance,negated,drain};
  }

  function measure(target, era, parts, flags) {
    const valid = parts.filter(applies);
    const last = test => valid.findLast(test);
    const base = {atk:target.atk,def:target.def};
    for (const p of valid) {
      if (p.key === "original") {
        for (const axis of axes) if (covers(p,axis)) base[axis] = p.value;
      } else if (p.key === "swap" && p.original) [base.atk,base.def]=[base.def,base.atk];
      else if (p.key === "barbaros") base.atk=1900;
    }
    function stat(axis) {
      const attack = axis==="atk";
      // A later fixed value consumes earlier modifiers on this axis only.
      const anchor = last(p => p.fixed?.[axis] != null || (attack &&
        (p.key === "shrink" || (p.key === "mega" && p.value !== "equal"))) ||
        (p.key === "original" && covers(p,axis)) || (p.key === "swap" && p.original));
      const key = anchor?.key;
      let n = base[axis], expr = String(n);
      if (anchor?.fixed?.[axis] != null) {
        n = anchor.fixed[axis];
        expr = `${n}（固定）`;
      } else if (key === "shrink" || key === "mega") {
        if (key === "shrink") { n=anchor.originalAtk; expr=String(n); }
        const twice = key === "mega" && anchor.value === "less";
        expr += twice ? " × 2" : " ÷ 2";
        n = twice ? n * 2 : half(n);
      }
      const used = [];
      for (const p of valid) {
        if (p.amount == null || !covers(p,axis) || (attack && p.lostAtk)) continue;
        if (anchor && p.id < anchor.id) {
          if (anchor.fixed?.[axis] != null) continue;
          // Recalculation tables under 《収縮》 and 《巨大化》.
          if (key === "mega" && !(p.equip || p.aura || (p.self && era !== "1402"))) continue;
          if (key === "shrink" && !(p.equip || p.aura || p.self || era === "1402")) continue;
        }
        used.push(p.id);
        n += p.amount;
        if (p.amount) expr += ` ${p.amount < 0 ? "−" : "＋"} ${Math.abs(p.amount)}`;
      }
      // 《銀幕の鏡壁》は攻撃宣言した１体に、適用中の別々の鏡壁１枚につき
      // １回だけ、固定値や装備などの増減を含めて最後に適用する（R-PLGWM1LR）。
      const walls=attack ? valid.filter(p=>p.key==="mirror") : [];
      if (walls.length) {
        if (n<0) expr=`（${expr} → 0）`;
        else if (expr.includes("＋") || expr.includes("−")) expr=`（${expr}）`;
        n=floorZero(n);
        for (const wall of walls) {
          used.push(wall.id);
          expr+=` ÷ 2${n%2 ? "（四捨五入）" : ""}`;
          n=half(n);
        }
      }
      return {value:floorZero(n), raw:n, expr, used, anchor:anchor?.id};
    }
    const a=stat("atk"), d=stat("def");
    return {atk:a.value,def:d.value,a,d,base,...flags};
  }

  // Replaying the actual order is different from unchecking earlier effects.
  function run(target,era,events) {
    const parts=[], rows=[];
    target={...target};
    const model=special[target.name];
    if (model?.per) parts.push({id:0,key:"counter",own:true,aura:true,scope:model.both?"both":"atk",
      value:target.count,amount:model.per*target.count,name:model.label,per:model.per});
    if (target.name==="冥府の使者カイエントークン")
      parts.push({id:0,key:"token",fixed:{atk:target.count,def:target.count}});
    if (target.name==="神獣王バルバロス" && target.count) parts.push({id:0,key:"barbaros"});
    let destroyed=false;
    function read() {
      const flags=resolveFlags(parts);
      if (flags.negated) {
        const b=parts.find(p=>p.key==="barbaros");
        if (b) b.ended="無効で消失";
        if (target.name==="キメラテック・フォートレス・ドラゴン") target.atk=0;
        const counter=parts.find(p=>p.key==="counter");
        if (counter && target.name==="魔導戦士ブレイカー") counter.value=counter.amount=0;
      }
      return measure(target,era,parts,flags);
    }
    const initial=read();
    let current=initial;
    events.forEach((e,index)=>{
      const id=index+1, before=current;
      const key=e.key, template=effects[key];
      const old=parts.find(p=>p.id===e.ref);
      let label=template?.name, note="", link=template?.generic ? rules.add : label, skipped=false;
      if (key==="end") {
        label="ターン終了";
        const pending=parts.some(p=>p.key==="limiter" && !p.ended);
        if (pending && !e.survives) {
          destroyed=true;
          note="《リミッター解除》の破壊を適用。モンスターはフィールドを離れます。";
          link="リミッター解除";
        } else {
          for (const p of parts) if (p.turn && !p.ended) p.ended="適用終了";
          note=pending ? "破壊を免れた場合として、ターン中の効果を終了しました。" : "ターン中の効果を終了。継続中の効果は残ります。";
        }
      } else if (old) {
        label=old.name;
        link=old.key==="counter" ? target.name : old.generic ? rules.add : old.name;
        if (e.key==="adjust") {
          old.value=e.value;
          if (old.per) old.amount=old.per*e.value;
          label+="の条件変更";
          note=describe(old);
        } else if (key==="toggle") {
          old.disabled=!old.disabled;
          label+=old.disabled?"を無効化":"の無効を解除";
          note="継続中の効果を再計算します。";
        } else {
          old.ended=key==="break"?"破壊":"適用終了";
          label+=key==="break"?"を破壊":"の適用終了";
          note=old.key==="mirror" ? "この１枚による半減を終了し、残っている効果で再計算します。"
            : "固定された数値は、その前の増減が外れても変わりません。";
        }
      } else if (template) {
        const p={...template,...e,id,scope:e.scope || (template.both?"both":"atk")};
        if (p.generic) {
          p.turn=e.duration==="turn";
          p.aura=["continuous","own"].includes(e.duration);
          p.own=e.duration==="own";
          p.self=e.duration==="self";
          if (key==="negate") link=rules.self;
          if (["fix","double","half","swap"].includes(key)) link=rules.fix;
          if (!["swap","negate"].includes(key)) label=({atk:"攻撃力",def:"守備力",both:"攻守"})[p.scope]+"　"+p.name;
          p.name=label;
        }
        if ((p.spell || p.equip) && before.lance && !p.equip && !p.aura) {
          skipped=true;
          note="《禁じられた聖槍》の適用中は他の魔法・罠の効果を受けません。";
          link="禁じられた聖槍";
        } else if ((p.self && before.negated) || (p.fieldMonster && !p.aura && before.drain)) {
          skipped=true;
          note="フィールドで効果が無効になっているため、数値は変わりません。";
          link=rules.self;
        } else {
          p.amount=p.per ? p.per*p.value : p.delta;
          if (["plus","minus","honest","junk"].includes(key)) p.amount=key==="minus"?-p.value:p.value;
          if (key==="mirror") {
            note=before.lance ? "《禁じられた聖槍》の適用中は半減しません。"
              : "攻撃終了後も半減は続きます。再び攻撃しても、同じ１枚でさらに半減することはありません。";
          } else if (key==="shrink") {
            p.originalAtk=before.base.atk;
            for (const prior of parts) {
              if (prior.fixed) delete prior.fixed.atk;
              if (prior.key==="shrink") prior.ended="上書き";
              if (era!=="1402" && !(prior.equip || prior.aura || prior.self)) prior.lostAtk=true;
            }
            note=`元々の攻撃力 ${before.base.atk} ÷ 2。${era==="1402"?"先に適用した《突進》なども再計算します。":"先に適用した《突進》などの増減は含めません。"}`;
          } else if (["gale","garden","limiter","half","double","fix"].includes(key)) {
            const twice=key==="double" || key==="limiter";
            p.fixed={};
            if (key==="gale") p.scope="both";
            for (const axis of axes) if (covers(p,axis))
              p.fixed[axis]=key==="fix" ? e.value : twice ? before[axis]*2 : half(before[axis]);
            note=key==="fix" ? `${e.value}に固定。` :
              axes.filter(a=>covers(p,a)).map(a=>`${a==="atk"?"攻":"守"} ${before[a]} ${twice?"×":"÷"} 2 ＝ ${p.fixed[a]}`).join("　");
            if (key==="limiter") note+="。エンドフェイズに破壊します。";
          } else if (key==="swap" && !e.original) {
            p.fixed={atk:before.def,def:before.atk};
            note="処理時の攻撃力と守備力を入れ替えて固定します。";
          } else note=describe(p);
          parts.push(p);
        }
      }
      current=read();
      if (current.a.anchor===id && parts.some(p=>p.key==="mirror" && applies(p))) {
        note+=" 《銀幕の鏡壁》でさらに半減します。";
      }
      rows.push({id,key,label,note,link,before,after:current,skipped,destroyed});
    });
    return {initial,current,parts,rows,destroyed};
  }

  function describe(p) {
    if (p.key==="mega") return {less:"ライフポイントが相手より少ないため、元々の攻撃力の倍。",more:"ライフポイントが相手より多いため、元々の攻撃力の半分。",equal:"ライフポイントが同じため、攻撃力を変更しません。"}[p.value];
    if (p.key==="counter") return `${p.name}　${p.value} × ${p.per}`;
    if (p.key==="original") return `元々の数値を${p.value}に設定します。`;
    if (p.key==="swap") return "元々の攻撃力と守備力を入れ替え、増減を再計算します。";
    if (p.key==="negate") return "自身だけを変動させた発動効果の増減は、無効が解除されても戻りません。";
    if (p.per) return `${p.both?"攻守":"攻"}＋${p.value} × ${p.per} ＝ ＋${p.amount}`;
    if (p.generic || p.input==="opponent" || p.input==="total")
      return `${p.amount<0?"−":"＋"}${Math.abs(p.amount)}${p.aura?"（継続）":p.self?"（自身の発動効果）":p.turn?"（ターン中）":"（適用中）"}`;
    return p.hint;
  }
  return {run,effects,rules,special};
})();
