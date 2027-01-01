// Apply house style only to editorial prose, after historical patches and ID assignment.
window.prepareEditorialStyle = function (items) {
  const oldTitle = '【墓地に送られた時に発動する強制効果】';
  const newTitle = '【墓地に送られた場合に発動する誘発効果】';
  const rule = items.find(c => c.name === oldTitle);
  if (rule) {
    rule.name = newTitle;
    rule.reading = 'ぼちにおくられたばあいにはつどうするゆうはつこうか';
    window.CARD_READINGS[newTitle] = window.CARD_TITLE_READINGS[newTitle] = rule.reading;
    const aliases = [oldTitle, oldTitle.replace('墓地に','墓地へ'), '【墓地に送られた場合に発動する強制効果】','【墓地へ送られた場合に発動する強制効果】'];
    rule.aliases = [...new Set([...(rule.aliases || []), ...aliases])];
    for (const alias of aliases) {
      categoryRenames.set(alias,newTitle);
      categoryRenames.set(alias.slice(1,-1),newTitle);
      categoryReferenceTitles.set(alias,newTitle);
    }
    for (const card of items) {
      if (['ドッペル・ウォリアー','ファラオの化身','ヴァイロン・キューブ'].includes(card.name))
        card.overview += '\n▷シンクロ召喚に成功する前に墓地から移動した場合の処理については、'+newTitle+'を参照。';
      if (card.name === '皆既日蝕の書')
        card.overview = `■フィールドの表側表示モンスターを全て裏側守備表示にする効果
▷自分または相手のフィールドにモンスタートークン以外の表側表示モンスターが存在する場合に発動できる。
▷相手にドローを禁止する効果・条件が適用されている場合や、相手のデッキが０枚の場合でも発動できる。
▷効果処理時にお互いのフィールドに表側表示で存在するモンスターを全て裏側守備表示にする。

■エンドフェイズに相手の裏側守備表示モンスターを全て表側守備表示にし、相手がドローする効果
▷このカードの発動・効果が無効にならなかった場合、モンスターを裏側守備表示にする処理に成功したかどうかにかかわらず、エンドフェイズに処理を行う。
▷このカードの効果以外で裏側守備表示になったモンスターも表側守備表示にする。
▷その後、相手はこの処理で表側守備表示にしたモンスターの数だけドローする。表側守備表示にする処理とドローする処理は同時に行われない。
▷エンドフェイズの処理はチェーンブロックを作らない。
▷相手にドローできない効果が適用されている場合、表側守備表示にする処理のみ行う。
▷相手のデッキの枚数がドローする枚数より少ない場合でも処理を行い、必要な枚数をドローできない相手は敗北する。`;
    }
    for (const map of [categoryRenames, categoryReferenceTitles]) {
      for (const [k,v] of map) if (v === oldTitle) map.set(k,newTitle);
      map.set(oldTitle,newTitle);
    }
    categoryReferenceTitles.set(newTitle,newTitle);
    categoryRenames.set(oldTitle.slice(1,-1),newTitle);
    window.CARD_TITLE_RUBY[newTitle] = [['【'],['墓地','ぼち'],['に'],['送','おく'],['られた'],['場合','ばあい'],['に'],['発動','はつどう'],['する'],['誘発効果','ゆうはつこうか'],['】']];
  }
  const digits = n => n.replace(/[0-9]/g, d => String.fromCharCode(d.charCodeAt(0)+65248));
  // STYLEGUIDE.md: these legacy printings keep notes in the separate MR2 data.
  // Update only reviewed overview fingerprints, never card text or note indices.
  const legacyNotes = [
    ["7922:v1", 649496218, 1608768372],
    ["7587:v2", 2855722595, 3217557012],
    ["7558:v1", 3483554706, 1590837047],
    ["7598:v4", 2812602164, 574076257],
    ["6397:v2", 3486738302, 2021565243],
    ["10943:v1", 4154452710, 663883081],
    ["10172:v1", 3930248027, 1279490526],
    ["7079:v2", 2233732571, 2157287868],
    ["5868:v1", 2542212864, 3693433655],
    ["8188:v2", 1940317951, 708987930],
    ["8134:v1", 3373026864, 1666525761],
    ["5302:v3", 4217243588, 3018746346],
    ["7184:v2", 1480854984, 3332317301],
    ["5377:v3", 2147622353, 153904497],
    ["8516:v1", 1877950468, 220368671],
    ["8159:v2", 2951516496, 2914411941],
    ["7598:v1", 2812602164, 574076257],
    ["7598:v2", 2812602164, 574076257],
    ["7598:v3", 2812602164, 574076257],
  ];
  for (const [key, previous, current] of legacyNotes) {
    const row = window.GBEffectRows[key];
    if (row?.[1] === previous) row[1] = current;
  }
  const headings = new Map([
    ['本サイトで採用する処理の根拠','本サイトで採用する裁定の根拠'],
    ['本サイトで採用する裁定','本サイトで採用する裁定の根拠'],
    ['裁定の経緯と本サイトでの取り扱い','本サイトで採用する裁定の根拠'],
    ['裁定の経緯と採用理由','本サイトで採用する裁定の根拠'],
    ['当時の記録と本サイトの扱い','本サイトで採用する裁定の根拠'],
    ['裁定記録と本サイトの扱い','本サイトで採用する裁定の根拠']
  ]);
  // Preserve names, literal card text, external references, dates, environment IDs and markup.
  const keep = /《[^》\n]*》|【[^】\n]*】|『[^』]*』|「[^」]*」|“[^”]*”|https?:\/\/[^\s<>「」]+|<[^>\n]+>|\[DS表[^\]]+\]|(?:19|20)\d{2}年(?:\d{1,2}月(?:\d{1,2}日)?)?|\d{1,2}月(?:\d{1,2}日)?|\d{1,4}[/.-]\d{1,2}[/.-]\d{1,4}|(?:1103|1209|1402)(?!\d)|(?:R-|[A-Za-z]{2,}\d*-)[A-Za-z0-9-]+|[A-Za-z]+\d+[A-Za-z0-9-]*|\d+日(?:付|の回答|の裁定)/g;
  function prose(x) {
    return x.replace(/当サイト|このサイト/g,'本サイト')
      .replace(/本サイトでは(?![、。]|な[いく]|あり|なくて)/g,'本サイトでは、')
      .replace(/本サイトでは、当時の裁定を確認できないため、/g,'当時の裁定を確認できないため、本サイトでは、')
      .replace(/本サイトでは、この裁定から類推し、/g,'本サイトでは、この裁定に準じて、')
      .replace(/(?<![a-zA-Z])(?:LP|ＬＰ)(?![a-zA-Z])/g,'ライフポイント')
      .replace(/EXデッキ|ＥＸデッキ/g,'エクストラデッキ')
      .replace(/魔法[・&＆](?:罠カード|罠)ゾーン/g,'魔法＆罠ゾーン')
      .replaceAll('フィールド上に','フィールドに').replaceAll('墓地に送','墓地へ送')
      .replaceAll('デッキへ戻','デッキに戻').replace(/対象([をに])と(?=[るらりれっろ])/g,'対象$1取')
      .replaceAll('効果解決時','効果処理時').replaceAll('すべて','全て').replaceAll('すでに','既に')
      .replaceAll('更に','さらに').replaceAll('および','及び').replace(/する事(?=[がをはもにでと、。]|$)/g,'すること')
      .replaceAll('チェーンブロックは作らない','チェーンブロックを作らない')
      .replaceAll('チェーンブロックの作られない','チェーンブロックを作らない')
      .replaceAll('同時に処理する扱い','同時に行われる扱い').replaceAll('同時ではない','同時に行われる扱いではない')
      .replace(/▷コストとして(?=、|このカードのエクシーズ素材|自分の墓地の)/g,'▷発動コストとして')
      .replace(/([１1]ターンに[１1]度、)コストとして(?=このカードのエクシーズ素材|自分フィールドの)/g,'$1発動コストとして')
      .replace(/発動時に、?コストとして/g,'発動コストとして')
      .replace(/発動する際に、?コストとして/g,'発動する際に、発動コストとして')
      .replace(/(起動効果|誘発効果|誘発即時効果)。コストとして/g,'$1。発動コストとして')
      .replace(/([0-9]+)/g,digits).replaceAll('１ターンに１回','１ターンに１度')
      .replace(/(?:１１０３|１２０９|１４０２)(?=環境)/g,n=>n.normalize('NFKC'))
      .replace(/[０-９]{1,2}(?=月|日付|日[）)])/g,n=>n.normalize('NFKC'));
  }
  function style(s) {
    if (typeof s !== 'string' || !s) return s;
    let end=0, out='';
    for (const match of s.matchAll(keep)) {
      const token=match[0];
      out+=prose(s.slice(end,match.index))+(categoryReferenceTitles.get(token)===newTitle ? newTitle : token);
      end=match.index+token.length;
    }
    return (out+prose(s.slice(end))).replace(/\[\[補足:裁定の経緯\]\]((?:(?!\[\[\/補足\]\])[\s\S])*?)\[\[\/補足\]\]/g,
      (block,body)=>/裁定が変更|裁定変更|回答が変更|裁定が変わ|回答が変わ/.test(body) ? block.replace('裁定の経緯','裁定変更の経緯') : /本サイトで/.test(body) ? block.replace('裁定の経緯','本サイトで採用する裁定の根拠') : block)
      .replace(/\[\[補足:([^\]\n]+)\]\]/g,(all,title)=>headings.has(title)?'[[補足:'+headings.get(title)+']]':all);
  }
  // 裁定記録に限定する。収録日・公開日・本文の引用や管理IDには触れない。
  const preserveDays = new Set(['ブラック・ガーデン','サモンリミッター','ライトパルサー・ドラゴン','マドルチェ・プディンセス']);
  function rulingMonth(text, name) {
    if (typeof text !== 'string') return text;
    return text.replace(/((?:19|20)\d{2}年[0-9０-９]{1,2}月)[0-9０-９]{1,2}日/g, (full, ym) => {
      const month = ym.normalize('NFKC');
      if (month === '2014年3月') return full;
      if (preserveDays.has(name) && ['2011年9月','2012年3月','2012年4月'].includes(month)) return full;
      return month;
    });
  }
  function standardizeRulingDates(card) {
    if (card.name.includes('禁止令')) return;
    for (const field of ['overview','summary']) {
      if (card[field] && !card[field].includes('禁止令')) card[field]=rulingMonth(card[field],card.name);
    }
    for (const q of card.qa || []) {
      if (q.humor || JSON.stringify(q).includes('禁止令')) continue;
      for (const part of [q,...(q.answers || [])]) {
        for (const key of ['question','answer','sharedAnswerNote']) {
          if (part[key]) part[key]=rulingMonth(part[key],card.name);
        }
      }
    }
  }
  window.standardizeRulingDates = standardizeRulingDates;
  function applyCardStyle(c) {
      for (const key of ['overview','summary']) if (c[key]) c[key]=style(c[key]);
      if (c.details) c.details=c.details.map(style);
      for (const q of c.qa || []) {
        if (q.humor) continue;
        for (const part of [q,...(q.answers||[])]) {
          for (const key of ['question','answer','sharedAnswerNote']) if (typeof part[key]==='string') part[key]=style(part[key]);
        }
      }
  }
  return function applyEditorialStyle(items) {
    for (const c of items) applyCardStyle(c);
    for (const entry of window.RECENT_UPDATES || []) {
      if (entry.card===oldTitle) entry.card=newTitle;
      if (entry.summary) entry.summary=style(entry.summary);
    }
    return applyCardStyle;
  };
};
