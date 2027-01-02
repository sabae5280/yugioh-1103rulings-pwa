// 「収縮ちゃん」個別計算。効果を選択した順で攻守と適用履歴を更新する。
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
    const href=name && cards.href(name);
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
  const {battleEffects,gunner,avatar,roles}=window.ShrinkEngine;
  const rhino="TG ラッシュ・ライノ", jane="ライトロード・パラディン ジェイン", cipher="サイファー・スカウター", junk="ジャンク・ウォリアー";
  const featured=[[gunner,"カードガンナー"],[avatar,"邪神アバター"],[rhino,"ラッシュ・ライノ"]];
  const sessions=new Map();
  let role="attack", warrior=false, split=false;
  const swords='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l4 1 12 13-2 2L4 7zM15 21l6-6m-3 3 4 4M9 15l-3 4-2-2 3-4m6-6 4-3 4-1-1 4-4 3M3 15l6 6m-3-3-4 4"/></svg>';
  function swapDemo(name){
    if(name===target?.name){dialog.close();return;}
    if(target)sessions.set(target.name,{target,role,warrior,events,split,defending,alien,enemy});
    const saved=sessions.get(name);
    if(!saved) return selectTarget(name);
    ({target,role,warrior,events,split,defending,alien,enemy}=saved);
    tab="quick";fightOpen=showHistory=false;dialog.close();render();
  }
  function shortcutBar(){
    return '<div id="ssShort">'+featured.map(([n,label])=>`<button data-demo="${n}" aria-label="${n}"><span class="ss-art">${image(cards.get(n))}</span><span>${label}</span></button>`).join('')+'</div>';
  }
  function monsterEffect(c){
    const key=target.name, ability=battleEffects[key];
    const title=(name,sub="")=>`<div class="sx-title"><b>${name}</b><span>${sub}</span></div>`;
    if(key===gunner){
      if(c.sent){
        const boost=result.parts.find(p=>p.key==="gunner" && !p.ended);
        const state=c.waiting?"解決待ち":boost&&c.a.used.includes(boost.id)?"攻 ＋"+(500*c.sent):boost?"適用済み":"上昇分なし";
        return title("墓地へ "+c.sent+"枚",state)+
          (c.waiting?`<button class="sx-primary" data-act="resolve">効果を解決${icon("arrow")}</button>`:"");
      }
      if(c.battle)return "";
      return title("墓地へ送る枚数","１ターンに１度")+
        `<div class="sx-row sx-mill">${[1,2,3].map(n=>`<button data-send="${n}" ${c.battle?"disabled":""}>${n}枚<small>＋${500*n}</small></button>`).join('')}</div>
         <label class="sx-check"><input type="checkbox" data-split ${split?"checked":""} ${c.battle?"disabled":""}>コストと解決を分ける</label>
         ${c.battle?"<p>ダメージステップ中は発動できません。</p>":c.negated?"<p>効果無効中。コストは支払いますが攻撃力は上がりません。</p>":""}`;
    }
    if(key===avatar){
      const roots=result.parts.filter(p=>p.op==="dread"&&!p.ended);const max=Math.max(0,...c.others,...roots.map(p=>p.x));
      return title("他のモンスターの攻撃力","最高 "+max)+
        `<div class="sx-row sx-fieldset">${[1800,2500,3000].map(n=>`<button data-atk="${n}" ${c.others.length===9?"disabled":""}>${n}</button>`).join("")}<button data-act="add-other" ${c.others.length===9?"disabled":""}>手入力</button></div>
         <div class="sx-others">${c.others.map((v,i)=>`<span class="${v===max?"sx-max":""}"><button data-change="${i}" aria-label="攻撃力${v}を変更">${v}${icon("pen")}</button><button data-remove="${i}" aria-label="攻撃力${v}を除く">${icon("close")}</button></span>`).join("")}</div>
         <p class="sx-hint">${c.negated?"効果無効中":roots.length?"適用順は「効果の変更・解除」で変更":"《邪神アバター》を除く最高値 ＋100"}</p>`;
    }
    if(ability)return "";
    if(key===junk)return title("シンクロ召喚時","自身の効果")+`<button data-effect="junk" ${c.battle||result.parts.some(p=>p.key==="junk")?"disabled":""}>レベル２以下の合計攻撃力を入力</button>`;
    if(special[key])return "";
    const rule=byName.get(key);
    if(rule?.personal)return ownPanel(rule,c);
    if(rule)return '<p>'+esc(rule.hint)+'</p><button data-act="this-card">このカードの効果を見る</button>';
    if(target.kind==="通常"||target.kind==="トークン")return "";
    return '<button data-act="generic">汎用効果で入力</button>';
  }
  let fightOpen=false,showHistory=false;
  const phaseNames={1:"計算前",3:"計算時",4:"計算後"};
  function phaseControls(c){
    const b=c.battle;
    if(!b) return `<div class="sx-row sx-roles" role="group" aria-label="戦闘条件">${[["attack","攻撃する"],["direct","直接攻撃"],["receive","攻撃を受ける"]].map(([k,n])=>`<button data-role="${k}" aria-pressed="${k===role}">${n}</button>`).join("")}</div>
      ${target.name===cipher&&role!=="direct"?`<label class="sx-check"><input type="checkbox" data-warrior ${warrior?"checked":""}>戦闘相手は戦士族</label>`:""}
      ${extraBattle()}<button class="sx-primary" data-act="enter" ${c.waiting?"disabled":""}>ダメージステップ開始${icon("arrow")}</button>`;
    const {phase}=b;
    const steps=[[1,"①② 計算前"],[3,"③ 計算時"],[4,"④〜⑥ 計算後"]];
    return `<div class="sx-steps" aria-label="${roles[b.role]}">${steps.map(([n,t])=>`<span ${phase===n?'aria-current="step"':""}>${t}</span>`).join("")}</div>
      <div class="sx-row">${phase===4?"":`<button class="sx-primary" data-act="${phase===1?"calculate":"after"}">${phase===1?"計算時へ":"計算後へ"}${icon("arrow")}</button>`}
      <button class="${phase===4?"sx-primary":""}" data-act="exit">${phase===4?"ダメージステップ終了":"終了"}</button></div>`;
  }
  function locked(key,c){
    if(key==="gunner")return target.name!==gunner || !!c.battle || c.sent>0;
    if(key==="junk")return target.name!==junk || !!c.battle || result.rows.some(r=>r.key==="junk");
    if(effects[key]?.op&&effects[key].op!=='legacy')return c.waiting||!permitted(effects[key],c.battle,modeOf(effects[key],target,c.battle));
    if(c.waiting)return !["drain","chalice","lance","shrink","negate","rush","limiter"].includes(key);
    const b=c.battle;
    if(!b||effects[key].generic)return false;
    if(key==="honest" || key==="kalut")return b.phase>3||b.role==="direct";
    return b.phase!==1 || !["shrink","rush","chalice","lance","limiter","mirror"].includes(key) || (key==="mirror" && b.role==="receive");
  }
  function renderBattle(){
    const c=result.current,b=c.battle;
    $("#sxSticky button").innerHTML=`<span>${esc(target.name)}</span><b>ATK ${result.destroyed?"—":c.atk}</b><b>DEF ${result.destroyed?"—":c.def}</b>↑`;
    const choice=$("#ssOwn");
    choice.innerHTML=result.destroyed?"":monsterEffect(c);
    choice.hidden=!choice.innerHTML;
    const setup=!result.destroyed&&!c.waiting&&(b||fightOpen);
    $("#ssFight").disabled=!!(c.waiting||result.destroyed);
    $("#ssFight").setAttribute("aria-expanded",String(!!setup));
    $("#ssFight").innerHTML=swords+(b?"戦闘条件":fightOpen?"条件を閉じる":"ダメステ");
    $("#ssApply").innerHTML=icon("find")+(b?phaseNames[b.phase]+"の効果を追加":"効果を追加");
    const battle=$("#ssBattle");
    battle.hidden=!setup;
    battle.innerHTML=setup?phaseControls(c):"";
    $("#ssBoard .ss-board").classList.toggle('sx-in',!!b);
    const hasQuick=quick.some(k=>!locked(k,c));
    const tabs=$(".ss-tabs");
    tabs.hidden=!hasQuick;
    if(!hasQuick&&tab==="quick"){tab="auto";pad();}
    if(hasQuick&&tab==="auto"){tab="quick";pad();}
    let visible=0;
    for(const el of host.querySelectorAll('#ssPad [data-effect]')){
      el.hidden=el.disabled=locked(el.dataset.effect,c);
      if(!el.hidden)visible++;
    }
    $("#ssPad").hidden=!visible;

    if(c.waiting)$('[data-act="turn"]').disabled=true;
  }
  function fieldDialog(index){
    const values=result.current.others.slice();
    panel(index===undefined?"モンスターを追加":"攻撃力の変更",amount("value","現在の攻撃力",index===undefined?null:values[index],0,999999)+
      '<div class="ss-note">《邪神アバター》以外の表側表示モンスターの数値を入力してください。</div>',
      d=>{values[index??values.length]=d.value;apply({key:"field",others:values})},index===undefined?"追加する":"変更する");
  }

  const {library,byName,byIndex,options,fields,modeOf,whyBlocked,permitted}=window.ShrinkEngine;
  let defending=false,alien=false,enemy=2000;
  function eraNote(key){
    const entry=byIndex.get(effects[key]?.i);
    const q=entry?.cases?.[0];
    const a=q?.answers.find(a=>a.environments.includes(era));
    if(!a)return '';
    return '<details class="era-note"><summary>'+era+'の関連Q&amp;A　'+esc(entry.name)+'</summary><b>'+esc(q.question)+'</b><p>'+esc(a.answer.split('[[')[0].trim())+'</p></details>';
  }
  function compare(){
    if(!events.length||result.destroyed)return '';
    const calcs=eras.map(v=>v===era?result.current:run(target,v,events).current);
    const diff=new Set(calcs.map(c=>c.atk+'/'+c.def)).size>1;
    const garden=events.some(e=>e.key==='garden'&&e.status==='gone');
    const specialCase=events.some(e=>e.key==='c45'&&e.mode!=='other')&&events.some(e=>e.key==='shrink');
    return '<details id="ssTriple"><summary>３環境を比較 <small>'+(diff||garden?'裁定差あり':'同じ結果')+'</small></summary><div>'+eras.map((v,i)=>'<button data-era="'+v+'" aria-pressed="'+(v===era)+'">'+v+'<b>'+calcs[i].atk+' / '+calcs[i].def+'</b>'+(garden?'<small>ローズ・トークン '+(i?'１':'０')+'体</small>':'')+'</button>').join('')+'</div>'+
    (specialCase?'<p>ガイアの1103当時の回答は調整中です。ここでは《収縮》の再計算表を採用しています。</p>':'')+'<p>同じ順番で再計算。カードの使用可否は判定しません。</p></details>';
  }
  function startCard(c){
    if(c.token){
      const token=c.i===347?{...cards.get('冥府の使者カイエントークン'),count:0,atk:0,def:0}:{name:'影武者狸トークン',atk:0,def:0,kind:'トークン',img:cards.get(c.name).img};
      panel(c.name,replacing()+amount('x',...c.fields[0]),d=>{sessions.clear();replaceTarget(token,[{key:c.code,x:d.x}])},'トークンで計算する');return;
    }
    sessions.clear();selectTarget(c.name);
  }
  // 《スキルドレイン》は攻守変動カードの件数に含めず、効果無効の操作として検索できる。
  const drainRule={...effects.drain,i:"drain",type:"trap",legacy:"drain",code:"drain"};
  let effectIndex;
  function openLibrary(filter='all'){
    effectIndex??=[...library,drainRule].map(c=>{
      const card=cards.get(c.name);
      const keys=[c.name,c.hint,card?.en,effects[c.code].short,...(card?.search||[])].filter(Boolean).map(normalize);
      return {c,card,keys};
    });
    const filters=[...(result?.current.battle?[['now',phaseNames[result.current.battle.phase]]]:[]),['all','全て'],['phase','ダメステ'],['personal','自身'],['fixed','数値指定など'],['table','固定表'],['equip','装備・全体'],['spell','魔法'],['trap','罠']];
    panel('効果を検索','<div class="finder"><input type="search" id="ssEffectQuery" aria-label="効果を検索" aria-controls="ssMatches" autocomplete="off" placeholder="カード名・読み・通称"><div id="ssLibTabs">'+filters.map(([key,title])=>'<button data-filter="'+key+'">'+title+'</button>').join('')+'</div><div id="ssLibCount" role="status"></div></div><div id="ssMatches"></div>');
    const el=$('#ssEffectQuery'),list=$('#ssMatches');
    function search(){
      const tokens=searchTokens(el.value);
      const choices=effectIndex.filter(({c,keys})=>{
        if(filter==='now'){
          const b=result.current.battle;
          if(c.personal&&!c.mixed&&target.name!==c.name)return false;
          if(c.legacy?locked(c.code,result.current):whyBlocked(c,target,b,modeOf(c,target,b),result.parts,result.current))return false;
        }else if(filter!=='all'&&!c[filter]&&c.type!==filter&&!(filter==='equip'&&(c.aura||c.group||effects[c.code].equip||effects[c.code].aura)))return false;
        return tokens.every(t=>keys.some(s=>s.includes(t)));
      });
      const query=tokens.join('');
      if(query)choices.sort((a,b)=>Number(b.keys[0]===query)-Number(a.keys[0]===query));
      $('#ssLibCount').textContent=!query&&filter==='all'?'攻守変動 '+library.length+'種 ＋ 《スキルドレイン》':choices.length+'件';
      $('#ssLibTabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
      list.innerHTML=choices.map(({c,card})=>{
        const own=c.personal&&(!c.mixed||c.i===259),entry=own&&c.name!==target?.name||c.token;
        const direct=!!target&&!entry&&c.legacy&&c.i!==306;
        const label=c.token?'トークン':entry?'対象にする':!target?'使い方':c.mixed?'作用先を選択':c.personal?'自身':'適用';
        return '<button type="button" class="ss-'+c.type+'" '+(direct?'data-effect="'+c.code+'" '+(locked(c.code,result.current)?'disabled':''):'data-pick="'+c.i+'"')+'><span class="ss-art">'+image(card)+'</span><span>'+esc(c.name)+'<small>'+esc(c.hint)+'</small></span><em>'+label+'</em></button>';
      }).join('')||'<p class="ss-note">該当なし。検索語を短くするか「全て」に切り替えてください。</p>';
      dialog.scrollTop=0;
    }
    $('#ssLibTabs').onclick=e=>{if(e.target.dataset.filter){filter=e.target.dataset.filter;search()}};
    el.oninput=search;search();
  }
  function chooseRule(c){
    if(c.token)return startCard(c);
    if(!target){
      const own=c.personal&&c.type==='monster';
      return panel(c.name,'<div class="ss-note">'+esc(c.hint)+'</div>'+
        (own?'':'<p class="ss-note">先に効果を受けるモンスターを選び、「効果を検索」からこのカードを追加してください。</p>')+
        link(c.name,'カードの裁定'),
        ()=>{if(own)return startCard(c);dialog.close();drawer.scrollTop=0;$('#ssQuery').focus({preventScroll:true})},
        own?'このモンスターで計算する':'モンスターを検索');
    }
    if(c.personal&&(!c.mixed||c.i===259)&&target.name!==c.name||c.op==='auto'||c.op==='legacy'&&!c.legacy){
      if(c.name===target.name&&!special[c.name]){dialog.close();drawer.scrollTop=0;return}
      return panel(c.name,'<div class="ss-note">'+esc(c.hint)+'</div>'+replacing(),()=>startCard(c),'このモンスターで計算する');
    }
    if(c.legacy)return effect(c.legacy);
    return customPanel(c);
  }
  function customPanel(c,prior,selected){
    const state=result.current,b=state.battle;
    let mode=selected??prior?.mode??modeOf(c,target,b);
    const opts=c.untilMine?options.until:options[c.op];
    if(!mode&&opts)mode=opts[0][0];
    const otherSelf=c.mixed&&mode==='me'&&c.name!==target.name;
    const blocked=state.waiting?'《カードガンナー》の効果を先に解決してください。':prior||otherSelf?'':whyBlocked(c,target,b,mode,result.parts,state);
    let body='<div class="card-info">'+image(cards.get(c.name))+'<div>'+esc(c.hint)+'<br>'+link(c.name,'カードの裁定')+'</div></div>';
    if(opts&&!prior&&!(c.i===165&&target.name!==avatar)&&!(c.mixed&&c.i===259&&c.name!==target.name))body+=group('variant',c.mixed?'計算する側':'適用条件',opts,mode);
    if(prior&&[140,179,220,34,165].includes(c.i))body+=group('variant','適用条件',opts,mode);
    if(otherSelf)body+=replacing();
    if(blocked)body+='<div class="ss-warning">'+esc(blocked)+'</div>';
    const args=fields(c,mode);
    if(!otherSelf&&!blocked)args.forEach(([l,v,min,max],i)=>{
      let def=prior?.[i?'y':'x']??v;
      if(!prior&&c.i===110)def=target.level||0;
      if(!prior&&c.i===305&&b)def=b.opponent;
      body+=amount(i?'y':'x',l,def,min,max)
    });
    if(c.i===57)body+='<p class="ss-note">＋７００はターン中、＋３００はこの罠が表側でいる間です。解除時も別々に扱います。</p>';
    if(c.i===271)body+='<p class="ss-note">このターンに魔法を発動済みとして登録します。</p>';
    if([28,35,36,37,39,40,338,348,27,87].includes(c.i))body+='<p class="ss-note">先に効果を登録し、ダメージステップを進めてください。</p>';
    if(c.i===101)body+='<p class="ss-note">特殊召喚した時点からの回数を更新してください。</p>';
    if(c.i===57&&target.race&&target.race!=='獣戦士族')body+='<div class="ss-warning">対象は獣戦士族です。種族を変更している場合のみ適用してください。</div>';
    if(c.i===165&&target.name===c.name)body+='<div class="ss-warning">自身の効果では自身の攻守は半減しません。別の《邪神ドレッド・ルート》がいる場合に適用してください。</div>';
    if(c.i===110&&target.rank)body+='<p class="ss-warning">エクシーズモンスターにはレベルがありません。</p>';
    if(c.i===295)body+='<p class="ss-note">エクシーズ素材に使用した場合に、エクシーズモンスターが得る効果です。</p>';
    if(c.i===45&&era==='1103')body+='<p class="ss-note">1103での《収縮》との組み合わせは調整中の記録があり、再計算表を採用しています。</p>';
    if(c.i===158&&state.atk<=0)body+='<p class="ss-warning">攻撃対象の攻撃力がズムウォルトを上回る場合に適用します。</p>';
    const live=c.own||[98,135].includes(c.i)&&mode==='me';
    const existing=live&&!prior&&result.parts.find(p=>p.i===c.i&&!p.ended&&p.mode===mode);
    if(existing&&args.length)return customPanel(c,existing);
    if(existing)body+='<p class="ss-note">既に登録済みです。解除する場合は「効果の変更・解除」を開いてください。</p>';
    panel(c.name,body,blocked||existing?null:d=>{
      if(otherSelf)return startCard(c);
      if(c.i===141&&d.x%100)return $('#ssError').textContent='１００の倍数を入力してください。';
      if(c.i===305&&d.x<=state.atk)return $('#ssError').textContent='相手の攻撃力が自分より高い時に適用できます。';
      if(c.i===158&&d.x>=state.atk)return $('#ssError').textContent='ズムウォルトの攻撃力を上回る対象を選んでください。';
      apply({key:prior?'reconfigure':c.code,ref:prior?.id,mode,x:d.x,y:d.y});
    },otherSelf?'このモンスターで計算する':prior?'条件を変更する':c.op==='nitro'?'魔法発動を記録':c.i===67?'２０００ライフポイントを払ったものとして適用':'適用する');
    dialog.querySelectorAll('[name=variant]').forEach(el=>el.onchange=()=>customPanel(c,prior,el.value));
  }
  function ownPanel(c,state){
    if(!c)return '';
    const mode=modeOf(c,target,state.battle);
    const existing=result.parts.find(p=>p.i===c.i&&p.mode===mode&&p.own&&!p.ended);
    const msg=whyBlocked(c,target,state.battle,mode,result.parts,state);
    const extra=c.i===308?' 戦闘条件で相手の表示形式を選びます。':'';
    const text=existing?(existing.disabled?'無効化中':existing.paused||'適用中'):msg||'';
    return '<div class="sx-title"><b>自身の効果</b><span>'+(c.damage?'ダメステ':c.own?'永続効果':'')+'</span></div><p>'+esc(c.hint+extra)+'</p>'+
    (text?'<p class="sx-hint">'+esc(text)+'</p>':'')+
    (existing&&!fields(c,mode).length?'<button data-act="active">効果の変更・解除</button>':'<button data-pick="'+c.i+'" '+(msg&&!c.mixed?'disabled':'')+'>'+(existing?'条件を変更する':c.i===67?'２０００ライフポイントを払って発動':c.i===271?'魔法の発動を記録':c.i===259?'ランク合計／蘇生時の倍化':'効果の条件を設定')+'</button>');
  }
  function extraBattle(){
    const has=op=>result.parts.some(p=>p.op===op&&!p.ended);
    return (role==='attack'&&target.name===byIndex.get(308).name?'<label class="sx-check"><input type="checkbox" data-defending '+(defending?'checked':'')+'>攻撃対象は守備表示</label>':'')+
    (role!=='direct'&&has('alien')?'<label class="sx-check"><input type="checkbox" data-alien '+(alien?'checked':'')+'>エーリアンと戦闘</label>':'')+
    (role==='attack'&&(has('sky')||has('metal'))?amount('enemy','攻撃対象の攻撃力',enemy):'');
  }

  const nano={name:"ナノブレイカー",atk:1600,def:1800};
  const examples=[
    {label:"カードガンナーと《収縮》",detail:"３枚を墓地へ送り、元々の攻撃力から再計算",target:gunner,steps:[{key:"gunner",value:3},{key:"shrink"}]},
    {label:"邪神アバターと《銀幕の鏡壁》",detail:"他の最高攻撃力２５００。攻撃力だけを最後に半減",target:avatar,steps:[{key:"field",others:[1800,2500]},{key:"mirror"}]},
    {label:"ラッシュ・ライノと《ゲイル》",detail:"攻守の固定後に攻撃した場合",target:rhino,steps:[{key:"gale"},{key:"enter",role:"attack"}]},
    {label:"ジェインで直接攻撃",detail:"ラッシュ・ライノとの違いを確認",target:jane,steps:[{key:"enter",role:"direct"}]},
    {label:"サイファー・スカウター",detail:"戦士族からの攻撃。ダメージ計算時に攻守を判定",target:cipher,steps:[{key:"enter",role:"receive",warrior:true}]},
    {label:"ジャンク・ウォリアー",detail:"レベル２以下の合計攻撃力を指定",target:junk,steps:[]},
    {label:"《銀幕の鏡壁》→《ゲイル》",detail:"《青眼の白龍》の攻撃力を固定してから再び半減",target:"青眼の白龍",steps:[{key:"mirror"},{key:"gale"}]},
    {label:"《巨大化》→《収縮》",detail:"元々の攻撃力１６００で、先に倍にする場合",target:nano,steps:[{key:"mega",value:"less"},{key:"shrink"}]},
    {label:"《収縮》→《巨大化》",detail:"元々の攻撃力１６００で、先に半分にする場合",target:nano,steps:[{key:"shrink"},{key:"mega",value:"less"}]},
    {label:"《聖杯》→《ゲイル》→《収縮》",detail:"環境を切り替えて結果を比較",target:"青眼の白龍",steps:[{key:"chalice"},{key:"gale"},{key:"shrink"}]},
    {label:"攻撃力０に《オネスト》",detail:"《神聖なる球体》と《禁じられた聖槍》",target:"神聖なる球体",steps:[{key:"lance"},{key:"honest",value:1900}]},
    {label:"《ゲイル》適用後の装備破壊",detail:"《団結の力》で２体分強化",target:"サイバー・ドラゴン",steps:[{key:"united",value:2},{key:"gale"},{key:"break",ref:1}]}
  ];
  examples.push(
    {label:'天璇 → 収縮',detail:'暗炎星－ユウシで継続分と一時上昇を比較',target:'暗炎星－ユウシ',steps:[{key:'c57',mode:'both'},{key:'shrink'}]},
    {label:'ブリリアント → 収縮',detail:'全体強化の1103と1209の違い',target:'青眼の白龍',steps:[{key:'brilliant'},{key:'shrink'}]},
    {label:'カードガンナー → 巨大化',detail:'３枚を墓地へ送ってから倍化',target:gunner,steps:[{key:'gunner',value:3},{key:'mega',value:'less'}]},
    {label:'ブルーセイリオス → 収縮',detail:'マイナス２４００を再計算するか比較',target:'青眼の白龍',steps:[{key:'c229'},{key:'shrink'}]},
    {label:'邪神アバターとドレッド・ルート',detail:'効果の変更・解除から適用順を切り替え',target:avatar,steps:[{key:'c165',mode:'last',x:4000}]},
    {label:'太陽風帆船とスキルドレイン',detail:'無効化が解除されても元々の攻守は半分に戻りません',target:byIndex.get(201).name,steps:[{key:'c201'},{key:'drain'},{key:'toggle',ref:2}]},
    {label:'お注射天使リリー',detail:'ダメージ計算時に効果を発動してみる',target:byIndex.get(67).name,steps:[{key:'enter',role:'attack'},{key:'calculate'}]},
    {label:'古狸三太夫のトークン → 収縮',detail:'ターン終了後まで確認',target:{name:'影武者狸トークン',atk:0,def:0},steps:[{key:'c260',x:2500},{key:'shrink'},{key:'end'}]},
    {label:'ブラック・ガーデン',detail:'効果処理時にモンスターが手札に戻った場合の環境差',target:'青眼の白龍',steps:[{key:'garden',status:'gone'}]}
  );
  examples.push(
    {label:"青眼の白龍",detail:"《収縮》→《突進》",target:"青眼の白龍",steps:[{key:"shrink"},{key:"rush"}]},
    {label:"カードガンナー",detail:"発動コストで３枚を墓地へ送る → 解決",target:gunner,steps:[{key:"send",value:3},{key:"resolve"}]}
  );
  let target,era,events=[],tab="quick",result,host,dialog,drawer,submit;
  const $=q=>host.querySelector(q);
  // 画像を保存していないオフライン時も、名称と数値で選択できる。
  function unavailableImage(e) {
    const img=e.target;
    if (img.tagName!=="IMG") return;
    if (img.closest(".ss-art,.ss-face")) img.outerHTML=icon("badge");
    else img.remove();
  }
  function mountDetail(root) {
    host=root;
    drawer=root.closest(".site-menu__drawer");
    era??=environmentMode==="1402-only"?"1402":environmentMode.startsWith("1209")?"1209":"1103";
    host.innerHTML=`<div class="ss-bar">
      <strong>${icon("badge")}収縮ちゃん</strong>
      <div class="ss-segs" role="group" aria-label="裁定の適用環境">${eras.map(v=>`<button data-era="${v}">${v}</button>`).join("")}</div></div>
      <div id="ssStart"></div>
      <div id="ssWork" hidden>
        <div id="sxSticky"><button type="button" data-act="jump" hidden></button></div>
        <div id="ssBoard"></div>
        <section id="ssLog" aria-label="適用順"></section>
        <section id="ssOwn"></section>
      </div>
      <div class="ss-tools">
        <button id="ssApply" data-act="all">${icon("find")}効果を追加</button>
        <button id="ssFight" data-act="fight" aria-expanded="false" aria-controls="ssBattle">${swords}ダメステ</button>
      </div>
      <section id="ssBattle" hidden></section>
      <div id="ssExtras" hidden>
        <section class="ss-controls" aria-label="効果を適用">
          <div class="ss-tabs" role="group" aria-label="操作の種類">
            <button data-tab="quick">よく使うカード</button><button data-tab="generic">汎用効果</button>
          </div><div id="ssPad"></div>
        </section>
        <div id="ssStatus"></div>
        <div class="ss-actions">
          <button data-act="undo">${icon("undo")}１つ戻す</button>
          <button data-act="turn">${icon("end")}ターン終了</button>
          <button data-act="reset">${icon("reset")}リセット</button>
        </div>
        <div id="ssCompare"></div>
      </div>
      <div class="ss-assist"><button id="ssGuide" data-act="help">${icon("book")}使い方・計算例</button></div>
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
    host.addEventListener("change",change);
    if (drawer && window.IntersectionObserver) {
      const header=drawer.querySelector(".site-menu__header");
      let watcher;
      const watchBoard=()=>{
        const height=header?.offsetHeight || 0;
        host.style.setProperty("--ss-header",height+"px");
        watcher?.disconnect();
        watcher=new IntersectionObserver(([entry])=>{
          $("#sxSticky button").hidden=!target || !entry.boundingClientRect.height ||
            entry.isIntersecting || entry.boundingClientRect.bottom>height+1;
        },{root:drawer,rootMargin:"-"+height+"px 0px 0px 0px"});
        watcher.observe($("#ssBoard"));
      };
      watchBoard();
      if (header && window.ResizeObserver) new ResizeObserver(watchBoard).observe(header);
    }
    if(!target){choose(true);syncEra()}else render();
  }

  function change(e){
    if(e.target.hasAttribute('data-defending'))defending=e.target.checked;
    if(e.target.hasAttribute('data-alien'))alien=e.target.checked;
    if(e.target.hasAttribute('data-warrior'))warrior=e.target.checked;
    if(e.target.hasAttribute('data-split'))split=e.target.checked;
  }
  function padButton(key,wide=false) {
    const p=effects[key];
    const dim=locked(key,result.current)?"disabled":"";
    if (p.generic) return `<button ${dim} data-effect="${key}" class="ss-custom"><b>${p.hint}</b>${p.name}</button>`;
    const card=cards.get(p.name);
    return `<button type="button" ${dim} class="ss-effect ss-${card?.type}" data-effect="${key}" aria-label="${p.name}　${p.hint}" title="${p.name}　${p.hint}">
      <span class="ss-art">${image(card)}</span>
      <span>${esc(wide?p.name:p.short||p.name)}${wide?`<small>${p.hint}</small>`:""}</span></button>`;
  }
  function pad() {
    if ($("#ssPad").dataset.tabView===tab) return;
    $("#ssPad").dataset.tabView=tab;
    host.querySelectorAll("[data-tab]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.tab===tab));
    const generic=tab==="generic"||tab==="auto";
    $("#ssPad").className=generic?"ss-generic":"ss-quick";
    $("#ssPad").innerHTML=(generic?Object.keys(effects).filter(k=>effects[k].generic):quick).map(k=>padButton(k)).join("");
  }
  function stat(axis) {
    const {current:c,destroyed}=result;
    const a=axis==="atk";
    const unit=a?c.a:c.d;
    return `<div class="ss-stat ${axis}"><span>${a?"ATK":"DEF"}<small>${a?"攻撃力":"守備力"}</small></span>
      <b class="${num(c[axis]).length>5?"ss-large":""}">${destroyed?"—":c[axis]}</b>
      <small>元々 ${target.name===avatar?"？":c.base[axis]}${!destroyed&&unit.raw<0?`<em>計算上 ${unit.raw}</em>`:""}</small></div>`;
  }
  function render(previous) {
    if ($("#ssWork").hidden) {
      $("#ssStart").replaceChildren();
      $("#ssStart").hidden=true;
      $("#ssWork").hidden=false;$("#ssExtras").hidden=false;
      $(".ss-segs").hidden=false;
    }
    result=run(target,era,events);
    const {current:c,destroyed,parts,rows}=result;
    const last=rows.at(-1);
    $("#ssCompare").innerHTML=compare();
    const count=parts.find(p=>p.key==="counter");
    syncEra();
    $("#ssBoard").innerHTML=`<div class="ss-board">
      <div class="ss-face">${image(target)||icon("pen")}</div>
      <div class="ss-data"><button class="ss-choose" data-act="choose"><span>${esc(target.name)}</span>${icon("find")}</button>
        <div class="ss-stats" aria-live="polite" aria-atomic="true">${stat("atk")}${stat("def")}</div></div>
      ${count&&!destroyed?`<div class="ss-target"><button data-ref="0" data-act="adjust">${count.name} ${count.value}</button></div>`:""}
      </div>`;
    $('[data-act="undo"]').disabled=!last;
    $('[data-act="turn"]').disabled=!last || destroyed || (last.key==="end"&&!parts.some(p=>p.left>0&&!p.ended));
    const states=[destroyed?"エンドフェイズに破壊":null, c.negated?"効果無効":null,c.lance?"魔法・罠を受けない":null,
      !destroyed&&pending()?"エンドフェイズに破壊予定":null].filter(Boolean);
    const live=parts.filter(isVisible);
    $("#ssStatus").innerHTML=`${states.length?`<div class="ss-flags">${states.map(v=>`<span>${v}</span>`).join("")}</div>`:""}
      ${!destroyed&&!c.battle&&!c.waiting&&parts.some(p=>p.bp&&!p.ended)?'<button class="moreDS" data-act="bp">バトルフェイズ終了</button>':""}
      ${!destroyed && live.length?`<button class="ss-active" data-act="active">${icon("stack")}効果の変更・解除（${live.length}）${icon("arrow")}</button>`:""}`;
    $(".ss-controls").hidden=destroyed;
    $(".ss-tools [data-act=all]").disabled=destroyed;
    pad();
    renderBattle();
    log();
    animateChange(previous);
  }
  function pending() {
    return result.parts.some(p=>p.key==="limiter"&&!p.ended);
  }
  // 各操作の直後の攻守を適用順に残す。詳しい計算式は行を開いた時だけ表示する。
  function changeClass(x,y){return x===y?"":x>y?"ss-raised":"ss-lowered"}
  function log() {
    const {rows,initial}=result;
    const long=rows.length>3;
    const visible=long&&!showHistory?rows.slice(-3):rows;
    const calc=(unit,axis)=>`<div>${axis}　${esc(unit.expr)}${unit.expr===String(unit.raw)?"":" ＝ "+unit.raw}${unit.raw<0?" → 0":""}</div>`;
    const values=(s,prev=s)=>`<span class="ss-values"><i class="${changeClass(s.atk,prev.atk)}">${s.atk}</i> / <i class="${changeClass(s.def,prev.def)}">${s.def}</i></span>`;
    const labels={enter:"ダメステ開始",calculate:"ダメージ計算時",after:"ダメージ計算後",exit:"ダメステ終了"};
    if(!long)showHistory=false;
    $("#ssLog").hidden=!rows.length;
    $("#ssLog").innerHTML=rows.length?`<div class="ss-start">
      ${long?`<button data-act="history" aria-expanded="${showHistory}">${showHistory?'直近３件':'全'+rows.length+'件を表示'}</button>`:"適用順"}
      <span>${!long||showHistory?'開始時 '+values(initial):'攻撃力 / 守備力'}</span>
      </div>
      ${visible.map(r=>`<details class="ss-row">
        <summary><span class="ss-step">${r.id}</span><span class="ss-caption">${esc(labels[r.key]||r.label)}${r.skipped?"（適用なし）":""}</span>
        ${r.destroyed?"破壊":values(r.after,r.before)}${icon("arrow")}</summary>
        <div class="ss-explain">
          ${r.destroyed?"":`<div class="ss-math">${calc(r.after.a,"攻")}${calc(r.after.d,"守")}</div>`}
          ${esc(r.note)}
          ${eraNote(r.key)}<div>${link(r.link,"計算根拠を見る")}${["gale","garden","limiter","shrink"].includes(r.key)?link(rules.fix,"固定の解説"):""}</div>
        </div></details>`).join("")}`:"";
  }
  function animateChange(previous){
    if(!previous||result.destroyed)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
    for(const axis of ["atk","def"]){
      const next=result.current[axis],dir=changeClass(next,previous[axis]);
      if(!dir)continue;
      const cell=$(".ss-stat."+axis+" b"),mini=$("#sxSticky b"+(axis==="def"?"+b":""));
      for(const el of [cell,mini]){
        el.classList.add(dir);
        if(!reduced&&el.animate)el.animate([{opacity:.25,transform:"translateY("+(next>previous[axis]?"7px":"-7px")+")"},{opacity:1,transform:"translateY(0)"}],{duration:350,easing:"ease-out"});
      }
    }
  }
  function apply(event) {
    if (result.destroyed) return;
    const previous=result.current;
    if(event.key==="exit"||event.key==="end")fightOpen=false;
    events.push(event);
    dialog.close();
    render(previous);
    if ($("#ssBoard").getBoundingClientRect().bottom<160 && ($("#sxSticky button").hidden || result.destroyed || result.current.waiting)) drawer.scrollTop=0;
  }
  function replaceTarget(card,steps=[]) {
    fightOpen=!target&&fightOpen;showHistory=false;
    target=card;defending=alien=false;enemy=2000;events=steps.slice();dialog.close();drawer.scrollTop=0;
    tab="quick";role=steps.findLast(x=>x.key==="enter")?.role||"attack";
    warrior=!!steps.findLast(x=>x.key==="enter")?.warrior;split=false;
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
  const replacing=()=>events.length?'<div class="ss-warning">選び直すと履歴が消えます。</div>':"";
  function choose(start=false) {
    const field=`<input id="ssQuery" type="search" placeholder="対象モンスター" aria-label="モンスター検索" aria-controls="ssResults" autocomplete="off" enterkeyhint="search">`;
    const results='<div id="ssResults"></div>';
    if (start) {
      $("#ssStart").innerHTML=`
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
      data=>{sessions.clear();replaceTarget({...c,...data})},"この数値で始める");
  }
  function selectTarget(name) {
    const c=cards.get(name), info=special[name];
    if(!c)return manual({name,atk:null,def:null});
    if (name===avatar)return replaceTarget({...c,atk:0,def:0});
    const prof=byName.get(name);
    if(prof?.personal&&!info&&(c.atk==null||c.def==null)){
      replaceTarget({...c,atk:c.atk??0,def:c.def??0});
      return customPanel(prof);
    }
    if (!info) return c.atk==null||c.def==null?manual(c):replaceTarget(c);
    const bar=name==="神獣王バルバロス";
    panel(name,(bar?group("count","召喚方法",[["0","通常（３０００）"],["1","妥協召喚（１９００）"]]):
      amount("count",info.label,info.initial,info.min,info.max))+replacing(),
      data=>replaceTarget({...c,count:Number(data.count),
        atk:name==="キメラテック・フォートレス・ドラゴン"?1000*data.count:c.atk??0,def:c.def??0}),"この条件で始める");
  }

  function allCards(){openLibrary()}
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
    if(p.custom||p.op&&p.op!=="legacy")return customPanel(byIndex.get(p.i),prior);
    if(key==='garden')return panel(p.name,group("status","効果処理時の状態",[["field","表側で存在"],["down","裏側になった"],["gone","手札に戻った"]])+'<p class="ss-note">モンスターが手札に戻った場合のトークンの有無を比較します。対象の退場は盤面に反映しません。</p>',data=>apply({key,...data}));
    const done=data=>apply(prior?{key:"adjust",ref:prior.id,value:data.value}:{key,...data});
    if (!type && !warning) return done({});
    let form=warning?`<div class="ss-warning">${warning}現在のカード情報と異なります。条件を満たす場合のみ適用してください。</div>`:"";
    if (!p.generic) form+=`<div class="ss-note">${p.hint}</div>`;
    if (type==="attacker") {
      const extra=result.parts.some(p=>p.key==="mirror" && !p.ended);
      const text=extra ? "同じ１枚なら再攻撃しても半減は１回だけです。別の《銀幕の鏡壁》も適用すると、それぞれ１回ずつ半減します。"
        : "このモンスターが攻撃を宣言した場合に適用します。攻撃終了後も半減は続きます。《銀幕の鏡壁》がフィールドを離れたときや、このモンスターが裏側表示になったときは「効果の変更・解除」で終了してください。";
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
  function describeLabel(p){return fields(p,p.mode).map((f,i)=>f[0]+" "+(i?p.y:p.x)).join("、")}
  function isVisible(p){return p.id&&!p.battle&&!p.ended&&(p.custom||p.aura||p.equip||p.turn||p.generic||p.self)}
  function activePanel() {
    const c=result.current;
    const visible=result.parts.filter(isVisible);
    panel("効果の変更・解除",`<div class="ss-note">条件が変わったときや、装備が外れたときに使います。入力ミスは「１つ戻す」で取り消せます。</div>`+
      visible.map(p=>{
        const action=(key,title)=>`<button data-act="${key}" data-ref="${p.id}">${title}</button>`;
        const adjust=p.per&&!p.self||p.key==="mega"||p.custom&&((p.aura||p.equip)&&(fields(p,p.mode).length||[34,140,165,179,220].includes(p.i)));
        const on=c.a.used.includes(p.id)||c.d.used.includes(p.id)||c.a.anchor===p.id||c.d.anchor===p.id;
        const state=p.disabled?"無効":p.paused||(p.amount!=null&&!on?"増減は反映されていません":"適用中");
        const val=p.custom?describeLabel(p):p.key==="mega"?{less:"倍",more:"半分",equal:"同じ"}[p.value]:
          p.per ? `${p.value} × ${p.per}` : "";
        return `<div class="ss-live"><b>${Math.floor(p.id)}　${esc(p.name)}</b>
          <small>${state}　${val}</small>
          <div>${adjust?action("adjust",p.key==="mega"?"ライフ差を変更":p.custom?"条件変更":"数を変更"):""}
          ${p.equip||p.aura?action("toggle",p.disabled?"無効を解除":"無効化"):""}
          ${p.key==="limiter"?"エンドフェイズの破壊は残ります。":p.equip?action("break","装備を破壊"):action("remove","適用終了")}</div></div>`;
      }).join(""));
  }
  function click(e) {
    const b=e.target.closest("button");
    if (!b||b.disabled||b.type==="submit"&&b.form) return;
    const data=b.dataset, ref=Number(data.ref);
    if (data.era) {era=data.era;if(target)render(result.current);else syncEra();return;}
    if (data.tab) {tab=data.tab;pad();renderBattle();return;}
    if (data.demo) {swapDemo(data.demo);drawer.scrollTop=0;return;}
    if (data.role) {role=data.role;renderBattle();return;}
    if (data.send) return apply({key:split?"send":"gunner",value:Number(data.send)});
    if (data.atk) return apply({key:"field",others:[...result.current.others,Number(data.atk)]});
    if (data.remove!=null) return apply({key:"field",others:result.current.others.filter((_,i)=>i!==Number(data.remove))});
    if (data.change!=null) return fieldDialog(Number(data.change));
    if (data.target) {sessions.clear();return selectTarget(data.target);}
    if(data.pick!=null)return chooseRule(data.pick==="drain"?drainRule:byIndex.get(Number(data.pick)));
    if (data.effect) {
      if(locked(data.effect,result.current))return;
      if(data.effect==="gunner" && split) {
        return panel(gunner,amount("value","墓地へ送る枚数",3,1,3),({value})=>apply({key:"send",value}),"コストを支払う");
      }
      return effect(data.effect);
    }
    if (data.example!=null) {
      sessions.clear();fightOpen=false;
      const ex=examples[Number(data.example)];
      return replaceTarget(typeof ex.target==="string"?cards.get(ex.target):ex.target,ex.steps);
    }
    switch(data.act) {
      case "jump":drawer.scrollTop=0;return;
      case "add-other":return fieldDialog();
      case "resolve":case "calculate":case "after":case "exit":return apply({key:data.act});
      case "enter":{
        const input=$('#ssBattle [name="enemy"]');
        if(input){
          if(!/^\d{1,6}$/.test(input.value.normalize("NFKC"))){input.setCustomValidity("０から９９９９９９で入力してください。");input.reportValidity();input.oninput=()=>input.setCustomValidity("");return}
          enemy=Number(input.value.normalize("NFKC"));
        }
        return apply({key:"enter",role,warrior,defending,alien,opponent:enemy});
      }
      case "choose":return choose();
      case "manual":return manual();
      case "cancel":return dialog.close();
      case "generic":dialog.close();tab="generic";pad();renderBattle();$("#ssPad").scrollIntoView({block:"nearest"});return;
      case "fight":
        if(result?.current.battle){
          const b=result.current.battle;
          const conditions=[roles[b.role],b.defending?"守備表示":null,b.warrior?"戦士族":null,b.alien?"エーリアン":null,b.opponent&&result.parts.some(p=>["sky","metal"].includes(p.op)&&!p.ended)?"攻撃力 "+b.opponent:null];
          return panel("戦闘条件",'<p>'+conditions.filter(Boolean).join('　')+'</p><p>'+phaseNames[b.phase]+'</p>');
        }
        fightOpen=!fightOpen;
        if(target)return renderBattle();
        b.innerHTML=swords+(fightOpen?"戦闘を取消":"ダメステ");
        b.setAttribute("aria-expanded",String(fightOpen));
        $("#ssQuery").placeholder=fightOpen?"戦闘するモンスター":"対象モンスター";
        if(fightOpen)$("#ssQuery").focus();
        return;
      case "history":showHistory=!showHistory;log();return;
      case "all":return result?.current.battle?openLibrary("now"):allCards();
      case "this-card":return chooseRule(byName.get(target.name));
      case "in-battle":return openLibrary("phase");
      case "bp":return apply({key:"bp"});
      case "active":return activePanel();
      case "adjust":{
        const part=result.parts.find(p=>p.id===ref);
        if (part.key!=="counter") return effect(part.key,part);
        const m=special[target.name];
        return panel(m.label,amount("value",m.label,part.value,m.min,m.max),
          ({value})=>apply({key:"adjust",value,ref}),"変更する");
      }
      case "toggle":case "break":case "remove":return apply({key:data.act,ref});
      case "undo":events.pop();return render(result.current);
      case "turn":
        if (!pending()) return apply({key:"end"});
        return panel("エンドフェイズ",group("survival","《リミッター解除》の破壊処理",
          [["destroy","破壊される"],["survive","他の効果で破壊を免れる"]]),
          d=>apply({key:"end",survives:d.survival==="survive"}),"ターンを終了する");
      case "reset":
        return panel("計算をリセット",'<div class="ss-note">計算履歴を消去します。環境はそのまま引き継ぎます。</div>'+
          '<button data-act="restart" class="ss-text">最初のモンスター検索に戻る</button>',
          ()=>replaceTarget(target),"このモンスターでやり直す");
      case "restart":resetIndividual();drawer.scrollTop=0;return;
      case "walkthrough":dialog.close();return startWalkthrough("detail");
      case "examples":
        return panel("計算例",replacing()+examples.map((item,i)=>`<button class="ss-example" data-example="${i}"><span>${item.label}<small>${item.detail}</small></span>${icon("arrow")}</button>`).join(""));
      case "help":return showIndividualHelp();
    }
  }
  function syncEra(){
    host.querySelectorAll("[data-era]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.era===era));
  }
  function resetIndividual(){
    sessions.clear();
    target=result=submit=null;
    era=environmentMode==="1402-only"?"1402":environmentMode.startsWith("1209")?"1209":"1103";
    events=[];tab="quick";role="attack";enemy=2000;
    fightOpen=showHistory=defending=alien=warrior=split=false;
    if(!host)return;
    dialog.close();
    dialog.replaceChildren();
    $("#ssWork").hidden=$("#ssExtras").hidden=$("#ssBattle").hidden=$("#sxSticky button").hidden=true;
    $("#ssStart").hidden=false;
    for(const key of ["ssStatus","ssBattle","ssBoard","ssLog","ssOwn","ssCompare","ssPad"])$("#"+key).replaceChildren();
    delete $("#ssPad").dataset.tabView;
    $("#ssApply").disabled=$("#ssFight").disabled=false;
    $("#ssFight").setAttribute("aria-expanded","false");
    $("#ssFight").innerHTML=swords+"ダメステ";
    $("#ssApply").innerHTML=icon("find")+"効果を追加";
    choose(true);syncEra();
  }
  function showIndividualHelp(){
    if(!host)return;
    panel("個別計算の使い方",`<div class="ss-help">
      <button data-act="walkthrough" class="ss-text">${icon("arrow")}画面で操作を確認</button>
      <p>対象を選び、効果を適用した順に追加します。履歴をタップすると計算式が開きます。</p>
      <h4>計算例</h4>${replacing()}
      ${[21,22,2].map(i=>`<button class="ss-example" data-example="${i}">${image(cards.get(examples[i].target))}<span>${examples[i].label}<small>${examples[i].detail}</small></span>${icon("arrow")}</button>`).join('')}
      <button data-act="examples" class="ss-text">${icon("stack")}計算例を全て見る</button>
      <details><summary>ダメージステップ</summary><p>「ダメステ」で戦闘条件を選んで開始します。各段階で効果を適用してから次へ進みます。①②を計算前、③を計算時、④～⑥を計算後としてまとめています。</p></details>
      <details><summary>対象を切り替える</summary>${shortcutBar()}<p>この３体の切り替えでは、それぞれの計算を一時保存します。対象を検索し直すか、ページを離れると消去します。</p></details>
      <details><summary>詳しい使い方と計算根拠</summary>
          <h4>個別計算の使い方</h4>
          <p>モンスターを検索するか、元々の攻撃力・守備力を手入力します。効果を適用する順にカードをタップしてください。チェーンの途中でカードがフィールドを離れる場合は「チェーン計算」を使います。２つの計算は別々に保持します。</p>
          <p>選択したモンスターに専用の操作がないときは、必要に応じて「効果を検索」や「汎用効果」から追加します。手札や素材の数などを最初に指定した効果は、自動で計算に含めます。</p>
          <h4>効果の検索</h4>
          <p>「効果を検索」からカード名や読みを入力します。自身の効果を持つカードは計算対象に選び、フィールドの条件を設定してください。装備や全体強化は、効果を受ける側を選んでから加えます。対象が複数のときは１体ずつ計算します。</p>
          <p>「ダメステ」は戦闘関連のカード、「固定表」は本サイトの固定一覧にも載っているカードです。「数値指定など」は元々の数値変更や入れ替えも含みます。任意効果は該当する段階で操作してください。カウンターやライフポイント、相手の数値は自動追跡しません。</p>
          <h4>３環境での再計算</h4>
          <p>環境を切り替えると、同じ履歴で再計算します。その環境で各カードを使えるかどうかは判定しません。</p>
          <p>《収縮》適用前の《突進》などは1402で再計算します。全体強化やガイアの自己強化は1209以降で再計算します。《巨大化》を後から装備したときの自己強化は1103・1209で再計算します。</p>
          <p>本サイトの<a href="./shrink-recalculation.png" target="_blank" rel="noopener">《収縮》の表</a>と<a href="./megamorph-recalculation.jpg" target="_blank" rel="noopener">《巨大化》の表</a>を基準に、個別記録がない組み合わせは同種の効果から推定しています。調整中だったガイアの1103も表に沿った試算です。</p>
          <h4>自身の効果とダメージステップ</h4>
          <p>モンスター検索や計算例で選び直すと、新しい計算を始めます。</p>
          <p>《カードガンナー》は１～３枚を選びます。墓地へ送る枚数は発動時に決まります。「コストと解決を分ける」をオンにすると、効果の解決前に《スキルドレイン》などを適用できます。</p>
          <p>《邪神アバター》の「？」は計算上０として扱います。他のモンスターの攻撃力は手動で追加、変更、削除します。他のモンスターの攻撃力が戦闘中に変わる場合も数値を更新してください。《邪神ドレッド・ルート》は「効果を検索」から追加し、適用順を選択できます。</p>
          <p>ラッシュ・ライノとジェインはダメージステップ開始時、サイファー・スカウターはダメージ計算時に判定します。①②と④～⑥をそれぞれまとめて表示します。「終了」で途中の操作を省略できます。</p>
          <h4>計算の範囲</h4>
          <p>本サイトの各環境の裁定をもとに、１体の攻守を計算します。魔法・罠の発動制限、戦闘破壊、ダメージ、チェーン全体の自動判定は行いません。フィールドの状態や発動条件は利用者が確認してください。</p>
          <h4>効果が外れたとき</h4><p>装備の破壊や効果の適用終了は「効果の変更・解除」で記録します。計算履歴の最後の操作は「１つ戻す」で取り消せます。</p>
          <p>「汎用効果」では、指定した数値や計算方法で攻撃力・守備力を計算します。個別の裁定や盤面の変化は自動で判定しません。半分にしたときの端数は<a href="https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=11530&amp;ope=5&amp;request_locale=ja" target="_blank" rel="noopener noreferrer">公式データベース</a>に従い四捨五入します。</p>
          <h4>《銀幕の鏡壁》の計算</h4>
          <p>本サイトの３環境の裁定に沿って、装備や固定値を含めて最後に攻撃力を半減します。再攻撃で同じ１枚を追加する必要はありません。維持コストは計算しません。</p>
          <h4>本サイトの関連項目</h4>${[rules.add,rules.fix,rules.self,"収縮","巨大化","銀幕の鏡壁"].map(n=>link(n)).join("")}</details></div>`);
  }
  // ２つの計算は同じページ内で切り替え、ページを離れたら両方を空にする。
  let shell,chainRoot,detailRoot,modeButtons,scrollBox,helpKey;
  let active=false, currentMode="chain", guide, returnLabel, frame=0;
  const seen=new Set();
  function setMode(which,guideOnOpen=true){
    const individual=which==="detail";
    if(which!==currentMode)closeGuide();
    currentMode=which;
    if(active)document.dispatchEvent(new CustomEvent("ss-mode",{detail:which}));
    helpKey.disabled=false;
    if(individual)window.ShrinkBoard.pause();
    else if(dialog?.open)dialog.close();
    chainRoot.hidden=individual;
    detailRoot.hidden=!individual;
    for(const b of modeButtons)b.setAttribute("aria-pressed",b.dataset.mode===which);
    if(individual&&!host)mountDetail(detailRoot);
    if(scrollBox)scrollBox.scrollTop=0;
    if(guideOnOpen&&!seen.has(which))startWalkthrough(which);
  }
  function detail(card,environment){
    if(eras.includes(String(environment)))era=String(environment);
    setMode("detail",false);
    if(target)render();
    const name=typeof card==="string"?card:card?.name;
    if(name&&name!==target?.name)swapDemo(name);
    if(!dialog.open)modeButtons[1].focus({preventScroll:true});
  }

  // 同じURLに１段だけ置く。１回目の戻るでこの段が外れ、２回目は通常の画面遷移。
  const stage="ssInput";
  const atSimulator=()=>active&&shell.isConnected&&location.hash==="#simulator";
  function backLabel(ready){
    const button=document.getElementById('backToCard');
    if(!button)return;
    if(ready){
      if(!returnLabel)returnLabel=button.getAttribute("aria-label")||"前のページに戻る";
      button.title="計算をリセット";
      button.setAttribute("aria-label",button.title);
    }else if(returnLabel){
      button.title=returnLabel;
      button.setAttribute("aria-label",returnLabel);
      returnLabel=null;
    }
  }
  function arm(){
    if(!atSimulator())return;
    if(!history.state?.[stage]){
      if(history.state?.[stage]!==false)history.replaceState({...history.state,[stage]:false},"",location.href);
      history.pushState({...history.state,[stage]:true,scroll:0},"",location.href);
    }
    backLabel(true);
  }
  function clear(leavePage=false){
    closeGuide(false);
    window.ShrinkBoard.clear();
    resetIndividual();
    setMode(leavePage?"chain":currentMode,false);
    if(scrollBox)scrollBox.scrollTop=0;
    backLabel(false);
  }
  function leave(){
    if(!active)return;
    active=false;
    clear(true);seen.clear();helpKey.remove();
  }
  function back(){
    if(!atSimulator())return false;
    if(history.state?.[stage]){history.back();return true}
    return false;
  }
  window.addEventListener("popstate",event=>{
    if(!atSimulator())return;
    if(event.state?.[stage]===false)clear();
    else if(event.state?.[stage])backLabel(true);
  });
  window.addEventListener("pagehide",leave);
  window.addEventListener("pageshow",e=>{
    if(e.persisted&&shell?.isConnected&&location.hash==="#simulator")show(shell.parentElement);
  });

  const guideText={
    chain:["ここで対象モンスターを選択","０には適用済みの効果を追加","１から発動順にカードを選択","最後に発動したカードから解決"],
    detail:["対象モンスターを選択","効果を適用した順に追加","戦闘中の効果はダメステで選択","「使い方」から計算例を開けます"]
  };
  function anchorFor(which,n){
    if(which==="chain")return window.ShrinkBoard.anchors()[n];
    return [target?$("#ssBoard"):$("#ssStart .ss-search")||$("#ssStart"),$("#ssApply"),$("#ssFight"),helpKey.getClientRects().length?helpKey:$("#ssGuide")][n];
  }
  function positionGuide(){
    if(!guide)return;
    const {which,n,box,focus,arrow}=guide;
    const el=anchorFor(which,n);
    if(!el||!el.isConnected||!el.getClientRects().length){closeGuide();return}
    const w=innerWidth,h=innerHeight;
    const dock=document.getElementById("archiveNav")?.getBoundingClientRect();
    const end=el===helpKey?h:Math.min(scrollBox?.getBoundingClientRect().bottom||h,
      dock&&dock.top>h*.6?dock.top-5:h);
    const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
    let rect=el.getBoundingClientRect();
    const reserve=end<450?8:26;
    let top=rect.top-4,bottom=rect.bottom+4;
    const height=box.offsetHeight, gap=34;
    if(el!==helpKey&&scrollBox&&(top<6||bottom>end-reserve||
         (top<height+gap+10&&bottom+height+gap>end-6))){
      const desired=rect.height+height+gap+25<end?Math.max(14,(end-height-gap-rect.height)*.5):8;
      scrollBox.scrollTop+=rect.top-desired;
      rect=el.getBoundingClientRect();
      top=rect.top-4;bottom=rect.bottom+4;
    }
    const left=clamp(rect.left-4,5,w-14),right=clamp(rect.right+4,14,w-5);
    Object.assign(focus.style,{left:left+"px",top:top+"px",width:right-left+"px",height:bottom-top+"px"});
    const cx=(left+right)/2,bw=box.offsetWidth,bl=clamp(cx-bw/2,10,w-bw-10);
    const above=bottom+gap+height>end-8&&top>=height+gap+5;
    const y=clamp(above?top-height-gap:bottom+gap,6,h-height-6);
    const a=clamp(left+Math.min(62,(right-left)*.38),bl+24,bl+bw-50);
    Object.assign(box.style,{top:y+"px",left:bl+"px"});
    Object.assign(arrow.style,{left:(a-9)+"px",top:(above?y+height-1:y-33)+"px",
      transform:above?"scaleY(-1)":"none"});
  }
  function queueGuide(){
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(positionGuide);
  }
  function step(){
    const {which,n,box}=guide;
    box.querySelector(".ss-count").textContent=(n+1)+" / 4";
    box.querySelector("strong").textContent=guideText[which][n];
    box.querySelector("button.ss-next").textContent=n===3?"はじめる":"次へ";
    for(const [i,b] of box.querySelectorAll("i").entries())b.classList.toggle("on",i<=n);
    positionGuide();
    queueGuide();
  }
  function closeGuide(restore=true){
    if(!guide)return;
    const {layer,oldScroll,previous,restoreSearch}=guide;
    guide=null;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize",queueGuide);
    window.visualViewport?.removeEventListener("resize",queueGuide);
    scrollBox?.removeEventListener("scroll",queueGuide);
    layer.remove();shell.inert=false;helpKey.inert=false;
    restoreSearch?.();
    if(scrollBox)scrollBox.scrollTop=oldScroll;
    if(restore&&previous?.isConnected&&previous.closest("#shrinkSimulator"))previous.focus({preventScroll:true});
  }
  function startWalkthrough(which=currentMode){
    if(!active||currentMode!==which)return;
    if(which==="chain")window.ShrinkBoard.pause();
    closeGuide();
    seen.add(which);
    const restoreSearch=which==="chain"?window.ShrinkBoard.prepareGuide():null;
    const layer=document.createElement('div');
    layer.id="ssTour";
    layer.setAttribute("role","dialog");
    layer.setAttribute("aria-label",which==="chain"?"チェーン計算の使い方":"個別計算の使い方");
    layer.innerHTML=`<div class="ss-focus"></div>
      <svg class="ss-arrow" aria-hidden="true" viewBox="0 0 44 36">
        <path d="M37 34 Q14 31 9 5 M3 15 9 4 20 11"/>
      </svg>
      <div class="ss-callout">
        <div class="ss-progress"><span class="ss-count"></span><span class="ss-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <button type="button" class="ss-skip">スキップ</button></div>
        <div class="ss-instruction"><strong aria-live="polite"></strong><button class="ss-next" type="button"></button></div>
      </div>`;
    const box=layer.querySelector(".ss-callout");
    const next=box.querySelector(".ss-next");
    guide={which,n:0,layer,box,restoreSearch,focus:layer.querySelector(".ss-focus"),arrow:layer.querySelector(".ss-arrow"),
      oldScroll:scrollBox?.scrollTop||0,previous:document.activeElement};
    const advance=()=>{if(!guide)return;if(++guide.n>=4)closeGuide();else step()};
    layer.addEventListener("click",e=>{
      e.stopPropagation();
      if(e.target.closest('.ss-skip'))closeGuide();else advance();
    });
    layer.addEventListener("keydown",e=>{
      e.stopPropagation();
      if(e.key==="Escape"){e.preventDefault();closeGuide()}
      if(e.key==="ArrowRight"){e.preventDefault();advance()}
      if(e.key==="ArrowLeft"&&guide.n>0){e.preventDefault();guide.n--;step()}
      if(e.key==="Tab"){e.preventDefault();(e.target===next?box.querySelector('.ss-skip'):next).focus({preventScroll:true})}
    });
    document.body.append(layer);
    shell.inert=true;helpKey.inert=true;
    window.addEventListener("resize",queueGuide);
    window.visualViewport?.addEventListener("resize",queueGuide);
    scrollBox?.addEventListener("scroll",queueGuide,{passive:true});
    step();
    if(guide)next.focus({preventScroll:true});
  }
  function show(root){
    if(!shell){
      shell=document.createElement("div");
      helpKey=document.createElement("button");
      helpKey.id="ssMobileHelp";helpKey.type="button";
      helpKey.innerHTML=icon("book")+"使い方・計算例";
      helpKey.onclick=()=>{
        if(currentMode==="detail")showIndividualHelp();
        else{window.ShrinkBoard.pause();window.ShrinkBoard.help()}
      };
      shell.innerHTML=`<div id="ssModes" role="group" aria-label="計算方法">
        <button type="button" data-mode="chain" aria-controls="ssChain" aria-pressed="true">チェーン計算</button>
        <button type="button" data-mode="detail" aria-controls="ssDetail" aria-pressed="false">個別計算</button>
      </div><div id="ssChain"></div><div id="ssDetail" hidden></div>`;
      chainRoot=shell.querySelector("#ssChain");
      detailRoot=shell.querySelector("#ssDetail");
      modeButtons=shell.querySelectorAll("#ssModes button");
      for(const b of modeButtons)b.addEventListener("click",()=>setMode(b.dataset.mode));
      // 再入力した場合にのみ、もう一度リセットする段を作る。
      for(const t of ["click","input","change"])shell.addEventListener(t,e=>{
        if(!e.composedPath().some(el=>el.matches?.("button,input,select,summary")))return;
        if(e.composedPath().some(el=>el.matches?.("[data-action=help],[data-action=walk],[data-action=close],[data-act=help],[data-act=walkthrough]")))return;
        arm();
      },true);
      window.ShrinkBoard.show(chainRoot);
      const pages=root.closest("#menuPageBody");
      if(pages)new MutationObserver(()=>{if(!pages.contains(shell))leave()}).observe(pages,{childList:true});
    }else if(!active){
      // ページ外で変更した環境を、再入場時に反映する。
      window.ShrinkBoard.clear();
      resetIndividual();
    }
    root.replaceChildren(shell);
    root.after(helpKey);
    active=true;
    scrollBox=shell.closest(".site-menu__drawer");
    if(history.state?.[stage]!==false)arm();
    setMode("chain",false);
    requestAnimationFrame(()=>{
      if(!active||!shell.isConnected||currentMode!=="chain")return;
      if(scrollBox)scrollBox.scrollTop=0;
      if(!seen.has("chain"))startWalkthrough("chain");
    });
  }
  return {show,detail,leave,back,startWalkthrough};
})();
