(() => {
  const entries = [
    [{"name":"局地的大ハリケーン","reading":"きょくちてきだいはりけーん","type":"trap","environments":["1103","1209","1402"],"basicHeading":"基本情報","damageStepGuide":false,"image":"./card-exvc-jp079.webp","overview":"■自分の手札・墓地のカードを全て持ち主のデッキに戻す効果\n▷自分の手札・墓地のいずれかにカードが１枚以上存在する場合に発動できる。\n▷対象を取らない。\n▷ダメージステップには発動できない。\n▷自分の手札・墓地のカードを全て持ち主のデッキに戻し、シャッフルする。デッキに戻す処理は発動コストではなく、効果処理として行う。","qa":[{"managementId":"R-9550Q001","question":"自分の手札または墓地にカードが存在しない場合、このカードを発動できますか？","answer":"はい、発動できます。自分の手札・墓地のどちらか一方にカードが１枚以上存在すれば発動できます。","environments":["1103","1209","1402"],"supportedEnvironments":["1103","1209","1402"]}],"trapType":"通常罠"},{"name":"局地的大ハリケーン","reading":"きょくちてきだいはりけーん","en":"Localized Tornado","cid":9550,"passcode":"64681263","stats":{"type":"trap","kind":"通常罠","historicalCategory":"通常罠"},"limits":["無制限","無制限","無制限"],"selected":0,"image":0,"texts":{"v1":"自分の手札・墓地に存在するカードを全て持ち主のデッキに戻してシャッフルする。"},"sets":[["2011-02-11","EXVC-JP079","エクストリーム・ビクトリー [ EXTREME VICTORY ]","通常パック","v1","exvc",["N"]]]},[["局","きょく"],["地","ち"],["的","てき"],["大","だい"],["ハリケーン"]]]
  ];
  for (const [card, records, ruby] of entries) {
    const {name, reading} = card;
    if (window.RULINGS.some(item => item.name === name) || window.GBCardRecords[name]) {
      throw new Error('Duplicate card: ' + name);
    }
    window.GBCardRecords[name] = Array.isArray(records) ? records : [records];
    window.CARD_READINGS[name] = reading;
    window.CARD_TITLE_READINGS[name] = ruby.map(([part, kana]) => kana || part).join('');
    window.CARD_TITLE_RUBY[name] = ruby;
    window.RULINGS.push(card);
  }
  const elf = window.RULINGS.find(c => c.name === 'シャインエルフ');
  elf.qa.splice(2, 0, {"managementId":"R-9837Q004","environments":["1103"],"supportedEnvironments":["1103"],"question":"自分フィールドにこのカードが存在し、自分の手札に《朱光の宣告者》と他の天使族モンスターが存在します。相手が《カラクリ商人 壱七七》の召喚に成功した場合、このカードと《朱光の宣告者》の両方の効果を発動できますか？","answer":"いいえ、どちらか一方しか発動できません。\n\n《カラクリ商人 壱七七》の効果は強制の誘発効果であるため、チェーン１で発動します。\n\n■チェーン２でこのカードの効果を発動した場合\n《朱光の宣告者》は相手のモンスター効果の発動に直接チェーンする必要があるため、チェーン３で発動することはできません。\n\n■チェーン２で《朱光の宣告者》の効果を発動した場合\nこのカードの効果は、公開領域で発動する任意の誘発効果です。公開領域で発動する誘発効果は、誘発即時効果よりも先にチェーンを組む必要があるため、《朱光の宣告者》の効果を発動した後に、このカードの効果を発動することはできません。"});
})();
