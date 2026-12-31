// The archive owns the images and rulings. This panel only reads them.
window.GBProfile = (() => {
  const envs = ['1103', '1209', '1402'];
  const labels = ['禁止', '制限', '準制限', '無制限', '未登場'];
  const colors = {風属性:'#6ce2c0', 炎属性:'#ff9f88', 水属性:'#8ecaff', 光属性:'#f7d77e', 闇属性:'#c5abff', 地属性:'#e8b994', 神属性:'#efcf89', spell:'#60e1c4', trap:'#f09fc7'};
  const gadgets = {6155:['レッド','#ff9489','イエロー'],6156:['イエロー','#f5d364','グリーン'],6151:['グリーン','#80dfa7','レッド']};
  const esc = value => escapeHtml(value ?? '');
  const date = d => `<time datetime="${d}">${d.replaceAll('-','.')}<\/time>`;
  const link = (url,text,attr='') => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" ${attr}>${text}</a>`;
  const db = id => 'https://www.db.yugioh-card.com/yugiohdb/card_search.action?cid='+id+'&ope=2&request_locale=ja';

  function stats(d) {
    const s=d.stats;
    const kind=[s.attribute, s.rank ? 'ランク '+s.rank : s.level ? 'レベル '+s.level : '',s.race,s.kind.replaceAll('／','・')].filter(Boolean);
    const values = s.atk == null ? '' : `<div class="gbp-stats"><span>ATK <strong>${esc(s.atk)}</strong></span><i></i><span>DEF <strong>${esc(s.defense)}</strong></span></div>`;
    const limits = !d.limits ? '' : `<div class="gbp-limits" aria-label="環境別の禁止・制限">${d.limits.map((status,i) =>
      link('https://www.yugioh-card.com/japan/event/limitregulation/index.php?list=20'+envs[i],
        `<b>${envs[i]}</b><span>${esc(status)}</span>`,`class="gbp-limit l${labels.indexOf(status)}" title="${envs[i]}の公式リストを開く"`)).join('')}</div>`;
    return `<div class="gbp-main"><div class="gbp-eyebrow">${esc(d.en || '冥府の使者ゴーズ')}</div>
      <div class="gbp-kind"><b>${esc(kind[0])}</b>${kind.slice(1).map(x=>`<span>${esc(x)}</span>`).join('')}</div>${values}${limits}</div>`;
  }

  // Bespoke notes, links and historical wording take precedence over the shared index.
  const effectTags = {
    9755: { // レスキュー・ラビット
      verified: {basic: 1020382963, text: {v1: 1237533129}},
      published: true, versions: ['v1'],
      breakBefore: 'この効果で特殊召喚したモンスターは',
      rows: [
        {type: '特殊召喚の制限', tone: 'rule', icon: 'summon', extraTags: ['効果外テキスト'],
          notes: [
            'この制限が及ぶのはデッキからの特殊召喚に限られる。手札や墓地から特殊召喚する場合には適用されない。'
          ]},
        {type: '起動効果', icon: 'bolt', location: 'フィールド', targets: false,
          cost: {kind: '自身を除外', text: '自分フィールド上に表側表示で存在するこのカードをゲームから除外'},
          notes: [
            '発動時に、特殊召喚できる同名の通常モンスターがデッキに２体必要。',
            '２体は同時に特殊召喚する。効果処理時に１体しか特殊召喚できない場合は、１体も特殊召喚しない。'
          ]},
        {type: '残存効果による処理', tone: 'residual', icon: 'layers', unofficial: true,
          notes: [
            'エンドフェイズの破壊処理にはチェーンできない。',
            '裏側表示になったモンスターには、以後この破壊処理を行わない。',
            '本サイトでは、破壊を免れて表側表示で残ったモンスターには、次のターン以降も自分・相手のエンドフェイズごとに破壊処理を行う。'
          ]},
        {type: '名称ターン1（使用）', tone: 'alert', icon: 'clock',
          notes: [
            '発動が無効になった場合も、効果が無効になった場合も、そのターンは別の《レスキュー・ラビット》の効果を使用できない。'
          ]}
      ]
    },
    8469: { // 鬼ガエル
      verified: {basic: 3029971185, text: {v1: 1518945780, v2: 1855668762}},
      published: true, versions: ['v1', 'v2'],
      rows: [
        {type: '分類されない効果：召喚ルール', tone: 'rule', icon: 'summon',
          notes: [
            '手札を捨てた後に特殊召喚する。２つの処理は同時に行わず、捨てたモンスターは効果で捨てられた扱いにならない。',
            '通常召喚や、他のカードの効果による特殊召喚もできる。'
          ]},
        {type: '誘発効果（任意）', icon: 'bell', location: 'フィールド', targets: false,
          timing: '時の任意', damageStep: true,
          notes: [
            '墓地へ送るモンスターは効果処理時に選ぶ。自分フィールドから選ぶ場合は、表側表示のモンスターに限られる。',
            '召喚・反転召喚・特殊召喚に成功した後に別の処理が続くと、この効果は発動できない。'
          ]},
        {type: '起動効果', icon: 'bolt', location: 'フィールド', targets: false,
          cost: {kind: '手札に戻す', text: {
            v1: '自分フィールド上に存在するモンスター１体を手札に戻す',
            v2: '自分フィールド上のモンスター１体を手札に戻す'
          }},
          lingering: true, environmentQa: 'R-LLDPSZ9B', extraTags: ['回数制限'],
          notes: [
            'このカード自身もコストで手札に戻せる。解決後、このカードが場を離れても、追加の召喚はそのターンの自分メインフェイズに行える。',
            '通常の召喚と追加の召喚は好きな順で行える。追加分を使うときは相手に伝える。',
            ['1103', '追加召喚を行う前なら、別の《鬼ガエル》でもこの効果を発動できる。自身を手札に戻して再び特殊召喚し、この効果を発動することも何度でも繰り返せる。追加召喚できるのは１度だけ。'],
            ['1209・1402', 'この効果が適用された後は、追加召喚を行っていなくても、そのターン中は再び発動できない。手札に戻した《鬼ガエル》を再び特殊召喚した場合も同様。'],
            'どの環境でも、追加召喚を行った後は、そのターン中はこの効果を発動できず、コストとしてモンスターを手札に戻すこともできない。'
          ]}
      ]
    },
    5399: { // 王宮の弾圧
      verified: {basic: 415031916, text: {v1: 2327906487, v2: 1924179418, v3: 3317614431}},
      published: true, versions: ['v1','v2','v3'],
      breakBefore: 'この効果は相手プレイヤーも使用する事ができる。',
      cardActivation: {
        text: 'カードの発動だけなら、ライフポイントを払う必要はない。',
        targets: false, damageStep: false, cardActivationQa: 'R-EMV9FYAB',
        warning: '特殊召喚そのものを無効にするタイミングで表にする場合は、カードの発動と同時に無効にする効果も発動する必要がある。',
        notes: [
          ['セットしたカードを表にする時', 'カードの発動と同時に効果を発動する場合は、同じチェーンブロックで処理する。ダメージステップにはカードの発動だけを行うこともできない。'],
          'このカードを表にしたチェーンでは、カードの発動だけを行った場合でも、お互いに後から別のチェーンリンクでこのカードの効果を発動できない。'
        ]
      },
      rows: [
        {type: '効果の発動（任意）', icon: 'bolt', location: '魔法＆罠ゾーン', targets: false, chain: true, damageStep: false,
          cost: {kind: 'ＬＰを払う', text: {v1: '８００ライフを払う', v2: '８００ライフポイントを払う', v3: '８００ライフポイントを払う'}},
          extraTags: ['同じチェーンブロックで発動可'],
          notes: [
            ['特殊召喚そのものを無効にする場合', 'シンクロ召喚・エクシーズ召喚や《サイバー・ドラゴン》の手順による特殊召喚が成功する前に発動する。'],
            '《フォーミュラ・シンクロン》の効果がチェーン１なら、チェーン処理直後のシンクロ召喚を無効にできる。チェーン２以降では、まだチェーン処理中のため発動できない。',
            ['特殊召喚を含む効果を無効にする場合', '特殊召喚する処理を含むカードや効果の発動に直接チェーンする。効果を無効にしても、その発動自体は成立した扱いになる。'],
            ['効果処理時', '《サイクロン》等でこのカードが魔法＆罠ゾーンに表側表示で存在しなくなった場合、無効にして破壊する処理は行わない。']
          ]},
        {type: '効果を使えるプレイヤー', tone: 'rule', icon: 'people',
          notes: [
            'この効果を使うたびに、使ったプレイヤーが８００ライフポイントを払う。',
            'そのチェーンの前から表側表示で存在していれば、同一チェーン上で複数回効果を発動できる。'
          ]}
      ],
      rowCounts: {v1: 1}
    }
  };
  const preferenceKey = 'gb.showEffectTags';
  let tagsOn = false;
  try { tagsOn = localStorage.getItem(preferenceKey) === '1'; } catch {}
  const printViews = new Map();

  // Decorative line icons use the text color. The words remain the accessible label.
  const glyphs = {
    bolt: 'M14 2 4 14h7l-1 8 10-12h-7z',
    bell: 'M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3z M10 21h4 M12 3V2',
    layers: 'm2 7 10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
    document: 'M5 2h10l4 4v16H5z M14 2v5h5 M9 11h6 M9 15h6',
    summon: 'M3 16h18v5H3z M12 13V3 M7 8l5-5 5 5',
    people: 'M2 20v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2 M5 7a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0 M16 4a3.5 3.5 0 0 1 0 7 M17 14q5 0 5 6',
    board: 'M3 5h18v14H3z M3 12h18 M9 5v14 M15 5v14',
    zone: 'M2 4h20v7H2z M2 15h5v5H2z M10 15h4v5h-4z M17 15h5v5h-5z',
    target: 'M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M12 1v6 M12 17v6 M1 12h6 M17 12h6',
    noTarget: 'M5 8a8 8 0 0 0 11 11 M8 5a8 8 0 0 1 11 11 M2 2l20 20 M12 1v5 M12 18v5 M1 12h5 M18 12h5',
    chain: 'm9 15 6-6 M10 7l3-3a5 5 0 0 1 7 7l-3 3 M7 10l-3 3a5 5 0 0 0 7 7l3-3',
    damage: 'M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6z M8 12l3 3 5-6',
    noDamage: 'M12 2 3 6v5c0 5 4 9 9 11 5-2 9-6 9-11V6z M9 9l6 6 M15 9l-6 6',
    clock: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M12 6v6l4 2',
    alert: 'M12 3 2 21h20z M12 9v5 M12 17v.2',
    cost: 'M2 9a7 3 0 1 0 14 0 7 3 0 1 0-14 0 M2 9v6c0 4 14 4 14 0V9 M16 12c4 0 6-1 6-3V6c0-3-9-4-13-1',
    book: 'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14'
  };
  function icon(key) {
    return `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" class="gbp-icon"><path d="${glyphs[key]}"/></svg>`;
  }
  // The archive's MR2 reference chart has six steps. A boolean true has
  // no fixed step. Only the matching printed effect receives a timing code.
  const damageSteps = {
    1: ['①開始時', 'ダメージステップに入った時です。裏側守備表示の攻撃対象はまだ裏側です。'],
    2: ['②計算前', 'ダメージ計算の前です。裏側守備表示の攻撃対象を表側にする段階です。'],
    3: ['③計算時', '攻撃力・守備力を比べ、戦闘ダメージや戦闘破壊を決める段階です。発動できる場面は効果ごとに異なります。'],
    4: ['④計算後', '戦闘ダメージや戦闘破壊が決まった直後です。戦闘ダメージを受けた時などの効果を処理します。'],
    5: ['⑤戦闘結果解決時', '戦闘でリバースした時などの効果を処理します。戦闘破壊が決まったモンスターはまだ墓地へ送られていません。'],
    6: ['⑥終了時', '戦闘で破壊されたモンスターを墓地へ送り、戦闘で破壊した時などの効果を処理します。'],
    12: ['①開始時～②計算前', '開始時からダメージ計算前まで発動できます。③計算時には発動できません。'],
    13: ['①開始時～③計算時', '開始時からダメージ計算時まで発動できます。③では攻撃力・守備力を確定する前に発動します。'],
    battle: ['戦闘は④計算後', '戦闘ダメージなら④計算後です。効果ダメージなら、そのダメージを受けたタイミングで発動できます。']
  };
  const unclassifiedPrefix = '分類されない効果：';
  const unclassifiedNotes = {
    '素材にする際のレベル変更': 'エクシーズ召喚の素材にする際に、指定されたレベルのモンスターとして扱うことができます。',
    '攻撃宣言の制限': 'ダメージ計算時に適用し、戦闘を行った相手モンスターの攻撃宣言を指定された期間封じます。',
    '儀式召喚のリリース': '指定された儀式モンスターを儀式召喚する際、このカード１枚を必要な分のリリースとして使用できます。',
    '表示形式による効果の獲得': '攻撃表示か守備表示かに応じて、記載された効果を得ます。「ディフォーマー」の分類は2014年1月10日付の共通裁定に基づきます。',
    'バトルフェイズのスキップ': '指定されたターンのバトルフェイズを飛ばします。この処理はチェーンを作りません。',
    '召喚ルール': '自身の効果により、決められた手順で通常召喚または特殊召喚できます。この手順はチェーンを作りません。',
    '召喚回数の追加': '条件を満たしたターン、通常召喚に加えて指定されたモンスターをもう１回召喚できます。',
    'リリースの軽減': '他のモンスターをアドバンス召喚する際、必要なリリースを減らすか、このカードを２体分に数えられます。',
    '召喚の無効化防止': 'このモンスター自身の、テキストで指定された召喚を無効にできません。',
    '攻守の変更': '指定の方法で召喚されたこのモンスターの、元々の攻撃力や守備力を変更します。',
    '通常モンスター扱い': 'デュアルモンスターが、フィールドに表側表示で存在する間や墓地で、通常モンスターとして扱われます。',
    'カード名の変更': 'テキストで指定された場所にいる間、そのカードを別のカード名として扱います。',
    '存在できる枚数': '指定されたカードがフィールドに表側表示で存在できる枚数を制限します。どちらのフィールドを数えるかはカードごとに異なります。',
    '移動先の変更': 'カードが移動する際に行き先を変えます。墓地へ送られる代わりに、魔法＆罠ゾーンに置く場合などがあります。',
    '融合素材の代用': 'カード名が指定された融合素材１体の代わりに使えます。他の素材には正規のものが必要です。',
    '素材による効果付与': 'このカードを素材にして召喚されたモンスターが、記載された効果を得ます。得た効果の種類は、その効果ごとに決まります。',
    '魔法カードとしてセット': '手札のこのモンスターを、魔法カード扱いで魔法＆罠ゾーンにセットできます。',
    '効果ダメージの防止': '指定された期間、自分が受ける効果ダメージを０にします。戦闘ダメージは通常通り計算します。',
    '特殊召喚の制限': '条件を満たした時点から、指定された期間・範囲の特殊召喚を制限します。',
  };
  // Short explanations of the badges, not extra rulings for an individual card.
  const termNotes = {
    '起動効果': '原則として自分のメインフェイズに、自分から発動を宣言して使うモンスター効果です。',
    'リバース効果': '旧テキストの「リバース：」で示される効果です。',
    'リバース効果（強制）': 'リバース効果モンスターのリバース効果です。マスタールール２で発動が強制となるリバース効果のうち、処理全体を任意に選ぶもの以外です。処理の一部を選ぶ効果や、発動時に処理を行わない効果もあります。',
    'リバース効果（任意）': 'リバース効果モンスターの、処理を行うかどうかを選べるリバース効果です。マスタールール２では処理しないことを選んでも効果自体は強制発動し、チェーンブロックを作ります。',
    'リバース時の誘発効果（強制）': 'リバース効果モンスターではないモンスターが、リバースした時などに必ず発動する誘発効果です。召喚時にも発動するものがあります。',
    'リバース時の誘発効果（任意）': 'リバース効果モンスターではないモンスターが、リバースした時などに発動するかどうかを選べる誘発効果です。召喚時にも発動するものがあります。',
    '誘発効果': '召喚に成功した時など、決められた条件を満たすと発動するモンスター効果です。',
    '誘発効果（強制）': '条件を満たし、発動できる状態なら必ず発動します。',
    '誘発効果（任意）': '条件を満たした時に、発動するかどうかを選べます。',
    '誘発即時効果（強制）': '他のカードや効果の発動などに対して、条件を満たし発動できる状態なら必ず発動するスペルスピード２のモンスター効果です。',
    '誘発即時効果（任意）': '相手ターンにも発動できるスペルスピード２のモンスター効果です。条件を満たした時に、発動するかどうかを選べます。',
    '誘発即時効果': '相手ターンにも発動できるスペルスピード２のモンスター効果です。他の効果にチェーンすることもできます。',
    '永続効果': 'モンスターが表側表示で存在し、条件を満たす間、発動せずに適用され続けます。',
    '分類されない効果': '起動・誘発・誘発即時・永続のどれにも当てはまらないモンスター効果です。',
    '効果外テキスト': 'カードの効果として扱わない記述です。カードの効果が無効になっても、この条件や制限は残ります。',
    '残存効果': '発動した効果の処理が終わった後も、その影響が残ることを指す通称です。',
    '残存効果による処理': '発動した効果が解決した後、エンドフェイズなど指定された時点に、改めて発動せずに行う処理です。元のカードがフィールドから離れても、適用済みの効果や処理の条件に従います。',
    'カードの発動': '魔法・罠カードを手札から表側で出すか、セットした状態から表側にして使うことです。',
    '同じチェーンブロックで発動可': '発動条件を満たしていれば、このカードを表にする時に、この効果も同時に発動できます。カードの発動と効果の発動を１つのチェーンブロックで行います。',
    'カードの発動のみなら対象を取らない': 'このカードを表にするだけなら対象を取りません。同時に効果も発動する場合は、その効果の対象を選びます。',
    '効果の発動': '効果を使うためにチェーンブロックを作ることです。既に表側の魔法・罠が効果だけを発動する場合もあります。',
    '効果の発動（強制）': '魔法・罠カードとして扱うカードの効果が、条件を満たし発動できる状態であれば必ず発動します。',
    '効果の発動（任意）': '魔法・罠カードとして扱うカードの効果を、条件を満たした時に発動するか選べます。',
    'カードの発動・効果の適用': '魔法・罠カードを発動し、処理後は条件を満たす間、その効果が適用されます。',
    '効果の適用': 'カードが表側表示で存在する間など、条件を満たす間に発動を伴わず適用される効果です。発動した効果の解決後も独立して残る効果は残存効果と区別します。',
    '効果処理': '発動した効果の内容を実際に行うことです。チェーンは最後に発動したものから順に処理します。効果処理時に選択する場合もあります。',
    'コストに応じた効果処理': '発動時に支払ったコストの種類・数に対応する効果を処理します。各選択肢が独立して発動するわけではありません。',
    '条件に応じた効果処理': '表示形式、ターン、結果などの条件によって実際に行う処理が決まります。発動時に任意の効果を選ぶ分類とは区別します。',
    '追加処理を行う場合のみ対象を取る': '相手の効果で捨てられ、追加処理を行う場合にだけ、発動時に対象を選びます。',
    '手札に戻す場合のみ対象を取る': 'リバースした場合は必ず発動します。手札に戻す場合は発動時に対象を選び、戻さない場合は対象を選びません。',
    '破壊する場合のみ対象を取る': 'リバースした場合は必ず発動し、破壊するかどうかをその時に決めます。破壊する場合は対象を１枚選びます。',
    'カードの発動時に対象を取る': '魔法・罠カードを発動する時に対象を選びます。',
    '対象に取り続ける': '発動時に対象を選び、効果処理が終わった後もそのカードを対象に取り続けます。対象関係がなくなる条件や、効果が無効になった場合の処理は、各カードの裁定を確認してください。',
    '処理によって対象の有無が異なる': '適用する効果によって、対象を取るかどうかが変わります。各項目のタグを確認してください。',
    '対象を取る': '発動する時に、効果を及ぼすカードなどを指定します。',
    '対象を取らない': '発動する時に対象を指定しません。効果の処理時にカードを選ぶ場合もあります。',
    'コスト': '発動する時に先に支払うものです。発動や効果を無効にされても戻りません。',
    '攻撃コスト': '攻撃対象を選ぶ前に支払います。チェーンブロックは作りません。戦闘の巻き戻しで攻撃対象を選び直す場合、もう一度支払う必要はありません。',
    '維持コスト': 'カードをフィールドに残すため、決められたタイミングで支払うものです。',
    'チェーンブロックを作る': '１回の発動としてチェーンに加わります。条件を満たすカードや効果を続けて発動できます。',
    'チェーンブロックを作らない': '発動を伴わない処理です。この処理そのものにチェーンすることはできません。',
    '時の任意（タイミングを逃す場合あり）': '「～した時」に発動を選べる効果です。直後に別の処理が続くと、発動する機会を逃します。',
    '名称ターン1（発動）': '同名カードを含めて１ターンに１度（カードの発動なら１枚）の発動制限です。発動そのものが無効になった場合は発動回数に数えず、効果のみの無効は数えます。複数の効果の共有・個別の制限は本文を確認してください。',
    '名称ターン1（使用）': '同名カードを含めて１ターンに１度の使用制限です。発動や効果を無効にされた場合も使用回数に数えます。',
    '名称ターン1（特殊召喚）': '同名カードを含めて１ターンに１度の特殊召喚制限です。制限される方法と召喚無効時の扱いは個別の補足を確認してください。',
    '名称ターン2（使用）': '同名カードを含めて１ターンに２度まで使用できます。発動や効果が無効になった場合も使用回数に数えます。',
    '名称ターン3（使用）': '同名カードを含めて１ターンに３度まで使用できます。発動や効果が無効になった場合も使用回数に数えます。',
    'デュエル中1度（発動）': '同じデュエル中に同名カードを１枚しか発動できません。発動が無効になった場合は再び発動できます。',
    'デュエル中1度（使用）': '同一デュエル中、同名カードの効果を１度しか使用できません。発動や効果が無効になった場合も使用回数に数えます。',
    'デュエル中1度（適用）': '同一デュエル中に１度だけ効果を適用できます。発動・効果が無効になった場合の取り扱いは個別の補足を確認してください。',
    'デュエル中1度（特殊召喚）': '同一デュエル中に１度だけ、指定の特殊召喚を行えます。召喚無効時の扱いは個別の補足を確認してください。',
    '自分エンドフェイズ': '自分のエンドフェイズに発動する効果です。',
    '相手エンドフェイズ': '相手のエンドフェイズに発動する効果です。',
    '同時処理': '複数の処理を同時に行ったものとして扱います。いずれの処理も、効果の発動タイミングを判断する際に最後に行われた処理となります。',
    'ダメステ適用可': '既に表側表示で存在するカードの効果がダメージステップ中にも適用されます。',
    '回数制限': 'このカード１枚ごとに、効果を発動・適用できる回数などが決まっています。何を１回と数えるか、いつまでの制限かは本文と補足を確認してください。同名カードで共有する制限は「名称ターン1」などのタグで示します。',
    '発動条件': '発動を宣言するために満たしておく必要がある条件です。',
    '発動ターンの制限': 'カードや効果の発動に伴う、そのターン全体の行動制限です。発動前に制限対象の行動を済ませている場合や、発動・効果が無効になった場合の扱いは個別の補足を確認してください。',
    '発動後の制限': 'カードや効果を発動した後の行動に課される制限です。効果処理の成否で適用が変わる制限とは区別します。',
    '処理後の制限': '発動した効果が処理され、効果が適用された後に生じる行動制限です。発動・効果を無効にされた際の扱いは個別の補足を確認してください。',
    '適用条件': '実際に効果を受けたり、処理を行ったりするために必要な条件です。',
    '発動の制限': '発動できるタイミングや、発動できるカード・効果の範囲を制限します。',
    '効果を使えるプレイヤー': 'どちらのプレイヤーが効果を発動できるかを示します。',
    '選択する効果': '複数の選択肢のうち、どの効果を使うかを決めて発動します。',
    '召喚条件': 'そのモンスターをどのような場合に召喚・特殊召喚できるかを定めています。',
    '召喚の手順': 'リリースの数など、そのモンスターを召喚するために行う手順です。',
    '特殊召喚の手順': 'そのモンスターを、カードや効果を発動せずに特殊召喚するための手順です。',
    '通常召喚の制限': '通常召喚を行えない条件を示します。通常召喚には、手札からモンスターを裏側守備表示でセットすることも含まれます。',
    '特殊召喚の制限': '特殊召喚できる方法や、特殊召喚できるモンスターを制限します。',
    '素材の指定': '融合・シンクロ・エクシーズ召喚などで、素材に必要な条件です。',
    '素材の制限': 'そのカードを素材にできる場合や、素材にして出せるモンスターを制限します。',
    '素材の代用': '指定された素材の代わりとして、このカードを使える場合があります。',
    '生成条件': 'どの効果でトークンが特殊召喚され、攻撃力などがどう決まるかを示します。',
    '効果なし': 'このモンスター自身はモンスター効果を持ちません。',
    '効果を得る条件': 'このカードに別の効果が加わるために必要な条件です。',
    '効果の付与': '指定されたカードに、書かれている効果を持たせます。',
    '破壊の身代わり': '破壊される代わりに、別のカードを破壊するなどの処理を行います。',
    '存在できる枚数': '指定された場所に同時に存在できる枚数の上限です。',
    '装備条件': 'どのモンスターに装備できるかを示します。',
    '装備・装備解除': 'モンスターを装備カードとして扱ったり、装備を解除して特殊召喚したりします。',
    '装備中の効果': '装備カードとして装備されている間に使える、または適用される効果です。',
    '装備時のルール': 'このカードを装備する際の条件や枚数などの決まりです。',
    'コントロールの変更': 'フィールドのカードを扱うプレイヤーが入れ替わります。元々の持ち主は変わりません。',
    'ステータスの変更': '攻撃力・守備力やレベルなど、モンスターの数値や性質を変えます。',
    'フィールドでの効果': 'そのカードがフィールドに存在する時に働く効果です。',
    '攻撃制限': '攻撃できる条件や回数、直接攻撃の可否などを定めます。',
    '攻撃対象の制限': '攻撃対象に選べるカードを制限します。',
    '勝利条件': '記載された条件を満たすと、相手のライフが残っていてもデュエルに勝利します。',
    'ダメステ発動可': 'ダメージステップ中も、発動条件を満たしたタイミングで発動できます。',
    'ダメステ発動不可': 'ダメージステップに入ってから終了するまで、このカードや効果を発動できません。'
  };
  function explanation(term, timing) {
    if (timing) return damageSteps[timing][1];
    if (term.startsWith(unclassifiedPrefix)) {
      const detail = unclassifiedNotes[term.slice(unclassifiedPrefix.length)];
      if (detail) return detail + '（本サイトの細分類）';
    }
    if (term.endsWith('で適用')) return term.slice(0, -3) + 'で継続して適用する効果です。チェーンブロックを作りません。';
    if (term === '手札または墓地で発動') return '発動する時に、このカードが手札か墓地にある必要があります。';
    if (term === '墓地または除外状態で発動') return '墓地へ送られた場合は墓地で、表側で除外された場合は除外状態で発動します。';
    if (term === '手札・墓地・除外状態で発動') return 'フィールドを離れたこのカードが手札に戻った場合は手札で、墓地へ送られた場合は墓地で、表側で除外された場合は除外状態で発動します。';
    if (term === '移動先で発動') return 'フィールドを離れた後、発動条件を満たした場所で発動します。移動先によっては発動できない場合もあります。';
    if (term === '戦闘結果に応じた場所で発動') return '戦闘後も残ればフィールドで、戦闘破壊されれば墓地や除外状態など移動先で発動します。';
    if (term === '除外状態で発動') return 'このカードが除外されている状態で発動する効果です。';
    if (term.endsWith('で発動')) return 'この効果の発動場所は' + term.slice(0, -3) + 'です。コストでカードが移動しても発動場所は変わりません。';
    return termNotes[term];
  }

  function termAttrs(term, step) {
    return `type="button" data-gbp-term="${esc(term)}" aria-expanded="false" aria-controls="gbp-term-tip"${step ? ' data-gbp-step="'+esc(step)+'"' : ''}`;
  }
  function badge(text, tone, symbol, step, note) {
    const detail = note ? ` data-gbp-condition-note="${esc(note)}"` : '';
    return `<button ${termAttrs(text,step)}${detail} class="gbp-tag gbp-tag-${tone}">${icon(symbol)}${esc(text)}</button>`;
  }
  function qaTag(name, id, label) {
    const hash = new URLSearchParams({card: name, qa: id, env: 'all'});
    return `<a class="gbp-tag gbp-tag-alert gbp-tag-link" href="#${esc(hash.toString())}" data-gbp-qa="${id}" aria-label="${esc(label.replace(/のＱ＆Ａ$/, ''))}のQ&Aを開く">${icon('alert')}${esc(label)}<span aria-hidden="true">↘</span></a>`;
  }
  function supplement(notes, qaLink = '') {
    if (!notes?.length && !qaLink) return '';
    const entries = (notes || []).map(note => {
      const [title, body] = Array.isArray(note) ? note : ['', note];
      return `<li>${title ? `<strong>${esc(title)}</strong>` : ''}${esc(body)}</li>`;
    });
    return `<details class="gbp-supplement">
      <summary>${icon('book')}<span class="gbp-read">補足を読む</span><span class="gbp-close">補足を閉じる</span></summary>
      <ul>${entries.join('')}${qaLink ? '<li class="gbp-more-qa">' + qaLink + '</li>' : ''}</ul>
    </details>`;
  }
  const targetLabels = {
    optional: '追加処理を行う場合のみ対象を取る',
    destroy: '破壊する場合のみ対象を取る',
    returnToHand: '手札に戻す場合のみ対象を取る',
    varies: '処理によって対象の有無が異なる'
  };
  const equipTargetNote = 'カードの発動時に対象を選びます。装備中は装備モンスターを対象に取り続けるため、装備中の効果を適用するたびに選び直す必要はありません。';
  // Common conventions cover historical batches and custom rows without
  // modifying printed text, fingerprints, note references or pending decisions.
  const conditionLabels = {
    '自身が場に表側表示': '自身が表側表示',
    'このカードが表側表示': '自身が表側表示',
    '自身が自分の場に表側': '自身が自分フィールドに表側表示',
    '対象が表側': '対象が表側表示',
    '対象が相手の場に表側': '対象が相手フィールドに表側表示',
    '対象が相手の場に攻撃表示': '対象が相手フィールドに攻撃表示',
    '対象が自分の場': '対象が自分フィールド',
    '対象が相手の場': '対象が相手フィールド',
    '自分の対象が場に表側': '自分の対象がフィールドに表側表示',
    '対象が表側・守備力０': '対象が表側表示・守備力０'
  };
  const activationType = /^(?:起動効果|誘発効果(?:（(?:強制|任意)）)?|誘発即時効果(?:（(?:強制|任意)）)?|リバース効果(?:（(?:強制|任意)）)?|リバース時の誘発効果（(?:強制|任意)）|カードの発動(?:・効果の適用)?|効果の発動(?:（(?:強制|任意)）)?)$/;
  const limitType = /^(?:名称ターン[123]（(?:発動|使用|特殊召喚)）|デュエル中1度（(?:発動|使用|適用|特殊召喚)）)$/;
  const simpleActivationKinds = new Set(['通常魔法','速攻魔法','儀式魔法','通常罠','カウンター罠']);
  const lastingKinds = new Set(['永続魔法','フィールド魔法','装備魔法','永続罠']);
  const singleActivationCompanions = new Set(['選択する効果','効果処理','コストに応じた効果処理','条件に応じた効果処理','発動条件','発動ターンの制限','発動後の制限','処理後の制限','発動の制限','攻撃制限','攻撃の制限','通常召喚の制限','特殊召喚の制限','回数制限','効果外テキスト']);
  function hideSimpleActivation(d, rows) {
    // A single one-shot card activation needs no type badge. Keep the underlying
    // classification and targeting/cost/timing/notes. Independent applications or
    // effect activations (including delayed separate passages) require the badge.
    return simpleActivationKinds.has(d?.stats?.kind)
      && rows.filter(r => r.type === 'カードの発動').length === 1
      && rows.every(r => r.type === 'カードの発動' || limitType.test(r.type) || singleActivationCompanions.has(r.type));
  }
  const monsterActivation = /^(?:起動効果|誘発効果|誘発即時効果|リバース効果|リバース時の誘発効果)/;
  const nonChainType = /^(?:永続効果|効果の適用)$/;
  const summoningLabels = new Set(['召喚条件', '発動条件', '効果外テキスト', '通常召喚の制限', '特殊召喚の制限']);
  const metadataLabels = new Set(['召喚条件', '召喚の手順', '通常召喚の制限', '特殊召喚の制限', '素材の指定', '素材の制限', '通常モンスター', '通常モンスター・チューナー', '効果なし']);
  function normalizeEffectRow(text, original, d) {
    const row = {...original};
    const kind = d?.stats?.kind || '';
    const cardType = d?.stats?.type;
    // Separate End Phase flip effects are not battle-flip timing. Only the
    // printed flip trigger itself receives default step 5.
    if (/^リバース効果/.test(row.type) && /^リバース[：:]/.test(text) && row.damageStep == null) row.damageStep = 5;
    if (summoningLabels.has(row.type)) {
      let type = row.type;
      if (/^このカードは(?:デッキ(?:または墓地)?|墓地)から(?:の|は)?特殊召喚(?:する事|すること|は)?(?:が|は)?できない。$/.test(text) ||
          /^このカードは特殊召喚(?:する事|すること)?(?:が|は)?できない。$/.test(text)) type = '特殊召喚の制限';
      else if (/^このカードは通常召喚(?:する事|すること)?(?:が|は)?できない。$/.test(text) ||
          /^このカードを特殊召喚する(?:ターン|場合)、?(?:自分は|このターン)通常召喚(?:する事|すること)?(?:が|は)?できない。$/.test(text) ||
          /^自分フィールド上に「ゴーストリック」と名のついたモンスターが存在する場合のみ、このカードは表側表示で召喚できる。$/.test(text)) type = '通常召喚の制限';
      if (type !== row.type) {
        row.type = type;
        Object.assign(row, appearance(type));
      }
    }
    if ((activationType.test(row.type) && row.chain === true) ||
        (nonChainType.test(row.type) && row.chain === false) ||
        ((metadataLabels.has(row.type) || limitType.test(row.type)) && row.chain === false)) delete row.chain;
    if ((row.type.startsWith(unclassifiedPrefix) || row.type === '特殊召喚の手順') && row.chain == null) row.chain = false;
    // Preserve multiple/variable locations and unrecognized card states.
    if (row.location === 'フィールド') {
      if (cardType === 'monster' && (monsterActivation.test(row.type) || row.type === '選択する効果')) row.location = 'モンスターゾーン';
      else if (cardType === 'spell' || cardType === 'trap') row.location = kind === 'フィールド魔法' ? 'フィールドゾーン' : '魔法＆罠ゾーン';
    }
    if (row.damageStep === false && (row.type === '起動効果' || nonChainType.test(row.type) ||
        (cardType === 'spell' && kind !== '速攻魔法' &&
        /^(?:カードの発動(?:・効果の適用)?|装備条件)$/.test(row.type)))) delete row.damageStep;
    if (row.conditions) row.conditions = row.conditions.map(([stage, condition, detail]) =>
      [stage, conditionLabels[condition] || condition, detail]);
    return row;
  }

  function effectPassage(text, row, version, name, d) {
    row = normalizeEffectRow(text, row, d);
    const tags = row.hideActivationLabel && row.type === 'カードの発動' ? [] : [badge(row.type, row.tone || 'active', row.icon)];
    if (row.lingering && row.type !== '残存効果') tags.push(badge('残存効果', 'residual', 'layers'));
    if (row.delayed && row.type !== '残存効果による処理') tags.push(badge('残存効果による処理', 'residual', 'layers'));
    if (row.location) tags.push(badge(row.location + (row.type === '永続効果' ? 'で適用' : 'で発動'), 'place', row.location === 'フィールド' ? 'board' : 'zone'));
    if (row.targets != null) {
      const equip = row.equips || (d.stats.kind === '装備魔法' && (row.type === 'カードの発動' || row.activation));
      let label = targetLabels[row.targets] || (row.targets ? '対象を取る' : '対象を取らない');
      if (row.targets === 'effectOnly') label = 'カードの発動のみなら対象を取らない';
      else if (row.keepsTarget) label = '対象に取り続ける';
      else if (row.targets === true && (equip || row.activation)) label = 'カードの発動時に対象を取る';
      const note = row.targetNote || (equip ? equipTargetNote : undefined);
      tags.push(badge(label, 'target', row.targets && row.targets !== 'effectOnly' ? 'target' : 'noTarget', undefined, note));
    }
    // The summoned monster can differ from the activation target, or be summoned by a later non-chain process.
    if (row.afterSummonTarget) tags.push(badge('特殊召喚後も対象に取り続ける', 'target', 'target', undefined, row.afterSummonTarget));
    if (row.chain != null) tags.push(badge(row.chain ? 'チェーンブロックを作る' : 'チェーンブロックを作らない', 'rule', 'chain'));
    if (row.applyFromStep) tags.push(badge('ダメステ適用開始：' + damageSteps[row.applyFromStep][0], 'ds', 'damage', row.applyFromStep));
    if (row.damageStep) {
      const step = damageSteps[row.damageStep] ? row.damageStep : '';
      const label = 'ダメステ発動可' + (step ? '：' + damageSteps[step][0] : '');
      tags.push(badge(label, 'ds', 'damage', step));
    } else if (row.damageStep === false) {
      tags.push(badge('ダメステ発動不可', 'rule', 'noDamage'));
    }
    if (row.timing === '時の任意') tags.push(badge('時の任意（タイミングを逃す場合あり）', 'alert', 'clock'));
    if (row.limit && row.limit !== row.type) tags.push(badge(row.limit, 'alert', 'clock'));
    for (const term of new Set(row.extraTags || [])) {
      if (term === row.type || term === row.limit) continue;
      const style = appearance(term);
      tags.push(badge(term, style.tone || 'active', style.icon));
    }
    for (const [stage, condition, detail] of row.conditions || []) {
      const label = stage + '：' + condition;
      tags.push(`<button ${termAttrs(label)} data-gbp-condition-note="${esc(detail)}" class="gbp-tag gbp-tag-rule">${icon('clock')}${esc(label)}</button>`);
    }
    if (row.environmentQa) tags.push(qaTag(name, row.environmentQa, '注意：環境による裁定差あり'));

    let body = esc(text);
    if (row.cost) {
      const cost = typeof row.cost === "string" ? row.cost : typeof row.cost.text === 'string' ? row.cost.text : row.cost.text[version];
      if (!cost || !text.includes(cost)) return '';
      const start = text.indexOf(cost);
      // Keep the last word and its marker together even across mobile line breaks.
      const tail = cost.slice(-2);
      const costLabel = row.attackCost ? '攻撃コスト' : row.type === '維持コスト' ? '維持コスト' : 'コスト';
      body = esc(text.slice(0, start)) + `<span class="gbp-cost">${esc(cost.slice(0, -tail.length))}<span class="gbp-cost-end">${esc(tail)}<button ${termAttrs(costLabel)} class="gbp-cost-label">${icon('cost')}${costLabel}</button></span></span>` + esc(text.slice(start + cost.length));
    }
    const caution = row.warning
      ? `<div class="gbp-activation-note"><small>${esc(row.warning)}</small></div>`
      : '';
    const details = supplement(row.notes, row.cardActivationQa ? qaTag(name, row.cardActivationQa, 'カードの発動のみの場合のＱ＆Ａ') : '');
    const band = row.type === 'カードの発動' && lastingKinds.has(d.stats.kind);
    const cls = row.header ? 'gbp-card-activation' : 'gbp-passage';
    return `<div class="${cls}${band ? ' gbp-activation' : ''}"><div class="gbp-tags">${tags.join('')}</div><div class="gbp-line"><p>${body}</p>${details}</div>${caution}</div>`;
  }

  // Keep the printed text authoritative. A changed overview must never silently
  // attach an old note to a different effect. Signatures are FNV-1a over code points.
  function fingerprint(text) {
    let hash = 2166136261;
    for (const c of text) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
    return hash >>> 0;
  }

  function basicLines(overview) {
    return overview.split(/^【(?!基本情報)/m, 1)[0]
      .replace(/\[\[(?:補足:.*?|表)\]\][\s\S]*?\[\[\/(?:補足|表)\]\]/g, '')
      .split(/\r?\n/).map(line => line.trim())
      .filter(line => line && line !== '▷攻撃力・守備力を一定の数値にする効果が重ねて適用された場合の処理については、【攻守を指定した数値に変える効果の重ね掛け】を参照。' && line !== '▷ステータスの変動と効果の無効化については、【自身の効果によるステータスの変動と効果の無効化】を参照。' && line !== '▷破壊耐性と身代わり効果の適用順については、【破壊耐性と身代わり効果】を参照。' && !/^(?:【|[─━—–－ｰー_=]{3}|－区切り線－)/.test(line))
      .map(line => line.replace(/^[■▶▷・\uFE0E\uFE0F\s]+/, '').trim());
  }

  function appearance(type) {
    if (type === '同じチェーンブロックで発動可') return {icon:'chain', tone:'rule'};
    if (type.startsWith('誘発') || type.startsWith('リバース')) return {icon:'bell'};
    if (/^(起動効果|カードの発動|効果の発動(?:（(?:強制|任意)）)?|選択する効果)$/.test(type)) return {icon:'bolt'};
    if (/^(永続効果|効果の適用|装備中の効果|効果の付与|破壊の身代わり|残存効果|残存効果による処理)$/.test(type)) return {icon:'layers',tone:'residual'};
    if (limitType.test(type) || type === '回数制限') return {icon:'clock',tone:'alert'};
    if (/^(発動ターンの制限|発動後の制限|処理後の制限)$/.test(type)) return {icon:'clock',tone:'rule'};
    if (type === '維持コスト') return {icon:'cost',tone:'rule'};
    return {icon:/召喚|素材|生成/.test(type) ? 'summon' : 'document',tone:'rule'};
  }

  function indexedPassages(d, item, key, text, version, lines, material) {
    const entry = window.GBEffectRows?.[key];
    const overview = item.memberOverviews?.[d.name] || item.overview || item.summary || '';
    if (!entry || fingerprint(text) !== entry[0]) return '';
    const notes = basicLines(overview);
    if (fingerprint(notes.join('\n')) !== entry[1]) return '';
    const html = [];
    const hideActivationLabel = hideSimpleActivation(d, entry[2].map(([type, , options]) => ({type, ...options})));
    let line = 0, offset = 0;
    if (material) {
      html.push(`<p class="gbp-material">${esc(lines[line++])}</p>`);
    }
    for (const [type, refs, options = {}] of entry[2]) {
      const source = lines[line];
      // Numeric references always point into this printing's verified overview.
      // Standalone notes cover rules explained only in a theme's shared entry.
      const details = refs.map(ref => {
        if (Array.isArray(ref)) return ref.map(part => typeof part === 'string' ? part : notes[part]);
        return typeof ref === 'string' ? ref : notes[ref];
      });
      if (!source || details.some(note => Array.isArray(note) ? !note[0] || !note[1] : !note)) return '';
      const part = source.slice(offset, options.length ? offset + options.length : undefined);
      if (!part || (options.length && part.length !== options.length)) return '';
      const row = {type, ...appearance(type), ...options, hideActivationLabel, notes:details};
      const passage = effectPassage(part, row, version, d.name, d);
      if (!passage) return '';
      html.push(passage);
      offset += part.length;
      if (offset === source.length) { line++; offset = 0; }
    }
    return line === lines.length && !offset ? html.join('') : '';
  }

  function printView(d, index, item, reviewing = false) {
    const version = d.parent ? 'token' : d.sets[index][4];
    const text = d.parent ? d.note : d.texts[version];
    const key = (d.cid ?? 'token-' + d.parent) + ':' + version;
    if (!reviewing && printViews.has(key)) return printViews.get(key);
    const lines = text.split('\n');
    const material = lines.length > 1 && /シンクロ|エクシーズ|融合/.test(d.stats.kind);
    const plain = lines.map((p,i)=>`<p${!i && material?' class="gbp-material"':''}>${esc(p)}</p>`).join('');
    const config = effectTags[d.cid];
    let tagged = '';
    if (config?.published && config.versions.includes(version) &&
        fingerprint(text) === config.verified.text[version] &&
        (!item || fingerprint(basicLines(item.overview || item.summary || '').join('\n')) === config.verified.basic)) {
      const parts = config.breakBefore ? text.replace(config.breakBefore, '\n' + config.breakBefore).split('\n') : lines;
      if (parts.length === (config.rowCounts?.[version] ?? config.rows.length) && parts.every(Boolean)) {
        const hideActivationLabel = hideSimpleActivation(d, config.rows.slice(0, parts.length));
        const rows = parts.map((part,i)=>effectPassage(part, {...config.rows[i], hideActivationLabel}, version, d.name, d));
        if (rows.every(Boolean)) tagged = rows.join('');
      }
    } else if (item && !config) {
      tagged = indexedPassages(d, item, key, text, version, lines, material);
    }
    if (!tagged) return {plain};
    // A supplemental activation line never consumes text or shifts printed row numbers.
    const activation = config?.cardActivation ?? window.GBEffectRows?.[key]?.[3];
    if (activation) {
      tagged = effectPassage(activation.text, {
        ...activation, type: 'カードの発動', icon: 'bolt', header: true,
        location: d.stats.kind === 'フィールド魔法' ? 'フィールドゾーン' : '魔法＆罠ゾーン'
      }, version, d.name, d) + tagged;
    }
    const view = {key, plain, tagged};
    if (!reviewing) printViews.set(key, view);
    return view;
  }

  // Validate the same editions and the same text that the public card panel renders.
  function auditEffectTags(items) {
    const issues = [];
    let cards = 0;
    let editions = 0;
    for (const item of items) {
      const records = window.GBCardRecords?.[item.name];
      if (item.type === 'category' && !records) continue;
      cards++;
      function report(status, reason, edition = '') {
        issues.push({name: item.name, status, reason, edition});
      }
      if (!records?.length) {
        report('未設定', 'カード情報と効果タグを登録してください。');
        continue;
      }
      for (const d of records) {
        const indexes = new Set([d.selected]);
        if (d.before != null) indexes.add(d.before);
        for (const index of indexes) {
          editions++;
          try {
            const version = d.parent ? 'token' : d.sets[index][4];
            const key = (d.cid ?? 'token-' + d.parent) + ':' + version;
            const custom = effectTags[d.cid];
            const entry = window.GBEffectRows?.[key];
            const label = [d.name !== item.name ? d.name : '', version].filter(Boolean).join(' ');
            const flag = (reason, status = '要再確認') => report(status, reason, label);
            if (custom ? !custom.published || !custom.versions.includes(version) : !entry) {
              flag('この版の効果タグが未登録です。', '未設定');
              continue;
            }
            const text = d.parent ? d.note : d.texts[version];
            const basic = basicLines(item.memberOverviews?.[d.name] || item.overview || item.summary || '');
            if (fingerprint(text) !== (custom ? custom.verified.text[version] : entry[0])) {
              flag('カードテキストが登録時から変わっています。');
              continue;
            }
            if (fingerprint(basic.join('\n')) !== (custom ? custom.verified.basic : entry[1])) {
              flag('基本情報が登録時から変わっています。補足との対応を確認してください。');
              continue;
            }
            const view = printView(d, index, item, true);
            if (!view.tagged) {
              flag('効果の分割、コストの下線、補足の参照先を確認してください。');
              continue;
            }
            const rows = custom ? custom.rows.slice(0, custom.rowCounts?.[version] ?? custom.rows.length)
              : entry[2].map(([type, , options]) => ({type, ...options}));
            const panel = document.createElement('template');
            panel.innerHTML = view.tagged;
            const passages = panel.content.querySelectorAll('.gbp-passage');
            if (lastingKinds.has(d.stats.kind)) {
              const bands = panel.content.querySelectorAll('.gbp-activation');
              const header = custom?.cardActivation ?? entry?.[3];
              if (bands.length !== 1 || bands[0] !== panel.content.firstElementChild)
                flag('カードの発動を先頭に１か所だけ表示してください。');
              if (header && (!header.text || ![true, false, 'effectOnly'].includes(header.targets)))
                flag('カードの発動時の説明と対象の有無を確認してください。');
            }
            rows.forEach((rawRow, i) => {
              const printed = passages[i].querySelector('.gbp-line p').textContent;
              const row = normalizeEffectRow(printed, rawRow, d);
              if ((row.keepsTarget || row.equips) && row.targets !== true)
                flag('第' + (i + 1) + '項の発動時に選ぶ対象を確認してください。');
              if (row.afterSummonTarget != null && (row.keepsTarget || row.equips || typeof row.afterSummonTarget !== 'string' || !row.afterSummonTarget.trim()))
                flag('第' + (i + 1) + '項の特殊召喚後の対象とその説明を確認してください。');
              if (['リバース効果','誘発即時効果','効果の発動','名称ターン1','効果の選択','攻撃の制限','効果の適用条件'].includes(rawRow.type) || row.namedLimit)
                flag('第' + (i + 1) + '項の効果タグを新しい分類に更新してください。');
              if (row.limit && !limitType.test(row.limit))
                flag('第' + (i + 1) + '項の回数制限タグを確認してください。');
              if (row.extraTags?.some(term => !Object.hasOwn(termNotes, term)))
                flag('第' + (i + 1) + '項の追加タグの用語解説を登録してください。');
              if (row.pendingClassification) flag('第' + (i + 1) + '項の効果分類：' + row.pendingClassification, '保留');
              if (row.type.startsWith('分類されない効果') &&
                  !(row.type.startsWith(unclassifiedPrefix) && Object.hasOwn(unclassifiedNotes, row.type.slice(unclassifiedPrefix.length)))) {
                flag('第' + (i + 1) + '項の「分類されない効果」に、用語解説のある細分類を指定してください。');
              }
              if (row.type === '永続効果' && !row.cost && /(?:払わ|戻さ|リリースし)なければ攻撃/.test(printed)) {
                flag('第' + (i + 1) + '項の攻撃コストを確認してください。');
              }
              if (!/^(起動効果|誘発効果|誘発即時効果|リバース効果|カードの発動|効果の発動|選択する効果)/.test(row.type)) return;
              const prefix = '第' + (i + 1) + '項（' + row.type + '）';
              const costWording = /エクシーズ素材を[１-９]つ取り除き、[^。]*選択して発動|(?:捨てる|リリースする|取り除く|墓地へ送る|払う|除外する|手札に戻す)(?:事|こと)で|(?:捨てて|墓地へ送って|をリリースして|を取り除いて|を払って|除外して|手札に戻して)発動/;
              // 《ジュラック・ガリム》で相手が手札を捨てるのは効果処理時。発動コストには含めない。
              const costText = printed.replace('相手は手札を１枚捨てる事でこのカードの効果を無効にする事ができる。', '');
              if (!row.cost && costWording.test(costText)) flag(prefix + 'のコストに当たる箇所を確認してください。');
              if (![true, false, 'optional', 'destroy', 'returnToHand', 'varies'].includes(row.targets)) flag(prefix + 'の対象の有無を確認してください。');
              if (!row.location && row.type !== '選択する効果') {
                if (row.pendingLocation) flag(prefix + 'の発動場所：' + row.pendingLocation, '保留');
                else flag(prefix + 'の発動場所を確認してください。');
              }
            });
          } catch {
            report('要再確認', '版・効果・補足のデータ形式を確認してください。', d.name);
          }
        }
      }
    }
    return {cards, editions, issues};
  }

  function bodyText(view) {
    if (!view.tagged) return view.plain;
    return `<div data-gbp-print="${esc(view.key)}">${tagsOn ? view.tagged : view.plain}</div>`;
  }
  function effectSwitch() {
    return `<button type="button" class="gbp-effect-switch" role="switch" aria-label="補足・効果タグ表示" aria-checked="${tagsOn}">
      <span>補足・効果タグ表示</span><span class="gbp-track" aria-hidden="true"><span>${tagsOn ? 'ON' : 'OFF'}</span></span>
    </button>`;
  }
  function setTags(on) {
    tagsOn = on;
    try { localStorage.setItem(preferenceKey, on ? '1' : '0'); } catch {}
    document.querySelectorAll('.gbp-effect-switch').forEach(btn => {
      btn.setAttribute('aria-checked', String(on));
      btn.querySelector('.gbp-track span').textContent = on ? 'ON' : 'OFF';
    });
    document.querySelectorAll('[data-gbp-print]').forEach(el => {
      const view = printViews.get(el.dataset.gbpPrint);
      if (view) el.innerHTML = on ? view.tagged : view.plain;
    });
  }

  // Keep the source records and comparison view available for future use.
  const showProfileExtras = false;
  function firstPrint(d) {
    return d.sets.filter(p=>p[0]===d.sets[0][0]).map(([day,code,title,,version,slug])=>{
      // A future pack image can be registered by product slug, shared by all cards.
      const cover=window.GBPackImages?.[slug];
      return `<details class="gbp-origin">
        <summary><b>初出</b>${date(day)}<strong>${esc(code || '型番なし')}</strong><span class="visually-hidden">収録商品名</span></summary>
        <p>${esc(title)}</p>
        ${cover?`<img loading="lazy" decoding="async" src="${esc(cover)}" alt="${esc(title)}のパッケージ">`:''}
      </details>`;
    }).join('');
  }
  function effects(item) {
    // Use existing site wording without inferring rulings from printed text.
    const lines=String(item.overview || '').split('\n').map(x=>x.trim().replace(/^[▷・]\s*/, ''));
    const hits=lines.filter(t=>t && !t.startsWith('■') && /誘発即時効果|誘発効果|起動効果|永続効果|リバース効果|効果外テキスト|コスト|対象に取|対象を取|強制効果|任意効果/.test(t));
    if(!hits.length) return '';
    return `<details><summary>効果の分類・発動条件</summary><div><p class="gbp-note">基本情報から抜粋</p>${[...new Set(hits)].map(t=>`<p>${esc(t)}</p>`).join('')}</div></details>`;
  }
  function historyList(d,index) {
    const rows=d.sets.map(([day,code,title,route,version,slug],i)=>{
      const other=version!==d.sets[index][4];
      const compare=other ? `<details class="gbp-original"><summary>この版のテキスト</summary><div>${bodyText(printView(d,i))}</div></details>` : '';
      return `<li><div>${date(day)}<strong>${esc(code || '型番なし')}</strong>${i===d.image?'<b>画像</b>':''}${i===index?'<b>本文</b>':''}</div>
        <p>${esc(title)}</p><small>${esc(route)}　${link('https://ocg-card.com/list/'+slug+'/','収録別資料 ↗')}</small>${compare}</li>`;
    }).join('');
    return `<details><summary>収録履歴・テキストの違い <small>${d.sets.length}件</small></summary><div>
      <p class="gbp-note">日本語版　2014年3月19日まで</p>${d.scanEdition ? `<p class="gbp-note">掲載画像　${esc(d.scanEdition)}</p>` : ''}<ol>${rows}</ol>
      <div class="gbp-links">${d.passcode?`<span>パスワード　${esc(d.passcode)}</span>`:''}${link(db(d.cid),'公式DBで現行版を見る ↗')}</div></div></details>`;
  }
  function localizedText(d, view) {
    const plain = bodyText(view);
    // A token has no separate effect text. Only show its summoning clause from Gorz.
    const cid = d.cid ?? d.parent;
    const type = d.parent ? 'monster' : d.stats.type;
    const edition = window.GBEnglishCards?.[cid];
    if (!cid || (d.parent && cid !== 6558)) return plain;
    if (edition) {
      if (!edition.text || !edition.literal || (d.parent && !gorzTokenText(edition))) return plain;
    } else if (!window.canLoadEnglishCards?.(type)) return plain;
    return `<div class="gbp-languages" role="group" aria-label="カードテキストの言語">
      <button type="button" data-gbp-lang="ja" aria-pressed="true">日本語</button>
      <button type="button" data-gbp-lang="en" aria-pressed="false" lang="en">English</button>
    </div>
    <div data-gbp-ja>${plain}</div>
    <div data-gbp-us="${esc(cid)}" data-gbp-type="${esc(type)}"${d.parent ? ' data-gbp-token' : ''} hidden></div>`;
  }

  function gorzTokenText(edition) {
    const text = edition.text.match(/^● *Battle Damage: .+$/m)?.[0];
    const literal = edition.literal.match(/^● *戦闘ダメージ.+$/m)?.[0];
    return text && literal ? {text, literal} : null;
  }

  function englishText(cid, edition, token) {
    const {name, code, pack, first, original, reprint, errata} = edition;
    const {text, literal} = token ? gorzTokenText(edition) : edition;
    const dbUrl = 'https://www.db.yugioh-card.com/yugiohdb/card_search.action?ope=2&cid='+encodeURIComponent(cid)+'&request_locale=en';
    const note = original ? '2010年以降に米国で初めて発売されたカードのため、米国初版を掲載しています。'
                       : first ? '2014年3月20日時点で米国未発売のため、米国初版を掲載しています。'
                       : '2014年3月20日までに米国で発売された中で、最も新しい版を掲載しています。';
    return `<div class="gbp-us-heading">
        <strong lang="en-US">${token ? 'Emissary of Darkness Token' : esc(name)}</strong>
        <span>${first || original ? '米国初版' : reprint || edition.reissue ? '米国再販版' : '米国版'}　${date(edition.date)}　${esc(code)}</span>
      </div>
      ${token ? '<p>《冥府の使者ゴーズ》の英文から、トークンを特殊召喚する部分を抜粋。</p>' : ''}
      <p class="gbp-us-text" lang="en-US">${esc(text)}</p>
      <div class="gbp-literal">英文の直訳<span>非公式</span></div>
      <p>${esc(literal)}</p>
      <details class="gbp-edition">
        <summary>収録情報・出典</summary>
        ${token ? `<div lang="en-US">${esc(name)}</div>` : ''}
        <div lang="en-US">${esc(pack)}</div>
        ${edition.printNote ? `<div>${esc(edition.printNote)}</div>` : ''}
        <div>${note} 公式DBの本文は現行版です。日本語版の裁定は基本情報・Q&amp;Aをご確認ください。</div>
        ${link(dbUrl,'米国の収録履歴（公式DB） ↗')}
        ${reprint || edition.reissue ? link(edition.reissue || 'https://yugipedia.com/wiki/Machine_Madness_Value_Box','同一型番での再販記録 ↗') : ''}
        ${edition.promo ? link(edition.promo,'米国での配布月（定期購読特典） ↗') : ''}
        ${edition.scan ? link(edition.scan,'収録版の画像（海外の遊戯王カードWiki） ↗') : ''}
        ${errata ? link(errata,'改訂履歴（海外の遊戯王カードWiki） ↗')
                 : link(edition.reference,'英文・収録情報（海外の遊戯王カードWiki） ↗') + (edition.scan ? '' : '<div>公式DBの英文を海外の遊戯王カードWiki、YGOPRODeckの掲載文と照合しています。</div>')}
      </details>`;
  }

  async function fillEnglish(panel) {
    if (panel.hasAttribute('aria-busy') || panel.querySelector('.gbp-us-text')) return;
    const cid = panel.dataset.gbpUs;
    const token = panel.hasAttribute('data-gbp-token');
    if (!window.GBEnglishCards[cid]) {
      panel.setAttribute('aria-busy', 'true');
      panel.innerHTML = '<p role="status">英語版を読み込んでいます…</p>';
      try {
        await window.loadEnglishCards(panel.dataset.gbpType);
      } catch {
        panel.innerHTML = '<p role="alert">英語版を読み込めませんでした。通信状況を確認して、もう一度「English」を押してください。</p>';
        return;
      } finally {
        panel.removeAttribute('aria-busy');
      }
    }
    // Loading may finish after switching back to Japanese. Only update this panel's content.
    const edition = window.GBEnglishCards[cid];
    if (!edition?.text || !edition.literal || (token && !gorzTokenText(edition))) {
      panel.textContent = 'このカードの英語版は未掲載です。';
      return;
    }
    panel.innerHTML = englishText(cid, edition, token);
  }

  function changeLanguage(button) {
    const copy = button.closest('.gbp-copy');
    const panel = copy.querySelector('[data-gbp-us]');
    const en = button.dataset.gbpLang === 'en';
    if (en) fillEnglish(panel);
    copy.classList.toggle('gbp-show-us', en);
    copy.querySelector('[data-gbp-ja]').hidden = en;
    panel.hidden = !en;
    copy.closest('.gbp-sheet').querySelectorAll('.gbp-origin > summary b').forEach(label => {
      label.textContent = en ? '日本語版の初出' : '初出';
    });
    copy.querySelectorAll('[data-gbp-lang]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  }

  function sheet(d,item,art,i,index,hidden) {
    const token=!!d.parent;
    const view = printView(d, index, item);
    const tone=gadgets[d.cid]?.[1] || colors[d.stats.attribute || d.stats.type] || '#86dce0';
    const name=(gadgets[d.cid] || item.memberProfiles) ? `<div class="gbp-identity"><h4>${esc(d.name)}</h4></div>` : '';
    return `<div class="gbp-sheet" data-gbp-sheet="${i}"${hidden?" hidden":""} style="--tone:${tone}">
      ${art?`<div class="gbp-art">${art}</div>`:''}${name}${stats(d)}
      <div class="gbp-copy"><div class="gbp-caption"><span>${token?'生成条件・ステータス':'カードテキスト'}</span>${view.tagged ? effectSwitch() : ''}</div>
      ${localizedText(d,view)}</div>
      ${token?'':firstPrint(d)}
      ${token || showProfileExtras ? `<div class="gbp-folds">${showProfileExtras ? effects(item) : ''}${token?`<p class="gbp-links">${link(db(d.parent),'生成元の公式DBを見る ↗')}</p>`:historyList(d,index)}</div>` : ''}</div>`;
  }
  function render(item,art,mode) {
    const records=window.GBCardRecords?.[item.name];
    if(!Array.isArray(records))return '';
    const many=records.length>1, variants=records[0].before != null;
    const multi=many||variants;
    const entries=variants?[records[0],records[0]]:records;
    const active=variants && (mode==='all'||mode==='1402-only') ? 1 : 0;
    const controls=item.memberProfiles ? `<div class="gbp-images gbp-members">${art}</div>
      <div class="gbp-switch-title">カードを選択<span>画像はタップで拡大</span></div>
      <div class="gbp-tabs gbp-members" role="group" aria-label="カード情報の切り替え">${entries.map((d,i)=>
        `<button type="button" data-gbp-tab="${i}" data-profile-name="${esc(d.name)}" aria-pressed="${i===active}" style="--tone:${colors[d.stats.attribute]}"><strong>${esc(d.name)}</strong><span>${esc(d.stats.attribute)}・${esc(d.stats.race)}</span></button>`
      ).join('')}</div>` : multi ? `<div class="gbp-images">${art}</div><div class="gbp-switch-title">${variants?'環境別テキスト':'カードを選択<span>矢印は手札に加えるカード</span>'}</div>
      <div class="gbp-tabs${variants?' gbp-pair':''}" role="group" aria-label="カード情報の切り替え">${entries.map((d,i)=>{
        const [name,tone,to]=gadgets[d.cid]||[i?'1402':'1103・1209','#90d9ff'];
        return `<button type="button" data-gbp-tab="${i}"${variants ? '' : ` data-profile-name="${esc(d.name)}"`} aria-pressed="${i===active}" style="--tone:${tone}"><strong>${name}</strong>${variants?`<small>${i?'エラッタ後':'エラッタ前'}</small>`:`<span>攻 ${d.stats.atk} <i>／</i> 守 ${d.stats.defense}</span><small>→ ${to}</small>`}</button>`;
      }).join('')}</div>` : '';
    const sheets=entries.map((d,i)=>{
      return sheet(d,item,multi?'':art,i,variants && !i ? d.before : d.selected, i!==active);
    }).join('');
    return `<section class="gbp${multi?' gbp-multi':''}" aria-label="カード情報">${controls}${sheets}</section>`;
  }
  const tip = document.createElement('div');
  tip.className = 'term-tooltip gbp-tip';
  tip.id = 'gbp-term-tip';
  tip.hidden = true;
  tip.setAttribute('role','region');
  tip.setAttribute('aria-labelledby','gbp-tip-title');
  tip.innerHTML = '<strong id="gbp-tip-title"></strong><button type="button" aria-label="用語解説を閉じる">×</button><p id="gbp-tip-text"></p><a href="./damage-step-reference.png" data-gbp-ds>ダメージステップ早見表へ ↓</a>';
  document.body.append(tip);
  const tipLink = tip.querySelector('a');
  let activeTerm, openedAtY;
  function hideNote(restore = false) {
    if (!activeTerm) return;
    const old = activeTerm;
    activeTerm = null;
    old.setAttribute('aria-expanded','false');
    old.removeAttribute('aria-describedby');
    tip.hidden = true;
    if (restore && old.isConnected) old.focus({preventScroll:true});
  }
  function showNote(button, keyboard) {
    const same = activeTerm === button;
    hideNote();
    if (same) return;
    const term = button.dataset.gbpTerm;
    const message = button.dataset.gbpConditionNote || explanation(term, button.dataset.gbpStep);
    if (!message) return;
    activeTerm = button;
    openedAtY = window.scrollY;
    tip.querySelector('strong').textContent = term;
    tip.querySelector('p').textContent = message;
    tipLink.hidden = !term.startsWith('ダメステ発動可');
    button.setAttribute('aria-expanded','true');
    button.setAttribute('aria-describedby','gbp-tip-text');
    tip.hidden = false;
    const box = button.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const x = (box.left + box.right - tip.offsetWidth) / 2;
    const y = box.bottom + 8 + tip.offsetHeight <= height - 10 ? box.bottom + 8 : box.top - tip.offsetHeight - 8;
    tip.style.left = Math.max(10,Math.min(x,width-tip.offsetWidth-10)) + 'px';
    tip.style.top = Math.max(10,y) + 'px';
    tip.style.setProperty('--pointer', Math.max(18, Math.min(tip.offsetWidth-18, (box.left+box.right)/2-tip.offsetLeft)) + 'px');
    tip.classList.toggle('gbp-tip-above',y < box.top);
    if (keyboard) tip.querySelector('button').focus({preventScroll:true});
  }
  tip.querySelector('button').addEventListener('click',()=>hideNote(true));
  document.addEventListener('keydown', e => {
    if (activeTerm && e.key === 'Escape') { e.preventDefault(); hideNote(true); }
  });
  document.addEventListener('focusin', e => {
    if (activeTerm && !activeTerm.contains(e.target) && !tip.contains(e.target)) hideNote();
  });
  document.addEventListener('pointerdown', e => {
    if (activeTerm && !activeTerm.contains(e.target) && !tip.contains(e.target)) hideNote();
  }, true);
  // A scroll event from bringing the badge into view can arrive after the tap.
  window.addEventListener('scroll', () => {
    if (activeTerm && Math.abs(window.scrollY - openedAtY) > 1) hideNote();
  }, {passive:true});
  window.addEventListener('resize',()=>hideNote());
  window.addEventListener('hashchange',()=>hideNote());
  document.addEventListener('click',e=>{
    const term = e.target.closest('[data-gbp-term]');
    if (term) { showNote(term, e.detail === 0); return; }
    const origin = activeTerm;
    if (!tip.contains(e.target) || e.target.closest('a')) hideNote();
    const language = e.target.closest('button[data-gbp-lang]');
    if (language) { changeLanguage(language); return; }
    const toggle = e.target.closest('.gbp-effect-switch');
    if (toggle) { setTags(!tagsOn); return; }
    const jump = e.target.closest('[data-gbp-qa], [data-gbp-ds]');
    if (jump && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      const body = (jump === tipLink ? origin : jump)?.closest('.ruling-body');
      const qa = jump.dataset.gbpQa;
      const dest = body?.querySelector(qa ? `.qa-item[data-qa-id="${qa}"]` : '.damage-step-reference__link');
      // The link itself still works when a search filter hides the target Q&A.
      if (dest) {
        e.preventDefault();
        if (qa) dest.open = true;
        (qa ? dest.querySelector('summary') : dest).focus({preventScroll: true});
        dest.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      }
      return;
    }
    const btn=e.target.closest('[data-gbp-tab]');
    if(!btn)return;
    const panel=btn.closest('.gbp');
    panel.closest('.ruling-body')?.querySelectorAll('[data-member-content]').forEach(el => {
      el.hidden = el.dataset.memberContent !== btn.dataset.profileName;
    });
    panel.querySelectorAll('[data-gbp-tab]').forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));
    panel.querySelectorAll('[data-gbp-sheet]').forEach(el=>el.hidden=el.dataset.gbpSheet!==btn.dataset.gbpTab);
  });
  return {render, auditEffectTags};
})();

