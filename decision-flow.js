// Q&A IDs stay stable across reordering. 1–6 = related steps, t/w/y/m = games,
// h = player interviews, ? = evidence not identified. A comparison may disagree
// with the adopted ruling. Entries are checked against the current difficult flag.
(() => {
  const evidence = {
    "R-HXXTQOGN": ["26t", "類例だけでは決められず、TF6の検証結果を採用"],
    "R-PKGKHY73": ["26", "《イビリチュア・メロウガイスト》などの類例を比べ、発動しない扱いに統一"],
    "R-S710RGR7": ["2t", "《イビリチュア・メロウガイスト》の2012年9月の記録とTF6から類推"],
    "R-43NY4I0Z": ["26", "《強欲で謙虚な壺》の裁定から特殊召喚の回数を判断"],
    "R-01YUI28Z": ["6t", "再除外の一般的な目安と異なるTF6の結果を採用"],
    "R-J1SEWTGL": ["2", "《禁じられた聖槍》のQ&Aで、同じ処理のカードを比較"],
    "R-37K9XG91": ["126", "類例を踏まえ、2012年7月の回答を1103にも採用"],
    "R-G7QKAS00": ["12t", "2012年9月のWikiと《有翼幻獣キマイラ》の例、TF6を照合"],
    "R-6UX1QFZ5": ["1256t", "当時のWikiと異なる《サクリファイス》の処理を現行回答・TF6と照合"],
    "R-UJI5SAD0": ["126", "類例を踏まえ、2011年5月から変わった2012年7月の回答を採用"],
    "R-T8YU84LX": ["16", "2008年と2012年の記録を基に、環境別に可否を判断"],
    "R-ZKZ9I8NZ": ["246", "2016年の回答より当時の《ドリル・ウォリアー》の例を優先"],
    "R-KPGMOL4X": ["26t", "《大嵐》などの類例を比較し、TF6の検証結果を採用"],
    "R-72A00568": ["4", "デュアルの再召喚は2014年9月に紹介された公式Q&Aを採用"],
    "R-237ZNC2D": ["16", "2011年8月は調整中。翌年2月の回答を1103にも採用"],
    "R-51B60421": ["12456t", "当時のWikiとTF6が異なり、《超融合》の類例と2023年の回答も照合"],
    "R-13E588C3": ["5ty", "グラファの特殊召喚を事務局回答・TF6・YGOProで照合"],
    "R-590BD4FA": ["5t", "ヒュペリオンの特殊召喚をTF6と2026年11月の事務局回答で照合"],
    "R-80E21CE8": ["25t", "TF6の検証とヒュペリオンの2026年11月の照会例を参照"],
    "R-272C15FA": ["246", "2014年5月の《超融合》と《クロス・ソウル》の扱いから類推"],
    "R-708EF105": ["24", "双方の最後の1体を使う《超融合》の2014年5月の回答から類推"],
    "R-HK5OYAB9": ["25ty", "ゼピュロスの事務局回答とTF6・YGOProを照合し、バードマンに類推"],
    "R-27B173CF": ["6t", "TF6での自己リリースと2014年8月の世界大会での入れ替え例を参照"],
    "R-7613DF39": ["2t", "TF6での《ローンファイア・ブロッサム》の検証から類推"],
    "R-67BA360D": ["6ty", "TF6と年代別のYGOProを照合し、ラクエルの処理を判断"],
    "R-98204539": ["14", "当時は調整中。2014年5月の《超融合》の回答を参照"],
    "R-50C7C214": ["14", "2014年3月は調整中。5月の《忍法 超変化の術》の回答を採用"],
    "R-FA1734AB": ["16t", "参照先《ブラック・ガーデン》で2011年9月の回答とTF6を照合"],
    "R-66AB3B17": ["6", "2024年6月の海外資料を参考に、双方とも発動不可と判断"],
    "R-9199B594": ["26t", "《地盤沈下》など2例から選び方を判断。TF6は挙動の比較のみ"],
    "R-JBOREOYH": ["5m", "裏側の2体に機械族が含まれる場合の処理順をMDで確認"],
    "R-6EK8Z3XG": ["5m", "既に表側の機械族がいる場合の処理順をMDで確認"],
    "R-P2JZR53C": ["5m", "裏側の2体に機械族が含まれない場合の処理順をMDで確認"],
    "R-4B3EVX2A": ["?", "掲載文から判断資料を特定できません。"],
    "R-X0PVCEVX": ["24", "2014年10月の《異次元からの帰還》の裁定から類推"],
    "R-3A1B0T8M": ["2", "《禁じられた聖槍》の項目を参照し、除外と耐性の終了順を比較"],
    "R-VDSQCO69": ["16", "2012年3月と5月の回答を比較し、5月の回答を全環境で採用"],
    "R-14TEDEUG": ["2", "《禁じられた聖槍》のQ&Aで、同じ処理のカードを比較"],
    "R-CXDNVQV9": ["2", "《緊急テレポート》等を破壊・除外の適用時点で比較"],
    "R-5CB9B20D": ["124", "2013年は調整中。《砂塵の大竜巻》の類例と2014年10月の回答"],
    "R-VPY8GL2M": ["14", "2013年の調整中を経て2014年9月の回答を採用"],
    "R-ODEIQQRD": ["25", "2019年4月のユニオンや《アポピスの化神》の類例を適用"],
    "R-E8TPF3YT": ["26", "2008年の記録で不明な帰還条件を《黄泉ガエル》の扱いに統一"],
    "R-8Z1C4MH7": ["14", "2011年の素材の扱いと、調整中を経た2015年5月の回答"],
    "R-VAMKSBW0": ["1245", "2012年の回答と2015年・2019年の類例を移動経路ごとに参照"],
    "R-RHEWAH1I": ["25", "2013年の《亜空間物質転送装置》と2018年の《ステルスバード》を比較"],
    "R-NQ3EUE77": ["24", "2012年の《甲虫装機 エクサビートル》と2015年の《サクリファイス》の類例"],
    "R-NOJP6RSL": ["16", "2008年と2012～2013年の回答を比べ、環境別に判断"],
    "R-L87UNKVG": ["45t", "2014年10月の国内公式回答の記録と現行裁定、TF6を照合"],
    "R-WQQEHNUI": ["46tw", "2007年と2017年1月の記録を比較し、TF6・WC2011の再計算を採用"],
    "R-PLGWM1LR": ["246tw", "《デーモンの斧》の類例と2017年1月の記録、TF6・WC2011の再計算を照合"],
    "R-1UGGAV80": ["5m", "MDで特殊召喚の後に残す種族を選ぶ処理を確認"],
    "R-7L5EZE36": ["5m", "MDで元から表側の機械族が残る処理を確認"],
    "R-8MRKL7QX": ["5m", "MDで機械族がいない場合の特殊召喚の制限を確認"],
    "R-I5S4Y1O5": ["14", "マスタールール2期は調整中。2014年10月の回答を採用"],
    "R-75J4EGHM": ["15", "当時は調整中。2024年10月の回答を3環境で採用"],
    "R-VD8ET24O": ["16tw", "1103・1209はTF6・WC2011、1402は2013年12月の記録を採用"],
    "R-ZO8BG4EE": ["16tw", "2体の破壊処理をTF6・WC2011と2013年12月の記録から環境別に判断"],
    "R-OK9JLTBB": ["246tw", "《デーモンの斧》の類例と2017年1月の記録、TF6・WC2011の再計算を照合"],
    "R-EA563SSY": ["14", "マスタールール2期は調整中。2014年10月の回答を採用"],
    "R-ML9GWCKC": ["16", "2011年と2013年の相違を踏まえ、持ち主のみ確認可と統一"],
    "R-BE5QO1I1": ["256tm", "《即神仏》等と比較し、TF6とMDで一致した処理を採用"],
    "R-7AUKBVWB": ["14", "マスタールール2期は調整中。2015年2月の回答を採用"],
    "R-QEHPP14C": ["126t", "《転生の予言》の類例と当時の記録を比較し、1103はTF6を採用"],
    "R-LX2OHDVS": ["16", "2011年7月と2013年11月の回答を環境別に採用"],
    "R-C6A86F6E": ["6", "当サイトではエンドフェイズに改めて破壊を適用すると判断"],
    "R-LFNDFJHJ": ["146", "2014年3月の回答と異なる2011年6月の裁定を3環境で採用"],
    "R-4HFREE4J": ["2", "《禁じられた聖槍》のQ&Aで、同じ処理のカードを比較"],
    "R-N0TDUZNT": ["2456", "2026年の回答と異なる2015年の《異星の最終戦士》の類例を採用"],
    "R-LFFPVK19": ["5", "2026年10月のOCG事務局回答を採用"],
    "R-IDLVJ3JK": ["136", "2010年・2012年のWikiと2011年の海外公式裁定を環境別に照合"],
    "R-Y6ZZVKDN": ["?", "掲載文から判断資料を特定できません。"],
    "R-1UJ0HX72": ["1246", "2014年5月の回答より当時の《Ｅ・ＨＥＲＯ ワイルドマン》の類例を優先"],
    "R-QX2NK43D": ["146t", "2016年の記録と比較し、2011年の裁定とTF6の処理を採用"],
    "R-CPUFY18X": ["2456", "2026年の回答と異なる2015年の《異星の最終戦士》の裁定を採用"],
    "R-IEP3XQ4U": ["5", "当時の直接資料がなく、2026年10月の事務局回答を適用"],
    "R-NC1189FB": ["?", "掲載文から判断資料を特定できません。"],
    "R-P8XLMN9T": ["?", "掲載文から判断資料を特定できません。"],
    "R-X2EOV10Y": ["?", "掲載文から判断資料を特定できません。"],
    "R-5F0CIBAS": ["35t", "2011年のTCG公式裁定をTF6と2017年5月の国内記録で照合"],
    "R-JQL79D94": ["256tm", "《即神仏》等と比較し、TF6とMDの一致と整理後の文言から判断"],
    "R-LOFNQYKD": ["256w", "2009年の記録と異なるWC2011・現行回答を確認。貪欲な壺も参照"],
    "R-YWTK2PCF": ["246", "当時は調整中のため、2014年10月の《名推理》等の裁定を適用"],
    "R-RN4GXLOS": ["16tw", "1103・1209はTF6・WC2011の検証、1402は2013年12月のWikiを採用"],
    "R-2D4KOLLE": ["16tw", "1103・1209はTF6・WC2011の検証、1402は2013年12月のWikiを採用"],
    "R-P4KUL3MT": ["2t", "2012年9月の《ボルテック・バイコーン》の裁定とTF6が一致"],
    "R-H53JL1RF": ["5", "2026年10月のOCG事務局回答と一致"],
    "R-ZQPP7A0C": ["126t", "当時のWikiの変遷とTF6を照合し、類似の強制効果にも適用"],
    "R-X7F78B3F": ["2", "処理順の類例として《異次元からの帰還》のQ&Aを参照"],
    "R-ZKTESREP": ["2456", "2026年の回答と異なる2015年の《異星の最終戦士》の裁定を採用"],
    "R-417MAETS": ["146", "2012年と2015年の回答を比較し、時間短縮を考慮して推奨"],
    "R-6MYXKKNY": ["256", "2021年の公式記述と《デモンズ・チェーン》等の類例から判断"],
    "R-B43NUMQO": ["1245", "2012年の回答を2015年と2019年の類例で補足"],
    "R-PWFH1SPV": ["1", "2008年と2012年の記録に沿って環境別に判断"],
    "R-HC72PWQL": ["2456", "2026年の回答と異なる2015年の《異星の最終戦士》の裁定を採用"],
    "R-C8HK4PJ5": ["5", "当時の直接資料がなく、2026年10月の事務局回答を適用"],
    "R-5EENUH1D": ["16t", "旧回答と異なるTF6と2013年4月の回答が一致し、両者を採用"],
    "R-BB524BEA": ["16t", "2011年9月の異なる回答のうちTF6と一致した25日の回答を採用"],
    "R-9B1UF4X8": ["16", "2011年9月の回答は召喚者のみ。出す側は当サイトで判断"],
    "R-9737A208": ["136t", "2008年の国内・TCG資料を比較。TF6と一致する国内記録を採用"],
    "R-ELMCCPYA": ["156t", "1103はTF6、以降は2012年の回答を採用。2017年の変更も記載"],
    "R-HKEGG0TV": ["6t", "TF6での挙動から、破壊できる植物族だけで合計する扱いを採用"],
    "R-50ZDCG2L": ["1t", "2013年11月の回答を基に、植物族の破壊をTF6で補足"],
    "R-LMNTORNE": ["5", "当時の直接資料がなく、2026年10月の事務局回答を適用"],
    "R-HOCROEFJ": ["126t", "当時のWikiと類似の強制効果を比較し、手札に戻る場合をTF6で検証"],
    "R-JF6796ZM": ["126t", "当時のWikiの変遷とTF6を照合し、類似の強制効果にも適用"],
    "R-BZVUUUAW": ["126t", "キャシーの旧記録と異なるダンディライオンの裁定とTF6を採用"],
    "R-WQLEW76P": ["146", "当時は調整中で、2014年10月の発動できる裁定を採用"],
    "R-J52HB39Y": ["2", "処理順の類例として《異次元からの帰還》のQ&Aを参照"],
    "R-B1OWSEA3": ["1256t", "当時のWikiの英訳と異なるTF6・2017年の回答と《廃石融合》が一致"],
    "R-NXHWV6AD": ["6", "聖槍を先に適用した記録だけでは判断できず、適用時点を当サイトで判断"],
  };

  const steps = [
    ['当該カードのWiki・国内記録', '対象環境の処理が明確',
      'まず、遊戯王カードWikiで当該カードのマスタールール2期の裁定を確認し、当時のOCG事務局への問い合わせ記録と照らし合わせます。',
      '国内の大会記録、掲示板、個人ブログ、まとめサイト、SNSの投稿も参照します。質問の前提や回答日時を確認し、同じ回答の転載は重複して数えません。',
      '時期によって回答が異なる場合は、変更の経緯をたどり、1103・1209・1402の各環境で採用する処理を判断します。記録がない場合や「調整中」のまま結論が出ない場合は、②の類似カードを確認します。'],
    ['類似カードのWiki', '同じ条件で処理できる',
      '同じ時期の類似カードについて、遊戯王カードWikiの裁定記録を調べます。発動条件、コスト、対象、効果を処理するタイミングを比べ、違いが結論に影響しないか確認します。この欄のQ&Aには、後年の類例や当サイトの関連項目で比較できる例も含みます。'],
    ['当時の海外TCG裁定', '国内OCGにも適用できる',
      '対象環境と同じ時期に、公式サポート地域で公表されたTCGの裁定や問い合わせ記録を調べます。大会記録や掲示板、ブログ、まとめサイト、SNSの投稿は、出典と日付を確認して参照します。',
      '海外の公式回答とコミュニティの記録は区別します。国内OCGとのテキストやルールの違いを確認し、当時の国内の処理と矛盾する場合は、そのまま適用しません。'],
    ['マスタールール3期のWiki', '当時のルールと整合',
      'マスタールール2期に記録が残っていない事例や「調整中」だった処理について、マスタールール3期のWikiを移行直後から順に調べます。',
      '初めて記録された組み合わせも、関連ルールやテキストに処理を変える変更がなく、周辺の裁定とも整合する場合に採用します。記録の初出日と裁定の変更日は区別します。'],
    ['最新の公式裁定とMD', '当時の条件でも成立',
      'ここまでで判断できない場合は、新マスタールール以降の公式カードデータベースやOCG事務局の回答から、確認時点で最新の公式裁定を調べます。当時と同じ条件で成立する場合に採用します。',
      'マスターデュエル（MD）で現在の処理を手動で確認します。公式回答とゲーム内の挙動は分けて記録します。'],
    ['制作・監修メンバーの協議', '当サイトの判断を決定',
      '資料が食い違う場合や、調査を尽くしても結論が出ない場合は、制作・監修メンバーで記録の時期や類例、検証結果を照合します。どの処理をどの環境で採用するかを決め、その理由と不明な点を示します。',
      'この欄には、資料の相違や不足を踏まえた当サイト独自の判断例を掲載しています。個別の協議の有無を示す一覧ではありません。']
  ];
  const games = [
    ['w','WC2011','2011年世界大会公式ソフト','wc2011',300,270,
      '『遊戯王5D’s WORLD CHAMPIONSHIP 2011 OVER THE NEXUS』は、マスタールール2への移行前の作品です。当時に近い処理を確認し、両作品で再現できる組み合わせはTF6と比較します。エクシーズ召喚など、未対応の処理は検証できません。'],
    ['t','TF6','1103環境に近い時期の検証','tf6',329,392,
      '『遊戯王5D’s タッグフォース6』はマスタールール2に対応し、ＴＧやエクシーズモンスターも扱えます。1103環境に近い時期の挙動を調べ、回答が揺れていた処理を当時の記録と照合します。収録範囲やゲーム固有の仕様も考慮します。'],
    ['y','YGOPro','海外資料の補足・非公式','ygopro',554,554,
      'YGOProは非公式の対戦シミュレーターです。当サイトでは、プログラム上で再現できない処理も含めて裁定情報が丁寧に整理・管理されている点を評価し、TCG圏の裁定を調べるうえで一定の信頼を置ける補助資料と考えています。',
      '版や派生ソフトによってはOCGの処理が基準です。使用した版や時期を確かめ、TCGの公式裁定と実装上の挙動を区別します。'],
    ['m','マスターデュエル','MD ／ 現行の処理を確認','md',800,450,
      '現行のルールにおける挙動を手動で確認します。カードのテキストや関連ルールに変更がないかを確認し、過去の環境でも同じ処理が成立するかを検討します。']
  ];

  const paragraphs = lines => lines.map(line => '<p>'+line+'</p>').join('');
  const fold = (title, ...lines) => `<details class="df-note"><summary>${title}</summary>${paragraphs(lines)}</details>`;

  function buildIndex() {
    const groups = new Map();
    for (const item of allRulings) {
      for (const entry of item.qa || []) {
        if (!entry.difficult) continue;
        const [codes, reason] = evidence[entry.managementId] || ['?', '分類を確認中です。'];
        for (const code of new Set('*' + codes)) {
          if (!groups.has(code)) groups.set(code, new Map());
          const cards = groups.get(code);
          if (!cards.has(item.name)) cards.set(item.name, []);
          cards.get(item.name).push({entry, reason});
        }
      }
    }
    return groups;
  }

  function cardArt(name) {
    const item = name && findCard(name);
    const original = item?.image || item?.imageVariants?.[0]?.src || item?.cardImages?.[0];
    if (!original) {
      return `<span class="df-art df-topic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14"/></svg></span>`;
    }
    const src = window.CARD_IMAGE_PREVIEWS?.[original] || original;
    return `<span class="df-art" aria-hidden="true"><img loading="lazy" decoding="async" fetchpriority="low" alt="" src="${escapeHtml(src)}"></span>`;
  }

  function render(root) {
    const groups = buildIndex();
    function examples(key, title = '関連する難解Q&A') {
      const cards = groups.get(key) || new Map();
      const count = [...cards.values()].reduce((n, arr) => n + arr.length, 0);
      return `<details class="df-list" data-group="${key}"><summary><span>${title}</span><b>${count}件</b></summary><div class="df-results"></div></details>`;
    }
    function populate(detail) {
      const results = detail.querySelector('.df-results');
      if (results.childElementCount) return;
      const key = detail.dataset.group;
      const cards = groups.get(key);
      if (!cards?.size) {
        results.innerHTML = '<p>この資料に関する記載を確認できた難解Q&Aは、まだありません。</p>';
        return;
      }
      results.innerHTML = [...cards].map(([name, rows]) => `
        <details class="df-card"><summary>${cardArt(name)}<span>${escapeHtml(displayBfText(name))}</span><small>${rows.length}件</small></summary>
          ${rows.map(({entry, reason}) => `<a data-flow-qa="${escapeHtml(entry.managementId)}" href="${escapeHtml(qaShareUrl(name, entry.managementId, '', 'all'))}">
          <span>${escapeHtml(displayBfText(cleanQaText(entry.question)))}</span>
          <small>${escapeHtml(reason)}</small><strong>この裁定を開く <span aria-hidden="true">↗</span></strong></a>`).join('')}
        </details>`).join('');
      for (const image of results.querySelectorAll('.df-art img')) {
        image.addEventListener('error', () => { image.parentElement.outerHTML = cardArt(); }, {once:true});
      }
    }
    root.innerHTML = `
      <div class="df-intro">
        <div class="df-formats">対象環境 <b>1103</b><b>1209</b><b>1402</b></div>
        <p>上から順に確認し、条件を満たせばその段階で採用します。判断できない場合は次へ進みます。</p>
        <div class="df-key"><span>＋ 詳しい基準</span><span>↓ 次の資料へ</span><span>✓ 採用決定</span></div>
      </div>
      <div class="df-caption">難解Q&amp;Aの分類 <b>試行版</b></div>
      <p class="df-explain">採用の根拠と、比較に使った記録の両方を掲載しています。同じ質問が複数の欄に出ることがあります。カード名を開くと、質問と分類理由を確認できます。</p>
      <ol class="df-path">${steps.map(([title, condition, ...lines], i) => `
        <li><span class="df-n" aria-hidden="true">${i+1}</span><div class="df-stage">
          <details class="df-main"><summary>${title}</summary>${paragraphs(lines)}</details>
          <div class="df-outcome"><span>${condition}</span><i aria-hidden="true"></i><b>✓ 採用</b></div>
          ${examples(String(i+1))}
        </div></li>`).join('')}</ol>
      <h3>記録の調べ方と補足</h3>
      ${fold('当時の記録をたどる方法','閉鎖・削除・更新により、通常の検索では読めなくなった国内外のページがあります。Wayback Machineなどで対象時期まで遡り、可能な限り記録を一覧にまとめて照合します。','アーカイブに保存された日と、質問・回答や記事の公開日は異なることがあります。前後の記録も調べ、時期を特定できない情報は区別します。')}
      <details class="df-note"><summary>当時のプレイヤーへのヒアリング</summary>
        <p>当時、実際に対戦していたプレイヤーに、大会での処理や当時の運用を伺います。聞き取った内容は、資料を探す手がかりや、記録の内容を確かめるための補足情報として扱います。</p>
        <p>発言者の知名度や実績にかかわらず、特定の方の証言だけで採用する裁定を決めることはありません。記憶の違いや地域差も考慮し、同時期の資料や他の記録と照合します。</p>
        ${examples('h')}
      </details>
      ${fold('「！」マークと裁定の見直し','「！」は、調整中のままの処理や記録が食い違う事例、当該カードの回答より類例を優先した事例など、特に判断に注意が必要なQ&Aの目印です。段階の番号だけで一律に決まるものではありません。','掲載内容には当サイトの判断を含みます。大会では当日の運営・ジャッジの判断を優先してください。新しい資料や検証結果が見つかった場合は、掲載済みの裁定も再検討し、必要に応じて修正します。')}
      <h3>検証に使うゲーム・ツール</h3>
      <p class="df-explain">ゲーム内の挙動は判断を補う資料です。画像や名称をタップすると、検証方法が開きます。</p>
      ${games.map(([key, title, label, file, w, h, ...lines]) => `
        <details class="df-game"><summary><img src="./flow-${file}.jpg" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"><span>${title}<small>${label}</small></span></summary>
          ${paragraphs(lines)}${examples(key)}
        </details>`).join('')}
      <h3>難解Q&amp;A 索引</h3>
      <p class="df-explain">カード・テーマ別に全${groups.get('*')?.size || 0}項目を掲載。ここでは同じ質問を1件として数えます。</p>
      ${examples('*','すべての難解Q&A')}${examples('?','根拠の確認待ち')}
    `;
    for (const list of root.querySelectorAll('.df-list')) {
      list.addEventListener('toggle', () => { if (list.open) populate(list); });
    }
    // Rebuild only the groups a reader expanded before visiting a ruling.
    root.restoreLists = keys => {
      for (const list of root.querySelectorAll('.df-list')) {
        if (keys.includes(list.dataset.group)) populate(list);
      }
    };
  }

  function save(link) {
    const root = link.closest('#decisionFlow');
    const details = [...root.querySelectorAll('details:not(.df-card)')];
    return {
      mode: environmentMode, scroll: root.closest('.site-menu__drawer').scrollTop,
      open: details.map(el => el.open),
      groups: [...root.querySelectorAll('.df-list[open]')].map(el => el.dataset.group),
      cards: [...root.querySelectorAll('.df-list[open] .df-card[open]')].map(el =>
        [el.closest('.df-list').dataset.group, el.querySelector('a').dataset.flowQa]),
      group: link.closest('.df-list').dataset.group, id: link.dataset.flowQa
    };
  }

  function restore(state) {
    const root = document.querySelector('#decisionFlow');
    root.restoreLists(state.groups);
    root.querySelectorAll('details:not(.df-card)').forEach((el,i) => {el.open = state.open[i];});
    for (const [key,id] of state.cards) {
      root.querySelector(`[data-group="${key}"] [data-flow-qa="${id}"]`)?.closest('details').setAttribute('open','');
    }
    root.querySelector(`[data-group="${state.group}"] [data-flow-qa="${state.id}"]`)?.focus({preventScroll:true});
    root.closest('.site-menu__drawer').scrollTop = state.scroll;
  }

  window.DecisionFlow = {render, save, restore};
  if (location.hash === '#decision') openMenu('decision');
})();
