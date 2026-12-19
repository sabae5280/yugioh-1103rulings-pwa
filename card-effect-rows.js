// Each entry binds one printing to the existing overview, in printed order.
// "cid:version": [text fingerprint, basic-info fingerprint, passages]
// Passage: [label, notes (zero-based basic-info line numbers, [heading, line] pairs (text or line numbers) or short supplemental strings), optional properties].
// "length" splits a paragraph after that many characters. Never reorder the source text.
// targets: boolean, optional (additional processing), destroy (optional destruction), or varies (see individual choices).
// activation marks targeting on equip spell activation only.
// damageStep: true = no fixed stage, false = cannot activate, string = key in damageSteps.
// After editing text or basic info, refresh the two fingerprints only after reviewing the tags:
// fingerprint(text), fingerprint(basicLines(overview).join('\n')).
// Custom notes and version rules in card-profile.js have priority over these rows.
window.GBEffectRows = {
  "5741:v1": [262591350,1244657593,[["カードの発動",[2,3],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true}]]], // 大成仏
  "9279:v1": [2006549131,2780564867,[["誘発即時効果",[3],{"location":"手札","targets":false,"damageStep":false,"chain":true,"cost":"このカードを手札から墓地へ送って"}]]], // ドロール＆ロックバード
  "9778:v1": [3573062821,1768821663,[["カードの発動",[1,2,3],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true}]]], // 一時休戦
  "5474:v1": [486411234,3110175629,[["カードの発動",[2,3],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true}]]], // トゥーンのもくじ
  "5476:v1": [1028857850,3344490734,[["永続効果",[],{"chain":false}],["永続効果",[4]],["永続効果",[],{"chain":false}],["誘発効果（任意）",[],{"location":"フィールド","targets":false,"damageStep":"4","chain":true,"timing":"時の任意"}]]], // トゥーン・ヂェミナイ・エルフ
  "8085:v1": [1701142964,982096478,[["誘発効果（強制）",[],{"location":"フィールド","targets":false,"damageStep":false,"chain":true}],["起動効果",[4],{"location":"フィールド","targets":false,"damageStep":false,"chain":true,"cost":"自分の手札を任意の枚数墓地へ送る事で"}],["起動効果",[7],{"location":"フィールド","targets":false,"damageStep":false,"chain":true,"cost":"フィールド上に存在する魔力カウンターを全て取り除く事で"}]]], // マジックテンペスター
  "5651:v1": [2138080849,3201811778,[["リバース効果",[2,3],{"location":"フィールド","targets":true,"damageStep":"5","chain":true}]]], // 執念深き老魔術師
  "8716:v1": [252013639,1034455442,[["効果の発動",[2],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":"6","chain":true,"timing":"場合の任意"}]]], // ドラグニティ－コルセスカ
  "9956:v1": [443154285,2302055626,[["分類されない効果：召喚ルール",[2,3],{"chain":false}],["起動効果",[7],{"location":"フィールド","targets":true,"damageStep":false,"chain":true,"cost":"手札とデッキからドラゴン族モンスターを１体ずつ墓地へ送る事で"}]]], // ダークフレア・ドラゴン
  "7594:v1": [2519627796,2817788252,[["起動効果",[2,3],{"location":"フィールド","targets":true,"damageStep":false,"chain":true,"cost":"手札を１枚捨てる事で"}],["誘発効果（強制）",[6],{"location":"フィールド","targets":false,"damageStep":false,"chain":true}]]], // ライトロード・サモナー ルミナス
  "7593:v1": [527060487,2249576954,[["誘発効果（強制）",[2,3,4,5],{"location":"フィールド","targets":false,"damageStep":true,"chain":true}]]], // ライトロード・ウォリアー ガロス
  "7625:v1": [3746210633,1072444724,[["カードの発動",[1,3],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true,"cost":"手札から「ライトロード」と名のついたモンスターカード１枚を捨てて"}]]], // ソーラー・エクスチェンジ
  "10185:v1": [2032549790,3171215033,[["効果の適用",[2],{"chain":false}]]], // 先史遺産－ピラミッド・アイ・タブレット
  "5217:v1": [3806615449,2703307965,[["カードの発動",[2],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true,"cost":"手札を１枚捨てて"}]]], // ライトニング・ボルテックス
  "8970:v1": [3814388845,3305195770,[["召喚条件",[2]],["永続効果",[],{"chain":false}],["永続効果",[],{"chain":false}],["誘発効果（強制）",[9,10],{"location":"フィールド","targets":false,"damageStep":"6","chain":true}]]], // アルティメットサイキッカー
  "4310:v1": [377561886,1475886993,[["効果の適用",[1],{"activation":true,"targets":true,"chain":false}],["効果の発動",[7,8,9],{"location":"墓地","chain":true,"targets":false,"damageStep":true,"timing":"時の任意","cost":"モンスター１体を生け贄に捧げ"}]]], // デーモンの斧
  "4310:v2": [2069090211,1475886993,[["効果の適用",[1],{"activation":true,"targets":true,"chain":false}],["効果の発動",[7,8,9],{"location":"墓地","chain":true,"targets":false,"damageStep":true,"timing":"時の任意","cost":"モンスター１体を生け贄に捧げ"}]]], // デーモンの斧
  "4310:v3": [2614292246,1475886993,[["効果の適用",[1],{"activation":true,"targets":true,"chain":false}],["効果の発動",[7,8,9],{"location":"墓地","chain":true,"targets":false,"damageStep":true,"timing":"時の任意","cost":"自分フィールド上に存在するモンスター１体をリリースする"}]]], // デーモンの斧
  "4310:v4": [850680597,1475886993,[["効果の適用",[1],{"activation":true,"targets":true,"chain":false}],["効果の発動",[7,8,9],{"location":"墓地","chain":true,"targets":false,"damageStep":true,"timing":"時の任意","cost":"自分フィールド上に存在するモンスター１体をリリースする"}]]], // デーモンの斧
  "4905:v1": [2129844459,1345872639,[["カードの発動",[1,3,4],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":"12"}]]], // 突進
  "4905:v2": [3565290066,1345872639,[["カードの発動",[1,3,4],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":"12"}]]], // 突進
  "4905:v3": [2013581730,1345872639,[["カードの発動",[1,3,4],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":"12"}]]], // 突進
  "11043:v1": [2023687258,3361383243,[["分類されない効果：魔法カードとしてセット",[0,"魔法カード扱いでセットする際にチェーンブロックは作らない。"]],["誘発効果（強制）",["同時に複数枚が破壊され墓地へ送られた場合、それぞれの効果がチェーンを組んで発動する。"],{"location":"墓地","targets":false,"damageStep":true,"chain":true}],["誘発効果（強制）",[4,5],{"location":"フィールド","targets":false,"damageStep":true,"chain":true}]]], // アーティファクト－アイギス
  "11042:v1": [1783529016,191114458,[["分類されない効果：魔法カードとしてセット",[0,"魔法カード扱いでセットする際にチェーンブロックは作らない。"]],["誘発効果（強制）",["同時に複数枚が破壊され墓地へ送られた場合、それぞれの効果がチェーンを組んで発動する。"],{"location":"墓地","targets":false,"damageStep":true,"chain":true}],["誘発効果（任意）",[3,5,6],{"location":"フィールド","targets":true,"damageStep":true,"chain":true,"timing":"場合の任意"}]]], // アーティファクト－フェイルノート
  "11045:v1": [3752437504,491834895,[["分類されない効果：魔法カードとしてセット",[0,"魔法カード扱いでセットする際にチェーンブロックは作らない。"]],["誘発効果（強制）",["同時に複数枚が破壊され墓地へ送られた場合、それぞれの効果がチェーンを組んで発動する。"],{"location":"墓地","targets":false,"damageStep":true,"chain":true}],["誘発効果（任意）",[3,5,6],{"location":"手札","targets":false,"damageStep":false,"chain":true,"timing":"時の任意"}]]], // アーティファクト－ラブリュス
  "9846:v1": [2765556783,2407372334,[["起動効果",[4],{"location":"フィールド","targets":true,"damageStep":false,"chain":true,"cost":"このカードのエクシーズ素材を１つ取り除き"}]]], // 終焉の守護者アドレウス
  "10544:v1": [3098361182,347795435,[["カードの発動",[2,3,4,5,7,9,11,12,13],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true}],["名称ターン1",[15]]]], // 魔導書の神判
  "4951:v1": [1216253769,108980759,[["カードの発動",[1,3,4,5],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":false,"chain":true}]]], // DNA改造手術
  "10581:v1": [3574501216,3375004,[["起動効果",[4],{"location":"手札","targets":false,"damageStep":false,"chain":true,"cost":"ドラゴン族または炎属性のモンスター１体とこのカードを手札から捨てて"}],["名称ターン1",[6]]]], // 炎征竜－バーナー
  "10577:v1": [262223777,1030920050,[["起動効果",[4],{"location":"手札","targets":false,"damageStep":false,"chain":true,"cost":"ドラゴン族または水属性のモンスター１体とこのカードを手札から捨てて"}],["名称ターン1",[6]]]], // 水征竜－ストリーム
  "10576:v1": [833133934,3919181961,[["起動効果",[4],{"location":"手札","targets":false,"damageStep":false,"chain":true,"cost":"ドラゴン族または地属性のモンスター１体とこのカードを手札から捨てて"}],["名称ターン1",[6]]]], // 地征竜－リアクタン
  "10582:v1": [3392927804,350227679,[["起動効果",[4],{"location":"手札","targets":false,"damageStep":false,"chain":true,"cost":"ドラゴン族または風属性のモンスター１体とこのカードを手札から捨てて"}],["名称ターン1",[6]]]], // 風征竜－ライトニング
  "7633:v1": [1407306331,1308578336,[["効果の適用",[2,3],{"chain":false}],["効果外テキスト",[5,6,7,8],{"chain":false}]]], // デッキロック
  "6772:v1": [1524360508,4093732040,[["起動効果",[2,3,4,5],{"chain":true,"location":"モンスターゾーン","targets":true}]]], // N・ブラック・パンサー
  "6772:v2": [1377927838,4093732040,[["起動効果",[2,3,4,5],{"chain":true,"location":"モンスターゾーン","targets":true}]]], // N・ブラック・パンサー
  "7159:v1": [1635869619,4234540682,[["カードの発動",[1,2,3,5,7],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}]]], // コンバート・コンタクト
  "7906:v1": [291312326,2265997983,[["カードの発動",[1,2,4,5,7],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // D・スピードユニット
  "7906:v2": [3463096980,2265997983,[["カードの発動",[1,2,4,5,7],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // D・スピードユニット
  "7652:v1": [188597802,3122954173,[["効果の適用",[1,5,7,8,9,10,11],{"chain":false}]]], // サモンリミッター
  "7652:v2": [1762435926,3122954173,[["効果の適用",[1,5,7,8,9,10,11],{"chain":false}]]], // サモンリミッター
  "7857:v1": [116605054,2838440190,[["効果の適用",[2,3],{"chain":false}],["効果の適用",[7],{"chain":false}]]], // アンデットワールド
  "9796:v1": [2325028141,2772507945,[["カードの発動",["自分または相手がレベル５以上の効果モンスターを表側表示で特殊召喚した時に発動できる。",3,"効果処理時にそのモンスターが裏側表示になっている場合は除外しない。"],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}]]], // 深黒の落とし穴
  "8314:v1": [1162101893,1616176773,[["永続効果",[3,4],{"chain":false}]]], // スケイルモース
  "10168:v1": [1596767128,2758708667,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4],{"chain":false}],["誘発効果（任意）",["この効果には１ターンに１度の使用制限がない。"],{"chain":true,"location":"モンスターゾーン","targets":true}],["分類されない効果：バトルフェイズのスキップ",[10,11,12,13,14],{"chain":false}]]], // 地霊神グランソイル
  "10399:v1": [3765862084,1967843010,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4],{"chain":false}],["誘発効果（任意）",["対象のモンスターを破壊できなかった場合、ダメージを受ける処理は行わない。",9,10,11,12],{"chain":true,"location":"モンスターゾーン","targets":true}],["分類されない効果：バトルフェイズのスキップ",[15,16,17,18,19],{"chain":false}]]], // 炎霊神パイロレクス
  "10518:v1": [1677747654,3158696102,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4],{"chain":false}],["誘発効果（強制）",[8],{"chain":true,"location":"モンスターゾーン","targets":false}],["分類されない効果：バトルフェイズのスキップ",[11,12,13,14,15],{"chain":false}]]], // 風霊神ウィンドローズ
  "10539:v1": [4211165911,1473160934,[["装備条件",[1],{"activation":true,"targets":true,"chain":true,"location":"魔法＆罠ゾーン","damageStep":false}],["効果の適用",[5],{"chain":false}],["効果の適用",[],{"chain":false}],["効果の適用",[],{"chain":false}]]], // 最強の盾
  "9877:v1": [3763756531,2411001066,[["起動効果",[3,4],{"chain":true,"targets":true,"location":"モンスターゾーン"}],["分類されない効果：素材による効果付与",[8],{"chain":false}],["誘発効果（任意）",["エクシーズ召喚したモンスター自身の効果として発動する。"],{"chain":true,"targets":true,"location":"モンスターゾーン"}]]], // ガガガガール
  "10656:v1": [2809621057,149705893,[["起動効果",[4],{"chain":true,"location":"フィールド","targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除き"}],["永続効果",[9,10,11,12],{"chain":false}]]], // No.102 光天使グローリアス・ヘイロー
  "11073:v1": [3553933183,3336038948,[["永続効果",[3,4,5],{"chain":false}],["誘発効果（強制）",[8],{"chain":true,"location":"フィールド","targets":false,"damageStep":true}],["効果を得る条件",[10],{"chain":false}],["起動効果",[15,16,17,18,19],{"chain":true,"location":"フィールド","targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて"}]]], // CNo.102 光堕天使ノーブル・デーモン
  "11072:v1": [2761937268,2265635682,[["誘発即時効果",[5,6,7,8,9],{"chain":true,"location":"フィールド","targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除き"}],["誘発効果（任意）",[12,13],{"chain":true,"location":"墓地","targets":false,"damageStep":true,"timing":"時の任意"}]]], // CNo.103 神葬零嬢ラグナ・インフィニティ
  "10658:v1": [1014246652,1960833963,[["誘発即時効果",[2,5,6],{"chain":true,"location":"フィールド","targets":false,"damageStep":true,"cost":"このカードのエクシーズ素材を１つ取り除いて"}],["起動効果",[],{"chain":true,"location":"フィールド","targets":false,"damageStep":false}]]], // No.104 仮面魔踏士シャイニング
  "10659:v1": [404349657,1002077244,[["誘発効果（任意）",[4],{"chain":true,"location":"フィールド","targets":true,"damageStep":true,"timing":"時の任意"}],["効果を得る条件",[6],{"chain":false}],["誘発即時効果",[9,12,13,14,15],{"chain":true,"location":"フィールド","targets":false,"damageStep":true,"cost":"このカードのエクシーズ素材を１つ取り除いて"}]]], // CNo.104 仮面魔踏士アンブラル
  "10684:v1": [3234752359,1371610079,[["効果を得る条件",[1],{"chain":false}],["誘発即時効果",[4,5,6,7,8,9,10],{"chain":true,"location":"フィールド","targets":false,"damageStep":true}]]], // CNo.106 溶岩掌ジャイアント・ハンド・レッド
  "8627:v1": [3928243639,2669968390,[["誘発効果（強制）",[2,3,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // レプティレス・ガードナー
  "8627:v2": [4025208294,2669968390,[["誘発効果（強制）",[2,3,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // レプティレス・ガードナー
  "8628:v1": [3627118762,3000238773,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[5,6],{"chain":true,"location":"モンスターゾーン","targets":false}],["誘発効果（強制）",["自分のエンドフェイズごとに１度だけ発動する。"],{"chain":true,"location":"モンスターゾーン","targets":false}]]], // レプティレス・ナージャ
  "8628:v2": [2346050842,3000238773,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[5,6],{"chain":true,"location":"モンスターゾーン","targets":false}],["誘発効果（強制）",["自分のエンドフェイズごとに１度だけ発動する。"],{"chain":true,"location":"モンスターゾーン","targets":false}]]], // レプティレス・ナージャ
  "8458:v1": [687992201,1739723323,[["誘発効果（任意）",[2,4,5],{"chain":true,"location":"モンスターゾーン","targets":true,"timing":"時の任意","conditions":[["発動時・処理時","対象の攻撃力・表示形式","発動時と効果処理時の両方で、対象のモンスターが表側表示で攻撃力０である必要がある。"]]}]]], // レプティレス・バイパー
  "8458:v2": [3730772877,1739723323,[["誘発効果（任意）",[2,4,5],{"chain":true,"location":"モンスターゾーン","targets":true,"timing":"時の任意","conditions":[["発動時・処理時","対象の攻撃力・表示形式","発動時と効果処理時の両方で、対象のモンスターが表側表示で攻撃力０である必要がある。"]]}]]], // レプティレス・バイパー
  "7575:v1": [3196476139,2699582599,[["起動効果",[2,3,4,5],{"chain":true,"location":"モンスターゾーン","targets":true}],["誘発効果（任意）",[8,9],{"chain":true,"location":"墓地","timing":"時の任意","targets":false,"damageStep":true}]]], // クロス・ポーター
  "7575:v2": [413648657,2699582599,[["起動効果",[2,3,4,5],{"chain":true,"location":"モンスターゾーン","targets":true}],["誘発効果（任意）",[8,9],{"chain":true,"location":"墓地","timing":"時の任意","targets":false,"damageStep":true}]]], // クロス・ポーター
  "8187:v1": [1864495925,3113377401,[["誘発効果（任意）",[2,3],{"location":"モンスターゾーン","timing":"時の任意","chain":true,"targets":false}]]], // 深海のディーヴァ
  "8187:v2": [144793130,3113377401,[["誘発効果（任意）",[2,3],{"location":"モンスターゾーン","timing":"時の任意","chain":true,"targets":false}]]], // 深海のディーヴァ
  "9638:v1": [3166244544,636764403,[["起動効果",[3,4,5,7,8,9],{"location":"モンスターゾーン","chain":true,"targets":true,"cost":"手札から魚族・海竜族・水族モンスター１体をゲームから除外する"}]]], // エアジャチ
  "8629:v1": [1202586172,1306808321,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",["リリースできるのは表側表示で攻撃力が０のモンスターに限られる。",3,5,6],{"chain":false}],["起動効果",[9],{"location":"モンスターゾーン","chain":true,"targets":true}],["分類されない効果：存在できる枚数",["自分・相手フィールドを合わせて１体まで。"],{"chain":false}]]], // レプティレス・ヴァースキ
  "8629:v2": [82695073,1306808321,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",["リリースできるのは表側表示で攻撃力が０のモンスターに限られる。",3,5,6],{"chain":false}],["起動効果",[9],{"location":"モンスターゾーン","chain":true,"targets":true}],["分類されない効果：存在できる枚数",["自分・相手フィールドを合わせて１体まで。"],{"chain":false}]]], // レプティレス・ヴァースキ
  "4917:v1": [594651822,3883572326,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // UFOタートル
  "4917:v2": [4064148845,3883572326,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // UFOタートル
  "4917:v3": [485608421,3883572326,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // UFOタートル
  "4917:v4": [2619599193,3883572326,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // UFOタートル
  "8903:v1": [1258024389,3136662449,[["誘発効果（強制）",[2,3,4,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // ラヴァル炎樹海の妖女
  "8899:v1": [1692050380,408401700,[["誘発効果（任意）",[3,4,5],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // ラヴァルの炎車回し
  "9666:v1": [1397537746,2658566630,[["カードの発動",[1,2],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // 浮上
  "9666:v2": [1206554471,2658566630,[["カードの発動",[1,2],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // 浮上
  "9256:v1": [3095648494,1789935966,[["起動効果",[2,3,5,6],{"location":"モンスターゾーン","chain":true,"targets":false}]]], // 重爆撃禽 ボム・フェネクス
  "9173:v1": [2953086660,2360028802,[["誘発効果（任意）",[2,3],{"chain":true,"location":"リリース後の場所（墓地・除外など）","timing":"時の任意","targets":false}]]], // インヴェルズを呼ぶ者
  "9173:v2": [1001974507,2360028802,[["誘発効果（任意）",[2,3],{"chain":true,"location":"リリース後の場所（墓地・除外など）","timing":"時の任意","targets":false}]]], // インヴェルズを呼ぶ者
  "9175:v1": [185202908,1804071671,[["誘発効果（任意）",["相手フィールドのカード１枚または２枚を対象に取る。","対象のうち１枚がフィールドを離れていても、残りの１枚は持ち主の手札に戻す。"],{"chain":true,"location":"モンスターゾーン","timing":"時の任意","targets":true,"cost":"１０００ライフポイントを払う"}]]], // インヴェルズ・モース
  "9175:v2": [1538751171,1804071671,[["誘発効果（任意）",["相手フィールドのカード１枚または２枚を対象に取る。","対象のうち１枚がフィールドを離れていても、残りの１枚は持ち主の手札に戻す。"],{"chain":true,"location":"モンスターゾーン","timing":"時の任意","targets":true,"cost":"１０００ライフポイントを払う"}]]], // インヴェルズ・モース
  "7190:v1": [2705641317,4272875190,[["通常モンスター",[],{"chain":false}]]], // エーリアン・ソルジャー
  "9386:v1": [831947980,327888046,[["誘発効果（強制）",["このカードが自分フィールドから自分の墓地へ送られた時に、墓地で必ず発動する誘発効果。",2],{"targets":true,"location":"墓地","damageStep":true}]]], // インヴェルズの先鋭
  "7722:v1": [1578308922,4698784,[["誘発効果（強制）",[1,2,3],{"targets":true,"location":"モンスターゾーン","chain":true}],["誘発効果（任意）",[5,6,7],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣エクイテ
  "7722:v2": [1007747173,4698784,[["誘発効果（強制）",[1,2,3],{"targets":true,"location":"モンスターゾーン","chain":true}],["誘発効果（任意）",[5,6,7],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣エクイテ
  "7287:v1": [1962872621,3470663870,[["永続効果",["「剣闘獣」モンスターの効果で特殊召喚した場合、このカードの元々の守備力は2400になる。"]],["誘発効果（任意）",[3,4,5],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣ホプロムス
  "7287:v2": [4129545534,3470663870,[["永続効果",["「剣闘獣」モンスターの効果で特殊召喚した場合、このカードの元々の守備力は2400になる。"]],["誘発効果（任意）",[3,4,5],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣ホプロムス
  "7284:v1": [1631634631,3021285534,[["誘発効果（強制）",[1,2],{"targets":true,"location":"モンスターゾーン","chain":true}],["誘発効果（任意）",[4,5,6],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣ムルミロ
  "7284:v2": [1164717727,3021285534,[["誘発効果（強制）",[1,2],{"targets":true,"location":"モンスターゾーン","chain":true}],["誘発効果（任意）",[4,5,6],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣ムルミロ
  "8083:v1": [870020673,3876819968,[["誘発効果（任意）",[1],{"targets":true,"location":"モンスターゾーン","chain":true,"timing":"時の任意"}],["誘発効果（任意）",[3,4,5],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣レティアリィ
  "8083:v2": [680602133,3876819968,[["誘発効果（任意）",[1],{"targets":true,"location":"モンスターゾーン","chain":true,"timing":"時の任意"}],["誘発効果（任意）",[3,4,5],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣レティアリィ
  "4514:v1": [1561693435,2460678554,[["効果なし",[1,2]]]], // メカ・ザウルス
  "4514:v2": [910581993,2460678554,[["効果なし",[1,2]]]], // メカ・ザウルス
  "4049:v1": [1511708611,3902685306,[["効果なし",[1,2]]]], // カルボナーラ戦士
  "4049:v2": [2907748525,3902685306,[["効果なし",[1,2]]]], // カルボナーラ戦士
  "8388:v1": [1689403042,1511986864,[["永続効果",[3]],["誘発効果（任意）",[6,7],{"location":"モンスターゾーン","chain":true,"targets":true,"timing":"時の任意"}]]], // ドラグニティ－ドゥクス
  "8388:v2": [3355272526,1511986864,[["永続効果",[3]],["誘発効果（任意）",[6,7],{"location":"モンスターゾーン","chain":true,"targets":true,"timing":"時の任意"}]]], // ドラグニティ－ドゥクス
  "8389:v1": [2341477145,3232505337,[["誘発効果（任意）",[2,3],{"location":"モンスターゾーン","chain":true,"targets":true,"timing":"時の任意"}],["起動効果",[7,8],{"location":"モンスターゾーン","chain":true,"targets":true,"cost":"自分の魔法＆罠カードゾーンに存在する「ドラグニティ」と名のついたカード１枚を墓地へ送る事で"}]]], // ドラグニティ－レギオン
  "8389:v2": [3121768972,3232505337,[["誘発効果（任意）",[2,3],{"location":"モンスターゾーン","chain":true,"targets":true,"timing":"時の任意"}],["起動効果",[7,8],{"location":"モンスターゾーン","chain":true,"targets":true,"cost":"自分の魔法＆罠カードゾーンに表側表示で存在する「ドラグニティ」と名のついたカード１枚を墓地へ送って"}]]], // ドラグニティ－レギオン
  "5537:v1": [2339261902,1453185880,[["カードの発動",[1,2],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}]]], // テラ・フォーミング
  "5537:v2": [3254837912,1453185880,[["カードの発動",[1,2],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}]]], // テラ・フォーミング
  "5537:v3": [3148225856,1453185880,[["カードの発動",[1,2],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}]]], // テラ・フォーミング
  "8656:v1": [3204726171,2323440919,[["カードの発動",[1,4],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"cost":"手札から攻撃力１０００以下のドラゴン族チューナー１体を捨てて"}]]], // 調和の宝札
  "8656:v2": [1478118364,2323440919,[["カードの発動",[1,4],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"cost":"手札から攻撃力１０００以下のドラゴン族チューナー１体を捨てて"}]]], // 調和の宝札
  "5511:v1": [3856675804,4021273667,[["誘発効果（強制）",[2,3,4,6],{"location":"モンスターゾーン","chain":true,"targets":"varies","damageStep":"5"}]]], // 墓守の番兵
  "8667:v1": [2844123055,2036413239,[["カードの発動",[1,3],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // 墓守の石版
  "8667:v2": [699238706,2036413239,[["カードの発動",[1,3],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // 墓守の石版
  "7093:v1": [1079587320,3187465648,[["分類されない効果：召喚ルール",[2,3],{"chain":false}],["永続効果",[6]],["永続効果",[9]]]], // マジック・ストライカー
  "7093:v2": [587386806,3187465648,[["分類されない効果：召喚ルール",[2,3],{"chain":false}],["永続効果",[6]],["永続効果",[9]]]], // マジック・ストライカー
  "9957:v1": [3978249781,1695211389,[["誘発効果（強制）",[3,4],{"location":"墓地","chain":true,"targets":false,"damageStep":true}],["誘発効果（任意）",[10,11,12],{"location":"除外状態","chain":true,"targets":false,"damageStep":true}]]], // エクリプス・ワイバーン
  "8966:v1": [1856087650,2353242785,[["誘発効果（任意）",[2,3,4,5],{"location":"墓地","chain":true,"targets":false}]]], // シンクロ・フュージョニスト
  "4895:v1": [2316779686,616793572,[["カードの発動",[1,5],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // 成金ゴブリン
  "4895:v2": [48271639,616793572,[["カードの発動",[1,5],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // 成金ゴブリン
  "4895:v3": [4134104843,616793572,[["カードの発動",[1,5],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // 成金ゴブリン
  "6975:v1": [1937688919,3142114190,[["誘発効果（強制）",[3,4,5],{"chain":true,"targets":"varies","location":"墓地","damageStep":true}]]], // 暗黒界の策士 グリン
  "6975:v2": [617686534,3142114190,[["誘発効果（強制）",[3,4,5],{"chain":true,"targets":"varies","location":"墓地","damageStep":true}]]], // 暗黒界の策士 グリン
  "6975:v3": [2896306595,3142114190,[["誘発効果（強制）",[3,4,5],{"chain":true,"targets":"varies","location":"墓地","damageStep":true}]]], // 暗黒界の策士 グリン
  "6974:v1": [1755385238,3749820938,[["誘発効果（強制）",[3,4,5],{"chain":true,"targets":"varies","location":"墓地","damageStep":true}]]], // 暗黒界の刺客 カーキ
  "6974:v2": [1623415694,3749820938,[["誘発効果（強制）",[3,4,5],{"chain":true,"targets":"varies","location":"墓地","damageStep":true}]]], // 暗黒界の刺客 カーキ
  "6974:v3": [1030412139,3749820938,[["誘発効果（強制）",[3,4,5],{"chain":true,"targets":"varies","location":"墓地","damageStep":true}]]], // 暗黒界の刺客 カーキ
  "9499:v1": [1268173367,2565827035,[["分類されない効果：召喚ルール",[3],{"chain":false}]]], // 六武衆のご隠居
  "9339:v1": [389652394,1892037671,[["カードの発動",[1,2],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // 紫炎の狼煙
  "6672:v1": [2526412028,2562900384,[["カードの発動",[1,2],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // E－エマージェンシーコール
  "9760:v1": [4022805909,1396871130,[["起動効果",[3,4,5],{"chain":true,"location":"モンスターゾーン","targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて"}]]], // No.20 蟻岩土ブリリアント
  "7899:v1": [2174422149,2900348983,[["起動効果",[3],{"chain":true,"location":"モンスターゾーン","targets":false}],["誘発効果（強制）",[6],{"chain":true,"location":"モンスターゾーン","targets":false,"damageStep":"4"}]]], // C・ドラゴン
  "7899:v2": [1316902540,2900348983,[["起動効果",[3],{"chain":true,"location":"モンスターゾーン","targets":false}],["誘発効果（強制）",[6],{"chain":true,"location":"モンスターゾーン","targets":false,"damageStep":"4"}]]], // C・ドラゴン
  "7000:v1": [1585055331,2893002559,[["装備条件",[0],{"targets":true,"activation":true,"chain":true,"location":"魔法＆罠ゾーン","damageStep":false,"length":24}],["効果の適用",[],{"chain":false,"length":29}],["破壊の身代わり",[4],{"chain":false}]]], // 漆黒の名馬
  "6708:v1": [2874740767,387680017,[["カードの発動",[3,4],{"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // ライフチェンジャー
  "6444:v1": [1075172399,1743191753,[["カードの発動",[1,3,4,5],{"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}]]], // マジカル・エクスプロージョン
  "4431:v1": [662227749,90949676,[["起動効果",[2,5],{"chain":true,"targets":false,"location":"手札","cost":"手札からこのカードを捨て"}]]], // サンダー・ドラゴン
  "4431:v2": [3088156370,90949676,[["起動効果",[2,5],{"chain":true,"targets":false,"location":"手札","cost":"手札からこのカードを捨てる事で"}]]], // サンダー・ドラゴン
  "4431:v3": [2093266583,90949676,[["起動効果",[2,5],{"chain":true,"targets":false,"location":"手札","cost":"手札からこのカードを捨てる事で"}]]], // サンダー・ドラゴン
  "4431:v4": [1401144003,90949676,[["起動効果",[2,5],{"chain":true,"targets":false,"location":"手札","cost":"このカードを手札から捨てて"}]]], // サンダー・ドラゴン
  "7425:v1": [538040682,2483195479,[["永続効果",[2,3],{"chain":false}]]], // 黒曜岩竜
  "7425:v2": [2083651843,2483195479,[["永続効果",[2,3],{"chain":false}]]], // 黒曜岩竜
  "7096:v1": [2391664525,3488426515,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4,5],{"chain":false}],["起動効果",[13,14,15,16],{"chain":true,"targets":true,"location":"モンスターゾーン"}],["永続効果",[19],{"chain":false}],["永続効果",[9,10],{"chain":false}]]], // Ｄ－ＨＥＲＯ Ｂｌｏｏ－Ｄ
  "7096:v2": [641421017,3488426515,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4,5],{"chain":false}],["起動効果",[13,14,15,16],{"chain":true,"targets":true,"location":"モンスターゾーン"}],["永続効果",[19],{"chain":false}],["永続効果",[9,10],{"chain":false}]]], // Ｄ－ＨＥＲＯ Ｂｌｏｏ－Ｄ
  "8206:v1": [1072713800,734891970,[["カードの発動",[1,5,6],{"chain":true,"targets":true,"activation":true,"location":"魔法＆罠ゾーン","cost":"手札から「Ｄ」と名のついたモンスター１体を墓地へ送り","damageStep":false,"length":90}],["効果の適用",[8],{"chain":false,"length":24}],["効果の適用",[13],{"chain":false}]]], // D・リペアユニット
  "7782:v1": [1158454819,819576091,[["分類されない効果：召喚ルール",[],{"chain":false,"length":58}],["起動効果",[8],{"chain":true,"targets":true,"location":"モンスターゾーン","length":59}],["分類されない効果：存在できる枚数",[12],{"chain":false}]]], // 神禽王アレクトール
  "6619:v1": [2596059905,2096411578,[["カードの発動",[5,6,7],{"chain":true,"targets":true,"location":"フィールド","cost":"手札を１枚捨てる","damageStep":false}]]], // 因果切断
  "8855:v1": [2287452428,4177645721,[["カードの発動",[4,6,7],{"chain":true,"targets":false,"location":"フィールド","cost":"２０００ライフポイントを払って"}]]], // 混沌の落とし穴
  "5106:v1": [1347374676,3784920164,[["カードの発動・効果の適用",[3,4,8],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}]]], // 生贄封じの仮面
  "6268:v1": [4079180104,793114036,[["カードの発動",[2,4],{"chain":true,"targets":false,"location":"フィールド"}],["効果の適用",[7,8],{"chain":false}],["効果外テキスト",[12],{"chain":false}]]], // 闇の護封剣
  "4938:v2": [932143016,2964419822,[["カードの発動・効果の適用",[3,4],{"chain":true,"targets":false,"location":"フィールド"}],["維持コスト",[],{"chain":false,"cost":"１００ライフポイントを払う"}]]], // 平和の使者
  "8825:v1": [4106809592,1408830095,[["カードの発動",[],{"chain":true,"targets":false,"location":"フィールド","damageStep":false,"length":35}],["残存効果",[5,7],{"chain":false}]]], // 妨害電波
  "4964:v2": [1152394345,2116451381,[["カードの発動",[3,7],{"chain":true,"targets":true,"location":"フィールド"}]]], // 撲滅の使徒
  "5290:v1": [4197110389,2893904560,[["カードの発動",[3,4],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}]]], // 魔法効果の矢
  "5118:v3": [4229889529,2712885131,[["カードの発動",[2,3,8,9,11],{"chain":true,"targets":true,"location":"フィールド","damageStep":false}]]], // 融合解除
  "7314:v1": [3198798763,2430134218,[["カードの発動",[1,4],{"chain":true,"targets":true,"location":"フィールド","cost":"自分フィールド上に表側表示で存在する「六武衆」と名のついたモンスター１体を墓地へ送って","damageStep":false}]]], // 六武衆の理
  "7787:v1": [2560481978,2308578788,[["カードの発動・効果の適用",[3,4,5],{"chain":true,"targets":false,"location":"フィールド"}]]], // 召喚制限－パワーフィルター
  "5540:v1": [268748882,3991130225,[["カードの発動",[2,3,6,8],{"chain":true,"targets":false,"location":"フィールド"}]]], // 王家の生け贄
  "7399:v1": [498484299,1039788444,[["カードの発動・効果の適用",[3,4],{"chain":true,"targets":false,"location":"フィールド"}]]], // 強者の苦痛
  "8338:v1": [4275549599,2578930845,[["カードの発動",[2],{"chain":true,"targets":false,"location":"フィールド"}],["効果の発動",["攻撃を無効にされたモンスターは、攻撃を行ったモンスターとして扱わない。"],{"chain":true,"targets":false,"location":"フィールド"}]]], // 古の森
  "5606:v1": [2661474516,873180859,[["カードの発動",[3],{"chain":true,"targets":true,"location":"フィールド","cost":"１５００ライフポイントを払う","activation":true,"length":68}],["効果の適用",[],{"chain":false}]]], // 自律行動ユニット
  "5905:v1": [2738823579,3383610240,[["カードの発動",[2,3],{"chain":true,"targets":false,"location":"フィールド"}]]], // 地砕き
  "5328:v2": [2241928743,3412392667,[["カードの発動",[2],{"chain":true,"targets":false,"location":"フィールド"}]]], // 増援
  "5743:v1": [2288834557,116525966,[["カードの発動",[3,4],{"chain":true,"targets":true,"location":"フィールド"}]]], // ソウルテイカー
  "6999:v1": [1822282216,1752041348,[["カードの発動",[2,4],{"chain":true,"targets":true,"location":"フィールド","cost":"５００ライフポイントを払う","damageStep":false}]]], // ツイスター
  "4342:v2": [2710252963,3105548539,[["カードの発動",[3],{"chain":true,"targets":false,"location":"フィールド"}]]], // ブラック・ホール
  "5350:v2": [3791477012,607642753,[["カードの発動",[2,3],{"chain":true,"targets":false,"location":"フィールド","cost":"このカードを除く自分フィールド上の魔法または罠カードを墓地へ送る","damageStep":false}]]], // 非常食
  "6996:v1": [20307693,1205939881,[["カードの発動",[3,4],{"chain":true,"location":"魔法＆罠ゾーン","targets":false,"damageStep":false}]]], // 高等儀式術
  "6996:v2": [190921285,1205939881,[["カードの発動",[3,4],{"chain":true,"location":"魔法＆罠ゾーン","targets":false,"damageStep":false}]]], // 高等儀式術
  "6996:v3": [1587510052,1205939881,[["カードの発動",[3,4],{"chain":true,"location":"魔法＆罠ゾーン","targets":false,"damageStep":false}]]], // 高等儀式術
  "6502:v1": [3119711313,3486509925,[["誘発効果（強制）",[3,4,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // 暗黒界の狩人 ブラウ
  "6501:v1": [3451561529,820848766,[["誘発効果（強制）",[3,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // 暗黒界の尖兵 ベージ
  "7578:v1": [4217200147,2779790469,[["特殊召喚の手順",[2,3,4],{"chain":false}],["起動効果",[],{"chain":true,"location":"フィールド","targets":false,"cost":"自分フィールド上に存在するこのカード以外のカード１枚を墓地に送る"}],["誘発効果（強制）",[11,12],{"chain":true,"location":"フィールド","targets":false}],["通常召喚の制限",[14,15],{"chain":false}]]], // ヴォルカニック・クイーン
  "8191:v1": [4136943768,224324537,[["永続効果",[3],{"chain":false}]]], // Ｇ・Ｂ・ハンター
  "7561:v1": [1137952929,2956387387,[["分類されない効果：召喚ルール",[4],{"chain":false}],["起動効果",[9],{"chain":true,"location":"フィールド","targets":false,"cost":"手札から闇属性モンスター１体を捨てる"}]]], // ダーク・グレファー
  "4608:v2": [3345442266,2611485586,[["リバース効果",[4,5,6],{"chain":true,"location":"フィールド","targets":"returnToHand","damageStep":5}]]], // ペンギン・ソルジャー
  "8415:v1": [3339287875,108835612,[["誘発効果（任意）",[3,4,5],{"chain":true,"location":"フィールド","targets":false,"timing":"時の任意"}]]], // 魔轟神レイジオン
  "7549:v1": [2576162354,396494090,[["誘発効果（強制）",[3,4,6],{"chain":true,"location":"フィールド","targets":true}]]], // ミスト・ウォーム
  "9662:v1": [2631081920,3200193689,[["装備条件",[1,2],{"targets":true,"activation":true,"chain":true,"location":"魔法＆罠ゾーン","damageStep":false}],["効果の適用",[],{"chain":false}],["効果の発動",["自分のメインフェイズに発動できる。相手フィールドのモンスターに装備している場合は発動できない。"],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"cost":"自分フィールド上に存在するこのカードの装備モンスターとこのカードを墓地へ送る"}]]], // ワンダー・ワンド
  "7916:v1": [3649199286,1981173533,[["効果の適用",[2,7,8],{"chain":false}],["効果の適用",[5,7,8],{"chain":false}]]], // 魔法族の里
  "9295:v1": [4060351615,2819294465,[["分類されない効果：召喚ルール",[4,5,6],{"chain":false}],["誘発効果（強制）",[9,11],{"chain":true,"location":"フィールド","targets":false}]]], // 異次元の精霊
  "6794:v1": [1906942557,191486174,[["誘発効果（強制）",[5,6],{"chain":true,"location":"墓地","targets":false,"damageStep":true}],["分類されない効果：召喚ルール",[11],{"chain":false}]]], // ゼータ・レティキュラント
  "8205:v1": [1878977983,3044954651,[["装備条件",[2],{"targets":true,"activation":true,"chain":true,"location":"魔法＆罠ゾーン","damageStep":false}],["効果外テキスト",[4]],["効果の適用",[9,10,11],{"chain":false}],["効果の適用",[15],{"chain":false}],["効果の発動",[18,20],{"chain":true,"targets":false,"damageStep":"6","location":"魔法＆罠ゾーン"}]]], // ダブルツールD＆C
  "6039:v1": [473405923,2637821108,[["永続効果",[3,5],{"chain":false}],["効果外テキスト",[]]]], // グレイヴ・キーパー
  "6073:v1": [1444245377,820453629,[["永続効果",[5,6,7],{"chain":false}]]], // エンド・オブ・アヌビス
  "7359:v1": [330794393,660994977,[["起動効果",[],{"targets":true,"location":"墓地","cost":"墓地に存在するこのカードをゲームから除外する","chain":true}]]], // 馬頭鬼
  "7572:v1": [851306908,3681711594,[["起動効果",[4],{"chain":true,"location":"手札","targets":false,"cost":"このカードを手札から墓地に捨てる"}]]], // ヘカテリス
  "7572:v2": [2200147907,3681711594,[["起動効果",[4],{"chain":true,"location":"手札","targets":false,"cost":"このカードを手札から墓地へ捨てて"}]]], // ヘカテリス
  "6692:v1": [2996729557,378151605,[["誘発即時効果",[5,6],{"chain":true,"location":"手札","targets":false,"cost":"自分の手札からこのカードと天使族モンスター１体を墓地に送って","damageStep":true}]]], // 紫光の宣告者
  "4924:v1": [3684443777,3637597368,[["誘発効果（任意）",[3,4,5,6],{"chain":true,"location":"墓地","targets":false,"damageStep":6,"timing":"時の任意"}]]], // シャインエンジェル
  "4924:v2": [3657773216,3637597368,[["誘発効果（任意）",[3,4,5,6],{"chain":true,"location":"墓地","targets":false,"damageStep":6,"timing":"時の任意"}]]], // シャインエンジェル
  "4924:v3": [2944482872,3637597368,[["誘発効果（任意）",[3,4,5,6],{"chain":true,"location":"墓地","targets":false,"damageStep":6,"timing":"時の任意"}]]], // シャインエンジェル
  "4924:v4": [1403449574,3637597368,[["誘発効果（任意）",[3,4,5,6],{"chain":true,"location":"墓地","targets":false,"damageStep":6,"timing":"時の任意"}]]], // シャインエンジェル
  "9138:v1": [2568536560,4219546219,[["カードの発動",[2],{"chain":true,"location":"フィールド","targets":false,"cost":"効果モンスター以外の自分フィールド上に表側表示で存在するモンスター１体を墓地へ送って"}]]], // 馬の骨の対価
  "9138:v2": [1734492023,4219546219,[["カードの発動",[2],{"chain":true,"location":"フィールド","targets":false,"cost":"効果モンスター以外の自分フィールド上に表側表示で存在するモンスター１体を墓地へ送って"}]]], // 馬の骨の対価
  "6710:v1": [4178152199,1797647624,[["カードの発動",[3],{"chain":true,"location":"フィールド","targets":true,"damageStep":false,"length":31}],["効果の適用",[7],{"chain":false,"length":32}],["効果の適用",[10,11],{"chain":false}]]], // 奇跡の光臨
  "6710:v2": [3054048049,1797647624,[["カードの発動",[3],{"chain":true,"location":"フィールド","targets":true,"damageStep":false,"length":46}],["効果の適用",[7],{"chain":false,"length":32}],["効果の適用",[10,11],{"chain":false}]]], // 奇跡の光臨
  "4342:v4": [3340325368,3105548539,[["カードの発動",[3],{"chain":true,"targets":false,"location":"フィールド"}]]], // ブラック・ホール
  "4863:v4": [853615262,2456010703,[["カードの発動",[4,5],{"chain":true,"targets":false,"location":"フィールド","cost":"１０００ライフポイントを払って","damageStep":true}]]], // 盗賊の七つ道具
  "9488:v1": [3807466017,1598800462,[["分類されない効果：召喚ルール",["自分・相手フィールドの裏側守備表示のモンスターも数える。"],{"chain":false}],["誘発効果（任意）",[6,7,9],{"chain":true,"location":"墓地","targets":false}]]], // ＴＧ ストライカー
  "5905:v3": [723884081,3383610240,[["カードの発動",[2,3],{"chain":true,"targets":false,"location":"フィールド"}]]], // 地砕き
  "6709:v4": [3275967207,1661246434,[["カードの発動",[2,4,5,7],{"chain":true,"targets":true,"location":"フィールド","cost":"自分フィールド上の鳥獣族モンスター１体をリリースし","damageStep":false}]]], // ゴッドバードアタック
  "5328:v4": [3997823763,3412392667,[["カードの発動",[2],{"chain":true,"targets":false,"location":"フィールド"}]]], // 増援
  "9656:v1": [3067607748,4116278717,[["起動効果",[4],{"chain":true,"location":"フィールド","targets":false,"cost":"このカードのエクシーズ素材を１つ取り除く"}],["永続効果",[],{"chain":false}]]], // Ｎｏ．１７ リバイス・ドラゴン
  "6695:v1": [4118032043,2657214498,[["永続効果",[3,4,5,6,7],{"chain":false}]]], // 閃光の追放者
  "6502:v2": [3422515662,3486509925,[["誘発効果（強制）",[3,4,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // 暗黒界の狩人 ブラウ
  "6218:v1": [911671329,108042169,[["カードの発動",[2,3,5,6,7],{"chain":true,"targets":true,"location":"フィールド","damageStep":false,"activation":true}]]], // 心鎮壷
  "7549:v2": [1636494546,396494090,[["誘発効果（強制）",[3,4,6],{"chain":true,"location":"フィールド","targets":true}]]], // ミスト・ウォーム
  "6501:v2": [2066257080,820848766,[["誘発効果（強制）",[3,5],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // 暗黒界の尖兵 ベージ
  "8415:v2": [116524376,108835612,[["誘発効果（任意）",[3,4,5],{"chain":true,"location":"フィールド","targets":false,"timing":"時の任意"}]]], // 魔轟神レイジオン
  "7561:v2": [2534089070,2956387387,[["分類されない効果：召喚ルール",[4],{"chain":false}],["起動効果",[9],{"chain":true,"location":"フィールド","targets":false,"cost":"手札から闇属性モンスター１体を捨てる"}]]], // ダーク・グレファー
  "9319:v1": [2746708505,3181084072,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[6],{"chain":true,"location":"フィールド","targets":false}],["誘発効果（強制）",[9],{"chain":true,"location":"フィールド","targets":true,"damageStep":6}]]], // カラクリ忍者 九壱九
  "8855:v2": [4057288596,4177645721,[["カードの発動",[4,6,7],{"chain":true,"targets":false,"location":"フィールド","cost":"２０００ライフポイントを払って"}]]], // 混沌の落とし穴
  "9010:v1": [2836658526,4141443710,[["カードの発動",[2],{"chain":true,"targets":false,"location":"フィールド","damageStep":true}]]], // 威風堂々
  "5743:v2": [497530288,116525966,[["カードの発動",[3,4],{"chain":true,"targets":true,"location":"フィールド"}]]], // ソウルテイカー
  "5540:v2": [2457977354,3991130225,[["カードの発動",[2,3,6,8],{"chain":true,"targets":false,"location":"フィールド"}]]], // 王家の生け贄
  "9838:v1": [21018346,3066480304,[["召喚条件",[2,3],{"chain":false}],["永続効果",[],{"chain":false}]]], // Ｅ・ＨＥＲＯ エスクリダオ
  "5350:v3": [3803107005,607642753,[["カードの発動",[2,3],{"chain":true,"targets":false,"location":"フィールド","cost":"このカード以外の自分フィールド上に存在する魔法・罠カードを任意の枚数墓地へ送って","damageStep":false}]]], // 非常食
  "6999:v3": [943988438,1752041348,[["カードの発動",[2,4],{"chain":true,"targets":true,"location":"フィールド","cost":"５００ライフポイントを払って","damageStep":false}]]], // ツイスター
  "7463:v2": [3605747077,438711937,[["カードの発動",[4,5,6],{"chain":true,"targets":false,"location":"フィールド","cost":"手札を１枚捨てて","damageStep":false,"lingering":true}]]], // レインボー・ライフ
  "7787:v2": [4117290974,2308578788,[["カードの発動・効果の適用",[3,4,5],{"chain":true,"targets":false,"location":"フィールド"}]]], // 召喚制限－パワーフィルター
  "7016:v2": [3330003158,3539466792,[["カードの発動",[3,4,5,6],{"chain":true,"targets":false,"location":"フィールド","damageStep":true}]]], // 畳返し
  "8408:v2": [576320920,3736845884,[["永続効果",[],{"chain":false}]]], // Ａ・Ｏ・Ｊ Ｄ．Ｄ．チェッカー
  "8859:v1": [3947858626,969621077,[["カードの発動",[2,4,5,6],{"chain":true,"targets":true,"location":"フィールド","damageStep":false}],["効果の発動",[9,11,12],{"chain":true,"targets":true,"location":"墓地","damageStep":true}]]], // 荒野の大竜巻
  "4938:v3": [82002421,2964419822,[["カードの発動・効果の適用",[3,4],{"chain":true,"targets":false,"location":"フィールド"}],["維持コスト",[],{"chain":false,"cost":"１００ライフポイントを払う"}]]], // 平和の使者
  "5978:v1": [3355576922,394339024,[["カードの発動",["裏側守備表示のモンスターもリリースできる。",3,5,6],{"chain":true,"targets":false,"location":"フィールド","cost":"自分フィールド上のモンスター１体を生け贄に捧げる","damageStep":false}]]], // 神秘の中華なべ
  "6693:v1": [1015939492,1211057927,[["誘発即時効果",[5],{"chain":true,"location":"手札","targets":false,"cost":"自分の手札からこのカードと天使族モンスター１体を墓地に送って","damageStep":true}]]], // 緑光の宣告者
  "6434:v1": [1794416693,2170943834,[["カードの発動",[3],{"chain":true,"targets":false,"location":"フィールド","cost":"１０００ライフポイントを払う"}]]], // システム・ダウン
  "8191:v2": [2833428789,224324537,[["永続効果",[3],{"chain":false}]]], // Ｇ・Ｂ・ハンター
  "5514:v1": [902410559,63656583,[["誘発即時効果",[5],{"chain":true,"location":"手札","targets":false,"cost":"このカードを手札から墓地に送る","damageStep":false}]]], // 墓守の監視者
  "7578:v2": [2046423783,2779790469,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[2,3,4],{"chain":false}],["起動効果",[],{"chain":true,"location":"フィールド","targets":false,"cost":"このカード以外の自分フィールド上のカード１枚を墓地へ送る"}],["誘発効果（強制）",[11,12],{"chain":true,"location":"フィールド","targets":false}],["通常召喚の制限",[14,15],{"chain":false}]]], // ヴォルカニック・クイーン
  "5290:v3": [478290232,2893904560,[["カードの発動",[3,4],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}]]], // 魔法効果の矢
  "8585:v1": [48494074,1275062398,[["カードの発動・効果の適用",[3],{"chain":true,"targets":false,"location":"フィールド"}],["効果の適用",["フィールド魔法をセットすることはできる。"],{"chain":false}],["残存効果",["手札で破壊された場合や、発動を無効にされ破壊された場合にも適用する。"],{"chain":false}]]], // クローザー・フォレスト
  "5617:v1": [934186123,2554583696,[["カードの発動",[3],{"chain":true,"targets":false,"location":"フィールド","damageStep":true}],["選択する効果",[6,7],{"chain":true,"targets":false,"location":"フィールド"}],["選択する効果",[11,13],{"chain":true,"targets":false,"location":"フィールド","cost":"手札から魔法カード１枚を墓地に送る"}]]], // 八式対魔法多重結界
  "8825:v2": [923173516,1408830095,[["カードの発動",[],{"chain":true,"targets":false,"location":"フィールド","damageStep":false,"length":66}],["残存効果",[5,7],{"chain":false}]]], // 妨害電波
  "7399:v2": [684148363,1039788444,[["カードの発動・効果の適用",[3,4],{"chain":true,"targets":false,"location":"フィールド"}]]], // 強者の苦痛
  "4608:v4": [4129348050,2611485586,[["リバース効果",[4,5,6],{"chain":true,"location":"フィールド","targets":"returnToHand","damageStep":5}]]], // ペンギン・ソルジャー
  "7670:v1": [865927172,1019635904,[["誘発効果（強制）",[2,3],{"chain":true,"location":"墓地","targets":true,"damageStep":6}]]], // カースド・フィグ
  "7314:v2": [1242960715,2430134218,[["カードの発動",[1,4],{"chain":true,"targets":true,"location":"フィールド","cost":"自分フィールド上に表側表示で存在する「六武衆」と名のついたモンスター１体を墓地へ送って","damageStep":false}]]], // 六武衆の理
  "5606:v2": [99426984,873180859,[["カードの発動",[3],{"chain":true,"targets":true,"location":"フィールド","cost":"１５００ライフポイントを払う","activation":true,"length":65}],["効果の適用",[],{"chain":false}]]], // 自律行動ユニット
  "7942:v1": [271331111,2522685340,[["カードの発動",[2,3,5],{"chain":true,"targets":false,"location":"フィールド"}],["特殊召喚の制限",[8,9],{"chain":false}]]], // 平行世界融合
  "8513:v2": [3258363520,2198684732,[["カードの発動・効果の適用",[3,4,5,6],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}]]], // デビリアン・ソング
  "7383:v1": [973453228,3058667115,[["カードの発動",[4,5,6],{"chain":true,"targets":false,"location":"フィールド","damageStep":true}]]], // ヒーローズルール２
  "6450:v2": [3592564872,1587302060,[["カードの発動",[2,5,7,8],{"chain":true,"targets":false,"location":"フィールド","cost":"１０００ライフポイントを払って","damageStep":true}]]], // 方舟の選別
  "8230:v2": [2595448449,2603749052,[["カードの発動・効果の適用",[3,4,5,8,9,10],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}]]], // 超古代生物の墓場
  "5106:v3": [783067727,3784920164,[["カードの発動・効果の適用",[3,4,8],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}]]], // 生贄封じの仮面
  "6619:v3": [2216008137,2096411578,[["カードの発動",[5,6,7],{"chain":true,"targets":true,"location":"フィールド","cost":"手札を１枚捨てて","damageStep":false}]]], // 因果切断
  "6268:v2": [2155873905,793114036,[["カードの発動",[2,4],{"chain":true,"targets":false,"location":"フィールド"}],["効果の適用",[7,8],{"chain":false}],["効果外テキスト",[12],{"chain":false}]]], // 闇の護封剣
  "5118:v5": [4139533016,2712885131,[["カードの発動",[2,3,8,9,11],{"chain":true,"targets":true,"location":"フィールド","damageStep":false}]]], // 融合解除
  "4964:v4": [54707827,2116451381,[["カードの発動",[3,7],{"chain":true,"targets":true,"location":"フィールド"}]]], // 撲滅の使徒
  "8228:v2": [4053728816,1865258244,[["カードの発動",[2,4,5],{"chain":true,"targets":false,"location":"フィールド","damageStep":false}],["攻撃の制限",[9,10],{"chain":false}]]], // 無力の証明
  "7035:v1": [2342609988,1105802122,[["効果を得る条件",[2],{"chain":false}],["永続効果",[5,6,7],{"chain":false}]]], // エンジェルＯ７
  "8338:v2": [16819515,2578930845,[["カードの発動",[2],{"chain":true,"targets":false,"location":"フィールド"}],["効果の発動",["攻撃を無効にされたモンスターは、攻撃を行ったモンスターとして扱わない。"],{"chain":true,"targets":false,"location":"フィールド"}]]], // 古の森
  "7164:v1": [1817365681,2764803270,[["効果の発動",["「ヴェノム」モンスター以外の表側表示モンスターが存在しない場合は発動しない。"],{"chain":true,"targets":false,"location":"フィールド"}],["効果の適用",[],{"chain":false}],["効果の適用",["ヴェノムカウンターを置く前から攻撃力が０のモンスターは破壊されない。"],{"chain":false}]]], // ヴェノム・スワンプ
  "4659:v2": [1415037294,2700793618,[["カードの発動",[1],{"chain":true,"targets":false,"location":"フィールド"}]]], // 戦士抹殺
  "9544:v1": [1217509372,100585378,[["カードの発動",[2,7,8,9,10],{"chain":true,"targets":true,"location":"フィールド","damageStep":false}]]], // 六武派二刀流
  "5949:v1": [3953008887,2579990005,[["通常モンスター",[1,2],{"chain":false}]]], // 神聖なる球体
  "6796:v1": [1214467703,4182855120,[["通常モンスター",[],{"chain":false}]]], // セイバーザウルス
  "6960:v1": [2747508109,1035916290,[["通常モンスター",[],{"chain":false}]]], // ジェネティック・ワーウルフ
  "7807:v1": [3492181521,3600768971,[["通常モンスター・チューナー",[4],{"chain":false}]]], // ジェネクス・コントローラー
  "7276:v1": [790945891,1379688515,[["通常モンスター",[],{"chain":false}]]], // 六武衆の侍従
  "4007:v2": [4037676093,3770296854,[["通常モンスター",[4],{"chain":false}]]], // 青眼の白龍
  "8893:v1": [568111925,1395255053,[["通常モンスター",[4],{"chain":false}]]], // ジェムナイト・ガネット
  "8184:v1": [958345120,1605742472,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4,5],{"chain":false}],["誘発効果（強制）",[11,12],{"chain":true,"location":"墓地","targets":false,"damageStep":true}]]], // ギガストーン・オメガ
  "8811:v1": [2200989481,666479693,[["分類されない効果：召喚ルール",[4,5],{"chain":false}],["起動効果",[9],{"chain":true,"targets":true,"location":"フィールド","cost":"このカード以外の自分フィールド上に存在する「電池メン」と名のついたモンスター１体をリリースする"}]]], // 燃料電池メン
  "7603:v1": [4048081726,3217419315,[["誘発効果（任意）",[4,5],{"chain":true,"location":"フィールド","targets":false,"timing":"時の任意"}],["永続効果",["このカード自身も数に含める。",9],{"chain":false}]]], // 充電池メン
  "7604:v1": [2520426618,2995639091,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4,5],{"chain":false}],["起動効果",[10,11,13],{"chain":true,"targets":true,"location":"フィールド","cost":"自分の墓地に存在する雷族モンスター１体をゲームから除外する"}]]], // 電池メン－業務用
  "8810:v1": [2733931656,2143998137,[["誘発効果（任意）",[3,5],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5","timing":"時の任意"}]]], // 電池メン－単四型
  "7605:v1": [2834778214,3731563610,[["誘発効果（強制）",[2,3,5],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}],["誘発効果（強制）",[8],{"chain":true,"location":"墓地","targets":false,"damageStep":"6"}]]], // 電池メン－ボタン型
  "7647:v1": [4234690797,1775591166,[["カードの発動",[5,6,7],{"chain":true,"targets":true,"location":"魔法＆罠ゾーン","damageStep":false}],["効果処理",[],{"chain":false}],["効果処理",[14],{"chain":false}]]], // 携帯型バッテリー
  "8282:v1": [3655478577,314436265,[["カードの発動",[5,7,8,9],{"chain":true,"targets":true,"location":"魔法＆罠ゾーン","damageStep":false}]]], // ガトムズの緊急指令
  "5914:v1": [3029881800,3474200049,[["カードの発動",[2,5,6],{"targets":true,"location":"魔法＆罠ゾーン","damageStep":false,"chain":true}]]], // 強制脱出装置
  "8016:v1": [518121169,2038493486,[["分類されない効果：表示形式による効果の獲得",[]],["起動効果",[5,"このカード自身も破壊する対象にできる。"],{"targets":true,"cost":"「D・パッチン」以外の「D」と名のついたモンスター１体をリリースする","location":"フィールド","chain":true}],["永続効果",[9,"ダメージステップ中でも適用できる。"],{"chain":false}]]], // D・パッチン
  "7663:v1": [2623809931,1381075614,[["誘発効果（強制）",[5,6],{"location":"墓地","targets":false,"chain":true,"damageStep":true}]]], // オイスターマイスター
  "7386:v1": [2212717267,1500992117,[["召喚条件",[12]],["特殊召喚の手順",[4,5],{"chain":false}],["召喚条件",[7,8,9,10]]]], // トーチ・ゴーレム
  "6276:v1": [3014247420,648877184,[["効果の適用",[1,2,6,7,8],{"chain":false}],["効果処理",[12,13,14],{"chain":false}]]], // ポールポジション
  "6563:v1": [1789954642,3298842817,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",[4,5,6],{"chain":false}],["永続効果",[10],{"chain":false}],["起動効果",[16],{"chain":true,"location":"フィールド","targets":true}],["発動の制限",[17,18]]]], // 神炎皇ウリア
  "8173:v1": [1100518434,773239120,[["維持コスト",[2,3,4,5,6],{"chain":false,"cost":"手札から「コアキメイルの鋼核」１枚を墓地へ送る"}],["召喚の手順",[10,11],{"chain":false}],["永続効果",["ダメージ計算時に攻撃力と守備力の差を計算する。"],{"chain":false}],["永続効果",[19,20],{"chain":false}]]], // コアキメイル・ヴァラファール
  "8135:v1": [2859128462,1050978886,[["効果の適用",["発動した魔法カードの効果処理の直後に置く。",4],{"chain":false}],["効果の適用",[8,10],{"chain":false}],["効果の適用",[14,15,17],{"chain":false}],["効果の適用",["効果で破壊される場合、破壊する効果の処理時に取り除く。",22],{"chain":false}]]], // 魔法都市エンディミオン
  "9485:v1": [893177614,1908723679,[["永続効果",[3,4],{"chain":false}],["誘発効果（任意）",[8,10],{"chain":true,"location":"フィールド","targets":true,"timing":"時の任意"}]]], // 機皇兵グランエル・アイン
  "8363:v1": [141751078,2992480339,[["カードの発動",["自分の墓地の「コアキメイル」モンスター１体を対象とし、表側攻撃表示で特殊召喚する。"],{"targets":true,"chain":true,"damageStep":false,"location":"魔法＆罠ゾーン"}],["効果の発動",[7,9],{"targets":false,"chain":true,"location":"フィールド・墓地・除外状態"}],["効果の適用",["２つの破壊処理はいずれもダメージステップ中にも適用する。"],{"chain":false}]]], // コアの再練成
  "5353:v1": [3876582143,2505665286,[["永続効果",[3],{"chain":false}],["誘発効果（強制）",[7,10,11],{"chain":true,"location":"墓地","targets":true,"damageStep":true}]]], // カイザー・グライダー
  "6390:v1": [1268173367,2565827035,[["分類されない効果：召喚ルール",[3],{"chain":false}]]], // サイバー・ドラゴン
  "7850:v1": [2578338361,2995187100,[["誘発効果（強制）",[3,4,7],{"location":"墓地","chain":true,"targets":false,"damageStep":true}]]], // 伝説の白石
  "7850:v2": [789840321,2995187100,[["誘発効果（強制）",[3,4,7],{"location":"墓地","chain":true,"targets":false,"damageStep":true}]]], // 伝説の白石
  "5346:v1": [4275065194,557899015,[["カードの発動",[6,8,9,14,15],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"lingering":true}]]], // 超再生能力
  "5346:v2": [2465993974,557899015,[["カードの発動",[6,8,9,14,15],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"lingering":true}]]], // 超再生能力
  "5346:v3": [2240993364,557899015,[["カードの発動",[6,8,9,14,15],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"lingering":true}]]], // 超再生能力
  "6400:v1": [4110960415,3414403692,[["永続効果",["《スキルドレイン》などでこのカードの効果が無効になっている場合はリリースできる。"],{"chain":false}],["誘発効果（強制）",["特殊召喚に成功した場合には発動しない。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}],["起動効果",["特殊召喚するモンスターは効果処理時にデッキから選ぶ。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":false,"cost":"自分の手札から魔法カード１枚を捨てる"}]]], // 召喚僧サモンプリースト
  "6400:v2": [3914285128,3414403692,[["永続効果",["《スキルドレイン》などでこのカードの効果が無効になっている場合はリリースできる。"],{"chain":false}],["誘発効果（強制）",["特殊召喚に成功した場合には発動しない。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}],["起動効果",["特殊召喚するモンスターは効果処理時にデッキから選ぶ。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":false,"cost":"手札から魔法カード１枚を捨てる"}]]], // 召喚僧サモンプリースト
  "6400:v3": [794579519,3414403692,[["永続効果",["《スキルドレイン》などでこのカードの効果が無効になっている場合はリリースできる。"],{"chain":false}],["誘発効果（強制）",["特殊召喚に成功した場合には発動しない。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}],["起動効果",["特殊召喚するモンスターは効果処理時にデッキから選ぶ。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":false,"cost":"手札から魔法カード１枚を捨てる"}]]], // 召喚僧サモンプリースト
  "4842:v1": [1012681984,764706756,[["カードの発動",[1,2,3],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // 死者蘇生
  "4842:v2": [3653727679,764706756,[["カードの発動",[1,2,3],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"damageStep":false}]]], // 死者蘇生
  "7123:v1": [2998620696,2568546667,[["カードの発動",[1,5,6],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false,"cost":"自分の魔法＆罠カードゾーンに存在する「宝玉獣」と名のついたカード４枚を墓地へ送る"}]]], // 宝玉の氾濫
  "5780:v1": [3053551051,1087641092,[["特殊召喚の制限",[],{"chain":false}],["誘発効果（強制）",[10,11,12,"エンドフェイズに裏側表示で存在する場合は手札に戻らない。"],{"chain":true,"location":"フィールド","targets":false}],["誘発効果（強制）",["攻撃を受けてリバースした場合は、戦闘破壊が確定した自身を選べない。"],{"chain":true,"location":"フィールド","targets":true,"damageStep":"5"}]]], // 月読命
  "4262:v1": [3216063941,637785346,[["誘発効果（強制）",["一方がフィールドを離れていても、残ったモンスターを除外する。"],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}]]], // 異次元の戦士
  "5593:v1": [3211008580,4186566291,[["誘発効果（強制）",["相打ちでも相手モンスターだけを除外する。"],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}]]], // 異次元の狂獣
  "7827:v1": [3580369822,934695121,[["誘発効果（強制）",["攻撃された場合も、戦闘を行った光属性モンスターだけを除外する。"],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}]]], // A・O・J アンノウン・クラッシャー
  "6374:v1": [3110628822,2031393153,[["誘発効果（強制）",["相手モンスターがリバースした時に発動する効果とは同じチェーンを組む。除外してもその効果は無効にならない。"],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}]]], // 聖導騎士イシュザーク
  "5880:v1": [3598474262,860007965,[["誘発効果（任意）",["特殊召喚の後に別の処理が続く場合は発動できない。"],{"chain":true,"location":"フィールド","targets":true,"damageStep":true,"timing":"時の任意"}],["永続効果",["相打ちでも、戦闘で破壊した相手モンスターは墓地へ送られずに除外される。"],{"chain":false}],["分類されない効果：移動先の変更",["自身を除外するルール効果は、裏側表示のままフィールドを離れる場合には適用しない。"],{"chain":false}]]], // 混沌の黒魔術師
  "9219:v1": [64011092,3796317214,[["永続効果",["守備表示の場合も、ダメージ計算時のお互いの攻撃力を比較する。"],{"chain":false}],["誘発効果（強制）",["戦闘破壊を防ぐ処理の後、別にチェーンブロックを作る。"],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}]]], // 不退の荒武者
  "10156:v1": [4263454381,2254040574,[["誘発効果（強制）",[],{"chain":true,"location":"墓地","targets":false,"damageStep":"6"}],["永続効果",["墓地に魔法・罠カードしか存在しない場合も適用する。"],{"chain":false}],["誘発効果（任意）",["自身の戦闘破壊が決まっていても発動できる。"],{"chain":true,"location":"フィールド","targets":true,"damageStep":"5","timing":"時の任意"}]]], // マドルチェ・プディンセス
  "4880:v1": [2266610802,2898647467,[["誘発効果（強制）",["戦闘で破壊される場合も、墓地へ送られる前に発動する。"],{"chain":true,"location":"フィールド","targets":false,"damageStep":"5"}]]], // 幻影の壁
  "5488:v1": [3041826695,1488700936,[["永続効果",["他の自分のモンスターが存在しても適用する。"],{"chain":false}],["永続効果",["リバースした時に発動する効果を持つだけでは、リバース効果モンスターには該当しない。"],{"chain":false}]]], // ブレイドナイト
  "4930:v2": [3327927666,2271679052,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // キラー・トマト（DL1）
  "4930:v3": [304550087,2271679052,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // キラー・トマト（PS）
  "4930:v1": [3009140950,2271679052,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // キラー・トマト
  "4915:v1": [1265020443,1854035198,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // 巨大ネズミ
  "5423:v1": [4102926934,4155939201,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // ピラミッド・タートル
  "7094:v1": [3305570952,3507599418,[["誘発効果（強制）",["相手モンスターが既にフィールドを離れている場合は破壊できない。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6"}],["永続効果",["相手から攻撃された場合の戦闘ダメージは通常通り計算する。"],{"chain":false}]]], // ボマー・ドラゴン（DT08）
  "7094:v2": [153586348,3507599418,[["誘発効果（強制）",["相手モンスターが既にフィールドを離れている場合は破壊できない。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6"}],["永続効果",["相手から攻撃された場合の戦闘ダメージは通常通り計算する。"],{"chain":false}]]], // ボマー・ドラゴン
  "9096:v1": [2178352153,2013825859,[["永続効果",[],{"chain":false}],["誘発効果（強制）",["攻撃対象に選択された時点で表側攻撃表示の場合に発動する。"],{"chain":true,"location":"フィールド","targets":false}],["誘発効果（任意）",["同名カードも選べる。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // カラクリ兵 弐参六
  "6506:v1": [3953567646,1315537849,[["誘発効果（強制）",["手札から捨てられた場合は発動しない。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6"}]]], // 暗黒界の斥候 スカー
  "7517:v1": [2579401462,182173529,[["起動効果",["効果処理時に表側表示で存在しない場合も、デッキの一番上を除外する。"],{"chain":true,"location":"フィールド","targets":false}],["誘発効果（任意）",["裏側表示のまま破壊された場合も発動できる。"],{"chain":true,"location":"墓地","targets":true,"damageStep":"6","timing":"時の任意"}]]], // 次元合成師
  "5831:v1": [1921398602,4136918924,[["召喚条件",[],{"chain":false}],["特殊召喚の手順",["墓地の地属性モンスターを除外する手順は、モンスター効果として扱わない。"],{"chain":false}],["誘発効果（強制）",["自分の魔法・罠カードも破壊する。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6"}]]], // ギガンテス
  "7788:v1": [2412613046,1935581256,[["永続効果",["装備カード扱いの場合は「デスガエル」として扱わない。"],{"chain":false}],["永続効果",["２体並ぶと互いに相手の攻撃対象に選べなくなる。"],{"chain":false}],["誘発効果（任意）",["デッキ・墓地のどちらから手札に加えるかも効果処理時に決める。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // 魔知ガエル
  "8244:v1": [1654114996,3249947488,[["誘発効果（任意）",["墓地へ送られた後に別の処理が続く場合はタイミングを逃す。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"時の任意"}]]], // ナチュル・クリフ
  "10381:v1": [422701060,1835174205,[["誘発効果（任意）",["シンクロ素材として墓地へ送られた場合も発動できる。"],{"chain":true,"location":"墓地","targets":false,"damageStep":"6","timing":"場合の任意"}],["永続効果",["表側表示の「炎舞」罠カードも相手の効果による破壊から守る。"],{"chain":false}]]], // 捷炎星－セイヴン
  "9955:v1": [2217845752,1617643152,[["分類されない効果：召喚ルール",[],{"chain":false}],["分類されない効果：召喚ルール",["このカードが既に墓地に存在する必要がある。"],{"chain":false}],["誘発効果（任意）",["シンクロ素材として墓地へ送られた場合はタイミングを逃す。"],{"chain":true,"location":"墓地","targets":true,"damageStep":"6","timing":"時の任意"}]]], // ライトパルサー・ドラゴン
  "5427:v1": [850543475,2897495751,[["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}]]], // デス・ラクーダ
  "5427:v2": [3781307719,2897495751,[["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}]]], // デス・ラクーダ
  "9621:v1": [778167364,1474768371,[["誘発効果（任意）",[2,3,4],{"location":"フィールド","chain":true,"targets":false,"damageStep":false,"timing":"時の任意"}]]], // ゴブリンドバーグ
  "8804:v1": [2440691654,3349840880,[["維持コスト",[2,3,4,5],{"chain":false,"cost":"手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の岩石族モンスター１体を相手に見せる"}],["誘発即時効果",["既に表側表示の罠カードや墓地の罠カードの効果の発動にはチェーンできない。"],{"location":"フィールド","chain":true,"targets":false,"damageStep":true,"cost":"このカードをリリースして"}]]], // コアキメイル・サンドマン
    "6196:v1": [1061365536,2143534995,[["永続効果",[],{"chain":false}]]],
    "6196:v2": [1682505455,2143534995,[["永続効果",[],{"chain":false}]]],
    "5251:v1": [1720148693,2542611262,[["特殊召喚の手順",[],{"chain":false}],["永続効果",[],{"chain":false}]]],
    "5251:v2": [2188791603,2542611262,[["特殊召喚の手順",[],{"chain":false}],["永続効果",[],{"chain":false}]]],
    "5251:v3": [1431343253,2542611262,[["特殊召喚の手順",[],{"chain":false}],["永続効果",[],{"chain":false}]]],
    "5251:v4": [4134347535,2542611262,[["特殊召喚の手順",[],{"chain":false}],["永続効果",[],{"chain":false}]]],
    "6278:v1": [449968856,3691371792,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "4557:v1": [340893707,383988390,[["永続効果",[],{"chain":false}]]],
    "4557:v2": [2224197837,383988390,[["永続効果",[],{"chain":false}]]],
    "5020:v1": [2670999487,1326526737,[["永続効果",[],{"chain":false}]]],
    "5020:v2": [1616894610,1326526737,[["永続効果",[],{"chain":false}]]],
    "5020:v3": [63696680,1326526737,[["永続効果",[],{"chain":false}]]],
    "9746:v1": [188357428,598912981,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"4"}]]],
    "7413:v1": [1559986441,2512942098,[["効果の選択",[],{}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"cost":"このカードをゲームから除外する"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":true}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7413:v2": [3100614804,2512942098,[["効果の選択",[],{}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"cost":"このカードをゲームから除外する"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":true}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7413:v3": [2135694930,2512942098,[["効果の選択",[],{}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"cost":"このカードをゲームから除外する"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":true}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7413:v4": [2630902578,2512942098,[["効果の選択",[],{}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"cost":"このカードを除外して"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":true}],["起動効果",[],{"location":"フィールド","chain":true,"targets":true}]]],
    "8816:v1": [1230283532,299770331,[["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}]]],
    "8816:v2": [1922948254,299770331,[["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":false}]]],
    "7716:v1": [2270002533,478110161,[["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"cost":"８００ライフポイントを払う"}]]],
    "7716:v2": [2648167109,478110161,[["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"cost":"８００ライフポイントを払って"}]]],
    "10027:v1": [195667780,894062538,[["誘発効果（任意）",[],{"location":"墓地","chain":true,"targets":false}]]],
    "5113:v1": [3059791531,2013017746,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}],["維持コスト",[],{"chain":false,"cost":"５００ライフポイントを払う"}]]],
    "5113:v2": [1956973163,2013017746,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}],["維持コスト",[],{"chain":false,"cost":"５００ライフポイントを払う"}]]],
    "5113:v3": [3530810939,2013017746,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"damageStep":false}],["維持コスト",[],{"chain":false,"cost":"５００ライフポイントを払う"}]]],
    "5439:v1": [3547268320,1714793708,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "5439:v2": [2847284690,1714793708,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "5439:v3": [1647061889,1714793708,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "5439:v4": [2840662264,1714793708,[["効果の発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "11092:v1": [3507979999,1982704796,[["効果の適用",[],{"chain":false}],["効果の発動",[],{"location":"フィールドゾーン","chain":true,"targets":false}],["効果の適用",[],{"chain":false}]]],
    "9368:v1": [2227753429,3431665410,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"activation":true}],["効果外テキスト",[],{"chain":false}]]],
    "4887:v1": [822492138,1100805416,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "4887:v2": [3640125579,1100805416,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "4887:v3": [1643445348,1100805416,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "4887:v4": [2050480281,1100805416,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "4887:v5": [4033016747,1100805416,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "5493:v1": [2929416139,155903688,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "5493:v2": [1685772393,155903688,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}]]],
    "5124:v1": [3725793719,2945018676,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"activation":true}]]],
    "5124:v2": [3947830930,2945018676,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"activation":true}]]],
    "5124:v3": [3776191908,2945018676,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"activation":true}]]],
    "5124:v4": [3034115048,2945018676,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":true,"activation":true}]]],
    "8616:v1": [1003692701,2418154708,[["誘発効果（任意）",[],{"location":"手札","chain":true,"targets":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}],["永続効果",[],{"chain":false}]]],
    "10747:v1": [2165475422,962153612,[["効果外テキスト",[],{"chain":false}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false}],["誘発効果（任意）",[],{"location":"手札","chain":true,"targets":false}]]],
    "5990:v1": [2809217507,1344303250,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"cost":"１０００の倍数のライフポイントを払う"}]]],
    "5990:v2": [1221221710,1344303250,[["カードの発動",[],{"location":"魔法＆罠ゾーン","chain":true,"targets":false,"cost":"１０００の倍数のライフポイントを払って"}]]],
    "6103:v1": [1217501338,3728737237,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"このカードを墓地に送る"}]]],
    "9323:v1": [3791098619,4069613398,[["永続効果",[],{"chain":false}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}]]],
    "8813:v1": [1639793637,120807326,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}]]],
    "8259:v1": [1110542616,4035306368,[["永続効果",[],{"chain":false}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}]]],
    "8259:v2": [3209419445,4035306368,[["永続効果",[],{"chain":false}],["誘発効果（任意）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}]]],
    "6111:v1": [3401906826,1927027399,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}]]],
    "6185:v1": [3990331996,1434310403,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"1"}]]],
    "7591:v1": [3743981405,359201516,[["永続効果",[1,2],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7591:v2": [3001650122,359201516,[["永続効果",[1,2],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7591:v3": [678977033,359201516,[["永続効果",[1,2],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7591:v4": [3232362694,359201516,[["永続効果",[1,2],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "9378:v1": [3900984506,2152177159,[["誘発効果（任意）",[],{"location":"墓地","chain":true,"targets":true,"damageStep":true,"cost":"５００ライフポイントを払う"}],["装備中の効果",[],{"chain":false}]]],
    "9378:v2": [3237207812,2152177159,[["誘発効果（任意）",[],{"location":"墓地","chain":true,"targets":true,"damageStep":true,"cost":"５００ライフポイントを払う"}],["装備中の効果",[],{"chain":false}]]],
    "9378:v3": [2687731022,2152177159,[["誘発効果（任意）",[],{"location":"墓地","chain":true,"targets":true,"damageStep":true,"cost":"５００ライフポイントを払って"}],["装備中の効果",[],{"chain":false}]]],
    "8646:v1": [2885221259,95948490,[["永続効果",[],{"chain":false}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"手札の魔法カード１枚を相手に見せる"}],["分類されない効果：カード名の変更",[],{"chain":false}]]],
    "8646:v2": [3434223294,95948490,[["永続効果",[],{"chain":false}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"手札の魔法カード１枚を相手に見せる"}],["分類されない効果：カード名の変更",[],{"chain":false}]]],
    "8646:v3": [2756755669,95948490,[["永続効果",[],{"chain":false}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"手札の魔法カード１枚を相手に見せて"}],["分類されない効果：カード名の変更",[],{"chain":false}]]],
    "8414:v1": [3993019525,1327684073,[["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"3","cost":"自分の墓地に存在する鳥獣族モンスター１体をゲームから除外して"}]]],
    "8414:v2": [1742251343,1327684073,[["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"3","cost":"自分の墓地の鳥獣族モンスター１体をゲームから除外して"}]]],
    "10503:v1": [3921135140,1814217210,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}],["永続効果",[],{"chain":false}],["永続効果",[],{"chain":false}],["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"3","cost":"トークン１体をリリースして"}]]],
    "10217:v1": [3865290901,993670522,[["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":"12","cost":"このカードのエクシーズ素材を１つ取り除き"}]]],
    "7171:v1": [1113898390,1200332150,[["特殊召喚の手順",[],{"chain":false}],["効果外テキスト",[],{"chain":false}],["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"12","cost":"自分フィールド上の「宝玉獣」と名のついたモンスターを全て墓地に送る"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"自分の墓地に存在する「宝玉獣」と名のついたモンスターを全てゲームから除外する"}]]],
    "7171:v2": [997521552,1200332150,[["特殊召喚の手順",[],{"chain":false}],["効果外テキスト",[],{"chain":false}],["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"12","cost":"自分フィールド上の「宝玉獣」と名のついたモンスターを全て墓地へ送る"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"自分の墓地の「宝玉獣」と名のついたモンスターを全てゲームから除外する"}]]],
    "7171:v3": [2444582196,1200332150,[["特殊召喚の手順",[],{"chain":false}],["効果外テキスト",[],{"chain":false}],["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"12","cost":"自分フィールド上の「宝玉獣」と名のついたモンスターを全て墓地へ送る"}],["起動効果",[],{"location":"フィールド","chain":true,"targets":false,"cost":"自分の墓地の「宝玉獣」と名のついたモンスターを全てゲームから除外する"}]]],
    "10708:v1": [3402758775,637503473,[["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き"}],["選択する効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":false}],["選択する効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":false}],["選択する効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":"12"}]]],
    "4762:v1": [2286969059,1679622756,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"2"}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"4"}]]],
    "4762:v2": [4012419374,1679622756,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"2"}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"4"}]]],
    "6387:v1": [2914373846,331411967,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"2"}]]],
    "6387:v2": [752066059,331411967,[["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"2"}]]],
    "7409:v1": [474680792,496697720,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"2"}],["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}],["誘発効果（任意）",[],{"location":"破壊後の場所（墓地・除外など）","chain":true,"targets":false,"damageStep":true,"timing":"時の任意"}]]],
    "7409:v2": [1596645160,496697720,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false,"damageStep":"2"}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}],["誘発効果（任意）",[],{"location":"破壊後の場所（墓地・除外など）","chain":true,"targets":false,"damageStep":true,"timing":"時の任意"}]]],
    "10939:v1": [3537569821,4228469023,[["永続効果",[],{"chain":false}],["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":"12","cost":"このカードのエクシーズ素材を１つ取り除き"}],["誘発効果（任意）",[],{"location":"墓地","chain":true,"targets":true,"damageStep":true}]]],
    "10855:v1": [3151371635,2622675726,[["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":"12","cost":"このカードのエクシーズ素材を１つ取り除き"}]]],
    "11021:v1": [3045035736,2487203612,[["永続効果",[],{"chain":false}],["誘発即時効果",[],{"location":"フィールド","chain":true,"targets":true,"damageStep":"12","cost":"このカードのエクシーズ素材を１つ取り除き"}]]],
    "5028:v1": [983100676,329267881,[["永続効果",[],{"chain":false}]]],
    "5028:v2": [3734837098,329267881,[["永続効果",[],{"chain":false}]]],
    "7824:v1": [1552588610,4101753808,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7824:v2": [916634478,4101753808,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}]]],
    "7990:v1": [985268276,2989288971,[["永続効果",[],{"chain":false}]]],
    "7279:v1": [1337210521,2586384163,[["永続効果",[],{"chain":false}],["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","chain":true,"targets":false}],["起動効果",[],{"location":"フィールド","chain":true,"targets":true,"cost":"このカードに乗っているフォッグカウンターを２つ取り除く"}]]],
    "5627:v1": [683266277,1916947918,[["効果の適用",[],{"chain":false}]]],
    "6523:v1": [3815957756,2826374688,[["効果の適用",[],{"chain":false}]]],
  "5301:v1": [1931650074,263385183,[["永続効果",[1,2,3,4,5],{"chain":false}],["召喚条件",[7],{"chain":false}]]],
  "5301:v2": [4255037387,263385183,[["永続効果",[1,2,3,4,5],{"chain":false}],["召喚条件",[7],{"chain":false}]]],
  "5301:v3": [1166743010,263385183,[["召喚条件",[7],{"chain":false}],["永続効果",[1,2,3,4,5],{"chain":false}]]],
  "7851:v1": [2953087373,2215440411,[["永続効果",[1,2,3],{"chain":false}]]],
  "7851:v2": [1666031608,2215440411,[["永続効果",[1,2,3],{"chain":false}]]],
  "9291:v1": [3418069413,2456480050,[["カードの発動",[1,4],{"location":"魔法＆罠ゾーン","targets":false,"damageStep":true}],["効果処理",[]]]],
  "5426:v1": [184803411,3904443996,[["誘発効果（任意）",[1],{"location":"フィールド","targets":false,"damageStep":"4","timing":"時の任意"}],["選択する効果",[2],{"targets":false,"location":"フィールド"}],["選択する効果",[3],{"targets":false,"location":"フィールド"}]]],
  "5426:v2": [3205869942,3904443996,[["誘発効果（任意）",[1],{"location":"フィールド","targets":false,"damageStep":"4","timing":"時の任意"}],["選択する効果",[2],{"targets":false,"location":"フィールド"}],["選択する効果",[3],{"targets":false,"location":"フィールド"}]]],
  "5023:v1": [3858988552,2779736059,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[4],{"location":"フィールド","targets":false,"damageStep":"4"}]]],
  "5023:v2": [3297722575,2779736059,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[4],{"location":"フィールド","targets":false,"damageStep":"4"}]]],
  "5023:v3": [2196257673,2779736059,[["永続効果",[],{"chain":false}],["誘発効果（強制）",[4],{"location":"フィールド","targets":false,"damageStep":"4"}]]],
  "7046:v1": [3468499868,3410437131,[["分類されない効果：召喚ルール",[2],{"chain":false}],["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","targets":false,"damageStep":"4"}],["永続効果",[],{"chain":false}]]],
  "7046:v2": [4000371487,3410437131,[["分類されない効果：召喚ルール",[2],{"chain":false}],["永続効果",[],{"chain":false}],["誘発効果（強制）",[],{"location":"フィールド","targets":false,"damageStep":"4"}],["永続効果",[],{"chain":false}]]],
  "4758:v1": [1320615102,1336699213,[["永続効果",[1,2,3,4],{"chain":false}]]],
  "4758:v2": [3630681600,1336699213,[["永続効果",[1,2,3,4],{"chain":false}]]],
  "4758:v3": [636289676,1336699213,[["永続効果",[1,2,3,4],{"chain":false}]]],
  "4758:v4": [1745087992,1336699213,[["永続効果",[1,2,3,4],{"chain":false}]]],
  "6968:v1": [2367658272,1808521267,[["誘発効果（強制）",[3],{"targets":false,"location":"フィールド","damageStep":"1","conditions":[["発動時・処理時","他の「六武衆」","どちらの時点でも《六武衆－イロウ》以外の表側表示の「六武衆」が必要。"]]}],["永続効果",[7,8,9],{"chain":false}]]], // 六武衆－イロウ
  "6968:v2": [96005291,1808521267,[["誘発効果（強制）",[3],{"targets":false,"location":"フィールド","damageStep":"1","conditions":[["発動時・処理時","他の「六武衆」","どちらの時点でも《六武衆－イロウ》以外の表側表示の「六武衆」が必要。"]]}],["永続効果",[7,8,9],{"chain":false}]]], // 六武衆－イロウ
  "10918:v1": [3003588582,3128164714,[["誘発効果（任意）",[2],{"targets":true,"location":"フィールド","damageStep":"5","timing":"時の任意"}],["誘発効果（任意）",[5],{"targets":true,"location":"墓地","damageStep":true}],["効果の適用",[6]]]], // 墓守の伏兵
  "10917:v1": [4159685309,2103630856,[["誘発効果（任意）",[2],{"targets":false,"location":"墓地","damageStep":"6","timing":"時の任意"}]]], // 墓守の使徒
  "10952:v1": [946508041,4233132623,[["カードの発動",[1,2],{"targets":false,"location":"魔法＆罠ゾーン","damageStep":false}],["効果の適用",[],{"chain":false}],["効果の適用",[6,7],{"chain":false}]]], // ネクロバレーの祭殿
  "10962:v1": [501244449,1636592119,[["カードの発動",[1,2],{"targets":false,"location":"魔法＆罠ゾーン","damageStep":true}],["効果処理",[6]],["名称ターン1",[]]]], // ネクロバレーの王墓
  "10919:v1": [1148800892,1759359243,[["永続効果",[2]],["永続効果",[5]],["永続効果",[7]]]], // 墓守の祈祷師
  "10920:v1": [2650533387,3469003202,[["召喚の手順",[1,2]],["誘発効果（任意）",[4],{"targets":false,"location":"フィールド","timing":"時の任意"}],["選択する効果",[5],{"targets":false}],["選択する効果",[],{"targets":false}],["選択する効果",[],{"targets":false}]]], // 墓守の審神者
  "5830:v1": [2291815635,4065101970,[["召喚条件",[]],["特殊召喚の手順",[2,3]],["誘発効果（強制）",[6],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // フェンリル
  "8753:v1": [3645346418,3663559816,[["誘発効果（任意）",[2],{"targets":false,"location":"墓地","timing":"時の任意","damageStep":"6"}]]], // XX－セイバー エマーズブレイド
  "9031:v1": [3644261446,2836661457,[["誘発効果（任意）",[2,3],{"targets":false,"location":"墓地"}]]], // XX－セイバー ダークソウル
  "8038:v2": [207243312,1529374821,[["誘発効果（強制）",["チェーン２以降でシンクロ召喚された場合も、一連のチェーン処理後に発動する。"],{"location":"フィールド","targets":false}],["永続効果",["裏側表示になったり、一時的に除外されたりすると、置かれていた魔力カウンターをすべて失う。"]],["起動効果",["取り除く魔力カウンターは、自分の他のカードに置かれたものでもよい。"],{"targets":true,"location":"フィールド","cost":"自分フィールド上の魔力カウンターを１つ取り除く"}]]], // アーカナイト・マジシャン
  "11046:v1": [2513103070,3892915015,[["分類されない効果：魔法カードとしてセット",[0,"手札から魔法カード扱いで魔法＆罠ゾーンにセットできる。セットの際にチェーンブロックは作らない。"]],["誘発効果（強制）",["相手ターンに魔法＆罠ゾーンでセットされたまま破壊され、墓地へ送られた場合に必ず発動する。モンスターゾーンで破壊された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":true}],["誘発効果（強制）",[3,4],{"location":"フィールド","targets":false,"damageStep":true,"conditions":[["発動時・処理時","自身が自分の場に表側","ドロー効果の処理時にこのカードが自分の場に表側表示で存在しなければ、ドローしない。"]]}],["分類されない効果：存在できる枚数",["自分フィールドに表側表示で存在できる同名カードは１体まで。相手フィールドの枚数は数えない。"]]]], // アーティファクト－カドケウス
  "11078:v1": [619750207,2095901738,[["誘発即時効果",["発動時に、どちらの効果を使用するかを選択する。"],{"targets":false,"location":"フィールド"}],["選択する効果",[2,3,4],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false}],["選択する効果",[6,7,8],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false}]]], // アーティファクト－デュランダル
  "11101:v1": [4255230773,2009792179,[["カードの発動",[[5,6]],{"targets":false,"location":"魔法＆罠ゾーン"}],["効果の発動",[4],{"targets":true,"location":"墓地","damageStep":true}]]], // アーティファクトの神智
  "11041:v1": [761942028,2791195686,[["分類されない効果：魔法カードとしてセット",[0,"手札から魔法カード扱いで魔法＆罠ゾーンにセットできる。セットの際にチェーンブロックは作らない。"]],["誘発効果（強制）",["相手ターンに魔法＆罠ゾーンでセットされたまま破壊され、墓地へ送られた場合に必ず発動する。モンスターゾーンで破壊された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":true}],["誘発効果（強制）",[2,3],{"targets":false,"location":"フィールド","damageStep":true}]]], // アーティファクト－ベガルタ
  "11089:v1": [573005812,1046245583,[["カードの発動",[1,2,3],{"targets":true,"location":"魔法＆罠ゾーン"}],["効果の発動",["このカードが複数枚同時に破壊されても、スキップするのは次の相手のバトルフェイズ１回のみ。"],{"location":"墓地","damageStep":true,"targets":false}]]], // アーティファクト・ムーブメント
  "11040:v1": [674663009,3657693989,[["分類されない効果：魔法カードとしてセット",[0,"手札から魔法カード扱いで魔法＆罠ゾーンにセットできる。セットの際にチェーンブロックは作らない。"]],["誘発効果（強制）",["相手ターンに魔法＆罠ゾーンでセットされたまま破壊され、墓地へ送られた場合に必ず発動する。モンスターゾーンで破壊された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":true}],["誘発効果（任意）",["破壊するカードは効果処理時に選ぶ。"],{"targets":false,"location":"フィールド","damageStep":true}]]], // アーティファクト－モラルタ
  "10466:v1": [2191881044,507560644,[["起動効果",[3],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["誘発即時効果",[7,8,9],{"cost":"手札を１枚捨てて","targets":false,"location":"フィールド"}]]], // アーマーカッパー
  "8320:v1": [1202141290,3520330469,[["分類されない効果：召喚ルール",[1,2],{"chain":false}],["誘発効果（強制）",["相手モンスターを戦闘で破壊した[DS表⑥ダメージステップ終了時]に、フィールドで必ず発動する誘発効果。",5,6,7],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // アーマード・サイキッカー
  "7987:v2": [3865820097,3328985914,[["起動効果",[1,4],{"location":"フィールド","targets":true,"length":39}],["効果の発動",[6,"魔法＆罠ゾーンで発動する、スペルスピード1の装備魔法カードの効果。",8],{"location":"魔法＆罠ゾーン","targets":false,"conditions":[["処理時","装備モンスターの状態","装備先を失えば特殊召喚できない。コントロールが移っただけなら、この効果を発動した側に特殊召喚する。"]]}],["装備中の効果",[10,11]],["効果の発動",[13,14,15,16,17],{"location":"魔法＆罠ゾーン","damageStep":"6","targets":false,"conditions":[["処理時","戦闘破壊したモンスターが墓地","処理前にそのモンスターが墓地を離れた場合、ダメージは与えない。"]]}]]], // アームズ・エイド
  "7493:v2": [1380865946,2411996916,[["カードの発動",[5,"カードの発動時に処理する効果。",8],{"targets":false,"cost":"自分のデッキの一番上のカード１枚を墓地へ送って","location":"魔法＆罠ゾーン"}],["発動条件",[1,2,3]]]], // アームズ・ホール
  "7552:v2": [1056927778,1063208139,[["誘発効果（強制）",[2,3],{"targets":false,"location":"フィールド","damageStep":"1"}]]], // A・O・J カタストル
  "8409:v2": [3747722693,3251694972,[["誘発即時効果",[2,5,6,8],{"targets":true,"location":"手札","damageStep":false,"cost":"このカードを手札から墓地へ捨てて"}]]], // A・O・J サイクルリーダー
  "8417:v2": [1465208538,2084125887,[["起動効果",[2,3],{"location":"フィールド","targets":"varies","conditions":[["発動時のみ","相手の場に光属性","発動後、このカードや相手の光属性モンスターが場を離れたり裏側表示になっても、選んだ効果を処理する。"]]}],["選択する効果",[5],{"targets":true}],["選択する効果",[8],{"targets":false,"cost":"手札を１枚墓地へ送る"}],["選択する効果",[12,13],{"targets":false,"cost":"自分の手札を全て墓地へ送る"}]]], // Ａ・Ｏ・Ｊ ディサイシブ・アームズ
  "8763:v1": [332668545,1828131133,[["起動効果",["コストとして手札を1枚捨て、自分の墓地のレベル4以下の機械族モンスター1体を対象に取る。",2,4,5,6],{"targets":true,"location":"フィールド","cost":"手札を１枚捨てる"}]]], // Ａ・ジェネクス・アクセル
  "8711:v2": [4230937167,3022013148,[["誘発効果（任意）",[1,"相手フィールドのカード1枚を対象に取って発動し、そのカードを破壊する。"],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["発動時のみ","召喚したモンスターの属性","処理前にこのカードや召喚したモンスターの属性が変わった場合、または表側で存在しなくなった場合も、対象を破壊する。"]]}]]], // Ａ・ジェネクス・クラッシャー
  "8709:v2": [1552628193,2353791645,[["起動効果",[2,4,5,6,8,9],{"targets":false,"location":"手札","cost":"自分フィールド上に表側表示で存在するモンスター１体を手札に戻して"}]]], // Ａ・ジェネクス・バードマン
  "7825:v2": [1512928284,1394396764,[["誘発効果（強制）",[2,4,5],{"targets":true,"location":"墓地","damageStep":"6","conditions":[["処理時","残った対象","２枚のうち１枚だけが場を離れた場合は、残る１枚を破壊する。"]]}]]], // A・ボム
  "6673:v1": [3544442358,2580854589,[["カードの発動",[1,2,"効果処理時に、自分フィールドの表側表示の「Ｅ・ＨＥＲＯ」カードを数え、その枚数と同じ数の魔法・罠カードを自分・相手フィールドから選んで破壊する。このカード自身は選べない。",5,7],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // Ｒ－ライトジャスティス
  "10588:v1": [3625350820,507594661,[["誘発効果（任意）",[4,5,6],{"targets":false,"location":"フィールド"}],["誘発即時効果",[9,11],{"targets":false,"location":"フィールド"}],["名称ターン1",[13,14]]]], // 青き眼の乙女
  "5560:v2": [2266933562,100998026,[["カードの発動",[2,4,5,6,7],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["発動時・処理時","対象が自分の場","相手がコントロールを得て、処理時に対象が相手の場に存在する場合、除外しない。"]]}]]], // 亜空間物質転送装置
  "10342:v1": [396046797,704081587,[["カードの発動",[1,2,3,"特殊召喚するモンスターは効果処理時に選ぶ。"],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[6,7,8,9,10,11,12]]]], // アクセル・ライト
  "7151:v3": [470528987,4274486406,[["カードの発動",[1,3],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","墓地の対象","効果処理時に対象のうち1体だけが墓地に残っている場合は、その1体を手札に加える。2体とも墓地を離れている場合は、手札に加える処理を行わない。"]]}]]], // 悪夢再び
  "4965:v5": [2246522557,1916474471,[["カードの発動",[1,2,3,5,6,7],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","墓地の対象","効果処理時に片方の対象が墓地を離れていた場合などは、処理できる側のみ特殊召喚する。"]]}]]], // 浅すぎた墓穴
  "10278:v1": [2548326299,3309961034,[["装備条件",[],{"targets":true,"activation":true}],["効果の適用",[]],["効果の適用",[5,6,7],{"chain":false}]]], // アビスケイル－クラーケン
  "10420:v1": [347001089,1564083610,[["装備条件",[],{"targets":true,"activation":true}],["効果の適用",[],{"length":25}],["効果の適用",[5,6,7,8],{"chain":false}]]], // アビスケイル－ケートス
  "10545:v1": [3945655126,3713365253,[["装備条件",[],{"targets":true,"activation":true}],["効果の適用",[],{"length":25}],["効果の適用",[5,6,7,8],{"chain":false}]]], // アビスケイル－ミヅチ
  "10293:v1": [3239961010,1046201074,[["カードの発動",[0,1,2,3],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // アビスコール
  "10294:v1": [875282619,2264116968,[["カードの発動",[2],{"targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[]],["効果処理",[10,11,12],{"chain":false}]]], // アビスフィアー
  "8962:v1": [456847866,2112466866,[["永続効果",["戦闘破壊したモンスターが[DS表⑥ダメージステップ終了時]に墓地へ送られる際、代わりに持ち主のメインデッキの一番下に戻す。融合・シンクロ・エクシーズモンスターは持ち主のエクストラデッキに戻す。"]],["誘発効果（強制）",[5,6],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // アマゾネス訓練生
  "5284:v1": [1264497048,591892922,[["永続効果",[2,3]]]], // アマゾネスの剣士
  "8984:v1": [3278143603,1337625439,[["効果の適用",[1,2],{"chain":false}],["効果の発動",["「アマゾネス」モンスターが破壊され、自分の墓地へ送られた時に発動できる。",5,6,8,9],{"targets":false,"damageStep":true,"location":"フィールドゾーン"}]]], // アマゾネスの里
  "10280:v1": [2371543797,975910686,[["カードの発動",[3],{"targets":true,"location":"魔法＆罠ゾーン"}],["名称ターン1",[6]]]], // アルマの魔導書
  "10383:v1": [967552012,4183603523,[["誘発効果（任意）",[2,3],{"damageStep":"4","targets":false,"location":"フィールド","timing":"時の任意"}],["起動効果",[6,7],{"targets":true,"cost":"自分フィールド上に表側表示で存在する「炎舞」と名のついた魔法・罠カード１枚を墓地へ送って","location":"フィールド"}]]], // 暗炎星－ユウシ
  "6512:v2": [4235942655,4121994307,[["カードの発動",[1,2,4,5,6,7],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 暗黒界の雷
  "6504:v2": [1095750283,608638724,[["誘発効果（強制）",[3,5,6,7,8,9],{"location":"墓地","damageStep":true,"targets":false}]]], // 暗黒界の軍神 シルバ
  "9713:v1": [3673085471,1126473856,[["誘発効果（強制）",[3,5],{"targets":"optional","location":"墓地","damageStep":true,"conditions":[["処理時","サーチ後の特殊召喚","効果処理時に「暗黒界」カードを手札に加えた後、対象を選んでいた場合は、そのモンスターを自分フィールドに表側守備表示で特殊召喚する。２つの処理は同じチェーンブロック内で順に行う。"]]}]]], // 暗黒界の術師 スノウ
  "7002:v3": [1856773724,2932050535,[["カードの発動",[1,2,4,5,6,7],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 暗黒界の取引
  "6505:v2": [3869899532,315650472,[["誘発効果（強制）",[3,5,6,7,8],{"location":"墓地","damageStep":true,"targets":"optional"}]]], // 暗黒界の武神 ゴルド
  "9715:v1": [2541216406,4014491196,[["効果の適用",["相手の表側表示の悪魔族にも適用する。"],{"chain":false}],["効果の発動",["手札を捨てた後でドローする。二つの処理は同時ではなく、捨てられなければドローもしない。"],{"cost":"自分の墓地に存在する悪魔族モンスター１体をゲームから除外する","targets":false,"location":"フィールドゾーン","conditions":[["発動時","手札の悪魔族とデッキ","自分の手札に悪魔族があり、デッキに１枚以上残っているときに発動できる。"]]}]]], // 暗黒界の門
  "9712:v1": [2115743768,596529894,[["分類されない効果：召喚ルール",[2,3,4],{"chain":false}],["誘発効果（強制）",[8,9,11,12,13,14],{"targets":true,"location":"墓地","damageStep":true,"conditions":[["処理時","対象を破壊できたか","相手の効果で捨てられた場合でも、処理前に対象が場を離れて破壊できなければ相手の手札は確認しない。"]]}]]], // 暗黒界の龍神 グラファ
  "9872:v1": [1751301511,4123372817,[["効果の発動",[1,2,4,5,6,8,9],{"targets":true,"damageStep":false,"chain":true,"location":"魔法＆罠ゾーン"}]]], // 暗黒の瘴気
  "11083:v1": [1479588014,2061109655,[["誘発即時効果",[2,4,5,6,7],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 暗遷士 カンゴルゴーム
  "9549:v2": [1619867232,1057772679,[["カードの発動",[4,5],{"chain":true,"targets":true,"location":"魔法＆罠ゾーン","damageStep":false}],["効果の適用",[9,10,11,12,16],{"chain":false,"length":77}],["効果処理",[20,21],{"chain":false}]]], // 安全地帯
  "6932:v3": [2007447557,2011851375,[["永続効果",[8]],["効果を得る条件",[1]],["永続効果",[2]],["誘発効果（強制）",["《レッド・ガジェット》：相手に戦闘ダメージを与えた[DS表④ダメージ計算後]に必ず発動し、相手に400ダメージを与える誘発効果。"],{"damageStep":"4","targets":false,"location":"フィールド"}],["誘発効果（強制）",["《イエロー・ガジェット》：戦闘で相手モンスターを破壊した[DS表⑥ダメージステップ終了時]に必ず発動し、相手に600ダメージを与える誘発効果。"],{"damageStep":"6","targets":false,"location":"フィールド"}]]], // 古代の機械巨竜
  "9473:v1": [3024344787,2476653615,[["分類されない効果：召喚ルール",[1],{"chain":false}],["回数制限",[3]]]], // アンノウン・シンクロン
  "8161:v1": [2669361607,1969990747,[["起動効果",[2,3,5,6,7,8],{"targets":false,"location":"フィールド","cost":"このカードをリリースして"}]]], // イービル・ソーン
  "7261:v2": [2595297487,304221215,[["召喚条件",[1,2]],["永続効果",["このカードの元々の攻撃力は、融合素材にしたモンスター2体の元々の攻撃力の合計になる。"]],["誘発効果（任意）",["このカードの攻撃宣言時に、モンスターゾーンで発動できる誘発効果。",7],{"targets":false,"location":"フィールド"}]]], // Ｅ－ＨＥＲＯ ダーク・ガイア
  "8809:v2": [2900585826,260283953,[["永続効果",[1]],["起動効果",["発動時にコストとして、自分の墓地の「ガエル」モンスター1体を除外し、このカードを墓地から特殊召喚する。",4],{"location":"墓地","cost":"自分の墓地の「ガエル」と名のついたモンスター１体をゲームから除外する","targets":false}],["素材の制限",["この制限はモンスター効果として扱わず、このカードの効果が無効になっていても適用される。"]]]], // 粋カエル
  "6078:v3": [459707791,3931323522,[["カードの発動",[1,3,"効果処理時に、除外されている自分のモンスターを可能な限り選んで特殊召喚する。",6,8,9,10],{"targets":false,"damageStep":false,"cost":"ライフポイントを半分払って","location":"魔法＆罠ゾーン"}]]], // 異次元からの帰還
  "6941:v1": [124011727,569149634,[["カードの発動",[0,1,2,3,5,6,7],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","除外状態に残る対象","効果処理時に対象の一部が除外状態でなくなった場合、残っている対象のモンスターを墓地に戻す。"]]}]]], // 異次元からの埋葬
  "5719:v3": [1755539899,2373081663,[["誘発効果（任意）",["このカードが相手モンスターと戦闘を行った場合、モンスターゾーンで任意に発動できる誘発効果。",2,3,4],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 異次元の女戦士
  "6332:v1": [2491029334,3954108684,[["誘発効果（強制）",[2,3],{"targets":false,"location":"除外状態","conditions":[["処理時","モンスターゾーンの空き","処理時に空きがなければ特殊召喚できず、このカードは除外状態から墓地へ送られる。"]]}]]], // 異次元の生還者
  "5822:v1": [2265550919,2460015801,[["誘発効果（強制）",[2,3],{"location":"除外状態","targets":false,"conditions":[["処理時","モンスターゾーンの空き","処理時に空きがなければ特殊召喚できず、このカードは除外状態から墓地へ送られる。"]]}]]], // 異次元の偵察機
  "8853:v1": [2211992449,1328574211,[["カードの発動",[1,2,3,5],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 異次元への隙間
  "8344:v2": [486082368,246650230,[["効果の適用",[1,3,4,5]]]], // 一族の結束
  "9604:v2": [756207741,987642721,[["誘発効果（任意）",["相手モンスターの戦闘破壊が確定した場合、[DS表④ダメージ計算後]に発動できる。",3,5,6,7,9,10,11],{"targets":false,"location":"フィールド","damageStep":"4","cost":"このカードのエクシーズ素材を１つ取り除いて"}]]], // イビリチュア・メロウガイスト
  "9176:v2": [1860973817,3437721364,[["召喚の手順",[1,2,3]],["誘発効果（任意）",[5,6,7],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["処理時","対象を墓地へ送れたか","対象が先に場を離れて墓地へ送れなかった場合、ライフは回復しない。"]]}]]], // インヴェルズ・ギラファ
  "9171:v2": [2353593919,2272471101,[["起動効果",[2,3],{"targets":false,"location":"墓地"}],["永続効果",["「インヴェルズ」モンスターのアドバンス召喚以外のためにはリリースできず、シンクロ素材にもできない。",6]]]], // インヴェルズの斥候
  "9386:v2": [2057324315,327888046,[["誘発効果（強制）",["このカードが自分フィールドから自分の墓地へ送られた時に、墓地で必ず発動する誘発効果。",2],{"targets":true,"location":"墓地","damageStep":true}]]], // インヴェルズの先鋭
  "9172:v2": [1143547785,3798801819,[["永続効果",[2,3,4]]]], // インヴェルズの門番
  "9612:v1": [691224811,1654126910,[["誘発即時効果",[3,4,6,7,9,10,11,12,14,15],{"targets":false,"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除く"}]]], // インヴェルズ・ローチ
  "6901:v3": [3978154226,2119930083,[["カードの発動",[1,"エクストラデッキからレベル5以下の融合モンスター1体を、融合召喚扱いで特殊召喚する。",3,4,6,7,8,9,10],{"targets":false,"cost":"１０００ライフポイントを払って","location":"魔法＆罠ゾーン"}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]]]], // 簡易融合
  "10073:v1": [2587128749,756405578,[["起動効果",[3,5,6,7,8],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除く","location":"フィールド"}],["永続効果",[11]]]], // 甲虫装機 エクサスタッグ
  "9920:v1": [2083885164,2068152539,[["誘発効果（任意）",[4,5,6],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["発動時・処理時","自身が場に表側表示","効果処理時にこのカードがモンスターゾーンに表側表示で存在しない場合、処理は行われない。"]]}],["永続効果",[9]],["起動効果",[13,14],{"cost":"このカードのエクシーズ素材を１つ取り除く","targets":true,"location":"フィールド"}]]], // 甲虫装機 エクサビートル
  "9896:v1": [567292097,3933171402,[["起動効果",[2,3],{"targets":true,"location":"手札"}],["装備中の効果",[6]],["誘発効果（任意）",[9,10],{"damageStep":true,"targets":true,"location":"墓地"}],["名称ターン1",[]]]], // 甲虫装機 ギガウィービル
  "9895:v1": [3040935921,2050904125,[["起動効果",[2,3],{"targets":true,"location":"手札"}],["装備中の効果",[6]],["誘発効果（任意）",[9,10],{"damageStep":true,"targets":true,"location":"墓地"}],["名称ターン1",[]]]], // 甲虫装機 ギガマンティス
  "10052:v1": [3239527031,3561275410,[["起動効果",[2,3],{"targets":false,"location":"フィールド"}],["装備中の効果",[]],["効果の発動",[8,9,10],{"targets":true,"cost":"装備カード扱いとして装備されているこのカードを墓地へ送る","location":"魔法＆罠ゾーン"}]]], // 甲虫装機 グルフ
  "9893:v1": [976341084,2385784885,[["起動効果",[2,3],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[7,8],{"targets":false,"location":"フィールド"}],["装備中の効果",[]]]], // 甲虫装機 センチピード
  "9894:v1": [3124228320,975371142,[["起動効果",[2,3],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[7,8],{"targets":false,"location":"フィールド"}],["装備中の効果",[]]]], // 甲虫装機 ダンセル
  "9928:v1": [2658594731,3559768679,[["装備条件",[],{"targets":true,"activation":true}],["効果の適用",[]],["効果の発動",[6,7,8],{"damageStep":true,"targets":true,"location":"墓地"}]]], // 甲虫装機の魔剣 ゼクトキャリバー
  "9891:v1": [2019952283,1277821544,[["起動効果",[2,3],{"targets":false,"location":"フィールド"}],["装備中の効果",[]],["効果の発動",[7,8],{"targets":true,"cost":"このカードを墓地へ送る","location":"魔法＆罠ゾーン"}]]], // 甲虫装機 ホーネット
  "10017:v1": [3705887235,1911278061,[["起動効果",[2,3],{"targets":false,"location":"フィールド"}],["装備中の効果",[]],["効果の発動",[7,10],{"cost":"このカードを墓地へ送る","targets":false,"location":"魔法＆罠ゾーン"}]]], // 甲虫装機 ホッパー
  "8846:v2": [1425161615,3252260982,[["カードの発動",[4,5,6],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // インフェルニティ・インフェルノ
  "8274:v1": [4169183659,221255030,[["永続効果",["自分の手札が0枚の場合、戦闘及びカードの効果では破壊されない。",2,3,4]]]], // インフェルニティ・ガーディアン
  "8823:v2": [4031282943,3527060199,[["効果の発動",[1,2,3],{"location":"魔法＆罠ゾーン","chain":true,"targets":false}],["効果の発動",["カードの発動と同じチェーンブロックでは使用できない。"],{"targets":true,"chain":true,"cost":"このカードを墓地へ送る","location":"魔法＆罠ゾーン","conditions":[["処理時","墓地の対象とゾーンの空き","２体を選び、１体が墓地を離れた場合は残る１体を特殊召喚する。２体とも墓地に残り、空きが１か所しかない場合はどちらも出せない。"]]}]]], // インフェルニティ・ガン
  "9862:v1": [1987250828,845774385,[["起動効果",[1,2,3,4,6,9,10,11],{"targets":true,"location":"墓地","cost":"このカードをゲームから除外し","conditions":[["発動時のみ","手札０枚","効果処理時に自分の手札が1枚以上になっている場合でも、通常通り処理する。"]]}]]], // インフェルニティ・ジェネラル
  "8272:v2": [2213731928,3336388496,[["誘発効果（任意）",["手札０枚からこのカードを含む複数枚を同時にドローした場合も発動できる。ドロー後に別の処理が続いた場合はタイミングを逃す。"],{"damageStep":false,"cost":"このカードを相手に見せて","targets":false,"location":"手札","timing":"時の任意"}],["誘発効果（任意）",["特殊召喚後に別の処理が続くと発動できない。《ＺＥＲＯ－ＭＡＸ》で特殊召喚後に破壊を行った場合も同様。"],{"timing":"時の任意","damageStep":true,"targets":false,"location":"フィールド","conditions":[["発動時・処理時","手札０枚","特殊召喚成功時に手札が０枚でも、この効果を処理するときに手札があればデッキからカードを加えられない。"]]}]]], // インフェルニティ・デーモン
  "8817:v2": [2647375429,2497619509,[["起動効果",[1,2,4,5,"この制限は効果として扱わない。",9],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象が相手の場","効果処理時に対象のモンスターのコントロールが自分に移っている場合、破壊もダメージも行わない。"]]}]]], // インフェルニティ・デス・ドラゴン
  "8275:v1": [674978308,3801059601,[["誘発効果（強制）",[2,3,4],{"location":"フィールド","damageStep":"6","targets":false}]]], // インフェルニティ・デストロイヤー
  "8443:v2": [53347025,3522352781,[["誘発効果（強制）",[1],{"location":"フィールド","targets":false}],["効果を得る条件",["《スキルドレイン》の適用中は、墓地から特殊召喚する起動効果を得られない。"]],["起動効果",[],{"targets":true,"location":"フィールド","conditions":[["発動時のみ","手札０枚","手札が０枚の間に得た起動効果を発動済みなら、処理時に手札が増えていても対象を特殊召喚する。"]]}]]], // インフェルニティ・ネクロマンサー
  "9036:v1": [3074135908,1276544304,[["カードの発動",[1,2,"相手のモンスター効果の発動、または魔法・罠カードの「カードの発動」に直接チェーンして発動する。",5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // インフェルニティ・バリア
  "8790:v2": [2232976985,421619344,[["起動効果",["デッキに同名カードが１体以上必要。特殊召喚できる場合は１～２体を選び、２体なら同時に出す。","１ターンに１度の制限はない。"],{"targets":false,"location":"フィールド","cost":"このカードをリリースする","conditions":[["発動時・処理時","手札０枚","チェーンした効果で手札が増え、処理時に１枚以上あれば、１体も特殊召喚しない。"]]}]]], // インフェルニティ・ビートル
  "8844:v2": [372857257,2065365807,[["カードの発動",[2,4,5],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["発動時のみ","手札０枚","効果処理時に自分の手札が1枚以上になっていても、通常通り処理する。"]]}]]], // インフェルニティ・ブレイク
  "8788:v2": [1466895066,320525144,[["召喚条件",[1]],["起動効果",["対象１体が墓地を離れた場合、残る１体は特殊召喚する。２体とも墓地にいて空きが１か所だけなら、どちらも特殊召喚しない。"],{"targets":true,"cost":"このカードをリリースし","location":"フィールド","conditions":[["発動時のみ","手札０枚","発動後に手札が増えていても、対象のモンスターを特殊召喚する。"]]}]]], // インフェルニティ・ミラージュ
  "8791:v2": [3910730537,502103182,[["誘発効果（任意）",[2,3,5,6],{"targets":false,"location":"墓地","damageStep":"6"}]]], // インフェルニティ・リベンジャー
  "8916:v2": [2028000841,2547336417,[["誘発効果（任意）",[2,3,5,6],{"targets":false,"location":"フィールド"}]]], // ヴァイロン・シグマ
  "9603:v2": [2410739697,2605338570,[["起動効果",[2,3,5],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド","conditions":[["発動時・処理時","対象が相手の場に攻撃表示","効果処理時に対象が相手フィールドに攻撃表示で存在しない場合、装備しない。"]]}],["誘発効果（強制）",["自身の効果で装備したモンスターと同じ属性のモンスターと戦闘する場合、[DS表①ダメージステップ開始時]に必ず発動する誘発効果。",9],{"targets":false,"damageStep":"1","location":"フィールド"}]]], // ヴァイロン・ディシグマ
  "9153:v2": [2590673706,1295783574,[["効果の適用",[1],{"chain":false}],["効果の発動",[3,4],{"damageStep":true,"chain":true,"targets":false,"location":"魔法＆罠ゾーン"}]]], // 虚無空間
  "6881:v2": [64239329,203323797,[["召喚条件",["この制限はモンスター効果として扱わない。"]],["永続効果",[3,4,5,6,7]]]], // 虚無魔人
  "10765:v1": [2760094415,3094490633,[["誘発効果（強制）",[0,1,"ダメージ計算を行わずに相手モンスターを効果で破壊する。",3,4,5],{"targets":false,"damageStep":"1","location":"フィールド"}]]], // ヴァンパイア・キラー
  "9076:v1": [4155924425,2705341922,[["起動効果",[2,4,5,6],{"targets":true,"location":"フィールド","conditions":[["処理時","自分の対象が場に表側","効果処理時にこのカード自身が表側表示で存在しなくても処理する。ただし、自分の対象モンスターが自分フィールドに表側表示で存在しない場合は適用しない。"]]}]]], // V・HERO アドレイション
  "5924:v1": [1620980431,2289214057,[["誘発即時効果",[3,4,5],{"targets":false,"location":"フィールド","damageStep":false}]]], // ウィングド・ライノ
  "9992:v1": [1153294394,607795012,[["誘発効果（強制）",[1,2,3],{"damageStep":"5","targets":true,"location":"フィールド"}]]], // ヴェルズ・アザトホース
  "10007:v1": [3292107228,373054457,[["起動効果",[1,2,[3,4]],{"cost":"このカードのエクシーズ素材を１つ取り除き","targets":"varies","location":"フィールド"}],["選択する効果",[],{"targets":true}],["選択する効果",[],{"targets":false}],["選択する効果",[],{"targets":true}]]], // ヴェルズ・ウロボロス
  "9991:v1": [3491863976,2587049413,[["誘発効果（強制）",[1,"裏側表示で攻撃されても発動する。同じ戦闘で発動するリバース効果を無効にできるが、ダメージ計算時までに適用済みの攻撃力上昇や戦闘破壊の身代わりには間に合わない。","適用後は《ヴェルズ・オ・ウィスプ》が場を離れても無効化は続く。戦闘相手がそのまま墓地へ送られた場合は墓地でも無効。裏側表示、除外、エクシーズ素材化、墓地からの移動で解除される。"],{"damageStep":"4","targets":false,"location":"フィールド"}]]], // ヴェルズ・オ・ウィスプ
  "10006:v1": [1160945261,1629215865,[["永続効果",[1,2,3]],["起動効果",[5],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // ヴェルズ・オピオン
  "9816:v2": [1305083537,859233230,[["起動効果",[],{"targets":true,"cost":"このカードをリリースして","location":"フィールド","conditions":[["発動時・処理時","対象が相手の場に表側","効果処理時に対象が裏側表示になっている場合や、自分のフィールドに移っている場合は破壊しない。"]]}]]], // ヴェルズ・オランタ
  "9815:v2": [2868317737,1058624802,[["起動効果",[2],{"targets":true,"cost":"このカードをリリースして","location":"フィールド"}]]], // ヴェルズ・カイトス
  "9990:v1": [772991342,3179058779,[["分類されない効果：召喚回数の追加",[2,3,4,5,[6,7],8],{"chain":false}]]], // ヴェルズ・カストル
  "10441:v1": [964619383,1252129511,[["起動効果",[3],{"targets":true,"cost":"自分の墓地の「ヴェルズ」と名のついたモンスター１体をゲームから除外する","location":"フィールド"}],["起動効果",[6,7,8,9],{"targets":false,"location":"フィールド"}],["分類されない効果：リリースの軽減",[13,14,15,16],{"chain":false}]]], // ヴェルズ・ケルキオン
  "9996:v1": [854634249,2320521879,[["召喚条件",["手札・デッキ・墓地など、どこからも特殊召喚できない。"]],["誘発効果（強制）",[2,3],{"damageStep":true,"targets":true,"location":"移動先"}]]], // ヴェルズ・コッペリアル
  "9814:v2": [4154825424,4142948653,[["誘発効果（強制）",[2,3,4,5],{"location":"墓地","damageStep":true,"targets":true}]]], // ヴェルズ・ザッハーク
  "9994:v1": [2382309864,461765847,[["起動効果",[2],{"cost":"自分の墓地のモンスター１体をゲームから除外して","targets":false,"location":"フィールド"}]]], // ヴェルズ・サラマンドラ
  "9993:v1": [2009502457,4056325326,[["誘発即時効果",["魔法・罠カードを発動した時、その効果だけを発動した時、またはモンスター効果を発動した時に直接チェーンして発動する。",3,4,5],{"damageStep":false,"targets":false,"location":"フィールド"}],["名称ターン1",["同名カード全体で数える。発動そのものを無効にされた場合と、効果だけを無効にされた場合で扱いが異なる。"]]]], // ヴェルズ・サンダーバード
  "10005:v1": [2421610382,923403093,[["誘発即時効果",[2,3],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // ヴェルズ・タナトス
  "9825:v2": [1370220397,4101543439,[["誘発効果（任意）",[2,3,4],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド","timing":"時の任意","damageStep":false}]]], // ヴェルズ・ナイトメア
  "9826:v2": [776151594,740138222,[["起動効果",["コストはエクシーズ素材を取り除くこと。手札の「ヴェルズ」を捨てるのは効果処理。",2,4,5],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["処理時","対象の所在","効果処理時に対象がフィールドに存在しなくなっていても、手札の「ヴェルズ」モンスターを捨てる処理は行う。"]]}]]], // ヴェルズ・バハムート
  "9818:v1": [1252414093,2635663639,[["誘発効果（強制）",[3],{"targets":true,"damageStep":"5","location":"フィールド","conditions":[["発動時・処理時","対象が表側表示","効果処理時に対象が裏側表示になった場合やフィールドを離れている場合、手札に戻す処理は適用されない。"]]}]]], // ヴェルズ・フレイス
  "9817:v2": [3425975551,298387611,[["分類されない効果：召喚ルール",[2],{"chain":false}]]], // ヴェルズ・マンドラゴ
  "7082:v3": [4085201307,557243098,[["起動効果",["この効果は、このカード１枚につき１ターンに１度使用できる。",2],{"location":"墓地","cost":"５００ライフポイントを払う","targets":false}]]], // ヴォルカニック・バレット
  "7243:v3": [4265414860,1537664821,[["誘発効果（任意）",[1,3],{"location":"フィールド","timing":"時の任意","damageStep":true,"targets":false}]]], // ヴォルカニック・ロケット
  "7401:v1": [2936795868,100501429,[["誘発効果（任意）",[2,3,4],{"location":"フィールド","timing":"時の任意","targets":false}],["誘発効果（強制）",[6,7,"戦闘破壊された場合は、[DS表⑥ダメージステップ終了時]に発動する。"],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}]]], // エア・サーキュレーター
  "9761:v1": [950670992,3824302716,[["誘発即時効果",[2,4,5,6,8,9,10],{"location":"フィールド","damageStep":true,"cost":"このカードのエクシーズ素材を２つ取り除いて","targets":false}]]], // エヴォルカイザー・ラギア
  "8432:v1": [772931036,2226370065,[["分類されない効果：通常モンスター扱い",["フィールド・墓地では通常モンスターとして扱う。"]],["効果を得る条件",[3,4,5]],["起動効果",[7,8],{"targets":true,"cost":"自分フィールド上に表側表示で存在する装備カード１枚を墓地へ送る","location":"フィールド"}]]], // エヴォルテクター シュバリエ
  "6804:v2": [3554529006,1177788259,[["誘発効果（強制）",["このカードが戦闘で破壊され墓地へ送られた時、[DS表⑥ダメージステップ終了時]に墓地で必ず発動する誘発効果。このカードを戦闘で破壊したモンスターにＡカウンターを２つ置く。"],{"targets":false,"location":"墓地","damageStep":"6"}],["永続効果",[3,4]]]], // エーリアン・ウォリアー
  "8142:v1": [60904924,1103955157,[["永続効果",["このカードが自分のモンスターゾーンに表側表示で存在する限り適用する永続効果。相手のモンスターゾーンにモンスターが特殊召喚されるたびに、そのモンスターにＡカウンターを１つ置く。",2]],["永続効果",[4,5]]]], // エーリアン・キッズ
  "6800:v2": [2566837574,2704493249,[["誘発効果（強制）",[1,2,3],{"targets":true,"location":"フィールド","damageStep":"5"}],["誘発効果（強制）",["リバースしたこのカードが戦闘で破壊され墓地へ送られた時、[DS表⑥ダメージステップ終了時]に墓地で必ず発動する誘発効果。自分は１枚ドローする。",6],{"targets":false,"location":"墓地","damageStep":"6"}],["永続効果",[8,9]]]], // エーリアン・グレイ
  "7299:v2": [2162008648,1840357739,[["起動効果",[1,2],{"targets":true,"cost":"相手フィールド上のモンスターに乗っているAカウンターを１つ取り除いて","location":"フィールド"}],["永続効果",[4,5]]]], // エーリアン・テレパス
  "8185:v2": [1354364715,735706393,[["誘発効果（任意）",[2,3],{"targets":false,"location":"手札","timing":"時の任意"}],["誘発効果（強制）",["自身の効果で特殊召喚に成功した場合、モンスターゾーンで必ず発動する。",6,7],{"targets":false,"location":"フィールド"}]]], // エーリアン・ドッグ
  "7300:v2": [3260957701,3887540978,[["分類されない効果：通常モンスター扱い",["フィールドに表側表示で存在する場合、または墓地に存在する場合、通常モンスターとして扱う。"]],["効果を得る条件",[3,4,5]],["起動効果",[7,8],{"targets":true,"location":"フィールド"}]]], // エーリアン・ヒュプノ
  "8686:v1": [4103837925,4233796968,[["カードの発動",[1,2,"攻撃した相手モンスターのコントロールを得ると同時に、そのモンスターを爬虫類族として扱う。",5],{"damageStep":"6","targets":false,"location":"魔法＆罠ゾーン"}]]], // エーリアン・ブレイン
  "8034:v2": [405830763,1259963975,[["誘発効果（任意）",[1,3,4,5],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // エーリアンモナイト
  "8033:v2": [287912637,2919508419,[["分類されない効果：召喚ルール",["自分・相手フィールドのＡカウンターを合計２つ取り除き、このカードを手札から特殊召喚できる。この方法による特殊召喚はチェーンブロックを作らない。"],{"chain":false}],["起動効果",["１ターンに１度、自分のメインフェイズに発動できる起動効果。相手のモンスターゾーンに表側表示で存在する全てのモンスターに、Ａカウンターを１つずつ置く。"],{"targets":false,"location":"フィールド"}],["永続効果",[5,6]],["分類されない効果：存在できる枚数",[]]]], // エーリアン・リベンジャー
  "5505:v4": [4051323106,3810407497,[["カードの発動",[2,"どちらの効果も発動時に相手の表側表示モンスター１体を対象に取る。リリースが必要なのはコントロールを得る場合のみ。"],{"damageStep":false,"targets":true,"location":"魔法＆罠ゾーン"}],["選択する効果",[4],{"targets":true,"conditions":[["処理時","対象の表示形式","効果処理時に、対象が攻撃表示の場合は表側守備表示に、表側守備表示の場合は攻撃表示に変更する。"]]}],["選択する効果",[7,8,9,10],{"targets":true,"cost":"自分フィールド上のモンスター１体をリリースして"}]]], // エネミーコントローラー
  "8933:v2": [3303555854,969951945,[["誘発即時効果",["相手メインフェイズ中、召喚成功時や終了宣言時にも発動できる。相手の効果に直接チェーンする必要はない。","適用後にそのモンスターがフィールドで発動した効果は、コストで場を離れても無効。墓地で新たに発動する効果には及ばない。","当時はエンドフェイズ中に無効化を終了する。エンドフェイズに発動する効果との処理順は、このカードのQ&Aを参照。"],{"targets":true,"location":"手札","cost":"このカードを手札から墓地へ送り","conditions":[["発動時・処理時","対象が表側表示","処理前に対象が裏側表示になるか場を離れた場合、無効化を適用しない。適用後に裏側表示になった場合も無効化は解除される。"]]}]]], // エフェクト・ヴェーラー
  "9106:v1": [1256810184,1873213942,[["永続効果",[1]],["誘発効果（強制）",[4,5,6,12,13,14,8,9,10],{"targets":false,"location":"フィールド","damageStep":"4"}]]], // エレキタリス
  "8802:v1": [4038961488,1489499610,[["誘発効果（強制）",["相手モンスターとの戦闘または相手のカードの効果で破壊された場合に必ず発動する誘発効果。",2,3,5],{"targets":false,"damageStep":"6","location":"墓地または除外状態"}]]], // エレキツネ
  "9105:v1": [354739195,2915327086,[["誘発効果（任意）",[1,"自分のデッキから「エレキ」モンスター１体を特殊召喚する。","戦闘で破壊された場合は、[DS表⑥ダメージステップ終了時]に発動できる。"],{"targets":false,"damageStep":"6","location":"墓地または除外状態"}]]], // エレキトンボ
  "8801:v1": [3266922460,1995331040,[["永続効果",["相手フィールドにモンスターが存在する場合も、直接攻撃できる。"]],["誘発効果（強制）",[4,5,6,7],{"location":"フィールド","damageStep":"4","targets":false}]]], // エレキリン
  "6977:v2": [2315610735,2547629847,[["起動効果",[2,3,4,7,8],{"targets":true,"location":"手札","cost":"このカードを手札から墓地へ捨てて","conditions":[["発動時・処理時","対象の種族・表示形式","効果処理時に、対象のモンスターが裏側守備表示になっている場合や、ドラゴン族・機械族以外の種族になっている場合は、コントロールを得ない。"]]}]]], // エレクトリック・ワーム
  "8126:v1": [1918079312,1875130344,[["起動効果",["1ターンに1度、自分のメインフェイズ1に発動できる。",2,3,5,6,7],{"location":"フィールド","cost":"手札を１枚捨てて","targets":false}],["誘発効果（任意）",[10,11],{"targets":true,"location":"フィールド","damageStep":"4"}]]], // E・HERO アイスエッジ
  "7195:v2": [1903949369,1084659724,[["分類されない効果：通常モンスター扱い",["フィールド・墓地では通常モンスターとして扱う。"]],["効果を得る条件",[3,4,5]],["永続効果",[7]]]], // E・HERO アナザー・ネオス
  "8129:v1": [2652654569,3547203719,[["召喚条件",[1,2,3]],["永続効果",[6]],["誘発効果（強制）",["表側表示のこのカードがフィールドを離れた場合に、必ず発動する誘発効果。",9,10,11,12],{"damageStep":true,"targets":false,"location":"移動先"}]]], // E・HERO アブソルートZero
  "6784:v3": [2403809058,19072400,[["誘発効果（任意）",[1,2,4],{"location":"フィールド","timing":"時の任意","damageStep":true,"targets":false}],["選択する効果",[6,"破壊するカードは効果処理時に選ぶ。",8,9],{"targets":false}],["選択する効果",[11,12],{"targets":false}]]], // E・HERO エアーマン
  "6733:v2": [1202207426,3387980729,[["誘発効果（任意）",[1,3,4,5],{"targets":true,"location":"フィールド"}]]], // E・HERO オーシャン
  "8122:v1": [3023297838,1856214549,[["召喚条件",[1,2,3]],["誘発効果（強制）",[5,7],{"targets":true,"location":"フィールド","conditions":[["処理時","半分にする攻撃力","効果処理時に、対象のモンスターのその時点での攻撃力を半分にする。半分にする処理に成功した場合、このカードの攻撃力をその数値分アップする。いずれもターン終了時まで適用される。"]]}]]], // E・HERO ガイア
  "8592:v1": [3862881995,1969443842,[["召喚条件",[1,2,3]],["誘発効果（強制）",["このカードが融合召喚に成功した場合、モンスターゾーンで必ず発動する誘発効果。",6,7,8],{"targets":false,"location":"フィールド"}]]], // E・HERO Great TORNADO
  "8545:v1": [2970594218,2924648840,[["召喚条件",[1,2,3]],["永続効果",[6]],["誘発効果（任意）",["フィールドから墓地へ送られた時に、墓地で任意に発動できる誘発効果。",9,10,11,12],{"targets":true,"location":"墓地","timing":"時の任意","damageStep":true}]]], // E・HERO The シャイニング
  "9439:v1": [3317808931,3616463201,[["召喚条件",[1,2,3]],["誘発効果（強制）",[5,"デッキから1枚ドローする。",7],{"targets":false,"damageStep":"6","location":"フィールド"}]]], // E・HERO ノヴァマスター
  "6393:v1": [2795892509,112652086,[["分類されない効果：召喚ルール",[1,3],{"chain":false}],["誘発効果（任意）",[6],{"location":"フィールド","damageStep":true,"targets":false,"conditions":[["発動時・処理時","自分の手札・場に他のカードなし","自分の手札と場にこのカード以外のカードがある場合、ドローを発動できず、処理時に他のカードが増えた場合もドローしない。"]]}]]], // E・HERO バブルマン
  "7491:v2": [2839858238,4240504356,[["起動効果",[2,3,5,6],{"targets":false,"location":"フィールド","cost":"エクストラデッキの融合モンスター１体を相手に見せ、そのモンスターにカード名が記されている融合素材モンスター１体をデッキから墓地へ送って"}]]], // E・HERO プリズマー
  "10349:v1": [111678375,632130560,[["カードの発動",[1,4,5,6,7],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]]]], // 炎王炎環
  "10347:v1": [3174062252,2520788840,[["誘発効果（任意）",["自分フィールドの表側表示の「炎王」モンスターが効果で破壊された場合に、手札で発動できる任意の誘発効果。",2,3],{"location":"手札","damageStep":false,"targets":false}],["誘発効果（任意）",[5],{"location":"墓地","damageStep":true,"targets":false}]]], // 炎王獣 キリン
  "10346:v1": [4159838175,522693316,[["誘発効果（任意）",["自分フィールドの表側表示の「炎王」モンスターが効果で破壊された場合に、手札で発動できる任意の誘発効果。",2,3],{"location":"手札","damageStep":false,"targets":false}],["誘発効果（強制）",[5,6,7],{"location":"墓地","targets":false}]]], // 炎王獣 バロン
  "10446:v1": [1327124282,1542402249,[["誘発効果（任意）",["自分フィールドの表側表示の「炎王」モンスターが効果で破壊された場合に、手札で発動できる任意の誘発効果。",2,3],{"location":"手札","damageStep":false,"targets":false}],["誘発効果（任意）",["このカードが破壊され墓地へ送られた場合に、墓地で発動できる任意の誘発効果。","自分の手札・フィールドのカード1枚を破壊する。破壊するカードは効果処理時に選ぶ。"],{"targets":false,"location":"墓地","damageStep":true}]]], // 炎王獣 ヤクシャ
  "10345:v1": [1830106641,2296857042,[["誘発効果（強制）",[1,2],{"location":"墓地","targets":false}],["誘発効果（強制）",[4],{"location":"フィールド","targets":false}],["誘発効果（任意）",[7,8],{"location":"墓地","damageStep":"6","targets":false,"timing":"時の任意"}]]], // 炎王神獣 ガルドニクス
  "10348:v1": [461766506,841210989,[["カードの発動",[1,2,3],{"targets":false,"location":"魔法＆罠ゾーン","conditions":[["発動時のみ","自分の場にモンスターなし","処理時に自分の場にモンスターがいても、モンスターゾーンに空きがあれば特殊召喚する。空きがなければデッキから選ばない。"]]}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]]]], // 炎王の急襲
  "8728:v2": [2049488530,3600396392,[["誘発効果（強制）",[1,"除外するカードは効果処理時に選ぶ。",4,5,6,8],{"targets":false,"location":"フィールド"}]]], // エンシェント・ゴッド・フレムベル
  "8090:v2": [3476597976,1721225778,[["起動効果",[1,2,5,7],{"location":"フィールド","targets":false}],["起動効果",["自分のメインフェイズに発動できる起動効果。",10,11,12,13,14],{"targets":false,"location":"フィールド"}]]], // エンシェント・フェアリー・ドラゴン
  "8333:v2": [1656340521,3770061752,[["永続効果",["自分のライフポイントが相手より多ければ差の分だけ攻撃力がアップし、少なければ差の分だけダウンする。ライフポイントが変動すると、攻撃力もただちに変動する。"]],["誘発効果（任意）",[3],{"targets":false,"location":"墓地","damageStep":"6","cost":"１０００ライフポイントを払う","timing":"時の任意"}]]], // エンシェント・ホーリー・ワイバーン
  "9609:v2": [1074572180,1398762479,[["カードの発動",[2,3,"効果処理時に、コストで除外したモンスターの数を上限として、お互いのフィールドからカードを1枚以上選んで破壊する。",6],{"targets":false,"damageStep":false,"cost":"自分の墓地の「ラヴァル」と名のついたモンスターを全てゲームから除外して","location":"魔法＆罠ゾーン"}]]], // 炎塵爆発
  "10330:v1": [3089440938,442073304,[["起動効果",["エクシーズ素材を1つ取り除くことをコストとし、自分の墓地の炎属性モンスター1体を対象に取る。",2],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド","conditions":[["処理時","対象を手札に加えたか","対象が除外されて手札に加わらなければ、そのモンスターと同名モンスターの召喚・特殊召喚制限も適用しない。"]]}]]], // 炎星皇－チョウライオ
  "10328:v1": [1709511846,504960147,[["誘発効果（任意）",[1,2],{"timing":"時の任意","targets":false,"location":"フィールド"}],["分類されない効果：特殊召喚の制限",[4,5]]]], // 炎星侯－ホウシン
  "10329:v1": [3489033953,260695286,[["効果外テキスト",[5]],["誘発効果（任意）",[1,2,3],{"targets":true,"location":"フィールド"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // 炎星師－チョウテン
  "10521:v1": [809667678,2880331405,[["起動効果",[0,"手札・墓地のモンスターを合計２体除外するのがコスト。自身が手札・墓地のどちらにあるかで発動場所が決まる。"],{"location":"手札または墓地","cost":"自分の手札・墓地からこのカード以外のドラゴン族または炎属性のモンスターを合計２体除外して","targets":false}],["誘発効果（強制）",["特殊召喚されている自身が相手のエンドフェイズにフィールドで発動する。自身の効果以外で特殊召喚した場合も発動する。"],{"location":"フィールド","targets":false}],["起動効果",["フィールドのカード１枚を対象に取る。"],{"targets":true,"location":"手札","cost":"このカードと炎属性モンスター１体を手札から墓地へ捨てる"}],["誘発効果（任意）",["表側で除外された場合に発動できる。発動コストで除外された場合も、現在のチェーンの処理後に発動できる。"],{"location":"除外状態","damageStep":true,"targets":false}],["名称ターン1",["同名カード全体で、４つの効果のうち１ターンに１つだけ使用できる。発動を無効にされた場合も使用した扱いになる。"]]]], // 焔征竜－ブラスター
  "6190:v2": [3057216089,2236328577,[["誘発効果（強制）",["このカードが表側表示でアドバンス召喚に成功した場合、モンスターゾーンで必ず発動する誘発効果。",2,4,5],{"targets":false,"location":"フィールド"}]]], // 炎帝テスタロス
  "9827:v2": [1950666455,109270161,[["カードの発動",["自分のデッキから「ラヴァル」と名のついたモンスター２体を墓地へ送る通常魔法。",2,3],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 炎熱伝導場
  "10543:v1": [3925373028,1774689917,[["カードの発動",[2,3],{"targets":true,"location":"魔法＆罠ゾーン"}],["効果の適用",[5],{"length":36}],["効果の適用",[]]]], // 炎舞－「玉衝」
  "10418:v1": [1109464440,4174101175,[["カードの発動",[2,4],{"targets":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","このカードが表側表示","処理前にこのカードが破壊されて場を離れた場合、モンスターを手札に加えられない。"]]}],["効果の適用",[]],["名称ターン1",[9]]]], // 炎舞－「天璣」
  "10431:v1": [581452082,3477848493,[["カードの発動",[0,1,2,3],{"targets":true,"location":"魔法＆罠ゾーン"}],["効果の適用",["自分フィールドの表側表示の獣戦士族モンスター全体に適用する。適用後に出たモンスターにも適用する。"]]]], // 炎舞－「天権」
  "10417:v1": [3680534417,1055896058,[["効果の適用",[0,1,2],{"chain":false}],["効果の適用",[3,4],{"chain":false}]]], // 炎舞－「天枢」
  "10430:v1": [4238856134,2662598225,[["カードの発動",[3,4,5],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン"}],["効果の適用",[8]]]], // 炎舞－「天璇」
  "10842:v1": [1811673603,3757459522,[["起動効果",[6,7,8],{"targets":false,"location":"フィールド"}]]], // 琰魔竜 レッド・デーモン
  "4866:v4": [1789931424,3605933375,[["効果の適用",[1,3,4,5,7,8,9],{"chain":false}]]], // 王宮のお触れ
  "7858:v2": [1898600115,3652765785,[["効果の適用",[1,2,3,5,6,7,9,10]]]], // 王宮の鉄壁
  "5533:v3": [3611168412,417342491,[["効果の適用",[1]],["効果の適用",[3,4,5,6,"効果による除外だけでなく、発動コストや特殊召喚の手順による除外も行えない。",9]]]], // 王家の眠る谷-ネクロバレー
  "5441:v3": [676597843,326838853,[["カードの発動",[1,2,3,5,6,8,9],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 王家の呪い
  "5016:v3": [2180411711,1518116175,[["誘発効果（強制）",["このカードがすでにモンスターゾーンに表側表示で存在し、自分または相手が攻撃力1400以下のモンスターを表側表示で召喚・特殊召喚した場合に、必ず発動する誘発効果。",2,4,5],{"damageStep":true,"targets":false,"location":"フィールド"}]]], // 王虎ワンフー
  "10976:v1": [3233540360,227758203,[["効果の適用",["このカードがフィールドに存在する間、お互いのサイキック族エクシーズモンスターは魔法・罠カードの効果の対象にならない。",2],{"chain":false}],["効果の発動",[4,"デッキから《昇華する紋章》以外の「メダリオン」魔法・罠カード１枚を手札に加える。",7,8],{"targets":false,"cost":"手札から「紋章獣」と名のついたモンスター１体を捨てて","location":"フィールドゾーン"}]]], // 昇華する紋章
  "7672:v2": [709767103,365831612,[["カードの発動",[2,3],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // オーバースペック
  "10143:v1": [4012778906,3748980833,[["起動効果",[3],{"cost":"このカードを手札から墓地へ捨てて","targets":false,"location":"手札","conditions":[["発動時","表側の「先史遺産」","発動するには自分のモンスターゾーンに表側表示の「先史遺産」が必要。"]]}],["名称ターン1",[4]]]], // 先史遺産クリスタル・スカル
  "10142:v1": [2914723872,2019366268,[["分類されない効果：召喚ルール",[2],{"chain":false}],["誘発効果（任意）",[5],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // 先史遺産クリスタル・ボーン
  "10141:v1": [1928701983,3546537823,[["起動効果",[3,4,5],{"targets":false,"location":"フィールド"}]]], // 先史遺産ゴールデン・シャトル
  "10455:v1": [3892792978,4221160300,[["効果の発動",[2,3,4],{"cost":"自分の墓地の「先史遺産」と名のついたモンスター１体をゲームから除外し","targets":true,"location":"フィールドゾーン"}]]], // 先史遺産都市バビロン
  "10972:v1": [1093536864,1312633019,[["誘発効果（任意）",[],{"targets":false,"location":"フィールド","timing":"時の任意"}],["起動効果",[5,7,9,10,11],{"targets":false,"location":"墓地"}],["名称ターン1",[13,14]]]], // 先史遺産ネブラ・ディスク
  "5031:v4": [2420318313,3004945793,[["誘発即時効果",[1,2,3],{"location":"フィールド","damageStep":"3","cost":"２０００ライフポイントを払って","targets":false}]]], // お注射天使リリー
  "7574:v2": [1610393819,1916960378,[["起動効果",[2],{"location":"フィールド","targets":false}],["誘発即時効果",[5,6,7,8,10],{"location":"手札","damageStep":"13","cost":"このカードを手札から墓地へ送る","targets":false}]]], // オネスト
  "4998:v2": [1872568369,2405641416,[["召喚の手順",[1,2]],["分類されない効果：召喚の無効化防止",["お互いに、このカードの召喚を無効にする効果を発動できない。"]],["永続効果",["このカードの召喚成功時、お互いにカードや効果を発動できない。"]],["永続効果",["お互いに、表側表示のこのカードをカードの効果の対象に選べない。"]],["誘発効果（強制）",[14],{"targets":false,"location":"フィールド"}],["起動効果",[11],{"targets":false,"location":"フィールド","cost":"自分フィールド上のモンスター２体をリリースして"}]]], // オベリスクの巨神兵
  "10029:v1": [1851749789,1455331791,[["召喚条件",["この制限はモンスター効果として扱わない。",2,3,4]],["起動効果",[6,7,8],{"cost":"このカードをリリースして","targets":false,"location":"フィールド"}],["発動条件",["既に自分が特殊召喚したターンには発動できない。発動後も、そのターンは自分は特殊召喚できない。"]]]], // カードカー・Ｄ
  "8526:v1": [801800030,672267571,[["誘発効果（強制）",["このカードが召喚・特殊召喚に成功した時に、モンスターゾーンで必ず発動する誘発効果。"],{"targets":false,"location":"フィールド","damageStep":true}],["永続効果",["このカードに置かれているガードカウンター１つにつき、攻撃力が300アップする。"]],["起動効果",["このカード以外の、自分フィールドの表側表示カード１枚を対象に取る。",9,10,11],{"targets":true,"cost":"このカードに乗っているガードカウンターを１つ取り除き","location":"フィールド","conditions":[["処理時","対象の所在","効果処理時に、このカードのガードカウンターを１つ取り除き、対象にガードカウンターを１つ置く。対象がフィールドを離れていた場合も、このカードのガードカウンターは取り除く。"]]}]]], // カードガード
  "6939:v3": [1257783789,4235916284,[["起動効果",[1,2,3],{"cost":"自分のデッキの上からカードを３枚まで墓地へ送って","targets":false,"location":"フィールド"}],["誘発効果（強制）",[5,6],{"damageStep":true,"targets":false,"location":"墓地"}]]], // カードガンナー
  "8160:v2": [941780352,3996057047,[["誘発即時効果",[0,2,"発動時にコストとして、このカードを手札から墓地へ送る。",5],{"targets":false,"location":"手札","damageStep":"3","cost":"このカードを手札から墓地へ送って"}]]], // ガード・ヘッジ
  "10407:v1": [4233317379,3057380398,[["誘発効果（任意）",[1],{"location":"フィールド","targets":false,"timing":"時の任意"}],["起動効果",[4,5],{"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除く","targets":false}],["誘発効果（任意）",[7,8,9],{"location":"墓地","damageStep":true,"cost":"自分フィールド上の表側表示の「炎舞」と名のついた魔法・罠カード３枚を墓地へ送る","targets":false,"timing":"時の任意"}]]], // 魁炎星王－ソウコ
  "10221:v1": [3992924531,3957434489,[["永続効果",["このカードが表側表示で存在する間、自分メインフェイズにレベル4以下の海竜族モンスター1体を、通常召喚に加えて1度だけ召喚できる。",2,3]],["誘発効果（強制）",["水属性モンスターの効果を発動するコストとして墓地へ送られた場合、その効果を含むチェーンの処理後に、墓地で必ず発動する誘発効果。",6],{"targets":true,"location":"墓地","damageStep":true,"conditions":[["発動時・処理時","対象が表側表示","表側のカードを発動時に選ぶ。処理時に対象がセットされていれば破壊しない。"]]}]]], // 海皇の重装兵
  "10220:v1": [4228797698,3602097427,[["誘発効果（任意）",["このカードが相手に戦闘ダメージを与えたダメージ計算後に発動できる任意の誘発効果。",2],{"targets":false,"damageStep":"4","location":"フィールド"}],["誘発効果（強制）",["水属性モンスターの効果を発動するコストとして墓地へ送られた場合、その効果を含むチェーンの処理後に、墓地で必ず発動する誘発効果。",5],{"targets":true,"location":"墓地","damageStep":true,"conditions":[["発動時・処理時","対象がセット状態","セットされたカードを発動時に選ぶ。処理時に表側表示になっていれば破壊しない。"]]}]]], // 海皇の狙撃兵
  "10166:v1": [268634013,2091675218,[["永続効果",["自分のモンスターゾーンに、このカード以外の魚族・海竜族・水族モンスターが表側表示で1体以上存在する間、攻撃力が800アップする。",2]]]], // 海皇の突撃兵
  "10219:v1": [350108166,1196115028,[["永続効果",["自分のレベル3以下の海竜族モンスターは、相手プレイヤーに直接攻撃できる。",2]],["誘発効果（強制）",["水属性モンスターの効果を発動するコストとして墓地へ送られた場合、その効果を含むチェーンの処理後に、墓地で必ず発動する誘発効果。","同名カードを除く海竜族モンスター1体をデッキから手札に加える。"],{"targets":false,"location":"墓地","damageStep":true}]]], // 海皇の竜騎隊
  "10218:v1": [2171725449,406989208,[["起動効果",["発動した場所からこのカードを特殊召喚する。",2],{"targets":false,"location":"手札または墓地","cost":"自分フィールド上のレベル３以下の水属性モンスター３体をリリースして"}],["誘発効果（強制）",["自身の効果で特殊召喚に成功した時に必ず発動する誘発効果。",5,6],{"targets":false,"location":"フィールド"}]]], // 海皇龍ポセイドラ
  "6833:v3": [1758458976,2364113907,[["召喚条件",["この条件は効果として扱わない。"]],["誘発効果（強制）",[4,5,6,7],{"targets":true,"location":"フィールド"}],["永続効果",[10]],["永続効果",[10]],["永続効果",[13,14]]]], // 鎧黒竜－サイバー・ダーク・ドラゴン
  "5605:v1": [1972682104,2449017068,[["効果の適用",[0]]]], // カイザーコロシアム
  "9536:v1": [993932885,1621918774,[["カードの発動",[1,2,"効果処理時に、お互いの守備表示モンスターを全て表側攻撃表示にする。",6,7,8,10,11],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // カオス・インフィニティ
  "5833:v5": [1423395859,4103090378,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2,3],{"chain":false}],["起動効果",["フィールドの表側表示モンスター1体を対象に取り、除外する。処理時に対象が裏側守備表示なら、除外しない。",6,7],{"targets":true,"location":"フィールド"}]]], // カオス・ソーサラー
  "5835:v3": [4095597369,1441502358,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",["光属性と闇属性を１体ずつ除外するのは特殊召喚の手順。チェーンブロックを作らない。"]],["回数制限",["除外する効果と続けて攻撃する効果は、同じターンに両方は使えない。"]],["起動効果",[2,3],{"targets":true,"location":"フィールド"}],["誘発効果（任意）",[5,6,7,8],{"damageStep":"4","targets":false,"location":"フィールド"}]]], // カオス・ソルジャー －開闢の使者－
  "10533:v1": [2399523346,441922462,[["誘発効果（強制）",["戦闘相手が墓地へ送られなかった場合や、このカードもその戦闘で破壊された場合は発動しない。"],{"targets":false,"damageStep":"6","location":"フィールド"}],["効果を得る条件",[]],["起動効果",["対象を破壊でき、破壊したモンスターが表側表示だった場合にダメージを与える。破壊とダメージは同時扱い。","別の個体はそれぞれ発動できる。"],{"cost":"このカードのエクシーズ素材を１つ取り除き","targets":true,"location":"フィールド"}]]], // CNo.105 BK 彗星のカエストス
  "11070:v1": [1804875381,2603531701,[["起動効果",[0,3,4,5,6,7,8,9,10,11,12,13,14],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}],["効果を得る条件",[15,23]],["起動効果",[16,17,19,20,21,22],{"targets":false,"cost":"自分フィールド上のモンスター２体をリリースして","location":"フィールド"}]]], // CNo.107 超銀河眼の時空龍
  "9914:v1": [3301477636,350866784,[["特殊召喚の手順",[2]],["起動効果",[6,7,8],{"cost":"このカードのエクシーズ素材を１つ取り除く","targets":false,"location":"フィールド"}]]], // CNo.39 希望皇ホープレイ
  "10932:v1": [771280109,1534114774,[["起動効果",[3],{"targets":true,"location":"フィールド"}],["誘発効果（任意）",[7,9,11],{"damageStep":true,"targets":false,"location":"墓地"}]]], // ＣＮｏ.１０１ Ｓ・Ｈ・Ｄａｒｋ Ｋｎｉｇｈｔ
  "4969:v4": [3100656106,2005801971,[["誘発効果（強制）",["リバースした場合に必ず発動する。",4,5,6,7,8,10,11,12,13,14,16,17],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // カオスポッド
  "10263:v1": [1450486746,3337555394,[["起動効果",["エクシーズ素材を1つ取り除くのが発動コストで、対象を取らない。",2],{"targets":false,"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除いて"}],["効果処理",[3]],["効果処理",[4]]]], // ガガガガンマン
  "9723:v1": [3373353719,1670199789,[["召喚条件",["自身の効果で手札から特殊召喚するのが正規の方法。正規の方法で特殊召喚した後に墓地へ送られた場合や、表側表示で除外された場合は、他のカードの効果で特殊召喚できる。",2]],["誘発効果（任意）",[4,5,6],{"location":"手札","targets":false,"timing":"時の任意"}],["効果外テキスト",["シンクロ素材として使用できない。素材の制限自体はチェーンブロックを作らない。"]]]], // カゲトカゲ
  "10646:v1": [2156934687,2994978981,[["起動効果",["相手のモンスターゾーンに表側表示で存在する、攻撃力が0ではないモンスター1体を対象に取る。通常モンスターや、すでに効果が無効になっているモンスターも選べる。",2,4,5],{"targets":true,"location":"フィールド"}]]], // 霞鳥クラウソラス
  "9576:v2": [715199608,371049107,[["永続効果",["このカード自身を含む、自分フィールドの表側表示モンスターの攻撃力・守備力は、このカードのエクシーズ素材の数×200アップする。"]],["永続効果",[3,4,5]]]], // ガチガチガンテツ
  "9839:v1": [2136429154,1502667332,[["誘発効果（任意）",["1ターンに1度だけ使用できる。","自分のターンに、このカードが戦闘で相手モンスターを破壊して墓地へ送った[DS表⑥ダメージステップ終了時]に発動できる。",3,4],{"location":"フィールド","damageStep":"6","cost":"このカードのエクシーズ素材を１つ取り除く","targets":false}]]], // カチコチドラゴン
  "6200:v1": [3804892331,2236841482,[["分類されない効果：召喚ルール",[1]],["分類されない効果：攻守の変更",[3,4,5,6,8]]]], // 可変機獣 ガンナードラゴン
  "10464:v1": [1850802272,3399792057,[["誘発効果（強制）",["このカードが墓地へ送られた時、墓地で必ず発動する誘発効果。",2,3,4],{"targets":true,"location":"墓地","damageStep":true}]]], // 火舞太刀
  "7573:v2": [3633487761,2089357386,[["効果の発動",[1,"特殊召喚する効果は、カードの発動を含むチェーンの処理が終わった後、改めて発動する。",3,5,6,7,8,9],{"targets":false,"chain":true,"location":"魔法＆罠ゾーン"}]]], // 神の居城－ヴァルハラ
  "9008:v2": [1150325005,213185668,[["カードの発動",[1],{"cost":"２０００ライフポイントを払って","targets":false,"location":"魔法＆罠ゾーン"}],["効果処理",[3,4,5,7,8]]]], // 神の警告
  "4861:v5": [2889135559,279842056,[["カードの発動",[1],{"cost":"ライフポイントを半分払って","targets":false,"location":"魔法＆罠ゾーン"}],["効果処理",[3,4,5,7,8,10,11,12,14,15,16,17]]]], // 神の宣告
  "10641:v1": [1025021318,4047850806,[["召喚条件",[1,2]],["誘発効果（任意）",["召喚前にＥＸデッキ以外から特殊召喚していたターンは発動できない。効果だけを無効にされた場合や蘇生できなかった場合も、そのターンの特殊召喚制限は残る。","蘇生したモンスターのフィールドでの効果を無効にする。裏側表示になれば無効化は解除され、墓地や除外状態で新たに発動した効果には及ばない。"],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // カメンレオン
  "9498:v1": [3441191308,2889864716,[["誘発効果（強制）",["このカードが召喚・反転召喚に成功した時に、モンスターゾーンで必ず発動する誘発効果。このカードを守備表示にする。"],{"targets":false,"location":"フィールド"}],["起動効果",["手札１枚を墓地へ送って発動し、自分の墓地のサイキック族モンスター１体を対象に取る。",4,5],{"targets":true,"cost":"手札を１枚墓地へ送る","location":"フィールド"}],["誘発効果（強制）",["自身の効果でサイキック族モンスターを除外した後、このカードがフィールドから墓地へ送られた時に、墓地で必ず発動する誘発効果。",8],{"targets":true,"location":"墓地","damageStep":true}]]], // 寡黙なるサイコプリースト
  "9125:v1": [233886818,2792243878,[["効果の適用",[1,2,3],{"chain":false}],["効果の発動",[5,6],{"cost":"このカードを墓地へ送る","targets":false,"location":"魔法＆罠ゾーン"}]]], // カラクリ解体新書
  "9343:v1": [568156035,994256482,[["カードの発動",[1,2,3],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["発動時のみ","対象が表側表示","処理前に対象が場を離れてもサーチは行う。裏側守備表示なら、手札に加えた後に表側攻撃表示にする。"],["処理時","サーチできたか","モンスターを手札に加えられなければ、対象の表示形式も変更しない。"]]}]]], // 借カラクリ蔵
  "9501:v1": [1157940954,1573292976,[["永続効果",[0]],["誘発効果（強制）",[4,5],{"location":"フィールド","targets":false}],["永続効果",["表側表示のこのカードが存在する間、自分のメインフェイズに、通常召喚に加えて「カラクリ」モンスター１体を召喚できる。",8]]]], // カラクリ小町 弐弐四
  "9098:v1": [3669260060,13162916,[["永続効果",[0]],["誘発効果（強制）",["表側攻撃表示のこのカードが攻撃対象に選ばれた時、モンスターゾーンで必ず発動する誘発効果。このカードを表側守備表示にする。",5],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["召喚・特殊召喚に成功した時、モンスターゾーンで必ず発動する誘発効果。",8],{"targets":true,"location":"フィールド","damageStep":true}]]], // カラクリ参謀 弐四八
  "9318:v1": [2952124018,1522422556,[["永続効果",[0]],["誘発効果（強制）",[4,5],{"location":"フィールド","targets":false}],["誘発効果（強制）",[7,8,9],{"location":"フィールド","damageStep":"4","targets":false}],["永続効果",[]]]], // カラクリ守衛 参壱参
  "9120:v1": [3501797476,4037589543,[["誘発効果（任意）",[2,3],{"location":"フィールド","timing":"時の任意","targets":false}],["起動効果",[5,6,8],{"targets":true,"location":"フィールド","conditions":[["処理時","対象の表示形式","効果処理時に対象が攻撃表示の場合、表側守備表示にする。"]]}]]], // カラクリ将軍 無零
  "9097:v1": [1385236144,341073388,[["永続効果",[0]],["誘発効果（強制）",["表側攻撃表示のこのカードが攻撃対象に選ばれた時、モンスターゾーンで必ず発動する誘発効果。このカードを表側守備表示にする。"],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["このカードが召喚に成功した時、モンスターゾーンで必ず発動する誘発効果。","魔法・罠カードも選べる。"],{"targets":false,"location":"フィールド"}]]], // カラクリ商人 壱七七
  "9333:v1": [4162989028,407735813,[["誘発効果（任意）",[1,2,3],{"targets":false,"timing":"時の任意","location":"フィールド"}],["誘発効果（強制）",["1ターンに1度、自分フィールドの表側表示の「カラクリ」モンスターの表示形式が変更された場合に必ず発動する。デッキから1枚ドローする。",7,8,9],{"targets":false,"damageStep":true,"location":"フィールド"}]]], // カラクリ大将軍 無零怒
  "9099:v1": [4293134799,4217346792,[["永続効果",[0]],["誘発効果（強制）",["表側攻撃表示のこのカードが攻撃対象に選ばれた時、モンスターゾーンで必ず発動する誘発効果。このカードを表側守備表示にする。"],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",[6,7],{"targets":true,"damageStep":"5","location":"フィールド"}],["永続効果",["このカードがリバースしたターン、相手プレイヤーに直接攻撃できる。"]]]], // カラクリ忍者 参参九
  "10535:v1": [3626407248,168684172,[["起動効果",["このカード名の効果は１ターンに１度しか使用できない。",3,4,5],{"targets":true,"location":"フィールド","cost":"このカードのエクシーズ素材を２つ取り除いて"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // 間炎星－コウカンショウ
  "7602:v2": [2656466078,1753107747,[["永続効果",[]],["誘発効果（任意）",[4,5,6,7],{"targets":true,"location":"フィールド","damageStep":"4"}]]], // 貫ガエル
  "10519:v1": [2240012123,468924629,[["起動効果",[0],{"location":"手札または墓地","cost":"自分の手札・墓地からこのカード以外のドラゴン族または地属性のモンスターを合計２体除外して","targets":false}],["誘発効果（強制）",[],{"location":"フィールド","targets":false}],["起動効果",[3,4,5],{"targets":true,"location":"手札","cost":"このカードと地属性モンスター１体を手札から墓地へ捨てる"}],["誘発効果（任意）",[],{"damageStep":true,"location":"除外状態","targets":false}],["名称ターン1",[]]]], // 巌征竜－レドックス
  "10526:v1": [3787059474,367665589,[["起動効果",[2,3],{"targets":true,"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除き"}]]], // ガントレット・シューター
  "10159:v2": [520029325,2118993326,[["永続効果",[1]],["起動効果",[3],{"cost":"このカードをリリースして","targets":false,"location":"フィールド"}]]], // ギアギアーセナル
  "9647:v2": [2657586482,1875062732,[["起動効果",[1,2],{"targets":true,"cost":"このカードをリリースし","location":"フィールド"}]]], // ギアギアーノ
  "10882:v1": [2062023631,4077336332,[["誘発効果（任意）",["特殊召喚するモンスターは効果処理時に選ぶ。",2],{"damageStep":true,"targets":false,"location":"フィールド","timing":"時の任意"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。",3]]]], // ギアギアーノ Mk－Ⅲ
  "10157:v1": [1566952053,2706450996,[["誘発効果（任意）",["自分の手札・墓地の「ギアギア」と名のついたモンスター１体を効果解決時に選んで特殊召喚する。"],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // ギアギアーノ Mk－Ⅱ
  "10160:v1": [2503123462,1058400972,[["起動効果",[2],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[4],{"damageStep":"5","targets":false,"location":"フィールド","timing":"時の任意"}]]], // ギアギアーマー
  "10558:v1": [3578597272,3672663078,[["カードの発動",[1,2,3],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]]]], // ギアギアギア
  "10158:v1": [2968177109,4114978115,[["分類されない効果：召喚ルール",[1],{"chain":false}],["誘発効果（任意）",[3],{"targets":true,"damageStep":true,"location":"墓地","timing":"時の任意"}]]], // ギアギアクセル
  "10883:v1": [3994605316,159394276,[["起動効果",[1],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",["破壊する魔法・罠は効果処理時に選ぶ。"],{"damageStep":"5","targets":false,"location":"フィールド","timing":"時の任意"}]]], // ギアギアタッカー
  "10999:v1": [220566995,2514108267,[["誘発効果（任意）",[2],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // ギアギアングラー
  "10176:v1": [2414984927,2282445623,[["起動効果",["エクシーズ素材を１つ取り除いて発動する。デッキ・墓地のどちらから手札に加えるか、どのモンスターを加えるかは効果処理時に選ぶ。"],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["誘発効果（任意）",[3],{"targets":true,"damageStep":true,"location":"移動先","timing":"時の任意"}]]], // ギアギガント X
  "7683:v2": [2017679684,3806558321,[["効果の適用",[1],{"chain":false}],["効果の発動",["このカードが破壊され墓地へ送られた時に、墓地で任意に発動できる。効果処理時に自分の手札・デッキ・墓地から「アンティーク・ギア」モンスター1体を選んで特殊召喚する。","破壊され墓地へ送られた後に別の処理が続いた場合は、発動のタイミングを逃す。",6,7],{"targets":false,"location":"墓地","damageStep":true}]]], // 歯車街
  "5498:v2": [2910693757,343111163,[["カードの発動",[1,4],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の表示形式","処理時に対象がモンスターゾーンに表側表示で存在していれば、自分のデッキから同名モンスターを１体または２体特殊召喚する。何体出すかは処理時に決める。"]]}]]], // 機械複製術
  "7427:v2": [2261191482,1517210835,[["分類されない効果：通常モンスター扱い",["フィールドに表側表示で存在する場合、または墓地に存在する場合、通常モンスターとして扱う。"]],["効果を得る条件",[3,4,5]],["起動効果",["自分の手札・墓地から昆虫族または植物族モンスター1体を特殊召喚する。","特殊召喚するモンスターは効果処理時に選ぶ。"],{"targets":false,"location":"フィールド"}]]], // ギガプラント
  "7698:v2": [620252826,2480552162,[["永続効果",["このカードの攻撃力は、自分と相手の墓地にいる戦士族モンスターの合計数×100アップする。",2]],["誘発効果（任意）",[4,5],{"targets":true,"location":"墓地","damageStep":"6","timing":"時の任意"}]]], // ギガンテック・ファイター
  "10340:v1": [532119917,942698686,[["起動効果",[0,1,2],{"targets":true,"cost":"このカードのエクシーズ素材を２つ取り除き","location":"フィールド","conditions":[["処理時","対象の攻撃力","処理前に別の効果で対象の攻撃力が０になった場合、そのモンスターの効果を無効にする処理も行わない。"]]}],["誘発効果（強制）",["フィールド上から墓地へ送られた時に発動するドロー効果は誘発効果。"],{"damageStep":true,"targets":false,"location":"墓地"}]]], // 輝光子パラディオス
  "10653:v1": [3503165934,977534059,[["起動効果",[0,1,2,9,10,11],{"targets":false,"cost":"このカードのエクシーズ素材を２つまで取り除いて","location":"フィールド"}],["効果処理",[4,5]],["効果処理",[6,7,8]]]], // 輝光帝ギャラクシオン
  "9264:v1": [4090703943,2024374727,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["誘発効果（任意）",[2,3],{"location":"手札","timing":"時の任意","damageStep":false,"targets":false}],["起動効果",[5],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象が相手の場に表側","効果処理時に対象のモンスターが相手のモンスターゾーンに表側表示で存在しない場合、装備する処理は行わない。"]]}],["永続効果",["自身の効果で装備したモンスターの、カードに記載された攻撃力分だけアップする。",9]],["永続効果",[]],["誘発即時効果",[14],{"location":"フィールド","damageStep":true,"targets":false}]]], // 機皇帝ワイゼル∞
  "9915:v1": [2047574716,3967380606,[["起動効果",[3,5],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // 機甲忍者ブレード・ハート
  "9289:v1": [3134414473,1414434672,[["起動効果",[1,2],{"targets":true,"cost":"自分の墓地に存在する「代行者」と名のついたモンスター１体をゲームから除外して","location":"フィールド"}],["起動効果",[4,5],{"targets":true,"cost":"手札から天使族モンスター１体を捨てる","location":"フィールド"}]]], // 奇跡の代行者 ジュピター
  "5278:v4": [4250783245,2119067761,[["カードの発動",[1,2,4,5],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 奇跡の発掘
  "7403:v3": [4089707717,2494673771,[["素材の制限",[5]],["特殊召喚の手順",[1,2,3],{"chain":false}],["永続効果",["元々の攻撃力は、特殊召喚の際に使った融合素材の数×1000になる。",8]]]], // キメラテック・フォートレス・ドラゴン
  "11113:v1": [2451451657,3256626963,[["起動効果",[0,1,"自分の手札・墓地から《銀河眼の雲篭》以外の「ギャラクシーアイズ」モンスター１体を特殊召喚する。",3,4,5],{"targets":false,"cost":"このカードをリリースして","location":"フィールド"}],["起動効果",[7,8,9,10,11],{"targets":true,"location":"墓地","conditions":[["処理時","対象が効果を受けるか","対象のエクシーズモンスターがモンスター効果を受けない状態なら、このカードをその素材にできない。"]]}]]], // 銀河眼の雲篭
  "9729:v1": [292852133,3914270265,[["分類されない効果：召喚ルール",[0,2,3],{"chain":false}],["誘発即時効果",["戦闘相手だけを対象にする。攻撃宣言後のバトルステップにも発動できる。同一チェーンでは１回まで。","除外した２体はバトルフェイズ終了時に元の表示形式で戻る。一方が戻れなくても他方は戻る。トークンは戻らない。","表側のエクシーズモンスターを除外した場合、戻る際に攻撃力が上がる。"],{"damageStep":false,"targets":true,"location":"フィールド","conditions":[["処理時","戦闘した２体","どちらか一方が場を離れた場合やコントロールが入れ替わった場合、どちらも除外しない。攻撃が無効になっただけなら除外する。"]]}]]], // 銀河眼の光子竜
  "10338:v1": [2280337231,3634272359,[["起動効果",[0,1,2,3],{"targets":false,"location":"フィールド"}],["起動効果",[4,5,7,8,9],{"cost":"このカードをリリースして","targets":false,"location":"フィールド"}]]], // 銀河の魔導師
  "10343:v1": [533828425,2902747783,[["カードの発動",[0,1,2,3,"特殊召喚するモンスターは効果処理時に選ぶ。",5],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[6,7,8]]]], // 銀河遠征
  "10344:v1": [983644994,3686982801,[["カードの発動",[1,2,3,4,5,6],{"targets":true,"location":"魔法＆罠ゾーン"}],["破壊の身代わり",[7,8,9,10,11]],["効果の発動",[12,13,16,0],{"targets":false,"damageStep":true,"location":"移動先"}],["名称ターン1",[17,18,19]]]], // 銀河零式
  "11114:v1": [380148815,1714295984,[["起動効果",[0,1,2,3,4],{"cost":"手札の光属性モンスター１体を墓地へ送って","targets":false,"location":"手札"}],["誘発効果（任意）",[5,6,7,8,9,11,12,13],{"timing":"時の任意","damageStep":true,"targets":false,"location":"フィールド"}]]], // 銀河戦士
  "10339:v1": [1264753570,3963982357,[["分類されない効果：召喚ルール",[0,1,2,3,4],{"chain":false}],["誘発効果（強制）",[5,6,7,8,10,11],{"targets":true,"location":"フィールド","conditions":[["処理時","自身が場に表側表示","効果処理時に自身がフィールドを離れている場合や裏側表示になっている場合、対象のモンスターを特殊召喚できない。"]]}]]], // 銀河騎士
  "9708:v1": [928982712,1090618269,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2,3],{"chain":false}],["起動効果",["効果処理時に自分の手札・墓地からレベル８以上の天使族モンスター１体を選んで特殊召喚する。",6,7],{"targets":false,"location":"フィールド"}]]], // 究極時械神セフィロン
  "7134:v2": [4122013244,2654579330,[["カードの発動",[2,3,5,7,8,9,10],{"damageStep":false,"cost":"ライフポイントを１００ポイントになるように払って","targets":false,"location":"魔法＆罠ゾーン"}]]], // 究極・背水の陣
  "7392:v3": [2709744383,2508744272,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2],{"chain":false}],["分類されない効果：移動先の変更",["表側表示のこのカードがフィールドを離れる際、自身の効果で除外される。"],{"chain":false}],["永続効果",["自分の墓地の通常モンスター1体につき攻撃力が1000アップする。その数が増減すると、攻撃力もただちに変わる。"]],["誘発効果（強制）",["このカードが攻撃を宣言するたびに、モンスターゾーンで必ず発動する誘発効果。効果処理時に自分の手札・デッキからモンスター1体を選んで墓地へ送る。"],{"targets":false,"location":"フィールド"}],["勝利条件",[10,11]]]], // 究極封印神エクゾディオス
  "8357:v2": [1088896467,2360106144,[["効果の適用",["このカード以外の、自分・相手フィールドの表側表示の永続罠カードを破壊できなくする。",2,3,4,6,7,9,10,12,13],{"chain":false}],["存在できる枚数",[15,16]]]], // 宮廷のしきたり
  "10983:v1": [3564536031,28219973,[["カードの発動",[2,5,7,8,9],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 強化蘇生
  "10410:v1": [486038846,3252291474,[["起動効果",[4,5,6],{"targets":true,"location":"フィールド"}]]], // 恐牙狼 ダイヤウルフ
  "5162:v4": [2312959181,165134341,[["カードの発動",[1,"効果処理時に、ターンプレイヤーから順に、それぞれ自分フィールドのモンスターを1体選ぶ。裏側守備表示のモンスターも選べる。",4,5,7,8],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 強制転移
  "9329:v1": [3063057240,1242051753,[["起動効果",[3],{"targets":false,"location":"フィールド","conditions":[["処理時","自身の表示形式","効果処理時に相手のモンスターゾーンに表側表示で存在するモンスターすべての効果を、エンドフェイズ時まで無効にする。処理時にこのカードがモンスターゾーンに表側表示で存在しなくても処理を行う。"]]}],["誘発効果（任意）",[5,6,7,8],{"location":"墓地","cost":"自分の墓地に存在する「極星獣」と名のついたチューナー１体をゲームから除外する","targets":false}],["誘発効果（強制）",[10],{"location":"フィールド","targets":false}]]], // 極神皇トール
  "9331:v1": [605660973,3188383182,[["起動効果",["1ターンに1度、自分のメインフェイズに発動できる起動効果。",2],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",["フィールドに表側表示で存在したこのカードが相手によって破壊され、墓地へ送られたターンのエンドフェイズに、墓地で任意に発動できる誘発効果。",5,6],{"targets":false,"location":"墓地","cost":"自分の墓地に存在する「極星天」と名のついたチューナー１体をゲームから除外する"}],["誘発効果（任意）",["自身のエンドフェイズの効果で特殊召喚に成功した時に、任意に発動できる誘発効果。",9],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // 極神聖帝オーディン
  "9304:v1": [4211538540,3047263305,[["誘発効果（任意）",[2,3],{"targets":false,"location":"手札","damageStep":"6","timing":"時の任意"}],["誘発効果（任意）",["表側守備表示または裏側守備表示のこのカードが、表側攻撃表示になった時に、任意に発動できる。",7,8],{"targets":false,"location":"フィールド","timing":"時の任意","damageStep":true}]]], // 極星獣タングニョースト
  "9402:v1": [1146580152,3989537856,[["永続効果",[1,2]],["誘発効果（強制）",[5,6],{"location":"フィールド","damageStep":"4","targets":false}],["誘発効果（強制）",[8,9,10],{"damageStep":"6","targets":false,"location":"フィールド"}],["攻撃制限",["攻撃を制限する効果の適用にチェーンブロックは作らない。"]]]], // 極戦機王ヴァルバロイド
  "4663:v5": [1556285745,2430434519,[["効果の適用",[1,2,3,5,6,7,8,9,10,11,12,13],{"targets":true,"activation":true}]]], // 巨大化
  "5343:v6": [2247279425,204888984,[["カードの発動",[1,2,"手札に戻すモンスターは効果処理時に選ぶ。裏側守備表示のモンスターは選べない。",5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 巨竜の羽ばたき
  "7728:v2": [596238161,2091594530,[["召喚条件",["この制限は効果として扱わない。"]],["誘発効果（強制）",[13,14,15],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[4,6,8,9,10],{"targets":true,"location":"フィールド","timing":"時の任意","damageStep":"5"}]]], // 金華猫
  "7747:v2": [3498178561,3503776171,[["カードの発動",[4,5,6],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 緊急テレポート
  "10537:v1": [1882746459,2809704308,[["起動効果",[5],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // キングレムリン
  "10284:v1": [257495380,4155957442,[["カードの発動",[2,5,6,7,8],{"damageStep":"12","targets":true,"location":"魔法＆罠ゾーン","conditions":[["発動時・処理時","対象が表側表示","処理時に対象が裏側表示になっていれば、攻撃力の変更も耐性の付与も適用しない。"]]}]]], // 禁じられた聖衣
  "9352:v2": [157093534,1054854058,[["カードの発動",[1,2,4,5,6,7,9,10,11],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン"}]]], // 禁じられた聖槍
  "8213:v2": [2264693268,1636353919,[["カードの発動",[1,2,4,6,8,9,10],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン","conditions":[["発動時・処理時","対象が表側表示","処理時に対象がモンスターゾーンに表側表示で存在しない場合、どちらの処理も行わない。"]]}]]], // 禁じられた聖杯
  "4968:v4": [1730990741,2134062656,[["カードの発動",[1,2,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 禁止令
  "4993:v3": [473665021,1653011077,[["カードの発動",[1,"チェーンブロックを作らない。このカードがすでに適用されている場合、相手モンスターが攻撃宣言した時に、そのモンスターの攻撃力を半分にする。攻撃中にこのカードを発動した場合は、その発動の処理時に半分にする。",4,5,7,8,9,10,11,12],{"targets":false,"damageStep":"12","location":"魔法＆罠ゾーン"}],["維持コスト",[14,15],{"chain":false,"cost":"２０００ライフポイントを払う"}]]], // 銀幕の鏡壁
  "10270:v1": [931429173,3945394183,[["起動効果",["発動時に選ぶのは自分の墓地の「マドルチェ」カード１～２枚。相手のカードは、実際に戻した枚数まで処理時に選ぶ。",5],{"cost":"このカードのエクシーズ素材を１つ取り除き","targets":true,"location":"フィールド"}]]], // クイーンマドルチェ・ティアラミス
  "8439:v2": [3834800979,4061292599,[["分類されない効果：召喚ルール",[1,2],{"chain":false}],["素材の代用",[4]],["素材の制限",[5]]]], // クイック・シンクロン
  "7694:v3": [2851966860,2452327026,[["カードの発動",[1,3,4],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","攻撃モンスターが離れた場合","対象が場を離れて攻撃を無効にできなくても、このカードは再びセットする。"]]}]]], // くず鉄のかかし
  "7281:v2": [1003404122,45729675,[["永続効果",[]],["永続効果",[7,8]],["誘発効果（強制）",[12,13,14],{"location":"フィールド","targets":false}],["起動効果",[18,19],{"location":"フィールド","cost":"このカードに乗っているフォッグカウンターを１つ取り除く","targets":false}]]], // 雲魔物－タービュランス
  "7617:v2": [2647106443,4065836141,[["特殊召喚の手順",[1,2,3,4],{"chain":false}],["誘発効果（任意）",["特殊召喚に成功した時、モンスターゾーンで発動できる任意の誘発効果。フィールドのカード1枚または2枚を対象に取り、破壊する。"],{"targets":true,"location":"フィールド","damageStep":true,"timing":"時の任意"}],["誘発効果（任意）",[8,9,10],{"cost":"このカードをエクストラデッキに戻す","targets":false,"location":"フィールド"}]]], // 剣闘獣ガイザレス
  "7432:v2": [2616097907,2359156666,[["誘発効果（任意）",[1,2,5,6,7,8,9,11,12],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["処理時","自身が不在の場合の蘇生","処理時にこのカードが表側表示で存在しなくても、対象は特殊召喚する。その場合は効果の無効化や、このカードが離れた時にデッキへ戻す処理は適用しない。"]]}],["誘発効果（任意）",[14,15,16],{"cost":"このカードをデッキに戻す","targets":false,"location":"フィールド"}]]], // 剣闘獣ダリウス
  "7763:v2": [1436837189,1158866368,[["カードの発動",[1,2,4],{"targets":false,"location":"魔法＆罠ゾーン","damageStep":true}]]], // 剣闘獣の戦車
  "8051:v2": [1356680145,2669839586,[["カードの発動",[1],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン"}],["効果の発動",[3,4],{"location":"墓地","cost":"このカード以外の自分の墓地の「剣闘獣」と名のついたカード２枚をデッキに戻す","targets":false}]]], // 剣闘獣の底力
  "7285:v2": [1985902398,2425653895,[["誘発効果（強制）",[1],{"targets":true,"location":"フィールド"}],["誘発効果（任意）",[3,4,5],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣ベストロウリィ
  "7303:v2": [1481800418,1995761255,[["特殊召喚の手順",[1,2,3,4,5],{"chain":false}],["誘発即時効果",["魔法・罠カードの発動に直接チェーンし、手札１枚をコストとして捨てて発動する。その発動を無効にし、破壊する。",8,10],{"location":"フィールド","damageStep":true,"cost":"手札を１枚捨てる","targets":false,"conditions":[["発動時・処理時","自身が場に表側表示","処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、発動を無効にして破壊する処理は行わない。"]]}]]], // 剣闘獣ヘラクレイノス
  "7286:v2": [494634945,1499591210,[["永続効果",["「剣闘獣」モンスターの効果で特殊召喚した場合、このカードの元々の攻撃力は2100になる。"]],["誘発効果（任意）",[3,4,5],{"location":"フィールド","cost":"このカードをデッキに戻す","targets":false}]]], // 剣闘獣ラクエル
  "7319:v2": [419296639,524464296,[["効果の適用",[1,3,4,5,7,8],{"chain":false}]]], // 暗闇を吸い込むマジックミラー
  "6670:v1": [3712484684,2447514675,[["カードの発動",[1,2,5,6,7],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // グランドクロス
  "4054:v5": [231943896,2800289926,[["誘発効果（強制）",["このカードがフィールドから墓地へ送られた場合に必ず発動する。",3,5,6,7,8,10,11,12,14],{"targets":false,"location":"墓地","damageStep":true}]]], // クリッター
  "4064:v5": [1591381962,2053579914,[["誘発即時効果",["発動する際に、コストとしてこのカードを手札から捨てる。",2,3,5,6],{"location":"手札","damageStep":"3","cost":"このカードを手札から捨てて","targets":false}]]], // クリボー
  "9801:v1": [3499237871,3048566446,[["誘発効果（強制）",[2,4,5],{"location":"フィールド","damageStep":"6","targets":false}]]], // クリムゾン・ブレーダー
  "10187:v1": [3676520304,1874107135,[["カードの発動",[],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[4]]]], // グリモの魔導書
  "8465:v2": [1968538687,1126970411,[["分類されない効果：通常モンスター扱い",["フィールドに表側表示で存在する場合、または墓地に存在する場合、通常モンスターとして扱う。"]],["効果を得る条件",[3,4,5]],["起動効果",["自分・相手フィールドに表側表示で存在する、魔力カウンターを置けるカード1枚を対象に取る。",8],{"targets":true,"location":"フィールド"}]]], // クルセイダー・オブ・エンディミオン
  "7385:v2": [2249234587,4122212689,[["誘発効果（強制）",[2,3,5],{"targets":true,"location":"墓地","damageStep":"6"}]]], // グレイブ・スクワーマー
  "8203:v2": [3953401963,2179696381,[["効果の発動",["自分のモンスターゾーンに「ＢＦ」モンスターが表側表示で召喚された時、魔法＆罠ゾーンに表側表示で存在するこのカードの効果を任意に発動できる。",2,4],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン"}]]], // 黒い旋風
  "9095:v1": [2702444127,2196568832,[["起動効果",["《グローアップ・バルブ》のこの効果は、デュエル中に1度しか使用できない。",3,4,"デッキの一番上のカードを墓地へ送るのは効果処理。発動時には墓地へ送らない。"],{"targets":false,"location":"墓地"}],["回数制限",["同名カード全体でデュエル中に１度だけ使用できる。発動を無効にされた場合も使用した扱いになる。"]]]], // グローアップ・バルブ
  "5099:v5": [705591815,212746320,[["カードの発動",[4,5,6],{"targets":true,"location":"魔法＆罠ゾーン"}],["発動条件",[1,2]]]], // クロス・ソウル
  "8315:v2": [1387754198,2123842976,[["誘発即時効果",[2,3,4,6],{"targets":true,"location":"墓地","damageStep":false,"cost":"このカードをゲームから除外して","conditions":[["発動時・処理時","対象が表側表示","処理時に対象モンスターが裏側守備表示になっている場合、破壊する処理は行わない。"]]}]]], // 黒光りするG
  "5622:v1": [1749406602,3782404787,[["カードの発動",[1,3,10,11,15,16],{"damageStep":false,"length":50,"targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[5,6,7,8,14,"特殊召喚・裏側表示のモンスター・コントロールが変わる場合などの個別の処理は、概要の「基本情報」の各項目を参照。"]]]], // 群雄割拠
  "10281:v1": [1155891760,2228349317,[["カードの発動",[3],{"cost":"自分の墓地の「魔導書」と名のついた魔法カードを３枚までゲームから除外して","targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[12]],["効果処理",[]],["効果処理",[]],["効果処理",[]]]], // ゲーテの魔導書
  "5114:v4": [3527030500,1200899412,[["カードの発動",[1,2,5,6],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // 激流葬
  "6521:v3": [3226360823,2175560330,[["カードの発動",[1,2,5,6],{"damageStep":false,"targets":true,"location":"魔法＆罠ゾーン"}]]], // ゲットライド！
  "10534:v1": [2867446147,3840585258,[["起動効果",[],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["永続効果",[7]],["起動効果",[11,13],{"targets":true,"cost":"自分フィールド上の「幻獣機」と名のついたモンスター１体をリリースして","location":"フィールド"}]]], // 幻獣機ドラゴサック
  "9006:v2": [2979553933,2960240523,[["カードの発動",[1,2],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン"}],["効果の発動",[4,5],{"targets":false,"chain":true,"damageStep":"6","location":"魔法＆罠ゾーン"}]]], // 幻獣の角
  "10742:v1": [3050085390,44562803,[["分類されない効果：召喚ルール",["手札からの特殊召喚にチェーンブロックを作らない。"]],["回数制限",[1]]]], // 幻水龍
  "5249:v2": [2248956105,3114596507,[["誘発効果（強制）",["このカードがリバースした場合に、モンスターゾーンで必ず発動する誘発効果。",2,"効果処理時に、このカード以外の自分フィールドのモンスター1体をリリースする。リリースに成功した場合、エクストラデッキから融合モンスター1体を特殊召喚する。",5,6,7,8,10,11,12],{"location":"フィールド","damageStep":"5","targets":false}]]], // 幻想召喚師
  "10648:v1": [1737877613,1949965861,[["永続効果",[2,3,4]]]], // 幻層の守護者アルマデス
  "10741:v1": [2676481006,4128997063,[["起動効果",[0,1,3,4,5,6,8,9],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象が表側表示","効果処理時に対象のモンスターがフィールドを離れたり、裏側表示になった場合、効果は適用されない。"]]}]]], // 幻木龍
  "8310:v2": [3263067852,3665692871,[["維持コスト",[6,7,8,9,10],{"chain":false,"cost":"手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の獣戦士族モンスター１体を相手に見せる"}],["誘発効果（任意）",[1,2,3,4],{"targets":true,"damageStep":"6","location":"フィールド"}]]], // コアキメイル・クルセイダー
  "8176:v2": [1517484114,3613693988,[["維持コスト",[7,8,9,10,11],{"chain":false,"cost":"手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札のドラゴン族モンスター１体を相手に見せる"}],["永続効果",[0,1,2,3,4,5]]]], // コアキメイル・ドラゴ
  "8207:v2": [1794471191,2999259523,[["効果の発動",[3,4,1],{"targets":false,"location":"墓地","chain":true}],["効果の発動",[6,7,8,9],{"targets":false,"location":"墓地","chain":true,"cost":"手札から「コアキメイル」と名のついたモンスター１体を墓地へ送る"}]]], // コアキメイルの鋼核
  "11094:v1": [3940264748,3067795487,[["カードの発動",[0,1],{"targets":false,"location":"魔法＆罠ゾーン"}],["効果の発動",[2,3,5,6,7,8,9,10,11,12],{"targets":false,"location":"墓地","cost":"このカードをゲームから除外して"}]]], // コアキメイルの金剛核
  "8174:v2": [3364591619,1253750450,[["維持コスト",[7,8,9,10,11],{"chain":false,"cost":"手札から「コアキメイルの鋼核」１枚を墓地へ送るか、手札の通常罠カード１枚を相手に見せる"}],["永続効果",[2,3,4,5]]]], // コアキメイル・パワーハンド
  "10645:v1": [2701555035,2932408686,[["誘発効果（任意）",[1],{"timing":"時の任意","targets":false,"location":"フィールド"}],["永続効果",[3]]]], // 罡炎星－リシュンキ
  "8086:v2": [1234003378,4260897014,[["カードの発動",["自分の墓地に罠カードが1枚も存在しない場合に発動できる。",2,5],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["発動時のみ","自分の墓地に罠なし","効果処理時に、対象のモンスターを破壊する。発動後に自分の墓地に罠カードが置かれても、この処理を行う。"]]}]]], // 狡猾な落とし穴
  "10128:v1": [4008851106,2995661184,[["起動効果",[3],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["発動時のみ","対象が表側攻撃表示","処理前に対象が表側守備表示になった場合も、裏側守備表示にする。"]]}],["永続効果",[6,7]]]], // 交響魔人マエストローク
  "8993:v3": [3651716740,4143028904,[["カードの発動",[0,2,3,13,14],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[5,6,7,8,10,11]]]], // 強欲で謙虚な壺
  "10629:v1": [3011756484,3931503409,[["素材の制限",[1]],["誘発効果（任意）",[3],{"location":"墓地","damageStep":"6","targets":false,"timing":"時の任意"}],["誘発効果（任意）",["自分のエクストラデッキから「炎星」モンスターが特殊召喚された時に発動できる。デッキからセットするカードは効果処理時に選ぶ。"],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // 孤炎星－ロシシン
  "10907:v1": [4236202204,2778776333,[["召喚条件",[0,1,2]],["起動効果",[3,4,5],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[6,8,9,10,11,12],{"targets":false,"location":"手札"}]]], // ゴーストリック・フロスト
  "9660:v1": [2699791169,3301229306,[["起動効果",[1,2,3],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除く","location":"フィールド"}]]], // 虚空海竜リヴァイエール
  "7934:v2": [1302812896,3840783956,[["カードの発動",[1,3,10,11,15,16],{"damageStep":false,"length":49,"targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[5,6,7,8,14,"特殊召喚・裏側表示のモンスター・コントロールが変わる場合などの個別の処理は、概要の「基本情報」の各項目を参照。"]]]], // 御前試合
  "8146:v1": [1111535543,587614082,[["効果の適用",[1,3],{"chain":false}],["効果の発動",[5,"効果処理時に対象のモンスターを特殊召喚する。"],{"targets":true,"chain":true,"cost":"フィールド上に存在するAカウンターを２つ取り除く","location":"魔法＆罠ゾーン"}]]], // 古代遺跡コードA
  "7873:v2": [807463007,2317634353,[["起動効果",["このカード以外で、自分・相手のモンスターゾーンに表側表示で存在する、レベルを持つ植物族モンスター1体を対象に取る。",3],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象が表側表示","効果処理時に対象がフィールドを離れている場合や、裏側守備表示になっている場合は、レベルを参照できないため、このカードのレベルは変わらない。"]]}]]], // コピー・プラント
  "5561:v2": [370713779,1678589011,[["誘発効果（強制）",["このカードが相手に戦闘ダメージを与えたダメージ計算後に、フィールドで必ず発動する誘発効果。相手のデッキの一番上のカード1枚を墓地へ送る。",2],{"targets":false,"location":"フィールド","damageStep":"4"}],["誘発効果（強制）",["このカードがフィールドから墓地へ送られた場合に、墓地で必ず発動する誘発効果。",7],{"targets":false,"location":"墓地","damageStep":true}]]], // ゴブリンゾンビ
  "10937:v1": [1885926613,1862409274,[["誘発即時効果",["相手フィールド上の表側表示モンスター１体の攻撃力を０にし、効果を無効にする効果は誘発即時効果。","相手ターンにも発動できる。",3,4,5,0],{"targets":true,"damageStep":"12","cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["処理時","対象の攻撃力","処理前に別の効果で対象の攻撃力が０になった場合、そのモンスターの効果を無効にする処理も行わない。"]]}],["起動効果",["攻撃力が０になっているモンスター１体を破壊する効果は起動効果。"],{"targets":true,"location":"フィールド"}]]], // ゴルゴニック・ガーディアン
  "10680:v1": [3784705871,101956726,[["カードの発動",[1,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 蟲惑の落とし穴
  "5764:v1": [2760627977,1965082049,[["起動効果",["1ターンに1度、自分のメインフェイズにモンスターゾーンで発動できる起動効果。",2,4,5],{"targets":false,"location":"フィールド","cost":"８００ライフポイントを払う"}]]], // 言語道断侍
  "9494:v1": [3612181658,2598042586,[["誘発効果（強制）",["除外状態からこのカードが特殊召喚に成功した場合に、必ず発動する誘発効果。",3],{"damageStep":true,"targets":false,"location":"フィールド"}],["誘発効果（強制）",["このカードがフィールドから墓地へ送られた場合に、墓地で発動する誘発効果。",6],{"location":"墓地","damageStep":true,"targets":false}]]], // サイ・ガール
  "7718:v2": [3075249777,737937331,[["誘発即時効果",[2,3,4,5,7],{"targets":true,"location":"フィールド","damageStep":"3","cost":"１００の倍数のライフポイントを払って"}]]], // サイコ・コマンダー
  "7891:v1": [2668832406,4061486313,[["起動効果",[1,2,6],{"targets":true,"cost":"１０００ライフポイントを払って","location":"フィールド","conditions":[["発動時・処理時","対象２体が表側表示","効果処理時に対象の2体のコントロールを入れ替える。対象のどちらかが裏側守備表示になっている場合、どちらのコントロールも移らない。"]]}]]], // サイコジャンパー
  "10649:v1": [468727601,3882112195,[["誘発効果（任意）",[2,3,5],{"damageStep":"5","targets":false,"location":"フィールド"}]]], // 超念導体ビヒーマス
  "10866:v1": [2149688649,2764065946,[["誘発効果（強制）",[3,4],{"targets":false,"location":"フィールド"}],["起動効果",["相手フィールドにのみモンスターが存在する場合に、墓地のこのカードを除外して発動できる起動効果。デッキから「サイバー・ドラゴン」モンスター１体を特殊召喚する。"],{"targets":false,"cost":"墓地のこのカードを除外して","location":"墓地"}],["名称ターン1",[8]],["分類されない効果：カード名の変更",[1]]]], // サイバー・ドラゴン・コア
  "10868:v1": [4121967541,2096804545,[["カードの発動",[1,2,"両方を選んだ場合は、次の順番で処理する。",7,8],{"targets":"varies","location":"魔法＆罠ゾーン"}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]],["選択する効果",[4],{"targets":false}],["選択する効果",[5],{"targets":true}]]], // サイバー・リペア・プラント
  "5034:v2": [499566360,1042929505,[["誘発効果（強制）",[2,3,5],{"targets":false,"location":"フィールド","damageStep":"3"}]]], // サイファー・スカウター
  "4737:v3": [142995790,1021494486,[["召喚条件",["儀式召喚に使用する儀式魔法を示す記述。モンスター効果の発動としては扱わない。"]],["起動効果",[2,3,4,5,6],{"targets":true,"location":"フィールド"}],["永続効果",["裏側表示のモンスターを装備している場合は、攻撃力・守備力ともに0になる。"]],["永続効果",[14,15]],["破壊の身代わり",[10,11]]]], // サクリファイス
  "5414:v3": [3322840524,2643987764,[["召喚条件",["この制限は効果として扱わない。"]],["誘発効果（強制）",[8,9,10],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["このカードが召喚・リバースした時に、モンスターゾーンで必ず発動する誘発効果。",4,5],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 砂塵の悪霊
  "4988:v5": [3862801660,2508967526,[["カードの発動",["相手フィールドの魔法・罠カード1枚を対象に取って発動し、そのカードを破壊する。",3,4],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 砂塵の大竜巻
  "9474:v1": [2774634106,2527059935,[["誘発効果（任意）",[1,"効果処理時に、自分の手札・墓地からチューナー1体を選んで特殊召喚する。"],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // サルベージ・ウォリアー
  "7808:v2": [2722790634,905623830,[["誘発効果（任意）",["このカードが召喚に成功した時、モンスターゾーンで発動できる誘発効果。",2,4,5],{"targets":false,"location":"フィールド","timing":"時の任意","cost":"デッキから水属性モンスター１体を墓地へ送って"}]]], // ジェネクス・ウンディーネ
  "7839:v3": [2032746864,3055050746,[["誘発効果（任意）",[1,2],{"location":"フィールド","targets":false}]]], // ジェネクス・ニュートロン
  "6621:v2": [281883016,2519915931,[["カードの発動",["自分フィールドの表側表示モンスター１体を対象として発動する通常罠。",2,3,5,6,7],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の表示形式","効果処理時に対象が裏側表示になっている場合や、コントロールが相手に移っている場合は、破壊も手札に加える処理も行わない。"]]}]]], // ジェネレーション・チェンジ
  "9441:v2": [2284569829,312878070,[["誘発効果（強制）",["リバースした場合に必ず発動する誘発効果。",2,3],{"damageStep":"5","targets":false,"location":"フィールド"}]]], // ジェムタートル
  "9601:v1": [3909281083,3729575518,[["効果なし",[1,2]]]], // ジェムナイト・パール
  "8918:v2": [3155945988,827054945,[["カードの発動",[1,2,3],{"targets":false,"location":"魔法＆罠ゾーン"}],["効果の発動",[5,6],{"location":"墓地","chain":true,"cost":"自分の墓地の「ジェムナイト」と名のついたモンスター１体をゲームから除外する","targets":false}]]], // ジェムナイト・フュージョン
  "9390:v2": [544504694,206742689,[["召喚条件",[1,2,3]],["永続効果",[6,7]]]], // ジェムナイト・マディラ
  "7052:v2": [97191272,1837412601,[["永続効果",[]],["誘発効果（強制）",[7],{"location":"フィールド","damageStep":true,"targets":false}],["分類されない効果：リリースの軽減",["光属性・天使族モンスターをアドバンス召喚する際、このカードを1体分または2体分のリリースとして使える。",2,3]]]], // ジェルエンデュオ
  "9528:v1": [3705425284,1704797434,[["効果の適用",[1,2],{"chain":false,"length":50}],["効果の発動",[4,5,6,7],{"targets":false,"chain":true,"cost":"フィールド上に存在するこのカードを墓地へ送る","location":"魔法＆罠ゾーン"}]]], // 紫炎の道場
  "7297:v2": [2192210241,1852071843,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["召喚条件",[1,2,3]],["起動効果",["フィールドの表側表示モンスター1体を対象に取り、破壊する。",7,8],{"targets":true,"location":"フィールド","conditions":[["処理時","対象の表示形式","効果処理時に対象のモンスターが裏側表示になった場合、破壊しない。"]]}]]], // 紫炎の老中 エニシ
  "9698:v1": [2956163624,3450747656,[["召喚条件",[1]],["分類されない効果：召喚ルール",[3],{"chain":false}],["永続効果",["このカードは戦闘・効果では破壊されない。"]],["永続効果",[6]],["誘発効果（強制）",["このカードがダメージ計算を行ったバトルフェイズの[DS表⑦エンドステップ]に、モンスターゾーンで1度だけ必ず発動する誘発効果。",9,10],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",[12,13,14],{"location":"フィールド","targets":false}]]], // 時械神メタイオン
  "9149:v1": [1668901296,2696997551,[["カードの発動",[1,2,"このカードを発動したプレイヤーから見て、相手フィールドの表側表示モンスターを全て破壊する。"],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 時限カラクリ爆弾
  "6707:v1": [3629160510,2654559068,[["効果の適用",[1,2,4,5,7,8],{"chain":false}]]], // 次元の裂け目
  "7400:v3": [424806996,3769710793,[["カードの発動",[1,3,4],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 次元幽閉
  "6213:v5": [3632348715,4166644031,[["カードの発動",[1,2,4],{"targets":true,"cost":"手札を１枚捨て","location":"魔法＆罠ゾーン"}]]], // 死者転生
  "9661:v1": [2747499622,682053838,[["適用条件",[1,2,3]],["永続効果",[]],["誘発効果（強制）",[8],{"location":"フィールド","targets":true}],["誘発効果（強制）",[11,12],{"location":"フィールド","targets":false}]]], // 始祖の守護者ティラス
  "10547:v1": [3024110703,885449199,[["カードの発動",["手札か自分フィールドの表側表示のレベル７モンスター１体をコストとして除外し、２枚ドローする。デッキが１枚以下の場合は発動できない。",2,4,5],{"targets":false,"cost":"手札または自分フィールド上に表側表示で存在する、レベル７モンスター１体をゲームから除外して","location":"魔法＆罠ゾーン"}],["名称ターン1",[7]]]], // 七星の宝刀
  "9217:v1": [4225321302,1990270803,[["永続効果",[]],["誘発効果（強制）",["このカードの攻撃宣言時、攻撃対象が表側表示で、その攻撃力がこのカードより高い場合に必ず発動する誘発効果。",5,6,0],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["このカードが戦闘で相手モンスターを破壊して墓地へ送った場合、[DS表⑥ダメージステップ終了時]にモンスターゾーンで必ず発動する誘発効果。"],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // 漆黒のズムウォルト
  "10302:v1": [2236479055,2410540067,[["カードの発動",["相手が自分の墓地にある魔法・罠カードと同名のカードを発動した時、直接チェーンして発動できる。",2,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // しっぺ返し
  "5168:v5": [3968247184,953490489,[["カードの発動",[1,2,4,6],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の所在","効果処理時に対象のどちらかがフィールドに存在しない場合、破壊・コントロールを移す処理のどちらも行わない。"]]}]]], // 死のマジック・ボックス
  "8171:v2": [2312044555,268793679,[["分類されない効果：存在できる枚数",[1]],["永続効果",["表側表示のフィールド魔法が存在しなくなると、チェーンブロックを作らずに自身を破壊する。"]],["攻撃対象の制限",["相手が攻撃対象を選ぶ際に適用される。モンスター効果の対象には選べる。"]],["永続効果",["相手フィールドにモンスターが存在する場合でも、相手プレイヤーを直接攻撃できる。"]],["誘発効果（強制）",["表側表示のこのカードが、自身の効果以外の方法でフィールドを離れた時に必ず発動する誘発効果。",4,5],{"damageStep":true,"targets":false,"location":"移動先"}]]], // 地縛神 Ａｓｌｌａ ｐｉｓｃｕ
  "8459:v2": [1000398660,824429833,[["分類されない効果：存在できる枚数",[1]],["永続効果",["表側表示のフィールド魔法が存在しなくなると、チェーンブロックを作らずに自身を破壊する。"]],["攻撃対象の制限",["相手が攻撃対象を選ぶ際に適用される。モンスター効果の対象には選べる。"]],["永続効果",["相手フィールドにモンスターが存在する場合でも、相手プレイヤーを直接攻撃できる。"]],["誘発効果（強制）",["自身以外のカードの効果で破壊された時に必ず発動する誘発効果。お互いのフィールドのカードをすべて破壊する。","手札やデッキからカードの効果で破壊された場合も発動する。"],{"targets":false,"damageStep":true,"location":"墓地または除外状態"}]]], // 地縛神 Ｃｃａｒａｙｈｕａ
  "10529:v1": [1129654697,394803624,[["起動効果",[1,2],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}],["永続効果",[4,5]]]], // シャーク・フォートレス
  "6420:v1": [350598172,1166524046,[["永続効果",[1,2]],["誘発効果（強制）",[4,5,6],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}]]], // G・コザッキー
  "8836:v1": [2300146288,4227489123,[["カードの発動",[1,3],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // シャイニング・アブソーブ
  "9837:v2": [3368129076,3642471567,[["誘発効果（任意）",["相手がモンスターの召喚・特殊召喚に成功した時に、モンスターゾーンで発動できる誘発効果。",3],{"targets":false,"location":"フィールド","damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","timing":"時の任意"}]]], // シャインエルフ
  "7599:v4": [1176045808,1099731111,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["召喚条件",[1,2,3]],["起動効果",[6,7],{"targets":false,"location":"フィールド","cost":"１０００ライフポイントを払って"}],["誘発効果（強制）",["自分のエンドフェイズに1度だけ必ず発動する。",10,11,12,13],{"location":"フィールド","targets":false}]]], // 裁きの龍
  "7599:v3": [158567340,1099731111,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["召喚条件",[1,2,3]],["起動効果",[7],{"targets":false,"location":"フィールド","cost":"１０００ライフポイントを払う"}],["誘発効果（強制）",["自分のエンドフェイズに1度だけ必ず発動する。",10,11,12,13],{"location":"フィールド","targets":false}]]], // 裁きの龍
  "7516:v2": [2544769837,737730607,[["誘発効果（強制）",[1,2,4,5],{"targets":true,"location":"フィールド"}]]], // 邪帝ガイウス
  "7522:v1": [690318875,2587242810,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2],{"chain":false}],["永続効果",["このカードの攻撃力・守備力は、それぞれこの特殊召喚のために除外した爬虫類族モンスターの数×600になる。"]],["誘発効果（強制）",[6],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","自身が場に表側表示","効果処理時にこのカードが自分のモンスターゾーンに表側表示で存在する場合、対象のカードを破壊する。"]]}]]], // 邪龍アナンタ
  "8581:v1": [3441255431,3111121379,[["起動効果",["相手フィールドのモンスター1体を対象に取り、除外する。裏側守備表示のモンスターも対象にでき、その場合は裏側表示のまま除外する。",2],{"targets":true,"location":"フィールド"}]]], // ジャンク・アーチャー
  "7696:v2": [2182287233,712357938,[["誘発効果（強制）",["このカードがシンクロ召喚に成功した時、モンスターゾーンで必ず発動する誘発効果。自分フィールドにレベル2以下のモンスターがいない場合も発動する。",2],{"targets":false,"location":"フィールド"}]]], // ジャンク・ウォリアー
  "7687:v2": [2617838610,3247315554,[["誘発効果（任意）",[1,2,4,5],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // ジャンク・シンクロン
  "8860:v2": [1362006893,506696111,[["誘発効果（任意）",[1,2],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // ジャンク・デストロイヤー
  "9508:v1": [3441718935,3606492023,[["起動効果",["発動時にコストとして自分の墓地の「ジャンク」モンスター1体を除外し、相手フィールドの表側表示モンスター1体を対象に取る。",2],{"targets":true,"location":"フィールド","cost":"自分の墓地に存在する「ジャンク」と名のついたモンスター１体をゲームから除外し"}],["誘発効果（強制）",["このカードが守備表示モンスターを攻撃した場合、[DS表①ダメージステップ開始時]にモンスターゾーンで必ず発動する誘発効果。",5],{"targets":false,"location":"フィールド","damageStep":"1"}]]], // ジャンク・バーサーカー
  "8204:v2": [1285008568,3340519820,[["カードの発動",[1,3,4,5],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // ジャンクBOX
  "9200:v1": [2516680536,485871352,[["カードの発動",[1,2,4,5],{"targets":true,"damageStep":"6","location":"魔法＆罠ゾーン"}]]], // 自由解放
  "5355:v2": [565757684,3491780026,[["カードの発動",[1,2,3,5,6,7,8,9,10,11,13],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン"}]]], // 収縮
  "10461:v1": [2428425034,4271442143,[["誘発効果（強制）",[1,2,4,5],{"targets":true,"location":"フィールド"}],["名称ターン1",[7]]]], // 獣神ヴァルカン
  "7790:v1": [1234824594,1065887942,[["分類されない効果：召喚ルール",[1,2,3]],["永続効果",["このカードの戦闘で相手が受ける戦闘ダメージは0になる。自分が受ける戦闘ダメージは通常通り計算する。"]]]], // 獣神機王バルバロスUr
  "9709:v1": [2237073371,1887708541,[["召喚条件",["この制限は効果として扱わない。"]],["永続効果",["このカードのシンクロ素材とした、チューナー以外のモンスターの数まで攻撃できる。",4,5,6]],["誘発即時効果",[9,"[DS表③ダメージ計算時]にも発動できる。"],{"location":"フィールド","damageStep":true,"targets":false}],["誘発効果（任意）",[12,13,"裏側表示のままフィールドを離れた場合は発動できない。",15],{"timing":"時の任意","damageStep":true,"targets":false,"location":"移動先"}]]], // シューティング・クェーサー・ドラゴン
  "9117:v1": [3924783343,2389880271,[["回数制限",["３つの効果はそれぞれ１ターンに１度ずつ。同じターンに異なる効果を使える。"]],["起動効果",[1,"デッキの上から5枚をめくり、相手にも見せる。このターン、このカードは1度のバトルフェイズ中に、めくったチューナーの数まで攻撃できる。",3,4],{"location":"フィールド","targets":false}],["誘発即時効果",[6],{"location":"フィールド","damageStep":false,"targets":false}],["誘発効果（任意）",[9,10],{"targets":true,"location":"フィールド","length":54}],["誘発効果（強制）",[12,13],{"location":"除外状態","targets":false}]]], // シューティング・スター・ドラゴン
  "7423:v2": [2664083214,3231702234,[["誘発効果（任意）",["このカードが召喚・反転召喚・特殊召喚に成功した時に、モンスターゾーンで任意に発動できる誘発効果。",2,4],{"targets":false,"location":"フィールド","timing":"時の任意","damageStep":true}]]], // 終末の騎士
  "8397:v2": [2743663648,1503789105,[["誘発効果（任意）",["[DS表⑥ダメージステップ終了時]にフィールドで任意に発動できる誘発効果。「戦闘で破壊した場合」の任意効果で、タイミングを逃さない。",2,4,5,6,8,9,10,11,12],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // ジュラック・グアイバ
  "6918:v2": [3174186278,1171510948,[["カードの発動",["相手がモンスター1体を特殊召喚する際、その特殊召喚が成功する前に発動するカウンター罠。特殊召喚を無効にし、そのモンスターを破壊する。",2,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 昇天の黒角笛
  "5247:v4": [869062997,1454696943,[["起動効果",["発動時にコストとして自分の手札をランダムに1枚墓地へ捨てる。《マクロコスモス》の適用中は、このコストを払えないため発動できない。","お互いのフィールドの特殊召喚されたモンスターを全て破壊する。このカード自身が特殊召喚されている場合は、このカードも破壊する。"],{"targets":false,"location":"フィールド","cost":"手札をランダムに１枚墓地へ捨てて"}],["永続効果",[4,5]]]], // 昇霊術師 ジョウゲン
  "6001:v1": [166739230,3762431807,[["召喚条件",["これは効果として扱わない。"]],["誘発即時効果",["モンスターゾーンで発動する、強制の誘発即時効果。",4,6,7,9,10,11,12,14],{"location":"フィールド","damageStep":true,"cost":"フィールド上に表側表示で存在するこのカードを生け贄に捧げ","targets":false}]]], // 死霊騎士デスカリバー・ナイト
  "5935:v1": [1874675380,3509064480,[["カードの発動",[1,4,5,6,"罠カードの発動と、戦闘で破壊された場合のダメージ効果は別のタイミングで発動する。"],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}],["効果の発動",[8,9,10,"チェーンブロックを作る罠カードの効果。《天罰》では無効にできない。",12],{"targets":false,"chain":true,"damageStep":"6","pendingLocation":"当時の発動場所を保留。"}]]], // 死霊ゾーマ
  "10354:v1": [1412873575,2400242476,[["永続効果",[1,2]],["誘発即時効果",["１ターンに１度、エクシーズ素材を１つ取り除いて発動できる誘発即時効果。相手ターンにも発動できるが、ダメージステップには発動できない。",5,7,8],{"targets":false,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 深淵に潜む者
  "8350:v2": [1170012205,1217563830,[["カードの発動",[1,"効果処理時に該当するモンスターを可能な限り特殊召喚する。",4,5,6,7,8],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 真炎の爆発
  "7743:v2": [284766678,4098038835,[["カードの発動",[1,3,4],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // シンクロキャンセル
  "7346:v3": [3930379904,3564224284,[["分類されない効果：召喚ルール",[1]],["分類されない効果：攻守の変更",[3,4,8]],["分類されない効果：召喚ルール",[6]],["誘発効果（強制）",["モンスター3体分のリリースで召喚した場合に、モンスターゾーンで必ず発動する誘発効果。"],{"targets":false,"location":"フィールド","conditions":[["処理時","自身の表示形式","効果処理時にこのカードがモンスターゾーンに表側表示で存在しなくても、処理を行う。"]]}]]], // 神獣王バルバロス
  "10944:v1": [2250569114,414642689,[["永続効果",[1,2,3]]]], // 神樹の守護獣－牙王
  "8865:v1": [248203592,649092587,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2],{"chain":false}],["分類されない効果：存在できる枚数",[7]],["攻撃制限",["攻撃を制限する効果の適用にチェーンブロックは作らない。"]],["永続効果",[8]],["永続効果",["このカードが表側表示で存在する限り、お互いの表側表示のフィールド魔法は効果では破壊されない。",5]]]], // Sin スターダスト・ドラゴン
  "9288:v1": [2585188642,1238076684,[["誘発効果（任意）",[1,3,4],{"timing":"時の任意","targets":false,"location":"フィールド"}]]], // 神秘の代行者 アース
  "10069:v1": [3111445290,371442989,[["特殊召喚の手順",[1,2]],["永続効果",[4,5]]]], // 迅雷の騎士ガイアドラグーン
  "11048:v1": [251751241,4025278916,[["誘発効果（任意）",["効果で送られた場合も、コストとして送られた場合も発動できる。"],{"location":"墓地","damageStep":true,"targets":false}],["誘発効果（任意）",["いずれの効果も対象を取らず、デッキの一番上を１枚めくる。植物族モンスターなら墓地へ送り、それ以外はデッキの一番下に戻す。","デッキのカードをめくる処理は《森羅》の共通効果を参照。",5],{"targets":false,"location":"墓地","damageStep":true}]]], // 森羅の隠蜜 スナッフ
  "10902:v1": [1843007519,3705474547,[["誘発効果（任意）",["リバースした時に発動できる誘発効果。デッキの上から１～５枚をめくる。植物族モンスターを全て墓地へ送り、残りは好きな順番でデッキの一番下に戻す。"],{"targets":false,"damageStep":"5","location":"フィールド"}],["誘発効果（任意）",[3,"コストで墓地へ送られた場合は発動できない。《森羅》の共通効果を参照。"],{"targets":true,"location":"墓地","damageStep":true}]]], // 森羅の影胞子 ストール
  "11050:v1": [3458775059,845748382,[["誘発効果（任意）",[1,2,3],{"location":"手札","damageStep":false,"targets":false,"timing":"時の任意"}],["起動効果",["自分のメインフェイズに１ターンに１度発動できる起動効果。デッキの一番上をめくる。植物族モンスターなら墓地へ送り、それ以外はデッキの一番下に戻す。"],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",["デッキから効果でめくられて墓地へ送られた場合に、墓地で発動できる誘発効果。自分の墓地の「森羅」魔法・罠カード１枚を対象に取る。《森羅》の共通効果を参照。"],{"targets":true,"location":"墓地","damageStep":true}]]], // 森羅の賢樹 シャーマン
  "11079:v1": [4249354972,2872501262,[["起動効果",[1,2],{"cost":"自分の手札・フィールド上の植物族モンスター１体を墓地へ送って","targets":false,"location":"フィールド"}],["起動効果",["エクシーズ素材を１つ取り除いて発動する起動効果。デッキの上から１～３枚をめくり、植物族モンスターを全て墓地へ送る。",5,6],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 森羅の鎮神 オレイア
  "11047:v1": [4250614275,583079592,[["誘発効果（任意）",[1,"特殊召喚の後に別の処理が続いた場合には発動できない。"],{"targets":false,"damageStep":true,"location":"フィールド"}],["誘発効果（任意）",["デッキから効果でめくられて墓地へ送られた場合に発動できる誘発効果。デッキからレベル１の植物族モンスター１体を特殊召喚する。デッキにある別の《森羅の神芽 スプラウト》も選べる。","この効果は同名カードを含めて１ターンに１度まで。特殊召喚時にめくる効果にはこの制限はない。《森羅》の共通効果を参照。"],{"targets":false,"damageStep":true,"location":"墓地"}]]], // 森羅の神芽 スプラウト
  "10906:v1": [1702748522,3989769428,[["起動効果",["１ターンに１度、自分のメインフェイズに発動できる。デッキの一番上をめくり、植物族モンスターなら墓地へ送るのと同時に１枚ドローする。",2],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["デッキから効果でめくられて墓地へ送られた場合に、墓地で必ず発動する誘発効果。デッキの上から３枚まで確認し、好きな順番でデッキの上に戻す。","この効果に１ターンの回数制限はない。《森羅》の共通効果を参照。"],{"targets":false,"location":"墓地","damageStep":true}]]], // 森羅の仙樹 レギア
  "11091:v1": [1473555099,1863590732,[["カードの発動",["１ターンに１枚発動できる通常魔法。デッキが２枚以下の場合は発動できない。手札が公開されていても発動できる。",2,4,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]]]], // 森羅の施し
  "10903:v1": [1554024891,1012105726,[["誘発効果（任意）",[1,2],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[4,"コストで墓地へ送られた場合は発動できない。《森羅》の共通効果を参照。"],{"location":"墓地","damageStep":true,"targets":true}]]], // 森羅の水先 リーフ
  "10901:v1": [1735099310,3177925126,[["誘発効果（任意）",[1,"召喚・特殊召喚後に別の処理が続いた場合は発動できない。"],{"damageStep":true,"targets":false,"location":"フィールド"}],["誘発効果（任意）",[4,"同名カードを含めて１ターンに１度しか使用できず、発動を無効にされた場合も回数に数える。《森羅》の共通効果を参照。"],{"targets":true,"damageStep":true,"location":"墓地"}]]], // 森羅の実張り ピース
  "10938:v1": [2443316718,3479403902,[["起動効果",["１ターンに１度、カード名を１つ宣言して発動できる起動効果。自分のデッキの一番上をめくる。宣言したカードなら手札に加え、それ以外は墓地へ送る。"],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[3,"対象を持ち主のデッキの一番上か一番下に戻す。どちらに戻すかは処理時に選ぶ。"],{"targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 森羅の守神 アルセイ
  "10949:v1": [801603236,2585208956,[["効果の発動",[1,2],{"cost":"手札または自分フィールド上に表側表示で存在する、植物族モンスター１体を墓地へ送って","targets":false,"location":"フィールドゾーン"}],["効果の発動",[4],{"chain":true,"targets":false,"location":"フィールドゾーン"}]]], // 森羅の霊峰
  "9832:v2": [1555273185,411218370,[["効果の発動",["手札か自分フィールドの表側表示の「ヴェルズ」モンスター１体をデッキに戻すのはコスト。デッキから「ヴェルズ」モンスター１体を手札に加える。エクシーズモンスターはコストにできない。","このカード１枚につき１ターンに１度、相手ターンにも発動できる。",4,5],{"targets":false,"damageStep":false,"cost":"自分の手札または自分フィールド上に表側表示で存在する、「ヴェルズ」と名のついたモンスター１体をデッキに戻して","location":"魔法＆罠ゾーン"}]]], // 侵略の侵喰感染
  "10012:v1": [2534996724,1556319838,[["カードの発動",["自分フィールドの表側表示の「ヴェルズ」モンスター１体と、相手フィールドのカード２枚を対象に取る。",3,4,5],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 侵略の侵喰崩壊
  "10010:v1": [2846369305,140154536,[["カードの発動",["自分フィールドに表側表示の「ヴェルズ」モンスターがいれば発動できる。",2,3],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 侵略の汎発感染
  "10787:v1": [3639332076,3302536753,[["誘発即時効果",[1,2,3],{"targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // 神竜騎士フェルグラント
  "9312:v1": [3622835472,2453293252,[["誘発即時効果",["自分のモンスターゾーンに《真六武衆－エニシ》以外の「六武衆」モンスターが1体以上表側表示で存在する場合、1ターンに1度、モンスターゾーンで発動できる誘発即時効果。相手ターンにも発動できる。",2,3,4],{"location":"フィールド","damageStep":false,"cost":"自分の墓地に存在する「六武衆」と名のついたモンスター２体をゲームから除外する","targets":true}],["永続効果",["自分のモンスターゾーンに《真六武衆－エニシ》以外の「六武衆」モンスターが表側表示で2体以上存在する間、このカードの攻撃力・守備力がそれぞれ500アップする。"]]]], // 真六武衆－エニシ
  "9313:v1": [344828849,2279905552,[["誘発効果（任意）",["このカードが表側表示で召喚に成功した時に、モンスターゾーンで発動できる任意の誘発効果。",2,3],{"targets":false,"location":"フィールド","length":57,"timing":"時の任意"}],["永続効果",[6]]]], // 真六武衆－カゲキ
  "9311:v1": [3697114534,2693942706,[["分類されない効果：召喚ルール",[1,"この特殊召喚にチェーンブロックは作られない。"],{"chain":false,"length":73}],["永続効果",[4,5]]]], // 真六武衆－キザン
  "9332:v1": [1935504625,3496204390,[["誘発即時効果",[2,3,4],{"location":"フィールド","damageStep":true,"targets":false}],["永続効果",[6,7,8,9]]]], // 真六武衆－シエン
  "7208:v3": [886849469,2757635469,[["誘発効果（強制）",["このカードがリバースした場合に、モンスターゾーンで必ず発動する誘発効果。戦闘でリバースした場合は、[DS表⑤戦闘結果解決時]に発動する。",2],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 水晶の占い師
  "6440:v2": [3477586425,1382756315,[["カードの発動",[2,4],{"damageStep":false,"cost":"自分フィールド上の水属性モンスター１体をリリースして","targets":false,"location":"魔法＆罠ゾーン"}]]], // 水霊術－「葵」
  "8435:v1": [4078004702,4005824633,[["装備条件",[1,2],{"targets":true,"activation":true}],["効果の適用",[5,6,7],{"chain":false}],["効果の発動",[9,10,11,12,13,14,[15,16],17],{"targets":true,"location":"墓地","damageStep":true,"chain":true}]]], // スーペルヴィス
  "9278:v1": [1520493660,2379193534,[["誘発即時効果",["相手の墓地で魔法・罠・モンスターの効果が発動した時、このカードを手札から墓地へ送って直接チェーンする。",2,3],{"targets":false,"location":"手札","damageStep":true,"cost":"このカードを手札から墓地へ送る"}]]], // スカル・マイスター
  "8353:v3": [3865673545,1109660751,[["カードの発動",[1,2,3],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン"}],["効果の発動",["このカードが墓地へ送られたターンには発動できない。",6,7,8],{"targets":true,"cost":"このカードをゲームから除外し","damageStep":"12","location":"墓地"}]]], // スキル・サクセサー
  "5740:v3": [2360194189,416616027,[["カードの発動",["発動コストとして１０００ＬＰを払う。"],{"damageStep":false,"cost":"１０００ライフポイントを払って","targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[3,4,5,6],{"chain":false}]]], // スキルドレイン
  "10964:v1": [442239522,1198954573,[["カードの発動",[1,2],{"targets":true,"location":"魔法＆罠ゾーン"}],["効果の発動",[4,5],{"targets":true,"damageStep":false,"cost":"墓地のこのカードをゲームから除外し","location":"墓地"}]]], // スキル・プリズナー
  "9438:v1": [1794818079,3721012049,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1]],["誘発効果（強制）",[2],{"targets":true,"location":"フィールド"}],["誘発効果（任意）",[4,5],{"targets":true,"damageStep":true,"location":"墓地"}]]], // スクラップ・オルトロス
  "8950:v1": [564700951,3209777568,[["誘発効果（任意）",[1],{"targets":true,"location":"フィールド","timing":"時の任意"}],["素材の制限",[3]]]], // スクラップ・キマイラ
  "8954:v1": [1259016661,1229641838,[["起動効果",[1,2],{"targets":true,"location":"フィールド"}]]], // スクラップ・ゴーレム
  "8951:v1": [3757891309,1359078612,[["誘発効果（強制）",["表側守備表示のこのカードが攻撃対象に選ばれ、その後もモンスターゾーンに表側表示で残っている場合、そのバトルフェイズのエンドステップに必ず発動し、自身を破壊する。"],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[5,6,7],{"targets":true,"damageStep":true,"location":"墓地"}],["永続効果",[]]]], // スクラップ・ゴブリン
  "9102:v1": [3420631968,1690933105,[["誘発効果（任意）",["自分フィールドの表側表示の「スクラップ」モンスター（《スクラップ・サーチャー》を除く）が破壊され墓地へ送られた時に、墓地で発動できる任意の誘発効果。"],{"location":"墓地","damageStep":false,"targets":false,"timing":"時の任意"}],["誘発効果（強制）",[3],{"damageStep":true,"targets":false,"location":"フィールド"}]]], // スクラップ・サーチャー
  "8979:v1": [1292606373,1499345391,[["カードの発動",[1,4,6],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の所在","効果処理時に対象のモンスターがフィールドに存在しなくても、墓地へ送る処理とドローは行う。"]]}]]], // スクラップ・スコール
  "9121:v1": [2732332493,1416371160,[["起動効果",[1,2],{"targets":true,"location":"フィールド","conditions":[["処理時","自分の対象を破壊できたか","自分の対象が離れたり、相手にコントロールが移ったりして破壊できない場合、相手のカードも戻さない。相手の対象だけが１枚離れた場合は、残る１枚を戻す。"]]}],["誘発効果（強制）",[4],{"targets":true,"location":"墓地","damageStep":true}]]], // スクラップ・ツイン・ドラゴン
  "8974:v1": [2011370060,649400351,[["起動効果",[1],{"targets":true,"location":"フィールド","conditions":[["処理時","場に残った対象","自分・相手のどちらか一方が処理前に場を離れても、残るもう一方を破壊する。"]]}],["誘発効果（強制）",[3],{"targets":true,"location":"墓地","damageStep":true}]]], // スクラップ・ドラゴン
  "8952:v1": [3471132495,2405700336,[["誘発効果（強制）",["表側守備表示のこのカードが攻撃対象に選ばれ、その後もモンスターゾーンに表側表示で残っている場合、そのバトルフェイズのエンドステップに必ず発動し、自身を破壊する。"],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[3,4,5],{"targets":true,"damageStep":true,"location":"墓地"}]]], // スクラップ・ビースト
  "9320:v1": [2783481955,2603481287,[["永続効果",[1]],["誘発効果（強制）",[2],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[4,5],{"targets":true,"damageStep":true,"location":"墓地"}]]], // スクラップ・ワーム
  "7486:v2": [3687788,1248855092,[["誘発効果（強制）",["自身が戦闘で破壊されたダメージステップ終了時に必ず発動する誘発効果。",2,3,4,6,7],{"targets":false,"damageStep":"6","location":"墓地または除外状態"}]]], // スクリーチ
  "9141:v1": [2298420110,2867043083,[["効果の適用",[1,2],{"chain":false}],["維持コスト",[10,11],{"chain":false,"cost":"１０００ライフポイントを払う"}],["効果の発動",["自分の墓地のレベル1のチューナー1体を対象に取る。",5,6,7,8],{"targets":true,"chain":true,"location":"魔法＆罠ゾーン"}]]], // スクリーン・オブ・レッド
  "4818:v4": [3067837129,3014514299,[["発動条件",[1,2]],["カードの発動",[4,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // スケープ・ゴート
  "7734:v3": [381958566,2918549229,[["誘発即時効果",[2,3,5,6],{"targets":false,"location":"フィールド","damageStep":true,"cost":"このカードをリリースして"}],["誘発効果（任意）",[9,10],{"location":"墓地","targets":false}]]], // スターダスト・ドラゴン
  "8091:v1": [2164902643,1937049006,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["召喚条件",[1,2,3]],["誘発即時効果",[6],{"location":"フィールド","damageStep":true,"cost":"このカードをリリースする","targets":false}],["誘発効果（任意）",[9,10],{"location":"墓地","targets":false}],["誘発効果（任意）",[12,13,"このカードの破壊後に別の処理が続いた場合は、発動タイミングを逃す。"],{"targets":true,"timing":"時の任意","damageStep":true,"location":"墓地"}]]], // スターダスト・ドラゴン／バスター
  "8609:v2": [1206780611,1216327589,[["カードの発動",[1,4,5,6,7,9,10],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // スターライト・ロード
  "9547:v1": [434935964,457342081,[["カードの発動",["手札または墓地で発動したモンスター効果に直接チェーンして発動するカウンター罠。",2,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 透破抜き
  "6879:v4": [1641284392,1260050770,[["起動効果",[2,3,5,6,7],{"targets":true,"location":"フィールド","cost":"手札を１枚捨て"}]]], // スナイプストーカー
  "8263:v2": [1633790708,2884066551,[["誘発効果（強制）",[1,2,"裏側守備表示のこのカードが攻撃されてリバースした場合は、[DS表⑤戦闘結果解決時]に発動する。",5],{"targets":true,"location":"フィールド","damageStep":"5"}]]], // スノーマンイーター
  "8755:v1": [3749670999,2464343066,[["誘発効果（強制）",[1,2,3,5,6,7],{"damageStep":"5","targets":false,"location":"フィールド"}]]], // 素早いビッグハムスター
  "4742:v2": [3308062167,514584365,[["誘発効果（強制）",[1,2,3],{"location":"フィールド","damageStep":"2","targets":false}],["効果の発動",["自身の効果で装備カードになった後、次の相手スタンバイフェイズに魔法＆罠ゾーンで必ず発動する。",6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // スフィア・ボム 球体時限爆弾
  "8795:v2": [3894721912,1515483797,[["起動効果",["発動時に、コストとして自分の墓地からこのカード以外の植物族モンスター１体を除外する。",2],{"location":"墓地","cost":"このカード以外の自分の墓地の植物族モンスター１体をゲームから除外して","targets":false}],["回数制限",[4,5]]]], // スポーア
  "7482:v1": [2355205391,3410321000,[["分類されない効果：召喚ルール",[1],{"chain":false}],["起動効果",["このカードをコストとしてリリースし、自分フィールドの表側表示の「剣闘獣」モンスター1体を対象に取る。",4,6],{"targets":true,"location":"フィールド","cost":"このカードをリリースする","conditions":[["処理時","対象の表示形式","処理時に対象が自分のモンスターゾーンに表側表示で存在しなければ、どちらの処理も行わない。「剣闘獣」融合モンスターを対象にした場合は、エクストラデッキに戻す。"]]}]]], // スレイブタイガー
  "10013:v1": [3302458788,2801269033,[["誘発即時効果",[1,2,3],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // セイクリッド・オメガ
  "9987:v1": [2356099596,1038615326,[["素材の制限",["シンクロ素材として使用できない。素材の制限自体はチェーンブロックを作らない。"]],["起動効果",[0,1,2,3],{"targets":true,"location":"フィールド"}],["選択する効果",["発動時にレベルを変更するモンスターと、上げるか下げるかを決める。"],{"targets":true}],["選択する効果",["発動時にレベルを変更するモンスターと、上げるか下げるかを決める。"],{"targets":true}]]], // セイクリッド・カウスト
  "9809:v1": [1162712236,3397847365,[["誘発効果（任意）",[3],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // セイクリッド・グレディ
  "9807:v2": [1581738168,3453881050,[["誘発効果（任意）",[3,4],{"timing":"時の任意","targets":false,"location":"フィールド"}]]], // セイクリッド・シェラタン
  "10440:v1": [3258281722,1636048982,[["起動効果",["墓地の「セイクリッド」モンスター1体を手札に加える効果は起動効果。",1,2],{"targets":true,"cost":"自分の墓地の「セイクリッド」と名のついたモンスター１体をゲームから除外する","location":"フィールド"}],["起動効果",["「セイクリッド」モンスター1体を召喚する効果は起動効果。",4,5,6,7,15],{"targets":false,"location":"フィールド"}],["分類されない効果：リリースの軽減",[8,10,11,12,13,14],{"chain":false}]]], // セイクリッド・ソンブレス
  "10004:v1": [3593674246,3978386565,[["特殊召喚の手順",[1,2,3]],["発動の制限",["重ねてエクシーズ召喚したターンに適用される制限。通常の素材指定でエクシーズ召喚した場合は適用しない。"]],["起動効果",[6],{"cost":"このカードのエクシーズ素材を１つ取り除く","targets":true,"location":"フィールド"}]]], // セイクリッド・トレミスM７
  "9823:v2": [218160356,1581482629,[["起動効果",[1,2],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // セイクリッド・ヒアデス
  "10003:v1": [1693768508,323745334,[["誘発即時効果",[1,2],{"damageStep":"2","cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // セイクリッド・ビーハイブ
  "9824:v2": [2520517947,3047974813,[["誘発即時効果",[1,2,3,4,5,6,7],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // セイクリッド・プレアデス
  "9810:v1": [2018602187,2003546766,[["分類されない効果：召喚回数の追加",[1,2,3,4,5,7,8],{"chain":false}]]], // セイクリッド・ポルクス
  "10071:v1": [3046322225,910501882,[["起動効果",[1,"その後、リリースした数だけフィールドのカードを選んで破壊する。リリースと破壊は同時に行わない。１体もリリースできなければ破壊しない。",3],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 聖刻神龍－エネアード
  "10043:v1": [1351987038,1988303619,[["分類されない効果：召喚ルール",[1],{"chain":false}],["分類されない効果：攻守の変更",["リリースなしで召喚した場合に適用する。攻撃力を変更する際にチェーンブロックを作らない。"]],["起動効果",[3],{"targets":true,"location":"フィールド"}],["誘発効果（強制）",[5,"手札や裏側表示の状態でリリースされた場合も発動する。墓地へ送られた場合は墓地、表側で除外された場合は除外状態で発動する。"],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}]]], // 聖刻龍－アセトドラゴン
  "10046:v1": [1053839842,2903147183,[["分類されない効果：召喚ルール",[1],{"chain":false}],["起動効果",[3,4],{"targets":true,"cost":"このカード以外の自分の手札・フィールド上の「聖刻」と名のついたモンスター１体をリリースする","location":"フィールド"}],["誘発効果（強制）",[6,"手札や裏側表示の状態でリリースされた場合も発動する。墓地へ送られた場合は墓地、表側で除外された場合は除外状態で発動する。"],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}]]], // 聖刻龍－シユウドラゴン
  "10045:v1": [284056601,1281520655,[["分類されない効果：召喚ルール",[1,"《スキルドレイン》が適用されても制限は続く。裏側表示になった場合はこの制限がなくなる。"],{"chain":false}],["誘発効果（強制）",[4,"手札や裏側表示の状態でリリースされた場合も発動する。墓地へ送られた場合は墓地、表側で除外された場合は除外状態で発動する。"],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}]]], // 聖刻龍－トフェニドラゴン
  "10044:v1": [3302286114,2199850869,[["分類されない効果：召喚ルール",[1],{"chain":false}],["起動効果",[3],{"targets":true,"cost":"このカード以外の自分の手札・フィールド上の「聖刻」と名のついたモンスター１体をリリースする","location":"フィールド"}],["誘発効果（強制）",[5,"手札や裏側表示の状態でリリースされた場合も発動する。墓地へ送られた場合は墓地、表側で除外された場合は除外状態で発動する。"],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}]]], // 聖刻龍－ネフテドラゴン
  "10070:v1": [1408038676,688493921,[["起動効果",["１ターンに１度、エクシーズ素材を１つ取り除いて発動できる起動効果。",2,4,5],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除く","location":"フィールド"}]]], // 聖刻龍王－アトゥムス
  "9497:v1": [1954311347,739139692,[["誘発効果（任意）",["フィールドのこのカードが破壊されて墓地へ送られた時、墓地で発動できる誘発効果。",2],{"location":"墓地","damageStep":true,"targets":false,"timing":"時の任意"}],["誘発効果（強制）",[4],{"chain":true,"location":"墓地","targets":false}]]], // 静寂のサイコウィッチ
  "5430:v3": [1384010559,841989149,[["カードの発動",[1,2,3],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 生者の書－禁断の呪術－
  "4817:v3": [1614958191,784565948,[["カードの発動",[1,2,4,5],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 精神操作
  "10650:v1": [3689651998,3122535622,[["召喚条件",[1]],["分類されない効果：召喚の無効化防止",["このシンクロ召喚を無効にするカードや効果は発動できない。"],{"chain":false,"length":20}],["永続効果",[2],{"chain":false}],["永続効果",[4,5]]]], // 星態龍
  "5883:v1": [2021950549,3369314508,[["誘発効果（強制）",["表側表示で特殊召喚した時に、モンスターゾーンで必ず発動する誘発効果。",2,3,4],{"location":"フィールド","damageStep":true,"targets":false}]]], // 聖鳥クレイン
  "8644:v2": [1621603632,4020750399,[["永続効果",[2,0]],["永続効果",[4]]]], // 聖なるあかり
  "4826:v1": [3324517649,3965338413,[["カードの発動",["プレイヤー１人に効果が及ぶ魔法カードの発動に直接チェーンして発動する。",2,5,6],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 精霊の鏡
  "10421:v1": [3026668177,3911130197,[["カードの発動",[1,2,4,5,6],{"targets":true,"cost":"このカード以外の手札の「魔導書」と名のついたカード１枚を相手に見せ","location":"魔法＆罠ゾーン"}],["名称ターン1",["カードの発動を無効にされた場合は、そのターンに同名カードをもう１枚発動できる。効果だけを無効にされた場合は発動できない。"]]]], // セフェルの魔導書
  "8822:v1": [1890890303,2401172606,[["カードの発動",[6,7],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["発動時のみ","手札０枚","効果処理時に自分の手札が0枚でなくなっていた場合でも、効果は通常通り適用される。"]]}],["発動条件",[1,2,3,4]]]], // ZERO-MAX
  "10479:v1": [2551829827,1349105829,[["誘発即時効果",[1,2,4],{"targets":true,"damageStep":false,"location":"フィールド"}]]], // 閃珖竜 スターダスト
  "7318:v2": [1960993337,4195816331,[["効果の適用",[1,2,4],{"chain":false}]]], // 閃光を吸い込むマジック・ミラー
  "5682:v1": [365789833,2060677042,[["効果の適用",[1,3,4,5],{"chain":false}]]], // 洗脳解除
  "6812:v2": [1043758927,3572559735,[["カードの発動",[1,2,3],{"targets":true,"location":"魔法＆罠ゾーン"}],["効果処理",[5,8],{"chain":false}]]], // 洗脳光線
  "9740:v1": [2747322031,3732432501,[["起動効果",[1,2,4],{"targets":true,"location":"フィールド"}]]], // ゼンマイウォリアー
  "9659:v1": [2155629377,635405801,[["永続効果",["このカードの攻撃力は、自身のエクシーズ素材１つにつき３００アップする。"]],["起動効果",["発動コストとしてこのカードのエクシーズ素材を１つ取り除き、自分のモンスターゾーンの表側表示モンスター１体を対象に取る。モンスタートークンは対象にできない。",6,7,8],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["発動時・処理時","対象が表側表示","処理時に対象がモンスターゾーンに表側表示で存在していれば、裏側守備表示にする。"]]}]]], // 発条機甲ゼンマイスター
  "9870:v1": [1865332136,1974204968,[["永続効果",[1,2]],["誘発効果（強制）",[4,5],{"targets":true,"location":"フィールド"}]]], // 発条機雷ゼンマイン
  "9918:v1": [2594298607,3198054722,[["起動効果",[1],{"cost":"このカードのエクシーズ素材を１つ取り除く","targets":false,"location":"フィールド"}],["誘発効果（任意）",[3,4],{"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除く","targets":true,"location":"フィールド","timing":"時の任意"}]]], // 発条空母ゼンマイティ
  "10019:v1": [2766436655,526300141,[["誘発効果（任意）",[1],{"location":"手札","damageStep":false,"targets":false,"timing":"時の任意"}],["起動効果",["発動時に１つ上げるか１つ下げるかを選び、エンドフェイズまで適用する。同じターンに両方を使うことはできない。",4],{"targets":false,"location":"フィールド"}],["選択する効果",["発動時に上げるか下げるかを選ぶ。レベルが変わるのは自身のみ。"],{"targets":false}],["選択する効果",["発動時に上げるか下げるかを選ぶ。レベルが変わるのは自身のみ。"],{"targets":false}]]], // ゼンマイシャーク
  "9632:v1": [1397950879,1270123242,[["誘発効果（任意）",[1,2,3],{"location":"フィールド","damageStep":"4","targets":false}]]], // ゼンマイジャグラー
  "9873:v1": [492288284,718881928,[["起動効果",[1,2,3],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // 発条装攻ゼンマイオー
  "9897:v1": [700096930,473258353,[["起動効果",[1,2,4],{"targets":true,"location":"フィールド"}]]], // ゼンマイネズミ
  "9742:v1": [676753222,3096936211,[["起動効果",[1,"相手の手札１枚をランダムに墓地へ送る。相手の手札が０枚の場合は発動できない。処理前にこのカードがフィールドを離れたり裏側表示になったりしても適用する。",4],{"targets":false,"cost":"「ゼンマイハンター」以外の自分フィールド上に表側表示で存在する「ゼンマイ」と名のついたモンスター１体をリリースして","location":"フィールド"}]]], // ゼンマイハンター
  "9631:v1": [2563380078,3707131134,[["誘発効果（任意）",["《ゼンマイマジシャン》以外の「ゼンマイ」モンスターが効果を発動した場合、そのチェーンの処理後に発動できる誘発効果。フィールド以外での発動やチェーン２以降での発動にも対応する。",2,3,5],{"damageStep":false,"targets":false,"location":"フィールド"}]]], // ゼンマイマジシャン
  "9671:v1": [1761728296,3317740430,[["効果の発動",["「ゼンマイ」モンスターの効果が発動した場合、そのチェーンの処理後に新しいチェーンを作って発動できる。相手の「ゼンマイ」の効果やチェーン２以降で発動した効果にも対応する。",2,3],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // ゼンマイマニュファクチャ
  "9866:v1": [1640079748,2771362415,[["誘発即時効果",[1,2,4],{"targets":true,"damageStep":false,"location":"フィールド"}]]], // ゼンマイラビット
  "10593:v1": [1926239651,3538674589,[["誘発効果（強制）",[1,2,3],{"damageStep":true,"targets":false,"location":"フィールド"}],["誘発効果（任意）",[5],{"targets":true,"location":"フィールド"}]]], // 蒼眼の銀龍
  "9455:v2": [2061194694,3469449790,[["誘発即時効果",[4,5,8,9,10,17],{"location":"手札","cost":"このカードを手札から墓地へ送って","targets":false}],["名称ターン1",[14,15]]]], // 増殖するＧ
  "7671:v2": [947193560,2165953484,[["効果の発動",[1,2,4,5],{"targets":true,"chain":true,"location":"魔法＆罠ゾーン"}]]], // 増草剤
  "5953:v2": [915484720,1078324684,[["起動効果",[1,2],{"cost":"５００ライフポイントを払って","targets":false,"location":"フィールド"}]]], // 創造の代行者 ヴィーナス
  "10208:v1": [3301444676,2096774558,[["カードの発動",[1,2],{"cost":"１０００ライフポイントを払って","targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[4],{"chain":false}]]], // ソウルドレイン
  "10180:v1": [861321646,3524280697,[["起動効果",[1,2],{"cost":"このカードのエクシーズ素材を１つ取り除き","length":44,"targets":false,"location":"フィールド"}],["誘発効果（強制）",[4,"ダメージ計算を行わずに相手モンスターを破壊する。裏側表示モンスターを攻撃する場合は発動しない。発動後にこのカードがフィールドを離れても破壊する。"],{"targets":false,"damageStep":"1","location":"フィールド"}]]], // ソードブレイカー
  "10508:v1": [1081975653,1755644833,[["起動効果",[1,"自分フィールドの「炎星」モンスター１体をリリースするのはコスト。このカード自身や裏側表示の「炎星」もリリースできる。処理時にデッキから「炎舞」魔法・罠カード１枚を選んでセットする。",3],{"targets":false,"cost":"自分フィールド上の「炎星」と名のついたモンスター１体をリリースして","location":"フィールド"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // 速炎星－タイヒョウ
  "9078:v1": [158061965,1748413355,[["誘発効果（任意）",[1,2,3,5],{"targets":false,"location":"手札","cost":"このカードを手札から捨てて"}]]], // 速攻のかかし
  "8039:v2": [2215234048,1130528464,[["起動効果",["表側の魔法・罠を１枚以上選ぶ。手札へ戻した後、実際に戻った枚数分のＡカウンターを、自分・相手の表側モンスターに好きなように割り振る。戻す処理とカウンターを置く処理は同時に行わない。"],{"targets":true,"location":"フィールド"}],["起動効果",["コストのＡカウンターは自分・相手の場から合計２つ取り除ける。手札に戻す効果とは別に、同じターンに１度使える。"],{"targets":true,"location":"フィールド","cost":"フィールド上のAカウンターを２つ取り除く"}]]], // 宇宙砦ゴルガー
  "7849:v2": [586686733,894929185,[["起動効果",["発動コストとして、手札１枚を持ち主のデッキの一番上に戻す。",2,3],{"location":"墓地","cost":"手札を１枚デッキの一番上に戻して","targets":false}]]], // ゾンビキャリア
  "7421:v3": [336926114,4218179216,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["召喚条件",[1,2,3]],["起動効果",[7,8],{"targets":true,"location":"フィールド","cost":"自分の墓地の闇属性モンスター１体をゲームから除外する"}]]], // ダーク・アームド・ドラゴン
  "7600:v3": [2085292892,3466481643,[["分類されない効果：通常モンスター扱い",["フィールド・墓地では通常モンスターとして扱う。"]],["効果を得る条件",[3,4,5]],["起動効果",["魔力カウンターを置く効果は、モンスターゾーンで発動できる起動効果。"],{"targets":false,"location":"フィールド","length":47}],["永続効果",[8],{"length":45}],["起動効果",[9],{"targets":true,"cost":"このカードに乗っている魔力カウンターを１つ取り除く","location":"フィールド"}]]], // ダーク・ヴァルキリア
  "7371:v1": [222928172,4065254414,[["起動効果",[2,3,5,6,8,10],{"targets":true,"location":"フィールド","conditions":[["処理時","自身の表示形式と攻守","効果処理時にこのカードが表側表示で存在しない場合や、攻撃力・守備力のいずれかが500未満の場合、処理は行わない。"]]}]]], // ダークエンド・ドラゴン
  "7419:v2": [282240950,1363428913,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2],{"chain":false}],["起動効果",[5],{"targets":true,"location":"フィールド","cost":"自分の墓地の闇属性モンスター１体をゲームから除外する"}]]], // ダーク・クリエイター
  "7381:v3": [2467693447,3903681515,[["カードの発動",[1,2,3],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // ダーク・コーリング
  "7770:v1": [2995231907,13788114,[["永続効果",[6]],["起動効果",[0,1,3,4],{"location":"手札","cost":"自分の墓地の闇属性モンスター１体と風属性モンスター１体をゲームから除外する","targets":false}],["起動効果",[3,4],{"location":"墓地","cost":"手札の闇属性モンスター１体と風属性モンスター１体をゲームから除外する","targets":false}],["永続効果",["相手は魔法・罠カードのセットも、モンスターの裏側守備表示でのセットもできない。"]]]], // ダーク・シムルグ
  "7262:v2": [2784672273,3430197843,[["カードの発動",[1,2,3,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // ダーク・フュージョン
  "9822:v2": [1143061986,4239905415,[["起動効果",[1,3],{"cost":"このカードのエクシーズ素材を１つ取り除き","targets":true,"location":"フィールド"}],["選択する効果",[4,5,6,7],{"targets":true}],["選択する効果",[9,10,11],{"targets":true}]]], // ダイガスタ・エメラル
  "9605:v2": [872894248,2641906865,[["起動効果",["先攻1ターン目のメインフェイズおよびメインフェイズ2には発動できない。",3,4],{"targets":true,"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除き"}]]], // ダイガスタ・フェニクス
  "10126:v1": [567473667,3844008517,[["誘発即時効果",[1,2,3,4,5,6],{"targets":true,"damageStep":"12","cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["処理時","対象が裏側表示の場合","対象のエクシーズモンスターが裏側表示になった場合も、素材を取り除く処理を行う。"]]}]]], // 太鼓魔人テンテンテンポ
  "7697:v1": [3461337335,184888757,[["効果なし",[1,2]]]], // 大地の騎士ガイアナイト
  "8283:v1": [3231252765,1414988288,[["分類されない効果：召喚ルール",[1,"この方法で特殊召喚する際にチェーンブロックは作らない。"],{"chain":false}],["誘発効果（強制）",[4,5],{"targets":true,"location":"フィールド"}],["永続効果",[8]],["分類されない効果：移動先の変更",[10,12,13,14],{"chain":false}]]], // 大天使クリスティア
  "11099:v1": [21549575,2347088958,[["カードの発動",[0,2,3,4,6,"破壊と除外は同時に行う扱い。"],{"targets":false,"damageStep":true,"location":"魔法＆罠ゾーン"}],["効果の発動",[8,10,11,12,13],{"targets":true,"cost":"墓地のこのカードを除外して","location":"墓地"}]]], // 時空混沌渦
  "11116:v1": [1480549316,480653306,[["カードの発動",[0,1,2,5,7,8,9,10,11,13,14],{"targets":false,"location":"魔法＆罠ゾーン"}],["発動条件",[3,4]]]], // タキオン・トランスミグレイション
  "5446:v3": [365609924,633303302,[["カードの発動",[1,"効果処理時に相手の手札を確認し、その中からモンスターカード1枚を選ぶ。",5],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // ダスト・シュート
  "8287:v1": [924752743,82509141,[["召喚条件",[1]],["起動効果",[4],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",[6,7,8],{"location":"墓地","damageStep":true,"targets":false}]]], // 堕天使アスモディウス
  "8334:v2": [2230269861,2041241912,[["起動効果",[1,2,5,6],{"targets":false,"location":"フィールド","cost":"自分フィールド上の「X－セイバー」と名のついたモンスター１体をリリースして"}]]], // XX－セイバー ガトムズ
  "8522:v1": [814254586,2030848036,[["誘発効果（任意）",[1,2],{"location":"フィールド","targets":true}],["誘発効果（任意）",[4,5,6,7],{"location":"フィールド","damageStep":"6","targets":true}]]], // XX－セイバー フラムナイト
  "8977:v1": [2297689395,468847865,[["カードの発動",[1,2,3,6],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の所在","効果処理時に対象の片方がフィールドに存在しなくなっている場合でも、残りの対象は破壊する。"]]}]]], // ダブル・サイクロン
  "9551:v1": [2650342916,3063207861,[["カードの発動",[2,"フィールドの裏側表示モンスターを全て表側守備表示にする。",5,7,8,9,10,11],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // W星雲隕石
  "5526:v3": [415923947,4138072885,[["永続効果",["戦闘ダメージは通常どおり受ける。"]],["永続効果",[6,7,8]],["誘発効果（強制）",["このカードの直接攻撃で相手に戦闘ダメージを与えた場合、[DS表④ダメージ計算後]にモンスターゾーンで必ず発動する誘発効果。"],{"location":"フィールド","damageStep":"4","targets":false}]]], // 魂を削る死霊
  "5212:v3": [1884328071,3184156386,[["効果の適用",[1,3,4],{"targets":true,"activation":true}]]], // 団結の力
  "6654:v2": [2316730332,694181716,[["誘発効果（強制）",[1,2,3,5,6,7],{"location":"墓地","damageStep":true,"targets":false}]]], // ダンディライオン
  "5856:v3": [2290704142,3426798296,[["カードの発動",["自分または相手が攻撃力1000以下のモンスターの召喚・反転召喚・表側表示での特殊召喚に成功した時に発動できる通常罠。",2,"チェーンの処理中に召喚・特殊召喚が行われ、その後に別の処理が続いた場合も発動できない。",5,7,8],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 連鎖除外
  "6004:v2": [4102555867,2696557837,[["誘発即時効果",["自分の手札を捨てる効果を含むカード・効果を相手が発動した時、それに直接チェーンして手札で発動できる誘発即時効果。",2,5],{"targets":false,"location":"手札","damageStep":false,"cost":"このカードを手札から墓地に送る"}]]], // ヂェミナイ・デビル
  "9116:v1": [3681268520,1992716581,[["永続効果",[]]]], // 地天の騎士ガイアドレイク
  "4851:v7": [2407037857,3176752358,[["効果の発動",[1,3,4,5,6,"自分のメインフェイズまたは相手のバトルフェイズに、魔法＆罠ゾーンで発動できる効果。チェーンブロックを作る。",10,11,13,14,15,16,18,19],{"cost":"５００ライフポイントを払う","targets":false,"location":"魔法＆罠ゾーン"}]]], // 血の代償
  "8053:v2": [1957284422,2603675953,[["カードの発動",[1,"リリースしたモンスターのフィールドでのレベルに3を加えた数値以下の植物族モンスター1体を、自分の手札・デッキから特殊召喚する。",3,5,6],{"targets":false,"cost":"自分フィールド上のレベル２以下の植物族モンスター１体をリリースして","location":"魔法＆罠ゾーン"}]]], // 超栄養太陽
  "11120:v1": [4275290536,3936956524,[["誘発即時効果",[0,1,2,3,4,5,6,7],{"location":"墓地","damageStep":false,"cost":"このカードをゲームから除外して","targets":false}],["回数制限",[9,10,11]]]], // 超電磁タートル
  "7445:v2": [2105190927,3370139734,[["カードの発動",[1,2,8,9],{"targets":false,"damageStep":false,"cost":"手札を１枚捨てて","location":"魔法＆罠ゾーン"}],["発動の制限",[5,6]]]], // 超融合
  "9122:v1": [1632568820,3990164533,[["カードの発動",["自分のデッキが2枚以上あり、その中に手札に加えられる「シンクロン」チューナーがいる場合に発動できる通常魔法。",3,4,5],{"targets":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","チューナーを加えたか","「シンクロン」チューナーを手札に加えられなければ、デッキの上のカードも墓地へ送らない。"]]}]]], // 調律
  "8688:v1": [940590655,4186628205,[["カードの発動",["相手フィールドにシンクロモンスターが特殊召喚された直後に発動できる。",2,3,6,7],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["発動時・処理時","対象が表側表示","効果処理時に対象が裏側守備表示になっていた場合、コントロールを得ない。このカードは魔法＆罠ゾーンに残る。"]]}],["効果処理",[9,10,11],{"chain":false}]]], // 調律師の陰謀
  "9496:v1": [2498654457,3984853624,[["誘発効果（任意）",[1,2],{"targets":true,"location":"フィールド","timing":"時の任意"}],["誘発効果（強制）",["自身の効果でモンスターを除外したこのカードが、フィールドから墓地へ送られた時に、墓地で必ず発動する誘発効果。","このカードが墓地へ送られた時点でまだ除外する処理を行っていなければ、特殊召喚する効果は発動しない。"],{"targets":false,"location":"墓地","damageStep":true}]]], // 沈黙のサイコウィザード
  "5432:v3": [1233243231,422560726,[["カードの発動",["自分または相手のモンスターゾーンの表側表示モンスター1体を対象に取り、裏側守備表示にする速攻魔法。",2,4,5,6],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 月の書
  "7893:v2": [1533759274,1290054201,[["誘発即時効果",[2,3,4,6,7,9],{"location":"フィールド","damageStep":true,"cost":"自分フィールド上に表側表示で存在する植物族モンスター１体をリリースして","targets":false}]]], // 椿姫ティタニアル
  "5442:v3": [1644924840,2226249775,[["カードの発動",["自分・相手のフィールドを合わせてモンスターが4体以上存在し、そのうち1体以上が表側表示の場合に発動できる通常罠。裏側表示のモンスターも4体に数える。","効果処理時にフィールドに表側表示で存在するモンスターをすべて破壊する。処理時にモンスターが3体以下になっていても適用する。"],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // つり天井
  "9524:v1": [1740374220,1252466940,[["カードの発動",[0,2,3,4,6,7],{"targets":true,"damageStep":"12","location":"魔法＆罠ゾーン","conditions":[["処理時","対象の表示形式","処理時に対象のモンスターが表側表示で存在しない場合や、半分にする効果を受けない場合は、魔法・罠カードも破壊しない。"]]}]]], // TGX1-HL
  "9541:v1": [3274501626,843622989,[["カードの発動",[1,2,6,7],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の所在","効果処理時に、対象のどちらか１体でもフィールドに存在しない場合、コントロールは入れ替わらない。"]]}]]], // TG1-EM1
  "7519:v1": [3082923484,3198325295,[["カードの発動",[1,2,3,5],{"targets":true,"cost":"手札を１枚捨てる","location":"魔法＆罠ゾーン"}]]], // Ｄ・Ｄ・Ｒ
  "5932:v2": [1762875500,21064239,[["誘発効果（強制）",["このカードが相手モンスターとの戦闘で破壊される場合、モンスターゾーンで必ず発動する誘発効果。",2,3,4],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // D.D.アサイラント
  "6980:v3": [387228363,703156917,[["誘発即時効果",[1,"《マクロコスモス》等の適用中で、手札のこのカードを墓地へ捨てられない場合も発動できない。",4,5],{"targets":true,"location":"手札","damageStep":false,"cost":"このカードを手札から墓地へ捨てて"}]]], // D.D.クロウ
  "11054:v1": [4156958140,2018779821,[["永続効果",[0]],["誘発効果（任意）",[1],{"targets":true,"location":"フィールド","timing":"時の任意"}],["誘発効果（任意）",[3,4,5],{"targets":true,"damageStep":true,"location":"フィールド"}]]], // ティオの蟲惑魔
  "7721:v2": [3517175293,2359982572,[["起動効果",["1000ライフポイントを払って、相手フィールドにセットされた魔法・罠カード1枚を対象に取り、破壊する。1ターン中の発動回数に制限はない。",2],{"targets":true,"location":"フィールド","cost":"１０００ライフポイントを払って"}],["誘発効果（強制）",["自分・相手のエンドフェイズに、自分フィールドにこのカード以外の表側表示のサイキック族モンスターが存在しない場合、モンスターゾーンで必ず発動する誘発効果。",5],{"location":"フィールド","targets":false}]]], // ディストラクター
  "4956:v4": [723454203,4198528974,[["カードの発動",[1,4,5],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 停戦協定
  "8793:v2": [565063131,3074832882,[["分類されない効果：表示形式による効果の獲得",[]],["起動効果",[4],{"targets":false,"cost":"このカードに装備された装備カード１枚を墓地へ送る","location":"フィールド"}],["起動効果",["相手フィールドの表側攻撃表示モンスター1体を対象に取る。",7],{"targets":true,"location":"フィールド"}]]], // Ｄ・クリーナン
  "8168:v2": [447782101,1772014297,[["分類されない効果：表示形式による効果の獲得",[]],["起動効果",[4,5],{"targets":false,"location":"フィールド"}],["永続効果",["表側守備表示の間、このカードのレベルは4になる。",8]]]], // Ｄ・スコープン
  "9482:v1": [1062486819,910871302,[["分類されない効果：表示形式による効果の獲得",[]],["永続効果",[],{"length":54}],["誘発効果（強制）",[4],{"damageStep":"6","targets":false,"location":"墓地または除外状態"}],["永続効果",["裏側守備表示で攻撃された場合も、リバースした時から適用される。"],{"length":23}],["誘発効果（強制）",[7,8],{"targets":true,"damageStep":"4","location":"フィールド"}]]], // Ｄ・ステープラン
  "8015:v2": [133052157,3376384573,[["分類されない効果：表示形式による効果の獲得",[]],["永続効果",[4]],["永続効果",[7]]]], // D・ボードン
  "7874:v2": [1640136705,1057207142,[["分類されない効果：表示形式による効果の獲得",[2]],["起動効果",["自分のデッキが1枚以上ある場合に発動できる。",5,6,7],{"location":"フィールド","targets":false}],["起動効果",["自分のデッキが1枚以上ある場合に発動できる。",10,11],{"location":"フィールド","targets":false}]]], // D・モバホン
  "7879:v2": [1086313565,3456106045,[["分類されない効果：表示形式による効果の獲得",[]],["永続効果",[4]],["永続効果",[7]]]], // Ｄ・ラジオン
  "7877:v2": [186963295,2190541331,[["分類されない効果：表示形式による効果の獲得",[]],["永続効果",[4]],["誘発効果（任意）",[7],{"targets":false,"location":"フィールド"}]]], // D・ラジカッセン
  "8166:v2": [478333848,266344846,[["分類されない効果：表示形式による効果の獲得",[2]],["起動効果",[5,6,7],{"targets":true,"location":"フィールド"}],["起動効果",[10,11,12],{"targets":false,"location":"フィールド"}]]], // D・リモコン
  "5722:v2": [3389945798,2580028980,[["カードの発動",[1,2,"自分の手札・デッキから《バーサーク・デッド・ドラゴン》1体を特殊召喚する。"],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // デーモンとの駆け引き
  "5796:v2": [3668631218,763705232,[["カードの発動",[1,3,4,5],{"targets":true,"cost":"５００ライフポイントを払い","location":"魔法＆罠ゾーン"}]]], // デーモンの雄叫び
  "5789:v1": [654514794,1931118206,[["効果の発動",["自分のメインフェイズに、魔法＆罠ゾーンで１ターンに１度発動できる効果。",2,3],{"targets":false,"cost":"５００ライフポイントを払い","location":"魔法＆罠ゾーン"}]]], // デーモンの宣告
  "10669:v1": [1992475358,104203065,[["効果の適用",["このカードも「デーモン」カードとして扱う。カードの発動時にはモンスターを指定しない。"]],["効果の発動",["発動時に選ぶのは自分の表側の「デーモン」１体。除外する別の表側の悪魔族は処理時に選ぶ。特殊召喚する「デーモン」は悪魔族以外でもよい。"],{"targets":true,"location":"フィールドゾーン"}],["名称ターン1",[]]]], // 伏魔殿－悪魔の迷宮－
  "5338:v2": [3499054411,1649479468,[["召喚条件",[1,2,3]],["永続効果",[6,7,8]],["永続効果",[11,12]]]], // デス・デーモン・ドラゴン
  "6660:v1": [2161188325,1415207864,[["起動効果",[2,[3,4],5,[6,7],8,[9,10],11,[12,13],14,15],{"targets":false,"location":"フィールド"}]]], // Ｄ－ＨＥＲＯ ダイヤモンドガイ
  "6658:v1": [2996247572,1383662145,[["起動効果",[1,2,4,7,8],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","自身が表側攻撃表示","効果処理時にも、このカードが自分のモンスターゾーンに表側攻撃表示で存在していれば、対象のモンスターを除外する。裏側守備表示のモンスターは裏側のまま除外する。"]]}]]], // Ｄ－ＨＥＲＯ デビルガイ
  "9487:v1": [356331614,1331360948,[["素材の指定",[1,2]],["誘発効果（任意）",[4,"破壊されて墓地へ送られた時点ではチェーンブロックを作らず、エンドフェイズの発動時に作る。",6],{"targets":false,"location":"墓地"}]]], // TG サイバー・マジシャン
  "9554:v1": [3859525256,1258546532,[["誘発効果（強制）",[0,2,3,4],{"location":"フィールド","damageStep":true,"targets":false,"conditions":[["発動時・処理時","自身が場に表側表示","効果処理時にも、このカードがモンスターゾーンに表側表示で存在していれば、自分は１枚ドローする。裏側表示になったり、モンスターゾーンを離れたりしている場合はドローしない。"]]}]]], // ＴＧハイパー・ライブラリアン
  "9492:v1": [2878422298,2184519305,[["永続効果",[1,2]],["誘発効果（任意）",[4,"破壊されて墓地へ送られた時点ではチェーンブロックを作らず、エンドフェイズの発動時に作る。",6],{"targets":false,"location":"墓地"}]]], // TG ラッシュ・ライノ
  "9510:v1": [829568755,583448272,[["起動効果",["このカード以外の、自分のモンスターゾーンの表側表示の「TG」シンクロモンスター1体を対象に取る。",2,4,5],{"targets":true,"location":"フィールド"}]]], // ＴＧ レシプロ・ドラゴン・フライ
  "9491:v1": [441201714,1085186676,[["誘発効果（任意）",[1,2,3],{"location":"手札","targets":false,"timing":"時の任意"}],["誘発効果（任意）",[5,"破壊されて墓地へ送られた時点ではチェーンブロックを作らず、エンドフェイズの発動時に作る。",7],{"targets":false,"location":"墓地"}]]], // TG ワーウルフ
  "9511:v1": [3850727539,1746565675,[["誘発効果（強制）",[2,3,4],{"targets":true,"location":"フィールド"}],["誘発効果（強制）",["このカードが破壊された場合に必ず発動する誘発効果。",11,"戦闘で破壊された場合は、[DS表⑥ダメージステップ終了時]に発動する。"],{"damageStep":true,"targets":false,"location":"墓地または除外状態"}],["誘発即時効果",["相手のメインフェイズに発動できる。",7,8],{"location":"フィールド","targets":false}]]], // ＴＧ ワンダー・マジシャン
  "4821:v2": [2986912203,2905615849,[["カードの発動",[1,2,4,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 手札抹殺
  "8005:v2": [1506543034,1309079689,[["誘発効果（任意）",[1,3,4,5],{"targets":true,"location":"フィールド","timing":"時の任意"}],["素材の制限",[7,8]]]], // デブリ・ドラゴン
  "8675:v2": [1090978346,686654305,[["カードの発動",[1,3],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[5,6,7,8,9],{"chain":false}]]], // デモンズ・チェーン
  "7219:v2": [245968738,1827358519,[["カードの発動",[3,4,5,6,8,9,11,12,15,16],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 二重召喚
  "8490:v2": [3925417352,3695437044,[["カードの発動",[1,2,4,6,7,9],{"targets":true,"cost":"自分フィールド上に表側表示で存在するレベル４のデュアルモンスター１体をリリースし","location":"魔法＆罠ゾーン"}]]], // デュアルスパーク
  "8220:v2": [713887651,2403524511,[["カードの発動",[1,2,3],{"targets":false,"location":"魔法＆罠ゾーン","conditions":[["発動時のみ","自分の「ＢＦ」の数","発動後に「ＢＦ」がいなくなっても破壊する。どのカードがセットされているかは処理時に確認する。"]]}],["発動条件",[5]]]], // デルタ・クロウ－アンチ・リバース
  "5982:v2": [2321950083,1620435106,[["効果の適用",["このカードがフィールドゾーンに表側表示で存在する間、天使族モンスターが戦闘を行うと、そのモンスターをコントロールするプレイヤーがその戦闘で受ける戦闘ダメージは0になる。",2,3],{"chain":false}]]], // 天空の聖域
  "9290:v1": [4119650269,97334645,[["カードの発動",[1,2,3],{"cost":"手札から天使族・光属性モンスター１体をゲームから除外し","targets":false,"location":"魔法＆罠ゾーン"}],["発動条件",[5,6]]]], // 天空の宝札
  "9040:v1": [3156184960,3899816085,[["永続効果",[1]],["起動効果",[3,4],{"targets":true,"location":"フィールド"}]]], // 天刑王ブラック・ハイランダー
  "10411:v1": [2813386074,589444013,[["誘発効果（強制）",[2,3,4],{"targets":true,"location":"フィールド"}],["起動効果",[6,7,8,9,10],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 電光千鳥
  "7010:v3": [1395247618,3900965349,[["カードの発動",[1,2,4,5,7,9],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 転生の予言
  "5961:v2": [3454290406,3384050050,[["誘発効果（強制）",["守備表示のこのカードが相手モンスターとダメージ計算を行った場合、[DS表⑥ダメージステップ終了時]に必ず発動する誘発効果。戦闘を行った相手モンスターを持ち主のデッキの一番上に戻す。",2,4,5],{"targets":false,"damageStep":"6","location":"戦闘結果に応じた場所"}]]], // 伝説の柔術家
  "6217:v2": [1234588375,744670266,[["カードの発動",[1,2],{"targets":false,"cost":"手札を１枚捨てて","location":"魔法＆罠ゾーン"}]]], // 天罰
  "5392:v1": [929373940,3131370269,[["効果の適用",[1,2,3,5,6]]]], // 天変地異
  "9718:v2": [684143672,2473693386,[["誘発効果（強制）",[4],{"targets":true,"damageStep":true,"location":"墓地"}]]], // 天狼王ブルーセイリオス
  "8354:v2": [4074939075,4132187725,[["カードの発動",[2],{"targets":false,"location":"魔法＆罠ゾーン"}],["発動条件",[5,6]]]], // トゥルース・リインフォース
  "10190:v1": [726065035,1982533009,[["カードの発動",[2],{"targets":true,"location":"魔法＆罠ゾーン"}],["選択する効果",[5,6,11],{"targets":true}],["選択する効果",[11],{"targets":true}]]], // トーラの魔導書
  "7476:v3": [3911105738,2547048164,[["カードの発動",[1,2,4,5],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 毒蛇の供物
  "9293:v1": [4167672501,2601989299,[["誘発効果（任意）",[1,2,3],{"location":"手札","targets":false,"timing":"時の任意"}],["誘発効果（任意）",[5,6],{"location":"墓地","targets":false}]]], // ドッペル・ウォリアー
  "4592:v4": [1705191094,460260448,[["誘発効果（強制）",[1,2],{"location":"フィールド","damageStep":"5","targets":true,"conditions":[["発動時・処理時","対象がセット状態","効果処理時にもセットされている対象を破壊する。一方がチェーンして発動した場合、表側表示になったそのカードは破壊せず、セットされたままのもう1枚だけを破壊する。対象は選び直さない。"]]}]]], // ドッペルゲンガー
  "8057:v2": [1769924597,842631995,[["カードの発動",[1,2,4,5,6,7,9,10,11],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // トライアングル・エリア
  "8195:v2": [139977117,255234971,[["召喚条件",[1]],["誘発効果（任意）",[3,4,5],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["処理時","実際に破壊した枚数","追加攻撃できるのは、この効果で実際に破壊できた枚数まで。対象に選んだだけのカードは数えない。"]]}]]], // トライデント・ドラギオン
  "7615:v2": [208172875,3401597532,[["召喚条件",["融合素材にできるカードを指定する記述。融合素材の代用となるモンスターは使用できない。"]],["起動効果",["1ターンに1度、相手フィールドのモンスター1体を対象に取る。裏側守備表示も対象にできる。",2,3,5,6,7],{"targets":true,"location":"フィールド"}],["誘発効果（任意）",[9,10,11],{"location":"墓地","cost":"自分の墓地の「D-HERO」と名のついたカード１枚をゲームから除外する","targets":false}]]], // Dragoon D-END
  "9047:v1": [2008027953,1730617240,[["分類されない効果：召喚ルール",["自分のモンスターゾーンの表側表示の「ドラグニティ」モンスター１体を墓地へ送った後、このカードを手札から特殊召喚する。",2],{"chain":false}],["誘発効果（任意）",[4,5,7],{"targets":true,"location":"フィールド","damageStep":true,"timing":"時の任意"}]]], // ドラグニティアームズ－ミスティル
  "9048:v1": [3482775382,2190675816,[["誘発効果（任意）",["召喚に成功した時に、モンスターゾーンで発動できる任意の誘発効果。特殊召喚する「ドラグニティ」モンスターは効果処理時に手札から選ぶ。",2,3],{"targets":false,"location":"フィールド","timing":"時の任意","conditions":[["処理時","ゾーンの空き","効果処理時にこのカードがモンスターゾーンに表側表示で存在しない場合や、自分の魔法＆罠ゾーンに空きがない場合は、特殊召喚する処理のみを行う。"]]}],["誘発効果（強制）",["墓地で必ず発動するモンスターの誘発効果。自分・相手フィールドのカード１枚を対象に取り、破壊する。",7,9,11],{"targets":true,"location":"墓地","damageStep":true}]]], // ドラグニティ-アキュリス
  "8548:v1": [2839538415,3555224557,[["誘発効果（任意）",[4,0,2,9],{"targets":true,"location":"フィールド","timing":"時の任意"}],["起動効果",["このカードが装備している装備カード１枚を墓地へ送ることが発動コスト。相手がコントロールしている装備カードも使える。",7],{"cost":"このカードに装備された装備カード１枚を墓地へ送る","targets":false,"location":"フィールド"}]]], // ドラグニティナイト-ヴァジュランダ
  "8427:v1": [2329238889,2661453826,[["起動効果",[1,"自分のメインフェイズに、モンスターゾーンで１ターンに１度発動できる起動効果。発動コストはない。","２つの処理は同時に行わない。",5,6],{"targets":false,"location":"フィールド"}]]], // ドラグニティナイト-ガジャルグ
  "8392:v2": [312657917,4186273312,[["効果の発動",[1,2,3],{"chain":true,"targets":false,"location":"魔法＆罠ゾーン"}]]], // ドラグニティ－ファランクス
  "8089:v2": [3185125627,2748167688,[["誘発効果（任意）",[2],{"location":"手札","damageStep":"4","targets":false,"timing":"時の任意"}],["永続効果",[5]],["起動効果",[],{"location":"フィールド","cost":"手札のモンスター１体を墓地へ送る","targets":true,"conditions":[["発動時・処理時","対象が表側表示","効果処理時に、対象のモンスターがモンスターゾーンに表側表示で存在しない場合、コントロールを得る処理は行わない。"]]}],["起動効果",[],{"location":"フィールド","targets":true,"conditions":[["処理時","墓地の対象","効果処理時に、対象のモンスターが墓地に存在しない場合、レベルを変更する処理は行わない。"]]}]]], // トラゴエディア
  "7484:v1": [1597677572,201078797,[["誘発効果（任意）",[4,"この処理は発動コスト。",6,8,9],{"location":"手札または墓地","damageStep":false,"cost":"手札を１枚捨てる","targets":false,"timing":"時の任意"}],["分類されない効果：存在できる枚数",[1,2]]]], // ドラゴン・アイス
  "8008:v2": [4100094538,3125013273,[["召喚条件",[1,2,3,4]],["召喚条件",[6,7]]]], // トラップ・イーター
  "8223:v2": [2343669911,4229192415,[["カードの発動",["対象を取らない通常罠。",2,3],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // トラップ・スタン
  "10670:v1": [1800717459,2060311464,[["カードの発動",[0,"モンスターを墓地へ送るのはコスト。",2,3,4,5,6,7,8],{"targets":false,"cost":"自分フィールド上に表側表示で存在するモンスター１体を墓地へ送って","location":"魔法＆罠ゾーン"}],["名称ターン1",[10,11]]]], // トランスターン
  "9909:v1": [3419377889,2101479619,[["起動効果",[1,2],{"targets":false,"location":"フィールド","conditions":[["処理時","自身が場にいるか","このカードが場を離れていても手札の悪魔族は捨てる。相手の場に移った場合も、発動した側が捨て、このカードの攻撃力が上がる。"]]}],["誘発効果（任意）",[3,4,5,6],{"targets":true,"timing":"時の任意","damageStep":true,"location":"墓地"}]]], // トランス・デーモン
  "10636:v1": [3592943380,476685231,[["永続効果",[0]],["誘発効果（任意）",[1],{"targets":false,"location":"フィールド","timing":"時の任意"}],["誘発効果（強制）",[2,3,5],{"targets":true,"damageStep":true,"location":"フィールド"}]]], // トリオンの蟲惑魔
  "10632:v1": [9233692,2258857570,[["誘発効果（任意）",[2,3,4],{"location":"墓地","damageStep":true,"targets":false}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // トリック・デーモン
  "8652:v2": [3567575604,2782893017,[["起動効果",[3,4,0],{"location":"フィールド","targets":false}],["起動効果",["手札が0枚の場合は発動できない。",7,8],{"location":"フィールド","targets":false,"conditions":[["処理時","手札の枚数","効果処理時に手札が0枚の場合、このカードを除外する処理も行わない。"]]}],["誘発効果（強制）",[11,12,13],{"targets":false,"location":"除外状態"}]]], // ドリル・ウォリアー
  "6511:v3": [1027869571,823120658,[["カードの発動",[1,2,4],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","墓地の対象","効果処理時に対象のうち1体でも墓地にいない場合は、残りも戻さず、ドローもしない。"]]}]]], // 貪欲な壺
  "6042:v2": [914825600,2766328637,[["誘発効果（強制）",[1,2],{"targets":true,"location":"フィールド","damageStep":"5"}],["誘発効果（強制）",[4,5,6,7],{"targets":true,"location":"墓地","damageStep":true}]]], // 深淵の暗殺者
  "10078:v1": [3536700676,1587440617,[["カードの発動",[0,1,2,3],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["発動時・処理時","対象がセット状態","処理時に対象の魔法・罠が表側表示になっていた場合、破壊しない。"]]}]]], // ナイト・ショット
  "8063:v2": [3232593386,2680123907,[["カードの発動",["発動時に、自分のモンスターゾーンのモンスター1体をコストとしてリリースする。",2,3,5],{"targets":false,"damageStep":false,"cost":"自分フィールド上のモンスター１体をリリースして","location":"魔法＆罠ゾーン"}]]], // ナイトメア・デーモンズ
  "8727:v2": [426438955,628034830,[["召喚条件",[1,2]],["誘発即時効果",["魔法・罠カードの発動に直接チェーンし、その発動を無効にして破壊する。",5,"同一チェーン上で複数回発動することもできる。",9,10],{"location":"フィールド","damageStep":true,"cost":"自分の墓地のカード１枚をゲームから除外し、デッキの上からカード１枚を墓地へ送る","targets":false,"conditions":[["発動時・処理時","自身が場に表側表示","処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、発動を無効にして破壊する処理は行わない。"]]}]]], // ナチュル・エクストリオ
  "8260:v1": [935084564,440918614,[["誘発即時効果",[3,4,5,7],{"location":"フィールド","damageStep":true,"cost":"自分の墓地のカード２枚をゲームから除外する","targets":false,"conditions":[["発動時・処理時","自身が表側表示","チェーンした効果でこのカードが裏側表示になるか場を離れ、処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、発動を無効にする処理は行わない。"]]}]]], // ナチュル・パルキオン
  "8960:v1": [2191526311,2868025478,[["永続効果",["「ナチュル」モンスターをリリースしてこのカードのアドバンス召喚に成功した時点から適用される。",2,4,5]]]], // ナチュル・バンブーシュート
  "7969:v2": [3212871332,3938032736,[["誘発即時効果",[2,3,4,5,7],{"location":"フィールド","damageStep":true,"cost":"デッキの上からカードを２枚墓地へ送る","targets":false,"conditions":[["発動時・処理時","自身が表側表示","チェーンした効果でこのカードが裏側表示になるか場を離れ、処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、発動を無効にする処理は行わない。"]]}]]], // ナチュル・ビースト
  "8400:v2": [2277180278,1367958634,[["永続効果",[1]],["起動効果",[3],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象が表側・守備力０","効果処理時にも、対象のモンスターが表側表示で守備力0である必要がある。"]]}]]], // ナチュル・フライトフライ
  "8578:v1": [1259239277,1748981566,[["誘発即時効果",["相手ターンにも発動できる。",2,3,5,7],{"targets":false,"location":"フィールド","damageStep":true,"cost":"手札の魔法カード１枚を墓地へ送る","conditions":[["発動時・処理時","自身が表側表示","チェーンした効果でこのカードが裏側表示になるか場を離れ、処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、発動を無効にする処理は行わない。"]]}]]], // ナチュル・ランドオルス
  "5400:v5": [4179362737,2573728204,[["カードの発動",["相手が攻撃力１５００以上のモンスターの召喚・反転召喚・表側表示での特殊召喚に成功した時に発動できる通常罠。","カードの効果で特殊召喚された場合も発動できる。ただし、特殊召喚の後に別の処理が続いた場合は、発動のタイミングを逃す。",4,5],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // 奈落の落とし穴
  "9905:v1": [2900605438,3481532488,[["起動効果",[0,1,2,3,4,5,6,7],{"cost":"手札から罠カード１枚を墓地へ送って","targets":false,"location":"フィールド"}]]], // 成金忍者
  "10212:v1": [3563791340,2189264434,[["誘発効果（任意）",[0,1,2,3],{"targets":true,"timing":"時の任意","location":"フィールド"}],["永続効果",[4,5,6]],["起動効果",[7,8,9,10,11,12,13,14,15,16],{"cost":"このカードのエクシーズ素材を１つ取り除き、このカードの効果で装備したモンスターを墓地へ送って","targets":false,"location":"フィールド"}]]], // No.6 先史遺産アトランタル
  "9964:v1": [1817553936,903539432,[["起動効果",["サイコロは処理時に振る。合計が７ならその時点で追加処理を選ぶ。７以外でも攻撃力は変更する。","１ターンに１度の制限はない。攻撃力の変更後に裏側表示になると元々の数値に戻る。"],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["効果処理",["破壊としては扱わない。"]],["効果処理",["特殊召喚できない状況でも、このカードのサイコロを振る効果は発動できる。"]],["効果処理",["手札を捨てるのはドローの後。二つの処理は同時ではない。"]]]], // No.7 ラッキー・ストライプ
  "10267:v1": [2240072150,476462678,[["起動効果",[0,1,2,3,4,5,6,7,8,9,10,12],{"targets":true,"location":"フィールド"}]]], // No.8 紋章王ゲノム・ヘリター
  "9861:v1": [820035072,3194662252,[["起動効果",["相手フィールド上のモンスター１体のコントロールを得る効果は起動効果。",2,3,5,6,7,9,10],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // No.11 ビッグ・アイ
  "9916:v1": [878736997,1860785716,[["誘発即時効果",[0,"自身にも適用される。",3,4,5,6,7,8,10,11],{"targets":false,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // No.12 機甲忍者クリムゾン・シャドー
  "10130:v1": [4136458803,2336721379,[["起動効果",["相手フィールド上の特殊召喚されたモンスター１体を破壊する効果は、自分のメインフェイズ１に発動できる起動効果。",2,3,4,5,6,7,8,9,11],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // No.15 ギミック・パペット－ジャイアントキラー
  "9860:v1": [60009762,3008973788,[["起動効果",[2,4,5,6,8,9],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // No.16 色の支配者ショック・ルーラー
  "10975:v1": [3962044796,1613808985,[["誘発即時効果",[0,"効果処理時に同名モンスターのうち１体を選ぶ。",3,4,5,6],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","damageStep":false,"location":"フィールド"}],["永続効果",[7,8]],["誘発効果（任意）",[9,10,11,12,13],{"damageStep":true,"targets":false,"location":"墓地"}]]], // No.18 紋章祖プレイン・コート
  "9854:v1": [3408794793,4043931730,[["永続効果",[0,1,2,3,4,5,7,8,9]]]], // No.19 フリーザードン
  "10331:v1": [892885585,2483697399,[["召喚条件",[1]],["誘発即時効果",["相手フィールド上の表側表示のカード１枚の効果をターン終了時まで無効にする誘発即時効果。",3,4,5,6,7,8,9,11,13],{"targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除き、手札を１枚墓地へ送り","location":"フィールド","conditions":[["処理時","対象の所在","効果処理時に対象のカードがフィールドを離れている場合でも、自身を守備表示にする。"]]}]]], // No.22 不乱健
  "10068:v1": [2332386831,3994060406,[["誘発即時効果",[0,2,3,4,5,6,7,9,10],{"targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}]]], // No.25 重装光学撮影機フォーカス・フォース
  "9858:v1": [2819876767,259773325,[["誘発効果（強制）",[2,3,4],{"targets":false,"location":"フィールド","conditions":[["処理時","自身が裏側表示の場合","スタンバイフェイズの効果処理前に裏側表示になっても、素材を取り除くことができる。"]]}],["攻撃制限",[7]],["永続効果",[11]]]], // No.30 破滅のアシッド・ゴーレム
  "10173:v1": [3563287913,2071153652,[["起動効果",[0,2,3,4,5,6,8],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["処理時","対象が表側表示","対象が相手の場に表側表示で存在しなければ、ダメージも攻撃力の上昇も適用しない。"]]}]]], // No.33 先史遺産－超兵器マシュ＝マック
  "10973:v1": [2892997360,3649853179,[["誘発即時効果",["相手フィールド上の表側表示モンスター１体の攻撃力をターン終了時まで０にする効果は誘発即時効果。",3,4,5,6,0,12,13],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","damageStep":"12","location":"フィールド"}],["起動効果",["相手フィールド上の元々の攻撃力と異なる攻撃力を持つモンスター１体を破壊する効果は起動効果。",8,9,10,14],{"targets":true,"cost":"自分フィールド上の「先史遺産」と名のついたモンスター１体をリリースして","location":"フィールド","conditions":[["発動時・処理時","対象の攻撃力が元々と異なる","効果処理時に対象のモンスターの攻撃力が元々の攻撃力と同じになった場合、破壊する処理は行わない。"]]}]]], // No.36 先史遺産－超機関フォーク＝ヒューク
  "9575:v2": [2084781404,2910884707,[["誘発効果（任意）",[2],{"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false}],["誘発効果（強制）",[5,6],{"location":"フィールド","targets":false}]]], // No.39 希望皇ホープ
  "10781:v1": [1447069524,1999209972,[["起動効果",[0,2,13,14],{"cost":"このカードのエクシーズ素材を１つ取り除き","targets":"varies","location":"フィールド"}],["選択する効果",[3,4],{"targets":false}],["選択する効果",[5,7],{"targets":true,"conditions":[["発動時・処理時","対象が表側表示","効果処理時に対象のモンスターが裏側表示になった場合、コントロールを得ることはできない。"]]}],["選択する効果",[8,9,10,11,12],{"targets":false}]]], // No.46 神影龍ドラッグルーオン
  "10129:v1": [4008713911,1688418126,[["起動効果",["墓地送りとダメージは同時。トークンの消滅や《マクロコスモス》による除外などで墓地に届かなければダメージは与えない。","攻撃したターンは発動できない。発動を無効にされた場合は攻撃でき、効果だけを無効にされた場合は攻撃できない。"],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["発動時のみ","攻撃力の比較","発動時、このカードの攻撃力以下の相手の表側モンスターを選ぶ。処理前に対象の攻撃力が上回るか裏側表示になっても墓地へ送る。"]]}]]], // No.50 ブラック・コーン号
  "11122:v1": [60730181,1043662595,[["起動効果",[3,5,6,0,13],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["永続効果",[7,8]],["永続効果",[9,10,11,12]],["分類されない効果：存在できる枚数",["《スキルドレイン》で場の１体の効果が無効でも、手札の同名カードには自身の枚数制限が適用される。","この枚数制限には、当時の《武神－ヤマト》《武神－ミカヅチ》と同じ分類を採用している。"]]]], // No.52 ダイヤモンド・クラブ・キング
  "9853:v1": [761312713,3604244184,[["起動効果",["相手フィールド上の表側表示モンスター１体を破壊し、そのモンスターの元々の攻撃力分のダメージを相手に与える効果は起動効果。",3,4,5,6,7,8,9,11],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["処理時","対象の表示形式","効果処理時に対象のモンスターが裏側表示になった場合でも破壊し、ダメージを与える。"]]}]]], // No.61 ヴォルカザウルス
  "11069:v1": [2493891366,1850470369,[["誘発即時効果",[0,3,4,5,6],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","damageStep":"3","location":"フィールド"}],["誘発効果（任意）",[12,13,14,"エクシーズ召喚時に《銀河眼の光子竜》を素材としていなかった場合でも、後から素材にしていれば発動できる。",16,"効果の発動時のみチェーンブロックを作り、特殊召喚する際にはチェーンブロックを作らない。",18,"特殊召喚するまでに自身が墓地・除外状態から別の場所へ移動した場合、特殊召喚されない。",20],{"targets":false,"location":"墓地または除外状態"}],["永続効果",[7,8,9,10,11]]]], // No.62 銀河眼の光子竜皇
  "10657:v1": [2066760711,326131774,[["起動効果",[0,2,3,15,16],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド"}],["永続効果",[4,5,6,7,8,18,19]],["破壊の身代わり",[9,10,11,12,13,14]]]], // No.66 覇鍵甲虫マスター・キー・ビートル
  "10323:v1": [2412887715,1864078840,[["誘発効果（強制）",[0,1,2,3,4,5,6],{"damageStep":true,"targets":false,"location":"フィールド"}],["起動効果",["他のエクシーズモンスター１体のカード名と効果を得る効果は起動効果。",8,9,10,12,13,14,15],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象が表側表示","効果処理時に対象のモンスターがフィールドを離れた場合や裏側表示になった場合、効果は適用されない。"]]}]]], // No.69 紋章神コート・オブ・アームズ
  "10706:v1": [2794650417,2682451325,[["誘発即時効果",[0,2,3,4,5,6,"破壊するカードは効果処理時に選ぶ。",8,9,10,11,12,"自身を対象とする効果に対して発動するが、この効果自体は対象を取らない。追加で破壊するカードは効果処理時に選ぶ。"],{"targets":false,"damageStep":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // No.74 マジカル・クラウン－ミッシング・ソード
  "11118:v1": [3990739281,1793989636,[["起動効果",[2,3,4,5,6],{"targets":false,"location":"フィールド"}],["永続効果",[0,1]],["誘発効果（任意）",[7,8,9,10,11,12,13,14,15,16,17],{"targets":true,"location":"墓地","timing":"時の任意","damageStep":true}]]], // No.79 BK 新星のカイザー
  "11020:v1": [3531370580,2343762975,[["永続効果",[0,1,2,3]],["起動効果",[4,6,7,8,9,10],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // No.82 ハートランドラコ
  "10707:v1": [1290295408,776649152,[["永続効果",[0,1]],["起動効果",[2,4,5,6,7,8,9],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["効果処理",["ライフポイントを半分にするのはサイコロを振った後の効果処理。"]],["効果処理",["出た目に対応する処理を行う。この処理のために新たなチェーンブロックは作らない。"]],["効果処理",["出た目に対応する処理を行う。この処理のために新たなチェーンブロックは作らない。"]],["効果処理",["サイコロの目が出た後、効果処理時にカードを選ぶ。発動時には選ばない。"]],["効果処理",["サイコロの目が出た後、効果処理時にカードを選ぶ。発動時には選ばない。"]],["効果処理",["出た目に対応する処理を行う。この処理のために新たなチェーンブロックは作らない。"]]]], // No.85 クレイジー・ボックス
  "10307:v1": [751451055,3441105241,[["起動効果",[0,1,10,11],{"targets":false,"location":"フィールド"}],["選択する効果",[3,4,5,6],{"cost":"このカードのエクシーズ素材を３つ取り除く","targets":false}],["選択する効果",[7,8,9],{"cost":"このカードのエクシーズ素材を５つ取り除く","targets":false}]]], // No.91 サンダー・スパーク・ドラゴン
  "10933:v1": [3761461241,3319758713,[["起動効果",["相手フィールド上の特殊召喚された表側攻撃表示モンスター１体をエクシーズ素材にする効果は起動効果。",1,3,4,5,6,7,8],{"targets":true,"cost":"このカードのエクシーズ素材を２つ取り除き","location":"フィールド","conditions":[["発動時のみ","対象が攻撃表示","効果処理時に対象のモンスターが守備表示や裏側表示になった場合でも、エクシーズ素材にする。"]]}],["永続効果",[9,10,11,12,13]]]], // No.101 S・H・Ark Knight
  "11071:v1": [3340747169,3555588203,[["誘発即時効果",["元々の攻撃力と異なる攻撃力を持つ相手フィールド上の表側攻撃表示モンスター１体を破壊し、デッキから１枚ドローする効果は誘発即時効果。",2,3,5,6,8],{"targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["発動時のみ","攻撃力が元々と異なる","効果処理時に対象のモンスターの攻撃力が元々の数値に戻っていた場合でも、破壊する。"]]}]]], // No.103 神葬零嬢ラグナ・ゼロ
  "10532:v1": [3363968930,965191986,[["誘発即時効果",[0,1,2,6,7,8,9,10,11,12,13,14,15],{"targets":false,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // No.105 BK 流星のセスタス
  "10457:v1": [3915609471,686200812,[["誘発即時効果",[0,1,2,3,4,5,6,7,8,9,10,11,12],{"targets":true,"cost":"このカードのエクシーズ素材を２つ取り除き","location":"フィールド"}]]], // No.106 巨岩掌ジャイアント・ハンド
  "10525:v1": [1759579483,3476776942,[["誘発効果（任意）",["自分のバトルフェイズのスタートステップに１度だけ発動できる。","後から出たモンスターには無効化を適用しない。適用済みのモンスターはターンをまたいでも表側でいる限り無効。","この効果の解決後に相手が効果を発動すると、ダメステ中も攻撃力が累積して上がる。攻撃は最大２回。この効果にチェーンされた時点では追加攻撃を得ない。"],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド","conditions":[["処理時","表側のモンスター","効果処理時に表側表示の他のモンスターに無効化と攻守変更を適用する。"]]}]]], // No.107 銀河眼の時空竜
  "10890:v1": [1194874866,63970585,[["名称ターン1",[10,11,12]],["誘発効果（任意）",[0,1,2,3],{"targets":true,"location":"手札","conditions":[["処理時","対象の所在","効果処理時に対象のモンスターがフィールドを離れていた場合、装備できず、手札の自身は墓地へ送られる。"]]}],["誘発効果（任意）",["相手モンスターの直接攻撃宣言時に発動できる、墓地で発動する誘発効果。",7,8,9],{"targets":false,"location":"墓地"}]]], // 虹クリボー
  "7733:v2": [3964151348,2373941220,[["永続効果",[1,2]],["誘発効果（任意）",[4,5],{"targets":true,"damageStep":"4","location":"フィールド"}]]], // ニトロ・ウォリアー
  "5484:v3": [4114924075,504026680,[["誘発効果（強制）",[1,3,4],{"targets":true,"location":"墓地","damageStep":"6"}]]], // ニュードリュア
  "9903:v1": [827092920,1736810702,[["誘発効果（任意）",[1,2],{"timing":"時の任意","targets":false,"location":"フィールド"}],["誘発効果（任意）",[3,4,5,6,7,8],{"timing":"時の任意","damageStep":true,"targets":false,"location":"フィールド"}]]], // 忍者マスター HANZO
  "9949:v1": [59827698,837637190,[["カードの発動",[0,2,3,4,5,6,8,9,10,11,12,13],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の表示形式","効果処理時に対象のモンスターが裏側表示になっていても、墓地へ送る処理を行う。"]]}]]], // 忍法 超変化の術
  "6044:v2": [3323037005,305431497,[["分類されない効果：融合素材の代用",["融合召喚するモンスターにカード名が記された融合素材１体の代わりにできる。",2,3]],["起動効果",["コストとしてこのカードを手札から墓地へ捨て、自分のデッキから《融合》１枚を手札に加える。"],{"location":"手札","cost":"このカードを手札から墓地へ捨てる","targets":false}]]], // 沼地の魔神王
  "10064:v1": [2511317214,530989694,[["誘発効果（強制）",[0,"自身以外のフィールド上の表側表示カード全ての効果を無効にする。",2,3,4,5,6,7,8,9,"魔法・罠カードも無効化されるが、この効果の発動にチェーンして発動した《奈落の落とし穴》などの効果は無効にならない。"],{"targets":false,"location":"フィールド"}],["起動効果",[11,14,15,16,17,18,"相手のエクシーズ素材を１つ取り除いた場合、攻撃できる回数は１回までとなる。",20,21],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 超銀河眼の光子龍
  "6770:v2": [11965698,2291790723,[["誘発効果（任意）",[2,3,5,6,7],{"targets":false,"location":"フィールド","damageStep":"1"}]]], // N・グラン・モール
  "7178:v2": [2231757679,1670355640,[["誘発即時効果",[2,3,4,6,7,8],{"targets":false,"location":"墓地","cost":"このカードをゲームから除外して"}]]], // ネクロ・ガードナー
  "10189:v1": [1762768449,1591240756,[["カードの発動",[0,1,2,3,4],{"targets":true,"cost":"自分の墓地の魔法使い族モンスター１体をゲームから除外し、このカード以外の手札の「魔導書」と名のついた魔法カード１枚を相手に見せて","location":"魔法＆罠ゾーン","conditions":[["処理時","墓地の対象","効果処理時に対象のモンスターが墓地に存在しなくなった場合、特殊召喚できない。"]]}],["効果の適用",[6,7,8],{"chain":false}],["名称ターン1",[10,11]]]], // ネクロの魔導書
  "10442:v1": [3812620208,1876765713,[["起動効果",[0,2,3,4,5,6,7,9,10],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["回数制限",[12,13]]]], // 熱血指導王ジャイアントレーナー
  "10444:v1": [998680452,296084042,[["起動効果",[0,1,2,3,4,5],{"targets":true,"location":"フィールド"}],["名称ターン1",[7,8]]]], // 熱血獣士ウルフバーク
  "8347:v2": [3884949082,1428391634,[["効果の適用",[1,2,3],{"chain":false}],["効果の適用",["このカードのコントローラーは、自分フィールドのサイキック族モンスターの効果を発動するためにライフポイントを払う場合、その支払いの代わりにこのカードにサイコカウンターを1つ置くことができる。",6],{"chain":false}],["効果処理",[8,9],{"chain":false}]]], // 脳開発研究所
  "5700:v1": [334973117,1209987294,[["召喚条件",[1,2]],["永続効果",["相手フィールドのモンスターに1回ずつ攻撃できる。何体に攻撃するかは任意。",5]],["永続効果",["自分のエンドフェイズごとに1度、このカードの攻撃力が500下がる。"]]]], // バーサーク・デッド・ドラゴン
  "10498:v1": [3101968278,972078950,[["誘発効果（強制）",[0,1,2,3],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[4,5,6,7,8,9,10,11],{"targets":true,"timing":"時の任意","damageStep":true,"location":"墓地"}]]], // BK グラスジョー
  "10531:v1": [260905207,3792299809,[["永続効果",[0,1,2,3,4,5,6,7]],["誘発効果（強制）",[8,9,10,11,"戦闘破壊の身代わりとしてエクシーズ素材を取り除いた場合は、[DS表④ダメージ計算後]に発動する。",13,14,15,16],{"damageStep":true,"targets":false,"location":"フィールド"}]]], // BK 拘束蛮兵リードブロー
  "10500:v1": [1261244567,2715727234,[["誘発効果（任意）",[0,1,2,4,5,6,7],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // BK スイッチヒッター
  "10499:v1": [3542454405,4032697259,[["分類されない効果：召喚ルール",[0,1,2,3,4,5,6],{"chain":false}]]], // BK スパー
  "10497:v1": [572708158,3113386912,[["誘発効果（任意）",[2],{"damageStep":false,"targets":false,"location":"フィールド","timing":"時の任意"}],["永続効果",[4,5,6,7,8,9,10]]]], // BK ヘッドギア
  "10791:v1": [1244626689,333288817,[["カードの発動",[0,1,2,3,4,5,6,7],{"targets":true,"cost":"デッキの一番上のカードを墓地へ送って","location":"魔法＆罠ゾーン"}],["名称ターン1",[9,10,11]]]], // バーニングナックル・スピリッツ
  "7674:v2": [3125412345,570594776,[["召喚条件",["儀式召喚に使用する儀式魔法を示す記述。モンスター効果の発動としては扱わない。"]],["誘発即時効果",["相手がモンスターの効果を発動した時、または相手が魔法・罠カードを発動した時に、モンスターゾーンで直接チェーンして発動できる誘発即時効果。その発動を無効にして破壊する。",2,4,5,7,8],{"targets":false,"damageStep":true,"cost":"手札から天使族モンスター１体を墓地へ送って","location":"フィールド"}]]], // 神光の宣告者
  "7673:v1": [229649839,1258415028,[["誘発即時効果",["相手がモンスターの効果を発動した時に、手札で直接チェーンして発動できる誘発即時効果。その発動を無効にして破壊する。",3,5],{"targets":false,"damageStep":true,"cost":"このカードと天使族モンスター１体を手札から墓地へ送って","location":"手札"}]]], // 朱光の宣告者
  "6479:v1": [3364932744,3923570190,[["誘発効果（任意）",[1,"デッキに特殊召喚できる《ハイドロゲドン》がいない場合は発動できない。",4,5],{"location":"フィールド","damageStep":"6","targets":false}]]], // ハイドロゲドン
  "10277:v1": [802473726,158284663,[["カードの発動",[0,1,2,3,4,5,6,7,8,9,10],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象の２体が墓地","処理時に対象の一方が墓地を離れている場合、残る１体も特殊召喚しない。"]]}]]], // 高等紋章術
  "5352:v1": [4163457272,2668653043,[["カードの発動",[1,3,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 墓穴の道連れ
  "5517:v1": [979005530,3445323977,[["誘発効果（任意）",[2,3,5,6],{"targets":true,"location":"フィールド"}]]], // 墓守の暗殺者
  "9282:v1": [3459107381,737125329,[["誘発効果（強制）",["このカードが自分フィールドから自分の墓地へ送られた時に、墓地で必ず発動する誘発効果。",2,3,"戦闘で破壊されて墓地へ送られた場合は、[DS表⑥ダメージステップ終了時]に発動する。"],{"targets":false,"location":"墓地","damageStep":true}]]], // 墓守の召喚師
  "7106:v2": [797105485,163112216,[["起動効果",[2,3,4],{"targets":false,"location":"手札","cost":"このカードを手札から墓地へ捨てて"}]]], // 墓守の司令官
  "5509:v2": [1533187616,1194393393,[["誘発効果（強制）",["リバースした場合に、モンスターゾーンで必ず発動する誘発効果。",2,3,5,6],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 墓守の偵察者
  "8639:v2": [2432287359,3811768308,[["起動効果",[2,3],{"targets":true,"location":"フィールド","cost":"このカード以外の自分フィールド上に表側表示で存在する「墓守の」と名のついたモンスター１体をリリースして"}]]], // 墓守の末裔
  "10520:v1": [140951291,3504138150,[["起動効果",[0,"手札・墓地のモンスターを合計２体除外するのがコスト。自身が手札・墓地のどちらにあるかで発動場所が決まる。"],{"location":"手札または墓地","cost":"自分の手札・墓地からこのカード以外のドラゴン族または水属性のモンスターを合計２体除外して","targets":false}],["誘発効果（強制）",["特殊召喚されている自身が相手のエンドフェイズにフィールドで発動する。自身の効果以外で特殊召喚した場合も発動する。"],{"location":"フィールド","targets":false}],["起動効果",[3,4],{"location":"手札","cost":"このカードと水属性モンスター１体を手札から墓地へ捨てる","targets":false}],["誘発効果（任意）",["表側で除外された場合に発動できる。発動コストで除外された場合も、現在のチェーンの処理後に発動できる。"],{"location":"除外状態","damageStep":true,"targets":false}],["名称ターン1",["同名カード全体で、４つの効果のうち１ターンに１つだけ使用できる。発動を無効にされた場合も使用した扱いになる。"]]]], // 瀑征竜－タイダル
  "7479:v2": [146654709,1075126167,[["カードの発動",["対象を取らない通常罠。",2,4],{"targets":false,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","手札の枚数","効果処理時に自分の手札が１枚だけの場合は、その１枚を捨てて処理を完了する。"]]}]]], // 罰則金
  "8969:v1": [2545321978,796624289,[["召喚条件",[1]],["起動効果",[3,4],{"targets":true,"location":"フィールド"}],["永続効果",[6]]]], // 波動竜騎士 ドラゴエクィテス
  "11084:v1": [506570774,1895327610,[["誘発効果（任意）",["シンクロ召喚に成功した時、レベル１～３のいずれかを宣言して発動できる誘発効果。",1,2,3,4,5,6,7,8],{"targets":false,"timing":"時の任意","location":"フィールド"}],["回数制限",[9,10,11]]]], // 波動竜フォノン・ドラゴン
  "8617:v2": [2589292067,2941986357,[["誘発効果（任意）",[1,3,4,5,6,8,9],{"location":"手札","targets":false,"conditions":[["処理時","自身を特殊召喚できるか","処理前にこのカードが手札を離れ、特殊召喚できない場合、バトルフェイズも終了しない。"]]}]]], // バトルフェーダー
  "10332:v1": [1294624117,3148874585,[["起動効果",[1,2,3,4,5],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // バハムート・シャーク
  "6978:v2": [749851034,2165130235,[["起動効果",[2,3,4,7,8],{"targets":true,"location":"手札","cost":"このカードを手札から墓地へ捨てて","conditions":[["発動時・処理時","対象の種族・表示形式","効果処理時に、対象のモンスターが裏側守備表示になっている場合や、戦士族・魔法使い族以外の種族になっている場合は、コントロールを得ない。"]]}]]], // パペット・プラント
  "7903:v2": [559526259,2409389672,[["カードの発動",[1],{"targets":true,"cost":"自分の墓地の植物族モンスター１体をゲームから除外して","location":"魔法＆罠ゾーン"}],["効果の適用",[3]],["コントロールの変更",[4]]]], // 薔薇の刻印
  "9084:v1": [2287825255,4085313794,[["分類されない効果：召喚ルール",[1,2,3],{"chain":false}],["分類されない効果：効果ダメージの防止",[5,6,7],{"chain":false}]]], // パワー・ジャイアント
  "8137:v3": [1040508783,496762848,[["起動効果",[1,2],{"targets":false,"location":"フィールド"}],["永続効果",[4,5]]]], // パワー・ツール・ドラゴン
  "7187:v1": [3821403107,3298446664,[["カードの発動",[1,2,4,5],{"cost":"ライフポイントを半分払って","targets":false,"location":"魔法＆罠ゾーン"}]]], // ヒーローアライブ
  "7637:v2": [831928581,829902853,[["カードの発動",[1,"破壊できる相手モンスターがいない場合でも発動できる。",5,6],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象への処理","効果処理時に対象のモンスターを手札に加える。対象が墓地から離れている場合は、手札に加える処理も破壊する処理も行わない。"]]}]]], // ヒーロー・ブラスト
  "10384:v1": [1368658911,769366470,[["誘発効果（任意）",[1,2,[6,7]],{"damageStep":false,"targets":false,"location":"フィールド"}],["起動効果",[4,5,[6,7]],{"targets":true,"cost":"自分フィールド上に表側表示で存在する「炎舞」と名のついた魔法・罠カード２枚を墓地へ送って","location":"フィールド"}]]], // 微炎星－リュウシシン
  "7868:v3": [694272626,85583394,[["カードの発動",[1,2,4],{"cost":"自分のデッキの上からカードを３枚墓地へ送って","targets":false,"location":"魔法＆罠ゾーン"}]]], // 光の援軍
  "5669:v2": [3491588222,2552572859,[["効果の適用",[1,3],{"targets":true,"activation":true}],["効果の適用",[4,5],{"chain":false}],["効果処理",["ダメージステップでも適用される。",8],{"chain":false}]]], // ビッグバン・シュート
  "5380:v3": [1673539782,4274269222,[["召喚条件",["この制限は効果として扱わない。"]],["誘発効果（強制）",[8,9,10],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["このカードの戦闘で相手に戦闘ダメージを与えた場合、ダメージ計算後にモンスターゾーンで必ず発動する誘発効果。[DS表④ダメージ計算後]",4,5],{"targets":false,"location":"フィールド","damageStep":"4"}]]], // 火之迦具土
  "10188:v1": [3138938846,1668402383,[["カードの発動",[0,1,2],{"targets":true,"length":76,"location":"魔法＆罠ゾーン"}],["効果の発動",[3,4,5,7,8],{"chain":true,"targets":false,"damageStep":"6","location":"フィールド"}],["名称ターン1",[10,11]]]], // ヒュグロの魔導書
  "7970:v2": [2005798872,2391341397,[["起動効果",["1ターンに1度、このカード以外の自分フィールドの表側表示カードを1枚以上、任意の枚数だけ対象に取る。",2,4,5,8,9,10],{"targets":true,"location":"フィールド","conditions":[["処理時","自身の表示形式","処理時にこのカードが表側表示で存在しない場合も、対象のカードを戻す処理は行う。"]]}]]], // 氷結界の虎王ドゥローレン
  "8262:v2": [4221655999,1483286451,[["起動効果",[1,2],{"targets":true,"cost":"手札を２枚まで墓地へ捨て","location":"フィールド","conditions":[["処理時","対象の所在","効果処理時に対象のカードを破壊する。2枚のうち1枚がフィールドを離れていても、残った対象は破壊する。"]]}]]], // 氷結界の龍 グングニール
  "8732:v2": [3933259400,2953689140,[["誘発効果（任意）",[1,"どの場所から何を除外するかは効果処理時に決める。相手の手札・フィールド・墓地からそれぞれ1枚まで選び、選んだカードを同時に除外する。手札からはランダムに選ぶ。",4],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // 氷結界の龍 トリシューラ
  "7548:v2": [2685698216,3241753670,[["起動効果",[2,3,4,6,7,8,9],{"location":"フィールド","cost":"手札を任意の枚数墓地へ捨て","targets":true}]]], // 氷結界の龍 ブリューナク
  "9216:v1": [1438636729,2894011236,[["永続効果",[1]],["誘発効果（任意）",[3,"効果処理時にも自分フィールドにモンスターがいなければ、このカードを表側守備表示で特殊召喚する。",5],{"location":"墓地","damageStep":"6","cost":"手札を１枚捨てる","targets":false}]]], // 氷結のフィッツジェラルド
  "6114:v3": [2983897277,3420461486,[["誘発効果（任意）",[1,2,3],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // 氷帝メビウス
  "10257:v1": [485132406,857368091,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"],{"chain":false}],["特殊召喚の手順",[4],{"chain":false}],["誘発効果（強制）",[7,8,9,10,11],{"targets":false,"damageStep":true,"chain":true,"location":"モンスターゾーン"}],["分類されない効果：バトルフェイズのスキップ",[14,15,16,17,18],{"chain":false}]]], // 氷霊神ムーラングレイス
  "10171:v1": [3977806609,4043077768,[["起動効果",[0,1,2,4,5,6,7,8,9,10,12,13],{"targets":false,"cost":"このカードのエクシーズ素材を２つ取り除いて","location":"フィールド"}]]], // Ｈ－Ｃ エクスカリバー
  "10230:v1": [2235241946,1915456985,[["分類されない効果：素材による効果付与",[0,1,2,3,4]],["誘発効果（強制）",[5,6,7,8,9,10,11],{"targets":false,"location":"フィールド"}]]], // H・C エクストラ・ソード
  "7351:v1": [1515376729,2170825955,[["起動効果",["1ターンに1度、自分の墓地の効果モンスター1体を対象に取る。",2,3,4,5],{"targets":true,"location":"フィールド"}],["永続効果",["このカードの戦闘で相手に与える戦闘ダメージは0になる。",8]]]], // ファントム・オブ・カオス
  "10460:v1": [229580725,1417080915,[["起動効果",[0,1,2,4,6,7,8,9],{"targets":false,"location":"墓地","cost":"手札の水属性モンスター１体を捨てて"}],["名称ターン1",[11,12]]]], // フィッシュボーグ－アーチャー
  "8318:v2": [478987943,2089293171,[["起動効果",[1,2],{"location":"墓地","cost":"手札を１枚捨てて","targets":false}],["素材の制限",[4,5]]]], // フィッシュボーグ－ガンナー
  "6161:v1": [3555796283,408540104,[["カードの発動",["発動時に除外するカードは指定せず、効果処理時に自分のデッキからカード１枚を選んで表側で除外する。",2,4],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 封印の黄金櫃
  "9123:v1": [2299286530,505796630,[["効果の発動",[1,2],{"targets":true,"chain":true,"location":"フィールドゾーン"}],["効果の発動",[4,5],{"location":"墓地","chain":true,"damageStep":true,"targets":true}]]], // 風雲カラクリ城
  "7117:v3": [4220217123,1687303893,[["誘発効果（強制）",[1,2],{"targets":true,"location":"フィールド"}]]], // 風帝ライザー
  "8444:v2": [2316777451,1151161321,[["永続効果",["このカードの攻撃力・守備力は、それぞれこのカードのレベル×300になる。"]],["誘発効果（強制）",["自分のスタンバイフェイズごとに1度、必ず発動する誘発効果。最大レベルは12。"],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",["このカードが召喚に成功した時に任意に発動できる。",6,7],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // フォーチュンレディ・ウインディー
  "8301:v2": [1595980363,1833899606,[["永続効果",["このカードの攻撃力・守備力は、それぞれこのカードのレベル×200になる。"]],["誘発効果（強制）",["自分のスタンバイフェイズごとに1度、必ず発動する誘発効果。最大レベルは12。",4],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[6,7,"ただし、チェーン2以降の効果でフィールドを離れた後に別のチェーンの処理が続くなど、フィールドを離れた後に別の処理が行われた場合は、発動のタイミングを逃す。"],{"timing":"時の任意","damageStep":true,"targets":false,"location":"移動先"}]]], // フォーチュンレディ・ライティー
  "9118:v1": [1743772668,2345893067,[["誘発効果（任意）",[3,1],{"targets":false,"location":"フィールド","timing":"時の任意"}],["誘発即時効果",[5,6],{"location":"フィールド","targets":false,"conditions":[["処理時","使用できるシンクロ素材","予定した他の素材が場を離れても、このカードを含む別の組み合わせでシンクロ召喚できる。"]]}]]], // フォーミュラ・シンクロン
  "7405:v1": [3789834868,2476255100,[["永続効果",[1,2,3,4]],["誘発効果（強制）",["リバースした場合に、モンスターゾーンで必ず発動する誘発効果。"],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // フォッシル・ダイナ パキケファロ
  "9971:v1": [2925872223,810553185,[["発動条件",[7,8,9],{"length":46}],["カードの発動",[0,2,3,4,5,10],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // フォトン・サンクチュアリ
  "10066:v1": [3233721285,1928080686,[["誘発即時効果",[0,3,4,5,6,7,8,9,11,12],{"targets":false,"damageStep":true,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // フォトン・ストリーク・バウンサー
  "9882:v1": [2292376844,4124180346,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[0,1,2,3,4],{"chain":false}],["永続効果",[5,6,7,8]]]], // フォトン・スラッシャー
  "10067:v1": [2028209325,567844051,[["起動効果",["フィールド上の守備表示モンスター１体を表側攻撃表示にし、攻撃力を600ダウンする効果は起動効果。",2,3,4,6,7,9,10],{"targets":true,"cost":"このカードのエクシーズ素材を１つ取り除き","location":"フィールド","conditions":[["処理時","対象の表示形式","効果処理時に対象のモンスターが攻撃表示になっていた場合、表示形式を変更できないため、攻撃力もダウンしない。"]]}]]], // フォトン・バタフライ・アサシン
  "5131:v3": [2801699501,240002514,[["カードの発動",[1,2,"リリースした時点のフィールドでのレベルを基準に、レベルが1つ高い昆虫族モンスター1体を効果処理時にデッキから選んで特殊召喚する。",5,6],{"targets":false,"cost":"自分フィールド上のモンスター１体をリリースして","location":"魔法＆罠ゾーン"}]]], // 孵化
  "10912:v1": [2019354679,696487449,[["誘発効果（任意）",[0,2,3],{"targets":false,"location":"手札","damageStep":false}],["誘発効果（任意）",[5,6,7,8,9,10],{"targets":false,"location":"フィールド"}],["分類されない効果：存在できる枚数",[12]]]], // 武神－アラスダ
  "11053:v1": [1338327099,3062662871,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[0,1,2],{"chain":false}],["誘発効果（任意）",[3,"墓地で発動する効果。",5,6,7,8,9,10],{"targets":false,"location":"墓地","damageStep":true,"conditions":[["処理時","自分が手札を捨てたか","処理時に自分の手札が０枚で捨てられない場合、相手も手札を捨てない。"]]}],["分類されない効果：存在できる枚数",[12]]]], // 武神－ヒルメ
  "10753:v1": [178755808,39839251,[["誘発効果（任意）",[0,2,3,5],{"targets":false,"location":"手札","timing":"時の任意","damageStep":true}],["誘発効果（任意）",[6,7,8,9,10],{"targets":false,"location":"フィールド"}],["分類されない効果：存在できる枚数",[12]]]], // 武神－ミカヅチ
  "10619:v1": [884503912,3694007800,[["誘発効果（任意）",[0,1,2,3,4,5,6],{"targets":false,"location":"フィールド"}],["分類されない効果：存在できる枚数",[8]]]], // 武神－ヤマト
  "11081:v1": [1956763856,2165437045,[["分類されない効果：存在できる枚数",[12]],["誘発即時効果",[0,2,3,4,5,8,9,10],{"targets":true,"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}],["効果処理",[6]],["効果処理",[7]]]], // 武神姫－アマテラス
  "10756:v1": [652089613,3519053912,[["起動効果",[0,1,2,3,4,5,6,7],{"targets":true,"location":"墓地","cost":"このカードをゲームから除外し"}]]], // 武神器－イクタ
  "10916:v1": [663921859,1366158740,[["誘発即時効果",[0,1,2,3,4,5],{"targets":true,"location":"墓地","damageStep":false,"cost":"このカードをゲームから除外し"}],["名称ターン1",[7]]]], // 武神器－サグサ
  "10757:v1": [1010712979,138829900,[["起動効果",[0,1,2,3,4],{"targets":true,"location":"墓地","cost":"このカードをゲームから除外して"}],["名称ターン1",[6]]]], // 武神器－ハチ
  "10623:v1": [874058601,1310739424,[["誘発即時効果",[0,1,2,4,5,6,7,8,9,10,11,12],{"targets":false,"location":"手札","damageStep":"3","cost":"このカードを手札から墓地へ送って"}]]], // 武神器－ハバキリ
  "10621:v1": [1691674246,3827565454,[["誘発即時効果",[0,1,3,4,5,6,7,8,9],{"targets":false,"location":"墓地","damageStep":true,"cost":"このカードをゲームから除外して"}]]], // 武神器－ヘツカ
  "10620:v1": [188973029,1773388869,[["起動効果",[0,1,2,3,4],{"targets":true,"location":"墓地","cost":"このカードをゲームから除外して","conditions":[["発動時のみ","対象が表側表示","効果処理時に対象のカードが裏側表示になった場合でも、破壊する。"]]}],["名称ターン1",[7]]]], // 武神器－ムラクモ
  "10913:v1": [2430586053,3478890210,[["起動効果",[0,1,2,3,4,5],{"location":"手札","cost":"このカードを手札から墓地へ送って","targets":false}],["名称ターン1",[7]]]], // 武神器－ヤサカニ
  "10666:v1": [826548865,1717681801,[["カードの発動",[0,1,2,3,5,6,7,8],{"targets":true,"location":"魔法＆罠ゾーン","conditions":[["処理時","対象への処理","効果処理時に対象のモンスターが１体でも特殊召喚できなくなった場合、２体とも特殊召喚されない。"]]}]]], // 武神降臨
  "10784:v1": [310005066,3645087511,[["誘発効果（強制）",[0,1,2,3,4,5],{"targets":false,"location":"フィールド"}],["永続効果",[6,7,8,9,10,11]],["存在できる枚数",[13,"2013年7月20日の回答が、この枚数制限まで永続効果に含めていたかは特定できない。"],{"pendingClassification":"2013年7月20日の回答が、この枚数制限まで永続効果に含めていたかは特定できない。"}]]], // 武神帝－カグツチ
  "10660:v1": [3651824084,457332696,[["永続効果",[0,1,2,3,4]],["起動効果",[5,7,8,9,10,11,12],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["分類されない効果：存在できる枚数",[14,"この枚数制限には、当時の《武神－ヤマト》《武神－ミカヅチ》と同じ分類を採用している。"]]]], // 武神帝－スサノヲ
  "10940:v1": [1544524631,3704794255,[["起動効果",[0,2,3,4,12,13,14],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}],["誘発効果（任意）",[5,6,7,8,9,11],{"targets":true,"damageStep":true,"location":"移動先","timing":"時の任意"}],["分類されない効果：存在できる枚数",[16,"この枚数制限には、当時の《武神－ヤマト》《武神－ミカヅチ》と同じ分類を採用している。"]]]], // 武神帝－ツクヨミ
  "11004:v1": [2722165585,3109967839,[["誘発効果（任意）",[0,1,2],{"targets":true,"location":"フィールド","timing":"時の任意"}],["永続効果",[3,4,5,6,7,8,9]]]], // 浮鵺城
  "8341:v2": [2875311449,282063110,[["効果の発動",[1],{"targets":true,"location":"フィールドゾーン","conditions":[["処理時","対象の表示形式","効果処理時に対象が裏側守備表示になっていても、表側で除外する。"]]}],["効果処理",[4,5]]]], // フューチャー・ヴィジョン
  "7904:v2": [455928772,2422903900,[["効果の発動",["このカードの効果以外でモンスターが召喚・特殊召喚された場合に必ず発動する。チェーンブロックを作り、対象を取らない。通常のセットや反転召喚では発動しない。",3,4,5,7,8,9,0],{"targets":false,"damageStep":true,"chain":true,"location":"フィールドゾーン"}],["効果の発動",[11,12],{"targets":true,"location":"フィールドゾーン"}]]], // ブラック・ガーデン
  "8036:v2": [1347849011,310665819,[["永続効果",["[DS表③ダメージ計算時]に、このカードは戦闘では破壊されず、その戦闘で自分が受ける戦闘ダメージは0になる。攻撃した場合も、攻撃された場合も適用する。"]],["誘発効果（任意）",["このカードがモンスターを攻撃した[DS表⑥ダメージステップ終了時]に任意に発動できる誘発効果。攻撃したモンスターに楔（くさび）カウンターを1つ置く。1体に置ける楔カウンターは1つまで。",4],{"targets":false,"location":"戦闘結果に応じた場所","damageStep":"6"}],["起動効果",[7,8],{"targets":false,"location":"フィールド","cost":"相手モンスターに乗っている楔カウンターを全て取り除く"}]]], // ＢＦ－アーマード・ウィング
  "8193:v2": [1258990063,2352005880,[["永続効果",[1]],["永続効果",["[DS表③ダメージ計算時]に、このカードの攻撃力が攻撃した守備表示モンスターの守備力を上回っていれば、その差の分だけ相手に戦闘ダメージを与える。"]]]], // ＢＦ－アームズ・ウィング
  "9437:v1": [2434959480,3998509487,[["誘発効果（強制）",["[DS表①ダメージステップ開始時]に、戦闘相手が表側表示で、その守備力がこのカードの攻撃力以下なら、モンスターゾーンで必ず発動する誘発効果。",2,4,5],{"targets":false,"location":"フィールド","damageStep":"1"}]]], // ＢＦ－空風のジン
  "8162:v2": [4148672658,1632588894,[["召喚条件",["これはモンスターの効果として扱わない。"]],["誘発効果（任意）",[3,4],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["処理時","自身が離れた場合","自身が裏側守備表示になった場合や場を離れた場合も、対象を自分の墓地から特殊召喚する。"]]}]]], // ＢＦ－極北のブリザード
  "8012:v2": [510194225,625953875,[["分類されない効果：召喚ルール",[1,"この方法で特殊召喚する際にチェーンブロックは作られない。"],{"chain":false}],["永続効果",["このカードが守備表示モンスターを攻撃し、このカードの攻撃力がそのモンスターの守備力を上回った場合、その差の分だけ相手に戦闘ダメージを与える。"]]]], // ＢＦ－黒槍のブラスト
  "8164:v2": [2357174248,1582349428,[["誘発即時効果",[2,3,5],{"targets":false,"location":"手札","damageStep":"13","cost":"このカードを手札から墓地へ送って"}]]], // ＢＦ－月影のカルート
  "8476:v2": [3216143875,4055792520,[["誘発効果（任意）",[1,2,4,5,8],{"targets":true,"location":"フィールド","timing":"時の任意","conditions":[["発動時・処理時","自身が場に表側表示","効果処理時にこのカードがモンスターゾーンに表側表示で存在しなければ、どの対象も破壊しない。"]]}],["永続効果",["相手ターンの[DS表③ダメージ計算時]に、自分の「ＢＦ」モンスターが初めて戦闘で破壊される場合、その破壊を防ぐ。適用する戦闘は選べない。",11]]]], // ＢＦ－孤高のシルバー・ウィンド
  "8163:v2": [3174956657,1480516542,[["誘発効果（任意）",["このカードが戦闘で相手モンスターを破壊し、墓地へ送ったダメージステップ終了時に、モンスターゾーンで任意に発動できる誘発効果。",2,3,5,6,7],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // ＢＦ－蒼炎のシュラ
  "8013:v2": [3252613721,234228427,[["分類されない効果：召喚ルール",[1,2],{"chain":false}],["起動効果",[4,7,"自分・相手の場に表側表示の「ＢＦ」がこのカード１体しかいなければ発動できない。"],{"targets":true,"location":"フィールド","conditions":[["処理時","他の「ＢＦ」の攻撃力合計","対象以外で自分・相手の場に表側表示で残る「ＢＦ」の攻撃力を合計する。"]]}]]], // BF－暁のシロッコ
  "8011:v2": [1797878823,3014033837,[["分類されない効果：召喚ルール",[2,4,5],{"chain":false}],["起動効果",["相手フィールドの表側表示モンスター1体を対象に取る。",8,9,10,11,0],{"targets":true,"location":"フィールド"}]]], // ＢＦ－疾風のゲイル
  "9244:v2": [3061435394,4254970418,[["起動効果",["このカード名の効果は、デュエル中に１度しか使用できない。","発動コストとして、自分フィールドの表側表示カード１枚を持ち主の手札に戻す。",3,4,6,7],{"targets":false,"location":"墓地","cost":"自分フィールド上に表側表示で存在するカード１枚を手札に戻して"}],["回数制限",["同名カード全体でデュエル中に１度だけ使用できる。発動を無効にされた場合も使用した扱いになる。"]]]], // BF－精鋭のゼピュロス
  "8296:v2": [4236043667,2875355707,[["永続効果",["表側表示のこのカードはシンクロ素材にできない。《ＢＦ－蒼炎のシュラ》の効果で特殊召喚した場合はこの効果が無効になるため、シンクロ素材にできる。"]],["起動効果",["発動時に、自分の墓地のチューナー以外の「ＢＦ」モンスター1体を対象に取る。",4,5,7,8],{"targets":true,"location":"墓地"}]]], // BF－大旆のヴァーユ
  "7898:v2": [1191064317,1027507506,[["誘発効果（任意）",["このカードのシンクロ召喚に成功した時に発動できる任意の誘発効果。このカードを含むフィールドのカードをすべて破壊する。"],{"targets":false,"location":"フィールド","timing":"時の任意"}],["起動効果",[3,4],{"targets":true,"cost":"自分の墓地の植物族モンスター１体をゲームから除外して","location":"フィールド"}]]], // ブラック・ローズ・ドラゴン
  "9979:v1": [3080593966,532397918,[["誘発効果（任意）",[0,1,2,3],{"timing":"時の任意","targets":false,"location":"フィールド"}]]], // ブリキンギョ
  "10856:v1": [3456215028,3894826631,[["特殊召喚の手順",[0,1,2],{"chain":false}],["永続効果",[3,4,5]],["永続効果",[13,14,15,16,17]],["起動効果",[6,9,10,11,12,18,19],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // FA－クリスタル・ゼロ・ランサー
  "10437:v2": [1308039150,242299854,[["カードの発動",[0,1,2,3,12,13,14],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}],["効果の発動",[5,6,7,8,9,10,11,15,16,12,13,14],{"targets":true,"chain":true,"cost":"このカードをゲームから除外し","location":"墓地"}]]], // ブレイクスルー・スキル
  "7086:v2": [2307183326,2024019496,[["効果の発動",[1,2,3],{"targets":true,"chain":true,"location":"魔法＆罠ゾーン"}]]], // ブレイズ・キャノン
  "7550:v2": [3952008451,1020446745,[["永続効果",["このカードが守備表示モンスターを攻撃し、このカードの攻撃力が相手モンスターの守備力を上回った場合、その差分を相手に戦闘ダメージとして与える。"]],["誘発効果（強制）",["このカードが相手に戦闘ダメージを与えた場合、[DS表④ダメージ計算後]にモンスターゾーンで必ず発動する誘発効果。このカードの攻撃力が３００アップする。",4],{"targets":false,"location":"フィールド","damageStep":"4"}]]], // フレムベル・ウルキサス
  "7959:v2": [955097336,1376222978,[["起動効果",["発動時にコストとして手札のこのカードを墓地へ送り、自分のモンスターゾーンの表側表示の炎属性モンスター1体を対象に取る。",2],{"targets":true,"location":"手札","cost":"このカードを手札から墓地へ送って"}]]], // フレムベル・ベビー
  "8328:v1": [1187934812,3036260550,[["誘発効果（任意）",["このカードが戦闘で相手モンスターを破壊し、墓地へ送ったダメージステップ終了時に、モンスターゾーンで任意に発動できる誘発効果。",2,3],{"targets":false,"location":"フィールド","damageStep":"6"}]]], // フレムベル・ヘルドッグ
  "8740:v1": [1934613436,3073379299,[["誘発効果（強制）",["このカードが戦闘でモンスターを破壊し墓地へ送った時、[DS表⑥ダメージステップ終了時]にモンスターゾーンで必ず発動する誘発効果。",2,3,4],{"targets":false,"location":"フィールド","damageStep":"6"}],["起動効果",[7,8,9],{"targets":false,"location":"墓地","cost":"このカードをゲームから除外する"}]]], // ヘルウェイ・パトロール
  "8738:v1": [2020446421,1795859629,[["誘発効果（強制）",["このカードが戦闘で破壊され墓地へ送られたダメージステップ終了時に、墓地で必ず発動する誘発効果。",2],{"targets":false,"location":"墓地","damageStep":"6"}]]], // ヘル・セキュリティ
  "8739:v1": [1690217800,450071250,[["誘発効果（任意）",[1,3],{"damageStep":"6","targets":false,"location":"フィールド"}]]], // ヘル・ツイン・コップ
  "9751:v1": [1082725827,138481378,[["召喚条件",["この制限は効果として扱わない。"]],["誘発効果（強制）",[8,9,10],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["このカードが召喚・リバースした時に、モンスターゾーンで必ず発動する誘発効果。",4,5],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 鳳凰
  "7078:v1": [3305346131,4170028155,[["誘発効果（任意）",["このカードの召喚・反転召喚・特殊召喚に成功した時、モンスターゾーンで発動できる任意の誘発効果。",2],{"location":"フィールド","damageStep":true,"targets":false,"timing":"時の任意"}],["分類されない効果：移動先の変更",[4,"チェーンブロックを作らず、ダメージステップでも適用できる。",6],{"chain":false}]]], // 宝玉獣 サファイア・ペガサス
  "7074:v2": [1759821895,1468000845,[["誘発効果（任意）",["このカードの特殊召喚に成功した時、モンスターゾーンで発動できる任意の誘発効果。",2],{"location":"フィールド","damageStep":true,"targets":false,"timing":"時の任意"}],["分類されない効果：移動先の変更",[4,"チェーンブロックを作らず、ダメージステップでも適用できる。",6],{"chain":false}]]], // 宝玉獣 ルビー・カーバンクル
  "6690:v1": [3477085428,539551327,[["永続効果",[2,3,5,6,8]]]], // 豊穣のアルテミス
  "6279:v3": [476279168,1505697623,[["カードの発動",[0,1,2,4,5,6,7,8,9,10,11],{"targets":true,"damageStep":false,"cost":"手札を１枚捨て","location":"魔法＆罠ゾーン"}]]], // 鳳翼の爆風
  "7981:v1": [3055797011,2526247380,[["起動効果",[2,3,5,6,8,9,"手札のこのカードを破壊する。"],{"location":"手札","cost":"手札にあるこのカードを相手に見せて","targets":false}]]], // 星見獣ガリス
  "10788:v1": [2853965841,499925106,[["誘発効果（強制）",[0,1,2,4,5,"効果処理時に存在するモンスターに適用される。",7,8,9],{"location":"墓地","damageStep":true,"targets":false}]]], // 焔紫竜ピュラリス
  "8972:v1": [1595042959,665993759,[["誘発効果（強制）",[1,2,"戦闘で破壊された場合は、[DS表⑥ダメージステップ終了時]に発動する。",4],{"damageStep":"6","targets":false,"location":"墓地または除外状態"}]]], // ボルテック・バイコーン
  "7701:v2": [1868764883,2290529442,[["起動効果",["発動時と効果処理時の両方で、自分フィールドに表側表示のチューナーが存在する必要がある。",2,3],{"location":"墓地","targets":false}]]], // ボルト・ヘッジホッグ
  "10237:v1": [1015318028,1235477344,[["誘発効果（任意）",[1,2,3,4,5],{"targets":true,"damageStep":true,"location":"墓地"}],["名称ターン1",[7]]]], // 水精鱗－アビスグンデ
  "10239:v1": [991315865,1630110503,[["誘発効果（任意）",[1,2,3,4,5,6],{"targets":true,"damageStep":true,"cost":"手札の水属性モンスター１体を墓地へ捨てて","location":"フィールド","timing":"時の任意"}],["名称ターン1",[8]]]], // 水精鱗－アビスタージ
  "10391:v1": [1554460631,1194672093,[["誘発効果（任意）",[2,8],{"location":"手札","damageStep":true,"targets":false}],["誘発効果（任意）",[5,6,8],{"targets":true,"damageStep":true,"location":"フィールド","timing":"時の任意"}],["名称ターン1",[9]]]], // 水精鱗－アビスディーネ
  "10409:v1": [2405217200,3919196058,[["誘発即時効果",[1,3],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}],["誘発効果（任意）",[6,7],{"targets":true,"timing":"時の任意","damageStep":true,"location":"墓地"}]]], // 水精鱗－アビストリーテ
  "10240:v1": [226602079,441713433,[["誘発効果（任意）",[3],{"targets":false,"timing":"時の任意","damageStep":true,"cost":"手札の水属性モンスター１体を墓地へ捨てて","location":"フィールド"}],["名称ターン1",[4]]]], // 水精鱗－アビスパイク
  "10238:v1": [2455097003,3007698102,[["誘発効果（任意）",[2,3,4],{"damageStep":true,"targets":false,"location":"墓地"}],["名称ターン1",[5]]]], // 水精鱗－アビスヒルデ
  "10236:v1": [3328939203,556400858,[["誘発効果（任意）",[2,3,4],{"damageStep":true,"targets":false,"location":"墓地"}],["名称ターン1",[5]]]], // 水精鱗－アビスリンデ
  "10511:v1": [1548021036,2464509001,[["起動効果",[1,2,3,4],{"targets":true,"location":"フィールド"}],["名称ターン1",[5]]]], // 水精鱗－オーケアビス
  "10268:v1": [1305579852,158911518,[["永続効果",[1]],["誘発即時効果",[3,5,6,7],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // 水精鱗－ガイオアビス
  "10471:v1": [703079390,1738480974,[["起動効果",[3],{"location":"手札","cost":"手札からこのカード以外の水属性モンスター１体を墓地へ捨てて","targets":false}],["誘発効果（強制）",[6,8],{"targets":false,"location":"フィールド"}],["名称ターン1",[7]]]], // 水精鱗－ディニクアビス
  "10242:v1": [282221047,1162152085,[["起動効果",["処理前に《昇霊術師 ジョウゲン》が出た場合、自身は手札に残る。"],{"location":"手札","cost":"手札からこのカード以外の水属性モンスター２体を墓地へ捨てて","targets":false}],["誘発効果（任意）",[6],{"targets":false,"location":"フィールド","timing":"時の任意"}],["起動効果",["自分メインフェイズ１に発動できる。先攻１ターン目など、バトルフェイズを行えないターンは発動できない。","この効果の処理時に自身が裏側表示でも、そのターンに再び表側表示になれば２回攻撃できる。"],{"cost":"このカード以外の自分フィールド上に表側攻撃表示で存在する水属性モンスター１体をリリースする","targets":false,"location":"フィールド"}]]], // 水精鱗－メガロアビス
  "10393:v1": [270036464,233625320,[["起動効果",[3],{"cost":"手札からこのカード以外の水属性モンスター３体を墓地へ捨てて","targets":false,"location":"手札"}],["誘発効果（任意）",[5,6],{"targets":true,"timing":"時の任意","location":"フィールド"}],["起動効果",[9],{"cost":"このカード以外の自分フィールド上に表側攻撃表示で存在する「水精鱗」と名のついたモンスター１体をリリースする","targets":false,"location":"フィールド"}],["名称ターン1",[10]]]], // 水精鱗－リードアビス
  "6147:v2": [1705263751,2061612985,[["カードの発動",[2,3,7,9,10],{"targets":false,"location":"魔法＆罠ゾーン","conditions":[["発動時","手札の枚数","自分の手札が０枚の場合は発動できない。相手の手札が０枚の場合も同様。"],["処理時","手札の枚数","自分の手札が０枚になっていても、相手の手札に宣言したカードが存在する場合、相手はその同名カードを全て墓地へ捨てる。\n相手の手札が０枚になっている場合、宣言したカードが存在しない扱いとなり、自分の手札が残っていればランダムに１枚捨てる。"]]}]]], // マインド・クラッシュ
  "8325:v3": [3244360926,170249029,[["誘発効果（任意）",[1,2,4,5,7],{"targets":true,"timing":"時の任意","damageStep":true,"location":"墓地"}]]], // マインフィールド
  "10647:v1": [1171727132,2540983647,[["誘発効果（任意）",[1,2,3],{"timing":"時の任意","damageStep":true,"targets":true,"location":"墓地"}]]], // 魔界闘士バルムンク
  "9702:v2": [3484219203,2735848464,[["誘発効果（任意）",[5,6,7,11],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // 魔界発現世行きデスガイド
  "6682:v2": [2569813203,2763223087,[["カードの発動",["永続罠。","カードの発動時に行える処理。",4,5],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[7,8,9]]]], // マクロコスモス
  "8095:v2": [1844638263,2494462956,[["起動効果",["発動時に、手札から《魔轟神クシャノ》以外の「魔轟神」モンスター1体をコストとして墓地へ捨てる。処理時に、墓地のこのカードを手札に加える。"],{"location":"墓地","cost":"手札から「魔轟神クシャノ」以外の「魔轟神」と名のついたモンスター１体を墓地へ捨てて","targets":false}]]], // 魔轟神クシャノ
  "8093:v2": [3616660030,1612428163,[["起動効果",[1,2],{"location":"手札","cost":"このカードを手札から墓地へ送って","targets":false}]]], // 魔轟神グリムロ
  "8234:v2": [1109758974,3677366700,[["誘発効果（強制）",[1],{"location":"墓地","damageStep":true,"targets":true}]]], // 魔轟神クルス
  "8557:v2": [1043808785,1341061600,[["誘発効果（強制）",[1],{"location":"墓地","damageStep":true,"targets":false}]]], // 魔轟神獣ガナシア
  "8555:v2": [547375616,967217295,[["誘発効果（強制）",["手札から墓地へ捨てられた時に、墓地で必ず発動する誘発効果。自分・相手フィールドの表側表示のカード1枚を対象に取る。コストとして捨てられた場合や、チェーン2以降の効果で捨てられた場合も発動する。",3],{"targets":true,"location":"墓地","damageStep":true,"conditions":[["発動時・処理時","対象が表側表示","処理時に対象のカードがフィールドに表側表示で存在する場合、そのカードを破壊する。裏側表示になった場合や、フィールドを離れた場合は破壊しない。"]]}]]], // 魔轟神獣キャシー
  "8556:v2": [3637429371,2873494024,[["誘発効果（強制）",["手札から墓地へ捨てられた時に、墓地で必ず発動する誘発効果。"],{"location":"墓地","damageStep":true,"targets":false}]]], // 魔轟神獣ケルベラル
  "8554:v2": [1395738404,3687209045,[["起動効果",["発動するには、手札にこのカードのほかに「魔轟神」モンスターが1体以上必要。",2,3],{"location":"手札","targets":false}]]], // 魔轟神獣チャワ
  "8558:v2": [326936016,3634186798,[["起動効果",["発動するには、手札にこのカードのほかに「魔轟神」モンスターが1体以上必要。",2],{"location":"手札","targets":false}],["誘発効果（任意）",[4],{"location":"フィールド","targets":false,"timing":"時の任意"}]]], // 魔轟神獣ノズチ
  "8575:v2": [3070459591,1909499374,[["永続効果",["相手の効果を処理する時点でお互いの手札が同じ枚数なら、その効果を無効にし、そのカードを破壊する。お互いの手札が0枚の場合も適用する。無効にする処理と破壊する処理は同時に行う。",2,3]]]], // 魔轟神獣ユニコール
  "8236:v2": [3074031896,2983416020,[["起動効果",["発動時に、手札から《魔轟神ソルキウス》以外のカード2枚をコストとして墓地へ送る。《マクロコスモス》等の適用中で墓地へ送れない場合は発動できない。",2],{"location":"墓地","cost":"手札から「魔轟神ソルキウス」以外のカード２枚を墓地へ送って","targets":false}]]], // 魔轟神ソルキウス
  "7894:v3": [1886375534,793927374,[["起動効果",["処理時に手札を任意の枚数捨てる。効果で捨てるため、《魔轟神クルス》《魔轟神獣ケルベラル》や、「暗黒界」モンスターの発動条件を満たせる。",2,3],{"location":"フィールド","targets":false}]]], // 魔轟神レイヴン
  "8258:v2": [1005092069,129364077,[["誘発効果（任意）",[1,2],{"targets":true,"location":"墓地","timing":"時の任意","damageStep":true}]]], // 魔轟神レヴュアタン
  "4962:v4": [2705058462,1419668212,[["カードの発動",["相手のバトルフェイズに発動できる通常罠。",2,3,4,5,7,8,9,11,12,13],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // マジカルシルクハット
  "5133:v3": [1364127204,890956709,[["カードの発動",["相手が魔法カードを発動した時、その発動に直接チェーンして発動するカウンター罠。",2,3,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // マジック・ドレイン
  "6000:v2": [2797263867,4062087978,[["誘発効果（強制）",[4,5],{"location":"フィールド","damageStep":"4","targets":false}],["永続効果",[]]]], // マシュマロン
  "9434:v1": [4010140801,1973693848,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2],{"chain":false}],["永続効果",["このカードの攻撃力は、自身を特殊召喚するために墓地へ送ったモンスターの数×800アップする。"]]]], // マシンナーズ・カノン
  "8693:v1": [2585151752,3772570149,[["誘発効果（任意）",[1],{"location":"フィールド","targets":false,"timing":"時の任意"}],["起動効果",[3,"自分の表側表示の機械族モンスター１体を対象に取り、装備カード扱いで装備する。"],{"location":"フィールド","targets":true,"length":51}],["効果の発動",["装備カード扱いの自身を特殊召喚する。装備する効果と装備を解除する効果は、１ターンにどちらか１度だけ。"],{"location":"魔法＆罠ゾーン","targets":false,"length":29}],["装備時のルール",[4,5]]]], // マシンナーズ・ギアフレーム
  "8692:v1": [2729531039,1865464209,[["分類されない効果：召喚ルール",[1,2],{"chain":false}],["誘発効果（強制）",[7],{"targets":true,"location":"墓地","damageStep":"6"}],["永続効果",["相手がこのカードを対象としてモンスター効果を発動した場合、その効果を処理する直前に、相手の手札を確認して1枚選んで捨てる。ダメージステップでも適用する。",5]]]], // マシンナーズ・フォートレス
  "9287:v1": [1635075686,1553345216,[["分類されない効果：召喚ルール",[1,2],{"chain":false}],["起動効果",["発動時に、自分の墓地の光属性・天使族モンスター1体をコストとして除外し、フィールドのカード1枚を対象に取る。処理時にそのカードを破壊する。",5],{"targets":true,"location":"フィールド","cost":"自分の墓地に存在する天使族・光属性モンスター１体をゲームから除外する"}]]], // マスター・ヒュペリオン
  "8080:v1": [2802708001,4155453238,[["召喚条件",["この制限はモンスター効果として扱わない。"]],["起動効果",["発動時に2000LPをコストとして払い、処理時にデッキからレベル3のサイキック族モンスター2体を特殊召喚する。",4],{"targets":false,"location":"フィールド","cost":"２０００ライフポイントを払う"}]]], // マックス・テレポーター
  "4963:v4": [2254590908,1626008565,[["カードの発動",[1,2,4,5],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 抹殺の使徒
  "10245:v1": [243239763,4243505440,[["誘発効果（任意）",[3,4,5],{"cost":"このカードをゲームから除外して","targets":false,"location":"フィールド"}],["名称ターン1",[8,9]]]], // 魔導教士 システィ
  "10282:v1": [2509670140,2120266060,[["効果の発動",[1,2,3,4,5,6],{"chain":true,"targets":false,"location":"フィールドゾーン"}],["効果の発動",[9,10,11,12],{"location":"墓地","damageStep":true,"targets":false}]]], // 魔導書院ラメイソン
  "10147:v1": [2462963478,2342087670,[["起動効果",[0,1,2,3,5,6,7,8,9],{"cost":"このカードをリリースして","targets":false,"location":"フィールド"}]]], // 魔導召喚士 テンペル
  "10318:v1": [3706669790,2063336017,[["カードの発動",[1,2,3,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[7,8,9,11,12,13,14]]]], // 魔導書庫クレッセン
  "10145:v1": [251824089,4119351091,[["誘発効果（強制）",["このカードが召喚・リバースした時に、モンスターゾーンで必ず発動する誘発効果。",2,3,4,5],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 魔導書士 バテル
  "10358:v1": [3445308553,1921591422,[["効果の適用",[2],{"chain":false}],["効果の適用",[3,4],{"chain":false}],["効果の発動",[5,6,7,8],{"location":"墓地","damageStep":true,"targets":false}]]], // 魔導書廊エトワール
  "5655:v3": [3669105459,25596711,[["誘発効果（強制）",["このカードの召喚に成功した時、自身に魔力カウンターを１つ置く（この効果で置けるのは最大１つ）。",2],{"targets":false,"location":"フィールド"}],["永続効果",["このカードに置かれている魔力カウンター１つにつき、攻撃力が３００アップする。"]],["起動効果",["このカードの魔力カウンターを１つ取り除くのは発動コスト。",7],{"targets":true,"location":"フィールド","cost":"このカードに乗っている魔力カウンターを１つ取り除く"}]]], // 魔導戦士ブレイカー
  "10175:v1": [3248624067,2495612085,[["起動効果",[3,4,5,6],{"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド"}]]], // 魔導法皇 ハイロン
  "10150:v1": [4021724634,1814457404,[["起動効果",[0,1,2,3,4,5],{"cost":"手札の「魔導書」と名のついた魔法カード３枚を相手に見せて","targets":false,"location":"手札"}],["起動効果",[6,7,8,9],{"targets":true,"cost":"自分の手札・墓地の「魔導書」と名のついた魔法カード１枚をゲームから除外して","location":"フィールド"}]]], // 魔導法士 ジュノン
  "11057:v1": [1028468679,3727249654,[["誘発効果（強制）",["相手によって破壊され、墓地へ送られた場合に必ず発動する。墓地へ送られず除外された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":"6","chain":true}],["起動効果",[10,11],{"cost":"このカードをリリースして","targets":false,"location":"フィールド"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // マドルチェ・エンジェリー
  "10191:v1": [2497078551,4292267902,[["カードの発動",[3,4],{"targets":false,"location":"フィールドゾーン"}],["効果の適用",[8]],["効果の適用",[12,13,14]]]], // マドルチェ・シャトー
  "10283:v1": [3642336560,2682281700,[["効果の発動",["エクストラデッキに戻った場合は発動しない。"],{"damageStep":true,"chain":true,"targets":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","天使族の「マドルチェ」","処理時に自分の場に表側表示で存在すれば、手札に加える代わりに特殊召喚できる。発動時に処理を宣言する必要はない。"]]}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // マドルチェ・チケット
  "10296:v1": [1120311551,1214514618,[["カードの発動",[2,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // マドルチェ・ハッピーフェスタ
  "10513:v1": [2511653028,1730037555,[["誘発効果（強制）",["相手によって破壊され、墓地へ送られた場合に必ず発動する。墓地へ送られず除外された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":"6","chain":true}],["起動効果",[8,9,11],{"targets":true,"location":"フィールド","namedLimit":true}]]], // マドルチェ・ホーットケーキ
  "10154:v1": [1389254275,69639023,[["誘発効果（強制）",["相手によって破壊され、墓地へ送られた場合に必ず発動する。墓地へ送られず除外された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":"6","chain":true}],["誘発効果（任意）",["同名カードも手札に加えられる。",9],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // マドルチェ・マジョレーヌ
  "10151:v1": [45516218,3004049940,[["誘発効果（強制）",["相手によって破壊され、墓地へ送られた場合に必ず発動する。墓地へ送られず除外された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":"6","chain":true}],["誘発効果（任意）",[9,10],{"targets":false,"location":"フィールド","timing":"時の任意"}]]], // マドルチェ・ミィルフィーヤ
  "10249:v1": [370695578,438667008,[["誘発効果（強制）",["相手によって破壊され、墓地へ送られた場合に必ず発動する。墓地へ送られず除外された場合は発動しない。"],{"location":"墓地","targets":false,"damageStep":"6","chain":true}],["誘発効果（任意）",[11,12],{"timing":"時の任意","damageStep":true,"targets":false,"location":"フィールド","conditions":[["発動時・処理時","獣族の「マドルチェ」","発動時と効果処理時の両方で、自分フィールドに表側表示で存在する必要がある。"]]}]]], // マドルチェ・メッセンジェラート
  "6284:v2": [2501835141,4019113664,[["カードの発動",["条件を満たす裏側守備表示のモンスターもリリースできる。",3,4,6,7,8,9],{"cost":"自分フィールド上に存在する攻撃力２０００以上の闇属性モンスター１体をリリースして","targets":false,"location":"魔法＆罠ゾーン"}]]], // 魔のデッキ破壊ウイルス
  "5373:v4": [4180216415,2279127216,[["召喚条件",["効果を無効にされていても、この召喚制限は適用する。"]],["誘発効果（強制）",[9,10,11],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",["次の自分の通常のドロー直前にデッキの一番上を確認する。このとき新たなチェーンは作らない。"],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // 磨破羅魏
  "9476:v1": [2255503506,718589944,[["起動効果",[2,3,5,6,7,8,9],{"targets":false,"location":"フィールド","cost":"このカードをリリースして"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // ミスティック・パイパー
  "9350:v1": [3301529445,2093450017,[["効果の発動",["自分のモンスターゾーンの表側表示の風属性モンスターが手札に戻った場合、自分のデッキからレベル４以下の風属性モンスター１体を特殊召喚できる。",2,4,5],{"targets":false,"chain":true,"location":"フィールドゾーン"}]]], // 霞の谷の神風
  "8109:v2": [1683615968,4266259980,[["永続効果",["攻撃宣言を行う際に、このカード以外の自分フィールドのカード1枚を持ち主の手札に戻す。",2,3,4]]]], // 霞の谷のファルコン
  "8121:v2": [3740781959,2384852369,[["誘発即時効果",["1ターンに1度、相手ターンでも発動できる。",2,3,5,6,8],{"targets":true,"location":"フィールド","damageStep":"12","conditions":[["処理時","自身が不在でも対象を戻す","処理時にこのカードが表側表示で存在しない場合も、対象を手札に戻す処理は行う。"]]}]]], // 霞の谷の雷神鬼
  "9874:v1": [510007110,1046548456,[["起動効果",[2,4,5,6],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // Ｍ.Ｘ－セイバー インヴォーカー
  "5650:v3": [1178552896,2311972600,[["誘発効果（強制）",[1,"召喚・反転召喚・特殊召喚に成功した時に、フィールドで必ず発動する誘発効果。",4,"魔力カウンターを置けるカードがあれば、発動時にそのうちの１枚を対象に取る。"],{"location":"フィールド","damageStep":true,"targets":true}],["誘発効果（任意）",[6,7,8,"発動場所は戦闘破壊された後の移動先。フィールドで発動する魔力カウンターの効果とは異なる。"],{"damageStep":"6","targets":false,"location":"墓地または除外状態"}]]], // 見習い魔術師
  "6782:v3": [3967716037,4187780853,[["カードの発動",[1,2,3,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}],["効果処理",[8,9,10,12,13],{"chain":false}]]], // 未来融合－フューチャー・フュージョン
  "6432:v1": [1898499329,226944116,[["カードの発動",["自分のフィールド・墓地のモンスターを使い、「Ｅ・ＨＥＲＯ」融合モンスター１体を融合召喚する通常魔法。融合素材は効果処理時に選ぶ。",2,3,4],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // ミラクル・フュージョン
  "9365:v1": [1610084098,4072276017,[["カードの発動",[1,3,5,6,7,9,10],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 六尺瓊勾玉
  "6410:v1": [4156325895,4246024964,[["誘発効果（任意）",[2,3,4,5],{"location":"手札","damageStep":false,"targets":false}],["誘発効果（強制）",["自身の効果による特殊召喚に成功した場合に、モンスターゾーンで発動する強制の誘発効果。",8,9],{"location":"フィールド","targets":"varies"}],["効果処理",["魔法カードの発動を無効にして特殊召喚した場合に適用する。"],{"targets":false}],["効果処理",["罠カードの発動を無効にして特殊召喚した場合、破壊する相手のカード１枚を発動時に選ぶ。"],{"targets":true}],["効果処理",["モンスター効果の発動を無効にして特殊召喚した場合、特殊召喚するモンスター１体を発動時に自分の墓地から選ぶ。"],{"targets":true}]]], // 冥王竜ヴァンダルギオン
  "5386:v3": [3579773310,3608668102,[["効果の適用",[0,1,2,3,4],{"targets":true,"activation":true}],["効果処理",[5,6,7,8],{"chain":false}]]], // 明鏡止水の心
  "5530:v2": [172185425,56091245,[["カードの発動",[1,3,4,5,6],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 名推理
  "token-6558:token": [876057363,2049281011,[["生成条件",[1,2,3,5,6]]]], // 冥府の使者カイエントークン
  "6558:v1": [2137618341,3402129799,[["誘発効果（任意）",["自分フィールドにカードが1枚もない状態で、相手がコントロールするカードによってダメージを受けた時に、任意に発動してこのカードを特殊召喚する。相手の手札・墓地で発動した効果によってダメージを受けた場合も発動できる。",2,3],{"location":"手札","timing":"時の任意","damageStep":"battle","targets":false}],["誘発効果（強制）",[5,6,7],{"damageStep":true,"targets":false,"location":"フィールド"}],["効果処理",["戦闘ダメージを受けた場合の処理。特殊召喚するトークンの攻撃力・守備力は受けた戦闘ダメージの数値になる。"]],["効果処理",["効果ダメージを受けた場合の処理。トークンは特殊召喚しない。"]]]], // 冥府の使者ゴーズ
  "4597:v5": [3468441369,3567376127,[["誘発効果（強制）",["リバースした場合に、モンスターゾーンで必ず発動する誘発効果。",2,3,5,6,7],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // メタモルポット
  "5686:v1": [4080205306,42951612,[["カードの発動",[3,4],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}],["効果の適用",[6,7]]]], // メタル・リフレクト・スライム
  "7738:v2": [3596967538,3418076330,[["誘発効果（強制）",[2,4,5],{"damageStep":"6","targets":false,"location":"フィールド"}],["誘発即時効果",[10,11,12,13],{"damageStep":true,"cost":"１０００ライフポイントを払って","targets":false,"location":"フィールド"}]]], // メンタルスフィア・デーモン
  "7714:v2": [3950152754,3626848149,[["起動効果",["発動時に、800LPを払い、このカード以外の自分フィールドのサイキック族モンスター1体をリリースする。どちらも発動コスト。","処理時に、自分のデッキからレベル4以下のサイキック族モンスター1体を選び、表側攻撃表示で特殊召喚する。",3],{"targets":false,"location":"フィールド","cost":"８００ライフポイントを払い、「メンタルマスター」以外の自分フィールド上のサイキック族モンスター１体をリリースして"}]]], // メンタルマスター
  "7323:v2": [19639513,2031793780,[["カードの発動",[1,4,7,8,9,10,11],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["処理時","墓地の対象","効果処理時に対象の1体が墓地に存在しなくなっている場合も、墓地に残っているもう1体は特殊召喚する。"]]}]]], // 諸刃の活人剣術
  "10234:v1": [3704569791,1738197008,[["起動効果",[1,2,3,4,5],{"targets":true,"location":"墓地","cost":"このカード以外の自分の墓地の「紋章獣アバコーンウェイ」１体をゲームから除外して"}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // 紋章獣アバコーンウェイ
  "10974:v1": [314911698,253598093,[["起動効果",[3],{"cost":"手札からこのカード以外の「紋章獣」と名のついたモンスター１体を捨てて","targets":false,"location":"手札"}],["起動効果",[7,8,9],{"cost":"手札から「紋章獣」と名のついたモンスター１体を捨てて","targets":false,"location":"フィールド"}]]], // 紋章獣アンフィスバエナ
  "10374:v1": [1602936955,2756471216,[["起動効果",[1,2,3,5,6],{"targets":true,"location":"墓地","cost":"このカードをゲームから除外し","conditions":[["処理時","対象の表示形式","効果処理時に対象のエクシーズモンスターが裏側表示になった場合、エクシーズ素材にする処理は行われない。"]]}],["名称ターン1",["発動を無効にされても、そのターンは同じ効果を再び使えない。"]]]], // 紋章獣ツインヘッド・イーグル
  "10372:v1": [1472569380,445725390,[["誘発効果（強制）",[0,"戦闘を行った相手モンスターを効果で破壊する。",2,3,4],{"targets":false,"damageStep":"4","location":"フィールド"}]]], // 紋章獣バシリスク
  "10375:v1": [973295432,3643516272,[["起動効果",[0,1,2,3,5,6,7,8,9],{"targets":true,"cost":"このカードをゲームから除外し","location":"墓地"}],["名称ターン1",[11]]]], // 紋章獣ユニコーン
  "10376:v1": [1252925078,643715974,[["誘発効果（強制）",[0,"自身を効果で破壊する。",2],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",[3,4,5,6,7,"戦闘破壊され墓地へ送られた場合は、[DS表⑥ダメージステップ終了時]に発動する。"],{"damageStep":true,"targets":false,"location":"墓地"}],["名称ターン1",[9,10,11]]]], // 紋章獣レオ
  "7153:v2": [2474950167,2559828368,[["カードの発動",[1,2,4,6,7,8,9],{"cost":"自分フィールド上の攻撃力２５００以上の闇属性モンスター１体をリリースし","targets":false,"location":"魔法＆罠ゾーン"}]]], // 闇のデッキ破壊ウイルス
  "7570:v3": [3759986919,4039278405,[["カードの発動",[1,2,4,5],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // 闇の誘惑
  "10382:v1": [1048647127,1000567380,[["誘発効果（任意）",[2,3],{"damageStep":"6","targets":false,"location":"フィールド"}],["起動効果",[6,7],{"targets":true,"cost":"自分フィールド上に表側表示で存在する「炎舞」と名のついた魔法・罠カード１枚を墓地へ送って","location":"フィールド"}]]], // 勇炎星－エンショウ
  "5496:v4": [506075436,2161741128,[["召喚条件",["通常召喚も、通常召喚としての裏側守備表示でのセットもできない。"]],["特殊召喚の手順",[1,2,3,4],{"chain":false}],["誘発効果（強制）",[10],{"location":"フィールド","targets":false}],["発動条件",[6,7]]]], // 溶岩魔神ラヴァ・ゴーレム
  "10179:v1": [4109270718,780488082,[["起動効果",[1,2,3,4],{"targets":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","location":"フィールド"}]]], // 妖精王アルヴェルド
  "8356:v1": [985201610,2425454690,[["カードの発動",[3,5,6,7],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // 妖精の風
  "6603:v1": [1514322298,2366928261,[["起動効果",["自分のスタンバイフェイズに、墓地で発動できる起動効果。自分フィールドに魔法・罠カードがなく、表側表示の《黄泉ガエル》もいない場合に発動できる。",2,4,6,"このサイトの対象時期はマスタールール２。自分のスタンバイフェイズに発動する起動効果として扱う。"],{"targets":false,"location":"墓地"}]]], // 黄泉ガエル
  "7397:v1": [1133162849,3005357566,[["永続効果",[2,3]],["誘発即時効果",[6,7,8],{"targets":false,"location":"フィールド","cost":"このカードを墓地へ送る"}]]], // ライオウ
  "6821:v1": [174279112,424419769,[["召喚条件",["これは効果として扱わない。"]],["永続効果",[2]],["誘発即時効果",["モンスターゾーンで発動する、強制の誘発即時効果。",5,6,7],{"location":"フィールド","damageStep":true,"targets":false}],["誘発効果（強制）",["墓地で必ず発動する誘発効果。",10,11],{"targets":true,"location":"墓地","damageStep":true}]]], // 光と闇の竜
  "10884:v1": [3289187414,534476390,[["起動効果",[1],{"targets":true,"cost":"１０００ライフポイントを払って","location":"フィールド"}],["誘発効果（任意）",[3,4,5],{"targets":true,"damageStep":true,"location":"墓地または除外状態","timing":"時の任意"}],["誘発効果（強制）",[7],{"targets":false,"location":"フィールド"}]]], // ライトロード・アーク ミカエル
  "11000:v1": [1160752563,652753114,[["召喚条件",[1,2]],["誘発効果（強制）",[4,5],{"damageStep":true,"targets":false,"location":"墓地"}],["起動効果",[8],{"targets":true,"cost":"このカードをリリースして","location":"フィールド","conditions":[["処理時","デッキが３枚未満の場合","効果処理時にデッキの枚数が３枚未満の場合でも、対象のモンスターを破壊する処理は行う。"]]}]]], // ライトロード・アーチャー フェリス
  "10886:v1": [1422112478,1726193222,[["起動効果",[1,2,3,4],{"targets":false,"location":"フィールド"}],["誘発効果（強制）",[6],{"targets":false,"location":"フィールド"}]]], // ライトロード・アサシン ライデン
  "7595:v3": [458683536,1448988762,[["誘発効果（強制）",["戦闘破壊が確定していれば、このカード自身を破壊の対象に選べない。","破壊を選ばなかった場合や破壊に失敗した場合も、デッキの上から３枚を墓地へ送る。破壊の後に墓地送りを行うため、二つの処理は同時ではない。","《スターダスト・ドラゴン》は破壊を選んだ場合にチェーンできる。《次元の裂け目》等の適用中も発動でき、３枚の行き先は墓地へ送る時点で判定する。"],{"targets":"destroy","damageStep":"5","location":"フィールド"}]]], // ライトロード・ハンター ライコウ
  "7596:v3": [3680067910,3906106066,[["召喚条件",["この条件は効果として扱わない。"]],["誘発効果（強制）",[3,4],{"location":"墓地","damageStep":true,"targets":false}]]], // ライトロード・ビースト ウォルフ
  "7592:v4": [997128456,4009658135,[["起動効果",["相手フィールドの魔法・罠カード1枚を対象に取る。",3,4,6,7],{"targets":true,"location":"フィールド","conditions":[["処理時","自身を守備表示にできるか","効果処理時に、表側攻撃表示のこのカードを表側守備表示にし、成功した場合に対象のカードを破壊する。"]]}],["誘発効果（強制）",["自分のエンドフェイズに1度だけ発動し、デッキの上からカードを3枚墓地へ送る。",10,11,12],{"location":"フィールド","targets":false}]]], // ライトロード・マジシャン ライラ
  "7592:v3": [2445591970,4009658135,[["起動効果",["相手フィールドの魔法・罠カード1枚を対象に取る。",3,4,6,7],{"targets":true,"location":"フィールド","conditions":[["処理時","自身を守備表示にできるか","効果処理時に、表側攻撃表示のこのカードを表側守備表示にし、成功した場合に対象のカードを破壊する。"]]}],["誘発効果（強制）",["自分のエンドフェイズに1度だけ発動し、デッキの上からカードを3枚墓地へ送る。",10,11,12],{"location":"フィールド","targets":false}]]], // ライトロード・マジシャン ライラ
  "10885:v1": [2798352198,3876247728,[["誘発効果（任意）",[1,2,3],{"timing":"時の任意","targets":false,"location":"フィールド"}],["誘発効果（強制）",[5],{"damageStep":true,"targets":false,"location":"墓地"}],["誘発効果（強制）",[7],{"targets":false,"location":"フィールド"}]]], // ライトロード・メイデン ミネルバ
  "7797:v2": [502658061,406857592,[["誘発効果（強制）",[2,3,4,5],{"targets":false,"location":"フィールド","damageStep":"2"}],["誘発効果（強制）",["自分のエンドフェイズに1度だけ発動し、デッキの上からカードを3枚墓地へ送る。",8,9,10],{"location":"フィールド","targets":false}]]], // ライトロード・モンク　エイリン
  "7797:v1": [1958464836,406857592,[["誘発効果（強制）",[2,3,4,5],{"targets":false,"location":"フィールド","damageStep":"2"}],["誘発効果（強制）",["自分のエンドフェイズに1度だけ発動し、デッキの上からカードを3枚墓地へ送る。",8,9,10],{"location":"フィールド","targets":false}]]], // ライトロード・モンク　エイリン
  "9373:v2": [1343168838,3372981750,[["誘発効果（任意）",[2,4,5,6,7,9,10],{"targets":false,"location":"墓地","timing":"時の任意","damageStep":true}]]], // ラヴァル炎火山の侍女
  "9585:v2": [1261979560,2983513500,[["起動効果",[2,3,4,6,7,8],{"targets":true,"location":"墓地","cost":"自分の墓地のこのカードと「ラヴァル」と名のついたモンスター１体をゲームから除外して"}]]], // ラヴァル炎湖畔の淑女
  "9374:v2": [3187816821,142233189,[["誘発効果（任意）",[2,4,5],{"targets":true,"location":"フィールド","timing":"時の任意"}]]], // ラヴァル・キャノン
  "9392:v2": [691962217,2650363487,[["誘発効果（強制）",["自分の手札1枚を選んで墓地へ送る。",2,3,4],{"targets":false,"location":"フィールド"}],["誘発即時効果",["モンスターゾーンで発動できる、対象を取らない任意の誘発即時効果。",7,8,9],{"location":"フィールド","damageStep":true,"cost":"自分の墓地の「ラヴァル」と名のついたモンスター１体をゲームから除外する","targets":false}]]], // ラヴァル・ステライド
  "9214:v1": [2063932691,4142885002,[["効果を得る条件",[1,2,3,4]],["永続効果",[6,7,8,9]],["永続効果",[11]]]], // ラヴァル・ツインスレイヤー
  "9643:v1": [1248253600,4143554709,[["起動効果",["相手に500ダメージを与える。",2,4,5,7,8],{"targets":false,"location":"フィールド","cost":"手札から炎属性モンスター１体を墓地へ送って"}]]], // ラヴァルのマグマ砲兵
  "9821:v2": [2591270158,2407900881,[["起動効果",[3],{"targets":false,"location":"フィールド","cost":"このカードのエクシーズ素材を１つ取り除き"}],["選択する効果",[5,7],{"targets":false}],["選択する効果",[6,7],{"targets":false}]]], // ラヴァルバル・チェイン
  "9599:v2": [1487481565,2385452179,[["起動効果",[2,4,5,6],{"location":"フィールド","targets":false}]]], // ラヴァルバル・ドラグーン
  "8914:v2": [140106247,3609543153,[["起動効果",["1ターンに何度でも発動できる。",2,3,5,6],{"targets":true,"location":"フィールド","cost":"自分の墓地の「ラヴァル」と名のついたモンスター２体をデッキに戻し"}]]], // ラヴァルバル・ドラゴン
  "9442:v2": [1154247361,3388328280,[["分類されない効果：召喚ルール",["この方法で召喚する際にチェーンブロックは作られない。",2],{"chain":false}],["誘発効果（強制）",[4,5],{"targets":false,"location":"フィールド"}],["誘発効果（任意）",[7,8],{"location":"墓地","timing":"時の任意","damageStep":true,"targets":true}]]], // ラヴァル・ランスロッド
  "11087:v1": [3917846007,3000449927,[["カードの発動",[0,1,2,3,4,5,6,7,8,"特殊召喚するモンスターは効果処理時に選ぶ。",10,11,12],{"targets":false,"location":"魔法＆罠ゾーン"}],["回数制限",[14,15]]]], // RUM－七皇の剣
  "10522:v1": [1041515207,2495299934,[["起動効果",[0,"手札・墓地のモンスターを合計２体除外するのがコスト。自身が手札・墓地のどちらにあるかで発動場所が決まる。"],{"location":"手札または墓地","cost":"自分の手札・墓地からこのカード以外のドラゴン族または風属性のモンスターを合計２体除外して","targets":false}],["誘発効果（強制）",["特殊召喚されている自身が相手のエンドフェイズにフィールドで発動する。自身の効果以外で特殊召喚した場合も発動する。"],{"location":"フィールド","targets":false}],["起動効果",[3,4,5],{"location":"手札","cost":"このカードと風属性モンスター１体を手札から墓地へ捨てる","targets":false}],["誘発効果（任意）",["表側で除外された場合に発動できる。発動コストで除外された場合も、現在のチェーンの処理後に発動できる。"],{"location":"除外状態","damageStep":true,"targets":false}],["名称ターン1",["同名カード全体で、４つの効果のうち１ターンに１つだけ使用できる。発動を無効にされた場合も使用した扱いになる。"]]]], // 嵐征竜－テンペスト
  "9644:v1": [1580911952,2454272052,[["起動効果",["発動時にカード名を１つ宣言する。",2,3],{"targets":false,"location":"フィールド"}]]], // リチュア・ディバイナー
  "10445:v1": [2220835785,3233947606,[["誘発効果（任意）",[1,3],{"timing":"時の任意","damageStep":true,"targets":false,"location":"フィールド"}],["起動効果",[6,7],{"cost":"自分フィールド上に表側表示で存在する「炎舞」と名のついた魔法・罠カード１枚を墓地へ送って","targets":false,"location":"フィールド"}]]], // 立炎星－トウケイ
  "4989:v4": [3215022740,3505946757,[["カードの発動",[2,4,5,6,8,9],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // リビングデッドの呼び声
  "10416:v1": [2171333968,4008067569,[["カードの発動",[1,2],{"targets":true,"location":"魔法＆罠ゾーン"}]]], // 蘇生紋章
  "5129:v4": [1791074535,1656209035,[["カードの発動",[0,2,4,5,6,8,10,11],{"damageStep":"12","targets":false,"location":"魔法＆罠ゾーン"}]]], // リミッター解除
  "7636:v3": [815374860,2192569635,[["カードの発動",[2,3,5,6,7,8,10],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン"}]]], // リミット・リバース
  "9049:v2": [2809349819,122498123,[["効果の発動",[1,2,3,8,9],{"chain":true,"cost":"手札を１枚捨て","targets":false,"location":"フィールドゾーン","conditions":[["発動時・処理時","このカードが表側表示","処理前にこのカードが場を離れると、サーチもデッキから墓地へ送る処理も行わない。捨てた手札は戻らない。"]]}],["選択する効果",[5],{"targets":false}],["選択する効果",[6],{"targets":false}]]], // 竜の渓谷
  "10590:v1": [438409988,1899887092,[["カードの発動",[1,[2,3],4,5],{"targets":false,"location":"魔法＆罠ゾーン"}],["名称ターン1",[7]]]], // 竜の霊廟
  "10072:v1": [2358973475,2754275471,[["永続効果",["このカードが表側表示で存在する間、《竜魔人クィーンドラグーン》以外の自分のドラゴン族モンスターは戦闘では破壊されない。別の同名カードもこの効果では守れない。",2]],["起動効果",["モンスターゾーンで、このカード1体につき1ターンに1度発動できる起動効果。",5,7,8,9,10,11],{"targets":true,"cost":"エクシーズ素材を１つ取り除く","location":"フィールド"}]]], // 竜魔人クィーンドラグーン
  "7080:v2": [537558901,110042270,[["カードの発動",["自分の魔法＆罠ゾーンに表側表示の「宝玉獣」カードが2枚以上ある場合に発動できる。",3,4],{"targets":false,"location":"魔法＆罠ゾーン"}]]], // レア・ヴァリュー
  "8261:v2": [1423654524,243361130,[["誘発効果（強制）",["このカードのシンクロ召喚に成功した場合に、モンスターゾーンで必ず発動する誘発効果。",2,3],{"targets":false,"location":"フィールド","conditions":[["処理時","ゾーンの空き","効果処理時に自分のモンスターゾーンに空きがない場合も、レベルが最も高いモンスター1体を選ぶ。そのモンスターは破壊されるが、効果で破壊された扱いにはならない。"]]}]]], // レアル・ジェネクス・クロキシアン
  "10942:v1": [702350610,3232067224,[["誘発即時効果",["同一チェーンでは同じ個体につき１回。既に相手にダメージを与えたターンでも発動できる。","１枚も破壊できなくても、その後の戦闘・効果ダメージは０になる。発動や効果が無効になれば、この制限も適用しない。"],{"damageStep":false,"cost":"このカードのエクシーズ素材を１つ取り除いて","targets":false,"location":"フィールド","conditions":[["発動時のみ","手札・場の合計枚数","相手の合計枚数が自分より多いかは、発動時に確認する。処理時に逆転していても破壊する。"]]}]]], // 励輝士 ヴェルズビュート
  "5248:v4": [849890299,3884655305,[["誘発効果（任意）",[5,6],{"targets":true,"location":"フィールド","damageStep":"4"}],["永続効果",["自分が墓地のカードを除外することはできる。"]]]], // 霊滅術師 カイクウ
  "7557:v3": [2356008954,144350720,[["分類されない効果：召喚ルール",["自分フィールドの表側表示のドラゴン族モンスター1体を除外し、手札から特殊召喚できる。",2,3,4,5],{"chain":false}],["起動効果",[8,9,11,12],{"targets":false,"location":"フィールド"}]]], // レッドアイズ・ダークネスメタルドラゴン
  "7735:v2": [4041507246,1824155047,[["誘発効果（強制）",[2,3],{"location":"フィールド","damageStep":"4","targets":false}],["誘発効果（強制）",["自分のエンドフェイズごとに1度発動する。",6,8],{"location":"フィールド","targets":false,"conditions":[["発動時・処理時","自身が場に表側表示","処理時にこのカードがモンスターゾーンに表側表示で存在する場合、このターン攻撃宣言をしていない自分フィールドの他のモンスターを全て破壊する。"]]}]]], // レッド・デーモンズ・ドラゴン
  "8440:v2": [3577447359,3044700120,[["起動効果",["処理前にこのカードが墓地を離れた場合も、対象のレベルは１つ下げる。このカードは特殊召喚しない。"],{"targets":true,"location":"墓地","conditions":[["発動時のみ","対象のレベル５以上","処理時にレベル２～４でも、１つ下げられれば特殊召喚する。レベル１なら下げられず、特殊召喚もしない。"]]}],["永続効果",["表側表示のこのカードは、アドバンス召喚以外のためにはリリースできない。",2,3]]]], // レベル・スティーラー
  "6054:v2": [3413309113,3913715578,[["効果の適用",[1,2,3],{"chain":false}]]], // レベル制限B地区
  "10206:v1": [1337009656,2947934250,[["カードの発動",["相手が攻撃力2000以上のモンスターを表側表示で特殊召喚した時に発動できる。",2,3,"複数体が同時に特殊召喚された場合は、効果処理時に条件を満たす1体を選ぶ。",6,7,9,10],{"damageStep":false,"targets":false,"location":"魔法＆罠ゾーン"}]]], // 煉獄の落とし穴
  "10587:v1": [2775875118,3224790787,[["誘発即時効果",[1,"手札のこのカードを墓地へ送るのはコスト。罠カードの発動を無効にして破壊する。効果処理時に自分フィールドの植物族モンスターがいなくなっていても適用する。",4,5,6,7],{"targets":false,"location":"手札","damageStep":true,"cost":"このカードを手札から墓地へ送って"}]]], // 薔薇の聖弓手
  "7568:v3": [2099017901,1941473625,[["起動効果",[2,5,6],{"location":"フィールド","cost":"自分フィールド上に表側表示で存在する植物族モンスター１体をリリースして","targets":false}]]], // ローンファイア・ブロッサム
  "6964:v2": [3851829041,460549219,[["誘発効果（強制）",["自身が攻撃し、戦闘相手が戦闘破壊されなかった場合に発動する。自身が戦闘破壊された場合は、墓地や除外状態など移動先で発動する。"],{"location":"戦闘結果に応じた場所","damageStep":"6","targets":false,"conditions":[["発動時・処理時","他の「六武衆」","自分の場に《六武衆－ザンジ》以外の表側表示の「六武衆」が必要。処理前にいなくなれば相手モンスターを破壊しない。"]]}],["永続効果",[11,12,13,14,15]]]], // 六武衆－ザンジ
  "6966:v2": [928434033,3458703389,[["起動効果",[2,3,4,7,8,9],{"targets":true,"location":"フィールド","conditions":[["発動時・処理時","対象がセット状態","処理時に対象のカードが表側表示になっている場合、破壊しない。"]]}],["永続効果",[12,13,14,15,16]]]], // 六武衆－ヤイチ
  "9341:v1": [1540101604,3117160693,[["カードの発動",[2,4,8,9,11,12,13],{"targets":true,"damageStep":false,"location":"魔法＆罠ゾーン","conditions":[["発動時・処理時","対象が表側表示","処理時に対象がモンスターゾーンに表側表示で存在しない場合、特殊召喚も、エンドフェイズに破壊する処理も行わない。"]]}]]], // 六武衆の荒行
  "9316:v1": [1473721756,2790900876,[["誘発即時効果",[3,5,6,7,9],{"location":"フィールド","damageStep":false,"targets":false,"conditions":[["発動時・処理時","自身が場に表側表示","処理時にこのカードがフィールドに表側表示で存在しない場合、対象は移し替えない。"]]}]]], // 六武衆の影武者
  "7458:v2": [3029031527,3484670042,[["効果の適用",[1,"「六武衆」モンスターが召喚・特殊召喚される度に、このカードに武士道カウンターを1つ置く。",3]],["効果の発動",["自分のメインフェイズに発動できる、チェーンブロックの作られる効果。",6,7,8],{"targets":false,"cost":"このカードを墓地へ送る","location":"魔法＆罠ゾーン"}]]], // 六武衆の結束
  "7145:v3": [3304397706,2440130572,[["分類されない効果：召喚ルール",[4,5],{"chain":false}],["誘発効果（強制）",["相手がコントロールするカードの効果で破壊された場合に、必ず発動する誘発効果。",8,9,10,11,13],{"targets":true,"damageStep":true,"location":"墓地または除外状態"}],["分類されない効果：存在できる枚数",[1]]]], // 六武衆の師範
  "7853:v1": [842024826,3675557099,[["起動効果",[2,4,5,7,8,10],{"targets":true,"location":"フィールド","cost":"自分フィールド上に存在する「六武衆」と名のついたモンスター１体をリリースする"}]]], // 六武衆の露払い
  "7298:v2": [2026930104,4064215025,[["起動効果",[1,4],{"location":"フィールド","targets":true,"length":59}],["効果の発動",[6,"自分のメインフェイズに発動できる。",8],{"location":"魔法＆罠ゾーン","targets":false}],["装備中の効果",[10]],["効果の発動",[11,12],{"targets":false,"damageStep":"6","length":49,"location":"魔法＆罠ゾーン"}],["装備時のルール",[14,"この制限は効果として扱わない。",16]]]], // 六武衆の御霊代
  "8602:v1": [2741846083,1229758364,[["効果の適用",[3,4,5,6,1],{"chain":false}],["効果の発動",[8,9],{"chain":true,"cost":"自分フィールド上の武士道カウンターを任意の個数取り除く","targets":"varies","location":"魔法＆罠ゾーン"}],["効果処理",["選んだモンスターの攻撃力をエンドフェイズまで500アップする。",12,13],{"targets":true}],["効果処理",["処理時に、デッキ・墓地のどちらから、どの「六武衆」モンスターを手札に加えるかを選ぶ。",16,17],{"targets":false}],["効果処理",[19],{"targets":true}]]], // 六武の門
  "8410:v2": [628606938,1697375390,[["召喚条件",["この制限はモンスター効果として扱わない。"]],["永続効果",[3]],["誘発効果（任意）",["自分のターンに、このカードが戦闘で相手モンスターを破壊した[DS表⑥ダメージステップ終了時]に、任意に発動できる誘発効果。",6,7],{"targets":false,"damageStep":"6","location":"フィールド"}]]], // ワーム・ウォーロード
  "7545:v2": [1129674638,3408794165,[["誘発効果（強制）",["このカードがリバースした場合に、フィールドで必ず発動する誘発効果。",4],{"targets":false,"location":"フィールド","damageStep":"5"}]]], // ワーム・カルタロス
  "7833:v2": [1306748567,2101357633,[["召喚の手順",[1,2,3]],["起動効果",["相手フィールドのカード1枚を対象に取り、破壊する。",7],{"targets":true,"location":"フィールド","cost":"自分フィールド上の「ワーム」と名のついた爬虫類族モンスター１体をリリースする"}]]], // ワーム・キング
  "7832:v2": [3755583914,770454675,[["誘発効果（強制）",[1,2],{"location":"フィールド","targets":false,"damageStep":"5","length":5}],["誘発効果（強制）",[4,6],{"location":"墓地","targets":false,"damageStep":true}]]], // ワーム・ジェートリクプス
  "8411:v2": [1738829043,2918180455,[["誘発効果（任意）",[1],{"targets":false,"location":"フィールド","timing":"時の任意"}],["永続効果",["自分のモンスターゾーンに《ワーム・ヤガン》が表側表示で存在する場合、このカードは戦闘では破壊されない。"]]]], // ワーム・ゼクス
  "8413:v2": [2821216009,4195254432,[["永続効果",["元々の攻撃力は0で、融合素材としたモンスターの種類×500ポイントの攻撃力になる。",4]],["効果を得る条件",[6,7,8,9,1]],["起動効果",[11],{"targets":true,"location":"フィールド"}],["起動効果",[13,14,15],{"targets":true,"cost":"自分の墓地の爬虫類族モンスター１体をゲームから除外して","location":"フィールド"}],["起動効果",[17],{"targets":false,"location":"フィールド"}]]], // ワーム・ゼロ
  "8255:v2": [1108125198,4107069961,[["起動効果",["1ターンに1度、自分のメインフェイズ1にのみ発動できる。メインフェイズ2には発動できない。",2,3],{"targets":false,"location":"フィールド","cost":"自分の墓地の「ワーム」と名のついた爬虫類族モンスター１体をゲームから除外して"}]]], // ワーム・テンタクルス
  "8412:v2": [1672569912,1805684139,[["起動効果",[2,4,5],{"targets":false,"location":"墓地"}],["誘発効果（強制）",[7,8],{"location":"フィールド","damageStep":"5","targets":true}]]], // ワーム・ヤガン
  "7966:v2": [1891666156,1345246017,[["誘発効果（強制）",[1],{"length":5,"chain":true,"damageStep":"5","targets":false,"location":"フィールド"}],["誘発効果（強制）",["リバースしたこのカードがモンスターゾーンに表側表示で存在する場合、自分・相手のエンドフェイズに1度ずつ必ず発動する誘発効果。",4,5,7],{"targets":false,"location":"フィールド","conditions":[["発動時・処理時","自身が場に表側表示","効果処理時にも、このカードがモンスターゾーンに表側表示で存在する必要がある。"]]}]]], // ワーム・リンクス
  "5675:v2": [1553757983,2379460138,[["カードの発動",["１５００LPをコストとして払って発動する速攻魔法。",2,3,4,5,7,8,9],{"targets":false,"cost":"１５００ライフポイントを払って","location":"魔法＆罠ゾーン"}]]], // 我が身を盾に
  "8075:v2": [989596379,3757384122,[["カードの発動",["対象を取らない通常罠。",2,4,5,7,8,9],{"targets":false,"damageStep":false,"cost":"自分フィールド上の「エーリアン」と名のついたモンスター１体をリリースして","location":"魔法＆罠ゾーン"}]]], // 惑星汚染ウイルス
  "8604:v1": [1685918927,4237598122,[["起動効果",["発動時に、自分の墓地のレベル6以下の闇属性・効果モンスター1体をコストとして除外する。",2],{"targets":false,"location":"フィールド","cost":"自分の墓地に存在するレベル６以下の闇属性の効果モンスター１体をゲームから除外して"}],["誘発効果（強制）",[4,5],{"location":"墓地","damageStep":true,"targets":false}]]], // ワンハンドレッド・アイ・ドラゴン
  "8197:v2": [304880418,2559114474,[["カードの発動",[1,2,"処理時に、自分の手札またはデッキからレベル1モンスター1体を選び、特殊召喚する。"],{"targets":false,"cost":"手札からモンスター１体を墓地へ送って","location":"魔法＆罠ゾーン"}]]], // ワン・フォー・ワン
  "6155:v1": [1768669587,2628123354,[["誘発効果（任意）",[2,3,5,7],{"targets":false,"location":"フィールド","timing":"時の任意","damageStep":true}]]], // レッド・ガジェット
  "6156:v1": [1479224261,2628123354,[["誘発効果（任意）",[2,3,5,7],{"targets":false,"location":"フィールド","timing":"時の任意","damageStep":true}]]], // イエロー・ガジェット
  "6151:v1": [2837757198,2628123354,[["誘発効果（任意）",[2,3,5,7],{"targets":false,"location":"フィールド","timing":"時の任意","damageStep":true}]]], // グリーン・ガジェット
};
