'use strict';

// Original PDF coordinates. The illustration layer contains the artwork and credits only.
window.drawChart = ({box,text,cards,rows,section,heading})=>{
  const navy='#153654', crimson='#961c25';
  function block(x,y,w,h,html,pt,css=''){
    return text(x,y,w,h,html,pt,'line-height:1.23;'+css);
  }
  function label(x,y,w,h,str,bg=navy,pt=5.6){
    return block(x,y,w,h,str,pt,'background:'+bg+';color:white;border:2px solid #fff8;border-radius:8px;line-height:1.12;font-weight:800');
  }
  function caption(x,y,w,h,s,pt=5.25){
    return block(x,y,w,h,s,pt,'border:2px solid #3c5364;background:#fffef5f7;border-radius:6px');
  }
  function row(key,id,x,y,w,h,tag,bg,size=17.4,gap=1){
    label(x,y,w,h,tag,bg);
    cards(key,rows[id],x+w+1.6,y+(h-size)/2,size,gap);
  }
  const strong=t=>'<strong style="color:'+crimson+';font-weight:900">'+t+'</strong>';
  section('intro','ネクロバレーの基本',
    'お互いの「墓守」モンスターの攻撃力と守備力が500アップします。墓地のカードに効果が及ぶか、墓地からの除外が必要かを別々に確認します。',55,109,271,151);
  heading('intro',123,110,135,15);
  cards('intro',rows[0],63,135,31);
  block(60,167,37,20,'墓守の攻守<br>＋500',5.5,'color:#351d0c;background:#ffefbecf;border-radius:9px');
  block(99,128,220,35,
    strong('①　墓地のカードに及ぶ効果を無効にする')+'<br>'+
    '蘇生・回収などの発動は可能。解決時にこのカードが適用中なら、<br>'+
    '墓地のカードに及ぶ効果を無効にする。対象を取らない効果も含む。<br>'+
    '墓地で発動しただけでは無効にならない。自身だけを動かす例は緑へ。',5.73,
    'text-align:left;justify-content:flex-start;background:#fffdf3cc;border-radius:9px;padding:0 10px');
  block(99,165,220,35,
    strong('②　お互いに墓地からカードを除外できない')+'<br>'+
    '発動コスト・効果・特殊召喚の手順のいずれでも、墓地からの除外は不可。<br>'+
    '除外が必須なら発動・特殊召喚はできない。プレイヤーにかかる制限なので、<br>'+
    '《禁じられた聖槍》でモンスターを守っても墓地のカードは除外できない。',5.6,
    'text-align:left;justify-content:flex-start;background:#fffdf3cc;border-radius:9px;padding:0 10px');

  section('red','発動・特殊召喚ができない',
    '墓地からの除外が必須のコスト・効果・特殊召喚の手順です。手札や場だけで条件を満たせる場合や、そのカードの別の効果については個々の説明を確認してください。',55,275,278,103);
  heading('red',54,275,181,17);
  const red='#83283b';
  label(61,295,26,36,'発動<br>コスト',red,6.1);
  cards('red',rows[1],89,295,17.3,1.2,9,1.3);
  caption(200,313.5,75,17.5,'《暗黒界の門》はコストの例。<br>当時はフィールド魔法を併用不可。',4.32);
  row('red',2,61,333,26,18,'効果',red,14.45,1.06);
  row('red',3,61,353,26,19,'特殊召喚<br>の手順',red,17.4,1.24);
  // The two different restrictions are deliberately separated even for a single card.
  section('blue','発動できるが、解決時に無効',
    '墓地のカードを効果で移動させる場合です。効果処理前に《ネクロバレー》が破壊されるなど、解決時に適用されていなければ、この無効は適用されません。',55,400,233,161);
  heading('blue',54,400,176,16);
  const blue='#174e76';
  for(const [i,tag] of ['蘇生','手札回収','釣り上げ','デッキへ'].entries()){
    row('blue',4+2*i,61,418+20*i,26,18,tag,blue);
    row('blue',5+2*i,183,418+20*i,26,18,['装備','セット','墓地経由<br>デッキへ','墓地経由<br>特殊召喚'][i],blue);
  }
  row('blue',12,61,498,26,18,'注意',crimson);
  caption(109,498,114,18,strong('ドリル・ウォリアー')+'<br>墓地にモンスターがいなくても<br>帰還と回収がともに無効。',4.62);
  row('blue',13,61,518,26,18,'自身以外<br>も選べる',crimson);
  caption(61,538,161,17,'墓地の自身以外も選べる蘇生・回収効果は、<br>'+strong('自身を選んだ場合でも無効。'),5.35);

  section('exception','無効や除外禁止の例外',
    '①は効果を発動した場のモンスターに《禁じられた聖槍》を適用するなどして回避できます。②の除外禁止は残ります。《墓守の長》が適用されている場合は、そのコントローラーの墓地だけが①・②の影響を受けません。',307,412,78,149);
  label(312,417,68,10,'①の無効を回避','#52355a',5.7);
  cards('exception',rows[14],313,429,14.4,1,2);
  cards('exception',rows[15],349.5,429,14.4,1,2);
  block(342.5,435,8.3,16,'＋',7.6,'color:#201432');
  caption(312,460,68,14,'各効果の対象・適用条件を<br>満たす場合に限る。',4.75);
  cards('exception',rows[16],313,476,15.2,1.1);
  block(345,476,13,15.2,'＋',8);
  cards('exception',rows[17],360,476,15.2);
  block(311,492,69,11,'魔法・罠を無効化させない',5.03,'background:#fffaf3da');
  label(312,505,68,10,'①・②の両方が適用外','#52355a',5.05);
  cards('exception',rows[18],315,517,17.7);
  block(334,516,44,14,'自分の墓地<br>だけが対象外',4.87,'background:#fffaf3da');
  block(311,533,24,13,'○',10,'color:#aa1a15');
  // Visual arrows retain the two connections to the exception box in the source.
  box(255,442,51,10,'background:#3caed8;border:4px solid #153047;border-right:none');
  box(298,439,12,16,'background:#153047;clip-path:polygon(0 0,100% 50%,0 100%)');
  box(339,377,9,32,'border:4px solid #783450;background:#fa4c90;border-bottom:none');
  box(336,404,15,10,'background:#783450;clip-path:polygon(0 0,100% 0,50% 100%)');

  section('gold','墓地以外から選ぶ・処理する',
    '使える場所が複数あるときの例です。墓地のカードを選ばずに処理できるか、発動時点で必要な選択肢があるかをカードごとに確認します。',393,112,338,128);
  heading('gold',393,112,191,18);
  const gold='#73501a';
  row('gold',19,402,134,35,18,'融合関連',gold,17.3,1.4);
  caption(571,134,75,18,'墓地を使わずに<br>素材をそろえられる場合。',5.08);
  row('gold',20,649,134,22,18,'手札<br>・場',gold,17.3,1);
  row('gold',21,402,154,35,18,'手札から',gold,17.3,1.4);
  caption(589,154,57,18,'墓地からは<br>選べない。',5.4);
  row('gold',22,402,174,35,18,'場から',gold,17.3,1.4);
  row('gold',23,534,174,35,18,'一部のみ',gold,17.3,1.4);
  caption(609,174,37,18,'個別に<br>確認',5);
  row('gold',24,402,194,35,18,'デッキから',gold,17.3,1.4);
  row('gold',25,571,194,53,18,'相手墓地に<br>機械族なしの例',gold,17.3,1);
  row('gold',27,402,214,35,18,'手札・デッキ',gold,17.3,1.4);
  row('gold',26,534,214,90,18,'カオス・インフィニティ<br>デッキに出せる「機皇」が必要',gold,17.3,1);
  block(694,153,39,19,'△',14,'color:#198755');

  section('green','無効にならない・影響がない',
    'マスタールール２では、墓地の自身だけを除外以外の場所へ移す効果や、墓地の情報を参照するだけの効果などは無効になりません。各カードのコストや条件は別途満たす必要があります。',393,258,334,266);
  heading('green',393,259,193,18);
  const green='#20563b';
  label(402,294,35,37,'自身を<br>場へ<br>（効果）',green);
  cards('green',rows[28],439,294,17.9,1.45,13,1.55);
  row('green',30,402,334,35,18,'自身を場へ<br>召喚手順',green,17.3,1.25);
  row('green',31,517,334,37,18,'自身を手札へ',green,17.3,1.25);
  row('green',32,617,334,46,18,'自身をデッキへ',green,17.3);
  label(402,372,29,18,'発動・適用',green,5.05);
  cards('green',rows[33],433,372,16.45,1);
  label(651,360,64,10,'固有の例外',green,5.3);
  cards('green',rows[34],655,372,17.3,1.4);
  row('green',35,402,412,35,18,'特殊召喚<br>の手順',green);
  row('green',36,460,412,30,18,'コスト',green);
  row('green',37,402,453,32,18,'召喚条件',green);
  row('green',38,530,453,26,18,'参照のみ',green);
  for(const [id,x,w,title] of [[39,402,92,'互いの効果が共存'],[40,506,60,'墓地へ送る・戻す'],[41,574,67,'墓地以外で発動し<br>解決時に墓地にいる']]){
    label(x,476,w,16,title,green,5.5);
    const n=rows[id].length;
    cards('green',rows[id],x+(w-(n*18.4-1))/2,496,17.4);
  }
  block(693,436,33,19,'◎',14,'color:#b81c26');
  caption(548,536,172,36,strong('マスタールール２　1103・1209・1402環境')+'<br>※《ヘル・テンペスト》は当サイトの採用裁定。<br>禁止カードも比較用に掲載。現行の処理とは異なる。',5.88);
};
