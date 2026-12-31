// 「収縮ちゃん」　同じタブでメニューや裁定を行き来しても計算を保持する。
window.ShrinkSimulator = (() => {
  "use strict";
  const {effects, rules, special, run} = window.ShrinkEngine;
  const cards=window.ShrinkCards;
  const esc=value=>escapeHtml(String(value));
  const quick=["shrink","gale","mirror","lance","chalice","mega","rush","honest",
    "kalut","limiter","united","mage","garden","axe","drain","solidarity"];
  const eras=["1103","1209","1402"];
  const icons={
    find:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
    undo:'<path d="m8 4-6 6 6 6M3 10h11a7 7 0 0 1 7 7v2"/>',
    reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
    arrow:'<path d="m9 5 7 7-7 7"/>',
    end:'<path d="M4 5v14l11-7zM19 5v14"/>',
    book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
    stack:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    pen:'<path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4"/>',
    badge:'<path d="M3 9V3h6m6 18h6v-6M21 9V3h-6M3 15v6h6M7 12h10m-3-3 3 3-3 3m-4-6-3 3 3 3"/>'
  };
  const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
  const num=v=>v==null?"？":String(v);
  const link=(name,text)=> {
    const href=cards.href(name);
    return href ? `<a href="${esc(href)}" data-sim-link>${esc(text||name)}${icon("arrow")}</a>` : "";
  };
  const image=card=>card?.img ? `<img src="${esc(card.thumb || card.img)}" alt="" loading="lazy" decoding="async">` : "";
  const amount=(name,label,value=0,min=0,max=999999)=>`<label class="ss-field">${esc(label)}
    <input name="${name}" type="text" inputmode="numeric" autocomplete="off" required maxlength="7" data-min="${min}" data-max="${max}" value="${value??""}"></label>`;
  const group=(name,label,opts,current)=>`<fieldset><legend>${label}</legend><div class="ss-options">${opts.map(([v,text],i)=>
    `<label><input type="radio" name="${name}" value="${v}" ${(current==null?!i:current===v)?"checked":""}><span>${text}</span></label>`).join("")}</div></fieldset>`;
  const inputs={
    monsters:["自分フィールドの表側モンスター数",1,1,5],
    spells:["自分の魔法・罠の数（このカードを含む）",1,1,6],
    material:["エクシーズ素材の数",2,0,99],
    opponent:["戦闘相手の攻撃力",1900,0,999999],
    sent:["墓地へ送った枚数",3,1,3],
    total:["レベル２以下のモンスターの合計攻撃力",null,0,999999]
  };
  const nano={name:"ナノブレイカー",atk:1600,def:1800};
  const examples=[
    {label:"《銀幕の鏡壁》→《ゲイル》",detail:"《青眼の白龍》の攻撃力を固定してから再び半減",target:"青眼の白龍",steps:[{key:"mirror"},{key:"gale"}]},
    {label:"《巨大化》→《収縮》",detail:"元々の攻撃力1600で、先に倍にする場合",target:nano,steps:[{key:"mega",value:"less"},{key:"shrink"}]},
    {label:"《収縮》→《巨大化》",detail:"元々の攻撃力1600で、先に半分にする場合",target:nano,steps:[{key:"shrink"},{key:"mega",value:"less"}]},
    {label:"《聖杯》→《ゲイル》→《収縮》",detail:"環境を切り替えて結果を比較",target:"青眼の白龍",steps:[{key:"chalice"},{key:"gale"},{key:"shrink"}]},
    {label:"攻撃力０に《オネスト》",detail:"《神聖なる球体》と《禁じられた聖槍》",target:"神聖なる球体",steps:[{key:"lance"},{key:"honest",value:1900}]},
    {label:"《ゲイル》適用後の装備破壊",detail:"《団結の力》で２体分強化",target:"サイバー・ドラゴン",steps:[{key:"united",value:2},{key:"gale"},{key:"break",ref:1}]}
  ];
  let target,era,events=[],tab="quick",result,host,dialog,drawer,submit;
  const $=q=>host.querySelector(q);
  // 画像を保存していないオフライン時も、名称と数値で選択できる。
  function unavailableImage(e) {
    const img=e.target;
    if (img.tagName!=="IMG") return;
    if (img.closest(".ss-art,.ss-face")) img.outerHTML=icon("badge");
    else img.remove();
  }
  function show(root) {
    host=root;
    drawer=root.closest(".site-menu__drawer");
    era??=environmentMode==="1402-only"?"1402":environmentMode.startsWith("1209")?"1209":"1103";
    host.innerHTML=`<div class="ss-bar">
      <strong>${icon("badge")}収縮ちゃん</strong>
      <div class="ss-segs" role="group" aria-label="裁定の適用環境">${eras.map(v=>`<button data-era="${v}">${v}</button>`).join("")}</div></div>
      <div id="ssStart"></div>
      <div id="ssWork" hidden>
      <div class="ss-main">
        <section aria-label="計算対象と現在の攻守"><div id="ssBoard"></div>
          <div class="ss-actions">
            <button data-act="undo">${icon("undo")}１つ戻す</button>
            <button data-act="turn">${icon("end")}ターン終了</button>
            <button data-act="reset">${icon("reset")}リセット</button>
          </div>
          <div id="ssStatus"></div>
        </section>
        <section class="ss-controls" aria-labelledby="ssAdd">
          <div class="ss-head"><h3 id="ssAdd">効果を適用</h3><button data-act="all">${icon("find")}対応カード</button></div>
          <div class="ss-tabs" role="group" aria-label="操作の種類">
            <button data-tab="quick">よく使うカード</button><button data-tab="generic">汎用効果</button>
          </div><div id="ssPad"></div>
        </section>
      </div>
      <section id="ssLog" aria-label="計算履歴"></section>
      <div class="ss-assist"><button data-act="examples">${icon("stack")}裁定例を試す</button>
        <button data-act="help">${icon("book")}使い方・計算根拠</button></div>
      </div>
      <dialog id="ssDialog" aria-labelledby="ssPrompt"></dialog>`;
    dialog=$("#ssDialog");
    dialog.addEventListener("click",e=>{
      if (e.target!==dialog) return;
      const box=dialog.getBoundingClientRect();
      if (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) dialog.close();
    });
    dialog.addEventListener("keydown",e=>e.stopPropagation());
    dialog.addEventListener("submit",formSubmit);
    host.addEventListener("click",click);
    host.addEventListener("error",unavailableImage,true);
    if (!target) {
      $(".ss-segs").hidden=true;
      choose(true);
    } else render();
  }

  function padButton(key,wide=false) {
    const p=effects[key];
    if (p.generic) return `<button data-effect="${key}" class="ss-custom"><b>${p.hint}</b>${p.name}</button>`;
    const card=cards.get(p.name);
    return `<button type="button" class="ss-effect ss-${card?.type}" data-effect="${key}" aria-label="${p.name}　${p.hint}" title="${p.name}　${p.hint}">
      <span class="ss-art">${image(card)}</span>
      <span>${esc(wide?p.name:p.short||p.name)}${wide?`<small>${p.hint}</small>`:""}</span></button>`;
  }
  function pad() {
    if ($("#ssPad").dataset.tabView===tab) return;
    $("#ssPad").dataset.tabView=tab;
    host.querySelectorAll("[data-tab]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.tab===tab));
    const generic=tab==="generic";
    $("#ssPad").className=generic?"ss-generic":"ss-quick";
    $("#ssPad").innerHTML=(generic?Object.keys(effects).filter(k=>effects[k].generic):quick).map(k=>padButton(k)).join("");
  }
  function stat(axis) {
    const {current:c,destroyed}=result;
    const a=axis==="atk";
    const unit=a?c.a:c.d;
    return `<div class="ss-stat ${axis}"><span>${a?"ATK":"DEF"}<small>${a?"攻撃力":"守備力"}</small></span>
      <b class="${num(c[axis]).length>5?"ss-large":""}">${destroyed?"—":c[axis]}</b>
      <small>元々 ${c.base[axis]}${!destroyed&&unit.raw<0?`<em>計算上 ${unit.raw}</em>`:""}</small></div>`;
  }
  function render() {
    if ($("#ssWork").hidden) {
      $("#ssStart").replaceChildren();
      $("#ssStart").hidden=true;
      $("#ssWork").hidden=false;
      $(".ss-segs").hidden=false;
    }
    result=run(target,era,events);
    const {current:c,destroyed,parts,rows}=result;
    const last=rows.at(-1);
    const count=parts.find(p=>p.key==="counter");
    host.querySelectorAll("[data-era]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.era===era));
    $("#ssBoard").innerHTML=`<div class="ss-board">
      <div class="ss-face">${image(target)||icon("pen")}</div>
      <div class="ss-data"><button class="ss-choose" data-act="choose"><span>${esc(target.name)}</span>${icon("find")}</button>
        <div class="ss-stats" aria-live="polite" aria-atomic="true">${stat("atk")}${stat("def")}</div></div>
      <div class="ss-target"><button data-act="choose">${icon("find")}モンスター検索</button>
        <button data-act="manual">${icon("pen")}手入力</button>${count&&!destroyed?`<button data-ref="0" data-act="adjust">${count.name} ${count.value}</button>`:""}</div>
      </div>`;
    $('[data-act="undo"]').disabled=!last;
    $('[data-act="turn"]').disabled=!last || destroyed || last.key==="end";
    const states=[destroyed?"エンドフェイズに破壊":null, c.negated?"効果無効":null,c.lance?"魔法・罠を受けない":null,
      !destroyed&&pending()?"エンドフェイズに破壊予定":null].filter(Boolean);
    const live=parts.filter(p=>p.id && !p.ended && (p.aura||p.equip||p.turn||p.generic||p.self));
    $("#ssStatus").innerHTML=`${states.length?`<div class="ss-flags">${states.map(v=>`<span>${v}</span>`).join("")}</div>`:""}
      <div class="ss-current" role="status">${last?`<b>${esc(last.label)}${last.skipped?"（適用なし）":""}</b> ${esc(last.note)}`:
      "効果を解決する順にカードをタップしてください。適用条件はご自身で確認してください。"}</div>
      ${!destroyed && live.length?`<button class="ss-active" data-act="active">${icon("stack")}効果の変更・解除（${live.length}）${icon("arrow")}</button>`:""}`;
    $(".ss-controls").hidden=destroyed;
    pad();
    log();
  }
  function pending() {
    return result.parts.some(p=>p.key==="limiter"&&!p.ended);
  }
  function log() {
    const {current:c,rows,initial,destroyed}=result;
    const calc=(unit,axis)=>{
      const simple=unit.expr===String(unit.raw)||unit.expr===`${unit.raw}（固定）`;
      return `<div>${axis}　${esc(unit.expr)}${simple?"":" ＝ "+unit.raw}${unit.raw<0?" → 0":""}</div>`;
    };
    const values=s=>`<span class="ss-values"><i>${s.atk}</i> / <i>${s.def}</i></span>`;
    $("#ssLog").innerHTML=`<div class="ss-head"><h3>計算履歴 <small>${rows.length}</small></h3>${link(target,"対象のカード情報")}</div>
      ${!destroyed&&rows.length?`<div class="ss-math">${calc(c.a,"攻")}${calc(c.d,"守")}</div>`:""}
      <div class="ss-start">開始時 ${values(initial)}</div>
      ${rows.map(r=>`<details class="ss-row" ${r===rows.at(-1)?"open":""}>
        <summary><span class="ss-step">${r.id}</span>${esc(r.label)}
        ${r.destroyed?"破壊":values(r.after)}${icon("arrow")}</summary>
        <div class="ss-explain">${esc(r.note)}
          ${r.after.a.raw<0?`<div>計算上の攻撃力は ${r.after.a.raw}。参照する攻撃力は０です。</div>`:""}
          ${r.after.d.raw<0?`<div>計算上の守備力は ${r.after.d.raw}。参照する守備力は０です。</div>`:""}
          <div>${link(r.link,"計算根拠を見る")}${["gale","garden","limiter","shrink"].includes(r.key)?link(rules.fix,"固定の解説"):""}</div>
        </div></details>`).join("")}`;
  }
  function apply(event) {
    if (result.destroyed) return;
    events.push(event);
    dialog.close();
    render();
    if ($("#ssBoard").getBoundingClientRect().bottom<120) drawer.scrollTop=0;
  }
  function replaceTarget(card,steps=[]) {
    target=card;events=steps.slice();dialog.close();drawer.scrollTop=0;
    tab="quick";
    render();
  }
  function panel(title,body,action=null,button="適用する") {
    submit=action;
    dialog.innerHTML=`<div class="ss-dialog-head"><h3 id="ssPrompt">${esc(title)}</h3>
      <button data-act="cancel" aria-label="閉じる">${icon("close")}</button></div>
      <form novalidate>${body}<div id="ssError" role="alert"></div>
        ${action?`<button class="ss-apply" type="submit">${button}</button>`:""}</form>`;
    dialog.querySelectorAll("button:not([type])").forEach(b=>b.type="button");
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
    const input=dialog.querySelector('input:not([type="radio"])');
    if (input) {
      input.focus({preventScroll:true});
      input.select();
      input.onfocus=()=>input.select();
    } else dialog.querySelector("button").focus({preventScroll:true});
  }
  function formSubmit(e) {
    e.preventDefault();
    if (!submit) return;
    const data=Object.fromEntries(new FormData(e.target));
    for (const el of e.target.querySelectorAll("input[data-min]")) {
      const raw=el.value.normalize("NFKC").trim();
      const n=Number(raw);
      if (!/^\d+$/.test(raw)||n<Number(el.dataset.min)||n>Number(el.dataset.max)) {
        $("#ssError").textContent=`${el.dataset.min}～${el.dataset.max}の整数を入力してください。`;
        el.focus();return;
      }
      data[el.name]=n;
    }
    submit(data);
  }
  const replacing=()=>events.length?'<div class="ss-warning">計算するモンスターを変更すると、今の計算履歴が消えます。</div>':"";
  function choose(start=false) {
    const field=`<input id="ssQuery" type="search" placeholder="カード名・読み・通称" aria-label="モンスター検索" aria-controls="ssResults" autocomplete="off" enterkeyhint="search">`;
    const results='<div id="ssResults"></div>';
    if (start) {
      $("#ssStart").innerHTML=`<label for="ssQuery">モンスター検索</label>
        <div class="ss-search"><div>${icon("find")}${field}</div>
        <button type="button" data-act="manual" aria-label="攻撃力・守備力を手入力">${icon("pen")}手入力</button></div>${results}`;
    } else {
      panel("モンスターを検索",`${field}
        <button data-act="manual" class="ss-text">${icon("pen")}攻守を手入力する</button>${replacing()}${results}`);
    }
    const input=$("#ssQuery"), list=$("#ssResults");
    function search() {
      if (!input.value.trim()) { list.replaceChildren(); return; }
      const choices=cards.search(input.value,40);
      list.innerHTML=choices.map(c=>`<button type="button" data-target="${esc(c.name)}">${image(c)}
        <span>${esc(c.name)}<small><span>${esc(c.attribute)}　${esc(c.race)}</span>　<span>攻 ${num(c.atk)} / 守 ${num(c.def)}</span></small></span>${icon("arrow")}</button>`).join("")
        || '<p role="status">モンスターが見つかりません。攻守を手入力できます。</p>';
    }
    input.oninput=search;
    input.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();list.querySelector("button")?.click();}};
  }
  function manual(card) {
    const c=card||{name:"手入力",atk:result?.current.base.atk??null,def:result?.current.base.def??null};
    panel(card?card.name:"攻撃力・守備力を手入力",`<div class="ss-note">${card?"「？」を含むカードです。適用する元々の数値を指定してください。個別の決定方法は自動判定しません。":"効果を適用する前の、元々の数値を入力してください。"}</div>
      <div class="ss-pair">${amount("atk","攻撃力",c.atk)}${amount("def","守備力",c.def)}</div>${replacing()}`,
      data=>replaceTarget({...c,...data}),"この数値で始める");
  }
  function selectTarget(name) {
    const c=cards.get(name), info=special[name];
    if (!info) return c.atk==null||c.def==null?manual(c):replaceTarget(c);
    const bar=name==="神獣王バルバロス";
    panel(name,(bar?group("count","召喚方法",[["0","通常（3000）"],["1","妥協召喚（1900）"]]):
      amount("count",info.label,info.initial,info.min,info.max))+replacing(),
      data=>replaceTarget({...c,count:Number(data.count),
        atk:name==="キメラテック・フォートレス・ドラゴン"?1000*data.count:c.atk??0,def:c.def??0}),"この条件で始める");
  }

  function allCards() {
    panel("対応カードを検索",`<input id="ssQuery" type="search" aria-label="効果を検索" placeholder="カード名・略称で検索" autocomplete="off">
      <div id="ssMatches"></div>`);
    function search() {
      const tokens=searchTokens($("#ssQuery").value);
      const names=Object.keys(effects).filter(key=>{
        const p=effects[key];
        if (p.generic) return false;
        const item=findCard(p.name);
        const values=[p.name,p.short,p.hint,...(item?cardSearchReadings(item):[]),...(item?.aliases||[])].filter(Boolean).map(normalize);
        return tokens.every(t=>values.some(s=>s.includes(t)));
      });
      $("#ssMatches").innerHTML=names.map(k=>padButton(k,true)).join("") ||
        '<div class="ss-note">この効果には対応していません。「汎用効果」で数値を指定できます。</div><button type="button" class="ss-text" data-act="generic">汎用効果を開く</button>';
    }
    $("#ssQuery").oninput=search;
    search();
  }
  function condition(key) {
    const test=target.target;
    if (key==="limiter" && test && target.race!=="機械族") return "自分の機械族モンスターに適用します。";
    if (key==="honest" && test && target.attribute!=="光属性") return "戦闘を行う自分の光属性モンスターに適用します。";
    if (key==="kalut" && test && !/^BF-/i.test(target.name.normalize("NFKC"))) return "戦闘を行う自分の「ＢＦ」モンスターに適用します。";
    if (key==="tenki" && test && target.race!=="獣戦士族") return "自分の獣戦士族モンスターに適用します。";
    if (key==="valley" && test && !target.name.includes("墓守")) return "「墓守」モンスターに適用します。";
    if (effects[key].self && test && effects[key].name!==target.name) return "この効果で攻撃力が上がるのは、発動したモンスター自身です。";
    return "";
  }
  function effect(key,prior) {
    const p=effects[key], type=p.input, warning=prior?"":condition(key);
    const done=data=>apply(prior?{key:"adjust",ref:prior.id,value:data.value}:{key,...data});
    if (!type && !warning) return done({});
    let form=warning?`<div class="ss-warning">${warning}現在のカード情報と異なります。条件を満たす場合のみ適用してください。</div>`:"";
    if (!p.generic) form+=`<div class="ss-note">${p.hint}</div>`;
    if (type==="attacker") {
      const extra=result.parts.some(p=>p.key==="mirror" && !p.ended);
      const text=extra ? "同じ１枚なら再攻撃しても半減は１回だけです。別の《銀幕の鏡壁》も適用すると、それぞれ１回ずつ半減します。"
        : "このモンスターが攻撃を宣言した場合に適用します。攻撃終了後も半減は続きます。鏡壁が場を離れたときや、このモンスターが裏側表示になったときは「効果の変更・解除」で終了してください。";
      return panel(p.name,`<div class="ss-note">${text}</div>`,()=>done({}),extra?"別の１枚を適用する":"攻撃モンスターに適用する");
    } else if (type==="lp") {
      form+=group("value","《巨大化》を使う側のライフポイント",
        [["less","相手より少ない（倍）"],["more","相手より多い（半分）"],["equal","同じ（変化なし）"]],prior?.value);
    } else if (inputs[type]) {
      const [label,v,min,max]=inputs[type];
      form+=amount("value",label,prior?.value??v,min,max);
      if (type==="spells") form+='<div class="ss-note">裏側表示・フィールド魔法を含みます。枚数が変わったら「効果の変更・解除」で指定してください。</div>';
      if (type==="opponent") form+='<div class="ss-note">効果処理時の攻撃力を入力します。相手の攻撃力が０の場合は発動できません。</div>';
    } else if (p.generic) {
      if (["amount","scope"].includes(type)) form+=group("scope","対象の数値",[["atk","攻撃力"],["def","守備力"],["both","両方"]]);
      if (type==="amount") form+=amount("value",["plus","minus"].includes(key)?"増減する数値":"設定する数値",null);
      if (type==="swap") form+=group("mode","入れ替える数値",[["current","現在の攻守"],["original","元々の攻守"]]);
      const add=key==="plus"||key==="minus";
      const choices=add?[["turn","ターン中"],["continuous","継続して増減"],["own","自身の永続効果"],["self","自身だけの発動効果"]]:
        [["keep","解除するまで"],["turn","ターン中"]];
      form+=group("duration","適用の種類",choices);
      if (add) form+='<div class="ss-note">「ターン中」は《突進》と同じ再計算です。自身だけの発動効果は無効化で失われます。</div>';
    }
    panel(p.name,form,data=>{
      if (key==="swap") data.original=data.mode==="original";
      done(data);
    },prior?"変更する":warning?"条件を満たすものとして適用":"適用する");
  }
  function activePanel() {
    const c=result.current;
    const visible=result.parts.filter(p=>p.id && !p.ended && (p.equip||p.aura||p.turn||p.generic||p.self));
    panel("効果の変更・解除",`<div class="ss-note">条件が変わったときや、装備が外れたときに使います。入力ミスは「１つ戻す」で取り消せます。</div>`+
      visible.map(p=>{
        const action=(key,title)=>`<button data-act="${key}" data-ref="${p.id}">${title}</button>`;
        const adjust=p.per && !p.self || p.key==="mega";
        const on=c.a.used.includes(p.id)||c.d.used.includes(p.id)||c.a.anchor===p.id||c.d.anchor===p.id;
        const state=p.disabled?"無効":p.paused||(p.amount!=null&&!on?"増減は反映されていません":"適用中");
        const val=p.key==="mega"?{less:"倍",more:"半分",equal:"同じ"}[p.value]:
          p.per ? `${p.value} × ${p.per}` : "";
        return `<div class="ss-live"><b>${p.id}　${esc(p.name)}</b>
          <small>${state}　${val}</small>
          <div>${adjust?action("adjust",p.key==="mega"?"ライフ差を変更":"数を変更"):""}
          ${p.equip||p.aura?action("toggle",p.disabled?"無効を解除":"無効化"):""}
          ${p.key==="limiter"?"エンドフェイズの破壊は残ります。":p.equip?action("break","装備を破壊"):action("remove","適用終了")}</div></div>`;
      }).join(""));
  }
  function click(e) {
    const b=e.target.closest("button");
    if (!b||b.disabled||b.type==="submit"&&b.form) return;
    const data=b.dataset, ref=Number(data.ref);
    if (data.era) {era=data.era;render();return;}
    if (data.tab) {tab=data.tab;pad();return;}
    if (data.target) return selectTarget(data.target);
    if (data.effect) return effect(data.effect);
    if (data.example!=null) {
      const ex=examples[Number(data.example)];
      return replaceTarget(typeof ex.target==="string"?cards.get(ex.target):ex.target,ex.steps);
    }
    switch(data.act) {
      case "choose":return choose();
      case "manual":return manual();
      case "cancel":return dialog.close();
      case "generic":dialog.close();tab="generic";pad();return;
      case "all":return allCards();
      case "active":return activePanel();
      case "adjust":{
        const part=result.parts.find(p=>p.id===ref);
        if (part.key!=="counter") return effect(part.key,part);
        const m=special[target.name];
        return panel(m.label,amount("value",m.label,part.value,m.min,m.max),
          ({value})=>apply({key:"adjust",value,ref}),"変更する");
      }
      case "toggle":case "break":case "remove":return apply({key:data.act,ref});
      case "undo":events.pop();return render();
      case "turn":
        if (!pending()) return apply({key:"end"});
        return panel("エンドフェイズ",group("survival","《リミッター解除》の破壊処理",
          [["destroy","破壊される"],["survive","他の効果で破壊を免れる"]]),
          d=>apply({key:"end",survives:d.survival==="survive"}),"ターンを終了する");
      case "reset":
        return panel("計算をリセット",'<div class="ss-note">計算履歴を消去します。環境はそのまま引き継ぎます。</div>'+
          '<button data-act="restart" class="ss-text">最初のモンスター検索に戻る</button>',
          ()=>replaceTarget(target),"このモンスターでやり直す");
      case "restart":
        target=result=null;
        events=[];
        tab="quick";
        dialog.close();
        drawer.scrollTop=0;
        show(host);
        return;
      case "examples":
        return panel("裁定例を試す",replacing()+examples.map((item,i)=>`<button class="ss-example" data-example="${i}"><span>${item.label}<small>${item.detail}</small></span>${icon("arrow")}</button>`).join(""));
      case "help":
        return panel("使い方・計算根拠",`<div class="ss-help">
          <h4>１体の攻撃力・守備力を計算</h4>
          <p>モンスターを検索するか、元々の攻撃力・守備力を手入力します。効果を解決する順にカードをタップしてください。発動条件を満たすか、対象に取れるか、いつ適用するかはご自身で確認してください。</p>
          <p>選択したモンスター自身の効果も、必要に応じて「対応カード」や「汎用効果」から追加します。手札や素材の数などを最初に指定した効果は、自動で計算に含めます。</p>
          <p>環境を切り替えると、同じ履歴で再計算します。その環境で各カードを使えるかどうかは判定しません。</p>
          <h4>効果が外れたとき</h4><p>装備の破壊や効果の適用終了は「効果の変更・解除」で記録します。計算履歴の最後の操作は「１つ戻す」で取り消せます。</p>
          <p>「汎用効果」では、指定した数値や計算方法で攻撃力・守備力を計算します。個別の裁定や盤面の変化は自動で判定しません。半分にしたときの端数は<a href="https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=11530&amp;ope=5&amp;request_locale=ja" target="_blank" rel="noopener noreferrer">公式データベース</a>に従い四捨五入します。</p>
          <h4>《銀幕の鏡壁》の計算</h4>
          <p>このサイトの３環境の裁定に沿って、装備や固定値を含めて最後に攻撃力を半減します。再攻撃で同じ１枚を追加する必要はありません。維持コストは計算しません。</p>
          <h4>本サイトの関連項目</h4>${[rules.add,rules.fix,rules.self,"収縮","巨大化","銀幕の鏡壁"].map(n=>link(n)).join("")}</div>`);
    }
  }
  return {show};
})();
