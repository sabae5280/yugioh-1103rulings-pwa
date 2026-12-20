'use strict';

// Original PDF coordinates. The illustration layer contains the artwork and credits only.
window.drawChart = ({box,text,cards,rows,section,heading,group})=>{
  const themes={
    red:      ['#782138','#ffd3cf','#ffebe7ed'],
    blue:     ['#104766','#c2e5ff','#e5f4fcef'],
    gold:     ['#6c3d0c','#ffe09a','#fff0cfee'],
    green:    ['#124936','#bdeac4','#def3e1eb'],
    intro:    ['#422b15','#ffe5b9','#fff8e4dc'],
    exception:['#4b345e','#eed6f2','#fff4f9f7']
  };
  function panel(key,x,y,w,h,title,mark,titleWidth,offset=0){
    const [ink,accent,paper]=themes[key], bar=key==='exception'?13:18.5;
    const frame='border:4px solid '+ink+';border-radius:12px;box-shadow:0 5px 0 #2316164a;';
    box(x,y+bar-2,w,h-bar+2,frame+'background:'+paper);
    block(x+offset,y,titleWidth,bar,'<b>'+mark+'</b><span>'+title+'</span>',key==='exception'?6.5:8.35,
      frame+'background:'+accent+';color:'+ink+';font-weight:900;justify-content:flex-start').classList.add('topic');
    heading(key,x+offset,y,titleWidth,bar);
  }
  function greenHeading(y,w,html){
    block(402,y,w,11.4,html,6.8,
      'font-weight:900;color:#0b3c2b;justify-content:flex-start;background:#f9fff2c9;'+
      'border-left:12px solid #226947;padding-left:16px;border-radius:2px 10px 10px 2px');
  }
  function shape(cls,x,y,w,h,content){
    const el=box(x,y,w,h,'pointer-events:none');el.className=cls;
    el.setAttribute('aria-hidden','true');
    el.innerHTML='<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none">'+content+'</svg>';
  }
  function sign(cx,cy,d,stroke,shapeMarkup){
    shape('sign',cx-d/2,cy-d/2,d,d,'<g transform="scale('+d/20+')" stroke="'+stroke+'" stroke-width="2.65">'+shapeMarkup+'</g>');
  }
  function arrow(x,y,w,h,path,fill,ink){
    shape('route',x,y,w,h,'<path d="'+path+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="1.3"/>');
  }
  const navy='#153654', crimson='#961c25';
  function block(x,y,w,h,html,pt,css=''){
    return text(x,y,w,h,html,pt,'line-height:1.23;'+css);
  }
  function label(x,y,w,h,str,bg=navy,pt=5.6){
    return block(x,y,w,h,str,pt,'background:'+bg+';color:white;border-radius:9px;line-height:1.16;font-weight:800');
  }
  function caption(x,y,w,h,s,pt=5.25){
    return block(x,y,w,h,s,pt,'color:#211e23;border:2px solid #382c2d77;background:#fffff8f7;border-radius:8px');
  }
  const rowNames={
    2:'効果処理で墓地から除外',9:'墓地を経由してデッキへ',11:'墓地を経由して特殊召喚',
    12:'《ドリル・ウォリアー》の帰還',13:'自身以外も選べる蘇生・回収',
    23:'一部の処理のみ行う',25:'相手の墓地に機械族がいない場合',26:'《カオス・インフィニティ》と「機皇」',
    30:'自身を場へ（召喚手順）',35:'召喚手順でデッキに戻す',36:'コストでデッキに戻す'
  };
  function row(key,id,x,y,w,h,tag,bg,size=17.4,gap=1){
    group(label(x,y,w,h,tag,bg),key,[id],rowNames[id]);
    cards(key,rows[id],x+w+1.6,y+(h-size)/2,size,gap);
  }
  const strong=t=>'<strong style="color:'+crimson+';font-weight:900">'+t+'</strong>';
  section('intro','ネクロバレーの基本',
    'お互いの「墓守」モンスターの攻撃力と守備力が500アップします。墓地のカードに効果が及ぶか、墓地からの除外が必要かを別々に確認します。',55,109,271,151);
  panel('intro',55,108.5,270,151.8,'教えて司令官！ ネクロバレーってなに？','？',208,46);
  cards('intro',rows[0],63,135,31);
  block(60,167,37,20,'墓守の攻守<br>＋500',5.5,'color:#351d0c;background:#ffefbecf;border-radius:9px');
  block(99,129,220,34,
    '<b style="color:#104766">①　墓地のカードに及ぶ効果を無効にする</b>'+'<br>'+
    '蘇生・回収などの発動は可能。解決時にこのカードが適用中なら、<br>'+
    '墓地のカードに及ぶ効果を無効にする。対象を取らない効果も含む。<br>'+
    '墓地で発動しただけでは無効にならない。自身だけを動かす例は緑へ。',5.94,
    'text-align:left;justify-content:flex-start;background:#fffffcf2;border-left:10px solid #186092;border-radius:8px;padding:0 10px');
  block(99,165,220,35,
    strong('②　お互いに墓地からカードを除外できない')+'<br>'+
    '発動コスト・効果・特殊召喚の手順のいずれでも、墓地からの除外は不可。<br>'+
    '除外が必須なら発動・特殊召喚はできない。プレイヤーにかかる制限なので、<br>'+
    '《禁じられた聖槍》でモンスターを守っても墓地のカードは除外できない。',5.68,
    'text-align:left;justify-content:flex-start;background:#fffffcf2;border-left:10px solid #a52f44;border-radius:8px;padding:0 10px');

  section('red','発動・特殊召喚ができない',
    '墓地からの除外が必須のコスト・効果・特殊召喚の手順です。手札や場だけで条件を満たせる場合や、そのカードの別の効果については個々の説明を確認してください。',55,273,312,104);
  panel('red',55,273.5,280,103,'発動・特殊召喚ができない','×',156);
  const red='#83283b';
  group(label(61,295,26,36,'発動<br>コスト',red,6.1),'red',[1]);
  cards('red',rows[1],89,295,17.3,1.2,9,1.3);
  caption(200,313.5,75,17.5,'《暗黒界の門》はコストの例。<br>当時は場にフィールド魔法１枚。',4.65);
  row('red',2,61,333,26,18,'効果',red,14.1,1.04);
  row('red',3,61,353,26,19,'特殊召喚<br>の手順',red,17.4,1.05);
  // The two different restrictions are deliberately separated even for a single card.
  section('blue','発動できるが、解決時に無効',
    '墓地のカードを効果で移動させる場合です。効果処理前に《ネクロバレー》が破壊されるなど、解決時に適用されていなければ、この無効は適用されません。',55,397,263,165);
  panel('blue',55,397.5,230,164,'発動できるが、効果処理時に無効','×',181);
  const blue='#174e76';
  for(const [i,tag] of ['蘇生','手札回収','釣り上げ','デッキへ'].entries()){
    row('blue',4+2*i,61,418+20*i,26,18,tag,blue);
    row('blue',5+2*i,183,418+20*i,26,18,['装備','セット','墓地経由<br>デッキへ','墓地経由<br>特殊召喚'][i],blue);
  }
  row('blue',12,61,498,26,18,'注意',crimson);
  caption(109,498,114,18,strong('ドリル・ウォリアー')+'<br>墓地にモンスターがいなくても<br>帰還と回収がともに無効。',4.62);
  row('blue',13,61,518,26,18,'自身以外<br>も選べる',crimson);
  caption(68,538,154,17,'墓地の自身以外も選べる蘇生・回収効果は、<br>'+strong('自身を選んだ場合でも無効。'),5.35);

  section('exception','無効や除外禁止の例外',
    '①は効果を発動した場のモンスターに《禁じられた聖槍》を適用するなどして回避できます。②の除外禁止は残ります。《墓守の長》が適用されている場合は、そのコントローラーの墓地だけが①・②の影響を受けません。',307,412,78,149);
  panel('exception',305,411,80,150.5,'例外','○',80);
  group(label(309,426,72,9,'①の無効を回避','#52355a',5.55),'exception',[14,15,16,17]);
  cards('exception',rows[14],310,437,14.5,1,2);
  cards('exception',rows[15],350,437,14.5,1,2);
  block(341,443,8,17,'＋',7.5,'color:#382548');
  block(308,467.8,74,9,'対象・適用条件を満たす場合',5.04);
  cards('exception',rows[16],311,478,15.2,1.1);
  block(344,478,12,15.2,'＋',8);
  cards('exception',rows[17],361,478,15.2);
  block(309,493.5,72,10,'魔法・罠の効果を無効にさせない',4.75);
  group(label(309,505,72,10,'①・②の両方が適用外','#52355a',5.4),'exception',[18]);
  cards('exception',rows[18],313,517,15.8);
  block(330,516,35,14,'自分の墓地<br>だけが対象外',5.15);
  // Each shaft and arrowhead share a single stroke and fill, including in print.
  arrow(256,437,48,18,'M1 4.2H34V1L47 9 34 17V13.8H1Z','#49c5ef','#143f59');
  arrow(344,375,20,35,'M5 1H15V21H19L10 34 1 21H5Z','#fa6981','#671d31');

  section('gold','墓地以外から選ぶ・処理する',
    '使える場所が複数あるときの例です。墓地のカードを選ばずに処理できるか、発動時点で必要な選択肢があるかをカードごとに確認します。',393,112,363,128);
  panel('gold',394,112,332,126,'墓地を使わずに処理できる場合','△',194);
  const gold='#73501a';
  row('gold',19,402,134,35,18,'融合関連',gold,17.3,1.4);
  caption(571,134,75,18,'墓地を使わずに<br>素材をそろえられる場合。',5.08);
  row('gold',20,649,134,22,18,'手札<br>・場',gold,16,1);
  row('gold',21,402,154,35,18,'手札から',gold,17.3,1.4);
  caption(589,154,57,18,'墓地からは<br>選べない。',5.4);
  row('gold',22,402,174,35,18,'場から',gold,17.3,1.4);
  row('gold',23,534,174,35,18,'一部のみ',gold,17.3,1.4);
  caption(609,174,37,18,'個別に<br>確認',5);
  row('gold',24,402,194,35,18,'デッキから',gold,17.3,1.4);
  row('gold',25,571,194,53,18,'相手墓地に<br>機械族なしの例',gold,17.3,1);
  row('gold',27,402,214,35,18,'手札・デッキ',gold,17.3,1.4);
  row('gold',26,534,214,90,18,'カオス・インフィニティ<br>デッキに出せる「機皇」が必要',gold,17.3,1);


  section('green','無効にならない・影響がない',
    'マスタールール２では、墓地の自身だけを除外以外の場所へ移す効果や、墓地の情報を参照するだけの効果などは無効になりません。各カードのコストや条件は別途満たす必要があります。',393,257,357,267);
  panel('green',394,257.5,332,263.5,'無効にならない・影響がない','◎',167);
  greenHeading(280,294,'墓地の自身だけを移動させる効果・召喚手順（除外を除く）');
  greenHeading(357,199,'墓地で発動しても、墓地のカードには影響しない');
  greenHeading(397,260,'コスト・特殊召喚の手順で墓地のカードをデッキへ戻す');
  greenHeading(437,235,'墓地の枚数・種類やカードの情報を参照するだけ');
  const green='#20563b';
  group(label(402,294,35,37,'自身を<br>場へ<br>（効果）',green),'green',[28]);
  cards('green',rows[28],439,294,17.9,1.45,13,1.55);
  row('green',30,402,334,35,18,'自身を場へ<br>召喚手順',green,17.3,1.25);
  row('green',31,517,334,37,18,'自身を手札へ',green,17.3,1.25);
  row('green',32,617,334,46,18,'自身をデッキへ',green,17.3);
  group(label(402,372,29,18,'発動・適用',green,5.05),'green',[33],'墓地で発動・適用し、墓地のカードに影響しない');
  cards('green',rows[33],433,372,16.45,1);
  group(label(651,360,64,10,'固有の例外',green,5.3),'green',[34]);
  cards('green',rows[34],655,372,17.3,1.4);
  row('green',35,402,412,35,18,'特殊召喚<br>の手順',green);
  row('green',36,460,412,30,18,'コスト',green);
  row('green',37,402,452,32,18,'召喚条件',green);
  row('green',38,530,452,26,18,'参照のみ',green);
  for(const [id,x,w,title] of [[39,402,92,'互いの効果が共存'],[40,506,60,'墓地へ送る・戻す'],[41,574,67,'墓地以外で発動し<br>解決時に墓地にいる']]){
    group(label(x,476,w,16,title,green,5.5),'green',[id]);
    const n=rows[id].length;
    cards('green',rows[id],x+(w-(n*18.4-1))/2,496,17.4);
  }
  // Signs are separate from the original transparent character illustrations.
  const cross='<path d="M3.5 3.5L16.5 16.5M3.5 16.5L16.5 3.5"/>';
  sign(332.6,305.5,15.4,'#8b2540',cross);
  sign(282.9,488.1,15.4,'#0a547e',cross);
  sign(715.6,162.8,15.5,'#945300','<path d="M10 2L18 17H2Z"/>');
  sign(719.6,446,15.8,'#116340','<circle cx="10" cy="10" r="8.5" stroke-width="2"/><circle cx="10" cy="10" r="4.6" stroke-width="2"/>');
  sign(327,543.6,10.3,'#703b7a','<circle cx="10" cy="10" r="8.4"/>');
  caption(548,536,172,36,strong('マスタールール２　1103・1209・1402環境')+'<br>※《ヘル・テンペスト》は当サイトの採用裁定。<br>禁止カードも比較用に掲載。現行の処理とは異なる。',5.88);
};
