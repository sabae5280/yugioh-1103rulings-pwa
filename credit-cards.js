// 1103環境　監修カードとサンプルレシピ（表示順）。
(() => {
"use strict";
const galleries = {
  "1103-agents": [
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
  ]
};

const gearRecipe = {
  Main: [
    ["マシンナーズ・カノン", 1],
    ["マシンナーズ・フォートレス", 2],
    ["マシンナーズ・ギアフレーム", 3],
    ["グリーン・ガジェット", 2],
    ["レッド・ガジェット", 2],
    ["イエロー・ガジェット", 2],
    ["トラゴエディア", 1],
    ["エフェクト・ヴェーラー", 1],
    ["ＴＧ ストライカー", 1],
    ["魔導戦士ブレイカー", 1],
    ["古代の機械巨竜", 2],
    ["強欲で謙虚な壺", 3],
    ["貪欲な壺", 1],
    ["月の書", 1],
    ["歯車街", 3],
    ["ブラック・ガーデン", 1],
    ["ブラック・ホール", 1],
    ["死者蘇生", 1],
    ["サイクロン", 2],
    ["血の代償", 1],
    ["マジカルシルクハット", 1],
    ["王宮のお触れ", 1],
    ["奈落の落とし穴", 1],
    ["神の警告", 1],
    ["スキル・サクセサー", 2],
    ["激流葬", 1],
    ["聖なるバリア －ミラーフォース－", 1],
    ["リビングデッドの呼び声", 1]
  ],
  Side: [
    ["魔導戦士ブレイカー", 2],
    ["スノーマンイーター", 3],
    ["D.D.クロウ", 2],
    ["エフェクト・ヴェーラー", 1],
    ["パペット・プラント", 3],
    ["強制転移", 2],
    ["王宮の弾圧", 1],
    ["砂塵の大竜巻", 1]
  ],
  Extra: [
    ["氷結界の龍 トリシューラ", 1],
    ["スクラップ・ドラゴン", 1],
    ["氷結界の龍 ブリューナク", 1],
    ["ナチュル・パルキオン", 1],
    ["A・O・J カタストル", 1],
    ["アームズ・エイド", 1],
    ["ブラック・ローズ・ドラゴン", 1],
    ["No.16 色の支配者ショック・ルーラー", 1],
    ["イビリチュア・メロウガイスト", 1],
    ["No.39 希望皇ホープ", 1],
    ["インヴェルズ・ローチ", 1],
    ["発条機甲ゼンマイスター", 1],
    ["ジェムナイト・パール", 1],
    ["Ｎｏ．１７ リバイス・ドラゴン", 1],
    ["ヴァイロン・ディシグマ", 1]
  ]
};

// Enamel, shaded edge, metal and light. A theme is independent of a verified card list.
const colors = {
  "代行天使": ["#ffffff","#a9bfd5","#ffdc8a","#a6e5ff"],
  "ラギア": ["#fb6139","#8b1c19","#ffc25b","#fd7331"],
  "暗黒界": ["#5c4388","#1c1037","#cbadff","#b478ff"],
  "六武衆": ["#a82129","#340e19","#ffda78","#ff7650"],
  "HERO": ["#266cce","#102754","#ffe092","#7dbdff"],
  "TGガジェット": ["#d53231","#621321","#ffdb5e","#95ecbc"],
  "デブリ・ジャンド": ["#289d87","#123953","#e6d797","#4ef6d0"],
  "カラクリ": ["#c79552","#59361e","#ffe6a6","#f0bc7e"],
  "BF": ["#353c52","#07091b","#d7cdf9","#9faeff"],
  "ドラグニティ": ["#92d9ca","#235754","#e6fffd","#8dffce"],
  "剣闘獣": ["#b2391e","#501a16","#fbc775","#f99045"],
  "墓守": ["#452a70","#1b132f","#ffd373","#b586fd"],
  "インフェルニティ": ["#4e5261","#181526","#ff806c","#fd5146"],
  "ワーム": ["#d6e78a","#54714c","#fff4a8","#c9fb8a"],
  "D": ["#f9b929","#854322","#ffeca3","#ff783b"],
  "歯車街・ギミック系": ["#a26d42","#38251f","#eac480","#ffb467"],
  "スクラップ": ["#7da7ba","#293e4c","#eac498","#a4e0ff"],
  "ラヴァル": ["#ff572a","#741a10","#ffdb88","#ff6b30"],
  "エーリアン": ["#8fc956","#254128","#ccffa9","#adff47"],
  "天変地異": ["#287897","#181645","#ffdc6d","#fcc259"],
  "インヴェルズ": ["#583561","#180c29","#d4a3ff","#be70ff"],
  "特殊ギミック・難解系": ["#3da5b0","#1d3350","#c3eef1","#6cf0fb"],
  "ヴェルズ": ["#433168","#12112b","#e8c6ff","#aa81fc"],
  "S・F・X": ["#e8aa43","#6c4109","#ffe9bc","#ffbd5d"],
  "マドルチェ": ["#ffbad4","#c06188","#fff2c0","#ff9ec7"],
  "征竜": ["#277ac3","#1c3152","#ffcd78","#fb9967"]
};

// Keep lid, opening, and clasp separate so the cards can emerge from the seam.
function caseArt(angels, gear) {
  return `<svg class="case" viewBox="0 0 260 260" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="enamel" x2=".88" y2="1"><stop stop-color="var(--shade)"/><stop offset=".24" stop-color="var(--shell)"/><stop offset=".57" stop-color="var(--shell)"/><stop offset="1" stop-color="var(--shade)"/></linearGradient>
    <linearGradient id="light" x2=".35" y2="1"><stop stop-color="#fff" stop-opacity=".56"/><stop offset=".4" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="var(--shade)" stop-opacity=".45"/></linearGradient>
    <linearGradient id="gold" x2=".91" y2=".27"><stop stop-color="#805338"/><stop offset=".18" stop-color="var(--metal)"/><stop offset=".35" stop-color="#fff6d1"/><stop offset=".52" stop-color="#ad7437"/><stop offset=".8" stop-color="var(--metal)"/><stop offset="1" stop-color="#b07a45"/></linearGradient>
    <linearGradient id="edge" x2=".96" y2=".24"><stop stop-color="var(--shade)"/><stop offset=".6" stop-color="var(--shell)"/><stop offset="1" stop-color="var(--shade)"/></linearGradient>
    <path id="front" d="M25 72L181 83V235Q181 246 170 244L35 228Q25 227 25 217Z"/>
    <path id="cover" d="M22 51Q22 42 32 43L174 52Q185 53 185 63V119Q185 125 178 127L108 144Q102 146 96 143L27 115Q22 113 22 106Z"/>
    <path id="feather" d="M-5 4C-18-15-39-4-59-20Q-55-6-34-2L-15 3Q-34 0-48-3Q-41 6-22 7L-14 7Q-24 9-36 8Q-31 16-13 13L-6 10Z"/>
  </defs>
  <g stroke="#111926" stroke-linejoin="round" stroke-width="2">
    <path d="M165 85L233 63 231 208Q231 214 225 217L177 243Z" fill="url(#edge)"/>
    <path d="M165 85L233 63 231 208Q231 214 225 217L177 243Z" fill="#0a1b39" fill-opacity=".43" stroke="none"/>
    <use href="#front" fill="url(#enamel)"/>
    <path d="M25 74L24 49 79 27 233 37 233 75 182 98Z" fill="#131a2a"/>
    <path d="M31 54L80 34 221 42 178 70Z" fill="#867256" stroke="url(#gold)"/>
    <path d="M34 59L181 71M42 55L189 68M52 51L199 64M62 47L209 60M72 43L219 56" stroke="#fff6d5" stroke-width="2.6"/>
    <path d="M30 76L174 87V230L31 214Z" fill="url(#light)" stroke="none"/>
    <g fill="none" stroke="url(#gold)" stroke-width="3">
      <path d="M32 97V206L46 222 160 235 174 222V104M189 103V228L224 209 226 92"/>
      <path d="M26 202L51 228M153 242L180 216M186 220L200 228M215 213L230 193" stroke-width="5"/>
      <path d="M39 126V204L49 215 156 227 167 216V135M96 202L103 195 110 203 103 210Z" stroke-width="1.3"/>
      <path d="M57 198L91 201M115 204L151 208M102 158V187" stroke-width="1.4"/>
    </g>
    <path d="M27 96L182 101V132L104 157 26 120Z" fill="#0e1e35" opacity=".2" stroke="none"/>
    <g class="lid">
      <path d="M23 50Q23 45 30 41L77 21Q82 19 88 20L228 29Q236 30 236 39L234 99 183 125 168 72Z" fill="url(#edge)"/>
      <path d="M181 57L235 34 234 99 182 125Z" fill="#102140" opacity=".35" stroke="none"/>
      <path d="M29 43L82 21 232 31 179 55Z" fill="var(--shell)" stroke="var(--metal)" stroke-width="1.6"/>
      <path d="M46 41L85 25 215 33 176 50Z" fill="url(#light)" stroke="url(#gold)" stroke-width="1.8"/>
      <path d="M182 63L230 41 229 93 183 116" fill="none" stroke="url(#gold)" stroke-width="3"/>
      <use href="#cover" fill="url(#enamel)"/>
      <use href="#cover" fill="url(#light)" stroke="none"/>
      <path d="M28 108V54Q28 49 34 50L174 59Q179 59 179 65V120L102 139Z" fill="none" stroke="url(#gold)" stroke-width="3"/>
      <path d="M33 80V56L64 58M145 63L174 65V88M32 72L50 57M157 64L174 79" fill="none" stroke="url(#gold)" stroke-width="2"/>
      <g transform="translate(103 88) skewY(4.4)" fill="url(#gold)" stroke="#855d2a" stroke-width=".75">
        ${gear ? '<path d="M-52-3H-26L-30 1H-49ZM-43 5H-26L-30 8H-40ZM52-3H26L30 1H49ZM43 5H26L30 8H40Z"/><g transform="translate(0 2)" stroke="#603b1c"><circle r="18" fill="#664331"/><circle r="17" fill="none" stroke="url(#gold)" stroke-width="10" stroke-dasharray="6.68 6.68"/><circle r="16"/><circle r="11" fill="#513820"/></g>' : angels ? '<use href="#feather"/><use href="#feather" transform="scale(-1 1)"/><ellipse cy="-18" rx="13" ry="3.4" fill="none" stroke="#bd8b41" stroke-width="2"/>' :
          '<path d="M-45-14L-11-8 -20 7 -10 17 -28 10ZM45-14L11-8 20 7 10 17 28 10Z"/>'}
        ${gear ? '<circle cy="2" r="7" fill="#ffde8d" />' : '<path d="M0-15L15 3 0 21 -15 3Z"/>'}
        ${gear ? '<circle cy="2" r="4.5" fill="#50341c"/>' : '<path d="M0-11Q1 1 11 3Q2 5 0 17Q-1 5-11 3Q-2 1 0-11Z" fill="#fff8db" stroke="none"/>'}
      </g>
      <path d="M88 122L118 125V148L103 159 88 145Z" fill="#5c402d" stroke="#724c28"/>
      <path d="M89 120L117 123V145L103 155 89 143Z" fill="url(#gold)" stroke="var(--metal)"/>
      <path d="M103 126L113 137 103 149 93 135Z" fill="#15364a" stroke="#ffffe9" stroke-width="1.3"/>
      <path d="M103 129L110 137 103 146 96 136Z" fill="var(--glow)" stroke="none"/>
      <path d="M103 129V138L96 136Z" fill="#fff" stroke="none"/>
    </g>
  </g>
  </svg>`;
}

const tap = `<span class="cue" aria-hidden="true">
  <svg viewBox="0 0 74 80" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle class="pulse" cx="24" cy="19" r="15" stroke="#fff2b0" stroke-width="3"/>
    <g stroke="#ffdb72" stroke-width="4"><path d="M23 5V0M9 9L4 4M6 21H0M36 8L41 3"/></g>
    <path d="M19 45V20C19 12 30 12 30 20V35C30 27 41 27 41 35V38C41 31 52 31 52 39V42C52 35 63 36 63 44V55C63 62 58 66 57 72H27C26 63 16 59 9 50Q4 40 12 40Z" fill="#fffdf0" stroke="#161321" stroke-width="4"/>
    <path d="M31 69H54M56 49V54Q56 59 52 62" stroke="#c1c6cc" stroke-width="4"/>
  </svg>
  <b>TAP!</b>
</span>`;

const styles = `
:host{display:block;--ink:#080f1b;--serif:"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif;font:15px/1.45 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans CJK JP",sans-serif;color:#fff;text-align:left}
:host([hidden]),[hidden]{display:none!important}
*{box-sizing:border-box}
button,a{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;text-decoration:none}
button{border:0;background:none;padding:0}
button:focus-visible,a:focus-visible{outline:2px solid var(--metal);outline-offset:1px}
.showcase{isolation:isolate;position:relative;background:var(--ink);overflow:hidden;container-type:inline-size;border-bottom:1px solid #e6c07466}
#stage{position:relative;height:clamp(222px,58cqw,55svh);overflow:hidden;container-type:size}
.bar{display:flex;align-items:center;gap:9px;padding:0 15px;height:47px;border-bottom:1px solid #ffffff1f;background:#111d2a}
.bar strong{font-size:15px;letter-spacing:.05em}
.bar>svg,#count{color:var(--metal)}
#count{font-size:14px;white-space:nowrap}
.bar>button,.round,#ruling{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:40px;min-height:40px;border-radius:20px;font-size:13px}
.bar>button:hover,.round:hover{background:#ffffff18}
.icon{width:21px;height:21px;stroke:currentColor;fill:none;stroke-linejoin:round;stroke-linecap:round;stroke-width:1.8;pointer-events:none}
#repack,#skip{margin-left:auto}
#skip{padding:0 9px;color:var(--metal)}
#enlarge{margin-right:-8px}
.sky,.launch,.idle,.flash,.particles{position:absolute;inset:0;display:grid;place-items:center}
.sky,.flash,.particles{pointer-events:none}
.sky{background:radial-gradient(ellipse 78% 104% at 50% 47%,#203952,#0d1a2c 47%,#050a13 85%);overflow:hidden}
.sky:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 40% 64%,var(--glow),transparent);opacity:.31}
.sky:after{content:"";position:absolute;bottom:2%;width:80%;height:10%;background:radial-gradient(closest-side,var(--glow),transparent);opacity:.33;filter:blur(3px)}
.dial{height:114%;aspect-ratio:1;position:absolute;top:-6%;left:50%;transform:translateX(-50%);opacity:.63;color:var(--metal)}
.dial svg{width:100%;height:100%}
.starfield{position:absolute;inset:0;width:100%;height:100%;fill:var(--metal)}
.starfield .bright{fill:white;animation:twinkle 2.65s ease-in-out infinite alternate}
@keyframes twinkle{from{opacity:.22}to{opacity:1}}
.idle{width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:1.8cqh}
.launch{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.8cqh;outline-offset:-3px!important}
.deck{position:relative;display:block;width:min(62cqw,67cqh,260px);aspect-ratio:1;flex:none;filter:drop-shadow(0 8px 12px #02081799)}
.case{width:100%;height:100%;display:block;overflow:visible}
.lid{transform-box:fill-box;transform-origin:50% 0}
.launch .case{animation:arrive .58s cubic-bezier(.24,.98,.27,1.25) both}
@keyframes arrive{from{opacity:0;transform:translateY(19%) rotate(-8deg) scale(.7)}to{opacity:1;transform:none}}
.deck-name{position:relative;display:flex;align-items:center;justify-content:center;gap:.65em;line-height:1.35;font:700 clamp(19px,9cqh,34px)/1.3 var(--serif);letter-spacing:.17em;text-indent:.17em;text-shadow:0 2px 6px #000b,0 0 14px #fff8c866;color:#fff9e8}
.deck-name:before,.deck-name:after{content:"";width:1.75em;height:1px;background:linear-gradient(90deg,transparent,var(--metal))}
.deck-name:after{transform:rotate(180deg)}
.cue{position:absolute;right:-25%;bottom:6%;width:58%;color:#fff;transform:rotate(-10deg);transform-origin:21% 25%;animation:beat 1.36s ease-in-out infinite;filter:drop-shadow(0 3px 1px #000b)}
.cue svg{display:block;width:58%;margin-left:4%;transform:rotate(-13deg);transform-origin:30% 24%}
.cue b{display:block;margin-top:-14%;position:relative;color:#ffdf63;font:italic 1000 clamp(24px,12.8cqh,46px)/1 Arial,sans-serif;letter-spacing:-.035em;paint-order:stroke fill;-webkit-text-stroke:.145em #10121e;text-shadow:0 .07em #f28a1b,0 .13em #181421}
.pulse{transform-origin:24px 19px;animation:ring 1.36s ease-out infinite;filter:drop-shadow(0 0 3px #fff4a5)}
@keyframes beat{0%,35%,100%{transform:rotate(-10deg) scale(1)}10%{transform:rotate(-10deg) scale(1.18)}18%{transform:rotate(-10deg) scale(.95)}26%{transform:rotate(-10deg) scale(1.11)}}
@keyframes ring{0%{transform:scale(.4);opacity:.95}44%,100%{transform:scale(2.3);opacity:0}}
@media(hover:hover){.launch:hover .deck{filter:drop-shadow(0 0 17px #fff5bd7a)}}
.launch:active .deck{scale:.96}
.waiting #stage{height:clamp(116px,29cqw,164px)}
.waiting .idle{flex-direction:row;gap:4cqw}
.waiting .deck{width:min(29cqw,85cqh);animation:arrive .45s ease-out both}
.waiting .sky{opacity:.67}
.waiting .dial{display:none}
.waiting .deck-name{display:block;font-size:clamp(16px,4.4cqw,25px);text-indent:0;letter-spacing:.04em;max-width:57cqw;text-wrap:balance}
.waiting p{margin:.4em 0 0;font-size:clamp(12px,3.3cqw,15px);color:#d1ddeb}
#pack{position:absolute;inset:0;margin:auto;display:grid;grid-template-columns:repeat(var(--columns,10),minmax(0,1fr));width:min(97%,var(--grid-limit));height:max-content;align-content:center;isolation:isolate}
.card{position:relative;width:100%;aspect-ratio:59/86;display:block;border-radius:4%;user-select:none;touch-action:pan-y}
.face,.reverse{display:block;position:absolute;inset:3% 4%;border-radius:4%;overflow:hidden;pointer-events:none;background:#172133;box-shadow:0 2px 5px #000b,0 0 0 1px #ffffff30}
.face img{position:absolute;display:block;top:0;left:0;width:100%;height:100%;max-width:none;-webkit-user-drag:none}
.missing{container-type:inline-size;background:linear-gradient(154deg,#795265,#361a3c);border:1px solid #e7ce94;display:grid;place-items:center}
.missing b{font:700 19cqw/1.35 var(--serif);text-align:center;color:#fff7db;word-break:break-all;}
.card:focus-visible .face{outline:2px solid var(--metal)}
@media(hover:hover){#pack:not([inert]) .card:hover{z-index:4;transform:translateY(-4%) scale(1.09)}.card:hover .face{outline:1px solid var(--metal)}}
.open .sky{opacity:.33}
.open .starfield .bright{animation:none}
.dealing #pack{pointer-events:none}
.dealing .cue,.dealing .deck-name{visibility:hidden}
.dealing .lid{animation:flipLid .55s cubic-bezier(.32,.04,.25,1) both}
.dealing .deck{animation:release .86s ease-out both}
@keyframes flipLid{0%,14%{transform:none}65%,100%{transform:translate(-5%,-30%) skewX(-12deg) scaleY(-.65)}}
@keyframes release{0%{transform:none}12%{transform:translateY(4%) scale(1.08,.88)}33%{transform:translateY(6%) scale(1.04)}60%{opacity:1}100%{transform:translateY(38%) scale(.62);opacity:0}}
.flash{background:radial-gradient(ellipse closest-side at 50% 39%,#fff 0 8%,var(--metal) 17%,transparent 75%);animation:burst .64s .12s ease-out both}
@keyframes burst{0%{opacity:0;transform:scale(.12)}27%{opacity:.96}100%{opacity:0;transform:scale(1.9)}}
.particles{color:var(--metal);overflow:hidden}
.particles:before{content:"";position:absolute;top:39%;left:50%;width:24cqh;aspect-ratio:1;border-radius:50%;border:3px solid #fff8ce;box-shadow:0 0 22px var(--glow),inset 0 0 17px var(--metal);animation:shock .73s .18s ease-out both}
@keyframes shock{from{opacity:.99;transform:translate(-50%,-50%) scale(.1)}to{opacity:0;transform:translate(-50%,-50%) scale(5.4)}}
.particles i{position:absolute;top:39%;left:50%;width:3px;height:16cqh;background:linear-gradient(transparent,white 80%,var(--metal));transform-origin:50% 0;animation:ray .73s ease-out both}
@keyframes ray{0%{opacity:0;transform:rotate(var(--a)) translateY(0) scale(.1)}22%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(var(--d)) scale(.35,1.9)}}
.recipe:not(.focused) #stage{height:clamp(276px,calc(69cqw + 56px),min(66svh,650px))}
.recipe .deck-name{font-size:clamp(16px,min(6.5cqw,8cqh),32px);letter-spacing:.07em;text-indent:.07em;white-space:nowrap;gap:.48em}
.recipe .deck-name:before,.recipe .deck-name:after{width:1.2em}
.recipe .bar{background:linear-gradient(100deg,#302419,#161820 83%)}
.recipe .sky{background:radial-gradient(ellipse 78% 104% at 50% 47%,#503820,#211d21 55%,#0a101a 88%)}
.recipe .sky:before{opacity:.24}
.recipe .dial{opacity:.46}
.recipe .sky:after{opacity:.19}
.recipe .launch .case{filter:drop-shadow(0 0 2px #facb7e55)}
.recipe #stage{--rail:clamp(46px,7cqw,54px)}
.recipe #pack{top:var(--rail);width:min(97%,calc((100cqh - var(--rail) - 12px)*var(--fit)))}
#sections{position:absolute;display:flex;inset:0 0 auto;height:var(--rail);align-items:stretch;justify-content:center;gap:5px;z-index:2;padding:5px max(6px,calc(50% - 238px));background:#10151ef5;border-bottom:1px solid #eeddb530}
#sections button{--tab:#ffcf7a;position:relative;display:flex;justify-content:center;align-items:center;gap:7px;flex:1;min-width:0;font-size:15px;font-weight:750;letter-spacing:.025em;border:1px solid #93a6b338;border-radius:6px;color:#e8edf3;background:linear-gradient(#242d3c,#1a212e)}
#sections button[data-deck=Side]{--tab:#71e3df}
#sections button[data-deck=Extra]{--tab:#c9b0ff}
#sections button .icon{width:25px;height:25px;color:var(--tab);stroke-width:1.7}
#sections button[aria-pressed=true]{border-color:var(--tab);background:linear-gradient(135deg,#fff6,var(--tab) 72%),var(--tab);color:#121622;box-shadow:inset 0 1px #fffffff0}
#sections button[aria-pressed=true] .icon{color:inherit}
#sections button:focus-visible{outline-color:#fff}
@media(hover:hover){#sections button:hover{border-color:var(--tab)}}
@media(max-width:420px){
 #sections button{font-size:14px;gap:5px}
 #sections button .icon{width:22px;height:22px}
 .recipe .bar{gap:4px}
 .recipe #repack{font-size:12px;gap:2px;white-space:nowrap}
 .recipe .bar strong{font-size:13px;white-space:nowrap}
}
@media(max-width:355px){.recipe .bar>svg{display:none}}
.dealing .card{visibility:hidden}
.dealing .card.flying,.dealing .card.landed{visibility:visible}
.dealing .card.flying{z-index:2}
.dealing .starfield .bright{animation:none}
.dealing .deck,.dealing .case{filter:none}
.dealing .card .face{box-shadow:0 0 0 1px #fff5}
.dealing .card.landed:after{content:"";position:absolute;inset:3% 4%;border-radius:4%;pointer-events:none;background:linear-gradient(117deg,#fff3,#fff9dc 42%,#fff2);animation:land .19s ease-out both}
@keyframes land{0%,100%{opacity:0}22%{opacity:.75}}

:host(.expanded) .showcase{display:flex;flex-direction:column;height:100dvh;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
:host(.expanded) #stage{flex:1}
:host(.expanded) .bar{flex-shrink:0}
#detail{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:4%;padding:8px 9%;background:radial-gradient(ellipse at 30% 45%,#19324d,#080f1b 80%);overflow:auto}
.focused #stage{height:clamp(330px,57cqw,60svh)}
.round{position:absolute;top:50%;transform:translateY(-50%);z-index:1;background:#0b1423e3;border:1px solid #96adbf66}
#prev{left:1.5%}
#next{right:1.5%}
#next svg{transform:rotate(180deg)}
#zoom{perspective:700px;width:min(42cqw,58cqh);flex:none;transform-style:preserve-3d}
#zoom .face,#zoom .reverse{backface-visibility:hidden;transition:transform .36s ease}
.reverse{background:#202020 url("./museum-card-back.webp") center / cover;transform:rotateY(-180deg)}
#zoom.turned .face{transform:rotateY(180deg)}
#zoom.turned .reverse{transform:none}
#details{width:44cqw}
#meta{color:var(--metal);font-size:13px}
#details h2{font:700 clamp(17px,3.4cqw,29px)/1.32 var(--serif);margin:.33em 0;color:#fff7e5;text-wrap:balance}
#en{font:italic 16px/1.25 Georgia,serif;color:#aabcca;margin:0}
#stats{font-size:13px;color:#dce7f1;margin:14px 0}
#ruling{padding:0 17px;background:var(--metal);color:#151312;font-weight:700}
@container (max-width:560px) and (orientation:portrait){
 #detail{flex-direction:column;padding:5px 8px 13px;gap:2%}
 #zoom{width:min(57cqw,40cqh)}
 :host(.expanded) #zoom{width:min(70cqw,42cqh)}
 #details{width:94%;text-align:center}
 #en{display:none}#stats{margin:4px 0 7px;font-size:12px}
 #details h2{font-size:clamp(16px,4.9cqw,22px);margin:4px 0}
 .round{top:33%}
}
@media(max-width:560px){
 .focused #stage{height:clamp(380px,59svh,510px)}
 .bar{padding:0 10px;gap:6px;height:44px}
 .bar>svg{width:17px}
 .bar strong{font-size:14px}
 #count{font-size:12px}
}
@media(max-height:480px) and (orientation:landscape){
 .focused #stage{height:70svh}
 #stats{margin:6px 0}#en{display:none}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
`;
const symbols = `
<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<symbol id="chev" viewBox="0 0 24 24"><path d="m14.5 5-7 7 7 7"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
<symbol id="expand" viewBox="0 0 24 24"><path d="M15 4h5v5M9 4H4v5m11 11h5v-5M9 20H4v-5"/></symbol>
<symbol id="shrink" viewBox="0 0 24 24"><path d="M20 9h-5V4M4 9h5V4m11 11h-5v5M4 15h5v5"/></symbol>
<symbol id="cards" viewBox="0 0 24 24"><rect x="9.5" y="4.5" width="11" height="16" rx="1.7" transform="rotate(10 15 12)"/><path d="M5.7 18.3 2.4 5.8Q2 4.5 3.6 4L12 2"/></symbol>
<symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
<symbol id="Main" viewBox="0 0 24 24"><path d="M8 4H3a1 1 0 0 0-1 1v12M12 2H7a1 1 0 0 0-1 1v16"/><rect x="10" y="4.5" width="12" height="17" rx="1.7"/><path d="M16 8.5 19 13l-3 4.5-3-4.5Z" fill="currentColor" stroke="none"/></symbol>
<symbol id="Side" viewBox="0 0 24 24"><rect x="1.5" y="4" width="8.5" height="11.5" rx="1.4"/><rect x="14" y="8.5" width="8.5" height="11.5" rx="1.4"/><path d="M13 4h8m-3-3 3 3-3 3M11 20H3l3-3m-3 3 3 3"/></symbol>
<symbol id="Extra" viewBox="0 0 24 24"><path d="m12 1 10.5 6.5L12 14 1.5 7.5Z"/><path d="m2 12 10 6 10-6M2 16.4l10 6 10-6"/><path fill="currentColor" stroke="none" d="M12 3.4q.45 3.65 4.65 4.1Q12.45 8 12 11.6 11.55 8 7.35 7.5 11.55 7 12 3.4Z"/></symbol>
<symbol id="return" viewBox="0 0 24 24"><path d="M4 7v6h6M5 12a8 8 0 1 1 2 6"/></symbol>
</defs></svg>`;
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;

function sky() {
  let stars = "";
  for (let i = 0; i < 95; i++) {
    const x = (i*149 + i*i*17) % 809, y = (i*311 + i*i*13) % 503;
    stars += i % 8 ? `<circle cx="${x}" cy="${y}" r="${.6 + i%4*.45}" opacity="${.3 + i%6*.1}"/>` :
      `<path class="bright" style="animation-delay:-${i/12}s" transform="translate(${x} ${y})" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z"/>`;
  }
  return `<div class="sky" aria-hidden="true">
    <svg class="starfield" viewBox="0 0 810 504" preserveAspectRatio="none">${stars}</svg>
    <div class="dial"><svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor">
      <circle r="184" opacity=".45" stroke-width=".6"/><circle r="174" opacity=".46" stroke-width="4" stroke-dasharray=".8 8.31"/>
      <circle r="166" stroke-width=".6"/><circle r="144" stroke-dasharray="1 4" opacity=".7"/>
      <g transform="rotate(30)" opacity=".4"><rect x="-117" y="-117" width="234" height="234" stroke-width=".7"/>
      <rect x="-117" y="-117" width="234" height="234" transform="rotate(45)" stroke-width=".7"/></g>
      <path d="M-166-10L-160 0 -166 10 -172 0ZM166-10L160 0 166 10 172 0Z" fill="currentColor"/>
    </svg></div></div>`;
}

function cardData(name) {
  // The three Gadgets have distinct scans but share a single ruling page.
  const shared = /^(グリーン|レッド|イエロー)・ガジェット$/.test(name);
  const card = findCard(shared ? "《ガジェット》共通効果" : name);
  const records = window.GBCardRecords?.[card?.name] || [];
  const index = shared ? records.findIndex(item => item.name === name) : 0;
  const record = records[index];
  const s = record?.stats || {};
  const type = s.type || card?.type;
  const stats = type === "monster"
    ? [s.attribute, s.race, s.rank ? "ランク"+s.rank : s.level != null ? "レベル"+s.level : ""].filter(Boolean).join("　")
    : type === "spell" ? "魔法カード" : type === "trap" ? "罠カード" : "";
  const img = shared ? card?.cardImages?.[index] : card?.imageVariants?.[0]?.src || card?.image || card?.cardImages?.[0];
  return { name:shared ? name : card?.name || name, target:card?.name || name,
    en:record?.en || "", kind:s.kind || "", stats, qa:card?.qa?.length || 0, img };
}

// Show the card name for missing scans. Reserve full-resolution requests for the zoomed card.
function showFace(face, card, full = false, retried = false) {
  const preview = window.CARD_IMAGE_PREVIEWS?.[card.img];
  const fallback = () => {
    const label = document.createElement("b");
    label.textContent = card.name;
    face.classList.add("missing");
    face.replaceChildren(label);
  };
  if (!card.img) return fallback();
  const img = new Image();
  face.classList.remove("missing");
  img.alt = "";
  img.draggable = false;
  img.decoding = "async";
  face.replaceChildren(img);
  const src = full ? card.img : preview || card.img;
  if (full && preview) img.style.background = 'center / cover url("' + preview + '")';
  img.onload = () => {
    img.style.background = "";
    const [t,r,b,l] = window.getCardScanMargins?.(src) || [0,0,0,0];
    const w = img.naturalWidth - l - r, h = img.naturalHeight - t - b;
    if (w > 0 && h > 0) Object.assign(img.style, {
      width:100*img.naturalWidth/w+"%", height:100*img.naturalHeight/h+"%",
      left:-100*l/w+"%", top:-100*t/h+"%"
    });
  };
  img.onerror = () => {
    if (img.parentElement !== face) return;
    if (!retried && preview && preview !== card.img) showFace(face,card,!full,true);
    else fallback();
  };
  img.src = src;
}

// Only the first few cards take part in the burst. The others stay hidden until
// their turn. Read layout once and keep each movement on transform and opacity.
function deal(cards, stage, deck, columns, done) {
  const bounds = stage.getBoundingClientRect(), origin = deck.getBoundingClientRect();
  const grid = cards[0].parentElement.getBoundingClientRect();
  const w = bounds.width, h = bounds.height, cell = grid.width/columns;
  const rowHeight = grid.height / Math.ceil(cards.length/columns);
  const x = bounds.x + w/2, y = grid.y + grid.height/2;
  const x0 = origin.x + origin.width*.5, y0 = origin.y + origin.height*.26;
  const sx = x + w*.29, sy = y + h*.22;
  const burstCount = Math.min(cards.length, w < 600 ? 10 : 14);
  const delay = 80, start = 880;
  const active = new Set();
  let timer;
  function fly(i) {
    const node = cards[i];
    const cx = grid.left + (i%columns + .5)*cell;
    const cy = grid.top + (Math.floor(i/columns) + .5)*rowHeight;
    const burst = i < burstCount;
    const wait = burst ? start + i*delay : 0;
    const duration = wait + 365;
    const angle = i*2.399963 - Math.PI/2;
    const spin = (i%2 ? -1 : 1) * (16 + i*23%37);
    const pose = (time, px, py, rotation, scale, opacity=1, easing="ease-out") => ({
      offset: time/duration, opacity, easing,
      transform: `translate(${px-cx}px,${py-cy}px) rotate(${rotation}deg) scale(${scale})`
    });
    const frames = [];
    if (burst) {
      const dx = Math.cos(angle)*w*(.28 + (i%4)*.045);
      const dy = Math.sin(angle)*grid.height*.32;
      frames.push(
        pose(140+i%5*14,x0,y0,-spin,.2,0),
        pose(320,x0+dx*.43,y0-h*.08+dy*.42,spin*.4,.95),
        pose(500,x+dx,y+dy,spin,1.39),
        pose(628,x+dx*.96,y+dy*.97,spin*.77,1.25,1,"ease-in-out"),
        pose(870,sx,sy,-8+i%5,1)
      );
      // Start fully transparent at the seam, even during the lid opening.
      frames.unshift({...frames[0], offset:0});
    }
    frames.push(
      pose(wait,sx,sy,-8,1,burst ? 1 : .05),
      pose(wait+138,(sx+cx)/2,(sy+cy)/2-h*.105,spin*.2,1.16),
      pose(wait+268,cx,cy,0,.93),
      pose(wait+321,cx,cy,0,1.04),
      pose(duration,cx,cy,0,1)
    );
    node.classList.add("flying");
    const flight = node.animate(frames,{duration});
    active.add(flight);
    flight.onfinish = () => {
      active.delete(flight);
      node.classList.remove("flying");
      node.classList.add("landed");
      if (i === cards.length-1) done();
    };
  }
  for (let i=0; i<burstCount; i++) fly(i);
  let next = burstCount;
  function launchNext() {
    fly(next++);
    if (next < cards.length) timer = setTimeout(launchNext,delay);
  }
  if (next < cards.length) timer = setTimeout(launchNext,start + next*delay);
  return () => {
    clearTimeout(timer);
    for (const flight of active) {
      flight.onfinish = null;
      flight.cancel();
    }
    for (const card of cards) card.classList.remove("flying","landed");
    active.clear();
  };
}

window.mountCreditCards = function(host, person, onOpen) {
  const recipe = person.gallery === "1103-gear" ? gearRecipe : null;
  const label = recipe ? "サンプルレシピ" : "監修カード";
  const groups = recipe ? Object.keys(recipe) : [];
  let section = groups[0];
  function sectionData(key) {
    if (!recipe) return (galleries[person.gallery] || []).map(cardData);
    return recipe[key].flatMap(([name, copies]) => Array(copies).fill(cardData(name)));
  }
  let data = sectionData(section);
  const switcher = recipe ? `<div id="sections" role="group" aria-label="デッキ切り替え" hidden>
    ${groups.map(key => `<button type="button" data-deck="${key}" aria-pressed="${key===section}" aria-controls="pack">${icon(key)}${key}</button>`).join("")}
  </div>` : "";
  const root = host.shadowRoot || host.attachShadow({mode:"open"});
  const dialog = host.closest("dialog");
  const $ = selector => root.querySelector(selector);
  const [shell, shade, metal, glow] = colors[person.deck] || [person.accent || "#8ac3d5","#264562","#ffde8a","#a1e6ff"];
  host.hidden = false;
  const deck = `<span class="deck">${caseArt(person.deck === "代行天使", !!recipe)}${data.length ? tap : ""}</span>`;
  root.innerHTML = `<style>${styles}</style>${symbols}
    <section class="showcase${recipe ? " recipe" : ""}${data.length ? "" : " waiting"}" style="--shell:${shell};--shade:${shade};--metal:${metal};--glow:${glow}" aria-label="${label}">
      <div class="bar" ${data.length ? "" : "hidden"}>
        ${icon("cards")}<strong>${label}</strong>${recipe ? "" : `<span id="count">${data.length}枚</span>`}
        <button id="skip" hidden>スキップ ${icon("arrow")}</button>
        <button id="repack" hidden>${icon("return")}ケースに戻す</button>
        <button id="enlarge" aria-label="大きく表示" hidden>${icon("expand")}</button>
      </div>
      <div id="stage">
        ${sky()}
        <div class="idle">
          ${data.length ? `<button class="launch" type="button" aria-controls="pack"><span class="deck-name"></span>${deck}</button>` :
             `${deck}<div><strong class="deck-name"></strong><p>監修カードは準備中です</p></div>`}
        </div>
        <div class="particles" aria-hidden="true" hidden></div><div class="flash" hidden></div>
        ${switcher}
        <div id="pack" role="group" aria-label="${label}一覧" hidden></div>
        <div id="detail" hidden>
          <button class="round" id="prev" aria-label="前のカード">${icon("chev")}</button>
          <button class="card" id="zoom"><span class="face"></span><span class="reverse"></span></button>
          <div id="details" aria-live="polite">
            <small id="meta"></small><h2></h2><p id="en"></p><p id="stats"></p>
            <a id="ruling"><span></span>${icon("arrow")}</a>
          </div>
          <button class="round" id="next" aria-label="次のカード">${icon("chev")}</button>
        </div>
      </div>
    </section>`;
  $(".deck-name").textContent = person.deck;
  const events = new AbortController();
  const {signal} = events;
  const box = $(".showcase"), launch = $(".launch"), stage = $("#stage"), pack = $("#pack");
  const idle = $(".idle"), skip = $("#skip"), repack = $("#repack"), enlarge = $("#enlarge");
  const particles = $(".particles"), flash = $(".flash"), zoom = $("#zoom");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const sections = $("#sections");
  let cancelDeal, selected = -1, expanded = false, cards = [], columns = 10;
  const cleanup = () => {
    events.abort();
    cancelDeal?.();
    delete host.restoreView;
    root.replaceChildren();
    host.hidden = true;
    host.classList.remove("expanded");
  };
  if (!data.length) return cleanup;

  launch.setAttribute("aria-label",person.deck+"のデッキケースを開く　"+label+(recipe ? "" : data.length+"枚"));

  function drawCards() {
    columns = recipe && section !== "Main" ? 5 : 10;
    const fit = columns * 59 / 86 / Math.ceil(data.length / columns);
    pack.style.setProperty("--columns",columns);
    pack.style.setProperty("--fit",fit);
    pack.style.setProperty("--grid-limit",96*fit+"cqh");
    pack.setAttribute("aria-label",section || "監修カード一覧");
    cards = data.map((card,i) => {
      const node = document.createElement("button");
      node.type = "button";
      node.className = "card";
      node.dataset.i = i;
      node.title = card.name;
      node.setAttribute("aria-label",card.name+"を拡大");
      node.innerHTML = '<span class="face"></span>';
      showFace(node.firstChild,card);
      node.onclick = () => inspect(i);
      return node;
    });
    pack.replaceChildren(...cards);
  }

  function switchDeck(key) {
    if (!recipe || !groups.includes(key) || key === section) return;
    if (cancelDeal) finish();
    section = key;
    data = sectionData(section);
    for (const tab of sections.children) tab.setAttribute("aria-pressed",String(tab.dataset.deck===key));
    drawCards();
  }
  if (recipe) {
    for (const tab of sections.children) tab.onclick = () => switchDeck(tab.dataset.deck);
  }
  drawCards();

  function finish(moveFocus = false) {
    cancelDeal?.();
    cancelDeal = null;
    box.classList.remove("dealing");
    box.classList.add("open");
    idle.hidden = skip.hidden = particles.hidden = flash.hidden = true;
    particles.replaceChildren();
    if (recipe) sections.hidden = false;
    repack.hidden = enlarge.hidden = pack.hidden = pack.inert = false;
    if (moveFocus) cards[0].focus({preventScroll:true});
  }

  function openCase(event) {
    if (!pack.hidden) return;
    const keyboard = !event.detail;
    if (recipe) sections.hidden = false;
    pack.hidden = false;
    if (reduced.matches || !stage.animate) return finish(keyboard);
    pack.inert = idle.inert = true;
    particles.hidden = flash.hidden = skip.hidden = false;
    const rays = stage.clientWidth < 600 ? 10 : 16;
    for (let i=0;i<rays;i++) {
      const ray = document.createElement("i");
      ray.style.cssText = `--a:${i*360/rays}deg;--d:${36+i%5*12}cqh;animation-delay:${160+i%4*38}ms`;
      particles.append(ray);
    }
    box.classList.add("dealing");
    if (keyboard) skip.focus({preventScroll:true});
    cancelDeal = deal(cards,stage,$(".deck"),columns,() => {
      if (!signal.aborted) finish(root.activeElement === skip);
    });
  }
  launch.onclick = openCase;
  skip.onclick = () => finish(true);
  const endMotion = () => { if (cancelDeal) finish(root.activeElement === skip); };
  reduced.addEventListener?.("change",endMotion,{signal});
  window.addEventListener("resize",endMotion,{signal});
  document.addEventListener("visibilitychange",() => { if (document.hidden) endMotion(); },{signal});

  function setExpanded(value) {
    expanded = value;
    host.classList.toggle("expanded",value);
    enlarge.innerHTML = icon(value ? "shrink" : "expand");
    enlarge.setAttribute("aria-label",value ? "元の大きさに戻す" : "大きく表示");
    dialog.scrollTop = 0;
  }
  enlarge.onclick = () => setExpanded(!expanded);

  function flip(turn) {
    zoom.classList.toggle("turned",turn);
    zoom.setAttribute("aria-label",data[selected].name+(turn ? "の表面を表示" : "を裏返す"));
  }
  zoom.onclick = () => flip(!zoom.classList.contains("turned"));

  function inspect(i) {
    const card = data[i], opening = selected < 0;
    selected = i;
    box.classList.add("focused");
    if (recipe) sections.hidden = true;
    pack.hidden = true;
    $("#detail").hidden = false;
    repack.innerHTML = icon("chev")+"一覧に戻る";
    showFace($("#zoom .face"),card,true);
    flip(false);
    $("#meta").textContent = (recipe ? section : (i+1)+" / "+data.length)+"　"+card.kind;
    $("#details h2").textContent = card.name;
    $("#en").textContent = card.en;
    $("#stats").textContent = card.stats;
    $("#ruling").href = "#card="+encodeURIComponent(card.target);
    $("#ruling span").textContent = card.target !== card.name ? "共通の裁定を見る" : card.qa ? "裁定を見る（"+card.qa+"件）" : "カード情報を見る";
    if (opening) {
      dialog.scrollTop = 0;
      repack.focus({preventScroll:true});
    }
  }
  function back() {
    if (selected >= 0) {
      const item = cards[selected];
      selected = -1;
      box.classList.remove("focused");
      $("#detail").hidden = true;
      repack.innerHTML = icon("return")+"ケースに戻す";
      if (recipe) sections.hidden = false;
      pack.hidden = false;
      item.focus({preventScroll:true});
    } else {
      setExpanded(false);
      if (recipe) {
        sections.hidden = true;
        switchDeck("Main");
      }
      pack.hidden = repack.hidden = enlarge.hidden = true;
      box.classList.remove("open");
      idle.hidden = idle.inert = false;
      launch.focus({preventScroll:true});
    }
  }
  repack.onclick = back;
  const wrap = i => (i + data.length) % data.length;
  $("#prev").onclick = () => inspect(wrap(selected-1));
  $("#next").onclick = () => inspect(wrap(selected+1));
  $("#ruling").onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || selected<0) return;
    event.preventDefault();
    onOpen(data[selected].target,{expanded, section, index:selected});
  };
  host.restoreView = view => {
    switchDeck(view.section);
    const i = data[view.index]?.target === view.name ? view.index : data.findIndex(card => card.target === view.name);
    if (i<0) return;
    finish();
    setExpanded(!!view.expanded);
    inspect(i);
  };
  dialog.addEventListener("keydown",event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === "Escape" && (selected>=0 || expanded || cancelDeal)) {
      event.preventDefault();
      if (cancelDeal) finish(true);
      else if (selected>=0) back();
      else setExpanded(false);
      return;
    }
    const step = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[event.key];
    if (!step) return;
    if (selected>=0 && Math.abs(step)===1) {
      event.preventDefault();
      inspect(wrap(selected+step));
    } else if (root.activeElement?.hasAttribute("data-i")) {
      event.preventDefault();
      const i = Number(root.activeElement.dataset.i)+step;
      cards[Math.abs(step)===1 ? wrap(i) : i]?.focus({preventScroll:true});
    }
  },{signal});
  return cleanup;
};
})();
