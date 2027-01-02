(() => {
  const environments = ["1103", "1209", "1402"];
  const igaiLinks = { X: "https://x.com/igaiundine", note: "https://note.com/igaiundine", blog: "https://igaiundine.hatenablog.com/" };
  const takahashiLinks = { X: "https://x.com/ikkinisemeotosu?s=11" };
  const paraisoLinks = { X: "https://x.com/gemknight_poke?s=11" };
  const organizer = id => "https://tonamel.com/organization/" + id + "?game=yugioh_ocg";
  const bannerFiles = file => ({
    preview: "./images/credits/" + file + "-sm.webp",
    detail: "./images/credits/" + file + ".webp"
  });
  const carrierLinks = { X: "https://x.com/PZFace", note: "https://note.com/brainy_roses651", 主催: organizer("PGKbY") };
  const midoriLinks = { X: "https://x.com/mobukyara2008?s=11", note: "https://note.com/mobukyara" };
  const takayanagiLinks = {
    X: ["https://x.com/takayanagi_hame?s=11", "https://x.com/gunma201103?s=11"],
    YouTube: "https://www.youtube.com/@gunmatei1103", 主催: organizer("wrXCz")
  };
  const hebiichigoLinks = {
    X: "https://x.com/hebiichigossb?s=11",
    YouTube: "https://youtube.com/channel/UCHm5T4ujlxGwrgYktUCl2Mw?si=lo6BUTE-EvL0Zy4S"
  };
  const powagucho = { deck: "インフェルニティ", name: "ぽわぐちょ", banners: ["powagucho-1", "powagucho-2", "powagucho-3", "powagucho-4"], links: {
      X: "https://x.com/utopia0225_sin?s=11", note: "https://note.com/utopia0225",
      Discord: "https://discord.com/invite/AuehuyDdSR" } };
  const axlLinks = { X:"https://x.com/axl_yugioh?s=11", note:"https://note.com/axl_yugioh" };
  const yonfuLinks = { X:"https://x.com/4betkm?s=11", note:"https://note.com/lovely_minnow640" };
  // Use existing representative scans, and keep each era's route distinct.
  const recruit = (deck, anchor, scan) => ({
    deck, anchor, name:"監修協力者募集中", recruiting:true, links:{}, preview:"./"+scan, detail:"./"+scan
  });
  const profiles = [
    { deck: "代行天使", name: "きょろろ", gallery: "1103-agents", banners: ["kyororo-agents-02", "kyororo-agents-03", "kyororo-agents-05", "kyororo-agents-06", "kyororo-agents-09", "kyororo-agents-11", "kyororo-agents-12", "kyororo-agents-13"], links: {
      X: "https://x.com/tanbobobobo?s=11", YouTube: "https://www.youtube.com/channel/UCR6kAgjKMHiDMZYUwDh2bpw",
      主催: organizer("MW8fT") } },
    { deck: "ラギア", name: "すたーみー", gallery: "1103-laggia", preview: "./preview-credit-30d996af91.webp", detail: "./preview-credit-full-23c837d71d.webp", links: {
      X: "https://x.com/starlink5?s=11", YouTube: "https://youtu.be/CmZhC-brsGg?si=gsjnnVk3AZaxAO-z" } },
    { newRow: true, deck: "暗黒界", name: "ふぉる", gallery: "1103-darkworld", preview: "./images/credits/fall-533-sm.webp", detail: "./images/credits/fall-533.webp", links: {
      X: "https://x.com/T_Morikawa_F", note: "https://note.com/t_fort_morikawa", 主催: organizer("9W04L") } },
    { deck: "六武衆", name: "大嵐", gallery: "1103-samurai", preview: "./images/credits/ooarashi-533-sm.webp", detail: "./images/credits/ooarashi-533.webp", links: {
      X: "https://x.com/adsoji3", blog: "https://oo-arashi.hatenablog.com/" } },
    { deck: "HERO", name: "くりすま", gallery: "1103-hero",
      variants: [
        { key: "1103-hero", label: "ピュアHERO" },
        { key: "1103-hero-alive", label: "アライブHERO" },
        { key: "1103-hero-beat", label: "元祖HEROビート", credit: "ストラウス氏" }
      ],
      banners: ["xmas-1", "xmas-2", "xmas-3", "xmas-4", "xmas-5"], links: {
      X: "https://x.com/xmas8787", note: "https://note.com/uenog" } },
    { deck: "TGガジェット", name: "みらーふぉーす", gallery: "1103-tggadget", banners: ["mirrorforce-1", "mirrorforce-2"], links: {
      X: "https://x.com/ayumirrorforce", blog: "http://blog.livedoor.jp/mirror_force/",
      主催: organizer("TGuqD"), YouTube: "https://www.youtube.com/channel/UC3Kwes-TXoH4D0AmOxBd2RQ" } },
    { deck: "デブリ・ジャンド", name: "冥府", gallery: "1103-debris", banners: ["meifu-1", "meifu-2", "meifu-3"],
      links: { X: ["https://x.com/meihu_arrows_xx?s=11", "https://x.com/nanbatei_1103?s=11"], 主催: organizer("BGWyj") } },
    { deck: "カラクリ", name: "キャリア", gallery: "1103-karakuri", banners: ["carrier-1", "carrier-2", "carrier-3", "carrier-4", "carrier-5"], links: carrierLinks },
    { deck: "水シンクロ", name: "以外", gallery: "1103-water-synchro", banners: ["water-synchro-1", "water-synchro-2-v544", "water-synchro-3"], links: igaiLinks },
    { deck: "クイック", name: "みどり", gallery: "1103-quick", ...bannerFiles("midori-quick"), links: midoriLinks },
    { deck: "BF", name: "みんまや", gallery: "1103-blackwing", preview: "./images/credits/minmaya-533-sm.webp", detail: "./images/credits/minmaya-533.webp", links: {
      X: "https://x.com/minmaya_", note: "https://note.com/proper_stilt9947" } },
    { deck: "ドラグニティ", name: "ジグザグ", banners: ["zigzag-1", "zigzag-2"], links: {
      X: "https://x.com/zigzag8225", note: "https://note.com/zigzag8225" } },
    { deck: "剣闘獣", name: "あんだるぽ", banners: ["andalpo-1", "andalpo-2", "andalpo-3"], links: {
      X: "https://x.com/andal_po?s=20", blog: "https://andal-po.blog.jp/" } },
    { deck: "ライトロード", name: "きょむ", gallery: "1103-lightsworn", banners: ["kyomu-1", "kyomu-2", "kyomu-3", "kyomu-4", "kyomu-5", "kyomu-6"], links: {
      X: "https://x.com/yugiohkyomu?s=11", blog: "https://yugiohkyomu.hatenablog.com/" } },
    powagucho,
    { deck: "マシンガジェ", name: "ちゃまま", gallery: "1103-machina-gadget",
      banners: ["chamama-machina-gadget-1", "chamama-machina-gadget-2", "chamama-machina-gadget-3", "chamama-machina-gadget-4"],
      links: { X: "https://x.com/chiiyama111", note: "https://note.com/chiiyama111" } },
    { deck: "魔轟神", name: "高柳", gallery: "1103-fabled", banners: ["takayanagi-1", "takayanagi-2", "takayanagi-3", "takayanagi-4", "takayanagi-5"], links: takayanagiLinks },
    { deck: "墓守", name: "墓守村3名", banners: ["gravekeeper-1", "gravekeeper-2", "gravekeeper-3"], members: [
      { name: "menaka", links: { X: "https://x.com/kanamenakana", note: "https://note.com/menakanamenaka",
        主催: organizer("jw3Rz"), YouTube: "https://www.youtube.com/channel/UCGFSbkoC7SRvgpbiEaL73Qg" } },
      { name: "ななき", links: { X: "https://x.com/nanaki14", note: "https://note.com/nanaki14_1103" } },
      { name: "ひふみ", links: { X: "https://x.com/hifumi_justine", blog: "https://hifumijus.hatenablog.com/" } }
    ] },
    { deck: "ラヴァル", name: "へびいちご", banners: ["hebiichigo-laval-1", "hebiichigo-laval-2", "hebiichigo-laval-3", "hebiichigo-laval-4"], links: hebiichigoLinks },
    { deck: "スクラップ", name: "へびいちご", ...bannerFiles("hebiichigo-scrap"), links: hebiichigoLinks },
    { deck: "ワーム", name: "以外", banners: ["igai-worm-1", "igai-worm-2", "igai-worm-3", "igai-worm-4"], links: igaiLinks },
    { deck: "サイキック", name: "みどり", gallery: "1103-caam", banners: ["midori-caam-1", "midori-caam-2"], links: midoriLinks },
    { deck: "アンデット", name: "キャリア", gallery: "1103-undead",
      banners: ["carrier-undead-1", "carrier-undead-2", "carrier-undead-3", "carrier-undead-4", "carrier-undead-5"], links: carrierLinks },
    { deck: "エレキ", name: "すみやき", gallery: "1103-watt",
      banners: ["sumiyaki-watt-1", "sumiyaki-watt-2", "sumiyaki-watt-3", "sumiyaki-watt-4", "sumiyaki-watt-5"],
      links: { X: "https://x.com/sumiyaki_yugioh?s=11", note: "https://note.com/pokeyuugi" } },
    { deck: "歯車街・ギミック系", name: "おーさん", gallery: "1103-gear", banners: ["osan-gear-1", "osan-gear-2"], links: {
      X: "https://x.com/jinnseiowatta2?s=11", note: "https://note.com/jazzy_ixora3573" } },
    { deck: "ファルコンビート", name: "わいるどまん", gallery: "1103-falconbeat", ...bannerFiles("wildman"), links: {
      X: "https://x.com/wildman248?s=11", blog: "https://wildheart.hatenadiary.org/",
      遊戯王歴史保管庫: "https://yugiohleavehistory.com/", 主催: organizer("VCMoc") } },
    { deck: "天変地異コントロール", name: "へびいちご", banners: ["hebiichigo-convulsion-1", "hebiichigo-convulsion-2"], links: hebiichigoLinks },
    { deck: "ヴォルカニックダーク", name: "たかはし", gallery: "1103-volcanic-dark", ...bannerFiles("takahashi-volcanic-dark-576"),
      links: takahashiLinks },
    { deck: "コアキメイル", name: "パライソ", gallery: "1103-koaki-meiru",
      banners: ["paraiso-koaki-1", "paraiso-koaki-2", "paraiso-koaki-3"],
      links: paraisoLinks },
    { deck: "リチュア", name: "パライソ", gallery: "1103-gishki",
      banners: ["paraiso-gishki-1", "paraiso-gishki-2", "paraiso-gishki-3", "paraiso-gishki-4"],
      links: paraisoLinks },
    { deck: "カエル帝", name: "以外", gallery: "1103-frog-monarch",
      banners: ["igai-frog-monarch-1", "igai-frog-monarch-2", "igai-frog-monarch-3", "igai-frog-monarch-4"],
      links: igaiLinks },
    { deck: "幻想機皇", name: "ひらぎ", gallery: "1103-illusion-meklord",
      banners: ["hiragi-illusion-v627-1", "hiragi-illusion-v627-2", "hiragi-illusion-v627-3"],
      links: { X: "https://x.com/hiragi_dcg?s=11" } },
    { deck: "ガスタ", name: "高柳", gallery: "1103-gusto", banners: ["takayanagi-gusto-1", "takayanagi-gusto-2", "takayanagi-gusto-3", "takayanagi-gusto-4"], links: takayanagiLinks },
    { deck: "エーリアン", name: "へびいちご",
      banners: ["hebiichigo-alien", "hebiichigo-alien-2", "hebiichigo-alien-3", "hebiichigo-alien-4", "hebiichigo-alien-5"],
      links: hebiichigoLinks },
    { deck: "ジェムナイト", name: "いっとー", gallery: "1103-gem-knight", banners:["itto-gem-1","itto-gem-2","itto-gem-3","itto-gem-4","itto-gem-5"], accent: "#83e1f3",
      links: { X: "https://x.com/nadekoperopero?s=11" } },
    { deck:"B・D・P", name:"AXL", gallery:"1103-bdp", banners:["axl-bdp-1", "axl-bdp-2", "axl-bdp-3", "axl-bdp-4", "axl-bdp-5"], links:axlLinks, accent:"#ffca65" },
    { deck: "Xセイバー", anchor: "1103-x-saber", name: "監修協力者募集中", recruiting: true, links: {},
        banners: ["x-saber-1", "x-saber-2", "x-saber-3", "x-saber-4", "x-saber-5"] },
  ];
  // 1103の末尾５枠は固定。新しいデッキは上の profiles に追加する。
  const fixedTail1103 = [
    { deck: "D", name: "以外", banners: ["igai-morphtronic-1", "igai-morphtronic-2"], links: igaiLinks },
    { deck: "インヴェルズ", name: "へびいちご", banners: ["hebiichigo-steelswarm-1", "hebiichigo-steelswarm-2", "hebiichigo-steelswarm-3", "hebiichigo-steelswarm-4"], links: hebiichigoLinks },
    { deck: "おジャマ", name: "たかはし", gallery: "1103-ojama",
      banners: ["takahashi-ojama-1", "takahashi-ojama-2"], links: takahashiLinks },
    { newRow: true, deck: "特殊ギミック・難解系", name: "どろーん", gallery: "1103-gimmicks", banners: ["drone-gimmicks-1", "drone-gimmicks-2", "drone-gimmicks-3", "drone-gimmicks-4", "drone-gimmicks-5", "drone-gimmicks-6", "drone-gimmicks-7"], links: {
      X: "https://x.com/doromoco?s=11" } },
    { deck: "サイドデッキパーツ", name: "さばえ", anchor: "1103-side-parts",
      banners: ["sabae-side-parts-v627-1", "sabae-side-parts-v627-2", "sabae-side-parts-v627-3", "sabae-side-parts-v627-4"],
      links: { X: "https://x.com/sabae5280?s=11", note: "https://note.com/sabae5280" } }
  ];
  const byEnvironment = {
    "1103": [...profiles, ...fixedTail1103],
    "1209": [{
      deck: "ヴェルズ", name: "momo", gallery: "1209-evilswarm",
      banners: ["momo-evilswarm-1", "momo-evilswarm-2", "momo-evilswarm-3"],
      links: { X: "https://x.com/momo_4u?s=20", note: "https://note.com/momo_4u", blog: "https://ameblo.jp/momoleon4u/" }
    }, {
      deck: "セイクリッド", name: "ミラ", gallery: "1209-constellar",
      banners: ["mira-constellar-1", "mira-constellar-2", "mira-constellar-3"],
      links: { X: "https://x.com/mirror_lilith?s=11" }
    }, {
      deck: "魔導", name: "れあ", gallery: "1209-spellbook",
      banners: ["rea-spellbook-1", "rea-spellbook-2", "rea-spellbook-3", "rea-spellbook-4", "rea-spellbook-5"],
      links: {
        X: ["https://x.com/hanauta4?s=11", "https://x.com/grimoire_cs?s=11"],
        note: "https://note.com/grimoire_cs", "lit.link": "https://lit.link/gurimocs",
        YouTube: "https://www.youtube.com/@GrimoCS", 主催: organizer("gVnfo")
      }
    }, {
      deck: "水精鱗", name: "スティーラー", gallery: "1209-mermail",
      variants: [
        { key: "1209-mermail", label: "純水精鱗" },
        { key: "1209-mermail-genex", label: "ジェネクス型" }
      ],
      banners: ["stealer-mermail-1", "stealer-mermail-2", "stealer-mermail-3", "stealer-mermail-4", "stealer-mermail-5", "stealer-mermail-6", "stealer-mermail-7"],
      links: { X: "https://x.com/leveleater_yp?s=11", blog: "https://level-eater.hatenablog.jp/" }
    }, {
      deck: "ゼンマイ", name: "mirror", gallery: "1209-wind-up",
      banners: ["mirror-wind-up-1", "mirror-wind-up-2", "mirror-wind-up-3", "mirror-wind-up-4", "mirror-wind-up-5"],
      links: { X: "https://x.com/mi_norden?s=11" }
    }, {
      deck: "炎星", name: "監修協力者募集中", recruiting: true, gallery: "1209-fire-fist",
      banners: ["fire-fist-1", "fire-fist-2", "fire-fist-3", "fire-fist-4", "fire-fist-5", "fire-fist-6", "fire-fist-7"],
      links: {}
    }, {
      deck: "甲虫装機", name: "きたじま", gallery: "1209-inzektor", accent: "#e56b97",
      banners: ["kitajima-inzektor-1", "kitajima-inzektor-2", "kitajima-inzektor-3", "kitajima-inzektor-4", "kitajima-inzektor-5", "kitajima-inzektor-6"],
      links: { X: "https://x.com/fabled634?s=11" }
    }, {
      deck: "S・F・X", name: "AXL", accent: "#ffca65",
      gallery:"1209-sfx", banners:["axl-sfx-1","axl-sfx-2","axl-sfx-3","axl-sfx-4"], links:axlLinks
    }, powagucho,
      { deck:"カオスドラゴン", name:"よんふ", anchor:"1209-chaos-dragon", links:yonfuLinks, accent:"#bfaffc" },
      { ...recruit("暗黒界","1209-darkworld","thumb376-035.webp"), name: "監修者募集中",
        banners: ["darkworld-1209-1","darkworld-1209-2","darkworld-1209-3","darkworld-1209-4"] },
      { ...recruit("アライブHERO","1209-alive-hero","thumb376-126.webp"), name: "監修者募集中",
        banners: ["alive-hero-1209-1","alive-hero-1209-2","alive-hero-1209-3","alive-hero-1209-4"] },
      recruit("ガジェット","1209-gadget","preview-card-0fb33461fa.webp"),
      recruit("聖刻","1209-hieratic","thumb376-431.webp"),
      recruit("ガイドラビット","1209-guide-rabbit","thumb376-778.webp"),
      recruit("チェーンビート","1209-chain-beat","thumb376-098.webp"),
      recruit("サンダー","1209-thunder","card-vjmp-jp070.jpeg"),
      recruit("炎王","1209-fire-king","thumb376-140.webp")
    ],
    "1402": [{
      deck: "マドルチェ", name: "ohkami", gallery: "1402-madolche", accent: "#ff9ec7",
      banners: ["ohkami-madolche-1", "ohkami-madolche-2", "ohkami-madolche-3", "ohkami-madolche-4", "ohkami-madolche-5", "ohkami-madolche-6", "ohkami-madolche-7", "ohkami-madolche-8", "ohkami-madolche-9"],
      links: {
        X: ["https://x.com/ohkami12?s=11", "https://x.com/sekki_0103?s=11"],
        note: "https://note.com/ohkami12", blog: "https://okami-no.hatenablog.com/",
        YouTube: "https://www.youtube.com/channel/UCgt3VFaI4kfhLKmt0NE4JYA"
      }
    }, {
      deck: "征竜", name: "よんふ", accent: "#ffb864",
      banners: ["yonfu-ruler-1","yonfu-ruler-2","yonfu-ruler-3","yonfu-ruler-4","yonfu-ruler-5"],
      links:yonfuLinks
    }, {
      deck: "ギアギア", name: "41", gallery: "1402-geargia",
      banners: ["41-geargia-1", "41-geargia-2", "41-geargia-3", "41-geargia-4", "41-geargia-5"],
      links: {
        X: ["https://x.com/sagif41?s=11", "https://x.com/mio_cs_osaka?s=11", "https://x.com/xcg2015?s=11"],
        note: "https://note.com/41y"
      }
    },
      // The directory can list these decks before a supervisor or ranking is assigned.
      { deck: "AFOP", anchor: "1402-af-op", name: "監修協力者募集中", recruiting: true, links: {},
        banners: ["af-op-1", "af-op-2", "af-op-3", "af-op-4", "af-op-5", "af-op-6"] },
      recruit("ラヴァル", "1402-laval", "thumb376-757.webp"),
      recruit("ライロ征竜", "1402-lightsworn-ruler", "thumb376-747.webp"),
      recruit("水精鱗", "1402-mermail", "thumb376-673.webp"),
      recruit("武神", "1402-bujin", "thumb376-620.webp"),
      recruit("森羅", "1402-sylvan", "thumb376-381.webp"),
      recruit("紋章獣", "1402-heraldic", "thumb376-737.webp"),
      recruit("BK", "1402-bk", "thumb376-561.webp"),
      recruit("ギャラクシー", "1402-galaxy", "preview-card-4ddf7e92a9.webp"),
      recruit("征竜ドラグニティ", "1402-dragunity-ruler", "preview-card-25f7428803.webp"),
      recruit("アーティファクト", "1402-artifact", "thumb376-001.webp"),
      recruit("サイバーOP", "1402-cyber-op", "thumb376-318.webp"),
      recruit("マドルチェOP", "1402-madolche-op", "preview-card-e1ea4dff31.webp"),
      recruit("炎王", "1402-fire-king", "thumb376-139.webp")
    ]
  };

  // Use the same responsive banner in the directory and the detail page.
  function pendingBanner(person) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
      <defs>
        <linearGradient id="ink" x2="1" y2="1">
          <stop stop-color="#273142"/><stop offset=".65" stop-color="#0c111d"/><stop offset="1" stop-color="#191e2f"/>
        </linearGradient>
        <pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="3" fill="${person.accent}" opacity=".23"/>
        </pattern>
      </defs>
      <rect width="960" height="540" fill="url(#ink)"/>
      <path d="M0 0H450L0 446ZM960 540H430L960 64Z" fill="url(#dots)"/>
      <g fill="${person.accent}">
        <path d="M0 0H740L175 52 259 30 0 87ZM960 540H210L796 490 693 515 960 453Z"/>
        <path d="M0 100 548 15 0 176ZM960 418 472 516 960 354Z" opacity=".32"/>
        <g transform="rotate(19 817 216)" stroke="${person.accent}" stroke-width="7" fill="#121925" opacity=".33">
          <rect x="689" y="74" width="202" height="294" rx="14" transform="rotate(-15 790 368)"/>
          <rect x="708" y="66" width="202" height="294" rx="14"/>
          <path d="M809 148 853 213 809 278 765 213Z"/>
        </g>
        <g text-anchor="middle" font-family="sans-serif" font-weight="900">
          <text x="480" y="274" font-size="128" fill="#fff" transform="translate(38) skewX(-8)">${escapeHtml(person.name)}</text>
          <text x="480" y="378" font-size="62" letter-spacing="4">画像準備中です</text>
        </g>
      </g>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const icons = {
    "lit.link": '<path d="M9 15l6-6m-4 9-1 1a4.95 4.95 0 0 1-7-7l3-3a5 5 0 0 1 7 0m0-3 1-1a4.95 4.95 0 0 1 7 7l-3 3a5 5 0 0 1-7 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    遊戯王歴史保管庫: '<path d="M3 4h18v4H3zM5 8v12h14V8M10 12h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
    Discord: '<path fill="currentColor" fill-rule="evenodd" d="M5 5a17 17 0 0 1 4.2-1.4l.7 1.5a16 16 0 0 1 4.2 0l.7-1.5A17 17 0 0 1 19 5c2.5 3.7 3.6 7.5 3.3 11.9a17 17 0 0 1-5.4 2.7l-1.2-1.9 2.2-1.2-.5-.4a13.7 13.7 0 0 1-10.8 0l-.5.4 2.2 1.2-1.2 1.9a17 17 0 0 1-5.4-2.7C1.4 12.5 2.5 8.7 5 5Zm3.5 5a1.9 2.2 0 1 0 0 4.4 1.9 2.2 0 1 0 0-4.4Zm7 0a1.9 2.2 0 1 0 0 4.4 1.9 2.2 0 1 0 0-4.4Z"/>',
    X: '<path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.5 5.4 22H2.2l8.3-9.5L1 2h6.5l5.8 8.7L18.9 2Zm-1 18h1.8L6.6 4H4.7L17.9 20Z"/>',
    note: '<path fill="currentColor" d="M4 4.3h4.4v1.3c1.3-1 2.8-1.6 4.5-1.6 4.9 0 7.1 2.8 7.1 7.4v8.3h-4.6v-7.8c0-2.8-.9-4-3.3-4-2.2 0-3.4 1.5-3.4 4v7.8H4Z"/>',
    blog: '<path d="M3 5c3.6-.9 6.2-.3 9 1.5 2.8-1.8 5.4-2.4 9-1.5v13c-3.6-.9-6.2-.3-9 1.5-2.8-1.8-5.4-2.4-9-1.5ZM12 7v12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    主催: '<path d="M7 4h10v4.5c0 3.7-2.3 6.1-5 6.1s-5-2.4-5-6.1ZM7 6H3v2c0 2.8 1.8 4.3 4.9 4.4M17 6h4v2c0 2.8-1.8 4.3-4.9 4.4M12 15v4M8.5 20h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    YouTube: '<path fill="currentColor" fill-rule="evenodd" d="M2.2 6.7c.3-1.5 1.3-2.1 2.8-2.3a56 56 0 0 1 14 0c1.5.2 2.5.8 2.8 2.3a27 27 0 0 1 0 10.6c-.3 1.5-1.3 2.1-2.8 2.3a56 56 0 0 1-14 0c-1.5-.2-2.5-.8-2.8-2.3a27 27 0 0 1 0-10.6ZM10 8.4v7.2l6-3.6Z"/>'
  };

  // Match the first (personal) X profile, never the organizer's secondary account.
  const portraits = new Map([
    ["momo_4u", "./images/portraits/momo_4u.webp"],
    ["fabled634", "./images/portraits/fabled634.webp"],
    ["4betkm", "./images/credit-icons/4betkm.jpg"],
    ["pzface", "./images/credit-icons/PZFace.jpg"],
    ["t_morikawa_f", "./images/credit-icons/T_Morikawa_F.jpg"],
    ["adsoji3", "./images/credit-icons/adsoji3.jpg"],
    ["andal_po", "./images/credit-icons/andal_po.jpg"],
    ["axl_yugioh", "./images/credit-icons/axl_yugioh.jpg"],
    ["ayumirrorforce", "./images/credit-icons/ayumirrorforce.jpg"],
    ["chiiyama111", "./images/credit-icons/chiiyama111.jpg"],
    ["doromoco", "./images/credit-icons/doromoco.jpg"],
    ["gemknight_poke", "./images/credit-icons/gemknight_poke.jpg"],
    ["hanauta4", "./images/credit-icons/hanauta4.jpg"],
    ["hebiichigossb", "./images/credit-icons/hebiichigossb.jpg"],
    ["hifumi_justine", "./images/credit-icons/hifumi_justine.jpg"],
    ["hiragi_dcg", "./images/credit-icons/hiragi_dcg.jpg"],
    ["igaiundine", "./images/credit-icons/igaiundine.jpg"],
    ["ikkinisemeotosu", "./images/credit-icons/ikkinisemeotosu.jpg"],
    ["jinnseiowatta2", "./images/credit-icons/jinnseiowatta2.jpg"],
    ["kanamenakana", "./images/credit-icons/kanamenakana.jpg"],
    ["leveleater_yp", "./images/credit-icons/leveleater_yp.jpg"],
    ["meihu_arrows_xx", "./images/credit-icons/meihu_arrows_xx.jpg"],
    ["mi_norden", "./images/credit-icons/mi_norden.jpg"],
    ["minmaya_", "./images/credit-icons/minmaya_.jpg"],
    ["mirror_lilith", "./images/credit-icons/mirror_lilith.jpg"],
    ["mobukyara2008", "./images/credit-icons/mobukyara2008.jpg"],
    ["nadekoperopero", "./images/credit-icons/nadekoperopero.jpg"],
    ["nanaki14", "./images/credit-icons/nanaki14.jpg"],
    ["ohkami12", "./images/credit-icons/ohkami12.jpg"],
    ["sabae5280", "./images/credit-icons/sabae5280.jpg"],
    ["sagif41", "./images/credit-icons/sagif41.jpg"],
    ["starlink5", "./images/credit-icons/starlink5.jpg"],
    ["sumiyaki_yugioh", "./images/credit-icons/sumiyaki_yugioh.jpg"],
    ["takayanagi_hame", "./images/credit-icons/takayanagi_hame.jpg"],
    ["tanbobobobo", "./images/credit-icons/tanbobobobo.jpg"],
    ["utopia0225_sin", "./images/credit-icons/utopia0225_sin.png"],
    ["wildman248", "./images/credit-icons/wildman248.jpg"],
    ["xmas8787", "./images/credit-icons/xmas8787.jpg"],
    ["yugiohkyomu", "./images/credit-icons/yugiohkyomu.jpg"],
    ["zigzag8225", "./images/credit-icons/zigzag8225.jpg"]
  ]);
  function showPortrait(container, person) {
    container.querySelector(".credit-avatar")?.remove();
    const account = person.links?.X;
    const url = Array.isArray(account) ? account[0] : account;
    const image = url && portraits.get(new URL(url).pathname.split("/")[1].toLowerCase());
    if (!image) return;
    const portrait = new Image(88, 88);
    portrait.className = "credit-avatar";
    portrait.alt = "";
    portrait.decoding = "async";
    portrait.onerror = () => portrait.remove();
    portrait.src = image;
    container.append(portrait);
  }

  function linkButtons(person) {
    const entries = Object.entries(person.links).flatMap(([service, value]) => {
      if (!Array.isArray(value)) return [[service, value, service]];
      return value.map(url => [service, url, "@" + new URL(url).pathname.slice(1)]);
    });
    return entries.map(([service, url, label]) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const title = label === service ? service : service + " " + label;
      link.setAttribute("aria-label", person.name + " 氏の" + title + "（新しいタブで開く）");
      link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[service] + '</svg>';
      const caption = document.createElement("span");
      caption.textContent = label;
      link.append(caption);
      return link;
    });
  }

  // Pick once per view. Opening a featured deck keeps the exact banner the visitor tapped.
  let featured;
  function entries(era) {
    return byEnvironment[era].map(person => {
      const info = window.archiveCreditInfo(era, person);
      if (featured && featured.key === info.key) return featured;
      const { banners } = person;
      const item = { ...person, ...info, speaker: person.name + (person.members || person.recruiting ? "" : " 氏") };
      if (banners) return Object.assign(item, bannerFiles(banners[Math.floor(Math.random() * banners.length)]));
      if (!item.preview) item.detail = item.preview = pendingBanner(person);
      return item;
    });
  }
  // Use the same label on the banner, in the caption, and for screen readers.
  function markRecruiting(art, person) {
    art.classList.toggle("credit-recruiting", Boolean(person.recruiting));
    if (person.recruiting) art.dataset.recruiting = person.name;
    else delete art.dataset.recruiting;
  }
  window.ArchiveContributors = {
    environments, entries, bannerFiles, markRecruiting,
    open(person) {
      featured = person;
      try { window.ArchivePages.credit(person.key); }
      finally { featured = null; }
    }
  };

  // Resolve the current directory on demand, so leaving the page releases its images.
  window.showArchiveCredit = key => document.getElementById("contributorDirectory")?.showProfile(key);
  window.hideArchiveCredit = () => document.getElementById("contributorDirectory")?.hideProfile();

  window.openContributorDirectory = function (root, initialEra) {
    root.innerHTML = `
      <div class="credit-view-switch">
        <div class="credit-tabs" role="tablist" aria-label="監修環境"></div>
        <div class="deck-mode" role="group" aria-label="表示方法">
          <button type="button" class="deck-list-toggle" aria-controls="creditGrid" aria-pressed="true">デッキ一覧</button>
          <button type="button" class="tier-toggle" aria-controls="creditTiers" aria-pressed="false">Tier表</button>
        </div>
      </div>
      <section id="creditPanel" role="tabpanel">
        <div id="creditTiers" class="showcase-tiers" hidden></div>
        <div id="creditGrid" class="credit-grid"></div>
        <p class="credit-empty" hidden>後日追加予定です。</p>
      </section>
      <dialog class="credit-dialog" aria-labelledby="creditSpeaker creditDeck">
        <div class="credit-dialog-head">
          <div class="credit-heading">
            <span class="credit-era" id="creditSpeaker"></span>
            <strong id="creditDeck" tabindex="-1"></strong>
          </div>
        </div>
        <div class="credit-gallery" hidden></div>
        <div class="credit-contact">
          <div class="credit-signature" aria-live="polite" aria-atomic="true">
            <strong id="creditName"></strong> <span id="creditHonorific">氏</span>
          </div>
          <div class="credit-links"></div>
        </div>
        <div class="credit-art"><img alt=""></div>
        <div class="credit-variants" role="group" aria-label="バナーの絵柄" hidden></div>
        <div class="credit-paging">
          <button type="button" class="credit-prev">前の方</button>
          <button type="button" class="credit-next">次の方</button>
        </div>
      </dialog>`;

    const tabs = root.querySelector(".credit-tabs");
    const toolbar = root.querySelector(".credit-view-switch");
    const tierButton = toolbar.querySelector(".tier-toggle");
    const tierPanel = root.querySelector("#creditTiers");
    const panel = root.querySelector("#creditPanel");
    const grid = root.querySelector(".credit-grid");
    const dialog = root.querySelector("dialog");
    let current = [];
    let environment = environments.includes(initialEra) ? initialEra : environments[0];
    let index = 0;
    const drawer = root.closest(".site-menu__drawer");
    const gallery = dialog.querySelector(".credit-gallery");
    const art = dialog.querySelector(".credit-art img");
    const variants = dialog.querySelector(".credit-variants");
    const contact = dialog.querySelector(".credit-contact");
    let unmount;
    let gridScroll = 0;

    function showPerson(position) {
      index = (position + current.length) % current.length;
      const person = current[index];
      const speaker = person.speaker;
      dialog.querySelector("#creditSpeaker").textContent = environment + "環境　" + speaker;
      dialog.querySelector("#creditDeck").textContent = "【" + person.title + "】";
      unmount?.();
      gallery.classList.toggle("pending", !person.gallery);
      unmount = window.mountCreditCards?.(gallery, person, (name, view) => {
        closeMenu();
        const linkedHash = location.hash;
        navigateToCard(name);
        Object.assign(cardNavigationStack.at(-1), { linkedHash, creditOrigin: { ...view, name, gallery: person.gallery } });
        const back = document.querySelector("[data-reference-back]");
        if (back) back.textContent = view.section ? "サンプルレシピに戻る" : "監修カードに戻る";
      });
      const banner = art;
      variants.replaceChildren();
      variants.hidden = !(person.banners?.length > 1);
      if (!variants.hidden) person.banners.forEach((name, k) => {
        const button = document.createElement("button");
        button.type = "button";
        const files = bannerFiles(name);
        button.setAttribute("aria-label","絵柄 "+(k+1)+" / "+person.banners.length);
        button.setAttribute("aria-pressed",String(files.detail === person.detail));
        button.onclick = () => {
          Object.assign(person,files);
          banner.style.backgroundImage = 'url("'+files.preview+'")';
          banner.onerror = () => { banner.onerror = null; banner.src = files.preview; };
          banner.src = files.detail;
          grid.children[index].querySelector("img").src = files.preview;
          for (const dot of variants.children) dot.setAttribute("aria-pressed",String(dot===button));
        };
        variants.append(button);
      });
      banner.style.backgroundImage = `url("${person.preview}")`;
      banner.onerror = () => { banner.onerror = null; banner.src = person.preview; };
      banner.src = person.detail;
      banner.alt = person.deck + "　" + speaker + (person.recruiting ? "" : "の監修バナー") + (person.detail.startsWith("data:") ? "（画像準備中です）" : "");
      markRecruiting(banner.parentElement, person);
      contact.hidden = Boolean(person.recruiting);
      showPortrait(contact, person);
      dialog.querySelector("#creditName").textContent = person.name;
      dialog.querySelector("#creditHonorific").hidden = Boolean(person.members);
      const links = dialog.querySelector(".credit-links");
      if (person.members) {
        links.replaceChildren(...person.members.map(member => {
          const group = document.createElement("section");
          group.className = "credit-member";
          const heading = document.createElement("h3");
          heading.textContent = member.name + " 氏";
          const buttons = document.createElement("div");
          buttons.append(...linkButtons(member));
          group.append(heading, buttons);
          showPortrait(group, member);
          return group;
        }));
      } else {
        links.replaceChildren(...linkButtons(person));
      }
      dialog.querySelector(".credit-paging").hidden = current.length < 2;
    }

    function showTiers(active) {
      toolbar.querySelector(".deck-list-toggle").setAttribute("aria-pressed",String(!active));
      tierButton.setAttribute("aria-pressed", String(active));
      tierPanel.hidden = !active;
      grid.hidden = active;
      panel.querySelector(".credit-empty").hidden = active || Boolean(current.length);
      tierPanel.replaceChildren();
      if (active) window.renderArchiveTiers(tierPanel, environment, current);
    }
    tierButton.addEventListener("click", () => { if (tierPanel.hidden) showTiers(true); });
    toolbar.querySelector(".deck-list-toggle").addEventListener("click", () => { if (!tierPanel.hidden) showTiers(false); });

    function selectEnvironment(era) {
      environment = era;
      current = entries(era);
      for (const tab of tabs.children) {
        const selected = tab.textContent === era;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (selected) panel.setAttribute("aria-labelledby", tab.id);
      }
      const tiles = current.map((person, position) => {
        const tile = document.createElement("button");
        tile.type = "button";
        if (person.galleryKey) tile.dataset.gallery = person.galleryKey;
        tile.dataset.credit = person.key;
        tile.className = "credit-tile";
        if (person.title.length >= 10) tile.classList.add("credit-long");
        if (person.newRow) tile.classList.add("credit-row-start");
        if (person.column) tile.style.gridColumnStart = person.column;
        tile.innerHTML = '<span class="credit-caption"><strong></strong></span><img alt="" loading="lazy" width="960" height="540">';
        tile.querySelector("strong").textContent = "【" + person.title + "】";
        tile.setAttribute("aria-label", "【" + person.title + "】" + person.speaker + "の詳細を開く");
        const image = tile.querySelector("img");
        if (person.recruiting) {
          const art = document.createElement("span");
          markRecruiting(art, person);
          image.replaceWith(art);
          art.append(image);
        }
        image.loading = position < 3 ? "eager" : "lazy";
        image.decoding = "async";
        image.onerror = () => { image.onerror = null; image.src = person.detail; };
        image.src = person.preview;
        tile.addEventListener("click", () => window.ArchivePages.credit(tile.dataset.credit));
        return tile;
      });
      grid.replaceChildren(...tiles);
      showTiers(!tierPanel.hidden);
    }

    for (const era of environments) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.id = "creditTab" + era;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.textContent = era;
      tab.addEventListener("click", () => selectEnvironment(era));
      tabs.append(tab);
    }
    tabs.addEventListener("keydown", event => {
      const active = environments.indexOf(environment);
      const positions = { ArrowLeft: active + 2, ArrowRight: active + 1, Home: 0, End: 2 };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = positions[event.key] % environments.length;
      selectEnvironment(environments[next]);
      tabs.children[next].focus();
    });

    // Keep the directory mounted so the same banners and era are restored on Back.
    root.showProfile = key => {
      const era = key.split("-")[0];
      if (!environments.includes(era)) return false;
      if (era !== environment) tabs.querySelector("#creditTab" + era).click();
      const position = [...grid.children].findIndex(tile => tile.dataset.credit === key);
      if (position < 0) return false;
      if (!dialog.open) gridScroll = drawer.scrollTop;
      toolbar.hidden = panel.hidden = true;
      showPerson(position);
      if (!dialog.open) dialog.show();
      drawer.scrollTop = 0;
      dialog.querySelector("#creditDeck").focus({preventScroll:true});
      return true;
    };
    root.hideProfile = () => {
      if (!dialog.open) return;
      unmount?.();
      unmount = null;
      dialog.close();
      toolbar.hidden = panel.hidden = false;
      drawer.scrollTop = gridScroll;
      const tile = tierPanel.hidden ? grid.children[index] :
        tierPanel.querySelector('[data-key="' + current[index]?.key + '"]');
      if (tile && location.hash === "#credits") {
        tile.focus({preventScroll:true});
        tile.scrollIntoView({block:"nearest", behavior:"instant"});
      }
    };
    function switchProfile(step) {
      const next = (index + step + current.length) % current.length;
      window.ArchivePages.credit(grid.children[next].dataset.credit, true);
    }
    const returnToGrid = () => window.ArchivePages.back("credits");
    dialog.querySelector(".credit-prev").onclick = () => switchProfile(-1);
    dialog.querySelector(".credit-next").onclick = () => switchProfile(1);
    root.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !dialog.open) return;
      event.stopPropagation();
      // Esc in the recipe first returns from a selected card or enlarged view.
      if (!event.defaultPrevented) returnToGrid();
    });
    selectEnvironment(environment);
  };
})();
