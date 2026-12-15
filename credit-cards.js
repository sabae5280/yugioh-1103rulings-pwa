// 1103環境 【代行天使】 きょろろ氏の監修カード（表示順）。
(() => {
"use strict";
const names = [
  "マスター・ヒュペリオン",
  "神秘の代行者 アース",
  "創造の代行者 ヴィーナス",
  "神聖なる球体",
  "オネスト",
  "朱光の宣告者",
  "大天使クリスティア",
  "ジェルエンデュオ",
  "ヘカテリス",
  "クリッター",
  "冥府の使者ゴーズ",
  "魔導戦士ブレイカー",
  "サイバー・ドラゴン",
  "奇跡の代行者 ジュピター",
  "ライオウ",
  "トラゴエディア",
  "堕天使アスモディウス",
  "マシュマロン",
  "紫光の宣告者",
  "シャインエンジェル",
  "強欲で謙虚な壺",
  "禁じられた聖槍",
  "神の居城－ヴァルハラ",
  "天空の宝札",
  "精神操作",
  "馬の骨の対価",
  "奇跡の光臨",
  "ガチガチガンテツ",
  "ダイガスタ・フェニクス",
  "エンシェント・ホーリー・ワイバーン",
  "シャインエルフ"
];
window.mountCreditCards = function(host,person,onOpen){
if(person.gallery!=="1103-agents")return null;
const data=names.map(name=>{
 const card=findCard(name), record=window.GBCardRecords[card.name][0], s=record.stats;
 const img=card.imageVariants?.[0]?.src||card.image||card.cardImages?.[0];
 const stats=card.type==="monster"?[s.attribute,s.race,s.rank?"ランク"+s.rank:"レベル"+s.level].join("　"):(card.type==="spell"?"魔法カード":"罠カード");
 return {name:card.name,en:record.en,kind:s.kind,type:card.type,stats,qa:card.qa.length,img};
});
// A full-size layer per face is especially costly at 3x screen density.
const compact=matchMedia('(max-width: 900px), (any-pointer: coarse)').matches ||
  navigator.maxTouchPoints>0 || CSS.supports('-webkit-touch-callout','none') || navigator.vendor==='Apple Computer, Inc.';
const dialog=host.closest("dialog"),root=host.shadowRoot||host.attachShadow({mode:"open"});
const listeners=new AbortController(),signal=listeners.signal;
host.hidden=false;
root.innerHTML=`<style>
:host{display:block;text-align:left;color-scheme:dark;--gold:#e9cf90;--muted:#acb8c3;--line:#2c3a48;--serif:"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif}
*{box-sizing:border-box}
[hidden]{display:none!important}
:host{color:#f0f3f5;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans CJK JP","Yu Gothic",sans-serif;-webkit-text-size-adjust:100%;}
h1,h2,p{margin:0}
button,a{font:inherit;color:inherit;text-decoration:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button{border:0;padding:0;background:none}
button:focus-visible,a:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
button svg,a svg,.count svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.showcase{position:relative;display:flex;flex-direction:column;background:#0a111b;border:0;border-radius:0;box-shadow:0 16px 45px #0003;overflow:hidden;isolation:isolate}
.bar,.bottom,.count,.toolbar,.modes{display:flex;align-items:center}
.bar,.bottom{justify-content:space-between;gap:10px;padding:0 21px;flex:none}
.bar{min-height:58px;border-bottom:1px solid #c7d7ef14;background:#111a25}
.count{gap:10px;white-space:nowrap}
.count h1{font-size:17px;font-weight:640;letter-spacing:.09em}
.count svg{width:22px;height:22px;color:var(--gold)}
.count span{font-size:13px;color:var(--gold);font-variant-numeric:tabular-nums}
.toolbar{margin-right:-10px;gap:3px}
.toolbar button,.circle{height:40px;width:40px;border-radius:50%;color:#d4dfe9}
.toolbar button:hover,.circle:hover{background:#ffffff17}
.toolbar svg{width:20px;height:20px}
.bottom{border-top:1px solid #c7d7ef14;padding-block:13px;background:#101923}
.modes{gap:4px;padding:4px;border-radius:11px;background:#080f17;border:1px solid #293644}
.modes button{font-weight:600;color:#b9c6ce;min-height:39px;padding:0 18px;border-radius:7px;transition:color .23s,background .23s;white-space:nowrap;font-size:14px}
.modes button:hover{color:white}
.modes button[aria-pressed=true]{color:#201c15;background:linear-gradient(135deg,#f6e5bd,#e7c689);box-shadow:0 1px 6px #fff2}
.modes svg{width:17px;height:17px}
#hint,.notice{font-size:13px;color:var(--muted);letter-spacing:.025em}
.notice{text-align:center;padding:14px 0 17px}
#stage{position:relative;isolation:isolate;overflow:hidden;min-height:372px;height:clamp(405px,54svh,560px);container-type:size;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;background:#060a10;cursor:grab}
#stage:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,#173147,#0b192a 45%,#070d16 85%);transition:opacity .8s}
[data-mode=wave] #stage:before{opacity:.27}
[data-mode=grid] #stage:before{opacity:.6}
#stage.dragging,#stage.dragging .card{cursor:grabbing}
#stage:has(#detail:not([hidden])),[data-mode=grid] #stage{cursor:default}
#sky,#pack,#detail{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#pack{perspective:1900px;z-index:2}
.title{position:absolute;top:50%;left:50%;transform:translate(-50%,-52%);text-align:center;pointer-events:none;white-space:nowrap;color:var(--gold);transition:top .72s cubic-bezier(.21,.8,.2,1),opacity .38s,transform .6s;z-index:1}
.title strong{display:block;font-family:var(--serif);font-size:min(9.1cqw,14.6cqh);font-weight:600;line-height:1.3;letter-spacing:.11em;text-indent:.11em;color:#fff5dc;text-shadow:0 2px 28px #ffc16c23;transition:font-size .62s cubic-bezier(.2,.8,.2,1),letter-spacing .6s}
.crest{display:block;width:min(23cqw,34cqh);margin:0 auto min(2.2cqw,2.6cqh);overflow:visible;filter:drop-shadow(0 0 6px #e2be6b35);transition:width .6s,margin .6s}
.title div{display:flex;align-items:center;justify-content:center;gap:1.3em;margin-top:min(2cqw,2.8cqh);font-family:Georgia,serif;font-size:clamp(9px,min(1.5cqw,2.6cqh),15px);letter-spacing:.32em;text-indent:.32em}
.title i{width:3em;height:1px;display:block;background:linear-gradient(to left,#dcb969ba,transparent);position:relative}
.title i:after{content:"";background:var(--gold);width:.32em;height:.32em;position:absolute;right:0;top:50%;transform:translateY(-50%) rotate(45deg)}
.title i:last-child{transform:rotate(180deg)}
[data-mode=wave] .title{top:20%;transform:translate(-50%,-50%)}
[data-mode=wave] .title strong{font-size:min(15.7cqw,19cqh);font-weight:400;letter-spacing:.04em;text-indent:.04em}
[data-mode=wave] .crest{width:min(20cqw,22cqh);margin-bottom:.2em}
[data-mode=wave] .title div{display:none}
[data-mode=grid] .title,.focused .title{opacity:0;transform:translate(-50%,-75%) scale(.68)}
.card{position:absolute;left:0;top:0;width:var(--cw);height:var(--ch);border-radius:4%;transform-style:preserve-3d;will-change:transform;pointer-events:auto;touch-action:pan-y;cursor:pointer;user-select:none;outline-offset:4px}
.card .face,.card .reverse{position:absolute;inset:0;overflow:hidden;border-radius:3.6% / 2.4%;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:0 0 0 1.7px #ddeaff5c,0 4px 8px #010405e0,0 20px 35px #01050bad;background:#172133;pointer-events:none;transform:translateZ(1px)}
.card .reverse{transform:rotateY(180deg) translateZ(1px);background:#1c2230 url("./museum-card-back.webp") center / cover}
.face img{display:block;position:absolute;max-width:none;pointer-events:none;user-select:none;-webkit-user-drag:none}
.face:after{content:"";position:absolute;inset:0;background:linear-gradient(113deg,#fff0 23%,#ffffec70 43%,#e8fbff26 50%,#fff0 63%);opacity:var(--light,.23);background-size:235% 100%;background-position:var(--glint,65%) 0;mix-blend-mode:screen;box-shadow:inset 0 0 1px 1px #e7cb8f36}
.card .edge{position:absolute;left:0;top:2%;height:96%;width:2px;transform:translateX(-50%) rotateY(90deg);background:linear-gradient(90deg,#2d3448,#e2d9cb,#2c303e);pointer-events:none}
.card.hot .face{box-shadow:0 0 0 4px #f7dd97,0 0 28px #f3c57060,0 24px 33px #01050be0}
#tip{position:absolute;z-index:3;pointer-events:none;white-space:nowrap;transform:translate(-50%,-100%);background:#020609f5;border:1px solid #88775b;color:#fff5db;border-radius:18px;font-size:13px;padding:6px 13px;box-shadow:0 3px 16px #0009}
#detail{z-index:4}
#detail .circle{pointer-events:auto;position:absolute;top:50%;transform:translateY(-50%);background:#07121ce6;border:1px solid #576479;color:#fff;width:44px;height:44px}
#detail .circle:hover{background:#203444}
#prev{left:2%}
#next{right:2%}#next svg{transform:rotate(180deg)}
#detail #dismiss{top:10px;transform:none;right:10px;width:38px;height:38px}
#details{position:absolute;left:50%;right:10%;top:50%;transform:translateY(-50%);animation:appear .32s ease-out}
#meta{color:var(--gold);font-size:13px;letter-spacing:.07em}
#details h2{font:600 clamp(21px,3.15cqw,34px)/1.4 var(--serif);margin:10px 0;color:#fff7e5;text-wrap:balance}
#en{font:italic 17px/1.25 Georgia,serif;color:#aabcca}
#stats{font-size:14px;color:#dce7f1;border-top:1px solid #8894a04a;padding:14px 0 21px;margin-top:20px}
#ruling{pointer-events:auto;min-height:44px;gap:16px;font-weight:650;font-size:14px;padding:0 19px;background:#efd59d;color:#161510;border-radius:25px}
#ruling:hover{background:#ffedc7}
@keyframes appear{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}
:host(.expanded) .showcase{height:100dvh;z-index:20;border-radius:0;border:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}
:host(.expanded) #stage{flex:1;height:auto;min-height:0;touch-action:none}
:host(.expanded) .card{touch-action:none}
@media(max-width:759px){
 .bar{min-height:48px;padding:0 14px}.count h1{font-size:15px}.count svg{width:20px}.count{gap:7px}
 #stage{height:clamp(340px,min(101vw,49svh),445px);min-height:0}
 .bottom{flex-direction:column;padding:10px 12px;gap:8px}
 .modes{width:min(100%,440px);display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:3px;padding:3px}
 .modes button{padding:0 5px;font-size:13px;gap:6px;min-height:37px}
 #hint{font-size:12px;letter-spacing:.045em}
 .title div{font-size:clamp(9px,2.4cqw,12px)}
}
@container (min-aspect-ratio: 6/5){.title strong{font-size:12.3cqh}.title div{margin-top:1.35cqh}.crest{width:26cqh;margin-bottom:1.4cqh}}
@container (max-aspect-ratio: 6/5){
 #detail #next,#detail #prev{top:33%;width:39px;height:39px}
 #details{left:6%;right:6%;text-align:center;top:80%;transform:translateY(-50%)}
 #details h2{font-size:clamp(16px,5.3cqw,25px);margin:3px 0 5px}
 #meta{font-size:12px}#en{display:none}
 #stats{margin:0;padding:0 0 10px;font-size:12px;border:none}
 #ruling{min-height:40px;font-size:13px}
}
@container (max-height:360px){#stats{display:none}#details h2{margin:3px 0 7px} #ruling{min-height:38px}}
@media(max-height:510px) and (orientation:landscape){
 #stage{height:72svh;min-height:225px}
 .bar{min-height:40px}.bottom{padding:5px 12px}:host(.expanded) #hint{display:none}.modes button{min-height:30px}
 #details h2{font-size:20px}#stats{display:none}#en{margin-bottom:10px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition:none!important;animation:none!important}}

:host([hidden]){display:none!important}
#pages{display:flex;align-items:center;color:#e9cf90;font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}
#pages button{width:40px;height:40px;border-radius:50%}
#pages button:hover{background:#ffffff17}
#after svg{transform:rotate(180deg)}
.card .missing{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:42px;padding:26px;background:radial-gradient(ellipse at 50% 35%,var(--shade),#101824 84%);border:10px solid #151a23;outline:3px solid #e7ce94;outline-offset:-24px;color:#fff7db;font:600 53px/1.4 var(--serif);text-wrap:balance;text-align:center;word-break:normal}
.missing small{display:block;border-top:2px solid #dbbc7b;padding:23px 8px 0;font:normal 28px/1.5 sans-serif;letter-spacing:.12em}
.missing:before{content:"";width:39px;height:39px;border:3px double #e7ce94;transform:rotate(45deg);box-shadow:0 0 32px #e7ce9435}
@media(max-width:440px){
 .bar{gap:3px;padding:0 8px}.count{gap:5px}.count h1{font-size:14px;letter-spacing:.02em}.toolbar{margin:0;gap:0}
 #pages button,.toolbar button{width:35px}
}
@media(max-width:369px){.count svg{display:none}.modes button{gap:3px;padding:0 3px}.bottom{padding-inline:6px}#pages button{width:31px}}
@container (max-aspect-ratio: 6/5) and (max-height: 440px){#details h2{font-size:min(5cqw,19px);line-height:1.29}#stats{display:none}#details{top:79%}}
@container (max-height: 290px){#en{display:none}#details h2{font-size:17px}#meta{font-size:11px}}
/* Keep thumbnails flat. Only a single selected card needs full detail. */
button svg,a svg{pointer-events:none}
.light #pack{perspective:none}
.light .card{transform-style:flat;will-change:auto}
.light .card .face,.light .card .reverse{transform:none;backface-visibility:visible;-webkit-backface-visibility:visible;box-shadow:0 1px 2px #0008}
.light .edge,.light .face:after,.light .reverse,.light .turned .face{display:none}
.light .turned .reverse{display:block}
.light .card.hot{outline:1px solid #f7dd97;outline-offset:0}
.light .crest{filter:none}
[data-mode=wave] #sky,[data-mode=grid] #sky{display:none}
/* Ten full-width tap targets per row. Only the artwork is inset. */
.showcase[data-mode=grid]:not(.focused) #pack{
 display:grid;grid-template-columns:repeat(10,min(9.72cqw,16.1cqh));
 place-content:center;align-items:center;--cw:min(9.72cqw,16.1cqh)!important;
}
.showcase[data-mode=grid]:not(.focused) .card{
 position:relative;width:100%;height:auto;aspect-ratio:1/1.462;
 transform:none!important;opacity:1!important;pointer-events:auto!important;
}
.showcase[data-mode=grid]:not(.focused) .face{inset:3.2% 4%;box-shadow:none}
.showcase[data-mode=grid]:not(.focused) .card:is(:focus-visible,:hover) .face{outline:1px solid var(--gold)}
@media(max-width:759px) and (orientation:portrait){
 :host(:not(.expanded)) [data-mode=grid]:not(.focused) #stage{height:auto;aspect-ratio:1.57;min-height:0}
}
.light .missing{font-size:calc(var(--cw)*.14);gap:.76em;padding:.48em;border-width:.18em;outline-width:.06em;outline-offset:-.42em}
.light .missing small{font-size:.53em;padding:.8em .22em 0;border-top-width:.07em}
.light .missing:before{width:.74em;height:.74em;border-width:.06em;box-shadow:none}
</style>
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<symbol id="chev" viewBox="0 0 24 24"><path d="m14.5 5-7 7 7 7"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
<symbol id="expand" viewBox="0 0 24 24"><path d="M15 4h5v5M9 4H4v5m11 11h5v-5M9 20H4v-5"/></symbol>
<symbol id="shrink" viewBox="0 0 24 24"><path d="M20 9h-5V4M4 9h5V4m11 11h-5v5M4 15h5v5"/></symbol>
<symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" stroke-width="3.2"/></symbol>
<symbol id="play" viewBox="0 0 24 24"><path d="M6 4v16l13-8z" fill="currentColor"/></symbol>
<symbol id="orbit" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="11" ry="6.5" transform="rotate(-30 12 12)"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="18.8" cy="5.3" r="2.2" fill="currentColor"/></symbol>
<symbol id="wave" viewBox="0 0 24 24"><path d="M2 9v6m5-9v12m5-15v18m5-13v8m5-6v4" stroke-width="2.5"/></symbol>
<symbol id="grid" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/></symbol>
<symbol id="cards" viewBox="0 0 24 24"><rect x="9.5" y="4.5" width="11" height="16" rx="1.7" transform="rotate(10 15 12)"/><path d="M5.7 18.3 2.4 5.8Q2 4.5 3.6 4L12 2"/></symbol>
<symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
<symbol id="wing" viewBox="0 0 122 62">
<path d="M116 44C105 12 41 29 1 3c8 19 28 23 51 26C29 28 24 25 17 23c13 15 35 13 56 15C54 40 42 39 35 37c16 12 40 6 55 9-9 2-19 3-28 3 16 9 34-2 49 5l5-10Z" fill="currentColor" fill-opacity=".17"/>
<g stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="1.8"><path d="M113 41C100 16 43 30 1 3q10 20 48 25l22 3M17 24q13 15 62 14M36 37q17 12 55 8M63 49q12 5 34 2l13 2"/><path stroke-width="1.2" d="M10 10c29 20 88 11 97 36M88 48q12-1 17 3"/></g>
</symbol>
</defs></svg>
<section class="showcase" data-mode="orbit" aria-label="監修カード">
 <div class="bar">
  <div class="count"><svg><use href="#cards"/></svg><h1>監修カード</h1><span id="count"></span></div>
  <div id="pages" role="group" aria-label="周回するカード">
    <button id="before" aria-label="前のページ"><svg><use href="#chev"/></svg></button>
    <span aria-live="polite"></span>
    <button id="after" aria-label="次のページ"><svg><use href="#chev"/></svg></button>
  </div>
  <div class="toolbar">
   <button id="motion" aria-label="自動再生を一時停止"><svg><use href="#pause"/></svg></button>
   <button id="enlarge" aria-label="大きく表示"><svg><use href="#expand"/></svg></button>
  </div>
 </div>
 <div id="stage">
  <canvas id="sky" aria-hidden="true"></canvas>
  <div class="title" aria-hidden="true">
   <svg class="crest" viewBox="0 0 300 84">
    <use href="#wing" x="3" y="13" width="122" height="62"/><use href="#wing" width="122" height="62" x="3" y="13" transform="translate(300 0) scale(-1 1)"/>
    <g stroke="currentColor" stroke-width="1.5" fill="none"><ellipse cx="150" cy="9" rx="23" ry="6"/><path d="M150 17 175 46 150 78 125 46Z"/><circle cx="150" cy="46" r="19"/></g>
    <path fill="currentColor" d="M150 20c2 20 5 23 21 26-16 3-19 6-21 27-2-21-5-24-21-27 16-3 19-6 21-26Z"/>
   </svg>
   <strong>代行天使</strong>
   <div><i></i>THE AGENTS<i></i></div>
  </div>
  <div id="pack"></div>
  <div id="tip" role="status" hidden></div>
  <div id="detail" hidden>
   <button class="circle" id="dismiss" aria-label="拡大を閉じる"><svg><use href="#close"/></svg></button>
   <button class="circle" id="prev" aria-label="前のカード"><svg><use href="#chev"/></svg></button>
   <button class="circle" id="next" aria-label="次のカード"><svg><use href="#chev"/></svg></button>
   <div id="details" aria-live="polite">
    <small id="meta"></small><h2></h2><p id="en"></p><p id="stats"></p>
    <a id="ruling"><span>裁定を見る</span><svg><use href="#arrow"/></svg></a>
   </div>
  </div>
 </div>
 <div class="bottom">
  <div class="modes" role="group" aria-label="カードの表示方法">
   <button data-view="orbit" aria-pressed="true"><svg><use href="#orbit"/></svg>周回</button>
   <button data-view="wave" aria-pressed="false"><svg><use href="#wave"/></svg>ウェーブ</button>
   <button data-view="grid" aria-pressed="false"><svg><use href="#grid"/></svg>一覧</button>
  </div>
  <p id="hint" aria-live="polite">ドラッグで回転・タップで拡大</p>
 </div>
</section>
`;
const $=s=>root.querySelector(s);
const stage=$('#stage'), pack=$('#pack'), box=$('.showcase'), tip=$('#tip');

const tau=Math.PI*2, n=data.length, reduced=matchMedia('(prefers-reduced-motion: reduce)'),coarse=matchMedia('(pointer:coarse)');
const clamp=(x,l,h)=>Math.min(Math.max(x,l),h), wrap=x=>((x%n)+n)%n;
const tilts=[-16,12,-8,15,-13,9,-18,11,-6,17,-12,7];
const pageSize=12, totalPages=Math.ceil(n/pageSize);
const K=[120,120,140,160,160,120,170,90],C=[17,17,20,18,18,15,21,19];
let mode='orbit',paused=compact||reduced.matches,expanded=false,selected=-1,flipped=false,drag=null,hot=-1,virtual=-1;
let imageW,imageH;
function faceSize(){
 // Thumbnails never need full-size 3D faces, even on high-DPI desktop displays.
 box.classList.toggle('light',compact||selected<0);
 imageW=selected<0?(compact?88:152):(compact?256:384);
 imageH=imageW*1.462;
 pack.style.setProperty('--cw',imageW+'px');pack.style.setProperty('--ch',imageH+'px');
}
let W=0,H=0,bw=0,bh=0,arc=[],prev,age=0,phase=.5/pageSize,speed=0,id=0,inView=true,enabled=true;
let pointer={x:0,y:0,in:false,time:-1e5},motionSince=0,reset=true;
let group=0;
const onPage=i=>mode!=='orbit'||Math.floor(i/pageSize)===group;
function turnPage(delta){
 group=(group+delta+totalPages)%totalPages;
 age=0;clearPointer();controls();wake()
}
$('#before').onclick=()=>turnPage(-1);
$('#after').onclick=()=>turnPage(1);
$('#ruling').onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||selected<0)return;
 e.preventDefault();onOpen(data[selected].name,{mode,expanded,paused});
};
$('#count').textContent=n+'枚';
const cards=data.map((card,i)=>{
 const node=document.createElement('button');
 node.type='button';node.className='card';node.dataset.i=i;node.hidden=true;
 node.setAttribute('aria-label',card.name+'を拡大');
 node.innerHTML='<span class="reverse"></span><span class="edge"></span><span class="face"><img alt="" draggable="false"></span>';
 const img=node.querySelector('img');
 function fallback(){
  const face=node.querySelector('.face'),kind=document.createElement('small');
  face.classList.add('missing');
  face.style.setProperty('--shade',card.type==='spell'?'#167065':card.type==='trap'?'#803664':'#774937');
  face.textContent=card.name;
  kind.textContent=card.type==='monster'?'モンスター':card.kind;
  face.append(kind);
 }
 // Don't request images for other pages. Use the museum thumbnails until enlarged.
 let source='',failedPreview=false;
 function loadFace(full){
  if(!card.img||!img.parentNode)return;
  const preview=window.CARD_IMAGE_PREVIEWS?.[card.img];
  const src=(!full&&!failedPreview&&preview)||card.img;
  if(source===src)return;
  source=src;img.decoding='async';
  img.onerror=()=>{
   if(src===card.img){fallback();return}
   failedPreview=true;loadFace(true);
  };
  img.onload=()=>{
   const [t,r,b,l]=window.getCardScanMargins(src);
   const w=img.naturalWidth-l-r,h=img.naturalHeight-t-b;
   if(w>0&&h>0)Object.assign(img.style,{width:100*img.naturalWidth/w+'%',height:100*img.naturalHeight/h+'%',left:-100*l/w+'%',top:-100*t/h+'%'});
  };
  img.src=src;
 }
 if(!card.img)fallback();
 node.addEventListener('click',e=>{if(e.detail===0)inspect(i)});
 node.addEventListener('focus',()=>{if(selected<0&&node.matches(':focus-visible')){hot=i;wake()}});
 node.addEventListener('blur',()=>{if(hot===i)hot=-1;tip.hidden=true;wake()});
 pack.append(node);
 return {node,i,loadFace,target:new Float64Array(8),seed:Math.sin(i*91.7)*.5+.5,p:new Float64Array(9),v:new Float64Array(9),shine:-1};
});
function path(){
 arc=[];let length=0,last;
 const rx=W*.5-bw*.72,ry=H*.5-bh*.66;
 for(let j=0;j<=720;j++){
  const a=tau*j/720,root=x=>Math.sign(x)*Math.sqrt(Math.abs(x));
  const x=W/2+rx*root(Math.sin(a)),y=H/2-ry*root(Math.cos(a));
  if(last)length+=Math.hypot(x-last.x,y-last.y);
  arc.push(last={x,y,d:length});
 }
 for(const v of arc)v.d/=length;
}
function at(u){
 u-=Math.floor(u);
 let a=0,b=720;while(a+1<b){let mid=(a+b)>>1;if(arc[mid].d<u)a=mid;else b=mid}
 const p=arc[a],q=arc[b],t=(u-p.d)/(q.d-p.d);
 return [p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t];
}
function drawSky(){
 const s=$('#sky');
 if(mode!=='orbit'){s.width=s.height=0;return}
 const d=Math.min(1,1024/Math.max(W,H));
 s.width=W*d;s.height=H*d;
 const c=s.getContext('2d');if(!c)return;c.scale(d,d);
 let seed=53265;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const short=Math.min(W,H);
 for(let i=0;i<W*H/710;i++){
  const x=rnd()*W,y=rnd()*H,r=.22+rnd()*.9;
  c.fillStyle=i%3?'#d3efff':'#fadd9a';c.globalAlpha=.1+.6*rnd();
  c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  if(i%16===0){c.globalAlpha=.55;c.fillRect(x-.34,y-r*4,.68,8*r);c.fillRect(x-r*4,y-.34,8*r,.68)}
 }
 c.translate(W/2,H/2);
 const radius=Math.min(W*.34,H*.468);
 c.strokeStyle='#eccb88';c.lineWidth=.7;
 for(const [scale,alpha] of [[.825,.13],[.907,.19],[.935,.24],[1,.17],[1.28,.092]]){
  c.globalAlpha=alpha;c.beginPath();c.arc(0,0,radius*scale,0,tau);c.stroke();
 }
 c.globalAlpha=.24;
 for(let i=0;i<120;i++){
  c.rotate(tau/120);c.beginPath();c.moveTo(0,radius*.935);c.lineTo(0,radius*(i%5===0?.99:.955));c.stroke();
  if(i%15===0){c.fillStyle='#f5dc9e';c.beginPath();c.arc(0,radius*.908,2.6,0,tau);c.fill()}
 }
 c.globalAlpha=.15;c.beginPath();c.ellipse(0,0,W*.52,short*.31,-.30,0,tau);c.stroke();
 c.globalAlpha=.095;c.beginPath();c.ellipse(0,0,W*.53,short*.32,.3,0,tau);c.stroke();
}
function size(){
 if(!stage.clientWidth||!stage.clientHeight)return;
 W=stage.clientWidth;H=stage.clientHeight;
 // Reserve space on short edges so the cards never hide the centre lettering.
 bw=Math.min(W*.185,H*.224,162);bh=bw*1.462;
 faceSize();
 path();drawSky();reset=true;clearPointer();wake();
}
function icon(btn,sym,label){
 btn.setAttribute('aria-label',label);btn.title=label;btn.querySelector('use').setAttribute('href','#'+sym)
}
function controls(){
 const focus=selected>=0;
 if(!focus&&mode==='wave')reset=true;
 $('#pages').hidden=focus||mode!=='orbit'||totalPages<2;
 $('#pages span').textContent=(group+1)+' / '+totalPages;
 faceSize();
 for(const a of cards){
  const visible=focus?a.i===selected:onPage(a.i);
  if(visible){
   if(a.node.hidden)a.entering=true;
   if(!focus)a.node.classList.remove('turned','hot');
   a.loadFace(focus);
  }
  a.node.hidden=!visible;
  a.node.tabIndex=visible?0:-1;
  a.node.setAttribute('aria-hidden',!visible);
 }
 $('#motion').hidden=mode==='grid'||focus;
 icon($('#motion'),paused?'play':'pause',paused?'自動再生':'自動再生を一時停止');
 icon($('#enlarge'),expanded?'shrink':'expand',expanded?'元の大きさに戻す':'大きく表示');
 $('.modes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode));
 const tap=(coarse.matches||navigator.maxTouchPoints>0)?'タップ':'クリック';
 $('#hint').textContent=focus?'カードを'+tap+'で裏返す　・　左右で切り替え':
   (mode==='orbit'?'ドラッグで回転　・　'+tap+'で拡大':mode==='wave'?'横になぞって選択　・　'+tap+'で拡大':'カードを'+tap+'で拡大');
}
function clearPointer(){
 pointer.in=false;pointer.time=-1e5;hot=virtual=-1;tip.hidden=true;
 if(drag){drag=null;stage.classList.remove('dragging')}
}
function changeMode(m,again=false){
 if(m===mode&&!again&&selected<0)return;
 if(selected>=0)collapse(false);
 mode=m;box.dataset.mode=mode;speed=0;clearPointer();controls();
 reset=true;
 drawSky();wake()
}
function inspect(i){
 if(selected===i){flipped=!flipped;cards[i].node.setAttribute('aria-label',data[i].name+(flipped?'の表面を表示':'を裏返す'));wake();return}
 const d=data[i],opening=selected<0;selected=i;group=Math.floor(i/pageSize);flipped=false;clearPointer();speed=0;
 if(opening&&mode!=='orbit')reset=true;
 box.classList.add('focused');$('#detail').hidden=false;
 $('#meta').textContent=String(i+1).padStart(2,'0')+' / '+n+'　 '+d.kind;
 $('#details h2').textContent=d.name;$('#en').textContent=d.en;$('#stats').textContent=d.stats;
 $('#ruling').href='#card='+encodeURIComponent(d.name);
 $('#ruling span').textContent=d.qa?'裁定を見る（'+d.qa+'件）':'カード情報を見る';
 for(const a of cards){
  a.node.tabIndex=a.i===i?0:-1;
  a.node.setAttribute('aria-hidden',a.i!==i);
  a.node.setAttribute('aria-label',data[a.i].name+(a.i===i?'を裏返す':'を拡大'));
  if(a.i===i&&!opening&&!reduced.matches){a.p[0]=W*(a.i%2?.38:.62);a.p[1]=H*.45;a.p[4]=-45;a.p[5]=0;a.p[6]=.6}
 }
 if(opening){dialog.scrollTop=0;$('#dismiss').focus({preventScroll:true})}
 controls();wake()
}
function collapse(restore=true){
 if(selected<0)return;
 const old=selected;selected=-1;flipped=false;
 box.classList.remove('focused');$('#detail').hidden=true;clearPointer();
 cards.forEach(a=>{a.node.removeAttribute('aria-hidden');a.node.tabIndex=0;a.node.setAttribute('aria-label',data[a.i].name+'を拡大');a.entering=true});
 controls();
 if(restore)cards[old].node.focus({preventScroll:true});
 wake()
}
function expand(){
 expanded=!expanded;host.classList.toggle('expanded',expanded);
 dialog.scrollTop=0;controls();size();
}
$('.modes').onclick=e=>{const btn=e.target.closest('[data-view]');if(btn)changeMode(btn.dataset.view)};
$('#motion').onclick=()=>{paused=!paused;speed=0;clearPointer();controls();wake()};
$('#enlarge').onclick=expand;$('#dismiss').onclick=()=>collapse();
$('#prev').onclick=()=>inspect(wrap(selected-1));$('#next').onclick=()=>inspect(wrap(selected+1));
dialog.addEventListener('keydown',e=>{
 if(expanded&&e.key==='Tab'){
  const controls=[...box.querySelectorAll('a,button')].filter(b=>b.tabIndex>=0&&b.offsetWidth>0&&b.closest('[hidden]')===null);
  if(e.shiftKey&&root.activeElement===controls[0]){e.preventDefault();controls.at(-1).focus()}
  if(!e.shiftKey&&root.activeElement===controls.at(-1)){e.preventDefault();controls[0].focus()}
 }
 if(!enabled||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='Escape'&&(selected>=0||expanded)){e.preventDefault();if(selected>=0)collapse();else expand();return}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  const step=e.key==='ArrowRight'?1:-1;
  if(selected>=0){e.preventDefault();inspect(wrap(selected+step))}
  else if(root.activeElement?.classList.contains('card')){
   e.preventDefault();
   const index=wrap(Number(root.activeElement.dataset.i)+step);
   if(!onPage(index))turnPage(step);
   cards[index].node.focus({preventScroll:true})
  }
  else if(mode==='orbit'){speed+=step*.4;wake()}
 }
},{signal});
function locate(e){
 const r=stage.getBoundingClientRect();
 return {x:e.clientX-r.left,y:e.clientY-r.top,in:true,time:performance.now()}
}
function hit(target){
 const el=target.closest('.card');return el?+el.dataset.i:-1
}
function waveHit(x){return clamp(Math.round((x/W-.065)/.84*(n-1)),0,n-1)}
// Touch browsers may retarget a tap to a newly visible close or link button
// after pointerup changes the layout. Only accept a fresh press on those buttons.
let stagePress=false;
stage.addEventListener('click',e=>{
 if(stagePress&&e.detail>0){e.preventDefault();e.stopPropagation()}
 stagePress=false;
},true);
stage.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 stagePress=!e.target.closest('#detail');
 if(!stagePress)return;
 pointer=locate(e);const i=hit(e.target);
 drag={id:e.pointerId,i,x:pointer.x,y:pointer.y,sx:pointer.x,sy:pointer.y,t:pointer.time,moved:false,vx:0,vy:0};
 stage.setPointerCapture(e.pointerId);speed=0;
 hot=mode==='wave'&&i<0?waveHit(pointer.x):i;
 if(selected<0&&mode==='orbit')stage.classList.add('dragging');
 wake()
});
stage.addEventListener('pointermove',e=>{
 if(!e.isPrimary||e.target.closest('#detail'))return;
 const m=locate(e);pointer=m;
 if(drag){
  const dx=m.x-drag.x,dy=m.y-drag.y,dt=clamp(m.time-drag.t,5,80);
  drag.moved||=Math.hypot(m.x-drag.sx,m.y-drag.sy)>=6;
  if(drag.moved&&mode==='orbit'&&selected<0){
   if(drag.i<0){
    const d=(dx*(H/2-m.y)+dy*(m.x-W/2));
    const inc=Math.hypot(m.x-W/2,m.y-H/2)<Math.min(W,H)*.18?dx/(W*2.1):d/(W*H*1.25);
    phase+=inc;speed=clamp(inc*1000/dt,-1.2,1.2);
   }else{
    drag.vx=clamp(.42*drag.vx+.58*dx/dt,-4,4);drag.vy=clamp(.42*drag.vy+.58*dy/dt,-4,4);
   }
  }
  drag.x=m.x;drag.y=m.y;drag.t=m.time;
 }
 if(selected<0){
  if(mode==='wave'){hot=waveHit(m.x)}
  else if(!drag){
   const candidate=hit(e.target);
   if(candidate>=0||hot<0||Math.hypot(m.x-cards[hot].p[0],m.y-cards[hot].p[1])>bw*.8)hot=candidate
  }
 }
 wake()
});
function release(e,cancel=false){
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;stage.classList.remove('dragging');
 if(cancel||performance.now()-d.t>120)speed=0;
 if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
 const m=locate(e);hot=-1;pointer.in=false;tip.hidden=true;
 if(!cancel){
  const dx=m.x-d.sx,dy=m.y-d.sy,move=d.moved||Math.hypot(dx,dy)>=6;
  if(selected>=0){
   if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy))inspect(wrap(selected+(dx<0?1:-1)));
   else if(!move){if(d.i===selected)inspect(selected);else collapse(false)}
  }else if(move&&mode==='orbit'&&d.i>=0&&!reduced.matches){
   const a=cards[d.i],f=(m.time-d.t>90?0:1);
   a.v[0]=d.vx*840*f;a.v[1]=d.vy*840*f;a.v[5]=d.vx*95*f;
  }else if(!move&&d.i>=0)inspect(d.i);
  else if(mode==='wave'&&move){virtual=waveHit(m.x);pointer.time=m.time}
 }
 wake()
}
stage.addEventListener('pointerup',e=>release(e));stage.addEventListener('pointercancel',e=>release(e,true));
stage.addEventListener('lostpointercapture',e=>release(e,true));
stage.addEventListener('pointerleave',e=>{if(!drag&&e.pointerType!=='touch'){clearPointer();wake()}});
window.addEventListener('blur',()=>{clearPointer();wake()},{signal});
stage.addEventListener('wheel',e=>{
 if(mode!=='orbit'||selected>=0||e.ctrlKey)return;
 if(expanded||Math.abs(e.deltaX)>Math.abs(e.deltaY))e.preventDefault();
 speed+=clamp((e.deltaY+e.deltaX)*.00086,-.17,.17);wake()
},{passive:false});
// Passive playback is paced at 30 fps. A drag or a new pointer position can
// still request an immediate frame. Never schedule frames for a resting grid.
let urgent=false;
function wake(){
 urgent=true;
 if(enabled&&inView&&!document.hidden&&!id){prev=performance.now();id=requestAnimationFrame(tick)}
}
function showTip(){
 if(selected>=0||hot<0||(drag&&mode!=='wave')||!pointer.in){tip.hidden=true;return}
 tip.hidden=false;
 if(tip.textContent!==data[hot].name)tip.textContent=data[hot].name;
 const half=tip.offsetWidth/2+6,showBelow=pointer.y<60;
 tip.style.left=clamp(pointer.x,half,W-half)+'px';
 tip.style.top=(showBelow?pointer.y+56:pointer.y-17)+'px';
}
// In the wave view only lift changes. Cache the rest of the pose and leave
// cards beyond the moving wave untouched once their springs have settled.
function waveFrame(now,dt,snap,flow){
 const held=virtual>=0&&now-pointer.time<1150;
 const waveX=pointer.in?pointer.x:held?W*(.065+.84*virtual/(n-1)):flow?W*(.485+.406*Math.sin(motionSince*.88)):-W;
 const peak=Math.min(H*.225,W*.239);
 let moving=false;
 for(const a of cards){
  const {i,node,p,v}=a;
  const f=i/(n-1),x=(.065+.84*f)*W;
  const width=Math.min(W*.339,H*.319)*(.75+.36*f);
  const distance=(x-waveX)/Math.max(W*.063,width*.31);
  const target=Math.abs(distance)>2.6?0:peak*Math.exp(-distance*distance);
  const active=hot===i||held&&virtual===i;
  if(!reset&&!a.entering&&a.waveActive===active&&p[8]===target&&v[8]===0)continue;
  if(reset||a.entering||snap){
   p[8]=target;v[8]=0;a.entering=false;
  }else{
   const h=dt/2;
   for(let j=0;j<2;j++){v[8]+=((target-p[8])*70-v[8]*12.5)*h;p[8]+=v[8]*h}
   if(Math.abs(target-p[8])<.12&&Math.abs(v[8])<1){p[8]=target;v[8]=0}
   else moving=true;
  }
  const y=H*(.635+.087*f)-p[8],s=width/imageW;
  const sx=s*(.855+.045*f+.075*p[8]/peak);
  const transform='translate('+(x-imageW/2).toFixed(1)+'px,'+(y-imageH/2).toFixed(1)+'px) rotate('+(-5+3*f-v[8]*.004).toFixed(1)+'deg) scale('+sx.toFixed(4)+','+s.toFixed(4)+')';
  if(a.waveTransform!==transform||reset)node.style.transform=transform;
  a.waveTransform=transform;
  const order=10+i+(active?80:Math.round(50*p[8]/peak));
  if(a.waveOrder!==order||reset)node.style.zIndex=order;
  a.waveOrder=order;
  if(a.waveActive!==active||reset)node.classList.toggle('hot',active);
  a.waveActive=active;
  if(reset){a.lastOpacity='1';node.style.opacity='1';node.style.pointerEvents='auto'}
 }
 reset=false;
 if(moving||held||(flow&&!pointer.in))id=requestAnimationFrame(tick);
}
function tick(now){
 id=0;if(!enabled||!inView||document.hidden||!W||!H)return;
 if(mode==='grid'&&selected<0){showTip();return}
 if(!urgent&&!drag&&selected<0&&now-prev<(compact?39:32)){id=requestAnimationFrame(tick);return}
 urgent=false;
 const dt=clamp((now-prev)/1000,.001,.05),h=dt*.25;prev=now;
 const snap=reduced.matches,flow=selected<0&&!paused;
 age+=dt;
 if(flow&&(mode!=='orbit'||(hot<0&&!drag)))motionSince+=dt;
 showTip();
 if(mode==='wave'&&selected<0){waveFrame(now,dt,snap,flow);return}
 if(!drag&&mode==='orbit'&&selected<0){
  phase+=((flow&&hot<0?.035/tau:0)+speed)*dt;
  speed*=.93**(dt*60);if(Math.abs(speed)<.00005)speed=0;
 }
 const mx=pointer.in?clamp(pointer.x/W-.5,-.5,.5):0,my=pointer.in?clamp(pointer.y/H-.5,-.5,.5):0;
 const portrait=W/H<=1.2;
 const idle=mode==='orbit'&&flow&&hot<0&&!drag;
 let moving=false;
 for(const a of cards){
  if(a.node.hidden)continue;
  const {node,i,p,v}=a;let x,y,z=0,rx=0,ry=0,rz=0,scale=1,alpha=1;
  const active=hot===i&&selected<0,t=motionSince,depth=.6+a.seed*.8;
  const throwing=drag&&drag.i===i&&drag.moved&&mode==='orbit'&&selected<0;
  const first=snap||compact?0:.13+(i%pageSize)*.042;
  if(selected<0){
   const offset=group*pageSize;
   [x,y]=at(phase+(i-offset)/Math.min(pageSize,n-offset));
   x-=mx*bw*.18*depth;y+=Math.sin(t*.7+i*1.7)*Math.min(4,H*.007)-my*bw*.13*depth;
   rx=-my*16;ry=mx*22;rz=tilts[i%tilts.length]+Math.sin(t*.57+i*1.2)*2.5;
   z=(y/H-.5)*64+a.seed*10;scale=.962+(y/H-.5)*.078;
   const relief=clamp((W/H-1)*1.6,0,1)*clamp((.38-Math.abs(.5-x/W))/.185,0,1);
   y+=Math.sign(y-H/2)*bh*.12*relief;scale*=1-.20*relief;
   if(pointer.in&&!drag&&!active&&selected<0&&!snap){
    const dx=x-pointer.x,dy=y-pointer.y,d=Math.max(.1,Math.hypot(dx,dy));
    const push=Math.max(0,1-d/(1.25*bw))*bw*.32;
    x+=dx/d*push;y+=dy/d*push
   }
   if(active){z=74;scale*=1.11;rz*=.43}
   if(throwing){x=drag.x;y=drag.y;scale=1.12;z=114;rz=tilts[i%tilts.length]+drag.vx*5;ry=drag.vx*5;rx=-drag.vy*4}
   if(age<first){x=W/2;y=H/2;scale=.13;alpha=0}
  }else{
   scale=portrait?Math.min(W*.57,H*.528/1.462)/bw:Math.min(W*.294,H*.748/1.462)/bw;
   z=100;x=W*(portrait?.5:.309);y=H*(portrait?.342:.505);
   rz=0;ry=(flipped?180:0)+mx*11;rx=-my*10;
  }
  const dest=a.target;
  dest[0]=x;dest[1]=y;dest[2]=z;dest[3]=rx;dest[4]=ry;dest[5]=rz;dest[6]=scale;dest[7]=alpha;
  if(reset||a.entering){
   a.entering=false;p.set(dest);v.fill(0);
   if(age<first&&mode==='orbit'&&selected<0){p[0]=W*.5;p[1]=H*.5;p[6]=.15;p[7]=0}
  }
  for(let j=0;j<8;j++){
   if(p[j]===dest[j]&&v[j]===0)continue;
   if(selected<0&&(j===2||j===3||j===4)){p[j]=dest[j];v[j]=0;continue}
   if(snap||throwing&&j<2){p[j]=dest[j];v[j]=0;continue}
   for(let step=0;step<4;step++){v[j]+=((dest[j]-p[j])*K[j]-v[j]*C[j])*h;p[j]+=v[j]*h}
   if(Math.abs(dest[j]-p[j])<(j<6?.04:.0006)&&Math.abs(v[j])<(j<6?.35:.005)){p[j]=dest[j];v[j]=0}
   else moving=true
  }
  const px=p[0],py=p[1],pz=p[2];
  const tilt=p[3];
  if(compact||selected<0){
   const facing=Math.cos(p[4]*Math.PI/180),scale2d=Math.max(.03,p[6])*bw/imageW;
   node.classList.toggle('turned',facing<0);
   node.style.transform='translate('+(px-imageW/2).toFixed(2)+'px,'+(py-imageH/2).toFixed(2)+'px) rotate('+p[5].toFixed(2)+'deg) scale('+(scale2d*Math.max(.015,Math.abs(facing))).toFixed(5)+','+scale2d.toFixed(5)+')';
  }else node.style.transform='translate3d('+(px-imageW/2).toFixed(2)+'px,'+(py-imageH/2).toFixed(2)+'px,'+pz.toFixed(2)+'px) rotateZ('+p[5].toFixed(2)+'deg) rotateX('+tilt.toFixed(2)+'deg) rotateY('+p[4].toFixed(2)+'deg) scale('+(Math.max(.03,p[6])*bw/imageW).toFixed(5)+')';
  const opacity=clamp(p[7],0,1).toFixed(2),order=String(selected===i||throwing?999:Math.round(180+pz));
  if(a.lastOpacity!==opacity){a.lastOpacity=opacity;node.style.opacity=opacity}
  if(node.style.zIndex!==order)node.style.zIndex=order;
  const events=p[7]<.3?'none':'auto';
  if(node.style.pointerEvents!==events)node.style.pointerEvents=events;
  if(!compact&&selected>=0){
   const shine=Math.round(clamp(52+mx*68+p[4]*.34,0,100));
   if(shine!==a.shine){node.style.setProperty('--glint',shine+'%');a.shine=shine}
  }
  node.classList.toggle('hot',active&&!throwing);
 }
 reset=false;
 if(idle||moving||speed||(!snap&&!compact&&mode==='orbit'&&age<.67))id=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(id);id=0;clearPointer()}else wake()},{signal});
reduced.addEventListener?.('change',()=>{paused=compact||reduced.matches;controls();wake()},{signal});
const resize=new ResizeObserver(()=>{if(W!==stage.clientWidth||H!==stage.clientHeight)size()});
const view=new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)wake()});
resize.observe(stage);view.observe(stage);
host.restoreView=view=>{
 const index=data.findIndex(d=>d.name===view.name);
 if(index<0)return;
 paused=view.paused;changeMode(view.mode);
 if(view.expanded!==expanded)expand();
 inspect(index);size();
};
size();controls();wake();
return ()=>{
 delete host.restoreView;
 enabled=false;cancelAnimationFrame(id);resize.disconnect();view.disconnect();
 const canvas=$('#sky');canvas.width=canvas.height=0;
 for(const img of pack.querySelectorAll('img')){img.onload=img.onerror=null;img.removeAttribute('src')}
 listeners.abort();root.replaceChildren();host.hidden=true;host.classList.remove('expanded');
};
};
})();
