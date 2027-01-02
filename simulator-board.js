// チェーン計算。カードと検索語は本サイトから取得し、入力は収縮ちゃんを離れると破棄する。
window.ShrinkBoard = (() => {
"use strict";
const {effects:base,byName,gunner,special,library,options,modeOf}=ShrinkEngine;
const {actions,choices,run}=ShrinkChain;
const effects={...base,...actions},db=ShrinkCards;
const host=document.createElement('div');
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{color-scheme:dark;--bg:#070e19;--edge:#2b4055;--light:#edfbff;--sub:#adc0d5;--mint:#70f4e5;--cyan:#82e9ff;--gold:#ffda79;--plus:#78ffb7;--minus:#ff8286;--lcd:#081322;--spacing:10px;font-family:-apple-system,BlinkMacSystemFont,"Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic",sans-serif;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;font-weight:600}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}

h1,h2,p{margin:0}
button,input{color:inherit;font:inherit}
button{border:0;background:transparent;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.38em;border-radius:9px;touch-action:manipulation;transition:background-color .15s,filter .15s}
button:focus-visible,input:focus-visible{outline:2px solid var(--mint);outline-offset:2px}
button:enabled:active{filter:brightness(1.4)}
button:disabled{cursor:default}
@media(hover:hover){button:enabled:hover{filter:brightness(1.17);background-color:#68cbff13}}
.ico{height:1.23em;width:1.23em;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vertical-align:middle}
main{max-width:510px;width:100%;margin:auto;padding:calc(env(safe-area-inset-top) + 14px) 14px calc(env(safe-area-inset-bottom) + 10px);display:flex;flex-direction:column;gap:var(--spacing);container-type:inline-size}
header,.brand,.eras,.modalHeader,.rowhead,.pool,#line,footer,.msg,.rowname,.heroBody button span,.addbtn{display:flex;align-items:center}
header,.modalHeader,.rowhead,.pool,#line,footer{justify-content:space-between}
header{margin:0 1px 3px;gap:4px}
.brand{color:var(--mint);gap:8px}
.brand>svg{width:10cqw;max-width:41px;filter:drop-shadow(0 0 8px #2deded55)}
.eyebrow{font-size:clamp(9px,2.69cqw,12px);line-height:1.45;letter-spacing:.02em;color:#b4cada;white-space:nowrap}
h1{font-size:clamp(21px,6.05cqw,27px);letter-spacing:.07em;line-height:1.4;margin-left:-.45em;font-weight:900;color:#f6ffff;transform:skew(-6deg)}
.eras{border-radius:11px;background:#06101e;box-shadow:inset 0 0 0 1px #344859;padding:4px;gap:2px}
.eras button{border-radius:7px;color:#afc0d5;font:bold clamp(12px,3.4cqw,15px) Arial,sans-serif;height:31px;min-width:11cqw}
.eras [aria-pressed=true]{background:#19454e;box-shadow:inset 0 0 0 1px #378184;color:#88fff4}
#hero,.slot,.zeroes,#original{position:relative;border:1px solid var(--edge);background:linear-gradient(118deg,#162738,#101d2c 72%);border-radius:14px;box-shadow:inset 0 1px #ffffff06,0 6px 18px #030c180e}
#hero{--accent:var(--cyan);isolation:isolate;display:grid;grid-template-columns:21.8% 1fr;gap:3.4%;padding:11px 12px;align-items:center;border-color:#3a657f;overflow:hidden;background:radial-gradient(ellipse 70% 140% at 0 20%,#224764,transparent),linear-gradient(115deg,#182b44,#0e1f30 62%,#102739)}
#hero:before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(125deg,#a1d9ff07 0px,transparent 1px 6px);mask-image:linear-gradient(90deg,black,transparent)}
#hero:after,#original:after{content:"";position:absolute;left:31%;right:31%;bottom:0;height:2px;background:linear-gradient(90deg,transparent,var(--accent),transparent);box-shadow:0 0 8px #95faff36;opacity:.76}
.heroCard{display:block;align-self:center;position:relative;border-radius:4px;box-shadow:0 4px 12px #0009,0 0 0 1px #edd99788;transform:rotate(-3deg);margin-left:1px}
img{display:block;object-fit:contain;height:auto;width:100%;border-radius:inherit}
.heroBody{min-width:0;display:grid;gap:7px}
#selectMonster{width:100%;justify-content:space-between;gap:6px;padding:0 0 0 10px;border:1px solid #44647d;min-height:38px;background:#091929af;overflow:hidden}
#name{text-align:left;font-size:clamp(15px,4.45cqw,20px);line-height:1.25;letter-spacing:.035em;padding:5px 0;overflow-wrap:anywhere}
#selectMonster span{background:#214258a1;align-self:stretch;gap:4px;padding:0 10px;border-left:1px solid #385669;color:#cbf6ff;white-space:nowrap;font-size:13px}
.finalTitle{display:flex;align-items:center;gap:9px;color:var(--accent);font-size:12px;letter-spacing:.12em;justify-content:center;line-height:1.3}
.finalTitle:before,.finalTitle:after{content:"";height:1px;background:linear-gradient(90deg,transparent,currentColor);opacity:.42;flex:1}
.finalTitle:after{transform:scaleX(-1)}
.stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;align-items:stretch;font-family:Arial,sans-serif}
.stat{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;border:1px solid #293f55;border-radius:8px;background:repeating-linear-gradient(0deg,#759bff04 0,#759bff04 1px,transparent 1px 3px),linear-gradient(#050f1dcf,#0a1828);box-shadow:inset 0 2px 6px #0004;padding:6px 3px;color:#d8edff}
.legend{display:flex;gap:3px;align-items:center;font-size:10.5px;letter-spacing:.12em;line-height:1.1;font-weight:800;color:#ffc088}
.def .legend{color:#83d5ff}
.legend .ico{width:13px;height:13px;stroke-width:2.4}
.number{position:relative;display:block;overflow:hidden;max-width:100%;width:100%;height:5.3cqw;text-align:center;line-height:1}
.number>svg{width:100%;height:100%;display:block;margin:auto;overflow:visible}
.number.empty{color:#294055}
.number.empty>svg{opacity:.48}
#final .number{height:7cqw;max-height:35px}
#final .stat{padding:6px 4px 7px}
#final .legend{font-size:11px}
#hero.done{--accent:var(--gold);border-color:#b6924d;background:radial-gradient(ellipse 100% 155% at 80% 120%,#49391e80,transparent),linear-gradient(110deg,#1d303e,#141e2a)}
#hero.done .stat{color:var(--gold);border-color:#96764896;background:#171717b0}
#hero.done .number{filter:drop-shadow(0 0 5px #ffbd3677)}
.zeroes{overflow:hidden;background:#122132}
.area+.area{border-top:1px solid #2c4052}
.pool .find,.rowhead .find{margin-left:auto;display:flex;align-items:center;justify-content:center;gap:5px;font-size:12px;color:#a5cfde;white-space:nowrap;font-weight:bold}
#chain{display:flex;flex-direction:column;gap:var(--spacing);position:relative}
.slot{--accent:var(--mint);padding:0 11px 10px;position:relative;isolation:isolate;transition:border-color .18s,background .2s;overflow:visible}
.rowhead{height:34px;font-size:13px;gap:5px;letter-spacing:.045em;color:#9bf4ea}
.rowhead .find{height:33px;padding:0 3px 0 10px}
.rowhead .find .ico{width:15px}
.rowname{gap:7px}
.rowname .ico{color:#65d6d2;width:16px;height:16px}
.no{font:italic 800 17px Arial;margin-left:-4px}
.tools{display:flex;align-items:center;gap:4px}
.tools button{width:30px;height:32px;color:var(--sub);font-size:14px}
.tools button[aria-label^=チェーン]{color:#a6e1ea}
.tools:before{content:"";width:1px;height:14px;background:#374b5a;margin-left:5px}
.bodyrow{display:grid;grid-template-columns:minmax(0,1.06fr) minmax(0,1fr);gap:6px;align-items:center}
.pick{display:flex;justify-content:flex-start;gap:9px;min-width:0;border-radius:4px;text-align:left}
.pic{width:10.4cqw;flex:none;max-width:49px;border-radius:3px;box-shadow:0 2px 5px #0009;position:relative;isolation:isolate;overflow:hidden}
.pic img{position:relative;z-index:1;border-radius:3px}
.detail{display:grid;gap:4px;min-width:0}
.detail b{font-size:clamp(15px,4.3cqw,18px);line-height:1.28;overflow-wrap:anywhere}
.detail .long{font-size:clamp(12px,3.15cqw,15px)}
.detail small{font-size:clamp(11px,2.99cqw,13.5px);font-weight:600;line-height:1.4;color:#c0d3e4;overflow-wrap:anywhere}
.forward{position:absolute;left:calc(50% - 12px);width:24px;height:16px;border-radius:6px;top:calc(-9px - var(--spacing)/2);background:#132539;box-shadow:0 0 0 1px #385369;color:#7fbdcf;z-index:3;pointer-events:none}
.forward .ico{width:100%;height:100%;stroke-width:3;display:block}
#adder{display:flex;justify-content:center}
#adder button{font-size:13px;font-weight:700;letter-spacing:.04em;width:100%;height:36px;gap:7px;border:1px dashed #375369;color:#b9d2e2;background:#15283b66}
#adder .ico{color:var(--mint)}
#amount{font:bold 11.5px Arial;letter-spacing:.08em;color:#86a5bd;margin-left:3px}
#adder[hidden]{display:none}
.blank{min-height:45px;border:1px dashed #39536a;width:100%;color:#b6cada;background:#0d1926;font-size:13px}
#original{display:flex;gap:8px;align-items:center;justify-content:space-between;--accent:#aeccde;padding:8px 12px;background:linear-gradient(120deg,#203247,#102031)}
#original h2{font-size:clamp(13px,3.55cqw,16px);line-height:1.42;letter-spacing:.03em;color:#d1e2f1;white-space:nowrap}
#initial{flex:1}
#initial .stat{padding:5px 0 5px 8px;border:0;box-shadow:none;background:none;border-radius:0;border-left:1px solid #395168;color:#f2f8ff}
#initial .number{height:6.1cqw;max-height:30px}
#initial .legend{font-size:11px}
#initial .stats{gap:5px}
@container (min-width:376px){.short{display:none}}
.area .slot{padding:7px 10px 8px;background:#0d1928;border-radius:9px;margin:0 6px 7px}
.area .slot .rowhead{height:0;position:absolute;top:15px;right:8px;z-index:4}
.area .slot .bodyrow{margin-right:24px}
.area .tools:before{display:none}
.foot{display:grid;gap:8px}
#line{gap:6px;min-height:28px}
.msg{font-size:clamp(11px,3.18cqw,14px);line-height:1.45;gap:7px;color:#bdcfe1;letter-spacing:.018em}
.msg:before{content:"";flex:none;width:6px;height:6px;border-radius:50%;background:var(--mint);box-shadow:0 0 8px #4dcbdc77;margin-left:3px}
.msg.complete{color:var(--gold)}
.msg.complete:before{background:var(--gold)}
#rate{min-height:29px;font:700 13px Arial;border-radius:8px;color:#bdd8e7;padding:4px 11px;background:#162637;border:1px solid var(--edge)}
.controls{display:grid;grid-template-columns:1fr 50px;gap:9px}
.controls button{min-height:49px;border-radius:12px;font-size:17px;font-weight:800;letter-spacing:.08em}
#start{background:linear-gradient(107deg,#62e1d6,#83f4eb 45%,#58d6ec);color:#041e28;border:1px solid #bafff7a3;box-shadow:inset 0 -2px #12556225,0 5px 18px #4ef8ed15}
#reset{color:#bad5e6;background:#142739;border:1px solid #375168}
footer{gap:5px;color:#829db5;font:700 10px Arial;letter-spacing:.10em}
footer button{font:inherit;font-size:11.5px;letter-spacing:.01em;min-height:32px;color:#adc3d4}
.divider{opacity:.5}
@media(min-width:600px){
 main{margin:clamp(12px,3vh,48px) auto;max-width:530px;padding:22px;box-shadow:0 32px 95px #0006,0 2px 1px #ffffff08 inset;border:1px solid #294158;border-radius:24px;background:linear-gradient(165deg,#0d1b2b,#091423 72%)}
 body:before{background:radial-gradient(ellipse at 50% 16%,#17405f66,transparent 65%),linear-gradient(90deg,#10223444 1px,transparent 1px),linear-gradient(#10223444 1px,transparent 1px),#070f19;background-size:auto,54px 54px,54px 54px,auto}
}
@media(max-height:815px),(max-width:370px){
 :host{--spacing:8px}
 main{padding:10px}
 .slot{padding-bottom:8px}
 .rowhead{height:31px}
 .heroBody{gap:5px}
 #hero{padding:8px 10px}
 #original{padding:6px 10px}
 .foot{gap:6px}
}
@media(max-width:355px){
 :host{--spacing:7px}
 main{padding:8px}
 .brand>svg{display:none}
 .brand{padding-left:2px}
 .eras button{min-width:11.6cqw}
 #selectMonster span{padding:0 7px;font-size:11.5px}
 .slot{padding-left:8px;padding-right:8px}
 .pick{gap:7px}
 .legend{font-size:9px}
 .detail small{font-size:10px}
 footer{letter-spacing:.02em;font-size:9px}
 #rate{padding:4px 7px}
}
.slot.played{border-color:#416074}
.slot[data-change="up"] .atk .number,.slot[data-change="up"] .atk .legend{color:var(--plus)}
.slot[data-change="down"] .atk .number,.slot[data-change="down"] .atk .legend{color:var(--minus)}
.slot[data-defense="up"] .def .number{color:var(--plus)}
.slot[data-defense="down"] .def .number{color:var(--minus)}
.slot.lit,#original.lit,#hero.lit{--shine:#63efff;border-color:var(--shine);box-shadow:0 0 calc(7px + 18px * var(--power)) color-mix(in srgb,var(--shine) 29%, transparent),0 0 28px color-mix(in srgb,var(--shine) 10%,transparent) inset;background-color:#183e54;z-index:1}
#hero.lit{--shine:#ffd372}
#original.lit{--shine:white}
#original.lit .number,.slot.lit .number:not(.empty){filter:drop-shadow(0 0 4px currentColor)}
.slot.lit .rowname{color:#c5ffff;text-shadow:0 0 7px #1ad3cb}
.slot.lit .pic{overflow:visible;box-shadow:0 0 12px #45e8fbaa}
.slot.lit .pic:before{content:"";position:absolute;border-radius:5px;inset:-2.4px;background:conic-gradient(from var(--turn),#8af6ff,#288899 12%,#0a6177 33%,#a8fff7 44%,white 50%,#237082 65%,#135065 77%,#74fff7 93%,white)}
.slot.lit .pic:after{content:"";position:absolute;border-radius:4px;inset:0;z-index:2;pointer-events:none;background:linear-gradient(123deg,transparent 30%,#e9ffff8a 42%,transparent 53%) var(--glide) 0 / 340% 100% no-repeat}
.slot.lit .forward{background:#64f5f1;color:#071626;box-shadow:0 -3px 12px #60f6fbad}
.slot .statusline{font-size:11px;color:#92e9dc;letter-spacing:.045em}
.slot .statusline .ico{margin-right:4px;vertical-align:middle}
.slot.played .stat{border-color:#3f586b}
#hero.done .heroCard{box-shadow:0 0 0 1px #ffdf97a3,0 0 19px #ffcb7636}
:host(.running) .foot{position:sticky;bottom:0;z-index:4;margin:-4px -3px;padding:4px 3px 9px;background:linear-gradient(0deg,#081321 85%,transparent);border-radius:9px}
:host(.running) #start{background:#194352;border:1px solid #488699;color:var(--light)}
:host(.running) button:disabled{opacity:.8}
:host(.running) img{opacity:1}
:host(.running) .pick:disabled,:host(.running) .heroCard:disabled,:host(.running) #selectMonster:disabled{opacity:1}
dialog{width:min(440px,94vw);border:1px solid #3c5f77;border-radius:18px;background:#0e1a29;color:#f3faff;box-shadow:0 24px 100px #040811b0;max-height:86vh;max-height:86dvh;padding:0;overscroll-behavior:contain}
dialog::backdrop{background:#020812bf;backdrop-filter:blur(6px)}
.dialogbody{padding:14px}
:host(:has(dialog[open])){overflow:hidden}
.modalHeader{margin-bottom:12px}
.modalHeader h2{font-size:17px;color:#d6f5ff}
.modalHeader button{height:36px;width:36px;background:#20354b}
dialog .search{display:flex;gap:9px;align-items:center;padding:0 12px;border:1px solid #487287;background:#071322;border-radius:10px;color:#8debdc;margin-bottom:9px}
dialog .search input{font-size:16px;min-width:0;width:100%;background:none;height:44px;border:0;color:#f6ffff;outline:none}
dialog .search:focus-within{border-color:var(--mint)}
.results{display:grid;gap:5px;max-height:53vh;max-height:53dvh;overflow-y:auto;overscroll-behavior:contain}
.results button,.previewCard{display:flex;align-items:center;justify-content:flex-start;text-align:left;gap:11px;padding:7px 11px;min-height:60px;color:#f2f8ff;font-size:14px;background:#182b3c;border-radius:9px;line-height:1.45}
.results button[aria-current=true]{background:#193c43;box-shadow:inset 0 0 0 1px #4db9b1}
.results button img,.previewCard img{width:33px;border-radius:2px}
.results button small,.previewCard small{display:block;color:#b5ccdd;font-size:12px;margin-top:4px}
.results button>.ico{margin-left:auto;color:var(--mint)}
#modal p{font-size:13px;font-weight:500;line-height:1.66;color:var(--sub);margin:9px 1px 6px}
#modal h3{font-size:14px;margin:13px 0 1px;color:var(--mint)}
#modal em{font-style:normal;color:#fff}
#modal .modalBtn,#modal .del{height:44px;margin-top:12px;background:var(--mint);color:#041824;width:100%}
#modal .del{background:#203344;color:#ffb5ac}
#modal form label{display:block;color:#bfcfda;font-size:14px;margin-top:13px}
#modal input[type=number],#modal select{display:block;width:100%;background:#091421;border:1px solid #456782;color:#f6ffff;border-radius:9px;font-size:17px;font-weight:bold;padding:11px;margin-top:5px}
.number.empty{position:relative;opacity:1}
.number.empty:after{content:"";position:absolute;inset:0 calc(50% - 19px);background:repeating-linear-gradient(90deg,#384e62 0 7px,transparent 7px 10px) center / 100% 2px no-repeat}
#final .number.empty:after{display:none}
#original.lit .number,#hero.lit .number{filter:drop-shadow(0 0 4px currentColor)}
.slot.lit .atk .number,.slot.lit .def .number{will-change:contents}
@media(prefers-reduced-motion:reduce){*{transition-duration:0s !important}.slot.lit .pic:before,.slot.lit .pic:after{display:none}}

[hidden]{display:none!important}
:host{--spacing:11px}
main{max-width:520px;padding-top:calc(14px + env(safe-area-inset-top));padding-bottom:calc(12px + env(safe-area-inset-bottom))}

h1{margin:0;letter-spacing:.045em;font-size:clamp(21px,6.25cqw,28px)}
.eyebrow{font-size:12px;letter-spacing:.07em}
.brand{gap:9px}
.brand>svg{display:block;width:clamp(29px,10.4cqw,41px)}
.eras{padding:3px}
.eras button{min-width:clamp(40px,11.85cqw,56px);height:35px;font-size:clamp(13px,3.77cqw,16px)}
#board,#entry{display:flex;flex-direction:column;gap:var(--spacing)}
#entry{gap:16px;padding:8px 0 3px}
.searchLine .search{display:flex;align-items:center;gap:10px;padding:0 15px;border-radius:14px;color:var(--mint);background:linear-gradient(110deg,#11283d,#0c2032);border:1px solid #507c96;box-shadow:inset 0 1px #cffaff0d,0 6px 28px #040f1866}
.searchLine .search:focus-within{border-color:#73e8df;box-shadow:0 0 0 3px #54e3e513}
#firstQuery{height:57px;width:100%;min-width:0;outline:none;border:none;background:none;font-size:16px;line-height:1.5;font-weight:600}
input::placeholder{color:#acc2d4;opacity:1}
#firstCount{font-size:14px;color:#adc8d9;margin:0 0 10px 2px}
#firstList .results{max-height:55dvh}
#selectMonster{min-height:39px;padding-left:8px}
#selectMonster span{width:39px;justify-content:center;flex:none}
#name{font-size:clamp(16px,4.8cqw,21px)}
.finalTitle{font-size:13px}
#hero{grid-template-columns:23% 1fr;padding:10px 12px}
#final .number{height:7.3cqw}
#hero.done .finalTitle{color:var(--gold)}
#hero.done .legend{color:#f6dc9b}
.zeroes{background:#101e2e;border-color:#293e53;border-radius:11px}
.toggle{color:#bfdbec}
.toggle .ico{margin-left:auto;width:18px;transform:rotate(180deg);color:#83e3de}
.toggle[aria-expanded=true] .ico{transform:none}
.toggle+.area{border-top:1px solid var(--edge)}
#chain{gap:13px}
#board .slot{padding:8px 3px 8px 10px}
#board .bodyrow{display:grid;grid-template-columns:minmax(0,1fr) 44% 30px;gap:3px;min-height:59px;margin:0}
#board .pick{gap:9px;align-self:stretch}
.slot .remove{width:100%;height:44px;color:#a6bdd0}
.remove .ico{width:16px}
.pic{width:10.6cqw;max-width:51px}
.detail{gap:2px}
.detail small{font-size:clamp(12px,3.09cqw,14px);line-height:1.36;color:#b6c9db;font-weight:500}
.detail b{font-size:clamp(16px,4.45cqw,20px)}
.detail b.long{font-size:clamp(13px,3.62cqw,16px)}
.rowname{font-size:12px;color:var(--mint);letter-spacing:.02em;line-height:1.2}
.no{font-size:14px}
.slot .stat{padding:7px 0;gap:5px}
.slot .legend{font-size:11px}
.slot .stats{gap:4px}
.slot .number{height:5.5cqw}
.forward{top:-16px;display:grid;place-items:center}
.swap{position:absolute;left:calc(50% - 23px);top:-26px;width:46px;height:38px;z-index:4}
.swap .ico{height:23px;width:37px;padding:3px 0;color:#a1f7eb;background:#173248;border:1px solid #406175;border-radius:8px;box-shadow:0 2px 6px #0004}
:host(:not(.running)) .slot:has(.swap) .forward,:host(.running) .swap{display:none}
:host(.running) .slot .remove{visibility:hidden}
#send .bodyrow{min-height:43px}
#send .detail{padding-left:4px}
#send .detail b{font-size:14px}
#adder button{height:44px;font-size:14px;color:#cde2ed;background:#16293d75}
#chain[hidden]+#adder button{color:#11222c;background:linear-gradient(105deg,#6fe9da,#72dcee);border:none;height:48px;font-size:16px}
#chain[hidden]+#adder button>*{color:inherit}
#chain[hidden]+#adder #amount{display:none}
#initial{max-width:67%}
#original h2{font-size:14px}
#home{color:#b4cadb;min-height:40px;font-size:14px}
#rate{min-height:34px;min-width:55px}
.msg{font-size:clamp(12px,3.55cqw,15px)}
#details{min-height:44px;border:1px solid #345569;gap:7px;font-size:14px;color:#abede7;background:#153142}
#details .ico{width:17px}
#difference:empty{display:none}
#difference{font-size:12px;background:#403528;color:#ffe3a0;padding:3px 6px;border-radius:5px}
#modal table{width:100%;border-collapse:collapse;text-align:right;font:600 16px Arial,sans-serif;margin:10px 0 18px}
#modal table th,#modal table td{padding:9px 14px;border-bottom:1px solid var(--edge);font-variant-numeric:tabular-nums}
#modal table th:first-child{text-align:left}
#modal table thead{color:#a7bccf;font-size:14px}
#modal table .here{background:#184045;color:var(--mint)}
#modal p{font-size:14px;line-height:1.65}
#modal h3{font-size:16px}
.log{margin:7px 0 15px;padding:0;list-style:none}
.log li{padding:12px 0 9px;border-bottom:1px solid var(--edge)}
.log small{color:var(--mint);font-size:13px;display:block}
.log b{font-size:16px}
.log li div{display:flex;gap:10px;flex-wrap:wrap;font-size:14px;font-family:Arial,sans-serif;font-variant-numeric:tabular-nums;margin-top:7px}
.log span{white-space:nowrap}
#modal .log p{margin:5px 0 0}
.mill{display:flex;gap:8px;margin:12px 0}
.mill button{display:grid;justify-items:center;flex:1;color:#dcf8ff;background:#1c394d;border:1px solid #3e6179;padding:9px;font-size:16px}
.mill small{color:var(--mint)}
.mill [aria-pressed=true]{border-color:var(--mint)}
footer button{font-size:13px;min-height:38px}
footer{font-size:11px;letter-spacing:.06em}
:host(.running) .foot{padding-bottom:calc(7px + env(safe-area-inset-bottom));z-index:5}
@media(max-height:730px),(max-width:370px){
 :host{--spacing:7px}
 main{padding:calc(7px + env(safe-area-inset-top)) 9px calc(9px + env(safe-area-inset-bottom))}
 header{margin-bottom:1px}
 #board .slot{padding-block:6px}
 #board .bodyrow{min-height:56px}
 #hero{padding-block:7px}
 #adder button,.pool,#details{min-height:40px;height:40px}
 .controls button{min-height:46px}
 #rate{min-height:31px}
 #original{padding-block:5px}
}
@media(max-width:365px){
 .brand{gap:6px}
 .brand>svg{width:29px}
 .eyebrow{font-size:11px}
 .eras{gap:1px}
 .eras button{min-width:39px}
 #board .bodyrow{grid-template-columns:minmax(0,1fr) 43% 26px}
 #board .pick{gap:7px}
 .detail small{font-size:12px}
 .slot .number{height:5.6cqw}
 #board .slot{padding-left:8px}
 .slot .legend{font-size:10px}
 #hero{padding-inline:9px}
 #name{font-size:16px}
 .msg{letter-spacing:0}
}
@media(min-width:600px){main{padding:20px}}
#details{min-height:34px;background:none;justify-content:flex-start;border:none;font-size:clamp(13px,3.72cqw,16px);color:var(--mint);padding-inline:3px}
#details:not([hidden])~#message{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#difference{font-size:12px;white-space:nowrap}
#details:not([hidden])~#rate{margin-left:auto}
@media(max-width:345px){#details{gap:4px;padding-inline:1px}#details>.ico{display:none}}
.toggle[aria-expanded=true] .badge{display:none}
#board .area .slot .detail b{font-size:clamp(13px,3.8cqw,17px)}
#board .area .slot .detail .long{font-size:clamp(12px,3.6cqw,16px)}
.slot .detail small{line-break:strict}
:host(.running) .foot{background:linear-gradient(0deg,#081321 88%,#08132100)}
#firstQuery::-webkit-search-cancel-button{cursor:pointer}
@media(max-width:350px){.demoText small{font-size:12px;line-height:1.35;letter-spacing:-.05em}}
:host{display:block;min-width:0;color:#edfbff;text-align:left;letter-spacing:normal;line-height:1.45;font-size:16px}
main,main.empty,main.empty:focus-within{padding:12px;max-width:520px;margin:0 auto;background:linear-gradient(156deg,#102338,#07111e 72%,#0e2332);border:1px solid #28455c;border-radius:18px;box-shadow:0 8px 25px #06142322}
header{margin-bottom:1px}
.eyebrow{font-size:11px}
h1{font-size:clamp(19px,6.1cqw,26px)}
#entry{padding-top:2px;gap:12px}
#board{min-width:0}
#board .slot{scroll-margin-block:96px}
#board .bodyrow{min-width:0}
.detail{overflow-wrap:anywhere}
.detail .outcome,.detail .resultNote,.heroBody .outcome{font-size:12px;color:#ffc7b7;line-height:1.4;font-weight:700}
.detail .outcome:empty,.detail .resultNote:empty,.heroBody .outcome:empty{display:none}
.outcome:not(:empty)+.resultNote{display:none}
#marker{position:absolute;left:0;bottom:0;background:#291922ed;width:100%;z-index:1}
#marker:empty{display:none}
.heroCard.missing{aspect-ratio:0.69;background:#143048;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 1px #31607a}
.heroCard.missing:before{content:'ATK';font:italic 700 14px Arial;color:#8cc4d4}
#hero.hit,.slot.hit{border-color:#ff7078;box-shadow:0 0 14px #fc536b79,inset 0 0 16px #ef274640}
.hit .pic,.hit .heroCard{animation:sc-alert .42s ease-in-out 2}
@keyframes sc-alert{50%{filter:drop-shadow(0 0 9px #ff5555) brightness(1.55);transform:scale(1.08)}}
.left .pic img,.left .heroCard img,.negated .pic img,.negated .heroCard img{filter:grayscale(1);opacity:.5}
.left .detail b,.left .detail small{color:#9daec0}
.left[data-outcome="破壊"] img{animation:sc-fall .52s ease-out}
.left[data-outcome="手札へ"] img,.left[data-outcome$="デッキへ"] img,.left[data-outcome$="一番上へ"] img{animation:sc-lift .56s ease-out}
.left[data-outcome="除外"] img,.left[data-outcome="裏側守備表示"] img{animation:sc-turn .56s ease-out}
@keyframes sc-fall{20%{transform:translateX(-3px) rotate(-7deg)}50%{transform:translateX(3px) rotate(8deg);opacity:.1}}
@keyframes sc-lift{45%{transform:translateY(-40%);opacity:.05}}
@keyframes sc-turn{48%{transform:scaleX(.04);opacity:.1}}
.gone{display:flex;min-height:46px;align-items:center;justify-content:center;border-radius:8px;background:#071321;border:1px solid #465063;color:#eac4b5;font-size:13px;text-align:center}
#final.gone{color:var(--gold);font-size:15px}
:host(.running) .foot{bottom:var(--dock-room,72px);padding:6px 4px 9px;margin:-4px -3px;background:linear-gradient(0deg,#07111e 91%,transparent)}
:host(.running) .swap{display:none}
:host(.running) .remove{visibility:hidden}
:host(:not(.running)) .slot:has(.swap) .forward{display:none}
#issues{color:#ffbca9;font-size:14px}
.invalid{border-color:#ff9979}
#start:disabled:not(:host(.running) #start){background:#203341;color:#b0c2d1;border:1px solid #404f5e}
.area .rowname{font-size:12px;letter-spacing:0}
.area+.area{border:0}
.area .forward{display:none}
#board .area .slot{padding-inline:7px 1px}
.fallback{width:32px;flex:none;display:grid;place-items:center;aspect-ratio:0.7;background:#183349;border:1px solid #32556c;color:#93d6dc;border-radius:4px}
.pic .fallback{width:100%}
.objects,.examples{margin-top:12px}
#modal .results.objects button{font-size:15px}
#modal h3{line-height:1.5}
#modal .results button{overflow-wrap:anywhere}
#modal .results button span{min-width:0}
#modal .results button[aria-current=true]{border-color:#5addd4}
#modal .del{color:#d8ebf4}
#modal p,#modal h3{overflow-wrap:anywhere}
#firstList .results{max-height:min(330px,36dvh)}
#advice{color:#a6f2ea;font-size:13px;min-height:38px;background:#142e3e}
footer{padding:0 4px}
footer button{font-size:13px;color:#c6dae7}
footer button .ico{color:var(--mint)}
#board .stat{min-width:0}
@media(min-width:920px){:host(.running) .foot{bottom:var(--dock-room,0px)}}
@container (max-width:324px){
 .brand{gap:5px}
 .brand>svg{display:none}
 .eras button{font-size:12px;min-width:37px}
 #board .pick{gap:6px}
 #board .bodyrow{grid-template-columns:minmax(0,1fr) 43% 25px}
 .msg{font-size:12px}
 #details{font-size:12px;gap:4px}
 #details .ico{display:none}
 #name{font-size:15px}
 .detail small{font-size:12px;line-height:1.3}
 .rowname{font-size:11.5px}
 .detail b.long{font-size:12px}
}
@media(max-width:540px){
 :host{--spacing:8px}
 main,main.empty{padding:9px 8px;border-radius:14px}
 #hero{padding:8px}
 #board .slot{padding-block:6px}
 #adder button,.pool{min-height:40px;height:auto}
 .foot{gap:6px}
 .controls button{min-height:46px}
 #original{padding-block:6px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.heroBody{position:relative}
#seeResult{grid-area:2 / 1 / 4 / 2;align-self:stretch;position:relative;width:100%;border-radius:6px;z-index:2}
#seeResult:hover{background-color:#ffdc7411}
#board .detail small{text-wrap:pretty}
#board button,footer button{scroll-margin-bottom:calc(var(--dock-room,72px) + 60px)}
#board #advice[data-action=gun]{border:1px solid #477e85;min-height:44px;background:#14313d;color:#88ede0;font-weight:700;font-size:14px}
@media(max-width:720px){:host(.running) .foot{bottom:calc(var(--button-inset,var(--dock-room,72px)) + 50px)}}
#selectMonster{grid-area:1/1}
.finalTitle{grid-area:2/1}
#final{grid-area:3/1}

/* 入力前でも選べる０・１・２ */
main.empty,main.empty:focus-within{padding:12px;gap:12px}
header .brand{gap:8px}
.brand>svg{width:30px;height:32px}
h1{font-size:clamp(18px,5.7cqw,23px)}
#entry{padding:0}
#firstQuery{height:51px}
#zeroes{border:0;border-radius:12px;background:none;overflow:visible;display:grid;gap:7px}
#board .blank{padding:9px 14px 9px 11px;gap:12px;min-height:59px;width:100%;border-radius:12px;border:1px dashed #45667c;background:#102234;color:#e3f5ff;font-size:15px;letter-spacing:.02em;font-weight:680;text-align:left;justify-content:flex-start;line-height:1.35}
#board .blank .index{position:relative;display:grid;place-items:center;width:32px;height:32px;border-radius:9px;color:#7bf1e4;background:#143938;border:1px solid #285b5a;font:700 18px/1 Arial,sans-serif}
#board .blank .index>.ico{width:18px;height:18px}
#board .blank>.ico{margin-left:auto;width:22px;height:22px;color:var(--mint)}
#board .blank.prior{background:#142335;border:1px solid #374e61;color:#c3d5e4}
#board .prior .index{background:#203248;color:#c6d8e9;border-color:#405568}
#board .blank:hover,#board .blank:focus-visible{border-color:#79ede0;background:#153144}
.area .slot{margin:0}
#board .controls.single{grid-template-columns:1fr}
#board #start:disabled{background:#192b3c;box-shadow:none;border:1px solid #31485a;color:#8b9fab}
#board #issues{margin:0;font-weight:600;line-height:1.45}
#board .slot.invalid small{color:#ffae9b}
#modal .walk{background:#133140;border:1px solid #407184;color:#9bfbeb;width:100%;min-height:44px}
#modal .examples button{display:flex;align-items:center;gap:10px}
#modal .examples button>.ico{width:16px;flex:none}
#modal .examples{max-height:none;overflow:visible}
#modal .limits{margin-top:14px;padding:12px 3px;border-top:1px solid #395165;font-size:14px}
#modal .limits summary{cursor:pointer}
footer{justify-content:center;gap:0}
#chainHelp{color:#acd4e3;font-size:14px;padding:4px 10px;min-height:40px}
@media(max-width:370px){main.empty,main.empty:focus-within{padding:9px;gap:9px}.brand>svg{display:none}#board .blank{min-height:51px}#board .blank .index{width:27px;height:27px;font-size:16px}}

@media(max-width:700px) and (min-height:510px){
 footer{display:none}
 :host(.running) .foot{bottom:0}
 #board button{scroll-margin-bottom:12px}
}
</style>

<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">
<defs>
<symbol id="links" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7-7l-2 2m3 6a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7 7l2-2"/></symbol>
<symbol id="search" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></symbol>
<symbol id="plus" viewBox="0 0 24 24"><path d="M4 12h16M12 4v16"/></symbol>
<symbol id="close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="m5 15 7-7 7 7"/></symbol>
<symbol id="repeat" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 2.4 8.2"/></symbol>
<symbol id="play" viewBox="0 0 24 24"><path fill="currentColor" d="M6 4.5v15L19 12Z"/></symbol>
<symbol id="pause" viewBox="0 0 24 24"><path stroke-width="4" d="M8 5v14M16 5v14"/></symbol>
<symbol id="skip" viewBox="0 0 24 24"><path d="M19 5v14"/><path d="M4 5v14l10-7z" fill="currentColor"/></symbol>
<symbol id="sword" viewBox="0 0 24 24"><path d="m8.5 13.5 9.8-10 3.2-.7-.7 3.3-10 9.8M5.5 11l8 8M3 21l5.5-5.5M2 19.5 4.5 22"/></symbol>
<symbol id="shield" viewBox="0 0 24 24"><path d="M12 2.6 20 6v5c0 5-3.5 8-8 10.5C7.5 19 4 16 4 11V6Z"/><path d="M12 6.5v10.7"/></symbol>
<symbol id="ok" viewBox="0 0 24 24"><path stroke-width="3" d="m4 13 5 5L20 6"/></symbol>
<symbol id="xchg" viewBox="0 0 24 24"><path d="M7.5 20V4M3 8.5 7.5 4 12 8.5M16.5 4v16M12 15.5l4.5 4.5 4.5-4.5"/></symbol>
<symbol id="help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.4c-1.5 1.1-2 1.3-2 2.7M12 17v.1"/></symbol>
<symbol id="log" viewBox="0 0 24 24"><path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1" stroke-width="2.6"/></symbol>
<symbol id="pencil" viewBox="0 0 24 24"><path d="M4 20h4L21 7l-4-4L4 16zM14 6l4 4M13 20h8"/></symbol>
</defs></svg>
<main class="empty" aria-label="攻守シミュレーター">
<header>
<div class="brand">
<svg viewBox="0 0 48 48" width="43" height="43" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"><path d="M18 5H6v12M30 5h12v12M18 43H6V31M30 43h12V31"/><g stroke-linecap="round"><path d="m9 9 9 9h-7m7 0v-7M39 9l-9 9h7m-7 0v-7M9 39l9-9h-7m7 0v7M39 39l-9-9h7m-7 0v7" stroke-width="2.6"/></g></g><path fill="#e9ffff" d="m24 18 6 6-6 6-6-6z"/></svg>
<div>
<h1>収縮ちゃん</h1></div></div>
<div class="eras" role="group" aria-label="裁定の環境">
<button data-era="1103" aria-pressed="true">1103</button><button data-era="1209" aria-pressed="false">1209</button><button data-era="1402" aria-pressed="false">1402</button>
</div>
</header>
<section id="entry" aria-label="モンスターを選ぶ">
<div class="searchLine">
<label class="search"><svg class="ico"><use href="#search"/></svg><input type="search" placeholder="対象モンスターを検索" autocomplete="off" enterkeyhint="search" id="firstQuery" aria-label="モンスターを検索"></label>
</div>
<div id="firstList" hidden><p id="firstCount" role="status"></p><div class="results"></div></div>
</section>
<div id="board">
<section id="hero" aria-label="計算対象と最終ステータス">
<button class="heroCard" data-action="monster" aria-label="モンスターを変更"><img id="art" alt=""><span class="outcome" id="marker"></span></button>
<div class="heroBody">
<button id="selectMonster" data-action="monster" aria-label="モンスター検索"><strong id="name"></strong><span><svg class="ico"><use href="#search"/></svg></span></button>
<div class="finalTitle"><b>計算結果</b></div><div id="final"></div><button id="seeResult" data-action="details" aria-label="計算の内訳・環境比較" hidden></button>
</div>
</section>
<button id="advice" data-action="individual" hidden></button><div class="zeroes" id="zeroes"></div>
<div id="cost" hidden></div><div id="chain"></div>
<div id="adder"><button data-action="add"><svg class="ico"><use href="#plus"/></svg>チェーンを追加<span id="amount"></span></button></div>
<section id="original"><h2>元々の攻守</h2><div id="initial"></div></section>
<p id="issues" role="alert" hidden></p><div class="foot">
<div id="line"><button data-action="details" id="details" hidden><svg class="ico"><use href="#log"/></svg>計算の内訳・環境比較<span id="difference"></span></button>
<div class="msg" id="message" role="status" aria-live="polite"></div><button data-action="rate" id="rate" aria-label="再生速度を変更">1.0×</button></div>
<div class="controls"><button data-action="play" id="start"></button><button data-action="reset" id="reset"></button></div>
</div>
</div>
<footer><button data-action="help" id="chainHelp"><svg class="ico"><use href="#help"/></svg>使い方・計算例</button></footer>
</main>
<dialog id="choose" aria-labelledby="prompt"><section class="dialogbody">
<div class="modalHeader"><h2 id="prompt"></h2><button data-action="close" aria-label="閉じる"><svg class="ico"><use href="#close"/></svg></button></div>
<div id="modal"></div></section></dialog>
`;
const $=(q,r=root)=>r.querySelector(q), $$=(q,r=root)=>[...r.querySelectorAll(q)];
const html=s=>escapeHtml(String(s)),ico=n=>'<svg aria-hidden="true" class="ico"><use href="#'+n+'"/></svg>';
const wide=n=>String(n).replace(/\d/g,d=>'０１２３４５６７８９'[d]);
const getCard=name=>db.get(name)||{name,img:''};
const cache=new Map();
function lookup(key){
 if(!cache.has(key))cache.set(key,getCard(effects[key].name));
 return cache.get(key);
}
const art=c=>c?.img?'<img alt="" loading="lazy" src="'+html(c.thumb||c.img)+'">':ico('log');
root.addEventListener('error',e=>{
 if(e.target.tagName==='IMG'){
  const img=e.target;
  if(img.id==='art'){img.hidden=true;$('.heroCard').classList.add('missing')}
  else img.replaceWith(placeholder());
 }
},true);
function placeholder(){
 const box=document.createElement('span');box.className='fallback';box.innerHTML=ico('log');return box;
}
const starter=['rush','shrink','chalice','lance','c114','c186','honest','limiter','kalut'];
const priorKeys=[...starter,'brilliant','gale','garden','c229','c314','c120','c291','c377'];
const extras=library.filter(c=>c.type!=='monster'&&(c.aura||c.equip)&&
 ['add','sea','shield','evolve','tensen','flipBase'].includes(c.op)&&
 ![55,109,290].includes(c.i)).map(c=>c.code);
const auraKeys=['drain','mirror','axe','united','mage','mega','solidarity','tenki','valley','arms','gachi',...extras];
const firstOnly=['gunner','gale','brilliant','scrap','axe','united','mage','mega','solidarity','tenki','valley',...extras.filter(k=>effects[k].type==='spell')];
const chainKeys=[...starter.slice(0,2),'drain','mst','pleiades','thunder','mirror',...starter.slice(2),...Object.keys(actions),
 'gale','brilliant','axe','united','mage','mega','solidarity','tenki','valley',...extras];
let uid=0;
const newSlot=entry=>({...entry,id:'s'+(++uid),order:uid});
const pre=()=>[...slots.prior,...slots.aura].sort((a,b)=>a.order-b.order);
const ordered=()=>[...pre(),...slots.chain.filter(Boolean)];
// モンスター未選択時は候補だけを提示する。実際の対象を選んだ時点でもう一度検査する。
const candidateTarget=()=>target||{name:'対象モンスター',atk:0,def:0};
const filled=()=>slots.chain.filter(Boolean).length;
const incomplete=()=>filled()!==slots.chain.length;
function refName(id){
 if(id==='monster')return target.name;
 const entry=ordered().find(e=>e.id===id);
 return entry?effects[entry.key].name:'対象を選び直してください';
}
function reference(e,i){
 return choices(slots,'chain',i,candidateTarget(),e.key).find(c=>c.id===e.targetId);
}
function optionsFor(group,i){
 const opts=({chain:chainKeys,prior:priorKeys,aura:auraKeys,zero:[...auraKeys,...priorKeys]})[group].slice();
 const ownUsed=['chain','prior'].some(g=>slots[g].some((e,j)=>e.key==='gunner'&&(g!==group||j!==i)));
 if(target?.name===gunner&&!ownUsed&&(group==='prior'||group==='zero'||group==='chain'&&i===0))opts.unshift('gunner');
 return [...new Set(opts)].filter(k=>group!=='chain'||i===0||!firstOnly.includes(k));
}
const needDetail=c=>!Number.isFinite(c.atk)||!Number.isFinite(c.def)||!!special[c.name]||c.kind==='トークン';
const cardNote=c=>needDetail(c)?'個別計算で条件を設定':('ATK '+c.atk+'　DEF '+c.def);
const sourceName=e=>e.key==='send'?'発動コスト':effects[e.key].name;
let tray,preview;
const drawer=()=>host.closest('.site-menu__drawer');
const top=()=>{if(drawer())drawer().scrollTop=0};
const descriptions={shrink:'元々の攻撃力÷2',drain:'モンスター効果無効',rush:'攻撃力 ＋700',chalice:'攻撃力 ＋400・効果無効',lance:'攻撃力 −800・他の魔法と罠を受けない',c114:'攻撃力 −600',honest:'光属性に戦闘相手の攻撃力を加算',limiter:'機械族の攻撃力を倍に',gale:'現在の攻守を半分に',garden:'現在の攻撃力を半分に',brilliant:'攻撃力 ＋300',axe:'攻撃力 ＋1000',arms:'装備先の攻撃力 ＋1000',mirror:'攻撃モンスターの攻撃力を半分に'};
const questions={
  gunner:['墓地へ送る枚数',3,1,3],
  honest:['戦闘相手の攻撃力',2000,1,99999],
  united:['自分の表側表示モンスターの数',2,1,5],
  mage:['自分の魔法・罠カードの数',2,1,6],
  gachi:['エクシーズ素材の数',2,0,99],
  c314:['他のＢＦの攻撃力の合計',1700,0,99999],
  mega:['自分のライフポイント',[['less','相手より少ない（倍）'],['more','相手より多い（半分）'],['equal','同じ（変化なし）']]],
  c186:['発動場所',[['field','フィールド（＋400）'],['grave','墓地（＋800）']]]
};
for(const key of extras){
 const c=effects[key],opts=options[c.op];
 if(opts)questions[key]=['適用条件',opts];
 else if(c.fields?.length)questions[key]=c.fields[0];
}
const summary=e=>{
 if(actions[e.key]){
  const item=reference(e,slots.chain.indexOf(e));
  return item?'対象　'+item.label:'対象を選び直す';
 }
 const {key:k,value:v}=e,opts=questions[k]?.[1];
 if(Array.isArray(opts))return opts.find(([a])=>a===(e.mode||v))[1];
 if(k==='gunner')return wide(v)+'枚を墓地へ';
 if(k!=='c314'&&e.x!=null&&effects[k].fields)return effects[k].fields[0][0]+' '+wide(e.x);
 if(k==='honest')return '攻撃力 ＋'+v;
 if(k==='c314')return '攻撃力 ＋'+e.x;
 if(['united','mage','gachi'].includes(k))return '攻守 ＋'+(effects[k].per*v);
 return descriptions[k]||effects[k].hint;
};
let events=[],history=[],target,era='1103',slots,track=[],player='ready',time=0,speed=1,raf=0,stamp=0,activeIndex=-2,completed=new Set(),lastSpeak='',selection=null;
const dialog=$('#choose'),title=$('#prompt'),modal=$('#modal');
const eras=['1103','1209','1402'];
const caption={zero:'適用済みの効果',prior:'適用済みの効果',aura:'永続・装備の効果',chain:'チェーン',monster:'モンスター検索'};
const paths=[
'M3 0H19L21 2 17.5 5.5H4.5L1 2Z','M20.8 3 22 4.3V16L19.3 18.4 16.6 16V7Z',
'M19.3 19.9 22 22.4V33.8L20.6 35.2 16.6 31.1V22.4Z',
'M4.5 32.6H17.5L21 36.1 19 38H3L1 36.1Z','M2.7 19.9 5.4 22.4V31.1L1.4 35.2 0 33.8V22.4Z',
'M1.2 3 5.4 7V16L2.7 18.4 0 16V4.3Z','M3.3 19.1 6.1 16.6H15.9L18.7 19.1 15.9 21.6H6.1Z'];
const segments=['012345','12','01643','01623','5612','05623','056423','012','0123456','012356'];
const glyphs=segments.map(str=>'<path fill="currentColor" d="'+[...str].map(i=>paths[i]).join('')+'"/>');
function draw(win,value,travel=1,from=null,dir=1){
 const empty=value==null,pre=from==null?'':String(from),post=empty?'':String(value),rolling=travel<1;
 const len=Math.max(4,post.length,rolling?pre.length:0),id=[empty,value,travel,from,dir].join(':');
 if(win.dataset.id===id)return;
 win.dataset.id=id;
 const stepper=rolling&&from!=null&&value!==from;
 let old=pre.padStart(len),next=post.padStart(len),phase=0;
 if(stepper){
   const span=Math.abs(value-from),total=Math.min(15,span),u=(1-Math.pow(1-travel,1.55))*total;
   const granularity=span%100===0?100:span%10===0?10:1;
   const ticks=Math.min(total,span/granularity);
   const pos=u*ticks/total,frame=Math.min(ticks-1,Math.floor(pos));
   const snap=n=>String(from+dir*granularity*Math.round(n*span/granularity/ticks)).padStart(len);
   old=snap(frame);next=snap(frame+1);phase=pos-frame;
 }
 let code='';
 for(let i=0;i<len;i++){
  let x=3+i*26;
  const start=old[i],end=next[i],stall=(len-i-1)*0.038,t=Math.min(1,Math.max(0,(travel-stall)/(1-stall)));
  const show=(s,y=0,opacity=1)=>s===' '?'':'<g transform="translate('+x+' '+y+') " opacity="'+opacity+'">'+glyphs[s]+'</g>';
  if(!empty)code+=show('8',0,.036);
  if(!rolling||start===end||t>=1)code+=show(end);
  else if(stepper)code+=show(start,-phase*dir*41)+show(end,(1-phase)*dir*41);
  else{
   const steps=3+(i%3),p=steps*(1-Math.pow(1-t,2.2)),j=Math.floor(p),q=p-j;
   const number=z=>z===0?start:z>=steps?end:String((Number(end)+dir*(z-steps)+20)%10);
   code+=show(number(j),-q*dir*41)+show(number(j+1),(1-q)*dir*41);
  }
 }
 win.innerHTML='<svg aria-hidden="true" viewBox="0 0 '+(len*26+5)+' 38" preserveAspectRatio="xMidYMid meet"><g transform="translate(3 0) skewX(-4.5)">'+code+'</g></svg>';
 win.classList.toggle('empty',empty);win.setAttribute('aria-label',empty?'未計算':String(value));
}
function makeStats(box,start=null){
 box.className='stats';
 box.innerHTML=['atk','def'].map((axis,i)=>'<div class="stat '+axis+'"><span class="legend">'+ico(i?'shield':'sword')+axis.toUpperCase()+'</span><span role="img" class="number"></span></div>').join('');
 paint(box,start);
}
function paint(box,cur,t=1,prev=null){
 for(const axis of ['atk','def']){
  const end=cur?.[axis],start=prev?.[axis];
  draw($('.'+axis+' .number',box),end,t,start,end<start?-1:1);
 }
}
const attrs=(section,i)=>'data-action="choose" data-group="'+section+'" data-pos="'+i+'"';
function slot(g,i){
 const chain=g==='chain',row=slots[g][i],a=attrs(g,i),name=chain?'チェーン'+wide(i+1):caption[g],card=lookup(row.key);
 const swap=chain&&i>0&&slots.chain[i-1]&&!firstOnly.includes(slots.chain[i-1].key);
 const turn=chain&&i>0&&slots.chain[i-1]?'<div class="forward">'+ico('arrow')+'</div>':'';
 const label=chain?'<span class="rowname">チェーン <b class="no">'+wide(i+1)+'</b></span>':'<span class="rowname">開始前'+wide(pre().indexOf(row)+1)+'</span>';
 return '<section class="slot" id="'+g+i+'" aria-label="'+name+' '+html(card.name)+'">'+turn+
 '<div class="bodyrow"><button class="pick" '+a+' aria-label="'+name+'の'+html(card.name)+'を変更"><span class="pic">'+art(card)+'</span><span class="detail">'+label+'<b class="'+(card.name.length>=7?'long':'')+'">'+html(card.name)+'</b><small>'+html(summary(row))+'</small><span class="outcome"></span><span class="resultNote"></span></span></button><div class="stats"></div>'+
 '<button class="remove" data-action="remove" data-group="'+g+'" data-pos="'+i+'" aria-label="'+name+'から'+html(card.name)+'を外す">'+ico('close')+'</button></div>'+
 (swap?'<button class="swap" data-action="swap" data-pos="'+i+'" title="発動順を入れ替える" aria-label="チェーン'+wide(i)+'と'+wide(i+1)+'を入れ替える">'+ico('xchg')+'</button>':'')+'</section>';
}
function emptyRow(i){
 const zero=i<0,n=zero?0:i+1,action=attrs(zero?'zero':'chain',zero?0:i);
 return '<button class="blank '+(zero?'prior':'pending')+'" id="'+(zero?'zeroAdd':'chain'+i)+'" '+action+'>'+
   '<span class="index">'+(zero?'0':ico('links'))+'</span><span>'+(zero?'適用済みの効果':'チェーン '+wide(n))+'</span>'+ico('plus')+'</button>';
}
function prelude(){
 const list=pre();
 $('#zeroes').innerHTML=emptyRow(-1)+list.map(e=>{
  const g=slots.aura.includes(e)?'aura':'prior';
  return '<div class="area">'+slot(g,slots[g].indexOf(e))+'</div>';
 }).join('');
}
function inputs(){
 prelude();
 $('#chain').innerHTML=Array.from({length:Math.max(2,slots.chain.length)},(_,i)=>slots.chain[i]?slot('chain',i):emptyRow(i)).join('');
 $('#amount').textContent=slots.chain.length+' / 5';
 $('#adder').hidden=slots.chain.length<2||slots.chain.length===5||incomplete();
 $('#cost').hidden=true;
 $('#cost').replaceChildren();
 $('main').classList.toggle('hasInput',!!(target||ordered().length));
 $('#hero').hidden=$('#original').hidden=!target;
 $('#entry').hidden=!!target;
 $('#advice').hidden=true;
}
function orderRows(result){
 const indexes=new Map();
 for(const g of ['prior','aura','chain'])slots[g].forEach((e,i)=>indexes.set(e.id,{e,i,g,box:$('#'+g+i),label:g==='chain'?'チェーン'+wide(i+1):caption[g]}));
 $('#cost').hidden=slots.chain[0]?.key!=='gunner';
 $('#cost').innerHTML='';
 if(!$('#cost').hidden){
  const n=slots.chain[0].value;
  $('#cost').innerHTML='<section class="slot" id="send"><div class="bodyrow"><div class="detail"><b>発動コスト</b><small>'+wide(n)+'枚を墓地へ送る</small></div><div class="stats"></div></div></section>';
  indexes.set('cost',{e:{key:'send',value:n},g:'cost',box:$('#send'),label:'発動コスト'});
 }
 const boxes=new Map([['monster',$('#hero')]]);
 for(const [id,obj] of indexes)boxes.set(id,obj.box);
 return result.rows.map(row=>{
  const entry=indexes.get(row.id);
  return {...row,...entry,affected:boxes.get(row.affectedId),duration:entry.g==='cost'?1350:2100};
 });
}
function render(){
 cancelAnimationFrame(raf);
 player='ready';time=0;activeIndex=-2;completed.clear();events=[];track=[];history=[];preview=null;
 host.classList.remove('running');
 $('#hero').classList.remove('done','lit','hit','left','negated');$('#original').classList.remove('lit');
 $('#hero').removeAttribute('data-outcome');
 $('#marker').textContent='';$('#issues').hidden=true;
 for(const b of $$('[data-era]'))b.setAttribute('aria-pressed',b.dataset.era===era);
 $('main').classList.toggle('empty',!target);
 inputs();
 $$('.slot .stats').forEach(box=>makeStats(box));
 if(!target){say('');controls();return}
 $('#art').hidden=!target.img;$('.heroCard').classList.toggle('missing',!target.img);
 if(target.img)$('#art').src=target.img;
 $('#name').textContent=target.name;
 makeStats($('#initial'),target);makeStats($('#final'));
 const advice=$('#advice'),own=byName.get(target.name)?.personal||special[target.name];
 const canMill=target.name===gunner&&!slots.chain[0]&&!slots.prior.some(e=>e.key==='gunner');
 advice.hidden=!canMill&&(!own||target.name===gunner);
 advice.dataset.action=canMill?'gun':'individual';
 advice.textContent=canMill?'墓地へ送る枚数を選ぶ':'自身の効果は個別計算へ';
 if(incomplete()){
  $('#issues').hidden=false;$('#issues').textContent='チェーン１を選択してください';
  say('');controls();return;
 }
 const missing=[];
 slots.chain.forEach((e,i)=>{
   if(actions[e.key]&&!reference(e,i)){
    missing.push('チェーン'+wide(i+1));$('#chain'+i).classList.add('invalid');
   }
 });
 $('#issues').hidden=!missing.length;
 if(missing.length)$('#issues').textContent=missing.join('、')+'の対象を選び直してください。';
 events=ordered();
 preview=run(target,era,slots);
 history=orderRows(preview);
 if(!$('#cost').hidden)makeStats($('#send .stats'));
 track=[{box:$('#original'),label:'元々の攻守',after:preview.initial,duration:1150},...history];
 track.push({box:$('#hero'),label:'計算結果',after:preview.current,before:track.at(-1).after,duration:1450});
 const sequence=history.filter(o=>o.g==='chain').map(o=>wide(o.i+1)).join(' → ');
 say(sequence?'解決順　'+sequence:'適用済みの効果');
 controls();
}
function reset(demo=false){
 target=demo?db.get('青眼の白龍'):null;
 if(dialog.open)dialog.close();
 selection=null;
 slots={prior:[],aura:[],chain:demo?[newSlot({key:'rush'}),newSlot({key:'shrink'})]:[]};
 $('#firstQuery').value='';$('#firstList').hidden=true;
 $('#board').hidden=false;$('#firstList .results').replaceChildren();
 render();top();
}
function follow(element,final){
 const d=drawer();
 if(!d)return;
 const r=element.getBoundingClientRect(),base=$('.foot').getBoundingClientRect().top;
 const topY=Math.max(4,d.querySelector('.site-menu__header')?.getBoundingClientRect().bottom||0);
 const bottom=Math.min(innerHeight-86,d.getBoundingClientRect().bottom-10,base-8);
 if(r.top<topY||r.bottom>bottom||final){
  const dest=d.scrollTop+r.top-topY-Math.max(6,(bottom-topY-r.height)*.30);
  d.scrollTo({top:final?0:Math.max(0,dest),behavior:reduced.matches?'instant':'smooth'});
 }
}
function markStep(step,p){
 if(p<.1)return;
 const el=step.affected;
 if(el){
  el.classList.toggle('hit',p<.55);
  if(p>=.42){
   el.dataset.outcome=step.outcome;
   const disabled=step.outcome==='効果無効';
   el.classList.toggle('negated',disabled);
   el.classList.toggle('left',!disabled);
   const badge=$('.outcome',el);
   if(badge)badge.textContent=step.outcome;
  }
 }
 if(p>=.27){
  const badge=$('.resultNote',step.box);
  if(badge&&step.skipped)badge.textContent=step.note.includes('無効')?'効果無効':'適用なし';
 }
}
function showStep(i,p){
 const last=i===track.length-1,step=track[i],box=step.box,progress=Math.min(1,Math.max(0,(p-.27)/.49));
 if(p<1){
  light(i);
  box.style.setProperty('--power',reduced.matches?0:Math.sin(p*Math.PI));
  box.style.setProperty('--turn',(p*480)+'deg');
  box.style.setProperty('--glide',(p*168-20)+'%');
 }
 if(!i){say('元々の攻守を確認　'+target.atk+' / '+target.def);return}
 const {after,before}=step,tr=last?Math.min(1,p/.69):progress;
 if(!last){
  markStep(step,p);
  const name=sourceName(step.e);
  if(step.e.key==='send')say('発動コストで'+wide(step.e.value)+'枚を墓地へ送る');
  else if(p<.27)say(step.label+'　'+name);
  else if(step.skipped)say(name+'　'+(step.note.includes('無効')?'効果無効':'適用なし'));
  else if(step.affectedId)say(refName(step.affectedId)+'　'+step.outcome);
  else if(after.gone)say(after.reason);
  else if(after.atk===before.atk&&after.def===before.def)say(name+'　攻守の変動なし');
  else{
   const axis=after.atk===before.atk?'def':'atk';
   say(name+'　'+axis.toUpperCase()+' '+before[axis]+' → '+after[axis]);
  }
  if(p>=.27&&!after.gone){
   box.dataset.change=delta(step,'atk');box.dataset.defense=delta(step,'def');box.classList.add('played');
  }
 }else say(after.gone?'計算終了　'+after.reason:'計算完了　ATK '+after.atk+' / DEF '+after.def,true);
 if(last||p>=.27){
  const stats=$('.stats',box);
  if(after.gone){
    if(!stats.classList.contains('gone')){
     stats.classList.add('gone');
     stats.innerHTML='<b>'+html(after.reason)+'</b>';
    }
  }else paint(stats,after,reduced.matches?1:tr,last?null:before);
 }
}
function light(index){
 if(index===activeIndex)return;
 if(activeIndex>=0)track[activeIndex].box.classList.remove('lit');
 activeIndex=index;
 let step=track[index],final=index===track.length-1;
 if(final)step.box.classList.add('done');
 step.box.classList.add('lit');
 follow(step.box,final);
}
function say(message,done=false){
 if(lastSpeak!==message){lastSpeak=message;$('#message').textContent=message}
 $('#message').classList.toggle('complete',done);
}
function controls(){
 const running=player==='running'||player==='paused';
 $('#seeResult').hidden=$('#details').hidden=player!=='finished';
 $('.finalTitle b').textContent=player==='finished'?'計算結果　内訳を見る ›':'計算結果';
 const ready=!!target&&events.length>0&&!incomplete();
 $('#line').hidden=!ready;
 $('#reset').hidden=!target&&!ordered().length&&!$('#firstQuery').value;
 $('.controls').classList.toggle('single',$('#reset').hidden);
 if(player==='finished'){
  const diff=new Set(comparison().map(pair)).size>1;
  $('#difference').textContent=diff?'環境差あり':'';
 }
 host.classList.toggle('running',running);
 $('#start').innerHTML=player==='running'?ico('pause')+'一時停止':player==='paused'?ico('play')+'再開する':player==='finished'?ico('play')+'もう一度見る':ico('play')+'計算を始める';
 $('#reset').innerHTML=ico(running?'skip':'repeat');
 $('#reset').title=running?'結果まで進む':'最初の画面に戻す';
 $('#reset').setAttribute('aria-label',$('#reset').title);
 $('#rate').textContent=speed.toFixed(1)+'×';
 for(const b of $$('main button'))b.disabled=running&&!['play','rate','reset'].includes(b.dataset.action);
 $('#start').disabled=!ready||!$('#issues').hidden;
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function delta(step,axis){return step.after[axis]>step.before[axis]?'up':step.after[axis]<step.before[axis]?'down':'same'}
function display(){
 let left=time;
 for(let i=0;i<track.length;i++){
  const d=track[i].duration;
  if(left<d){showStep(i,Math.max(0,left/d));return}
  if(!completed.has(i)){
   showStep(i,1);completed.add(i);
   track[i].box.classList.remove('lit');
  }
  left-=d;
 }
 cancelAnimationFrame(raf);
 $('#hero').classList.add('done');
 player='finished';controls();follow($('#hero'),true);
}
function tick(t){
 if(player!=='running')return;
 if(!host.isConnected||tray?.hidden){pause();return}
 if(stamp)time+=Math.min(600,Math.max(0,t-stamp))*speed;
 stamp=t;display();
 if(player==='running')raf=requestAnimationFrame(tick);
}
function play(){
 if(player==='running'){
  cancelAnimationFrame(raf);player='paused';controls();return;
 }
 if(player==='finished')render();
 if(!events.length)return;
 player='running';stamp=0;controls();display();
 if(player==='running')raf=requestAnimationFrame(tick);
}
function open(titleText,body,focus='button'){
 title.textContent=titleText;modal.innerHTML=body;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 const field=focus&&$(focus,modal);
 if(field)field.focus({preventScroll:true});
}
const aliases={thunder:'サンブレ',compulsory:'強脱',moon:'月書',dust:'砂塵',phoenix:'爆風',veiler:'ヴェーラー',pleiades:'プレアデス'};
function bindSearch(inp,list,count,group,i,initial=false){
 const monster=group==='monster',opts=monster?null:optionsFor(group,i);
 const current=monster?target?.name:slots[group]?.[i]?.key;
 function matches(){
  const q=searchTokens(inp.value);
  if(initial){
   $('#firstList').hidden=!q.length;
   $('#board').hidden=!!q.length;
   if(!q.length){list.innerHTML='';return;}
  }
  let results=[];
  const candidates=monster?db.search(inp.value,40):opts;
  for(const o of candidates){
   const c=monster?o:lookup(o),key=monster?o.name:o;
   const words=[c.name,c.en,...(c.search||[]),monster?null:effects[o].short,monster?null:aliases[o]].filter(Boolean).map(normalize);
   if(!monster&&!q.every(w=>words.some(z=>z.includes(w))))continue;
   const hint=monster?cardNote(c):descriptions[o]||effects[o].hint;
   const score=monster?0:words.includes(q.join(''))?2:words.some(w=>w.startsWith(q.join('')))?1:0;
   results.push({score,markup:'<button data-action="'+(initial?'first':'select')+'" data-key="'+html(key)+'" aria-current="'+(key===current)+'">'+art(c)+'<span>'+html(c.name)+'<small>'+html(hint)+'</small></span>'+(key===current?ico('ok'):'')+'</button>'});
  }
  list.innerHTML=results.sort((a,b)=>b.score-a.score).map(r=>r.markup).join('');
  count.textContent=results.length?(monster&&results.length===40?'先頭４０件を表示':'候補　'+wide(results.length)+'件'):(monster?'該当なし。個別計算で手入力できます。':'該当するカードがありません');
  list.scrollTop=0;
 }
 inp.oninput=matches;
 inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();$('button',list)?.click()}};
 matches();
}
function choose(group,i){
 selection={group,i};
 const monster=group==='monster';
 open(caption[group]+(group==='chain'?wide(i+1):''),'<label class="search">'+ico('search')+'<input id="query" type="search" placeholder="'+(monster?'モンスター名・読み':'カード名・読み')+'" aria-label="カード検索" autocomplete="off" enterkeyhint="search"></label><p id="count" role="status"></p><div class="results"></div>','#query');
 bindSearch($('#query'),$('.results',modal),$('#count'),group,i);
}
function commit(row){
 const {group,i}=selection;
 if(group==='monster'){
  const next=db.get(row);
  if(!next)return;
  if(needDetail(next)){dialog.close();return window.ShrinkSimulator.detail(next,era)}
  target=next;
  $('#board').hidden=false;
  $('#firstQuery').value='';$('#firstList').hidden=true;$('#firstList .results').replaceChildren();
  if(target.name!==gunner){
   for(const g of ['prior','chain'])if(slots[g].some(e=>e.key==='gunner'))slots[g]=slots[g].filter(e=>e.key!=='gunner');
  }
 }else{
  const old=slots[group][i];
  const e=newSlot(row);
  if(old){
   e.order=old.order;
   if(old.key===row.key)e.id=old.id;
  }
  slots[group][i]=e;

 }
 if(dialog.open)dialog.close();
 render();
 if(group!=='monster'){
  const box=$('#'+group+i),rect=box.getBoundingClientRect();
  if(rect.top<64||rect.bottom>innerHeight-155)box.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
 }else top();
}
function chooseObject(key){
 const {group,i}=selection,def=actions[key],items=choices(slots,group,i,candidateTarget(),key);
 selection.key=key;
 const prev=slots[group][i]?.targetId;
 const list=items.map(it=>'<button data-action="object" data-id="'+html(it.id)+'" aria-current="'+(prev===it.id)+'">'+art(getCard(it.name))+'<span>'+html(it.label)+'</span></button>').join('');
 const msg=def.scope==='magic'?'先に魔法・罠を登録してください。':'対象にできるカードがありません。';
 open(def.name,(list?'<h3>対象を選択</h3><div class="results objects">'+list+'</div>':'<p>'+msg+'</p>')+
  (!list||!target||incomplete()||i>0&&!slots.chain[i-1]?'<button class="del" data-action="later">対象をあとで選ぶ</button>':'')+
  '<button class="del" data-action="back">カードを選び直す</button>',null);
}
function select(key){
 if(selection.group==='zero'){
  const group=auraKeys.includes(key)?'aura':'prior';
  selection={group,i:slots[group].length};
 }
 const {group,i}=selection;
 if(group==='monster')return commit(key);
 if(actions[key])return chooseObject(key);
 const prev=slots[group][i],param=questions[key],card=lookup(key);
 if(!param)return commit({key});
 if(key==='gunner'){
  open('カードガンナー','<div class="previewCard">'+art(card)+'<span>墓地へ送る枚数を選択</span></div><div class="mill">'+[1,2,3].map(n=>'<button data-action="mill" data-pos="'+n+'" aria-pressed="'+(prev?.value===n)+'">'+wide(n)+'枚<small>＋'+(n*500)+'</small></button>').join('')+'</div><p>'+(group==='chain'?'上昇はチェーン１の解決時。':'解決済みとして適用。')+'</p>');
  return;
 }
 const [label,opts,min,max]=param,variant=Array.isArray(opts);
 const value=prev?.key===key?prev.value??prev.x??prev.mode:(variant?modeOf(effects[key],candidateTarget(),null):null);
 const control=variant?'<select id="variable">'+opts.map(([k,n])=>'<option value="'+k+'" '+(k===value?'selected':'')+'>'+html(n)+'</option>').join('')+'</select>':'<input id="variable" type="number" inputmode="numeric" min="'+min+'" max="'+max+'" value="'+(value??(key==='c110'?target?.level??opts:opts)??0)+'" required>';
 open(card.name,'<div class="previewCard">'+art(card)+'<span>'+html(effects[key].hint)+'</span></div><form><label>'+html(label)+control+'</label><button type="submit" class="modalBtn">設定する</button></form>','#variable');
 $('form',modal).onsubmit=e=>{
  e.preventDefault();const v=$('#variable').value;
  const field=key==='mega'?'value':variant?'mode':effects[key].fields?'x':'value';
  commit({key,[field]:variant?v:Number(v)});
 };
}
const comparison=()=>eras.map(v=>v===era?preview.current:run(target,v,slots).current);
const pair=s=>s.gone?s.reason:s.atk+'/'+s.def;
function details(){
 const values=comparison(),same=new Set(values.map(pair)).size===1;
 const table='<table><thead><tr><th>環境</th><th>ATK</th><th>DEF</th></tr></thead><tbody>'+eras.map((v,i)=>{
   const s=values[i];
   return '<tr class="'+(v===era?'here':'')+'"><th>'+v+'</th>'+(s.gone?'<td colspan="2">'+html(s.reason)+'</td>':'<td>'+s.atk+'</td><td>'+s.def+'</td>')+'</tr>';
 }).join('')+'</tbody></table>';
 const breakdown=history.map(x=>{
  const change=x.after.gone?html(x.after.reason):'<span>ATK '+x.before.atk+' → '+x.after.atk+'</span><span>DEF '+x.before.def+' → '+x.after.def+'</span>';
  const info=actions[x.key]?'《'+refName(x.e.targetId)+'》を対象に発動。':'';
  return '<li><small>'+html(x.label)+'</small><b>'+html(x.g==='cost'?gunner:sourceName(x.e))+'</b><div>'+change+'</div><p>'+html(info+(x.note||''))+'</p></li>';
 }).join('');
 const lostBoost=history.some(x=>x.key==='drain'&&x.before.sent&&!x.before.waiting&&x.after.atk<x.before.atk)&&target.name===gunner;
 const note=lostBoost?'<p>この計算では《ジャンク・ウォリアー》の類例に沿って、《スキルドレイン》で失われた上昇分は、無効化が解けても戻らないものとしています。</p>':'';
 const withShrink=history.length===2&&history[0].key==='rush'&&history[1].key==='shrink';
 open('計算の内訳・環境比較','<h3>'+html(target.name)+'</h3>'+table+(same?'<p>３環境とも同じ結果です。</p>':withShrink?'<p>《収縮》の効果処理時に、1402のみ《突進》の上昇分を加え直します。</p>':'<p>環境によって結果が異なります。</p>')+'<h3>'+era+' の処理順</h3><ol class="log">'+breakdown+'</ol>'+note+'<p>本サイトで採用した処理に基づく試算です。各環境での使用可否や発動条件はご自身で確認してください。</p><button class="modalBtn" data-action="close">閉じる</button>',null);
}
function help(){
 const change=target||ordered().length;
 const item=(i,title,sub,name)=>'<button data-action="sample" data-pos="'+i+'">'+art(getCard(name))+'<span>'+title+'<small>'+sub+'</small></span>'+ico('play')+'</button>';
 open('使い方','<button class="walk" data-action="walk">'+ico('help')+'４ステップの案内を見る</button>'+
  '<h3>計算例</h3>'+(change?'<p>選んだ例に入力を置き換えます。</p>':'')+
  '<div class="results examples">'+item(-1,'青眼の白龍','チェーン１《突進》　２《収縮》','青眼の白龍')+
  demos.map(([title,sub,name],i)=>item(i,title,sub,name)).join('')+'</div>'+
  '<details class="limits"><summary>操作と計算の範囲</summary><p>０には既に適用した効果を順に登録。チェーンは発動順に５つまで。最後に発動したカードから解決します。</p>'+
  '<p>カードをタップして変更、×で削除。矢印で順番を交換できます。金色の結果から３環境の内訳を確認できます。</p>'+
  '<p>表側モンスター１体の攻守を試算します。場を離れた場合や裏側になった場合は表示を終了します。発動の可否、コスト、枚数、コントローラーは手動で確認してください。</p></details>', null);
}
const demos=[
 ['カードガンナーで３枚','自身の効果を発動',gunner,[],[{key:'gunner',value:3}]],
 ['発動にチェーンして破壊','《スキルドレイン》に《サイクロン》',gunner,[],[{key:'gunner',value:3},{key:'drain'},{key:'mst',ref:1}]],
 ['適用中の罠を破壊','《スキルドレイン》の適用中に発動',gunner,[{key:'drain'}],[{key:'gunner',value:3},{key:'mst',pre:0}]],
 ['無効になった後に破壊','上昇後に《スキルドレイン》を適用',gunner,[{key:'gunner',value:3},{key:'drain'}],[{key:'mst',pre:1}]],
 ['手札に戻す','《スキルドレイン》の発動に《セイクリッド・プレアデス》',gunner,[],[{key:'gunner',value:3},{key:'drain'},{key:'pleiades',ref:1}]],
 ['装備カードを破壊','《銀幕の鏡壁》の適用中に《デーモンの斧》を破壊','青眼の白龍',[{key:'axe'},{key:'mirror'}],[{key:'mst',pre:0}]],
 ['手札に戻せない場合','《スキルドレイン》の適用中に《セイクリッド・プレアデス》',gunner,[{key:'drain'}],[{key:'gunner',value:3},{key:'pleiades',pre:0}]],
 ['適用中の装備を破壊','《サンダー・ブレイク》で《デーモンの斧》を破壊',gunner,[{key:'axe'}],[{key:'gunner',value:3},{key:'thunder',pre:0}]]
];
function loadDemo(i){
 const [,,name,initial,chain]=demos[i],units=initial.map(newSlot);
 dialog.close();reset();target=db.get(name);
 for(const e of units)slots[auraKeys.includes(e.key)?'aura':'prior'].push(e);
 for(const {ref,pre:idx,...entry} of chain){
  const id=ref!=null?slots.chain[ref].id:idx!=null?units[idx].id:null;
  slots.chain.push(newSlot(id?{...entry,targetId:id}:entry));
 }
 render();top();
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const {action:a,era:v,group,key,pos}=b.dataset,i=Number(pos);
 if(v&&eras.includes(v)&&era!==v){era=v;render();return}
 if(a==='close')dialog.close();
 if(a==='play')play();
 if(a==='walk'){dialog.close();window.ShrinkSimulator.startWalkthrough('chain')}
 if(a==='first'){selection={group:'monster',i:0};commit(key)}
 if(a==='monster')choose('monster',0);
 if(a==='choose'){
  const old=group==='chain'&&slots.chain[i];
  if(old&&actions[old.key]&&!reference(old,i)){selection={group,i};chooseObject(old.key)}
  else choose(group,i);
 }
 if(a==='select')select(key);
 if(a==='mill')commit({key:'gunner',value:i});
 if(a==='back')choose(selection.group,selection.i);
 if(a==='later')commit({key:selection.key});
 if(a==='object')commit({key:selection.key,targetId:b.dataset.id});
 if(a==='help')help();
 if(a==='sample')i===-1?reset(true):loadDemo(i);
 if(a==='individual')window.ShrinkSimulator.detail(target,era);
 if(a==='gun'){selection={group:'chain',i:0};select('gunner')}
 if(a==='details')details();
 if(a==='rate'){speed=({1:1.5,1.5:2,2:0.5,0.5:1})[speed];controls()}
 if(a==='reset'){
  if(player==='running'||player==='paused'){time=Infinity;display()}
  else reset();
 }
 if(a==='add'&&slots.chain.length<5)choose('chain',slots.chain.length);
 if(a==='swap'&&i>0&&!firstOnly.includes(slots.chain[i-1].key)){
  [slots.chain[i],slots.chain[i-1]]=[slots.chain[i-1],slots.chain[i]];
  render();$('#chain'+i+' .swap')?.focus({preventScroll:true});
 }
 if(a==='remove'){
  slots[group].splice(i,1);
  while(slots.chain.length&&!slots.chain.at(-1))slots.chain.pop();
  render();
 }
});
function pause(){if(player==='running')play();if(!host.isConnected&&dialog.open)dialog.close()}
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
document.addEventListener('gb-leave-home',pause);
dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
function clear(){
 speed=1;
 era=environmentMode==='1402-only'?'1402':environmentMode.startsWith('1209')?'1209':'1103';
 reset();
 modal.replaceChildren();
 $('#art').removeAttribute('src');
 $('#name').textContent='';
 $('#marker').textContent='';
 $('#initial').replaceChildren();
 $('#final').replaceChildren();
}
function prepareGuide(){
 if(!$('#board').hidden)return;
 $('#firstList').hidden=true;
 $('#board').hidden=false;
 return ()=>{$('#firstList').hidden=false;$('#board').hidden=true};
}
function anchors(){
 return [target?$('#selectMonster'):$('#entry .search'),$('#zeroAdd'),$('#chain').getBoundingClientRect().height<174&&innerHeight>550?$('#chain'):$('#chain0'),$('#start')];
}
function show(element){
 element.replaceChildren(host);
 if(tray)return;
 tray=element;
 clear();
 bindSearch($('#firstQuery'),$('#firstList .results'),$('#firstCount'),'monster',0,true);
}
return {show,pause,clear,anchors,help,prepareGuide};
})();
