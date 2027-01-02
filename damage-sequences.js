// 右端の事例。rounds の１行が１回のチェーンを表す。
(() => {
  'use strict';
  const controls=[byId('rulesSwitch'),byId('rulesSummary')];
  window.showDamagePrinciples=open=>{
    overview.classList.toggle('folded',!open);
    controls.forEach(control=>control.setAttribute('aria-expanded',String(open)));
  };
  function toggleRules(){
    const open=overview.classList.contains('folded') || viewport.scrollTop>=sheetTop()-1;
    restoreReadingSize();
    window.showDamagePrinciples(open);
    viewport.scrollTo(0,0);
  }
  controls.forEach(control=>control.onclick=toggleRules);
  byId('toTop').addEventListener('click',()=>window.showDamagePrinciples(true));
  function jumpColumn(col){
    restoreReadingSize();
    // Skip the preceding battle phase when opening a damage example from the top.
    if(byId('start').getBoundingClientRect().top>viewport.getBoundingClientRect().top+sheet.querySelector('.columns').getBoundingClientRect().height+4){
      document.querySelector('.phaseStrip [data-jump="start"]').click();
    }
    navigatorPanel.querySelector('[data-col="'+col+'"]').click();
  }
  byId('toNegation').onclick=()=>jumpColumn(7);
  byId('toExamples').onclick=()=>jumpColumn(9);

  // 早見表に本体カードの全データを取り込まず、追加誘発に使う絵柄だけを参照。
  const cards={
    knight:['終末の騎士','thumb376-366.webp','しゅうまつのきし','Armageddon Knight'],
    gunner:['カードガンナー','preview-card-29d2b6af5e.webp','カードガンナー','Card Trooper'],
    wulf:['ライトロード・ビースト ウォルフ','thumb376-749.webp','ライトロードビーストウォルフ','Wulf, Lightsworn Beast'],
    grapha:['暗黒界の龍神 グラファ','thumb376-035.webp','あんこくかいのりゅうしん グラファ','Grapha, Dragon Lord of Dark World'],
    sanctum:['アーティファクトの神智','preview-card-04a5a4b0e5.webp','アーティファクトのしんち','Artifact Sanctum'],
    beag:['アーティファクト－ベガルタ','preview-card-bab8223b7e.webp','アーティファクト ベガルタ','Artifact Beagalltach'],
    morall:['アーティファクト－モラルタ','thumb376-001.webp','アーティファクト モラルタ','Artifact Moralltach'],
    snoww:['暗黒界の術師 スノウ','thumb376-031.webp','あんこくかいのじゅつしスノウ','Snoww, Unlight of Dark World'],
    broww:['暗黒界の狩人 ブラウ','broww-huntsman-of-dark-world-een-jp021.webp','あんこくかいのかりうど ブラウ','Broww, Huntsman of Dark World'],
    sangan:['クリッター','thumb376-276.webp','クリッター','Sangan'],
    pike:['水精鱗－アビスパイク','thumb376-671.webp','マーメイル アビスパイク','Mermail Abysspike'],
    gunde:['水精鱗－アビスグンデ','thumb376-667.webp','マーメイル アビスグンデ','Mermail Abyssgunde'],
    turge:['水精鱗－アビスタージ','thumb376-668.webp','マーメイル アビスタージ','Mermail Abyssturge']
  };
  const cases=[
    {
      title:'カタストルで破壊', at:'① 開始時', env:'1103・1209',
      field:'相手の《A・O・J カタストル》が自分の表側表示の《カードガンナー》を攻撃します。',
      rounds:[
        [[68],'カタストルが地属性のカードガンナーを効果で破壊します。'],
        [['gunner'],'カードガンナーの効果が墓地で発動し、自分は１枚ドローします。']
      ],
      point:'効果で破壊された場合もドローできます。この戦闘でダメージ計算は行いません。'
    },
    {
      title:'聖槍の発動を無効に', at:'②－ⅱ 計算前', env:'1103・1209',
      field:'自分のフィールドに《ナチュル・ビースト》がいる時に、相手が《禁じられた聖槍》を発動します。',
      rounds:[
        [[41,397],'ナチュル・ビーストの発動コストとして、デッキの上からウォルフを含む２枚を墓地へ送ります。聖槍の発動を無効にし、破壊します。'],
        [['wulf'],'デッキから墓地へ送られたウォルフが墓地で発動し、自身を特殊召喚します。']
      ],
      point:'発動コストとして墓地へ送った場合も発動します。攻撃の巻き戻しは起こりません。'
    },
    {
      title:'オネストに天罰',at:'③－ⅰ 計算時',env:'1103・1209',
      field:'相手の光属性モンスターとの戦闘で、相手が《オネスト》を発動します。自分のモンスターゾーンには２か所の空きがあります。',
      rounds:[
        [[139,384],'《天罰》の発動コストとして手札の《ダンディライオン》を捨て、オネストの発動を無効にします。'],
        [[304],'ダンディライオンの効果が墓地で発動し、綿毛トークン２体を守備表示で特殊召喚します。']
      ],
      point:'③－ⅰで任意に組めるチェーンは１つです。発動コストで条件を満たした誘発効果を処理してから、攻守を確定します。'
    },
    {
      title:'神智からモラルタへ',at:'④ 計算後',env:'1402',
      field:'自分の《暗黒界の狂王 ブロン》が直接攻撃で戦闘ダメージを与えました。相手の魔法＆罠ゾーンには神智、ベガルタ、モラルタだけがセットされています。',
      rounds:[
        [[212],'ブロンの効果で自分の手札のグラファを捨てます。'],
        [['grapha'],'グラファが相手の神智を対象に取り、破壊します。'],
        [['sanctum'],'相手は墓地の神智の効果で、セットしてある自分のベガルタを破壊します。'],
        [['beag'],'相手のベガルタが墓地で発動し、自身を特殊召喚します。'],
        [['beag'],'特殊召喚されたベガルタの効果でモラルタを破壊します。'],
        [['morall'],'相手のモラルタが墓地で発動し、自身を特殊召喚します。'],
        [['morall'],'特殊召喚されたモラルタの効果で、相手はブロンを破壊できます。']
      ],
      point:'３回目に発動するのは、破壊された神智の墓地での効果です。ダメージステップ中にセットしてある神智のカードの発動はできません。'
    },
    {
      title:'暗黒界３体が同時誘発',at:'⑤ 戦闘結果',env:'1103・1209',
      field:'自分の裏側守備表示の《メタモルポット》が攻撃されました。相手のフィールドには、攻撃モンスターのほかに《クリッター》がいます。',
      rounds:[
        [[88],'自分はスノウ、ブラウ、グラファを含む手札を捨てます。相手も手札を捨て、お互いに５枚ずつドローします。'],
        [['snoww','broww','grapha'],'同時に誘発した３体の強制効果を、自分が選んだ順に組みます。この例ではグラファでクリッターを破壊し、ブラウで１枚ドローし、スノウで「暗黒界」カード１枚を手札に加えます。'],
        [['sangan'],'相手のクリッターが墓地で発動し、相手は攻撃力１５００以下のモンスター１体をデッキから手札に加えます。']
      ],
      point:'クリッターの発動は、スノウの処理が終わった後です。暗黒界３体の効果を１つのチェーンに組むため、全体では３回です。'
    },
    {
      title:'リンデから狙撃兵へ',at:'⑥ 終了時',env:'1209',
      field:'自分のリンデが戦闘で破壊され、墓地へ送られました。自分の手札にグンデ、墓地にタージがあり、相手にはセットカードがあります。',
      rounds:[
        [[309],'リンデでデッキからパイクを特殊召喚します。'],
        [['pike'],'パイクの発動コストとしてグンデを捨て、デッキからレベル３の狙撃兵を手札に加えます。'],
        [['gunde'],'グンデが自分の墓地のタージを対象に取り、特殊召喚します。'],
        [['turge'],'タージの発動コストとして狙撃兵を捨て、墓地のレベル３のリンデを対象に取り、手札に戻します。'],
        [[219],'狙撃兵が相手のセットカード１枚を対象に取り、破壊します。']
      ],
      point:'４回目に狙撃兵自身を手札に戻すと、発動前に墓地から移動するため、５回目には進みません。'
    },
    {
      title:'トマトから終末の騎士へ',at:'⑥ 終了時',env:'1103・1209',
      field:'自分の《キラー・トマト》で相手の攻撃表示の《ジュラック・グアイバ》を攻撃しました。トマトが戦闘で破壊されて墓地へ送られ、両方の効果を発動します。',
      rounds:[
        [[356,274],'ターンプレイヤーのトマトがチェーン１です。逆順に処理し、相手はグアイバで「ジュラック」を特殊召喚します。最後に自分はトマトで《終末の騎士》を特殊召喚します。'],
        [['knight'],'《終末の騎士》の特殊召喚で前のチェーンの処理が終わったため、新たなチェーンで任意の誘発効果を発動できます。デッキから闇属性モンスター１体を墓地へ送ります。']
      ],
      point:'グアイバが攻撃した場合、両方の効果を発動するとチェーン１がグアイバ、チェーン２がトマトです。《終末の騎士》の特殊召喚後にグアイバの効果処理が続くため、《終末の騎士》は発動タイミングを逃します。'
    }
  ];
  const wide=n=>'０１２３４５６７８９'[n];
  const cardName=id=>cards[id]?.[0]||catalog[id].name;
  function element(tag,cls='',text=''){
    const el=document.createElement(tag);
    el.className=cls;el.textContent=text;
    return el;
  }
  function art(id){
    if(!cards[id])return tile(id);
    const frame=element('span','seqScan');
    frame.dataset.frame=damageCardFrame(cardName(id));
    const img=new Image();
    img.alt=cardName(id);img.decoding='async';img.src='./'+cards[id][1];
    frame.append(img);
    return frame;
  }
  function explain(c){
    byId('seqTitle').textContent=c.title;
    byId('seqWhen').textContent=c.at+'　／　'+c.env+'　／　計'+wide(c.rounds.length)+'回';
    byId('seqSituation').textContent=c.field;
    byId('seqPoint').textContent=c.point;
    const rounds=byId('seqRounds');
    rounds.replaceChildren();
    c.rounds.forEach(([ids,note],i)=>{
      const li=element('li');
      li.append(element('b','seqStep',wide(i+1)+'回目'+(ids.length>1?'　同じチェーン':'') ));
      ids.forEach((id,j)=>{
        const a=element('a');
        a.href='./?from=damage-step#card='+encodeURIComponent(cardName(id));
        a.addEventListener('click',leaveForCard);
        a.append(art(id),element('small','', 'チェーン'+wide(j+1)),element('span','',cardName(id)));
        li.append(a);
      });
      li.append(element('p','',note));rounds.append(li);
    });
    modal(byId('seqDialog'));
  }
  // 見出しはスクロールしても残るので、どのタイミングからも事例集を開ける。
  const headingCell=sheet.querySelector('.columns>div:last-child');
  const collection=element('a','seqCollection screen-only','その他の例');
  collection.append(element('span','','100例 ›'));
  collection.href='./damage-examples.html?v=661';
  collection.addEventListener('click',leaveForCard);
  headingCell.classList.add('seqColumn');
  const headingLabel=element('span','',headingCell.textContent.replace('解決タイミング','\n解決タイミング'));
  headingCell.replaceChildren(headingLabel,collection);
  const tomato=element('button','seqExample');
  tomato.dataset.example='7';
  tomato.dataset.phase='6';
  tomato.setAttribute('aria-haspopup','dialog');
  sheet.querySelector('.seqEnd .seqExample').before(tomato);
  for(const button of sheet.querySelectorAll('.seqExample')){
    const c=cases[Number(button.dataset.example)-1];
    button.setAttribute('aria-controls','seqDialog');
    button.setAttribute('aria-label',c.at+'　'+c.title+'　計'+wide(c.rounds.length)+'回の手順を開く');
    const heading=element('span','seqHeading',c.at.split(' ')[0]+'　'+c.title);
    heading.append(element('b','',wide(c.rounds.length)+'回 ›'));
    const row=element('span','seqTrack');
    row.setAttribute('aria-hidden','true');
    c.rounds.forEach(([ids],i)=>{
      const pile=element('span','seqPile');
      pile.style.setProperty('--offset',i/(c.rounds.length-1)-.5);
      for(const id of ids)pile.append(art(id));
      row.append(pile);
    });
    button.append(heading,row);
    button.onclick=()=>explain(c);
    const refs=c.rounds.flatMap(([ids])=>ids.map(id=>cards[id]||id));
    window.registerDamageSequence(button,c.at.split(' ')[0],c.title,refs);
  }
  byId('seqHelp').onclick=()=>modal(byId('trigger'));
})();
