globalThis.statLibrary=[{"i":0,"name":"アーカナイト・マジシャン","type":"monster","env":["1103"],"hint":"攻＋魔力カウンターの数 × 1000","op":"add","n":1000,"own":true,"counter":true,"fields":[["魔力カウンターの数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":1,"name":"アーマーカッパー","type":"monster","env":["1402"],"hint":"自身の攻撃力または守備力＋1000","op":"axis","n":1000,"self":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":3,"name":"アームズ・エイド","type":"monster","env":["1103"],"hint":"装備モンスターの攻＋1000","op":"legacy","n":0,"legacy":"arms","phase":false,"fixed":false},{"i":5,"name":"Ａ・ジェネクス・アクセル","type":"monster","env":["1103","1209","1402"],"hint":"特殊召喚したモンスターの攻撃力を倍に","op":"double","n":0,"turn":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":7,"name":"Ａ・ジェネクス・バードマン","type":"monster","env":["1103"],"hint":"風属性を戻して特殊召喚、攻＋500","op":"add","n":500,"self":true,"personal":true,"phase":false,"fixed":false,"granted":true},{"i":9,"name":"アビスケイル－クラーケン","type":"spell","env":["1209"],"hint":"水精鱗の攻＋400","op":"add","n":400,"equip":true,"phase":false,"fixed":false},{"i":10,"name":"アビスケイル－ケートス","type":"spell","env":["1209"],"hint":"水精鱗の攻＋800","op":"add","n":800,"equip":true,"phase":false,"fixed":false},{"i":11,"name":"アビスケイル－ミヅチ","type":"spell","env":["1402"],"hint":"水精鱗の攻＋800","op":"add","n":800,"equip":true,"phase":false,"fixed":false},{"i":12,"name":"アマゾネス訓練生","type":"monster","env":["1103","1209","1402"],"hint":"戦闘破壊に成功、攻＋200","op":"add","n":200,"self":true,"personal":true,"phase":false,"fixed":false},{"i":13,"name":"アマゾネスの里","type":"spell","env":["1103","1209","1402"],"hint":"アマゾネスの攻＋200","op":"add","n":200,"aura":true,"phase":false,"fixed":false},{"i":16,"name":"暗黒界の門","type":"spell","env":["1103"],"hint":"悪魔族の攻守＋300","op":"add","n":300,"aura":true,"both":true,"phase":false,"fixed":false},{"i":18,"name":"Ｅ－ＨＥＲＯ ダーク・ガイア","type":"monster","env":["1103","1209","1402"],"hint":"悪魔族と岩石族の元々の攻撃力の合計","op":"material","n":1,"self":true,"original":true,"fields":[["悪魔族の元々の攻撃力",2500,0,999999],["岩石族の元々の攻撃力",3000,0,999999]],"personal":true,"phase":false,"fixed":true},{"i":19,"name":"一族の結束","type":"spell","env":["1103","1209","1402"],"hint":"墓地の１種族と同じ種族の攻＋800","op":"legacy","n":0,"legacy":"solidarity","phase":false,"fixed":false},{"i":20,"name":"甲虫装機 エクサスタッグ","type":"monster","env":["1209"],"hint":"装備したモンスターの攻守の半分ずつアップ","op":"pairHalf","n":0,"own":true,"both":true,"fields":[["装備したモンスターの攻撃力",1800,0,999999],["装備したモンスターの守備力",1200,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":21,"name":"甲虫装機 エクサビートル","type":"monster","env":["1209"],"hint":"装備したモンスターの攻守の半分ずつアップ","op":"pairHalf","n":0,"own":true,"both":true,"fields":[["装備したモンスターの攻撃力",1800,0,999999],["装備したモンスターの守備力",1200,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":22,"name":"甲虫装機 ギガウィービル","type":"monster","env":["1209"],"hint":"装備先の元々の守備力を2600に","op":"orig","n":2600,"original":true,"equip":true,"defOnly":true,"phase":false,"fixed":true},{"i":380,"name":"甲虫装機 ギガマンティス","type":"monster","env":["1209"],"hint":"装備先の元々の攻撃力を2400に","op":"orig","n":2400,"original":true,"equip":true,"phase":false,"fixed":true},{"i":23,"name":"甲虫装機 グルフ","type":"monster","env":["1209"],"hint":"装備先の攻＋500、守＋100","op":"gearPair","n":500,"equip":true,"both":true,"other":100,"phase":false,"fixed":false},{"i":24,"name":"甲虫装機の魔剣 ゼクトキャリバー","type":"spell","env":["1209"],"hint":"甲虫装機の攻守＋800","op":"add","n":800,"equip":true,"both":true,"phase":false,"fixed":false},{"i":25,"name":"甲虫装機 ホーネット","type":"monster","env":["1209"],"hint":"装備先の攻＋500、守＋200","op":"gearPair","n":500,"equip":true,"both":true,"other":200,"phase":false,"fixed":false},{"i":27,"name":"ヴァイロン・プリズム","type":"monster","env":["1103","1209","1402"],"hint":"装備先が戦闘するダメージステップ中のみ＋1000","op":"prism","n":1000,"equip":true,"phase":true,"fixed":false},{"i":28,"name":"ヴァンパイア帝国","type":"spell","env":["1402"],"hint":"アンデット族は計算時のみ＋500","op":"empire","n":500,"aura":true,"phase":true,"fixed":false},{"i":29,"name":"V・HERO アドレイション","type":"monster","env":["1103"],"hint":"選んだ自分のモンスターの攻撃力分、相手の攻守ダウン","op":"add","n":-1,"fieldMonster":true,"turn":true,"both":true,"fields":[["選んだ自分のモンスターの攻撃力",1800,0,999999]],"phase":false,"fixed":false},{"i":30,"name":"ヴェノム・スワンプ","type":"spell","env":["1103"],"hint":"攻−ヴェノムカウンター数 × 500","op":"add","n":-500,"aura":true,"fields":[["ヴェノムカウンター数",1,0,99]],"phase":false,"fixed":false},{"i":31,"name":"ヴェルズ・サラマンドラ","type":"monster","env":["1209"],"hint":"相手のエンドフェイズまで攻＋300（１ターンに２度）","op":"add","n":300,"self":true,"next":true,"twice":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":32,"name":"ヴェルズ・サンダーバード","type":"monster","env":["1209"],"hint":"除外後に帰還、攻＋300","op":"add","n":300,"self":true,"personal":true,"phase":false,"fixed":false,"granted":true},{"i":34,"name":"海","type":"spell","env":["1103","1209","1402"],"hint":"種族によって攻守が200アップ／ダウン","op":"sea","n":200,"aura":true,"both":true,"phase":false,"fixed":false},{"i":35,"name":"エーリアン・ウォリアー","type":"monster","env":["1103","1209","1402"],"hint":"エーリアンとの計算時、Ａカウンター１つごとに攻守−300","op":"alien","n":-300,"aura":true,"fieldMonster":true,"both":true,"fields":[["Ａカウンターの数",1,0,99]],"phase":true,"fixed":false},{"i":36,"name":"エーリアン・キッズ","type":"monster","env":["1103","1209","1402"],"hint":"エーリアンとの計算時、Ａカウンター１つごとに攻守−300","op":"alien","n":-300,"aura":true,"fieldMonster":true,"both":true,"fields":[["Ａカウンターの数",1,0,99]],"phase":true,"fixed":false},{"i":37,"name":"エーリアン・グレイ","type":"monster","env":["1103","1209","1402"],"hint":"エーリアンとの計算時、Ａカウンター１つごとに攻守−300","op":"alien","n":-300,"aura":true,"fieldMonster":true,"both":true,"fields":[["Ａカウンターの数",1,0,99]],"phase":true,"fixed":false},{"i":39,"name":"エーリアン・テレパス","type":"monster","env":["1103","1209","1402"],"hint":"エーリアンとの計算時、Ａカウンター１つごとに攻守−300","op":"alien","n":-300,"aura":true,"fieldMonster":true,"both":true,"fields":[["Ａカウンターの数",1,0,99]],"phase":true,"fixed":false},{"i":40,"name":"エーリアン・リベンジャー","type":"monster","env":["1103","1209","1402"],"hint":"エーリアンとの計算時、Ａカウンター１つごとに攻守−300","op":"alien","n":-300,"aura":true,"fieldMonster":true,"both":true,"fields":[["Ａカウンターの数",1,0,99]],"phase":true,"fixed":false},{"i":42,"name":"X－セイバー ガラハド","type":"monster","env":["1103","1209","1402"],"hint":"攻撃時＋300、攻撃を受けると−500（対モンスター）","op":"auto","n":0,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":43,"name":"E・HERO アブソルートZero","type":"monster","env":["1103"],"hint":"攻＋自身と同名以外の場の水属性の数 × 500","op":"add","n":500,"own":true,"fields":[["自身と同名以外の場の水属性の数",1,0,9]],"personal":true,"phase":false,"fixed":false},{"i":44,"name":"Ｅ・ＨＥＲＯ エスクリダオ","type":"monster","env":["1103"],"hint":"攻＋自分の墓地の「E・HERO」の数 × 100","op":"add","n":100,"own":true,"fields":[["自分の墓地の「E・HERO」の数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":45,"name":"E・HERO ガイア","type":"monster","env":["1103"],"hint":"相手の攻撃力を半減し、自身はその数値分アップ","op":"drainAtk","n":0,"mixed":true,"group":true,"turn":true,"personal":true,"table":true,"phase":false,"fixed":true,"splitEffect":true},{"i":46,"name":"E・HERO Great TORNADO","type":"monster","env":["1103"],"hint":"相手の攻守を半分に固定","op":"half","n":0,"fieldMonster":true,"both":true,"table":true,"phase":false,"fixed":true},{"i":47,"name":"E・HERO The シャイニング","type":"monster","env":["1103"],"hint":"攻＋除外中の自分の「E・HERO」の数 × 300","op":"add","n":300,"own":true,"fields":[["除外中の自分の「E・HERO」の数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":49,"name":"天空勇士ネオパーシアス","type":"monster","env":["1103","1209","1402"],"hint":"《天空の聖域》があり自分が上なら攻守＋LP差","op":"life","n":1,"own":true,"both":true,"fields":[["自分のLP",8000,0,999999],["相手のLP",6000,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":50,"name":"エンシェント・ゴッド・フレムベル","type":"monster","env":["1103"],"hint":"攻＋この効果で除外した枚数 × 200","op":"add","n":200,"self":true,"fields":[["この効果で除外した枚数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":51,"name":"エンシェント・ホーリー・ワイバーン","type":"monster","env":["1103"],"hint":"自分と相手のLP差分だけ攻を増減","op":"life","n":1,"own":true,"fields":[["自分のLP",8000,0,999999],["相手のLP",6000,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":53,"name":"炎舞－「玉衝」","type":"spell","env":["1402"],"hint":"獣戦士族の攻＋100","op":"add","n":100,"aura":true,"phase":false,"fixed":false},{"i":54,"name":"炎舞－「天璣」","type":"spell","env":["1209"],"hint":"獣戦士族の攻＋100","op":"legacy","n":0,"legacy":"tenki","phase":false,"fixed":false},{"i":55,"name":"炎舞－「天権」","type":"trap","env":["1209"],"hint":"獣戦士族の攻＋300","op":"add","n":300,"aura":true,"phase":false,"fixed":false},{"i":56,"name":"炎舞－「天枢」","type":"spell","env":["1209"],"hint":"獣戦士族の攻＋100","op":"add","n":100,"aura":true,"phase":false,"fixed":false},{"i":57,"name":"炎舞－「天璇」","type":"trap","env":["1209"],"hint":"対象に＋700、表側でいる間は獣戦士族に＋300","op":"tensen","n":300,"aura":true,"phase":false,"fixed":false,"cases":[{"question":"このカードの効果で攻撃力が７００アップしているモンスターに《収縮》を発動した場合、攻撃力はどうなりますか？","answers":[{"environments":["1209"],"answer":"７００アップする効果は打ち消されます。このカードがフィールドに表側表示で存在し続けている場合、３００アップする効果は再計算します。\n\n《暗炎星－ユウシ》の場合\n１６００÷２＋３００＝１１００"},{"environments":["1402"],"answer":"元々の攻撃力を半分にした後、７００アップする効果を再計算します。このカードがフィールドに表側表示で存在し続けている場合、３００アップする効果も加えます。\n\n《暗炎星－ユウシ》の場合\n１６００÷２＋７００＋３００＝１８００"}]}]},{"i":58,"name":"炎舞－「揺光」","type":"spell","env":["1402"],"hint":"獣戦士族の攻＋100","op":"add","n":100,"aura":true,"phase":false,"fixed":false},{"i":61,"name":"王家の眠る谷-ネクロバレー","type":"spell","env":["1103"],"hint":"墓守の攻守＋500","op":"legacy","n":0,"legacy":"valley","phase":false,"fixed":false},{"i":64,"name":"先史遺産－ピラミッド・アイ・タブレット","type":"spell","env":["1209","1402"],"hint":"先史遺産の攻＋800","op":"add","n":800,"aura":true,"phase":false,"fixed":false},{"i":65,"name":"おジャマ・カントリー","type":"spell","env":["1103","1209","1402"],"hint":"おジャマがいる間、元々の攻守を交換","op":"flipBase","n":0,"aura":true,"original":true,"both":true,"phase":false,"fixed":true},{"i":67,"name":"お注射天使リリー","type":"monster","env":["1103","1209","1402"],"hint":"2000 LPを払い、計算時のみ攻＋3000","op":"add","n":3000,"self":true,"calc":true,"onceBattle":true,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":69,"name":"オネスト","type":"monster","env":["1103"],"hint":"光属性の攻＋戦闘相手の攻撃力","op":"legacy","n":0,"legacy":"honest","phase":true,"fixed":false,"dsUse":true,"duel":true},{"i":70,"name":"オレイカルコスの結界","type":"spell","env":["1209","1402"],"hint":"自分の場の攻＋500","op":"add","n":500,"aura":true,"phase":false,"fixed":false},{"i":71,"name":"ガーディアン・エアトス","type":"monster","env":["1103","1209","1402"],"hint":"攻＋この効果で除外したモンスター数 × 500","op":"add","n":500,"self":true,"turn":true,"fields":[["この効果で除外したモンスター数",2,1,3]],"personal":true,"phase":false,"fixed":false},{"i":72,"name":"カードガード","type":"monster","env":["1103","1209","1402"],"hint":"攻＋ガードカウンターの数 × 300","op":"add","n":300,"own":true,"counter":true,"fields":[["ガードカウンターの数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":73,"name":"カードガンナー","type":"monster","env":["1103"],"hint":"自身の攻＋墓地へ送った枚数×500","op":"legacy","n":0,"legacy":"gunner","personal":true,"phase":false,"fixed":false,"cases":[]},{"i":74,"name":"ガード・ヘッジ","type":"monster","env":["1103"],"hint":"ダメージ計算時に攻撃力を半分にする","op":"half","n":0,"turn":true,"at3":true,"duel":true,"table":true,"phase":true,"fixed":true},{"i":76,"name":"海皇の突撃兵","type":"monster","env":["1209"],"hint":"他の魚族・海竜族・水族がいる時、攻＋800","op":"add","n":800,"own":true,"personal":true,"phase":false,"fixed":false},{"i":77,"name":"海皇龍ポセイドラ","type":"monster","env":["1209"],"hint":"攻−手札に戻した魔法・罠の数 × 300","op":"add","n":-300,"fieldMonster":true,"group":true,"fields":[["手札に戻した魔法・罠の数",3,3,12]],"phase":false,"fixed":false},{"i":78,"name":"鎧黒竜－サイバー・ダーク・ドラゴン","type":"monster","env":["1103"],"hint":"装備した攻撃力＋墓地のモンスター数×100","op":"cyber","n":1,"own":true,"fields":[["装備したモンスターの攻撃力（なしなら０）",1800,0,999999],["自分の墓地のモンスター数",3,0,99]],"personal":true,"phase":false,"fixed":false},{"i":80,"name":"CNo.102 光堕天使ノーブル・デーモン","type":"monster","env":["1402"],"hint":"攻撃力を０にする・効果無効","op":"set","n":0,"suppress":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":84,"name":"CNo.39 希望皇ホープレイ","type":"monster","env":["1209"],"hint":"LP1000以下で自身＋500／相手−1000","op":"split","n":500,"group":true,"turn":true,"mixed":true,"other":-1000,"personal":true,"phase":false,"fixed":false,"splitEffect":true},{"i":86,"name":"ガガガガール","type":"monster","env":["1209","1402"],"hint":"攻撃力を０にする","op":"set","n":0,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":87,"name":"ガガガガンマン","type":"monster","env":["1209"],"hint":"攻撃表示の効果を発動後、攻撃時に自身＋1000／相手−500","op":"gunman","n":1000,"turn":true,"mixed":true,"personal":true,"damage":true,"phase":true,"fixed":false,"limit":true},{"i":88,"name":"霞鳥クラウソラス","type":"monster","env":["1402"],"hint":"攻撃力を０にする・効果無効","op":"set","n":0,"turn":true,"suppress":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":89,"name":"ガチガチガンテツ","type":"monster","env":["1103"],"hint":"攻守＋エクシーズ素材数×200","op":"legacy","n":0,"legacy":"gachi","phase":false,"fixed":false},{"i":90,"name":"可変機獣 ガンナードラゴン","type":"monster","env":["1103","1209","1402"],"hint":"自身の方法で出した時、元々の攻守を半分に","op":"origHalf","n":0,"self":true,"both":true,"original":true,"personal":true,"phase":false,"fixed":true},{"i":92,"name":"カラクリ守衛 参壱参","type":"monster","env":["1103"],"hint":"戦闘ダメージを受けた時、カラクリの攻守＋800","op":"add","n":800,"fieldMonster":true,"turn":true,"group":true,"both":true,"phase":false,"fixed":false},{"i":93,"name":"ギアギアーセナル","type":"monster","env":["1209"],"hint":"攻＋自分の場のギアギアの数 × 200","op":"add","n":200,"own":true,"fields":[["自分の場のギアギアの数",1,1,5]],"personal":true,"phase":false,"fixed":false},{"i":95,"name":"ギガンテック・ファイター","type":"monster","env":["1103"],"hint":"攻＋両方の墓地の戦士族の数 × 100","op":"add","n":100,"own":true,"fields":[["両方の墓地の戦士族の数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":96,"name":"輝光子パラディオス","type":"monster","env":["1209"],"hint":"攻撃力を０にする・効果無効","op":"set","n":0,"suppress":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":97,"name":"機皇帝ワイゼル∞","type":"monster","env":["1103","1209","1402"],"hint":"装備したシンクロモンスターの攻撃力の合計分アップ","op":"add","n":1,"own":true,"fields":[["装備したシンクロの合計攻撃力",2500,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":98,"name":"機皇兵グランエル・アイン","type":"monster","env":["1103","1209","1402"],"hint":"他の機皇１体につき＋100／相手の攻撃力を半減","op":"granel","n":100,"mixed":true,"personal":true,"table":true,"phase":false,"fixed":true},{"i":99,"name":"機皇兵スキエル・アイン","type":"monster","env":["1103","1209","1402"],"hint":"攻＋他の機皇の数 × 200","op":"add","n":200,"own":true,"fields":[["他の機皇の数",1,0,9]],"personal":true,"phase":false,"fixed":false},{"i":100,"name":"奇跡の代行者 ジュピター","type":"monster","env":["1103"],"hint":"選択した天使族・光属性の攻＋800","op":"add","n":800,"fieldMonster":true,"turn":true,"phase":false,"fixed":false},{"i":101,"name":"機動要犀 トリケライナー","type":"monster","env":["1402"],"hint":"自身の方法で特殊召喚。自身以外の効果を受けず、スタンバイごとに守−500","op":"immune","n":-500,"own":true,"defOnly":true,"fields":[["経過したスタンバイフェイズの回数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":102,"name":"キメラテック・フォートレス・ドラゴン","type":"monster","env":["1103"],"hint":"融合素材数×1000が元々の攻撃力","op":"legacy","n":0,"legacy":null,"personal":true,"phase":false,"fixed":true},{"i":103,"name":"銀河眼の光子竜","type":"monster","env":["1103"],"hint":"攻＋除外時の相手の素材数 × 500","op":"add","n":500,"self":true,"fields":[["除外時の相手の素材数",2,0,99]],"personal":true,"phase":false,"fixed":false,"granted":true},{"i":104,"name":"銀河零式","type":"spell","env":["1209"],"hint":"装備が外れた時に攻撃力を０にする","op":"set","n":0,"table":true,"phase":false,"fixed":true},{"i":105,"name":"銀河騎士","type":"monster","env":["1209","1402"],"hint":"リリースなしで召喚、攻−1000","op":"add","n":-1000,"self":true,"turn":true,"personal":true,"phase":false,"fixed":false},{"i":106,"name":"究極時械神セフィロン","type":"monster","env":["1103","1209","1402"],"hint":"特殊召喚した天使族の攻撃力を4000にして無効","op":"set","n":4000,"suppress":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":107,"name":"究極封印神エクゾディオス","type":"monster","env":["1103"],"hint":"攻＋自分の墓地の通常モンスター数 × 1000","op":"add","n":1000,"own":true,"fields":[["自分の墓地の通常モンスター数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":108,"name":"究極宝玉神 レインボー・ドラゴン","type":"monster","env":["1103","1209","1402"],"hint":"攻＋墓地へ送った宝玉獣の数 × 1000","op":"add","n":1000,"self":true,"fields":[["墓地へ送った宝玉獣の数",2,1,5]],"personal":true,"phase":false,"fixed":false},{"i":109,"name":"強化蘇生","type":"trap","env":["1402"],"hint":"蘇生したモンスターの攻守＋100","op":"add","n":100,"aura":true,"both":true,"phase":false,"fixed":false},{"i":110,"name":"強者の苦痛","type":"spell","env":["1103"],"hint":"攻−対象のレベル × 100","op":"add","n":-100,"aura":true,"fields":[["対象のレベル",4,0,12]],"phase":false,"fixed":false},{"i":111,"name":"巨大化","type":"spell","env":["1103","1209","1402"],"hint":"ライフポイントに応じて元々の攻撃力の倍・半分","op":"legacy","n":0,"legacy":"mega","phase":false,"fixed":true,"cases":[]},{"i":114,"name":"禁じられた聖衣","type":"spell","env":["1209"],"hint":"攻撃力−600","op":"add","n":-600,"turn":true,"phase":false,"fixed":false},{"i":115,"name":"禁じられた聖槍","type":"spell","env":["1103"],"hint":"攻−800・他の魔法・罠を受けない","op":"legacy","n":0,"legacy":"lance","phase":false,"fixed":false},{"i":117,"name":"禁じられた聖杯","type":"spell","env":["1103"],"hint":"攻＋400・効果無効","op":"legacy","n":0,"legacy":"chalice","phase":false,"fixed":false,"cases":[{"question":"《禁じられた聖杯》の効果が適用されている《ジェネティック・ワーウルフ》に《収縮》を発動した場合、攻撃力はいくつになりますか？","answers":[{"environments":["1103","1209"],"answer":"１０００になります。《収縮》によって《禁じられた聖杯》の４００アップは打ち消され、元々の攻撃力２０００の半分になります。"},{"environments":["1402"],"answer":"１４００になります。元々の攻撃力２０００の半分である１０００に、《禁じられた聖杯》の４００アップを加えます。"}]}]},{"i":118,"name":"銀幕の鏡壁","type":"trap","env":["1103","1209","1402"],"hint":"攻撃したモンスターの攻撃力を最後に半減","op":"legacy","n":0,"legacy":"mirror","phase":false,"fixed":true},{"i":119,"name":"空炎星－サイチョウ","type":"monster","env":["1402"],"hint":"計算時のみ墓地へ送った炎星の元々の攻撃力分アップ","op":"add","n":1,"calc":true,"fieldMonster":true,"duel":true,"fields":[["墓地へ送った炎星の元々の攻撃力",1600,0,999999]],"phase":true,"fixed":false},{"i":120,"name":"剣闘獣の底力","type":"spell","env":["1103","1209","1402"],"hint":"剣闘獣の攻＋500","op":"add","n":500,"turn":true,"phase":false,"fixed":false},{"i":121,"name":"剣闘獣ホプロムス","type":"monster","env":["1103","1209","1402"],"hint":"剣闘獣の効果で特殊召喚、元々の守2400","op":"orig","n":2400,"own":true,"original":true,"defOnly":true,"personal":true,"phase":false,"fixed":true},{"i":122,"name":"剣闘獣ラクエル","type":"monster","env":["1103","1209","1402"],"hint":"剣闘獣の効果で特殊召喚、元々の攻2100","op":"orig","n":2100,"own":true,"original":true,"personal":true,"phase":false,"fixed":true},{"i":124,"name":"クルセイダー・オブ・エンディミオン","type":"monster","env":["1103"],"hint":"カウンターを置いた時、攻＋600","op":"add","n":600,"self":true,"turn":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":126,"name":"クローザー・フォレスト","type":"spell","env":["1103"],"hint":"攻＋自分の墓地のモンスター数 × 100","op":"add","n":100,"aura":true,"fields":[["自分の墓地のモンスター数",3,0,99]],"phase":false,"fixed":false},{"i":127,"name":"血涙のオーガ","type":"monster","env":["1103","1209","1402"],"hint":"１回目に直接攻撃したモンスターの攻守にする","op":"pairSet","n":0,"self":true,"both":true,"fields":[["先に直接攻撃したモンスターの攻撃力",1800,0,999999],["先に直接攻撃したモンスターの守備力",1200,0,999999]],"personal":true,"phase":false,"fixed":true},{"i":128,"name":"幻獣機テザーウルフ","type":"monster","env":["1402"],"hint":"トークンを１体リリース、攻＋800","op":"add","n":800,"self":true,"turn":true,"dsUse":true,"onceBattle":true,"duel":true,"personal":true,"damage":true,"phase":true,"fixed":false,"limit":true},{"i":130,"name":"幻獣の角","type":"trap","env":["1103"],"hint":"獣族・獣戦士族の攻＋800","op":"add","n":800,"equip":true,"phase":false,"fixed":false},{"i":131,"name":"弦魔人ムズムズリズム","type":"monster","env":["1209","1402"],"hint":"攻撃中の魔人エクシーズの攻撃力を倍に","op":"double","n":0,"turn":true,"dsUse":true,"attackOnly":true,"fieldMonster":true,"table":true,"phase":true,"fixed":true},{"i":134,"name":"罡炎星－リシュンキ","type":"monster","env":["1402"],"hint":"攻−リシュンキ側の表側の魔法・罠の数 × 100","op":"add","n":-100,"aura":true,"fieldMonster":true,"fields":[["リシュンキ側の表側の魔法・罠の数",2,0,6]],"phase":false,"fixed":false},{"i":135,"name":"ゴーストリック・デュラハン","type":"monster","env":["1402"],"hint":"自分のゴーストリック１枚につき＋200／１体の攻撃力を半減","op":"dullahan","n":200,"mixed":true,"personal":true,"table":true,"phase":false,"fixed":true},{"i":138,"name":"コマンド・ナイト","type":"monster","env":["1103","1209","1402"],"hint":"自分の戦士族の攻＋400","op":"add","n":400,"aura":true,"fieldMonster":true,"phase":false,"fixed":false},{"i":139,"name":"ゴルゴニック・ガーディアン","type":"monster","env":["1402"],"hint":"攻撃力を０にする・効果無効","op":"set","n":0,"turn":true,"suppress":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":140,"name":"最強の盾","type":"spell","env":["1402"],"hint":"表示形式に応じて元々の守備力／攻撃力分アップ","op":"shield","n":0,"equip":true,"phase":false,"fixed":false},{"i":141,"name":"サイコ・コマンダー","type":"monster","env":["1103"],"hint":"100～500 LPを払い、相手の攻守をその分ダウン","op":"pay","n":-100,"turn":true,"both":true,"at3":true,"duel":true,"fieldMonster":true,"fields":[["支払うLP（100の倍数）",500,100,500]],"phase":true,"fixed":false},{"i":142,"name":"サイバー・エルタニン","type":"monster","env":["1103","1209","1402"],"hint":"攻守を除外した機械族・光属性の数×500にする","op":"liveSet","n":500,"own":true,"both":true,"fields":[["除外した機械族・光属性の数",4,1,99]],"personal":true,"phase":false,"fixed":true},{"i":144,"name":"サイバー・ドラゴン・ツヴァイ","type":"monster","env":["1103","1209","1402"],"hint":"モンスターへの攻撃で＋300","op":"auto","n":0,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":145,"name":"サイバネティック・マジシャン","type":"monster","env":["1103","1209","1402"],"hint":"攻撃力を2000に固定","op":"set","n":2000,"turn":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":146,"name":"サイファー・スカウター","type":"monster","env":["1103"],"hint":"戦士族との戦闘で計算時のみ攻守＋2000","op":"auto","n":0,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":147,"name":"サクリファイス","type":"monster","env":["1103","1209","1402"],"hint":"装備モンスターと同じ攻守。裏側なら両方０","op":"livePair","n":0,"own":true,"both":true,"fields":[["装備したモンスターの攻撃力",1800,0,999999],["装備したモンスターの守備力",1200,0,999999]],"personal":true,"phase":false,"fixed":true},{"i":148,"name":"The tyrant NEPTUNE","type":"monster","env":["1103","1209","1402"],"hint":"リリースしたモンスターの元々の攻守の合計分アップ","op":"pairAdd","n":0,"own":true,"both":true,"fields":[["リリースしたモンスターの元々の合計の攻撃力",1800,0,999999],["リリースしたモンスターの元々の合計の守備力",1200,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":151,"name":"シー・アーチャー","type":"monster","env":["1103","1209","1402"],"hint":"自身の効果で装備中時、攻＋800","op":"add","n":800,"own":true,"personal":true,"phase":false,"fixed":false},{"i":154,"name":"ジェムナイトマスター・ダイヤ","type":"monster","env":["1209","1402"],"hint":"攻＋墓地の「ジェム」モンスター数 × 100","op":"add","n":100,"own":true,"fields":[["墓地の「ジェム」モンスター数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":155,"name":"ジェムナイト・ルビーズ","type":"monster","env":["1103","1209","1402"],"hint":"リリースしたモンスターの攻撃力分アップ","op":"add","n":1,"self":true,"turn":true,"once":true,"fields":[["リリースしたモンスターの攻撃力",1800,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":158,"name":"漆黒のズムウォルト","type":"monster","env":["1103"],"hint":"攻撃対象の攻撃力をズムウォルトと同じにする","op":"set","n":1,"bp":true,"fieldMonster":true,"fields":[["ズムウォルトの攻撃力",2000,0,999999]],"table":true,"phase":false,"fixed":true},{"i":159,"name":"漆黒の名馬","type":"spell","env":["1103","1209","1402"],"hint":"六武衆の攻守＋200","op":"add","n":200,"equip":true,"both":true,"phase":false,"fixed":false},{"i":161,"name":"シャイニング・アブソーブ","type":"spell","env":["1103"],"hint":"自分の攻撃表示全体に選択した光属性の攻撃力分を加算","op":"add","n":1,"turn":true,"group":true,"fields":[["選択した光属性の攻撃力",1800,0,999999]],"phase":false,"fixed":false},{"i":162,"name":"シャインエルフ","type":"monster","env":["1103"],"hint":"召喚・特殊召喚された相手の攻−500","op":"add","n":-500,"fieldMonster":true,"phase":false,"fixed":false},{"i":164,"name":"邪神アバター","type":"monster","env":["1103","1209","1402"],"hint":"他の最高攻撃力＋100を攻守に適用","op":"auto","n":0,"personal":true,"phase":false,"fixed":true},{"i":165,"name":"邪神ドレッド・ルート","type":"monster","env":["1103","1209","1402"],"hint":"このカード以外の攻守を最後に半減","op":"dread","n":0,"both":true,"aura":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":166,"name":"邪龍アナンタ","type":"monster","env":["1103"],"hint":"攻守を除外した爬虫類族の数×600にする","op":"liveSet","n":600,"own":true,"both":true,"fields":[["除外した爬虫類族の数",4,1,99]],"personal":true,"phase":false,"fixed":true},{"i":167,"name":"ジャンク・ウォリアー","type":"monster","env":["1103"],"hint":"自身の攻＋レベル２以下の合計攻撃力","op":"legacy","n":0,"legacy":"junk","personal":true,"phase":false,"fixed":false},{"i":168,"name":"ジャンク・バーサーカー","type":"monster","env":["1103"],"hint":"除外したジャンクの攻撃力分ダウン","op":"add","n":-1,"fieldMonster":true,"fields":[["除外したモンスターの攻撃力",1300,0,999999]],"phase":false,"fixed":false},{"i":169,"name":"収縮","type":"spell","env":["1103","1209","1402"],"hint":"元々の攻撃力を半分に","op":"legacy","n":0,"legacy":"shrink","phase":false,"fixed":true,"cases":[{"question":"元々の攻撃力２０００のモンスターに《突進》や《禁じられた聖杯》を適用した後、このカードを適用すると攻撃力はいくつになりますか？","answers":[{"environments":["1103","1209"],"answer":"どちらの場合も１０００になります。先に適用された《突進》の７００アップや《禁じられた聖杯》の４００アップは打ち消されます。"},{"environments":["1402"],"answer":"《突進》の場合は１７００、《禁じられた聖杯》の場合は１４００になります。元々の攻撃力２０００を半分にしてから、７００または４００を加えます。\n\n[[補足:裁定の詳細・補足]]\n■裁定変更の経緯\n2013年5月頃の裁定変更により、先に適用されていた一時的な攻撃力の増減も、このカードの適用後に再計算する扱いになりました。\n[[/補足]]"}]}]},{"i":170,"name":"充電池メン","type":"monster","env":["1103","1209","1402"],"hint":"攻守＋自分の場の雷族の数 × 300","op":"add","n":300,"own":true,"both":true,"fields":[["自分の場の雷族の数",1,1,5]],"personal":true,"phase":false,"fixed":false},{"i":171,"name":"ジュラック・ヴェルヒプト","type":"monster","env":["1103","1209","1402"],"hint":"シンクロ素材の元々の攻撃力の合計が攻守になる","op":"liveSet","n":1,"own":true,"both":true,"fields":[["素材の元々の攻撃力の合計",2300,0,999999]],"personal":true,"phase":false,"fixed":true},{"i":176,"name":"神炎皇ウリア","type":"monster","env":["1103","1209","1402"],"hint":"攻＋自分の墓地の永続罠の数 × 1000","op":"add","n":1000,"own":true,"fields":[["自分の墓地の永続罠の数",3,0,99]],"personal":true,"phase":false,"fixed":false},{"i":177,"name":"深淵に潜む者","type":"monster","env":["1402"],"hint":"水属性を素材に持つ間の自分の水属性の攻＋500","op":"add","n":500,"aura":true,"fieldMonster":true,"phase":false,"fixed":false},{"i":179,"name":"進化する人類","type":"spell","env":["1103","1209","1402"],"hint":"LPに応じて元々の攻撃力を2400／1000に変更","op":"evolve","n":0,"original":true,"equip":true,"phase":false,"fixed":true},{"i":180,"name":"神獣王バルバロス","type":"monster","env":["1103","1209","1402"],"hint":"リリースなしで元々の攻1900","op":"legacy","n":0,"legacy":null,"personal":true,"phase":false,"fixed":true},{"i":183,"name":"真六武衆－エニシ","type":"monster","env":["1103"],"hint":"同名以外の六武衆が２体以上時、攻守＋500","op":"add","n":500,"own":true,"both":true,"personal":true,"phase":false,"fixed":false},{"i":184,"name":"真六武衆－カゲキ","type":"monster","env":["1103","1209","1402"],"hint":"同名以外の六武衆がいる時、攻＋1500","op":"add","n":1500,"own":true,"personal":true,"phase":false,"fixed":false},{"i":185,"name":"真六武衆－キザン","type":"monster","env":["1103","1209","1402"],"hint":"他の六武衆が２体以上時、攻守＋300","op":"add","n":300,"own":true,"both":true,"personal":true,"phase":false,"fixed":false},{"i":186,"name":"スキル・サクセサー","type":"trap","env":["1103","1209","1402"],"hint":"フィールドで＋400／墓地で＋800","op":"success","n":400,"turn":true,"phase":false,"fixed":false,"cases":[{"question":"このカードの効果で攻撃力がアップしている《ジェネティック・ワーウルフ》に《収縮》を発動した場合、攻撃力はいくつになりますか？","answers":[{"environments":["1103","1209"],"answer":"どちらの効果でアップしていても、１０００になります。《収縮》によって攻撃力アップは打ち消され、元々の攻撃力２０００の半分になります。"},{"environments":["1402"],"answer":"元々の攻撃力２０００の半分である１０００に、このカードによる上昇分を加えます。フィールドで発動した効果なら１４００、墓地で発動した効果なら１８００になります。"}]}]},{"i":188,"name":"ストロング・ウィンド・ドラゴン","type":"monster","env":["1103","1209","1402"],"hint":"リリースしたドラゴン族の元々の攻撃力の半分だけアップ","op":"halfGain","n":1,"self":true,"fields":[["元々の攻撃力",2400,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":190,"name":"セイクリッド・ビーハイブ","type":"monster","env":["1209"],"hint":"セイクリッドの攻＋1000（ダメージ計算前）","op":"add","n":1000,"turn":true,"fieldMonster":true,"preOnly":true,"duel":true,"phase":true,"fixed":false},{"i":191,"name":"聖刻龍－アセトドラゴン","type":"monster","env":["1209","1402"],"hint":"リリースなしで元々の攻1000／特殊召喚したドラゴン族の攻守０","op":"aset","n":1000,"mixed":true,"personal":true,"phase":false,"fixed":true},{"i":192,"name":"聖刻龍－シユウドラゴン","type":"monster","env":["1209","1402"],"hint":"特殊召喚したドラゴン族の攻守を０にする","op":"set","n":0,"both":true,"phase":false,"fixed":true},{"i":193,"name":"聖刻龍－トフェニドラゴン","type":"monster","env":["1209","1402"],"hint":"特殊召喚したドラゴン族の攻守を０にする","op":"set","n":0,"both":true,"phase":false,"fixed":true},{"i":194,"name":"聖刻龍－ネフテドラゴン","type":"monster","env":["1209","1402"],"hint":"特殊召喚したドラゴン族の攻守を０にする","op":"set","n":0,"both":true,"phase":false,"fixed":true},{"i":195,"name":"聖刻龍王－アトゥムス","type":"monster","env":["1209","1402"],"hint":"特殊召喚したドラゴン族の攻守を０にする","op":"set","n":0,"both":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":199,"name":"ゼンマイウォリアー","type":"monster","env":["1103","1209","1402"],"hint":"ゼンマイの攻＋600","op":"add","n":600,"turn":true,"fieldMonster":true,"phase":false,"fixed":false},{"i":200,"name":"発条機甲ゼンマイスター","type":"monster","env":["1103"],"hint":"攻＋エクシーズ素材の数 × 300","op":"add","n":300,"own":true,"fields":[["エクシーズ素材の数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":201,"name":"太陽風帆船","type":"monster","env":["1209","1402"],"hint":"自身の方法で出した時、元々の攻守を半分に","op":"origHalf","n":0,"self":true,"both":true,"original":true,"personal":true,"phase":false,"fixed":true},{"i":203,"name":"ダーク・ヴァルキリア","type":"monster","env":["1103","1209","1402"],"hint":"攻＋魔力カウンターの数 × 300","op":"add","n":300,"own":true,"counter":true,"fields":[["魔力カウンターの数",1,0,1]],"personal":true,"phase":false,"fixed":false},{"i":204,"name":"ダークエンド・ドラゴン","type":"monster","env":["1103","1209","1402"],"hint":"攻守をそれぞれ500ダウン","op":"add","n":-500,"self":true,"both":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":205,"name":"太鼓魔人テンテンテンポ","type":"monster","env":["1209"],"hint":"魔人エクシーズ全体の攻＋500","op":"add","n":500,"fieldMonster":true,"group":true,"phase":false,"fixed":false},{"i":206,"name":"ダウナード・マジシャン","type":"monster","env":["1402"],"hint":"攻＋エクシーズ素材の数 × 200","op":"add","n":200,"own":true,"fields":[["エクシーズ素材の数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":208,"name":"XX－セイバー ガルセム","type":"monster","env":["1103","1209","1402"],"hint":"攻＋自分の場のX－セイバーの数 × 200","op":"add","n":200,"own":true,"fields":[["自分の場のX－セイバーの数",1,1,5]],"personal":true,"phase":false,"fixed":false},{"i":209,"name":"ダブルツールD＆C","type":"spell","env":["1103","1209","1402"],"hint":"自分ターン中の攻＋1000","op":"add","n":1000,"equip":true,"turn":true,"phase":false,"fixed":false},{"i":212,"name":"団結の力","type":"spell","env":["1103","1209","1402"],"hint":"攻守＋表側モンスター数×800","op":"legacy","n":0,"legacy":"united","phase":false,"fixed":false},{"i":214,"name":"C・ドラゴン","type":"monster","env":["1103","1209","1402"],"hint":"攻＋墓地から除外した「Ｃ」の数 × 200","op":"add","n":200,"self":true,"turn":true,"once":true,"fields":[["墓地から除外した「Ｃ」の数",2,0,99]],"personal":true,"phase":false,"fixed":false,"limit":true},{"i":216,"name":"地球巨人 ガイア・プレート","type":"monster","env":["1103","1209","1402"],"hint":"戦闘相手の攻守を計算時のみ半減","op":"plate","n":0,"both":true,"fieldMonster":true,"calc":true,"duel":true,"aura":true,"phase":true,"fixed":true},{"i":218,"name":"TGX1-HL","type":"spell","env":["1103"],"hint":"ＴＧの攻守を半分に固定","op":"half","n":0,"both":true,"table":true,"phase":false,"fixed":true},{"i":219,"name":"Ｄ・ステープラン","type":"monster","env":["1103","1209","1402"],"hint":"戦闘破壊したモンスターの攻−300","op":"add","n":-300,"phase":false,"fixed":false},{"i":220,"name":"Ｄ・ラジオン","type":"monster","env":["1103","1209","1402"],"hint":"ラジオンの表示形式で「Ｄ」の攻＋800／守＋1000","op":"radio","n":0,"aura":true,"fieldMonster":true,"phase":false,"fixed":false},{"i":221,"name":"次元合成師","type":"monster","env":["1103","1209","1402"],"hint":"デッキの上を除外、攻＋500","op":"add","n":500,"self":true,"turn":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":222,"name":"デーモン・カオス・キング","type":"monster","env":["1103","1209","1402"],"hint":"相手の現在の攻守をバトルフェイズ終了まで交換","op":"flip","n":0,"bp":true,"both":true,"fieldMonster":true,"phase":false,"fixed":true},{"i":223,"name":"デーモンの斧","type":"spell","env":["1103","1209","1402"],"hint":"攻＋1000","op":"legacy","n":0,"legacy":"axe","phase":false,"fixed":false},{"i":224,"name":"伏魔殿－悪魔の迷宮－","type":"spell","env":["1402"],"hint":"自分の悪魔族の攻＋500","op":"add","n":500,"aura":true,"phase":false,"fixed":false},{"i":225,"name":"Ｄ－ＨＥＲＯ Ｂｌｏｏ－Ｄ","type":"monster","env":["1103","1209","1402"],"hint":"装備したモンスターの攻撃力の半分だけアップ","op":"halfGain","n":1,"own":true,"fields":[["装備したモンスターの攻撃力",1800,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":226,"name":"TG ラッシュ・ライノ","type":"monster","env":["1103"],"hint":"直接攻撃を含め、攻撃時＋400","op":"auto","n":0,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":228,"name":"天穹覇龍ドラゴアセンション","type":"monster","env":["1402"],"hint":"攻＋解決時の手札枚数 × 800","op":"add","n":800,"self":true,"fields":[["解決時の手札枚数",3,0,99]],"personal":true,"phase":false,"fixed":false},{"i":229,"name":"天狼王ブルーセイリオス","type":"monster","env":["1209"],"hint":"墓地で発動、相手の攻−2400","op":"add","n":-2400,"phase":false,"fixed":false,"cases":[{"question":"このカードの効果を受けたモンスターに《収縮》を発動した場合、攻撃力はどうなりますか？","answers":[{"environments":["1209"],"answer":"元々の攻撃力の半分になります。このカードの効果による２４００の攻撃力ダウンは再計算しません。\n《収縮》の効果が切れた後も、このカードの効果は消えたままです。他に攻撃力・守備力を変動させる効果を受けていなければ、元々の攻撃力に戻ります。"},{"environments":["1402"],"answer":"元々の攻撃力を半分にした後、このカードの効果による２４００の攻撃力ダウンを再計算します。\n《収縮》の効果が切れた後も、攻撃力は２４００ダウンしたままです。"}]}]},{"i":231,"name":"毒蛇神ヴェノミナーガ","type":"monster","env":["1103","1209","1402"],"hint":"攻＋自分の墓地の爬虫類族の数 × 500","op":"add","n":500,"own":true,"fields":[["自分の墓地の爬虫類族の数",4,0,99]],"personal":true,"phase":false,"fixed":false},{"i":232,"name":"突進","type":"spell","env":["1103","1209","1402"],"hint":"攻＋700","op":"legacy","n":0,"legacy":"rush","phase":false,"fixed":false},{"i":234,"name":"ドドドウォリアー","type":"monster","env":["1209","1402"],"hint":"リリースなしで召喚、元々の攻1800","op":"orig","n":1800,"self":true,"original":true,"personal":true,"phase":false,"fixed":true},{"i":235,"name":"トライエッジ・リヴァイア","type":"monster","env":["1402"],"hint":"攻撃力−800・効果無効","op":"add","n":-800,"turn":true,"fieldMonster":true,"suppress":true,"phase":false,"fixed":false},{"i":237,"name":"ドラグニティ－ドゥクス","type":"monster","env":["1103","1209","1402"],"hint":"攻＋自分の場のドラグニティの数 × 200","op":"add","n":200,"own":true,"fields":[["自分の場のドラグニティの数",2,1,10]],"personal":true,"phase":false,"fixed":false},{"i":238,"name":"ドラグニティナイト－ゲイボルグ","type":"monster","env":["1103","1209","1402"],"hint":"除外した鳥獣族の攻撃力分アップ","op":"add","n":1,"self":true,"turn":true,"dsUse":true,"onceBattle":true,"duel":true,"fields":[["除外した鳥獣族の攻撃力",1800,0,999999]],"personal":true,"damage":true,"phase":true,"fixed":false,"limit":true},{"i":239,"name":"ドラグニティナイト-ヴァジュランダ","type":"monster","env":["1103"],"hint":"装備を墓地へ送り攻撃力を倍に固定","op":"double","n":0,"self":true,"turn":true,"once":true,"personal":true,"table":true,"phase":false,"fixed":true,"limit":true},{"i":240,"name":"トラゴエディア","type":"monster","env":["1103"],"hint":"手札１枚につき攻守＋600","op":"legacy","n":0,"legacy":null,"personal":true,"phase":false,"fixed":false},{"i":241,"name":"トランス・デーモン","type":"monster","env":["1209"],"hint":"悪魔族を捨てる、攻＋500","op":"add","n":500,"self":true,"turn":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":242,"name":"ドリル・ウォリアー","type":"monster","env":["1103"],"hint":"自身の攻撃力を半分に固定","op":"half","n":0,"self":true,"once":true,"personal":true,"table":true,"phase":false,"fixed":true,"limit":true},{"i":244,"name":"ナチュル・フライトフライ","type":"monster","env":["1103"],"hint":"攻守−相手側の場のナチュルの数 × 300","op":"add","n":-300,"aura":true,"fieldMonster":true,"both":true,"fields":[["相手側の場のナチュルの数",2,1,5]],"phase":false,"fixed":false},{"i":246,"name":"No.6 先史遺産アトランタル","type":"monster","env":["1209"],"hint":"装備したモンスターの攻撃力の半分だけアップ","op":"halfGain","n":1,"own":true,"fields":[["装備したモンスターの攻撃力",1800,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":247,"name":"No.7 ラッキー・ストライプ","type":"monster","env":["1209"],"hint":"大きい方の出目×700、次の相手のエンドフェイズまで","op":"dice","n":700,"self":true,"next":true,"fields":[["出目１",3,1,6],["出目２",5,1,6]],"personal":true,"table":true,"phase":false,"fixed":true},{"i":248,"name":"No.8 紋章王ゲノム・ヘリター","type":"monster","env":["1209"],"hint":"選んだエクシーズの攻撃力を得る／相手を０にして無効","op":"copy","n":0,"turn":true,"mixed":true,"personal":true,"table":true,"phase":false,"fixed":true},{"i":250,"name":"Ｎｏ．１７ リバイス・ドラゴン","type":"monster","env":["1103"],"hint":"素材を１つ取り除く、攻＋500","op":"add","n":500,"self":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":251,"name":"No.20 蟻岩土ブリリアント","type":"monster","env":["1103","1209","1402"],"hint":"自分のモンスターの攻＋300","op":"legacy","n":0,"legacy":"brilliant","phase":false,"fixed":false},{"i":252,"name":"No.33 先史遺産－超兵器マシュ＝マック","type":"monster","env":["1209"],"hint":"相手に与えた効果ダメージ分アップ","op":"add","n":1,"self":true,"once":true,"fields":[["実際に与えたダメージ",1000,0,999999]],"personal":true,"phase":false,"fixed":false,"limit":true},{"i":253,"name":"No.36 先史遺産－超機関フォーク＝ヒューク","type":"monster","env":["1402"],"hint":"攻撃力を０にする","op":"set","n":0,"turn":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":254,"name":"No.39 希望皇ビヨンド・ザ・ホープ","type":"monster","env":["1402"],"hint":"攻撃力を０にする","op":"set","n":0,"fieldMonster":true,"phase":false,"fixed":true},{"i":256,"name":"No.52 ダイヤモンド・クラブ・キング","type":"monster","env":["1402"],"hint":"攻撃力3000、守備力０にする","op":"club","n":3000,"self":true,"turn":true,"both":true,"once":true,"personal":true,"table":true,"phase":false,"fixed":true,"limit":true},{"i":257,"name":"No.57 奮迅竜トレスラグーン","type":"monster","env":["1402"],"hint":"選択した相手モンスターの攻撃力分アップ","op":"add","n":1,"self":true,"fields":[["相手の攻撃力",1800,0,999999]],"personal":true,"phase":false,"fixed":false},{"i":259,"name":"No.62 銀河眼の光子竜皇","type":"monster","env":["1402"],"hint":"計算時にランク合計×200アップ／自身の効果で蘇生時に倍","op":"prime","n":200,"self":true,"mixed":true,"personal":true,"damage":true,"phase":true,"fixed":true,"limit":true},{"i":260,"name":"No.64 古狸三太夫","type":"monster","env":["1402"],"hint":"影武者狸トークンの攻撃力を場の最高値に","op":"set","n":1,"token":true,"fieldMonster":true,"fields":[["場の最高攻撃力",2500,0,999999]],"phase":false,"fixed":true},{"i":261,"name":"No.79 BK 新星のカイザー","type":"monster","env":["1402"],"hint":"攻＋エクシーズ素材の数 × 100","op":"add","n":100,"own":true,"fields":[["エクシーズ素材の数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":262,"name":"No.80 狂装覇王ラプソディ・イン・バーサーク","type":"monster","env":["1402"],"hint":"エクシーズの攻＋1200","op":"add","n":1200,"equip":true,"phase":false,"fixed":false},{"i":264,"name":"Ｎｏ．８７ 雪月花美神クイーン・オブ・ナイツ","type":"monster","env":["1402"],"hint":"選択したモンスターの攻＋300","op":"add","n":300,"fieldMonster":true,"phase":false,"fixed":false},{"i":265,"name":"Ｎｏ．９４ 極氷姫クリスタル・ゼロ","type":"monster","env":["1402"],"hint":"自分のエンドフェイズまで攻撃力を半減","op":"half","n":0,"fieldMonster":true,"untilMine":true,"table":true,"phase":false,"fixed":true},{"i":266,"name":"No.102 光天使グローリアス・ヘイロー","type":"monster","env":["1402"],"hint":"攻撃力を半減し効果を無効にする","op":"half","n":0,"fieldMonster":true,"suppress":true,"table":true,"phase":false,"fixed":true},{"i":268,"name":"No.107 銀河眼の時空竜","type":"monster","env":["1402"],"hint":"相手の効果発動で＋1000／他のモンスターは無効・元々の攻守へ","op":"tachyon","n":1000,"mixed":true,"personal":true,"phase":false,"fixed":true},{"i":269,"name":"No.96 ブラック・ミスト","type":"monster","env":["1209","1402"],"hint":"戦闘相手の攻撃力を半減し、その数値分アップ","op":"drainAtk","n":0,"mixed":true,"group":true,"personal":true,"table":true,"phase":false,"fixed":true,"splitEffect":true},{"i":271,"name":"ニトロ・ウォリアー","type":"monster","env":["1103"],"hint":"魔法発動後、最初のダメージ計算時のみ＋1000","op":"nitro","n":1000,"own":true,"turn":true,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":272,"name":"超銀河眼の光子龍","type":"monster","env":["1209"],"hint":"攻＋取り除いたエクシーズ素材の数 × 500","op":"add","n":500,"self":true,"turn":true,"once":true,"fields":[["取り除いたエクシーズ素材の数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":274,"name":"ネクロフェイス","type":"monster","env":["1103","1209","1402"],"hint":"攻＋デッキに戻した枚数 × 100","op":"add","n":100,"self":true,"fields":[["デッキに戻した枚数",5,0,99]],"personal":true,"phase":false,"fixed":false},{"i":275,"name":"バーサーク・デッド・ドラゴン","type":"monster","env":["1103","1209","1402"],"hint":"自分のエンドフェイズ、攻−500","op":"add","n":-500,"self":true,"personal":true,"phase":false,"fixed":false},{"i":276,"name":"BK 拘束蛮兵リードブロー","type":"monster","env":["1402"],"hint":"素材が取り除かれた時、攻＋800","op":"add","n":800,"self":true,"personal":true,"phase":false,"fixed":false},{"i":278,"name":"ハーピィズペット竜","type":"monster","env":["1103","1209","1402"],"hint":"攻守＋場のハーピィ・レディの数 × 300","op":"add","n":300,"own":true,"both":true,"fields":[["場のハーピィ・レディの数",1,0,10]],"personal":true,"phase":false,"fixed":false},{"i":279,"name":"ハーピィの狩場","type":"spell","env":["1103","1209","1402"],"hint":"鳥獣族の攻守＋200","op":"add","n":200,"aura":true,"both":true,"phase":false,"fixed":false},{"i":280,"name":"ハーピィ・レディ１","type":"monster","env":["1103","1209","1402"],"hint":"風属性の攻＋300","op":"add","n":300,"aura":true,"fieldMonster":true,"phase":false,"fixed":false},{"i":281,"name":"墓守の祈祷師","type":"monster","env":["1402"],"hint":"守＋自分の墓地の墓守の数 × 200","op":"add","n":200,"own":true,"defOnly":true,"fields":[["自分の墓地の墓守の数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":282,"name":"墓守の審神者","type":"monster","env":["1402"],"hint":"リリースしたレベル合計×100アップ／相手は攻守−2000","op":"oracle","n":100,"mixed":true,"personal":true,"phase":false,"fixed":false},{"i":286,"name":"覇魔導士アーカナイト・マジシャン","type":"monster","env":["1103","1209","1402"],"hint":"攻＋魔力カウンターの数 × 1000","op":"add","n":1000,"own":true,"counter":true,"fields":[["魔力カウンターの数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":290,"name":"ビッグバン・シュート","type":"spell","env":["1103","1209","1402"],"hint":"装備先の攻＋400","op":"add","n":400,"equip":true,"phase":false,"fixed":false},{"i":291,"name":"ヒュグロの魔導書","type":"spell","env":["1209"],"hint":"魔法使い族の攻＋1000","op":"add","n":1000,"turn":true,"phase":false,"fixed":false},{"i":292,"name":"氷結界の虎王ドゥローレン","type":"monster","env":["1103","1209","1402"],"hint":"攻＋手札に戻した枚数 × 500","op":"add","n":500,"self":true,"turn":true,"once":true,"fields":[["手札に戻した枚数",2,1,99]],"personal":true,"phase":false,"fixed":false,"limit":true},{"i":294,"name":"Ｈ－Ｃ エクスカリバー","type":"monster","env":["1209"],"hint":"次の相手のエンドフェイズまで元々の攻撃力の倍","op":"baseDouble","n":0,"self":true,"next":true,"personal":true,"table":true,"phase":false,"fixed":true},{"i":295,"name":"H・C エクストラ・ソード","type":"monster","env":["1209"],"hint":"素材として使用したエクシーズの攻＋1000","op":"add","n":1000,"self":true,"phase":false,"fixed":false},{"i":296,"name":"ファントム・オブ・カオス","type":"monster","env":["1103","1209","1402"],"hint":"除外したモンスターの元々の攻撃力を得る","op":"orig","n":1,"turn":true,"self":true,"once":true,"original":true,"fields":[["除外したモンスターの攻撃力",2500,0,999999]],"personal":true,"phase":false,"fixed":true},{"i":297,"name":"フォーチュンレディ・ウインディー","type":"monster","env":["1103"],"hint":"攻守を現在のレベル×300にする","op":"liveSet","n":300,"own":true,"both":true,"fields":[["現在のレベル",3,1,12]],"personal":true,"phase":false,"fixed":true},{"i":298,"name":"フォーチュンレディ・ライティー","type":"monster","env":["1103"],"hint":"攻守を現在のレベル×200にする","op":"liveSet","n":200,"own":true,"both":true,"fields":[["現在のレベル",1,1,12]],"personal":true,"phase":false,"fixed":true},{"i":300,"name":"フォトン・バタフライ・アサシン","type":"monster","env":["1209"],"hint":"攻撃表示にして攻−600","op":"add","n":-600,"fieldMonster":true,"phase":false,"fixed":false},{"i":301,"name":"武神器－イクタ","type":"monster","env":["1402"],"hint":"守備力を０にする","op":"set","n":0,"defOnly":true,"turn":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":302,"name":"武神器－ハバキリ","type":"monster","env":["1402"],"hint":"計算時のみ元々の攻撃力の倍にする","op":"baseDouble","n":0,"calc":true,"duel":true,"table":true,"phase":true,"fixed":true},{"i":303,"name":"武神帝－カグツチ","type":"monster","env":["1402"],"hint":"攻＋墓地へ送った武神カードの数 × 100","op":"add","n":100,"self":true,"fields":[["墓地へ送った武神カードの数",2,0,5]],"personal":true,"phase":false,"fixed":false},{"i":305,"name":"プライドの咆哮","type":"trap","env":["1103","1209","1402"],"hint":"ダメージ計算時のみ、攻撃力の差＋300アップ","op":"pride","n":300,"calc":true,"duel":true,"fields":[["戦闘相手の攻撃力",3000,0,999999]],"phase":true,"fixed":false},{"i":306,"name":"ブラック・ガーデン","type":"spell","env":["1103"],"hint":"処理時の攻撃力を半分に固定","op":"legacy","n":0,"legacy":"garden","table":true,"phase":false,"fixed":true,"cases":[{"question":"表側表示で召喚されたモンスターが、このカードの効果にチェーンした《月の書》で裏側守備表示になった場合や、《強制脱出装置》で手札に戻った場合、ローズ・トークンは出ますか？","answers":[{"environments":["1103"],"answer":"▷《月の書》で裏側守備表示になった場合　攻撃力を半分にする処理は行いませんが、ローズ・トークンを１体特殊召喚します。\n▷《強制脱出装置》で手札に戻った場合　攻撃力を半分にする処理は行わず、ローズ・トークンも特殊召喚しません。"},{"environments":["1209","1402"],"answer":"どちらの場合も、攻撃力を半分にする処理は行いませんが、ローズ・トークンを１体特殊召喚します。"}]}]},{"i":307,"name":"ＢＦ－アーマード・ウィング","type":"monster","env":["1103","1209","1402"],"hint":"攻守を０にする","op":"set","n":0,"both":true,"turn":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":308,"name":"ＢＦ－アームズ・ウィング","type":"monster","env":["1103","1209","1402"],"hint":"守備表示への攻撃で＋500","op":"auto","n":0,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":311,"name":"ＢＦ－月影のカルート","type":"monster","env":["1103","1209","1402"],"hint":"ＢＦの攻＋1400","op":"legacy","n":0,"legacy":"kalut","phase":true,"fixed":false,"dsUse":true,"duel":true},{"i":314,"name":"BF－暁のシロッコ","type":"monster","env":["1103"],"hint":"対象以外の場のＢＦの攻撃力の合計分アップ","op":"add","n":1,"turn":true,"fieldMonster":true,"fields":[["他のＢＦの合計攻撃力",1700,0,999999]],"phase":false,"fixed":false,"cases":[{"question":"このカードの効果で攻撃力が上がった「ＢＦ」モンスターに《収縮》を発動した場合、攻撃力はどうなりますか？","answers":[{"environments":["1103","1209"],"answer":"攻撃力は元々の攻撃力の半分になります。このカードによる攻撃力の上昇分は打ち消されます。"},{"environments":["1402"],"answer":"元々の攻撃力を半分にした後、このカードによる攻撃力の上昇分を加えます。"}]}]},{"i":315,"name":"ＢＦ－疾風のゲイル","type":"monster","env":["1103","1209","1402"],"hint":"現在の攻守を半分に固定","op":"legacy","n":0,"legacy":"gale","table":true,"phase":false,"fixed":true},{"i":316,"name":"ブラック・ローズ・ドラゴン","type":"monster","env":["1103"],"hint":"攻撃力を０にする","op":"set","n":0,"turn":true,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":317,"name":"FA－クリスタル・ゼロ・ランサー","type":"monster","env":["1402"],"hint":"攻＋エクシーズ素材の数 × 500","op":"add","n":500,"own":true,"fields":[["エクシーズ素材の数",2,0,99]],"personal":true,"phase":false,"fixed":false},{"i":320,"name":"ブレイドナイト","type":"monster","env":["1103","1209","1402"],"hint":"手札が１枚以下時、攻＋400","op":"add","n":400,"own":true,"personal":true,"phase":false,"fixed":false},{"i":321,"name":"フレムベル・ウルキサス","type":"monster","env":["1103","1209","1402"],"hint":"戦闘ダメージを与えた時、攻＋300","op":"add","n":300,"self":true,"personal":true,"phase":false,"fixed":false},{"i":322,"name":"フレムベル・ベビー","type":"monster","env":["1103","1209","1402"],"hint":"炎属性の攻＋400","op":"add","n":400,"phase":false,"fixed":false},{"i":327,"name":"忘却の都 レミューリア","type":"spell","env":["1209","1402"],"hint":"水属性の攻守＋200","op":"add","n":200,"aura":true,"both":true,"phase":false,"fixed":false},{"i":328,"name":"神聖なる魂","type":"monster","env":["1103","1209","1402"],"hint":"相手バトルフェイズ中の相手モンスターの攻−300","op":"add","n":-300,"aura":true,"fieldMonster":true,"bp":true,"phase":false,"fixed":false},{"i":330,"name":"焔紫竜ピュラリス","type":"monster","env":["1402"],"hint":"墓地で発動、相手全体の攻−500","op":"add","n":-500,"group":true,"phase":false,"fixed":false},{"i":333,"name":"魔轟神獣ガナシア","type":"monster","env":["1103"],"hint":"自身の効果で特殊召喚、攻＋200","op":"add","n":200,"self":true,"personal":true,"phase":false,"fixed":false,"granted":true},{"i":334,"name":"魔轟神レイヴン","type":"monster","env":["1103"],"hint":"攻＋捨てた手札の枚数 × 400","op":"add","n":400,"self":true,"turn":true,"once":true,"fields":[["捨てた手札の枚数",2,0,99]],"personal":true,"phase":false,"fixed":false,"limit":true},{"i":337,"name":"マシンナーズ・カノン","type":"monster","env":["1103"],"hint":"攻＋特殊召喚時に墓地へ送った機械族の数 × 800","op":"add","n":800,"own":true,"fields":[["特殊召喚時に墓地へ送った機械族の数",3,1,99]],"personal":true,"phase":false,"fixed":false},{"i":338,"name":"摩天楼 －スカイスクレイパー－","type":"spell","env":["1103","1209","1402"],"hint":"攻撃対象より攻撃力が低いＥ・ＨＥＲＯは計算時＋1000","op":"sky","n":1000,"aura":true,"phase":true,"fixed":false},{"i":339,"name":"魔導師の力","type":"spell","env":["1103","1209","1402"],"hint":"攻守＋魔法・罠の数×500","op":"legacy","n":0,"legacy":"mage","phase":false,"fixed":false},{"i":340,"name":"魔導書廊エトワール","type":"spell","env":["1402"],"hint":"攻＋このカードの魔力カウンター数 × 100","op":"add","n":100,"aura":true,"fields":[["このカードの魔力カウンター数",2,0,99]],"phase":false,"fixed":false},{"i":341,"name":"魔導戦士ブレイカー","type":"monster","env":["1103"],"hint":"魔力カウンター１つにつき攻＋300","op":"legacy","n":0,"legacy":null,"personal":true,"phase":false,"fixed":false},{"i":342,"name":"マドルチェ・シャトー","type":"spell","env":["1209"],"hint":"マドルチェの攻守＋500","op":"add","n":500,"aura":true,"both":true,"phase":false,"fixed":false},{"i":343,"name":"マドルチェ・プディンセス","type":"monster","env":["1209","1402"],"hint":"自分の墓地にモンスターがいない時、攻守＋800","op":"add","n":800,"own":true,"both":true,"personal":true,"phase":false,"fixed":false},{"i":345,"name":"霞の谷の雷神鬼","type":"monster","env":["1103","1209","1402"],"hint":"カードを手札に戻す、攻＋500","op":"add","n":500,"self":true,"turn":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":347,"name":"冥府の使者ゴーズ","type":"monster","env":["1103"],"hint":"カイエントークンの攻守を受けた戦闘ダメージと同じに","op":"set","n":1,"token":true,"both":true,"fields":[["受けた戦闘ダメージ",1900,0,999999]],"phase":false,"fixed":true},{"i":348,"name":"メタル化・魔法反射装甲","type":"trap","env":["1103","1209","1402"],"hint":"攻守＋300。攻撃時の計算でさらに攻撃対象の攻撃力の半分を加算","op":"metal","n":300,"equip":true,"both":true,"phase":true,"fixed":false},{"i":352,"name":"紋章獣アンフィスバエナ","type":"monster","env":["1402"],"hint":"紋章獣を捨てる、攻＋800","op":"add","n":800,"self":true,"turn":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":353,"name":"モンスターＢＯＸ","type":"trap","env":["1103","1209","1402"],"hint":"攻撃力を０にする","op":"set","n":0,"bp":true,"phase":false,"fixed":true},{"i":357,"name":"妖精王アルヴェルド","type":"monster","env":["1209"],"hint":"地属性以外の全体の攻守−500","op":"add","n":-500,"group":true,"both":true,"fieldMonster":true,"phase":false,"fixed":false},{"i":358,"name":"光と闇の竜","type":"monster","env":["1103"],"hint":"攻守をそれぞれ500ダウン","op":"add","n":-500,"self":true,"both":true,"personal":true,"phase":false,"fixed":false},{"i":359,"name":"ライトエンド・ドラゴン","type":"monster","env":["1103","1209","1402"],"hint":"攻撃宣言時、自身の攻守−500／相手の攻守−1500","op":"light","n":-500,"mixed":true,"both":true,"personal":true,"phase":false,"fixed":false},{"i":360,"name":"ライトロード・アサシン ライデン","type":"monster","env":["1402"],"hint":"ライトロードが含まれていた場合、相手エンドまで＋200","op":"add","n":200,"self":true,"next":true,"once":true,"personal":true,"phase":false,"fixed":false,"limit":true},{"i":361,"name":"ライトロード・ドラゴン グラゴニス","type":"monster","env":["1103","1209","1402"],"hint":"攻＋自分の墓地のライトロードの種類数 × 300","op":"add","n":300,"own":true,"fields":[["自分の墓地のライトロードの種類数",1,0,99]],"personal":true,"phase":false,"fixed":false},{"i":362,"name":"ライトロード・パラディン ジェイン","type":"monster","env":["1103","1209","1402"],"hint":"モンスターへの攻撃で＋300","op":"auto","n":0,"personal":true,"damage":true,"phase":true,"fixed":false},{"i":363,"name":"ラヴァル炎樹海の妖女","type":"monster","env":["1103","1209","1402"],"hint":"攻＋墓地のラヴァルの数 × 200","op":"add","n":200,"turn":true,"group":true,"fields":[["墓地のラヴァルの数",2,1,99]],"phase":false,"fixed":false},{"i":366,"name":"リチュアに伝わりし禁断の秘術","type":"spell","env":["1103","1209","1402"],"hint":"儀式召喚したモンスターの攻撃力を半分に","op":"half","n":0,"phase":false,"fixed":true},{"i":367,"name":"リミッター解除","type":"spell","env":["1103"],"hint":"機械族の攻を倍に固定・エンドフェイズに破壊","op":"legacy","n":0,"legacy":"limiter","table":true,"phase":false,"fixed":true},{"i":371,"name":"レプティレス・ナージャ","type":"monster","env":["1103","1209","1402"],"hint":"攻撃力を０にする","op":"set","n":0,"fieldMonster":true,"table":true,"phase":false,"fixed":true},{"i":375,"name":"六武衆の影－紫炎","type":"monster","env":["1209","1402"],"hint":"元々の攻撃力を2000にする","op":"orig","n":2000,"turn":true,"fieldMonster":true,"original":true,"phase":false,"fixed":true},{"i":376,"name":"六武衆の御霊代","type":"monster","env":["1103"],"hint":"六武衆の攻守＋500","op":"add","n":500,"equip":true,"both":true,"phase":false,"fixed":false},{"i":377,"name":"六武の門","type":"spell","env":["1103"],"hint":"武士道カウンター２つで六武衆などの攻＋500","op":"add","n":500,"turn":true,"phase":false,"fixed":false},{"i":378,"name":"ワーム・ゼロ","type":"monster","env":["1103"],"hint":"攻を融合素材の種類数×500にする","op":"liveSet","n":500,"own":true,"fields":[["融合素材の種類数",4,1,99]],"personal":true,"phase":false,"fixed":true},{"i":379,"name":"ワンダー・ワンド","type":"spell","env":["1103","1209","1402"],"hint":"魔法使い族の攻＋500","op":"add","n":500,"equip":true,"phase":false,"fixed":false}];
// 収縮ちゃん　１体分の解決履歴。盤面・発動の可否は入力する側で確認する。
// 元々の数値、解決時の固定値、継続して参照する増減を分けて扱う。
globalThis.ShrinkEngine = (() => {
  "use strict";
  const rules = {
    fix: "【攻守を一定の数値にする効果に伴うステータス固定】",
    add: "【攻撃力・守備力の増減とマイナスの概念】",
    self: "【自身の効果によるステータスの変動と効果の無効化】"
  };
  const effects = {
    shrink: {name:"収縮", hint:"元々の攻撃力を半分に", spell:true, turn:true},
    gale: {name:"ＢＦ－疾風のゲイル", short:"ゲイル", hint:"現在の攻守を半分に固定", fieldMonster:true},
    mirror: {name:"銀幕の鏡壁", hint:"攻撃したモンスターの攻撃力を最後に半減", spell:true, aura:true, input:"attacker"},
    chalice: {name:"禁じられた聖杯", short:"聖杯", hint:"攻＋400・効果無効", spell:true, turn:true, delta:400},
    lance: {name:"禁じられた聖槍", short:"聖槍", hint:"攻−800・他の魔法・罠を受けない", spell:true, turn:true, delta:-800},
    mega: {name:"巨大化", hint:"ライフポイントに応じて元々の攻撃力の倍・半分", equip:true, input:"lp"},
    rush: {name:"突進", hint:"攻＋700", spell:true, turn:true, delta:700},
    honest: {name:"オネスト", hint:"光属性の攻＋戦闘相手の攻撃力", turn:true, input:"opponent"},
    kalut: {name:"ＢＦ－月影のカルート", short:"カルート", hint:"ＢＦの攻＋1400", delta:1400, turn:true},
    limiter: {name:"リミッター解除", short:"リミッター解除", hint:"機械族の攻を倍に固定・エンドフェイズに破壊", spell:true, turn:true},
    united: {name:"団結の力", hint:"攻守＋表側モンスター数×800", equip:true, input:"monsters", per:800, both:true},
    mage: {name:"魔導師の力", hint:"攻守＋魔法・罠の数×500", equip:true, input:"spells", per:500, both:true},
    garden: {name:"ブラック・ガーデン", short:"黒庭", hint:"処理時の攻撃力を半分に固定", spell:true},
    axe: {name:"デーモンの斧", hint:"攻＋1000", equip:true, delta:1000},
    drain: {name:"スキルドレイン", short:"スキドレ", hint:"フィールドのモンスター効果を無効化", aura:true, spell:true},
    gunner: {name:"カードガンナー", hint:"自身の攻＋墓地へ送った枚数×500", input:"sent", per:500, self:true, turn:true},
    junk: {name:"ジャンク・ウォリアー", hint:"自身の攻＋レベル２以下の合計攻撃力", input:"total", self:true},
    arms: {name:"アームズ・エイド", hint:"装備モンスターの攻＋1000", equip:true, delta:1000},
    solidarity: {name:"一族の結束", hint:"墓地の１種族と同じ種族の攻＋800", spell:true, aura:true, delta:800},
    tenki: {name:"炎舞－「天璣」", hint:"獣戦士族の攻＋100", spell:true, aura:true, delta:100},
    valley: {name:"王家の眠る谷-ネクロバレー", hint:"墓守の攻守＋500", spell:true, aura:true, both:true, delta:500},
    gachi: {name:"ガチガチガンテツ", hint:"攻守＋エクシーズ素材数×200", input:"material", per:200, both:true, aura:true, fieldMonster:true},
    brilliant: {name:"No.20 蟻岩土ブリリアント", hint:"自分のモンスターの攻＋300", delta:300, fieldMonster:true, group:true},
    // 汎用操作にはカード名を割り当てない。
    plus: {name:"アップ", generic:true, input:"amount", hint:"＋"},
    minus: {name:"ダウン", generic:true, input:"amount", hint:"−"},
    half: {name:"現在値を半分", generic:true, input:"scope", hint:"÷2"},
    double: {name:"現在値を倍", generic:true, input:"scope", hint:"×2"},
    fix: {name:"数値を固定", generic:true, input:"amount", hint:"＝"},
    original: {name:"元々の数値を変更", generic:true, input:"amount", hint:"元"},
    swap: {name:"攻守を入れ替え", generic:true, input:"swap", hint:"⇄"},
    negate: {name:"自身の効果を無効", generic:true, input:"duration", hint:"無効"}
  };
  const special = {
    "トラゴエディア": {label:"手札の枚数", min:0, max:100, initial:3, per:600, both:true},
    "魔導戦士ブレイカー": {label:"魔力カウンター", min:0, max:1, initial:1, per:300},
    "ガチガチガンテツ": {label:"エクシーズ素材の数", min:0, max:99, initial:2, per:200, both:true},
    "冥府の使者カイエントークン": {label:"受けた戦闘ダメージ", min:1, max:999999, initial:2400},
    "神獣王バルバロス": {label:"召喚方法", min:0, max:1, initial:0},
    "キメラテック・フォートレス・ドラゴン": {label:"融合素材の数", min:2, max:99, initial:2}
  };
  // DS①～②は同じ攻守として扱い、③は計算時の効果を解決した直後を表示。
  const gunner="カードガンナー", avatar="邪神アバター";
  const battleEffects={
    "TG ラッシュ・ライノ":{condition:"attack",amount:400,guide:"自分から攻撃すると、ダメージステップ中は攻撃力が４００アップ。直接攻撃でも適用します。"},
    "ライトロード・パラディン ジェイン":{condition:"monster",amount:300,guide:"相手モンスターに攻撃すると、ダメージステップ中は攻撃力が３００アップ。直接攻撃では上がりません。"},
    "サイファー・スカウター":{condition:"warrior",amount:2000,guide:"戦士族との戦闘では、ダメージ計算時のみ攻守が２０００アップ。攻撃された場合も発動します。"}
  };
  const roles={attack:"相手モンスターに攻撃",direct:"直接攻撃",receive:"攻撃を受ける"};
  const axes = ["atk","def"];
  const half = n => Math.round(n / 2);
  const floorZero = n => Math.max(0,n);
  const covers = (part,axis) => part.scope === "both" || part.scope === axis;
  const active = p => !p.ended && !p.disabled;
  const applies = p => active(p) && !p.paused;
  const library=globalThis.statLibrary;
  const byIndex=new Map(library.map(c=>[c.i,c])), byName=new Map(library.map(c=>[c.name,c]));
  const phaseRows=[42,144,146,226,308,362];
  for(const c of library){
    c.code=c.legacy||"c"+c.i;
    if(!c.legacy)effects[c.code]={...c,key:c.code};
    else Object.assign(effects[c.code],{i:c.i,phase:c.phase});
  }
  for(const i of [42,144,308]){
    const c=byIndex.get(i);
    battleEffects[c.name]={condition:i===308?'defense':'monster',amount:i===308?500:300,guide:c.hint+'。'};
  }
  const options={
    axis:[['atk','攻撃力'],['def','守備力']],
    split:[['me','自身 ＋500'],['other','相手 −1000']],
    light:[['me','自身の攻守 −500'],['other','相手の攻守 −1500']],
    gunman:[['me','自身の攻撃時 ＋1000'],['other','攻撃を受ける側 −500']],
    drainAtk:[['me','自身に加算'],['other','相手を半減']],
    granel:[['me','自身の上昇'],['other','相手を半減']],
    dullahan:[['me','自身の上昇'],['other','選んだ１体を半減']],
    tachyon:[['me','効果発動ごとに＋1000'],['other','他の攻守を元に戻し無効化']],
    aset:[['me','自身の元々の攻撃力'],['other','特殊召喚されたドラゴン族']],
    copy:[['me','攻撃力を得る'],['other','攻撃力０・効果無効']],
    oracle:[['me','自身を強化'],['other','相手の攻守を下げる']],
    prime:[['me','ダメージ計算時'],['reborn','自身の効果で特殊召喚']],
    evolve:[['less','自分のLPが少ない'],['more','多い'],['equal','同じ']],
    shield:[['atk','攻撃表示'],['def','守備表示']],
    radio:[['atk','攻撃表示'],['def','守備表示']],
    sea:[['up','魚・海竜・雷・水'],['down','機械・炎'],['none','その他']],
    success:[['field','フィールド ＋400'],['grave','墓地 ＋800']],
    tensen:[['both','対象の獣戦士族'],['field','他の獣戦士族']],
    dread:[['last','ドレッド・ルートが後'],['first','アバターが後']],
    until:[['this','このターンまで'],['next','次のターンまで']]
  };
  const number=(label,n=2000,lo=0,hi=999999)=>[label,n,lo,hi];
  function fields(c,mode){
    if(mode==='me'){
      if(c.op==='drainAtk')return [number('半減前の相手の攻撃力')];
      if(c.op==='granel')return [number('他の「機皇」の数',2,0,9)];
      if(c.op==='dullahan')return [number('自分の場のゴーストリックの数',1,1,11)];
      if(c.op==='copy')return [number('選択したエクシーズの攻撃力',2500)];
      if(c.op==='oracle')return [number('リリースしたレベルの合計',8,0,36)];
      if(c.op==='prime')return [number('場のモンスターのランクの合計',8,1,999)];
    }
    if(c.op==='dread')return [number('ドレッド・ルート自身の現在の攻撃力',4000)];
    return c.fields||[];
  }
  function modeOf(c,t,b){
    if(c.op==='prime')return b?'me':'reborn';
    if(c.mixed)return t.name===c.name?'me':'other';
    if(c.op==='sea')return ['魚族','海竜族','雷族','水族'].includes(t.race)?'up':['機械族','炎族'].includes(t.race)?'down':'none';
    return options[c.op]?.[0][0]||'';
  }
  function permitted(c,b,mode){
    if(c.op==='prime')return mode==='me'?b?.phase===3:!b;
    if(c.calc||c.at3||c.dsUse||c.preOnly){
      if(!b||b.phase>3||((c.duel||c.attackOnly)&&b.role==='direct')||(c.attackOnly&&b.role!=='attack'))return false;
      return c.preOnly?b.phase===1:c.dsUse||b.phase===3;
    }
    if(!b)return true;
    if(c.i===135&&mode==='other')return b.phase===1;
    if(c.i===219||c.i===92||c.i===321||c.i===12||c.i===371)return b.phase===4;
    if(c.i===348)return b.phase===1;
    return b.phase===1&&[57,114,120,139,186,218,235,264,265,345,375,377].includes(c.i);
  }
  function whyBlocked(c,t,b,mode,parts,before){
    if(c.personal && (!c.mixed || mode!=='other') && t.name!==c.name)return '自身の効果は計算対象を《'+c.name+'》に変更して試してください。';
    if(!permitted(c,b,mode))return (c.calc||c.at3||c.op==='prime'&&mode==='me')?'③ダメージ計算時に選択します。':c.preOnly?'②ダメージ計算前に選択します。':c.dsUse?'モンスターとの戦闘で①～③に選択します。':'現在の段階では選べません。ダメージステップの外で試してください。';
    if((c.i===358||c.i===204||c.i===359&&mode==='me')&&Math.min(before.atk,before.def)<500)return '攻撃力・守備力の両方が500以上必要です。';
    if((c.onceBattle||c.i===259&&mode==='me'||c.i===119)&&parts.some(x=>x.i===c.i&&x.battleId===b?.id))return 'この戦闘では使用済みです。';
    if((c.once||c.twice)&&parts.filter(p=>p.i===c.i&&!p.past).length>=(c.twice?2:1))return 'このターンの発動回数を使い切りました。';
    if(c.i===271&&parts.some(p=>p.i===271&&!p.past))return 'このターンはすでに登録済みです。';
    return '';
  }
  // 同じ効果が２体に作用するときは、計算対象側の処理だけを記録する。
  function makeParts(c,e,t,b,before,id){
    const mode=e.mode??modeOf(c,t,b),me=mode!=='other';
    const x=e.x??fields(c,mode)[0]?.[1]??1,y=e.y??fields(c,mode)[1]?.[1]??0;
    const p={...c,...e,id,mode,x,y,battleId:b?.id,scope:c.both?'both':c.defOnly?'def':'atk',spell:c.type!=='monster',custom:true};
    if(p.next||p.untilMine&&mode==='next')p.left=2;
    else if(p.untilMine)p.turn=true;
    const set=(atk,def)=>{p.fixed={};if(atk!=null)p.fixed.atk=atk;if(def!=null)p.fixed.def=def;};
    const halfNow=()=>set(half(before.atk),p.both?half(before.def):null);
    const both=(a,d)=>{p.pair={atk:a,def:d};p.scope='both'};
    const orig=(a,d)=>{p.orig={};if(a!=null)p.orig.atk=a;if(d!=null)p.orig.def=d};
    const extras=[];
    switch(p.op){
      case 'add':p.amount=p.n*x;break;
      case 'immune':p.amount=p.n*x;break;
      case 'orig':orig(p.defOnly?null:p.n*x,p.defOnly?p.n*x:null);break;
      case 'origHalf':orig(half(t.atk),half(t.def));break;
      case 'material':orig(x+y);break;
      case 'set':set(p.defOnly?null:p.n*x,p.defOnly||p.both?p.n*x:null);break;
      case 'half':halfNow();break;
      case 'double':set(before.atk*2);break;
      case 'baseDouble':set(before.base.atk*2);break;
      case 'axis':p.scope=mode;p.amount=p.n;break;
      case 'life':p.amount=p.i===49?Math.max(0,x-y):x-y;break;
      case 'cyber':p.amount=x+100*y;break;
      case 'halfGain':p.amount=half(x);break;
      case 'pairAdd':both(x,y);break;
      case 'gearPair':both(p.n,p.other);break;
      case 'pairHalf':both(half(x),half(y));break;
      case 'pairSet':set(x,y);break;
      case 'livePair':set(x,y);p.liveBase=true;break;
      case 'liveSet':set(x*p.n,p.both?x*p.n:null);p.liveBase=p.i!==378;break;
      case 'club':set(3000,0);break;
      case 'dice':set(Math.max(x,y)*700);break;
      case 'gunman':p.fieldMonster=true;p.amount=me?1000:-500;p.gunman=true;break;
      case 'nitro':p.amount=1000;break;
      case 'prime':if(mode==='me'){p.amount=x*200;p.calc=true}else set(t.atk*2);break;
      case 'split':p.amount=me?500:-1000;p.group=me;p.fieldMonster=true;break;
      case 'light':p.amount=me?-500:-1500;p.self=me;p.fieldMonster=true;p.turn=!me;break;
      case 'drainAtk':p.fieldMonster=true;if(me)p.amount=half(x);else halfNow();break;
      case 'granel':case 'dullahan':
        if(me){p.own=true;p.amount=x*p.n}else{p.fieldMonster=true;halfNow();p.turn=true}break;
      case 'aset':if(me){p.self=true;orig(1000)}else set(0,0);break;
      case 'copy':p.fieldMonster=true;if(me)set(x);else{set(0);p.suppress=true}break;
      case 'tachyon':p.fieldMonster=true;if(me){p.amount=1000;p.bp=true;p.self=true}else{p.suppress=true;set(before.base.atk,before.base.def)}break;
      case 'oracle':p.fieldMonster=true;if(me){p.self=true;p.amount=x*100}else{p.group=true;both(-2000,-2000)}break;
      case 'flip':set(before.def,before.atk);break;
      case 'flipBase':p.swapBase=true;break;
      case 'evolve':if(mode!=='equal')orig(mode==='less'?2400:1000);break;
      case 'shield':p.scope=mode;break;
      case 'radio':p.scope=mode;p.amount=mode==='atk'?800:1000;break;
      case 'sea':p.amount=mode==='up'?200:mode==='down'?-200:0;break;
      case 'success':p.amount=mode==='field'?400:800;break;
      case 'prism':p.amount=1000;break;
      case 'tensen':p.amount=300;if(mode==='both')extras.push({id:id+.01,key:'tensen700',name:p.name+'（＋700）',scope:'atk',amount:700,turn:true,spell:true,bonus:true});break;
      case 'empire':p.amount=500;break;
      case 'metal':p.amount=300;break;
      case 'alien':p.amount=-300*x;break;
      case 'pay':p.amount=-x;break;
      case 'pride':p.amount=Math.max(0,x-before.atk)+300;break;
      case 'dread':case 'plate':case 'sky':break;
      default:throw Error(c.name+': '+p.op);
    }
    if(p.own)p.aura=true;
    return [p,...extras];
  }
  function describeNew(p){
    const details=fields(p,p.mode).map(([label],i)=>label+' '+(i?p.y:p.x)).join('、');
    const opt=options[p.op]?.find(a=>a[0]===p.mode)?.[1]||'';
    const numeric=p.fixed||p.orig||p.pair;
    const signed=n=>(n>=0?'＋':'−')+Math.abs(n);
    const op=numeric?Object.keys(numeric).map(k=>(k==='atk'?'攻':'守')+(p.pair?signed(numeric[k]):' '+numeric[k])).join('　'):p.amount!=null?({atk:'攻',def:'守',both:'攻守'})[p.scope]+signed(p.amount):'';
    const when=p.calc?'ダメージ計算時のみ':p.bp?'バトルフェイズ終了まで':p.turn?'ターン終了まで':p.left?'次のターン終了まで':'';
    return [...new Set([details,opt,p.op==='tensen'&&p.mode==='both'?'攻＋700と継続分＋300':op||p.hint,when,p.suppress?'効果無効':''].filter(Boolean))].join(' ／ ');
  }
  function survivesShrink(p,era){
    return p.equip||p.aura||p.self||(p.group?era!=='1103':era==='1402');
  }
  function resolveFlags(parts) {
    const on = key => parts.some(p=>p.key===key && active(p));
    const lance=on("lance"),drain=on("drain");
    const negated=on("chalice")||on("negate")||parts.some(p=>active(p)&&p.suppress)||(drain&&!lance);
    for(const p of parts){
      if(!active(p))continue;
      p.paused=lance && (p.equip || (p.spell && p.aura))?"聖槍で中断"
       :(p.fieldMonster && p.aura && drain)||(p.own&&negated)?"無効中":"";
      if(negated && (p.self||[142,166,171,337,378].includes(p.i)))p.ended="無効で消失";
      if(negated && p.counter){p.x=0;p.amount=0}
    }
    return {lance,negated,drain};
  }
  function measure(target,era,parts,flags,battle){
    const valid=parts.filter(applies);
    const base={atk:target.atk??0,def:target.def??0};
    const original=p=>p.key==="original"||p.key==="swap"&&p.original||p.swapBase||p.orig||p.key==="barbaros";
    function changes(p,axis){
      return p.orig?p.orig[axis]!=null:p.key==="barbaros"?axis==="atk":original(p)&&covers(p,axis);
    }
    for(const p of valid){
      if(p.key==="original"){for(const a of axes)if(covers(p,a))base[a]=p.value}
      else if(p.key==="swap"&&p.original||p.swapBase)[base.atk,base.def]=[base.def,base.atk];
      else if(p.key==="barbaros")base.atk=1900;
      else if(p.orig)Object.assign(base,p.orig);
    }
    const duel=battle&&battle.role!=='direct',attackMode=battle?.role==='attack',calc=battle?.phase===3;
    const enemy=battle?.opponent??0;
    function stat(axis){
      const attack=axis==='atk',used=[];
      let anchor;
      for(const p of valid){
        if(p.fixed?.[axis]!=null || attack&&(p.key==='shrink'||p.key==='mega'&&p.value!=='equal'))anchor=p;
        if(changes(p,axis)&&anchor?.fixed?.[axis]!=null)anchor=undefined;
      }
      let n=base[axis], expr=String(n);
      if(anchor?.fixed?.[axis]!=null){
        n=anchor.fixed[axis];expr=n+(anchor.liveBase?'（効果で決定）':'（固定）');
      }else if(anchor){
        const twice=anchor.key==='mega'&&anchor.value==='less';
        if(anchor.key==='shrink')n=anchor.originalAtk;
        expr=String(n)+(twice?' × 2':' ÷ 2')+(!twice&&n%2?'（四捨五入）':'');
        n=twice?n*2:half(n);
      }
      function plus(v,p){
        if(!v)return;
        used.push(p.id);n+=v;expr+=' '+(v<0?'−':'＋')+' '+Math.abs(v)
      }
      function divide(p){
        used.push(p.id);
        expr=(n<0?'（'+expr+' → 0）':/[＋−]/.test(expr)?'（'+expr+'）':expr)+' ÷ 2'+(n>0&&n%2?'（四捨五入）':'');
        n=half(floorZero(n));
      }
      const later=[];
      for(const p of valid){
        if(!covers(p,axis)||(attack&&p.lostAtk))continue;
        if(p.op==='sky' || p.op==='metal'&&attack)later.push(p);
        if(p.op==='alien'&&!(calc&&duel&&battle.alien))continue;
        if(p.op==='empire'&&!calc||p.op==='prism'&&!battle||p.op==='nitro'&&!(calc&&p.usedAt===battle.id))continue;
        if(p.gunman && !(p.mode==='me'?attackMode:battle?.role==='receive'))continue;
        if(p.op==='gunman'&&p.mode==='other'&&!battle)continue;
        const during=p.op==='empire'||p.op==='alien'||p.gunman||p.op==='nitro';
        const order=during&&battle?battle.id:p.id;
        if(anchor&&order<anchor.id){
          if(anchor.fixed?.[axis]!=null)continue;
          if(anchor.key==='mega'&&!(p.equip||p.aura||(p.self&&era!=='1402')))continue;
          if(anchor.key==='shrink'&&!survivesShrink(p,era))continue;
        }
        const v=p.op==='shield'?base[attack?'def':'atk']:p.pair?p.pair[axis]:p.amount;
        if(v!=null)plus(v,p);
      }
      if(attack&&calc&&attackMode)for(const p of later){
        if(anchor?.fixed?.atk!=null&&p.id<anchor.id&&p.op==='metal')continue;
        if(p.op==='metal')plus(half(enemy),p);
        if(p.op==='sky'&&floorZero(n)<enemy)plus(1000,p);
      }
      if(calc&&duel)for(const p of valid.filter(p=>p.op==='plate'))divide(p);
      const roots=valid.filter(p=>p.op==='dread');
      if(target.name===avatar&&!flags.negated){
        const high=Math.max(0,...target.others,...roots.map(p=>p.x));
        n=high+100;used.length=0;expr=high+' ＋ 100';
      }
      for(const p of valid){
        if(p.op==='dread'&&!(target.name===avatar&&!flags.negated&&p.mode==='first'))divide(p);
        if(attack&&p.key==='mirror')divide(p);
      }
      return {value:floorZero(n),raw:n,expr,used,anchor:anchor?.id};
    }
    const a=stat('atk'),d=stat('def');
    return {atk:a.value,def:d.value,a,d,base,...flags};
  }
  // Replaying the actual order is different from unchecking earlier effects.
  function run(target,era,events) {
    const parts=[], rows=[];
    target={...target};
    const model=special[target.name];
    if (model?.per) parts.push({id:0,key:"counter",own:true,aura:true,scope:model.both?"both":"atk",
      value:target.count,amount:model.per*target.count,name:model.label,per:model.per});
    if (target.name==="冥府の使者カイエントークン")
      parts.push({id:0,key:"token",fixed:{atk:target.count,def:target.count}});
    if (target.name==="神獣王バルバロス" && target.count) parts.push({id:0,key:"barbaros"});
    let destroyed=false, battle=null, sent=0, waiting=false;
    const ability=battleEffects[target.name];
    if(target.name===avatar){
      target.atk=0;target.def=0;target.others=[];
    }
    function endBattle(){
      for(const part of parts) if((part.battle||part.calc) && !part.ended) part.ended="適用終了";
      battle=null;
    }
    const snapshot=()=>({battle:battle&&{...battle},sent,waiting,others:target.others||[]});
    function read() {
      const flags=resolveFlags(parts);
      if (flags.negated) {
        const b=parts.find(p=>p.key==="barbaros");
        if (b) b.ended="無効で消失";
        if (target.name==="キメラテック・フォートレス・ドラゴン") target.atk=0;
        const counter=parts.find(p=>p.key==="counter");
        if (counter && target.name==="魔導戦士ブレイカー") counter.value=counter.amount=0;
      }
      return {...measure(target,era,parts,flags,battle),...snapshot()};
    }
    const initial=read();
    let current=initial;
    events.forEach((e,index)=>{
      const id=index+1, before=current;
      const resolving=e.key==="resolve";
      if(resolving && !waiting) return;
      const key=resolving?"gunner":e.key, template=effects[key];
      const old=parts.find(p=>p.id===e.ref);
      let label=template?.name, note="", link=template?.generic ? rules.add : label, skipped=false;
      if (destroyed) return;
      if (resolving) {
        waiting=false;
      } else if (key==="gunner" || key==="send") {
        if (target.name!==gunner || battle || sent || ![1,2,3].includes(e.value)) return;
        sent=e.value;waiting=key==="send";
      }
      if(key==="garden"&&e.status&&e.status!=="field"){
        skipped=true;
      }else if(template&&parts.some(p=>p.i===101&&applies(p))&&template.i!==101&&!template.generic){
        note="他のカードの効果を受けません。";skipped=true;
      }else if (key==="send") {
        label="カードガンナーの発動";link=gunner;
        note="発動コストで"+sent+"枚を墓地へ送りました。解決前なので攻撃力はまだ上がりません。";
      } else if (key==="field") {
        if(target.name!==avatar || !Array.isArray(e.others) || e.others.length>9 ||
           e.others.some(n=>!Number.isInteger(n)||n<0||n>999999)) return;
        target.others=[...e.others];
        label="フィールドの変化";link=avatar;
        note=before.negated?"効果無効中。最高攻撃力だけを更新しました。":target.others.length?
          "他の最高攻撃力 "+Math.max(...target.others)+" ＋ 100 を攻守に適用します。":"参照できるモンスターがいないため、攻守は１００になります。";
      } else if(key==="enter"){
        if(waiting||battle||!Object.hasOwn(roles,e.role))return;
        battle={phase:1,id,role:e.role,opponent:e.opponent??0,defending:e.role==='attack'&&!!e.defending,warrior:e.role!=='direct'&&!!e.warrior,alien:!!e.alien};
        label='ダメージステップ開始';link=ability?target.name:null;note=roles[e.role]+'。';
        if(ability&&ability.condition!=='warrior'){
          const amount=target.name===byIndex.get(42).name&&e.role==='receive'?-500:
            (e.role==='attack'&&(ability.condition!=='defense'||battle.defending)||e.role==='direct'&&ability.condition==='attack')?ability.amount:0;
          if(amount){
            parts.push({key:'ds',name:target.name,scope:'atk',own:true,aura:true,battle:true,id,amount});
            note+=before.negated?'自身の効果は無効です。':'攻撃力'+(amount>0?'＋':'−')+Math.abs(amount)+'。';
          }else note+='自身の変動条件を満たしていません。';
        }else if(ability)note+=battle.warrior?'戦士族との戦闘。計算時に判定します。':'戦士族との戦闘ではありません。';
      }else if(key==='calculate'){
        if(battle?.phase!==1)return;
        battle={...battle,phase:3};
        label='ダメージ計算時';link=ability?target.name:null;
        note='計算時の効果を適用します。';
        for(const p of parts)if(p.op==='nitro'&&active(p)&&!p.usedAt)p.usedAt=battle.id;
        if(ability?.condition==='warrior'&&battle.warrior){
          if(before.negated)note='無効のため攻守は上がりません。';
          else{
            parts.push({key:'ds',name:target.name,scope:'both',self:true,calc:true,id,amount:ability.amount});
            note='戦士族との戦闘で誘発効果を解決。計算時のみ攻守＋2000。'
          }
        }
      }else if(key==='after'){
        if(battle?.phase!==3)return;
        battle={...battle,phase:4};label='ダメージ計算後';link=null;
        note='計算時のみの効果を終了しました。';
        for(const p of parts)if(p.calc&&!p.ended)p.ended='適用終了';
        if(target.name===byIndex.get(206).name&&!before.negated){
          const m=parts.find(p=>p.i===206&&active(p));
          if(m&&m.x>0){m.x--;m.amount=200*m.x;note+=' 素材を１つ取り除きました。'}
        }
      }else if(key==='exit'){
        if(!battle)return;
        endBattle();label='ダメージステップ終了';link=null;
        note='ダメージステップ中だけの変動を終了しました。';
      }else if(key==='bp'){
        if(waiting)return;
        endBattle();label='バトルフェイズ終了';link=null;note='バトルフェイズ中の変動を終了しました。';
        for(const p of parts)if(p.bp&&!p.ended)p.ended='適用終了';
      } else if (key==="end") {
        if(waiting)return;
        sent=0;
        endBattle();
        label="ターン終了";
        const pending=parts.some(p=>p.key==="limiter" && !p.ended);
        if (pending && !e.survives) {
          destroyed=true;
          note="《リミッター解除》の破壊を適用。モンスターはフィールドを離れます。";
          link="リミッター解除";
        } else {
          for(const p of parts){
            p.past=true;
            if(p.ended)continue;
            if(p.left)p.left--;
            if(p.turn||p.bp||p.left===0)p.ended="適用終了";
          }
          note=pending ? "破壊を免れた場合として、ターン中の効果を終了しました。" : "ターン中の効果を終了。継続中の効果は残ります。";
        }
      } else if(key==="reconfigure"){
        if(!old?.custom||old.ended)return;
        const c=byIndex.get(old.i);
        const next=makeParts(c,{...e,key:c.code},target,battle,current,old.id)[0];
        const ix=parts.indexOf(old);parts[ix]=next;
        label=c.name+'の条件変更';link=c.name;note=describeNew(next);
      } else if(template?.op && template.op!=='legacy'){
        const c=template,mode=e.mode??modeOf(c,target,battle);
        const unavailable=whyBlocked(c,target,battle,mode,parts,before);
        const add=makeParts(c,e,target,battle,before,id);
        const p=add[0];
        const held=p.own||p.equip||p.aura;
        if(unavailable){skipped=true;note=unavailable}
        else if(p.op==='pride'&&p.x<=before.atk){skipped=true;note='相手の攻撃力が上回っていません。'}
        else if(p.op==='pay'&&p.x%100){skipped=true;note='LPは100の倍数で指定してください。'}
        else if(p.spell&&before.lance&&!held){skipped=true;note='《禁じられた聖槍》で魔法・罠の効果を受けません。'}
        else if((p.fieldMonster&&!held&&before.drain)||(p.self&&!held&&before.negated)||(p.mixed&&mode==='me'&&!held&&before.negated)){
          skipped=true;note='効果無効のため適用しません。';
        }else if((p.i===101||p.own&&p.personal)&&parts.some(q=>q.i===p.i&&q.mode===p.mode&&active(q))){
          skipped=true;note='既に適用中です。条件の変更は「効果の変更・解除」で行えます。';
        }else{
          note=describeNew(p);
          if(p.op==='tachyon'&&mode==='other'){
            const probe=parts.concat([{key:'negate'}]).map(x=>({...x}));
            const state=measure(target,era,probe,resolveFlags(probe),battle);
            p.fixed={...state.base};
          }
          if(p.i===57&&before.lance)add.splice(1);
          parts.push(...add);
          if(p.op==='dread'&&target.name===avatar)note+=mode==='last'?'。最高値に100を加えた後に半減します。':'。アバターの効果を最後に適用します。';
          if(p.op==='drainAtk'&&mode==='me')note+='。相手の攻撃力は '+half(p.x)+'。';
          if(p.i===57&&mode==='both')note='対象に＋700（ターン中）、表側の間はさらに＋300。';
          if(p.i===358||p.i===204||p.i===359&&mode==='me')note='自身の攻守を500下げました。';
        }
      } else if (old) {
        label=old.name;
        link=old.key==="counter" ? target.name : old.generic ? rules.add : old.name;
        if (e.key==="adjust") {
          old.value=e.value;
          if (old.per) old.amount=old.per*e.value;
          label+="の条件変更";
          note=describe(old);
        } else if (key==="toggle") {
          old.disabled=!old.disabled;
          label+=old.disabled?"を無効化":"の無効を解除";
          note="継続中の効果を再計算します。";
        } else {
          old.ended=key==="break"?"破壊":"適用終了";
          label+=key==="break"?"を破壊":"の適用終了";
          note=old.key==="mirror" ? "この１枚による半減を終了し、残っている効果で再計算します。"
            : "固定された数値は、その前の増減が外れても変わりません。";
        }
      } else if (template) {
        if(key==="junk" && target.name!==template.name) return;

        const p={...template,...e,key,id,scope:e.scope || (template.both?"both":"atk")};
        if(resolving)p.value=sent;
        if (p.generic) {
          p.turn=e.duration==="turn";
          p.aura=["continuous","own"].includes(e.duration);
          p.own=e.duration==="own";
          p.self=e.duration==="self";
          if (key==="negate") link=rules.self;
          if (["fix","double","half","swap"].includes(key)) link=rules.fix;
          if (!["swap","negate"].includes(key)) label=({atk:"攻撃力",def:"守備力",both:"攻守"})[p.scope]+"　"+p.name;
          p.name=label;
        }
        if ((p.spell || p.equip) && before.lance && !p.equip && !p.aura) {
          skipped=true;
          note="《禁じられた聖槍》の適用中は他の魔法・罠の効果を受けません。";
          link="禁じられた聖槍";
        } else if ((p.self && before.negated) || (p.fieldMonster && !p.aura && before.drain)) {
          skipped=true;
          note="フィールドで効果が無効になっているため、数値は変わりません。";
          link=rules.self;
        } else {
          p.amount=p.per ? p.per*p.value : p.delta;
          if (["plus","minus","honest","junk"].includes(key)) p.amount=key==="minus"?-p.value:p.value;
          if (key==="mirror") {
            note=before.lance ? "《禁じられた聖槍》の適用中は半減しません。"
              : "攻撃終了後も半減は続きます。再び攻撃しても、同じ１枚でさらに半減することはありません。";
          } else if (key==="shrink") {
            p.originalAtk=before.base.atk;
            for (const prior of parts) {
              if (prior.fixed&&!prior.liveBase) delete prior.fixed.atk;
              if (prior.key==="shrink") prior.ended="上書き";
              if (!survivesShrink(prior,era)) prior.lostAtk=true;
            }
            const kept=[],lost=[];
            for(const q of parts)if(applies(q)&&covers(q,"atk")&&(q.amount||q.pair?.atk))(q.lostAtk?lost:kept).push(q.name);
            note="元々の攻撃力 "+before.base.atk+" ÷ 2。"+(kept.length?" 再計算する増減　"+kept.join("、")+"。":"")+(lost.length?" 打ち消す増減　"+lost.join("、")+"。":"");
            if(era==="1103"&&parts.some(q=>q.i===45&&q.mode==="me"))note+=" ガイアの当時の記録は調整中。ここでは再計算表に合わせています。";
          } else if (["gale","garden","limiter","half","double","fix"].includes(key)) {
            const twice=key==="double" || key==="limiter";
            p.fixed={};
            if (key==="gale") p.scope="both";
            for (const axis of axes) if (covers(p,axis))
              p.fixed[axis]=key==="fix" ? e.value : twice ? before[axis]*2 : half(before[axis]);
            note=key==="fix" ? `${e.value}に固定。` :
              axes.filter(a=>covers(p,a)).map(a=>`${a==="atk"?"攻":"守"} ${before[a]} ${twice?"×":"÷"} 2 ＝ ${p.fixed[a]}`).join("　");
            if (key==="limiter") note+="。エンドフェイズに破壊します。";
          } else if (key==="swap" && !e.original) {
            p.fixed={atk:before.def,def:before.atk};
            note="処理時の攻撃力と守備力を入れ替えて固定します。";
          } else note=describe(p);
          parts.push(p);
        }
      }
      current=read();
      if(key==='garden'&&e.status&&e.status!=='field'){
        note=e.status==='down'||era!=='1103'?'半減なし。ローズ・トークンを１体特殊召喚。':'半減なし。ローズ・トークンも特殊召喚しません。';
      }
      if(key==='mega'&&parts.some(p=>p.self&&p.amount&&applies(p))&&e.value!=='equal')note+=era==='1402'?' 先に解決した自己強化分は加算しません。':' 自身だけを強化した分も加算します。';
      if (key==="gunner") {
        label=resolving?"カードガンナーの解決":"カードガンナー";
        note=(resolving?"":"発動コストで"+sent+"枚を墓地へ。")+(skipped?
          "効果が無効でも、墓地へ送ったカードは戻りません。":"攻撃力＋"+(sent*500)+"（"+sent+" × 500）。ターン終了時まで適用します。");
      }
      if (target.name===avatar && !current.negated && !skipped && template && !destroyed && key!=="mirror" && template?.i!==165){
        note=(key==="shrink"?"《収縮》で攻撃力が一度０になり、すぐに":"他の変動の後に")+"《邪神アバター》の攻守を再計算します。";
      }
      if ((current.a.anchor===id || target.name===avatar && !current.negated && key!=="mirror" && template?.i!==165) && parts.some(p=>p.key==="mirror" && applies(p))) {
        note+=" 《銀幕の鏡壁》でさらに半減します。";
      }
      rows.push({id,key,label,note,link,before,after:current,skipped,destroyed});
    });
    return {initial,current,parts,rows,destroyed};
  }

  function describe(p) {
    if (p.key==="mega") return {less:"ライフポイントが相手より少ないため、元々の攻撃力の倍。",more:"ライフポイントが相手より多いため、元々の攻撃力の半分。",equal:"ライフポイントが同じため、攻撃力を変更しません。"}[p.value];
    if (p.key==="counter") return `${p.name}　${p.value} × ${p.per}`;
    if (p.key==="original") return `元々の数値を${p.value}に設定します。`;
    if (p.key==="swap") return "元々の攻撃力と守備力を入れ替え、増減を再計算します。";
    if (p.key==="negate") return "自身だけを変動させた発動効果の増減は、無効が解除されても戻りません。";
    if (p.per) return `${p.both?"攻守":"攻"}＋${p.value} × ${p.per} ＝ ＋${p.amount}`;
    if (p.generic || p.input==="opponent" || p.input==="total")
      return `${p.amount<0?"−":"＋"}${Math.abs(p.amount)}${p.aura?"（継続）":p.self?"（自身の発動効果）":p.turn?"（ターン中）":"（適用中）"}`;
    return p.hint;
  }
  return {run,effects,rules,special,roles,gunner,avatar,battleEffects,library,byName,byIndex,modeOf,fields,options,whyBlocked,permitted};
})();
