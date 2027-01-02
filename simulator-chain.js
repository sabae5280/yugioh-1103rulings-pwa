// 発動時の対象は画面側の不変IDで記録する。攻守の計算には解決済みのイベントだけを渡す。
globalThis.ShrinkChain = (() => {
  "use strict";
  const engine = globalThis.ShrinkEngine;
  const {effects, byName, gunner} = engine;
  const actions = {
    mst: {name:"サイクロン", type:"spell", mode:"break", scope:"magic", hint:"魔法・罠１枚を破壊"},
    dust: {name:"砂塵の大竜巻", type:"trap", mode:"break", scope:"magic", hint:"相手の魔法・罠１枚を破壊。セットは省略"},
    thunder: {name:"サンダー・ブレイク", type:"trap", mode:"break", hint:"手札１枚を捨て、フィールドの１枚を破壊"},
    pleiades: {name:"セイクリッド・プレアデス", type:"monster", mode:"hand", hint:"エクシーズ素材を１つ取り除き、１枚を手札に戻す"},
    phoenix: {name:"鳳翼の爆風", type:"trap", mode:"deck", hint:"手札１枚を捨て、相手の１枚をデッキの一番上に戻す"},
    karma: {name:"因果切断", type:"trap", mode:"banish", scope:"monster", hint:"手札１枚を捨て、相手の表側表示モンスター１体を除外。墓地の処理は省略"},
    moon: {name:"月の書", type:"spell", mode:"set", scope:"monster", hint:"表側表示モンスター１体を裏側守備表示にする"},
    veiler: {name:"エフェクト・ヴェーラー", type:"monster", mode:"negate", scope:"monster", hint:"相手メインフェイズに手札から墓地へ送り、相手の効果モンスター１体の効果を無効にする"},
    compulsory: {name:"強制脱出装置", type:"trap", mode:"hand", scope:"monster", hint:"モンスター１体を手札に戻す"},
    scrap: {name:"スクラップ・ドラゴン", type:"monster", mode:"break", firstOnly:true, hint:"チェーン１で発動。選んだ相手の１枚と、計算に関わらない自分の別の１枚を同時に破壊"}
  };
  const word = {break:"破壊", hand:"手札へ", deck:"デッキの一番上へ", banish:"除外", set:"裏側守備表示", negate:"効果無効"};
  const num = n => String(n).replace(/\d/g, d => "０１２３４５６７８９"[d]);
  const main = "monster";
  const extra = card => !!card.rank || /融合|シンクロ|エクシーズ/.test(card.kind || "");
  const sourceIsMain = (slot, target) => slot.key === "gunner" ||
    (["pleiades","scrap"].includes(slot.key) && actions[slot.key].name === target.name);
  const ordered = slots => [...slots.prior, ...slots.aura].filter(Boolean)
    .sort((a,b) => (a.order ?? Infinity) - (b.order ?? Infinity));

  // 既に解決した《突進》等はフィールドの対象に含めない。
  // 解決待ちの使い切り魔法・罠は破壊できるが、手札やデッキには戻せない。
  function source(slot, pending, target, index) {
    const {key,id} = slot;
    const effect = actions[key] || effects[key];
    if (!effect || effect.own || sourceIsMain(slot,target)) return;
    const {name} = effect;
    const type = effect.type || byName.get(name)?.type;
    const continuous = !!(effect.equip || effect.aura);
    // 黒庭・六武の門などは、カードが離れても解決済みの変動は残る。
    const stays = continuous || ["garden","c353","c377"].includes(key);
    if (!pending && !stays) return;
    if (key === "veiler" || key === "c186" && slot.mode === "grave") return;
    const magic = effect.equip || effect.spell || type === "spell" || type === "trap";
    if (!magic && !effect.fieldMonster && !["pleiades","scrap"].includes(key)) return;
    const place = pending ? "チェーン" + num(index+1) : "開始前" + num(index+1);
    return {id,name,label:place+"　"+name,scope:magic?"magic":"monster",
      ongoing:continuous, equip:!!effect.equip, temporary:!!magic && !stays,
      requiresField:!!magic && stays, extra:["scrap","pleiades","brilliant","gachi","arms","c134","c177","c262"].includes(key)};
  }

  function candidates(slots,i,target,key,pre) {
    const act = actions[key];
    if (!act || act.firstOnly && i !== 0) return [];
    const prior = ordered(slots);
    const list = [
      ...prior.map((s,j) => source(s,false,target,j)),
      ...slots.chain.slice(0,i).map((s,j) => s && source(s,true,target,j)),
      {id:main,name:target.name,label:"計算対象　"+target.name,scope:"monster",extra:extra(target)}
    ];
    const state = pre || engine.run(target,"1103",prior.map(effectEvent));
    const protectedTarget = state.parts.some(p => p.key==="c114" && !p.ended && !p.disabled);
    return list.filter(card => {
      if (!card || act.scope && act.scope !== card.scope) return false;
      if (card.temporary && act.mode !== "break") return false;
      if (card.id === main) {
        if (protectedTarget || key === "moon" && target.kind === "トークン") return false;
        if (key === "veiler" && (state.current.negated || target.kind && !target.kind.includes("効果"))) return false;
      } else if (key === "veiler" && state.current.drain) return false;
      return true;
    });
  }
  function choices(slots,group,i,target,key) {
    if (group !== "chain" || !target || i < 0) return [];
    return candidates(slots,i,target,key).map(({id,name,label}) => ({id,name,label}));
  }

  function effectEvent({id,order,targetId,...params}) {
    return params;
  }
  function run(target,era,slots) {
    const prior = ordered(slots);
    const program = prior.map(effectEvent);
    const pre = engine.run(target,era,program);
    const {initial} = pre;
    let status = pre;
    const rows = [], refs = new Map();
    const left = new Set(), faceDown = new Set(), veiled = new Set();
    const hidden = id => left.has(id) || faceDown.has(id);
    let reason = "";
    const read = () => reason ? {...status.current, gone:true, reason, waiting:false} : status.current;
    const skip = note => ({skipped:true,note});
    const append = event => {
      program.push(event);
      status = engine.run(target,era,program);
      const last = status.rows.at(-1);
      return last?.id === program.length ? last : skip("この条件では適用できません。");
    };
    const record = (slot,before,detail) => {
      rows.push({skipped:false,...detail,id:slot.id,key:slot.key,label:actions[slot.key]?.name ||
        effects[slot.key]?.name || detail.label, before,after:read()});
    };
    // エンジンの参照番号は適用順で固定。チェーンの入れ替えや同名カードで取り違えない。
    const seed = new Map(pre.rows.map(r => [r.id,r]));
    let before = initial;
    prior.forEach((slot,i) => {
      const row = seed.get(i+1);
      if (row && !row.skipped) refs.set(slot.id,row.id);
      const after = row?.after || before;
      rows.push({...(row || skip("この条件では適用できません。")),id:slot.id,key:slot.key,before,after});
      before = after;
    });
    const first = slots.chain[0];
    if (first?.key === "gunner") {
      const cost = {key:"send",value:first.value};
      record({id:"cost",...cost},read(),{...append(cost),value:first.value});
    }

    function resolveAction(slot,i,act) {
      const object = candidates(slots,i,target,slot.key,pre).find(o => o.id === slot.targetId);
      if (!object) return skip("発動時に選べる対象がありません。カードと発動順を確認してください。");
      const {id,name} = object;
      const actor = sourceIsMain(slot,target) ? main : slot.id;
      const now = read();
      if (act.type === "monster" && slot.key !== "veiler") {
        if (veiled.has(actor) || !hidden(actor) && (actor === main ? now.negated : now.drain))
          return skip("《"+act.name+"》の効果が無効です。");
      }
      const scrap = slot.key === "scrap" ? "自分の別の１枚も破壊します。" : "";
      if (left.has(id)) return skip("《"+name+"》は既にフィールドを離れています。"+scrap);
      if (faceDown.has(id) && ["banish","negate","set"].includes(act.mode))
        return skip("《"+name+"》は既に裏側表示です。");
      if (id === main && !hidden(id)) {
        if (status.parts.some(p => p.op==="immune" && !p.paused && !p.ended && !p.disabled))
          return skip("他のカードの効果を受けません。"+scrap);
        if (now.lance && act.type !== "monster") return skip("《禁じられた聖槍》で魔法・罠の効果を受けません。"+scrap);
        if (act.mode === "break" && status.parts.some(p => p.key==="c114" && !p.ended && !p.disabled))
          return skip("《禁じられた聖衣》で破壊されません。"+scrap);
      }
      const ref = refs.get(id);
      const isReturn = act.mode === "hand" || act.mode === "deck";
      const outcome = isReturn && object.extra ? "エクストラデッキへ" : word[act.mode];
      let note;
      if (act.mode === "negate") {
        if (veiled.has(id) || (id === main ? now.negated : now.drain))
          return skip("《"+name+"》の効果は既に無効です。");
        veiled.add(id);
        if (id === main) append({key:"negate",duration:"turn"});
        else if (ref) append({key:"toggle",ref});
        note = "《"+name+"》の効果を無効にします。";
      } else {
        if (act.mode === "set") {
          faceDown.add(id);
          veiled.delete(id);
        } else left.add(id);
        if (id === main) {
          reason = outcome;
          for (const s of prior) if (effects[s.key]?.equip) left.add(s.id);
        } else if (object.ongoing && ref) {
          append({key:act.mode === "break" ? "break" : "remove",ref});
        }
        const verb = isReturn ? outcome.replace(/へ$/, "に戻します") :
          act.mode === "set" ? "裏側守備表示にします" : outcome+"します";
        note = "《"+name+"》を"+verb+"。"+scrap;
        if (object.temporary) note += "破壊しても発動した効果は無効になりません。";
        else if (object.ongoing && ref) note += "適用を終了し、攻守を再計算します。";
      }
      return {affectedId:id,outcome,note};
    }

    function resolve(slot,i) {
      const act = actions[slot.key];
      if (act) return resolveAction(slot,i,act);
      const card = source(slot,true,target,i);
      if (card?.requiresField && left.has(slot.id))
        return skip("《"+card.name+"》が効果処理時にフィールドに存在しないため、適用されません。");
      if (reason && slot.key !== "drain") return skip("計算対象が表側表示で存在しないため、攻守を計算できません。");
      if (veiled.has(slot.id)) return skip("《エフェクト・ヴェーラー》の効果で無効です。");
      if (slot.key === "gunner") return i === 0 ? append({key:"resolve"}) : skip("自身の効果はチェーン１で発動します。");
      const event = effectEvent(slot);
      // ゲイル等の発動効果は、処理時に表側表示でなければスキルドレインを受けない。
      if (card?.scope === "monster" && hidden(slot.id)) event.fieldMonster = false;
      return append(event);
    }
    for (let i=slots.chain.length-1;i>=0;i--) {
      const slot = slots.chain[i];
      if (slot) record(slot,read(),resolve(slot,i));
    }
    return {initial,rows,current:read(),parts:status.parts};
  }
  return {actions,choices,run};
})();
