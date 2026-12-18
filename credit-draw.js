// サンプルレシピのお試しドロー。監修者のダイアログ内の Shadow DOM で表示する。
(() => {
"use strict";
const styles = `
.try-bar{flex:none;display:flex;justify-content:center;padding:8px 12px 14px;background:#171e23}
.draw-gold,.draw-alt,#drawSkip,#drawClose{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;white-space:nowrap;font-weight:750;border-radius:8px}
.draw-gold{background:linear-gradient(112deg,transparent 12%,#fff6 31%,transparent 49%),linear-gradient(#ffebae,#f9c669);color:#2b1d10;border:1px solid #ffe8b0;box-shadow:0 3px 0 #9f6021,0 5px 18px #0006,inset 0 1px #fff9;letter-spacing:.03em}
.draw-gold:enabled:active{transform:translateY(2px);box-shadow:0 1px 0 #9f6021}
.draw-gold:disabled,.draw-alt:disabled{opacity:.45;cursor:default}
#tryDraw{width:min(100%,315px);font-size:16px;gap:10px}
#tryDraw .icon:last-child{width:18px}
.trial{position:fixed;inset:0;margin:auto;width:min(96vw,1030px);height:min(91dvh,674px);max-width:none;max-height:none;border:1px solid #f9d39394;border-radius:16px;padding:0;overflow:hidden;overscroll-behavior:contain;color:#f9f8f3;background:#0c1522;box-shadow:0 18px 85px #000a,0 0 0 4px #111a22}
.trial[open]{display:flex;flex-direction:column}
.trial::backdrop{background:#03070de0;backdrop-filter:blur(5px)}
.trial-head,.trial-foot{display:flex;align-items:center;gap:10px;padding:12px 18px;flex:none;background:linear-gradient(120deg,#1f2a3a,#0e1622)}
.trial-head{border-bottom:1px solid #ffda8c44}
.trial-head>div{flex:1;min-width:0}
.trial-head h2{font-size:18px;letter-spacing:.07em;margin:0}
.trial-head small{display:block;font-size:13px;color:#ebc78c;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#drawClose{width:44px;border:1px solid #96a4b44a;border-radius:50%;background:#ffffff08}
#drawSkip{font-size:13px;color:#ffda93}
.trial-felt{position:relative;flex:1;min-height:0;isolation:isolate;background:radial-gradient(ellipse at 50% 40%,#2a4157aa,transparent 73%),repeating-linear-gradient(120deg,#fff0 0 4px,#ffffff03 4px 5px),#101e2c}
.trial-felt:before,.trial-felt:after{content:"";position:absolute;pointer-events:none;z-index:-1}
.trial-felt:before{width:min(68vw,40dvh);aspect-ratio:1;top:50%;left:50%;border-radius:50%;transform:translate(-50%,-50%);border:1px solid #f8d28621;outline:1px dashed #f8d2862b;outline-offset:10px;box-shadow:0 0 0 5px #16273a,0 0 0 6px #f8d28614}
.trial-felt:after{inset:9px;border:1px solid #f8d28621;border-radius:5px}
.trial-scroll{position:absolute;inset:0;display:flex;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#debb736e transparent}
.trial-hand{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px 0;width:100%;margin:auto;padding:18px 12px}
.hand-card{position:relative;width:20%;aspect-ratio:59/86;border-radius:4%;-webkit-user-select:none;user-select:none}
.hand-card .face,.hand-back,.hand-flip{position:absolute;inset:0;border-radius:4%}
.hand-flip{inset:3% 4%;transform-style:preserve-3d}
.hand-card .face,.hand-back{backface-visibility:hidden;-webkit-backface-visibility:hidden}
.hand-back{transform:rotateY(180deg)}
.hand-card .face{box-shadow:0 8px 12px #02081799,0 0 0 1px #fff5}
.hand-card.latest .face{box-shadow:0 0 0 2px #ffe2a4,0 0 18px #ffbd516e,0 8px 18px #0007}
.hand-card.latest .face:after{content:"";position:absolute;inset:0;background:linear-gradient(112deg,transparent 30%,#fff8 50%,transparent 70%);animation:glint .44s .2s both}
.hand-card.latest:after,.hand-card.latest:before{content:"";position:absolute;pointer-events:none;width:23%;aspect-ratio:1;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);background:radial-gradient(white 15%,#ffd27e 65%);animation:draw-star .52s .26s both}
.hand-card.latest:before{bottom:9%;left:-6%;z-index:1}
.hand-card.latest:after{top:13%;right:-5%;animation-delay:.35s}
@keyframes draw-star{0%{opacity:0;transform:translateY(35%) scale(.1)}35%{opacity:1}100%{opacity:0;transform:translateY(-60%) rotate(105deg)}}
@keyframes glint{from{transform:translateX(-120%)}to{transform:translateX(120%)}}
.trial-foot{justify-content:center;border-top:1px solid #ffda8c44;padding-block:16px 19px;gap:16px}
.draw-pile,.cut-stack i,.hand-back{background:#1d1a17 url("./museum-card-back.webp") center / cover}
.cut-stack i:before,.hand-back:before{content:"";position:absolute;inset:5% 7%;border:1px solid #fbd28686;border-radius:4%;background:repeating-conic-gradient(from 15deg,#ffdca914 0 1deg,transparent 1deg 15deg);mask-image:radial-gradient(ellipse,#0000 30%,#000 66%)}
.cut-stack i:after,.hand-back:after{content:"";position:absolute;inset:32%;border:1px solid #ffdf9b;border-radius:50%;box-shadow:0 0 0 3px #ffcf765c,inset 0 0 14px #e992355c;background:radial-gradient(ellipse closest-side,#fffac9 0 6%,#e99d36 9%,#392814 22%,#151317 68%,#473224);transform:rotate(23deg)}
.draw-pile,.cut-stack i{aspect-ratio:59/86;border-radius:5%;box-shadow:0 1px #392719,0 2px #d2bc96,0 3px #453328,0 4px #a0907a,0 5px #453328,0 6px #a0907a,0 9px 10px #0009}
.draw-pile{width:43px;flex:none;margin-bottom:5px}
.draw-pile.empty{background:#0002;border:1px dashed #ffdf9255;box-shadow:none}
.trial-tally{font-size:14px;line-height:1.65;font-variant-numeric:tabular-nums;color:#d3dce7;white-space:nowrap}
.trial-tally b{display:inline-block;min-width:2.3ch;text-align:right;font-size:16px;color:#ffe3a3;margin:0 3px}
#drawOne,#redraw{width:min(24%,168px);height:48px}
.draw-alt{border:1px solid #aaafba77;background:#273448}
.draw-alt .icon{width:18px}
.cut-stack{display:grid;place-items:center;position:absolute;inset:0;pointer-events:none;z-index:1}
.cut-stack>div{position:relative;width:min(32vw,26dvh,170px);aspect-ratio:59/86;filter:drop-shadow(0 0 28px color-mix(in srgb,var(--glow) 36%,transparent))}
.cut-stack i{position:absolute;inset:0}
.cut-stack i:first-child{top:6px}
.cut-stack i:last-child{top:-6px}
.trial-preview{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:12px;padding:14px;z-index:3;background:#070d16f7;cursor:zoom-out}
.trial-preview .preview-image{position:relative;width:min(78vw,calc((min(91dvh,674px) - 133px)*.686),344px);aspect-ratio:59/86}
.trial-preview .face{inset:0}
.trial-preview strong{font-size:16px}
.trial-preview span:last-child{color:#ffda91;font-size:14px}
@media(min-width:621px) and (min-height:510px){
 .trial-hand{max-width:calc((91dvh - 226px)*3.35 + 24px)}
}
@media(hover:hover){
 .draw-gold:enabled:hover{filter:brightness(1.08)}
 #drawClose:hover,.draw-alt:enabled:hover{background:#39475b}
 .hand-card:enabled:hover{transform:translateY(-4px);cursor:zoom-in}
}
@media(max-width:620px){
 .trial{height:min(89dvh,690px);border-radius:12px}
 .trial-head{padding:10px 12px;gap:8px}
 .trial-head h2{font-size:16px}
 .trial-foot{gap:2vw;padding:14px 8px 16px}
 .trial-tally{font-size:12px}
 .trial-tally b{font-size:14px;margin:0 2px}
 .draw-pile{width:32px}
 #drawOne,#redraw{flex:1;width:auto;font-size:14px;gap:4px;max-width:150px}
 .trial-hand{padding:13px 10px;row-gap:8px}
}
@media(max-width:620px) and (min-height:510px){
 .hand-card{width:min(33.333%,calc((89dvh - 180px)*.33))}
 .trial-hand{max-width:calc((89dvh - 180px)*.99 + 20px)}
}
@media(max-width:375px){#redraw .icon,#drawOne .icon{display:none}}
@media(max-height:509px){
 .trial{height:96dvh}
 .trial-head,.trial-foot{padding-block:4px 8px}
 .trial-head h2{font-size:15px}
 .trial-head small{font-size:12px}
 .trial-hand{max-width:calc((96dvh - 150px)*3.35 + 24px);padding-block:10px}
 .trial-preview .preview-image{width:calc((96dvh - 110px)*.686)}
 .draw-pile{width:30px}
 #drawOne,#redraw{height:44px}
}
`;

function shuffle(main) {
  const deck = main.slice();
  for (let i = deck.length-1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

window.mountCreditDraw = function({box, main, deckName, showFace, icon, reduced, signal}) {
  box.insertAdjacentHTML("beforeend",`<style>${styles}</style>
    <div class="try-bar" hidden>
      <button type="button" class="draw-gold" id="tryDraw">${icon("cards")}お試し5枚ドロー${icon("arrow")}</button>
    </div>
    <dialog class="trial" aria-labelledby="trialTitle" aria-describedby="trialName">
      <div class="trial-head">
        <div><h2 id="trialTitle">お試しドロー</h2><small id="trialName"></small></div>
        <button type="button" id="drawSkip" hidden>スキップ ${icon("arrow")}</button>
        <button type="button" id="drawClose" aria-label="お試しドローを閉じる" autofocus>${icon("close")}</button>
      </div>
      <div class="trial-felt">
        <div class="trial-scroll"><div class="trial-hand" role="group" aria-label="手札"></div></div>
        <div class="cut-stack" aria-hidden="true" hidden><div><i></i><i></i><i></i></div></div>
      </div>
      <div class="trial-foot">
        <div class="draw-pile" aria-hidden="true"></div>
        <div class="trial-tally" role="status" aria-atomic="true">手札<b id="held"></b>枚<br>残り<b id="left"></b>枚</div>
        <button type="button" id="drawOne" class="draw-gold">${icon("Main")}1枚ドロー</button>
        <button type="button" id="redraw" class="draw-alt">${icon("return")}引き直す</button>
      </div>
      <button type="button" class="trial-preview" hidden>
        <span class="preview-image"><span class="face"></span></span><strong></strong><span>手札に戻る</span>
      </button>
    </dialog>`);
  const $ = sel => box.querySelector(sel);
  const dialog = $(".trial"), hand = $(".trial-hand"), scroll = $(".trial-scroll");
  const close = $("#drawClose"), skip = $("#drawSkip"), draw = $("#drawOne"), redraw = $("#redraw");
  const pile = $(".draw-pile"), cut = $(".cut-stack"), stack = cut.firstElementChild;
  const preview = $(".trial-preview");
  $("#trialName").textContent = deckName;
  let deck, held, inspecting;
  const motion = () => !reduced.matches && !!dialog.animate;
  const animations = new Set();
  function play(node, frames, options, then) {
    const a = node.animate(frames, options);
    animations.add(a);
    a.onfinish = () => {
      animations.delete(a);
      then?.();
    };
  }
  function cancel() {
    for (const a of animations) {
      a.onfinish = null;
      a.cancel();
    }
    animations.clear();
    cut.hidden = true;
    pile.style.visibility = "";
  }
  function tally() {
    $("#held").textContent = held;
    $("#left").textContent = deck.length - held;
    pile.classList.toggle("empty",held === deck.length);
    draw.disabled = held === deck.length || !skip.hidden;
  }
  function inspect(node, card) {
    inspecting = node;
    preview.querySelector("strong").textContent = card.name;
    showFace(preview.querySelector(".face"),card,true);
    preview.hidden = false;
    for (const child of dialog.children) if (child !== preview) child.inert = true;
    preview.focus({preventScroll:true});
  }
  function dismiss() {
    for (const child of dialog.children) child.inert = false;
    preview.hidden = true;
    inspecting.focus({preventScroll:true});
    inspecting = null;
  }
  function addSlot(card) {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "hand-card";
    node.title = card.name;
    node.setAttribute("aria-label",card.name+"を拡大");
    node.innerHTML = '<span class="hand-flip"><span class="face"></span><span class="hand-back"></span></span>';
    showFace(node.querySelector(".face"),card);
    node.onclick = () => inspect(node,card);
    node.style.visibility = "hidden";
    hand.append(node);
    return node;
  }
  function reveal(animate) {
    const node = hand.children[held] || addSlot(deck[held]);
    hand.querySelector(".latest")?.classList.remove("latest");
    node.style.visibility = "";
    held++;
    tally();
    if (held > 5) scroll.scrollTop = scroll.scrollHeight;
    if (!animate) return;
    node.classList.add("latest");
    const from = pile.getBoundingClientRect(), to = node.getBoundingClientRect();
    const x = from.left + from.width/2 - to.left - to.width/2;
    const y = from.top + from.height/2 - to.top - to.height/2;
    play(node, [
      {transform:`translate(${x}px,${y}px) rotate(-18deg) scale(${from.width/to.width})`,opacity:0},
      {transform:`translate(${x*.5}px,${y*.5 - 24}px) rotate(8deg) scale(.84)`,opacity:1,offset:.34},
      {transform:"translateY(-6px) scale(1.08)",offset:.78},
      {transform:"none"}
    ],{duration:410,easing:"ease-out"});
    play(node.firstElementChild,[
      {transform:"perspective(600px) rotateY(-180deg)"},
      {transform:"perspective(600px) rotateY(0)"}
    ],{duration:315,easing:"ease-in-out"});
  }
  function finish() {
    cancel();
    while (held < 5) reveal(false);
    const moveFocus = skip.matches(":focus");
    skip.hidden = true;
    redraw.disabled = hand.inert = false;
    tally();
    if (moveFocus) draw.focus({preventScroll:true});
  }
  function dealFive() {
    cut.hidden = true;
    pile.style.visibility = "";
    function next() {
      reveal(true);
      play(hand,[],{duration:held === 5 ? 420 : 220}, held === 5 ? finish : next);
    }
    next();
  }
  function shuffleAndDeal() {
    cancel();
    deck = shuffle(main);
    held = 0;
    hand.replaceChildren();
    // Reserve all five places so a new card never shifts the previous one.
    deck.slice(0,5).forEach(addSlot);
    scroll.scrollTop = 0;
    if (!motion()) return finish();
    skip.hidden = false;
    redraw.disabled = hand.inert = true;
    tally();
    cut.hidden = false;
    pile.style.visibility = "hidden";
    // Three packets change stacking order while the deck is split.
    for (const [i,packet] of [...stack.children].entries()) {
      const frames = [{transform:"none",zIndex:i}];
      for (let n=0; n<3; n++) {
        const side = ((i+n)%3 - 1) * (n%2 ? -1 : 1);
        const split = `translate(${side*70}%,${side*12}%) rotate(${side*13}deg)`;
        frames.push({transform:split,zIndex:(i+n)%3},
          {transform:split,zIndex:(i+n+1)%3},{transform:"none",zIndex:(i+n+1)%3});
      }
      play(packet,frames,{duration:1050,delay:190});
    }
    const from = stack.getBoundingClientRect(), to = pile.getBoundingClientRect();
    const x = to.left + to.width/2 - from.left - from.width/2;
    const y = to.top + to.height/2 - from.top - from.height/2;
    play(stack,[
      {transform:"translateY(40%) rotate(-22deg) scale(.2)",opacity:0},
      {transform:"rotate(4deg) scale(1.06)",opacity:1,offset:.14},
      {transform:"none",offset:.23},
      {transform:"none",offset:.8,easing:"ease-in"},
      {transform:`translate(${x}px,${y}px) scale(${to.width/from.width})`}
    ],{duration:1550},dealFive);
  }
  function quit() {
    cancel();
    if (inspecting) dismiss();
    dialog.close();
    hand.replaceChildren();
  }
  $("#tryDraw").onclick = () => {
    dialog.showModal();
    shuffleAndDeal();
  };
  draw.onclick = () => { if (!draw.disabled) reveal(motion()); };
  redraw.onclick = shuffleAndDeal;
  skip.onclick = finish;
  close.onclick = quit;
  preview.onclick = dismiss;
  dialog.onkeydown = e => e.stopPropagation();
  dialog.oncancel = e => {
    e.preventDefault();
    if (inspecting) dismiss();
    else quit();
  };
  dialog.onclick = e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) quit();
  };
  const stopMotion = () => { if (dialog.open && animations.size) finish(); };
  reduced.addEventListener?.("change",stopMotion,{signal});
  window.addEventListener("resize",stopMotion,{signal});
  document.addEventListener("visibilitychange",() => { if (document.hidden) stopMotion(); },{signal});
  signal.addEventListener("abort",() => { if (dialog.open) quit(); });
  return $(".try-bar");
};
})();
