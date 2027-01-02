// The visible links are the catalogue. Hidden entries in menu-content.js stay hidden.
(() => {
  const shelf = document.getElementById('eventBookshelf');
  const source = window.SITE_MENU_PAGES?.links?.html;
  if (!shelf || !source) return;

  // Keyed by Tonamel organization ID, or the banner filename for reference sites.
  // Optional local image URLs: icon (event), portrait (organizer/author), banner.
  // Optional details: location, format, frequency, capacity, since, venue, rules,
  // variants, beginners, rental, features, intro, quote, bio, results, recipes,
  // reports, videos, related. The last five are URLs. Leave unknown values out.
  // Only add a quote once supplied by its author.
  const profiles = {
    'nnQ40': {"name":"おおぬき","role":"主催","x":"https://x.com/oonk_ch","social":"https://x.com/tokimacs","portrait":"./images/events/x-oonk_ch.webp","icon":"./images/events/tokima-icon.jpeg","color":"#572482","formats":"GOAT・0703・1103など","wide":true},
    'DoAx6': {"name":"ヒカリネット","role":"主催","portrait":"./images/events/yphikarinet.jpeg","x":"https://x.com/yphikarinet","color":"#a33125","social":"https://x.com/neppatei1209","icon":"./images/events/neppatei1209.jpeg","eventNote":"https://note.com/neppatei1209","videos":"https://www.youtube.com/@neppatei1209"},
    'gVnfo': {"name":"れあ","role":"主催","portrait":"./images/events/x-hanauta4.webp","x":"https://x.com/hanauta4","color":"#6d3966","social":"https://x.com/grimoire_cs","icon":"./images/events/x-grimoire_cs.webp","eventNote":"https://note.com/grimoire_cs","videos":"https://www.youtube.com/@GrimoCS","eventLinks":"https://lit.link/gurimocs"},
    'Q8VSz': {"name":"@16gateball","role":"主催","portrait":"./images/events/x-16gateball.webp","x":"https://x.com/16gateball","color":"#872e26","social":"https://x.com/CSygoheisei","icon":"./images/events/x-CSygoheisei.webp","noSuffix":true,"bio":"運営　ひょうはく氏"},
    '66Azh': {"name":"OVERSEAS","role":"主催店舗","portrait":"./images/events/x-overseas_ueno.webp","x":"https://x.com/overseas_ueno","color":"#31567d","social":"https://x.com/overseas_event","icon":"./images/events/x-overseas_event.webp","noSuffix":true},
    'BGWyj': {"name":"冥府","role":"主催","portrait":"./images/events/x-meihu_arrows_xx.webp","x":"https://x.com/meihu_arrows_xx","color":"#8d2b31","social":"https://x.com/nanbatei_1103"},
    '06TwD': {"name":"わに","role":"主催","portrait":"./images/events/x-ni_wa_yg.webp","x":"https://x.com/ni_wa_yg","color":"#236455","social":"https://x.com/FormulaCS","icon":"./images/events/x-FormulaCS.webp","bio":"運営補助　ゴッツ氏"},
    'dyetl': {"name":"딤프1","role":"主催","portrait":"./images/events/x-dimpgod1.webp","x":"https://x.com/dimpgod1","color":"#238999","social":"https://x.com/rescuecs_ny","icon":"./images/events/x-rescuecs_ny.webp","spine":"韓国レスキューCS"},
    'UfUxO': {"name":"オグ","role":"主催","portrait":"./images/events/x-renogu1.webp","x":"https://x.com/renogu1","color":"#b35321","social":"https://x.com/oguibento","icon":"./images/events/x-oguibento.webp","videos":"https://www.youtube.com/channel/UCxJZBGbqUPFuL281cp9WpHw"},
    'etHAj': {"name":"へろし","role":"窓口","portrait":"./images/events/x-1220178heroshi.webp","x":"https://x.com/1220178heroshi","color":"#65264c","social":"https://x.com/whitecat1220178","icon":"./images/events/x-whitecat1220178.jpeg"},
    'pZwvY': {"name":"どぐま","role":"主催","portrait":"./images/events/x-DogMq.webp","x":"https://x.com/DogMq","color":"#34557a","social":"https://x.com/Hamamatsu1103","icon":"./images/events/x-Hamamatsu1103.webp"},
    'l0oF7': {"name":"キイロ","role":"主催","portrait":"./images/events/x-kiiro_oka1103.webp","x":"https://x.com/kiiro_oka1103","color":"#987327","icon":"./images/events/x-kiiro_oka1103.webp"},
    '7Q0w1': {"name":"しーな","role":"運営","x":"https://x.com/class_b_1103","color":"#385790","icon":"./images/formats/b-class.webp","square":true},
    'k9QeA': {"name":"41","role":"主催","portrait":"./images/events/x-sagif41.webp","x":"https://x.com/sagif41","color":"#cd6421","social":"https://x.com/mio_CS_Osaka","icon":"./images/events/x-mio_CS_Osaka.webp"},
    'Wy098': {"name":"寒波","role":"代表","portrait":"./images/events/x-na_lark1103.webp","x":"https://x.com/na_lark1103","social":"https://x.com/kanpatei1103","icon":"./images/events/x-kanpatei1103.webp"},
    'MW8fT': {"name":"きょろろ","role":"主催","portrait":"./images/events/x-tanbobobobo.webp","x":"https://x.com/tanbobobobo","social":"https://x.com/tcglegacy","icon":"./images/events/x-tcglegacy.webp"},
    'wrXCz': {"name":"どん","role":"主催","portrait":"./images/events/x-donden00.webp","x":"https://x.com/donden00","social":"https://x.com/gunma201103","icon":"./images/events/x-gunma201103.webp","other":{"name":"高柳","role":"運営","portrait":"./images/events/x-takayanagi_hame.webp","x":"https://x.com/takayanagi_hame"}},
    'jw3Rz': {"name":"menaka","role":"主催","portrait":"./images/events/x-kanamenakana.webp","x":"https://x.com/kanamenakana","social":"https://x.com/menaka1103ygo","icon":"./images/events/x-menaka1103ygo.webp"},
    'PGKbY': {"name":"キャリア","role":"主催","portrait":"./images/events/x-PZFace.webp","x":"https://x.com/PZFace"},
    '0Q3Oo': {"name":"TakeChinpan","role":"運営","portrait":"./images/events/x-Tk_Pricone7.webp","x":"https://x.com/Tk_Pricone7","social":"https://x.com/AomoriGBCS","icon":"./images/events/x-AomoriGBCS.webp","square":true},
    '9W04L': {"name":"ふぉる","role":"運営","portrait":"./images/events/x-T_Morikawa_F.webp","x":"https://x.com/T_Morikawa_F","other":{"name":"大会告知の管理人","role":"運営","portrait":"./images/events/x-Yugioh_Gateball.webp","x":"https://x.com/Yugioh_Gateball","noSuffix":true}},
    'TGuqD': {"name":"みらーふぉーす","role":"窓口","portrait":"./images/events/x-ayumirrorforce.webp","x":"https://x.com/ayumirrorforce"},
    'MFVsa': {"name":"ハモン","role":"主催","portrait":"./images/events/x-hamon_1209.webp","x":"https://x.com/hamon_1209","icon":"./images/events/x-hamon_1209.webp"},
    'j8XR5': {"name":"わいるどまん","role":"運営","portrait":"./images/events/x-wildman248.webp","x":"https://x.com/wildman248","other":{"name":"おおぬき","role":"運営","portrait":"./images/events/x-oonk_ch.webp","x":"https://x.com/oonk_ch"},"mini":{"name":"さばえ","role":"ミニ大会 主催","portrait":"./images/events/x-sabae5280.webp","x":"https://x.com/sabae5280","note":"https://note.com/sabae5280"},"bio":""},
    'PqgkD': {"name":"41","role":"主催","portrait":"./images/events/x-sagif41.webp","x":"https://x.com/sagif41","social":"https://x.com/xcg2015","icon":"./images/events/x-xcg2015.webp"},
    'history': { spine:'遊戯王史', color:'#8d3425', kind:'歴史', emblem:'史', name:'遊史',
      intro:'第１期からの環境の移り変わりや、制限改訂とデッキの関係をたどれます。' },
    'vault': { spine:'遊戯王歴史保管庫', color:'#226666', kind:'記録', emblem:'庫',
      intro:'過去のデッキや収録パック、リアルアラサー杯の大会結果を調べられます。' },
    'ocg': { spine:'遊戯王ＯＣＧ公式', color:'#462969', kind:'公式', emblem:'遊',
      intro:'遊び方や商品情報、リミットレギュレーションを確認できます。' },
    'official': { spine:'遊戯王公式ＤＢ', color:'#123f64', kind:'公式', emblem:'遊',
      intro:'日本語のカードテキストや、カードごとの公式Q&Aを検索できます。' },
    'wiki': { spine:'遊戯王カードWiki', color:'#436794', kind:'Wiki', emblem:'W',
      intro:'カードの解説や過去の裁定記録を調べられます。' },
    'ocgcard': { spine:'ＯＣＧカードのページ', color:'#726031', kind:'収録', emblem:'収',
      intro:'カードリストや収録商品、禁止・制限を調べられます。' },
    'synchro': { spine:'シンクロ連合', color:'#186559', kind:'解説', emblem:'Ｓ',
      intro:'S環境のルールやデッキの組み方、対戦の考え方を紹介しています。' },
    'rrbell': { spine:'＠ルル', color:'#8d4b1f', kind:'note', emblem:'ル', name:'＠ルル',
      intro:'マスターデュエルで過去の環境を遊ぶためのデッキ例を掲載しています。' },
    'tanken': { spine:'たんけんのこころえ その１', color:'#27634b', kind:'ブログ', emblem:'た', name:'あんだるぽ', portrait:'./images/books/andal_po.jpg',
      intro:'カードの組み合わせや個別の処理を取り上げるブログです。' },
    'arashi': { spine:'oo-arashi’s blog', color:'#394476', kind:'ブログ', emblem:'嵐', name:'大嵐',
      intro:'1103のデッキ構築やプレイ、当時のルールに関する考察を読めます。' },
    'yonfu': { spine:'よんふ', color:'#83424b', kind:'note', emblem:'よ', name:'よんふ',
      intro:'過去の環境や個別のカードの処理についての記事を掲載しています。' },
    'foru-events': { spine:'ガチまとめ', color:'#155a8a', kind:'大会', emblem:'ガ', more:'https://gachi-matome.com/author/foru/',
      intro:'トレーディングカードの情報サイトです。ふぉる氏の著者ページから遊戯王ゲートボールの大会日程を探せます。' },
    'tonamel': { spine:'Tonamel', color:'#2f5075', kind:'大会', emblem:'Ｔ',
      intro:'大会の募集要項や対戦結果を確認できます。1209環境の熱波亭-Limited-、熱波亭、グリモCSのルールも各大会の概要に掲載されています。' },
    'us': { spine:'遊戯王ＴＣＧ公式', color:'#762c27', kind:'英語', emblem:'Ｔ',
      intro:'英語版のルールブック、商品情報、大会情報を確認できます。' },
    'fandom': { spine:'Yu-Gi-Oh! Wiki', color:'#664471', kind:'Wiki', emblem:'Ｗ',
      intro:'英語のカード解説、収録履歴や関連情報を調べられます。' }
  };
  // 掲載回固有の連絡先と開催実績は各団体にひも付ける。
  const detailsById = {
    Wy098:{note:'https://note.com/kanpatei1103',format:'個人戦・３人チーム戦'},
    MW8fT:{location:'大阪府大阪市浪速区ほか'},
    jw3Rz:{venue:'御影公会堂（開催実績）',format:'チーム戦（開催例）',reports:'https://note.com/menakanamenaka/n/n98c6189f5a61',results:'https://x.com/menaka1103ygo/status/2083378540595257551'},
    PGKbY:{results:'https://x.com/PZFace/status/2103820758862675970',rules:'2011年選考会形式（開催例）',related:'https://tonamel.com/competition/DAgsP'},

    TGuqD:{results:'https://x.com/ayumirrorforce/status/2109515924688846939'},
    DoAx6:{resultsLabel:'過去の大会結果（LIMITED）',results:'https://note.com/neppatei1209/n/n857873c27dd6'},

    j8XR5:{reports:'https://note.com/sabae5280/n/ne82d700ebea4',venue:'渋谷区本町コミュニティセンター（開催実績）',related:'https://tonamel.com/competition/CJgnT'},
    PqgkD:{env:'2015 XCG',group:'2015 XCG',intro:'OCG × TCG',related:'https://note.com/41y/n/n6245931c8a5c'}
  };
  // Place labels describe regular events. Off-site collaborations stay in the book.
  const places = {
    'Wy098': {"region":"関東","location":"神奈川県横浜市・川崎市","intro":"全国各地でコラボ大会やエリア予選も開催しています。"},
    'MW8fT': {"region":"関西","location":"大阪府大阪市・なんば／日本橋"},
    'Q8VSz': {"region":"関東","location":"埼玉県越谷市、東京都内など"},
    'wrXCz': {"region":"関東","location":"東京都新宿区・市ヶ谷など"},
    'jw3Rz': {"region":"関西","location":"兵庫県神戸市・御影"},
    'k9QeA': {"region":"関西","location":"大阪府大阪市浪速区・中央区"},
    'dyetl': {"region":"韓国","location":"ソウル特別市永登浦区・堂山"},
    'pZwvY': {"region":"東海","location":"静岡県浜松市中央区"},
    'TGuqD': {"region":"関東","location":"東京都渋谷区本町","crop":[55,67,210]},
    '9W04L': {"region":"関東","location":"東京都北区（滝野川会館）","crop":[78,41,209]},
    'BGWyj': {"region":"関西","location":"大阪府大阪市浪速区・日本橋"},
    'etHAj': {"region":"関西","location":"大阪府大阪市中央区・心斎橋"},
    'UfUxO': {"region":"東北","location":"青森県青森市浪岡"},
    'PGKbY': {"region":"関東","location":"東京都渋谷区本町","crop":[43,31,278]},
    '0Q3Oo': {"region":"東北","location":"青森県弘前市・五所川原市"},
    'l0oF7': {"region":"中国","location":"岡山県岡山市北区・岡山駅周辺","crop":[53,51,175]},
    '06TwD': {"region":"東海","location":"愛知県名古屋市中村区・名駅"},
    '66Azh': {"region":"関東","location":"東京都台東区上野","crop":[60,24,165]},
    '7Q0w1': {"region":"関東","location":"関東"},
    'DoAx6': {"region":"関東","location":"神奈川県横浜市など"},
    'gVnfo': {"region":"関西","location":"大阪府大阪市中央区・心斎橋"},
    'MFVsa': {"region":"関東","location":"東京都墨田区・押上","crop":[49,50,306]},
    'PqgkD': {"region":"関東・関西","location":"東京都内・大阪府大阪市"},
    'j8XR5': {"region":"関東","location":"東京都内・埼玉県越谷市など","crop":[20,25,270]},
    'nnQ40': {"region":"各地","location":"東京都中央区八丁堀、静岡県沼津市、大阪市心斎橋","crop":[53,35,175]}
  };
  const groups = ['1103環境', '1209・その他の環境', '大会の案内', '参考サイト・個人ブログ'];
  const tpl = document.createElement('template');
  tpl.innerHTML = source;
  const catalogue = [];
  tpl.content.querySelectorAll('.link-category').forEach(section => {
    const group = section.querySelector('summary').textContent.trim();
    const env = group.replace(/環境$/, '');
    const row = env === '1103' ? 0 : group.endsWith('環境') ? 1 : 2;
    section.querySelectorAll('a.link-tile').forEach(link => {
      const title = link.querySelector('span').textContent.trim().replace(/\s*様$/, '');
      const src = link.querySelector('img')?.getAttribute('src') || '';
      const id = row === 2 ? link.dataset.book : new URL(link.href).pathname.split('/').pop();
      catalogue.push({id, title, row, env, group, url:link.href, banner:src.includes('placeholder') ? '' : src,
        color:'#38515b', section:Number(link.dataset.section || 0), order:catalogue.length, ...profiles[id], ...detailsById[id], ...places[id]});
    });
  });
  if (!catalogue.length) return;
  // Resolve the names, social links and decks from the same directory used by the site.
  if (window.ArchiveContributors && window.archiveCreditInfo) {
    for (const deck of ['1103','1209','1402'].flatMap(era => window.ArchiveContributors.entries(era))) {
      for (const person of deck.members || [deck]) {
        const links = person.links || {};
        const account = link => /^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/([^/?]+)/i.exec(link)?.[1]?.toLowerCase();
        for (const book of catalogue) {
          const managed = [].concat(links.主催 || []).some(url=>url.includes('/organization/'+book.id+'?') || url.endsWith('/organization/'+book.id));
          const byPerson = [book,book.other,book.mini].filter(Boolean).find(p =>
            (p.x && [].concat(links.X||[]).some(x=>account(x)===account(p.x))) || (!p.x && p.name===person.name));
          if (!byPerson && !managed) continue;
          if (byPerson) {
            for (const k of ['note','blog','YouTube']) byPerson[k] ??= [].concat(links[k]||[])[0];
          }
          if (deck.key && !deck.anchor && !book.decks?.some(([,key])=>key===deck.key)) (book.decks ||= []).push([deck.title, deck.key]);
        }
      }
    }
  }
  const suffix = p => p.noSuffix ? '' : '氏';
  const escape = str => String(str).replace(/[&<>"']/g, ch =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[ch]);
  const serif = text => escape(text).replace(/CS|XCG|Wiki|[a-z]+/gi, s => '<span class="bs-latin">'+s+'</span>');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animate = (node, frames, ms, options={}) => {
    if (!node?.animate || reduced.matches) return Promise.resolve();
    return node.animate(frames, { duration:ms, easing:'cubic-bezier(.3,.02,.18,1)', ...options }).finished.catch(() => {});
  };
  const badge = (b, person=false) => {
    const crop = !person && b.crop;
    const src = person ? b.portrait : crop && !b.wide ? b.banner : b.icon || (b.kind && b.portrait);
    const focus = crop ? ' bs-crop" style="--cx:'+crop[0]+'%;--cy:'+crop[1]+'%;--zoom:'+crop[2]+'%' : '';
    const char = person ? b.name?.[0] : b.emblem || b.title[0];
    return '<span class="bs-seal'+focus+'" aria-hidden="true">'+escape(char || b.title[0])+
      (src ? '<img alt="" decoding="async" loading="lazy" src="'+escape(src)+'">' : '')+'</span>';
  };
  function spine(b) {
    const by = b.kind ? '著者' : b.role || '運営';
    return `<span class="bs-spine"><span class="bs-stamp">${escape(b.kind || b.env.slice(0,4))}</span>
      <span class="bs-inscription"><strong>${serif(b.spine || b.title)}</strong>${b.name ? '<span>'+by+'：'+serif(b.name)+suffix(b)+'</span>' : ''}</span>
      ${b.region ? '<span class="bs-region">'+escape(b.region).replace('・','<br>')+'</span>' : ''}${badge(b)}</span>`;
  }
  const linework = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true">
    <circle cx="50" cy="50" r="37"/><circle cx="50" cy="50" r="34"/>
    <path d="M50 1 99 50 50 99 1 50Z M17 17 83 17 83 83 17 83Z M50 1V99M1 50H99"/>
    <path d="M50 10 59 41 90 50 59 59 50 90 41 59 10 50 41 41Z" fill="currentColor"/>
  </svg>`;
  const jacket = b => b.spine ? escape(b.spine) : ({
    j8XR5:'リアル<br>アラサー杯', PqgkD:'XCG<br>（クロス）CS'
  })[b.id] || escape(b.title);
  const cover = b => `<span class="bs-cover"><span class="bs-corners"></span><small>${escape(b.kind || b.group)}</small>
    <span class="bs-ornament">${linework}${badge(b)}</span><strong>${jacket(b)}</strong>
    <small>${b.name ? (b.kind ? '著者' : b.role || '運営')+'<wbr> <span>'+escape(b.name)+suffix(b)+'</span>' : '◆'}</small></span>`;
  const stage = document.createElement('dialog');
  stage.className = 'bs-stage';
  stage.setAttribute('aria-labelledby','bs-title');
  shelf.setAttribute('aria-labelledby','bs-heading');
  const thirdRow = `<div class="bs-devices">
    <div class="bs-tablet">
      <div class="bs-stand"></div>
      <div class="bs-glass">
        <a class="bs-screen" draggable="false" target="_blank" rel="noopener noreferrer">
          <span class="bs-broadcast"></span>
          <svg class="bs-tap-hint" viewBox="0 0 34 37" aria-hidden="true"><g stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><circle cx="13" cy="9" r="7" stroke-dasharray="28 16" transform="rotate(126 13 9)" fill="none"/><path d="M11 19V9a2 2 0 0 1 4 0v8-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v1a2 2 0 0 1 4 1v5c0 4-3 6-3 8H13c-1-3-6-7-8-11a2.2 2.2 0 0 1 3-3l3 3z" fill="#14232aaa"/></g></svg>
        </a>
        <button class="bs-play" type="button"></button>
        <button class="bs-next" type="button" aria-label="次の大会に切り替える">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </div>
  </div>`;
  const topics = ['カード・環境史','ブログ・大会','海外・資料'];
  const tabs = '<div class="bs-topics" role="group" aria-label="参考サイトの分類">'+
    topics.map(title => '<button type="button">'+title+'</button>').join('')+'</div>';
  shelf.innerHTML = `<div class="bs-heading"><h2 id="bs-heading">協力・サポート関係にあるイベント<wbr>／各種リンク集</h2>
    <button class="bs-sort" type="button" aria-label="開催地域順に並べ替え" title="開催地域順に並べ替え">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h4v16H3zM10 4h3v16h-3zM15 6l3-1 4 14-3 1z"/></svg>
      <span>開催地域</span></button><span class="bs-sr" role="status" aria-live="polite"></span></div>
    <div class="bs-case">${groups.map((name, i) => `<div class="bs-bay" role="group" aria-label="${name}">
      <div class="bs-row">${i === 2 ? thirdRow : '<div class="bs-collection"></div>'}
      ${i === 1 ? '<button type="button" aria-label="本棚の照明" title="本棚の照明" aria-pressed="true" class="bs-lamp"><span></span></button>' : ''}
      ${i === 3 ? '<button type="button" class="bs-astrolabe" aria-label="魔法陣を広げる" title="魔法陣を広げる">'+linework+'</button>' : ''}</div>
      <div class="bs-plank">${i === 2 ? '' : i === 3 ? tabs : '<span>'+name+'</span>'}</div></div>`).join('')}</div>`;
  shelf.append(stage);
  const cabinet = shelf.querySelector('.bs-case');
  const lamp = shelf.querySelector('.bs-lamp');
  const sort = shelf.querySelector('.bs-sort');
  const shelves = Array.from(shelf.querySelectorAll('.bs-collection'));
  lamp.onclick = () => {
    const off = cabinet.classList.toggle('bs-unlit');
    lamp.setAttribute('aria-pressed', String(!off));
  };

  // The tablet uses each event's public organization page, even when no artwork is available.
  const tablet = cabinet.querySelector('.bs-tablet');
  const channels = catalogue.filter(b => b.row < 2 && new URL(b.url).hostname === 'tonamel.com');
  function installScreen() {
    const screen = tablet.querySelector('.bs-screen');
    const dial = tablet.querySelector('.bs-next');
    const broadcast = tablet.querySelector('.bs-broadcast');
    const play = tablet.querySelector('.bs-play');
    let changes = 0;
    let channel = Math.floor(Math.random() * channels.length);
    let paused = reduced.matches, onscreen = false, timer, drag, swiped = false;
    function schedule() {
      clearTimeout(timer);
      if (onscreen && !document.hidden && !stage.open && !paused && !drag && channels.length > 1 &&
          !screen.matches(':focus-visible')) timer = setTimeout(() => tune(1), 6200);
    }
    function tune(step) {
      channel = (channel + step + channels.length) % channels.length;
      const event = channels[channel];
      screen.href = event.url;
      screen.setAttribute('aria-label', event.title+'のTonamelを開く（新しいタブ）');
      broadcast.style.setProperty('--binding',event.color);
      broadcast.innerHTML = linework+'<strong>'+escape(event.title)+'</strong>';
      if (event.banner) {
        const image = new Image();
        image.loading = 'lazy';
        image.decoding = 'async';
        image.alt = '';
        image.draggable = false;
        image.classList.toggle('bs-square', !!event.square);
        image.classList.toggle('bs-wide-img', !!event.wide);
        image.src = event.banner;
        broadcast.append(image);
      }
      if (step && !paused && !reduced.matches && ++changes % 4 === 0) {
        const line = document.createElement('i');
        line.className = 'bs-interference';
        broadcast.append(line);
        line.addEventListener('animationend',()=>line.remove(),{once:true});
      }
      if (step) animate(broadcast,[{opacity:.36,transform:'translateX('+step*8+'%)'},{opacity:1,transform:'none'}],290);
      schedule();
    }
    function setPaused(value) {
      paused = value;
      play.setAttribute('aria-label', paused ? '大会バナーの自動再生' : '大会バナーを一時停止');
      play.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="'+
        (paused ? 'M6 3L21 12L6 21Z' : 'M5 4h5v16H5zM14 4h5v16h-5z')+'"/></svg>';
      schedule();
    }
    play.onclick = () => setPaused(!paused);
    dial.onclick = () => tune(1);
    tablet.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      tune(e.key === 'ArrowRight' ? 1 : -1);
    });
    screen.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = {x:e.clientX, y:e.clientY, id:e.pointerId};
      swiped = false;
      screen.setPointerCapture(e.pointerId);
      clearTimeout(timer);
    });
    screen.addEventListener('pointerup', e => {
      if (drag?.id !== e.pointerId) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag = null;
      swiped = Math.abs(dx) > 10 || Math.abs(dy) > 10;
      if (Math.abs(dx) > Math.max(31, Math.abs(dy) * 1.25)) tune(dx < 0 ? 1 : -1);
      else schedule();
    });
    screen.addEventListener('lostpointercapture', () => { drag = null; schedule(); });
    screen.addEventListener('click', e => {
      if (swiped && e.detail) e.preventDefault();
      swiped = false;
    });
    screen.addEventListener('focus', schedule);
    screen.addEventListener('blur', schedule);
    reduced.addEventListener('change', () => { if (reduced.matches) setPaused(true); });
    document.addEventListener('visibilitychange', schedule);
    stage.addEventListener('close', schedule);
    new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      schedule();
    }).observe(screen);
    setPaused(paused);
    tune(0);
  }
  if (channels.length) installScreen();
  else tablet.remove();

  // Generate only on demand. Each layer is one flat SVG animated with transform/opacity.
  const astrolabe = shelf.querySelector('.bs-astrolabe');
  const display = astrolabe.closest('.bs-row');
  let spell;
  function cast() {
    if (reduced.matches) {
      astrolabe.classList.add('bs-shine');
      setTimeout(() => astrolabe.classList.remove('bs-shine'), 850);
      return;
    }
    if (spell) return;
    spell = document.createElement('span');
    spell.className = 'bs-spell';
    spell.setAttribute('aria-hidden','true');
    const ring = (n, part) => Array.from({length:n},(_,i)=>
      '<g transform="rotate('+i*360/n+' 100 100)">'+part+'</g>').join('');
    const path = d => '<path d="'+d+'"/>';
    const circle = r => '<circle cx="100" cy="100" r="'+r+'"/>';
    const svg = content => '<svg viewBox="0 0 200 200" stroke="currentColor" stroke-width=".9" fill="none">'+content+'</svg>';
    spell.innerHTML =
      svg(circle(98)+circle(96)+circle(85)+circle(81)+
        ring(12, path('M100 5 104 10 100 14 96 10Z M106 11l7 1 M107 9l7 1 M116 6l2 2 -2 7 -2 -2Z M119 14l8 2 M120 12l8 2')+
          path('M100 18 102 23 100 28 98 23Z')))+
      svg(circle(71)+circle(69)+circle(42)+circle(37)+
        ring(3,path('M100 31 169 100 100 169 31 100Z'))+
        ring(6,path('M100 63l5 22 9 8 -14 -4 -14 4 9 -8Z'))+circle(14))+
      svg(ring(8,'<path d="M100 1l1.7 7 6 1 -6 1.5 -1.7 7 -1.7 -7 -6 -1.5 6 -1Z M74 34l2 2 -2 2 -2 -2Z" fill="currentColor"/>'));
    display.append(spell);
    const [outer,inner,stars]=spell.children;
    const play = (el,frames) => animate(el,frames,2450,{easing:'linear'});
    play(outer,[{transform:'scale(.45) rotate(-40deg)'},{transform:'scale(1) rotate(25deg)',offset:.38},{transform:'rotate(100deg)'}]);
    play(inner,[{transform:'rotate(0deg)'},{transform:'rotate(-180deg)'}]);
    play(stars,[{transform:'scale(.45)',opacity:0},{transform:'scale(1)',opacity:1,offset:.26},{transform:'scale(1.65) rotate(16deg)',opacity:0}]);
    play(spell,[{transform:'scale(.35)',opacity:0},{transform:'scale(.65)',opacity:1,offset:.15},
      {transform:'scale(.98)',opacity:1,offset:.42},{transform:'scale(1)',opacity:1,offset:.74},
      {transform:'scale(1.05)',opacity:0}]).then(() => { spell.remove(); spell=null; });
  }
  astrolabe.onclick = cast;
  // Leather colors above are individually matched to the banner artwork.
  for (const b of catalogue) {
    const button = document.createElement('button');
    b.button = button;
    button.type = 'button';
    button.className = 'bs-volume';
    button.style.setProperty('--binding',b.color);
    button.style.setProperty('--cut', [5,12,2,8,1,1,11,0,5,1,2,5,6,1,0][b.order%15]+'%');
    button.dataset.book = b.id;
    if (b.row < 2) button.dataset.bsEnv = b.env;
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label',b.title + (b.region?'　'+b.region:'') + (b.name ? '　'+(b.kind?'著者':b.role || '運営')+'：'+b.name+suffix(b) : '')+'を開く');
    // Only these volumes can display a front cover alongside the spine.
    if (b.spine?.length >= 12) button.classList.add('bs-long');
    button.innerHTML = '<i class="bs-pages" aria-hidden="true"></i>'+spine(b)+(b.row===1 || ['Wy098','wiki','official'].includes(b.id) ? cover(b) : '');
    button.onclick = () => take(b);
    shelves[b.row].append(button);
  }
  // Perspective varies by position; hidden sections do not affect the vanishing point.
  function alignBooks() {
    for (const row of shelves) {
      const visible = Array.from(row.children).filter(b => !b.hidden);
      visible.forEach((button,i) => button.style.setProperty('--axis',(i-(visible.length-1)/2)*.057+'rad'));
    }
  }
  // 分冊して、スマホでも背表紙の文字とタップ幅を維持する。
  const pager = shelf.querySelector('.bs-bay:first-child .bs-plank');
  pager.innerHTML = '<button type="button" aria-label="1103の前の棚">‹</button><span aria-live="polite"></span><button type="button" aria-label="1103の次の棚">›</button>';
  let shelfPage = 0;
  function showFirstShelf(page) {
    const volumes = [...shelves[0].children];
    const pages = Math.ceil(volumes.length / 7);
    const perPage = Math.ceil(volumes.length / pages);
    shelfPage = (page + pages) % pages;
    volumes.forEach((button,i)=>button.hidden = Math.floor(i/perPage)!==shelfPage);
    pager.querySelector('span').textContent = '1103環境　'+(shelfPage+1)+' / '+pages;
    alignBooks();
  }
  pager.firstElementChild.onclick = () => showFirstShelf(shelfPage-1);
  pager.lastElementChild.onclick = () => showFirstShelf(shelfPage+1);
  showFirstShelf(0);
  const options = Array.from(shelf.querySelectorAll('.bs-topics button'));
  function showTopic(i) {
    options.forEach((btn,j) => btn.setAttribute('aria-pressed',String(i===j)));
    for (const b of catalogue) if (b.row === 2) b.button.hidden = b.section !== i;
    alignBooks();
  }
  options.forEach((btn,i) => btn.onclick = () => showTopic(i));
  showTopic(0);
  const dye = b => {
    const [r,g,blue] = b.color.slice(1).match(/../g).map(v => parseInt(v,16));
    return (Math.atan2(Math.sqrt(3)*(g-blue),2*r-g-blue)*180/Math.PI+360)%360;
  };
  // The label is the next action. Ties always use the original shelf order.
  const regions = ['北海道','東北','関東','甲信越','北陸','東海','関西','中国','四国','九州','沖縄','韓国','各地'];
  function place(b) {
    const index = regions.indexOf(b.region?.split('・')[0]);
    return index < 0 ? regions.length : index;
  }
  const modes = [
    {key:'initial',title:'初期位置',action:'初期位置に戻す',rank:b=>b.order},
    {key:'region',title:'開催地域',action:'開催地域順に並べ替え',rank:place},
    {key:'color',title:'色',action:'色順に並べ替え',rank:dye}
  ];
  let mode = 0;
  sort.onclick = () => {
    mode = (mode+1) % modes.length;
    const current = modes[mode], next = modes[(mode+1)%modes.length];
    sort.dataset.order = current.key;
    sort.querySelector('span').textContent = next.title;
    sort.title = next.action;
    sort.setAttribute('aria-label', next.action);
    shelf.querySelector('.bs-sr').textContent = mode ? current.title+'順に並べ替えました' : '初期位置に戻しました';
    const before = catalogue.map(b => b.button.getBoundingClientRect());
    for (const b of catalogue) b.button.getAnimations?.().filter(a=>a.id==='bs-position').forEach(a=>a.cancel());
    [...catalogue].sort((a,b) => current.rank(a)-current.rank(b) || a.order-b.order).forEach(b => shelves[b.row].append(b.button));
    showFirstShelf(0);
    const after = catalogue.map(b => b.button.getBoundingClientRect());
    catalogue.forEach((b,i) => {
      if (b.button.hidden || !before[i].width || reduced.matches) return;
      const dx = before[i].left-after[i].left;
      const dy = before[i].bottom-after[i].bottom;
      const lift = 22+(i*17)%45;
      animate(b.button, [
        {transform:`translate(${dx}px,${dy}px)`},
        {transform:`perspective(600px) translate3d(${dx*.52}px,-${lift}px,48px) rotate(${i%2?6:-6}deg) rotateY(${i%2?-23:23}deg)`,offset:.46},
        {transform:'none'}
      ], 540, {id:'bs-position',delay:(i%5)*28,fill:'backwards',easing:'ease-in-out'});
    });
  };

  // Each pair is one paper spread. On narrow screens every occupied side gets its own view.
  function pages(b) {
    const link = (label,url,primary=false) => url ? `<a class="${primary?'bs-primary':''}" target="_blank" rel="noopener noreferrer" href="${escape(url)}">${escape(label)}<span aria-hidden="true">↗</span></a>` : '';
    const facts = rows => rows.filter(([,value]) => value).map(([k,value]) =>
      `<div class="bs-fact"><b>${k}</b><span>${escape(value)}</span></div>`).join('');
    const head = title => '<h3>'+escape(title)+'</h3>';
    const para = text => text ? '<p>'+escape(text)+'</p>' : '';
    const firstLink = link(b.kind ? 'サイトを開く' : 'Tonamelで大会を見る',b.url,true);
    const few = !b.venue && !b.frequency && !b.since && !b.capacity && !b.variants && !b.beginners && !b.rental && !b.features;
    const poster = b.banner ? '<img class="bs-banner'+(b.square ? ' bs-square' : '')+'" decoding="async" src="'+escape(b.banner)+'" alt="'+escape(b.title)+'">' : '<div class="bs-vignette">'+linework+'</div>';
    const first = `<span class="bs-chapter">${escape(b.kind || b.group)}</span>`+
      (b.wide ? '<span class="bs-wide">'+poster+'</span>' : poster)+
      head(b.title)+facts([['主な開催地',b.location],['対応環境',b.formats || (b.row < 2 && b.env!=='その他' ? b.env : '')],['開催形式',few && b.format],['採用ルール',few && b.rules]])+para(b.intro);
    const who = p => p.role || (p.kind ? '著者' : '主催');
    const identify = p => p.name ? `<div class="bs-author">${badge(p,true)}<span><small>${who(p)}</small><strong>${escape(p.name)}${suffix(p)}</strong></span></div>`
      : '<div class="bs-author">'+badge(p)+'<strong>'+escape(p.kind ? p.title : '大会情報')+'</strong></div>';
    const contact = p => link((p.role ? p.name+suffix(p) : p.kind ? '著者' : '主催者')+'のX',p.x)+link('イベント公式X',p.social)+
      link('ブログ',p.blog!==p.url && p.blog)+link('note',p.note!==p.url && p.note)+link('YouTube',p.YouTube);
    const links = contact(b)+link('大会のnote',b.eventNote)+link('大会のリンク集',b.eventLinks)+link('ふぉる氏の著者ページ',b.more);
    const mobileLink = firstLink.replace('bs-primary','bs-primary bs-direct');
    const spreads = [[first+mobileLink, identify(b)+links+firstLink]];
    const info = facts([['開催形式',!few && b.format],['開催頻度',b.frequency],['参加規模',b.capacity],['初開催',b.since],['主な会場',b.venue]]);
    const rules = facts([['採用ルール',!few && b.rules],['特殊規定',b.variants],['初参加・復帰',b.beginners],['貸出デッキ',b.rental],['特徴',b.features]]);
    if (info || rules) spreads.push([info && head('開催情報')+info, rules && head('大会の特徴')+rules].filter(Boolean));
    const profile = (b.quote ? head(b.kind ? '著者からのひとこと':'主催者からのひとこと')+para(b.quote):'')+para(b.bio);
    const history = link(b.resultsLabel || '過去の大会結果',b.results)+link('入賞デッキレシピ',b.recipes)+link('大会レポート',b.reports)+
      link('配信・対戦動画',b.videos)+link(b.kind || b.related?.startsWith('https://note.com/') ? '関連記事' : '開催例を見る',b.related);
    const decks = b.decks?.map(([title,key]) => `<a href="#credit=${escape(key)}" data-bs-deck="${escape(key)}">${escape(title)}<span aria-hidden="true">›</span></a>`).join('') || '';
    const background = [b.other,b.mini].filter(Boolean).map(p=>identify(p)+contact(p)).join('');
    const tail = [background,profile, history && head(b.kind?'関連記事':'活動記録')+history, decks && head('監修デッキ')+decks].filter(Boolean);
    if (spreads.length===2 && spreads[1].length===1 && tail.length) spreads[1].push(tail.shift());
    if (tail.length && !background && !profile && spreads.length===1 && (links.match(/<a /g)||[]).length+tail.length+(b.decks?.length||0)<=4) {
      spreads[0][1] += tail.join('');
    } else if (tail.length) {
      const cut = Math.ceil(tail.length/2);
      spreads.push([tail.slice(0,cut).join(''),tail.slice(cut).join('')].filter(Boolean));
    }
    return spreads;
  }

  const narrow = matchMedia('(max-width: 650px)');
  let current, preview, model, reading, paper, status, spreads, page, drag;
  let part = 'closed', angle = 22, limit = 0;
  function setAngle(value) {
    angle = value;
    model.style.transform = 'rotateX(-4deg) rotateY('+angle+'deg)';
  }
  function position() {
    const a = current.button.getBoundingClientRect();
    const z = preview.querySelector('.bs-pivot').getBoundingClientRect();
    const dx = a.left+a.width/2-z.left-z.width/2;
    const dy = a.top+a.height/2-z.top-z.height/2;
    return `translate(${dx}px,${dy}px) scale(${a.height/z.height})`;
  }
  function fly(back=false) {
    if (reduced.matches) return;
    const duration = back ? 225 : 365;
    const pivot = preview.querySelector('.bs-pivot');
    const dir = back ? 'reverse' : 'normal';
    const angleFrom = current.button.offsetWidth > current.button.offsetHeight*.5 ? 24 : 89;
    const path = [position(), 'translate(0,0) scale(1)'];
    animate(preview.querySelector('.bs-info'),[{ opacity:0 },{ opacity:0, offset:.44 },{opacity:1}],duration,{direction:dir});
    animate(model,[{transform:'rotateY('+angleFrom+'deg)'},{transform:'rotateX(-4deg) rotateY('+angle+'deg)'}],duration,{direction:dir});
    return animate(pivot,path.map(transform=>({transform})),duration,{direction:dir});
  }
  async function take(b) {
    if (stage.open) return;
    // Begin loading just this book's banner while the cover flies off the shelf.
    if (b.banner && !b.preload) {
      b.preload = new Image();
      b.preload.decoding='async';
      b.preload.src=b.banner;
      b.preload.onload = b.preload.onerror = () => { b.preload=null; };
    }
    current = b;
    part = 'entering';
    stage.style.setProperty('--binding',b.color);
    stage.innerHTML = `<button type="button" class="bs-return" autofocus>×　棚に戻す</button>
      <div class="bs-preview">
        <div class="bs-pivot"><button type="button" class="bs-model" aria-label="表紙を開く。左右にドラッグして本を回転">
          ${cover(b)}${spine(b)}<span class="bs-back">${linework}</span><span class="bs-edge"></span><span class="bs-edge bs-top"></span></button></div>
        <div class="bs-info"><small>${escape(b.kind || b.group)}</small><h2 id="bs-title">${escape(b.title)}</h2>
          ${b.name ? '<p>'+(b.kind?'著者':b.role || '運営')+'　'+escape(b.name)+suffix(b)+'</p>' : ''}
          <button type="button" class="bs-open">本を開く　›</button>
          <small class="bs-hint">左右にドラッグして回転</small></div>
      </div>
      <div class="bs-reading" hidden><div class="bs-paper"></div>
        <div class="bs-control"><button type="button" aria-label="前のページ">‹</button><span role="status"></span><button type="button" aria-label="次のページ">›</button></div>
      </div>`;
    preview = stage.querySelector('.bs-preview');
    model = stage.querySelector('.bs-model');
    reading = stage.querySelector('.bs-reading');
    paper = stage.querySelector('.bs-paper');
    status = stage.querySelector('[role=status]');
    stage.querySelector('.bs-return').onclick = () => close();
    stage.querySelector('.bs-open').onclick = open;
    const [prev,next] = reading.querySelectorAll('button');
    prev.onclick = () => turn(-1);
    next.onclick = () => turn(1);
    setAngle(22);
    stage.showModal();
    document.documentElement.classList.add('bs-reading-open');
    b.button.classList.add('bs-taken');
    await fly();
    if (part==='entering' && current === b) part = 'preview';
  }

  function draw() {
    const book = narrow.matches ? spreads.flat().map(x => [x]) : spreads;
    // A direct URL without a contact person needs just the page containing its link.
    if (narrow.matches && !current.name && !current.social && !current.note && !current.more && book.length===2) book.pop();
    limit = book.length;
    page = Math.max(0,Math.min(page,limit-1));
    const sides = book[page];
    paper.classList.toggle('bs-single',sides.length===1);
    const offset = book.slice(0,page).flat().length;
    paper.innerHTML = sides.map((html,i) => `<section class="bs-side" aria-label="${offset+i+1}ページ">
      <div class="bs-copy">${html}</div><span class="bs-folio">${offset+i+1}</span></section>`).join('')+'<span class="bs-ribbon"></span>';
    status.textContent = (page+1)+' / '+limit;
    status.previousElementSibling.disabled = page===0;
    status.nextElementSibling.disabled = page===limit-1;
    status.parentElement.style.visibility = limit > 1 ? '' : 'hidden';
    // A disabled paging button can send focus outside this dialog.
    if (stage.open && !stage.contains(document.activeElement)) stage.querySelector('.bs-return').focus({preventScroll:true});
  }
  async function turn(step) {
    if (part==='opening' && stage.querySelector('.bs-lid')) {
      paper.getAnimations({subtree:true}).forEach(a => a.finish());
      part='reading';
    }
    if (part !== 'reading' || page+step<0 || page+step>=limit) return;
    part = 'turning';
    if (reduced.matches) {
      page += step;
      draw();
      part='reading';
      return;
    }
    const leaf = paper.children[step>0 && !paper.classList.contains('bs-single') ? 1 : 0].cloneNode(true);
    const single = paper.classList.contains('bs-single');
    page += step;
    draw();
    leaf.classList.add('bs-turn');
    leaf.inert = true;
    leaf.setAttribute('aria-hidden','true');
    leaf.style.cssText = `width:${single?'100%':'50%'};${step>0?'right':'left'}:0;transform-origin:${step>0?'left':'right'} center`;
    paper.append(leaf);
    await animate(leaf, [{transform:'rotateY(0deg)'}, {transform:`rotateY(${-92*step}deg)`}, {transform:`rotateY(${-179*step}deg)`,opacity:0}], 310);
    leaf.remove();
    if (part==='turning') part = 'reading';
  }
  function openCover(shut=false) {
    if (reduced.matches) return;
    const duration = shut ? 225 : 350;
    const lid = document.createElement('div');
    lid.className = 'bs-lid';
    lid.innerHTML = cover(current);
    lid.setAttribute('aria-hidden','true');
    paper.append(lid);
    const direction = shut ? 'reverse' : 'normal';
    animate(paper,[{transform:narrow.matches?'scale(.84)':'translateX(-25%) scale(.85)'},{transform:'none'}],duration,{direction});
    animate(paper.children[0],[{opacity:0},{opacity:1}],duration*.8,{direction});
    return animate(lid,[{transform:'rotateY(0deg)'},{transform:'rotateY(-100deg)',offset:.62},{transform:'rotateY(-179deg)',opacity:0}],duration,{direction}).then(()=>lid.remove());
  }
  async function open() {
    if (part==='entering') {
      preview.getAnimations({subtree:true}).forEach(a => a.finish());
    } else if (part!=='preview') return;
    part='opening';
    const old = model.style.transform;
    setAngle(0);
    await animate(model,[{transform:old},{transform:'rotateY(0deg)'}],95);
    if (part!=='opening') return;
    page = 0;
    spreads = pages(current);
    preview.hidden = true;
    reading.hidden = false;
    draw();
    await openCover();
    if (part!=='opening') return;
    part='reading';
    stage.querySelector('.bs-return').focus({preventScroll:true});
  }
  async function close() {
    if (part==='closed' || part==='leaving') return;
    if (part==='entering') { finish(); return; }
    if (part==='opening') {
      if (!stage.querySelector('.bs-lid')) { finish(); return; }
      paper.getAnimations({subtree:true}).forEach(a => a.finish());
      part='reading';
    }
    if (!stage.open) return;
    drag = null;
    const closingBook = current;
    if (part==='reading' || part==='turning') {
      part = 'leaving';
      await openCover(true);
      if (current!==closingBook || part!=='leaving') return;
      reading.hidden = true;
      preview.hidden = false;
      setAngle(22);
    }
    part='leaving';
    await fly(true);
    if (current===closingBook && part==='leaving') finish();
  }
  function finish() {
    current?.button.classList.remove('bs-taken');
    current=null;
    drag=null;
    document.documentElement.classList.remove('bs-reading-open');
    stage.close();
    stage.replaceChildren();
    preview = model = reading = paper = status = spreads = null;
    part = 'closed';
  }
  stage.addEventListener('cancel', e => { e.preventDefault(); close(); });
  stage.addEventListener('keydown', e => {
    if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
      e.preventDefault();
      const step = e.key==='ArrowLeft' ? -1 : 1;
      if (part==='preview') setAngle(angle + step*24);
      else turn(step);
    }
  });
  shelf.addEventListener('error', e => {
    if (e.target.tagName==='IMG') e.target.remove();
  }, true);
  let suppress = false;
  stage.addEventListener('pointerdown', e => {
    suppress = false;
    if (!e.isPrimary || e.button!==0 || e.target.closest('button:not(.bs-model)')) return;
    const rotate = e.target.closest('.bs-model');
    if ((part==='preview' && rotate) || (part==='reading' && e.target.closest('.bs-paper'))) {
      drag = {x:e.clientX, y:e.clientY, angle, rotate, id:e.pointerId};
      e.target.setPointerCapture(e.pointerId);
    }
  });
  stage.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    const dx=e.clientX-drag.x;
    if (Math.abs(dx)>9) {
      suppress = true;
      if (drag.rotate) setAngle(drag.angle + dx*1.25);
    }
  });
  stage.addEventListener('pointerup',e => {
    if (drag?.id!==e.pointerId) return;
    const dx=e.clientX-drag.x;
    if (!drag.rotate && Math.abs(dx)>Math.max(34,Math.abs(e.clientY-drag.y))) {
      suppress=true;
      turn(dx<0?1:-1);
    }
    drag=null;
  });
  stage.addEventListener('pointercancel',() => { drag=null; });
  stage.addEventListener('click',e => {
    if (suppress && e.detail) { suppress=false; e.preventDefault(); return; }
    const link=e.target.closest('[data-bs-deck]');
    if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      finish();
      window.ArchivePages.credit(link.dataset.bsDeck);
      return;
    }
    if (e.target===stage) close();
    else if (e.target.closest('.bs-model')) open();
    else if (part==='reading' && e.target.closest('.bs-paper') && !e.target.closest('a,button')) {
      const r=paper.getBoundingClientRect(), x=(e.clientX-r.left)/r.width;
      if (x<.18 || x>.82) turn(x<.18 ? -1 : 1);
    }
  });
  narrow.addEventListener('change', () => {
    if (!stage.open || part!=='reading' && part!=='turning') return;
    page = narrow.matches ? spreads.slice(0,page).flat().length : spreads.findIndex((_,i) => spreads.slice(0,i+1).flat().length > page);
    draw();
  });
  window.addEventListener('hashchange', () => { if (stage.open) finish(); });
})();
