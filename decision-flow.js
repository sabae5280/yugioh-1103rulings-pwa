// Q&A IDs stay stable across reordering. 2–5/X = the adopted decision step, t/w/y/m = games,
// h = player interviews, ? = evidence not identified. A comparison may disagree
// with the adopted ruling. Entries are checked against the current difficult flag.
(() => {
  const evidence = {
    "R-VUVNL15P": ["Xtw", "《ＢＦ－疾風のゲイル》等の裁定とWCS2011・TF6の検証結果を踏まえ、全環境で2014年2月12日付の半減後の数値を固定する処理を採用。"],
    "R-518GA001": ["Xtw", "《ＢＦ－疾風のゲイル》等の裁定とWCS2011・TF6の検証結果を踏まえ、全環境で2014年2月12日付の半減後の数値を固定する処理を採用。"],
    "R-518GA002": ["Xtw", "《ＢＦ－疾風のゲイル》等の裁定とWCS2011・TF6の検証結果を踏まえ、全環境で2014年2月12日付の半減後の数値を固定する処理を採用。"],
    "R-ZGBNEA5Z": ["X", "1402環境のみ。シルクハット側が調整中のため、次元の裂け目の記録と1103・1209環境の処理を照合し、除外する裁定を採用。"],
    "R-501N0603": ["4", "ダメージ計算時にも発動するとの2014年4月2日付の回答を採用。マスタールール2期の個別回答は未確認。"],
    "R-AOR5Z2EB": ["2", "《亜空間物質転送装置》等の一時除外に関する当時の回答と照合し、除外直前のコントローラーが発動する扱いを採用。"],
    "R-S7GK9Q2C": ["5tm", "現代の類似カードの裁定とTF6・マスターデュエルの検証から、回数制限のない耐性で破壊を防げる場合、１度限りの耐性は消費されないと判断。"],
    "R-ZGX9K3LL": ["Xt", "《次元幽閉》の2011年6月と2013年3月の回答を比較。1103・1209ではTF6でも確認した除外する処理、1402では除外しない処理を採用。"],
    "R-00OOB0NK": ["Xt", "1103・1209では《次元幽閉》の旧裁定から類推し、TF6でも確認した攻撃続行を採用。1402では2014年1月・3月の個別回答に従い攻撃を中断。"],
    "R-CQUOVA12": ["Xt", "《デモンズ・チェーン》の裁定の変遷とTF6での除外を照合。1103・1209では除外し、1402では除外しない処理を《グラヴィティ・バインド－超重力の網－》にも適用。"],
    "R-IN2UN8U2": ["X", "2014年6月の日付でブログに掲載されている裁定情報と、2015年7月の遊戯王カードWikiの回答が異なる。英語版の「and if you do」を用いる他のカードの処理とも整合する後者を採用し、1402環境では除外のみ行う。"],
    "R-DSGU9830": ["4", "マスタールール2期は調整中。2014年5月に《名推理》《モンスターゲート》のどちらも発動できるとした裁定を採用。"],
    ...(window.GBMr2Battle34Evidence || {}),
    ...(window.GBMr2Battle56Evidence || {}),
    "R-UIL9MVPD": ["2t", "2013年5月の回答と類似カードの裁定を照合。TF6でも《スキルドレイン》《デモンズ・チェーン》の両方で発動できないことを確認"],
    "R-CPEURXRN": ["2", "2014年3月17日の回答を採用。2枚目も同じモンスターを対象に取り続ける性質を踏まえて判断"],
    "R-7239BAEA": ["5t", "2022年11月の《スターライト・ロード》の裁定変更前に示された、2020年10月の《魔轟神獣ユニコール》の裁定を3環境に採用。TF6でも確認"],
    "R-218D4E5F": ["5tm", "《メテオ・ストライク》の複数装備の記録と永続罠の対象関係を踏まえて判断。MDとTF6でも確認"],
    "R-CE21AF90": ["2t", "1103の《スターライト・ロード》の類例から発動・破壊できると判断。TF6でも確認"],
    "R-UR06KMI2": ["2t", "2012年6月の回答と9月の遊戯王カードWikiの本文から、1103では《裁きの龍》を破壊し、1209・1402では破壊しないと判断。1103の処理はTF6でも確認"],
    "R-673858B9": ["2", "《異次元からの帰還》《真炎の爆発》の当時の遊戯王カードWikiの記録から、同様にエンドフェイズに破壊・除外するカードの処理を類推"],
    "R-91115A0F": ["2", "《リミッター解除》の2010年12月の遊戯王カードWikiの記録を基に、効果処理時にエンドフェイズの破壊まで適用する類似カードの扱いを判断"],
    "R-0536F650": ["X", "《幻想召喚師》の当時の記録、テキストと《レスキューラビット》の裁定・TF6の相違を踏まえた判断"],
    "R-HXXTQOGN": ["2t", "《大嵐》で破壊される魔法・罠カードが１枚でも《王家の呪い》を発動できない裁定から類推。TF6でも同じ処理を確認"],
    "R-PKGKHY73": ["2t", "《イビリチュア・メロウガイスト》の裁定記録とTF6の検証結果から、メインデッキに戻った場合の処理を類推"],
    "R-S710RGR7": ["2t", "《イビリチュア・メロウガイスト》の2012年9月の記録とTF6から類推"],
    "R-43NY4I0Z": ["2", "《強欲で謙虚な壺》の裁定から特殊召喚の回数を判断"],
    "R-37K9XG91": ["2", "類例を踏まえ、2012年7月の回答を1103にも採用"],
    "R-G7QKAS00": ["2t", "2012年9月の遊戯王カードWikiと《有翼幻獣キマイラ》の例、TF6を照合"],
    "R-6UX1QFZ5": ["2t", "当時の遊戯王カードWikiと異なる《サクリファイス》の処理を現行回答・TF6と照合"],
    "R-UJI5SAD0": ["2", "類例を踏まえ、2011年5月から変わった2012年7月の回答を採用"],
    "R-T8YU84LX": ["X", "2008年と2012年の記録を基に、環境別に可否を判断"],
    "R-ZKZ9I8NZ": ["2", "2016年の回答より当時の《ドリル・ウォリアー》の例を優先"],
    "R-KPGMOL4X": ["2t", "《大嵐》で破壊される魔法・罠カードが１枚でも《王家の呪い》を発動できない裁定から類推。TF6でも同じ処理を確認"],
    "R-72A00568": ["4", "デュアルの再召喚は2014年9月に紹介された公式Q&Aを採用"],
    "R-237ZNC2D": ["X", "2011年8月は調整中。翌年2月の回答を1103にも採用"],
    "R-51B60421": ["5t", "2023年7月の同条件の個別回答を採用。《超融合》の類例と整合し、TF6でもアドバンス召喚できないことを確認"],
    "R-13E588C3": ["5ty", "2026年11月の《暗黒界の龍神 グラファ》の事務局回答を採用。TF6・YGOProでも同じ処理を確認"],
    "R-590BD4FA": ["5t", "2026年11月の《マスター・ヒュペリオン》の事務局回答を採用。TF6でも同じ処理を確認"],
    "R-80E21CE8": ["5t", "2026年11月の《マスター・ヒュペリオン》の事務局回答から類推。TF6でも特殊召喚できることを確認"],
    "R-272C15FA": ["4", "2014年5月の《超融合》の回答から類推し、双方の最後のモンスターを融合素材にできないと判断"],
    "R-708EF105": ["4", "双方の最後の１体を使う《超融合》の2014年5月の回答から、双方の１体をリリースできないと判断"],
    "R-HK5OYAB9": ["5ty", "2026年11月の《ＢＦ－精鋭のゼピュロス》の事務局回答を採用。《Ａ・ジェネクス・バードマン》にも類推。ゼピュロスはTF6・YGOProでも確認"],
    "R-27B173CF": ["4t", "2014年8月の世界大会で《マドルチェ・エンジェリー》自身をリリースして１体を特殊召喚した対戦例から類推。《ローンファイア・ブロッサム》はTF6でも確認"],
    "R-7613DF39": ["4t", "2014年8月の世界大会で《マドルチェ・エンジェリー》をリリースして１体を特殊召喚した対戦例から、《モンスターゲート》も発動できると判断"],
    "R-67BA360D": ["Xty", "世界大会での《マドルチェ・エンジェリー》の例と《ＢＦ－精鋭のゼピュロス》の事務局回答から、コストで１体を離す場合の処理を類推。TF6・YGOProでも確認"],
    "R-98204539": ["4", "当時は調整中。2014年5月の《超融合》の回答を参照"],
    "R-50C7C214": ["4", "2014年3月は調整中。5月の《忍法 超変化の術》の回答を採用"],
    "R-FA1734AB": ["Xt", "参照先《ブラック・ガーデン》で2011年9月の回答とTF6を照合"],
    "R-66AB3B17": ["X", "2024年6月の海外資料を参考に、双方とも発動不可と判断"],
    "R-9199B594": ["5t", "2026年12月の公式回答に基づき、めくった2体から1体を選ぶ。TF6は挙動の比較のみ"],
    "R-3B9C045D": ["5", "《ジェネティック・ワーウルフ》もデッキに戻る場合について、2026年12月の公式回答を採用"],
    "R-D2FA7AAC": ["5", "2026年12月の公式回答に基づき、ターンプレイヤーから順に処理し、双方の特殊召喚と墓地へ捨てる処理は同時扱い"],
    "R-JBOREOYH": ["5m", "裏側の2体に機械族が含まれる場合の処理順をMDで確認"],
    "R-6EK8Z3XG": ["5m", "既に表側の機械族がいる場合の処理順をMDで確認"],
    "R-P2JZR53C": ["5m", "裏側の2体に機械族が含まれない場合の処理順をMDで確認"],
    "R-X0PVCEVX": ["4", "2014年10月の《異次元からの帰還》の裁定から類推"],
    "R-3A1B0T8M": ["2", "《禁じられた聖槍》の項目を参照し、除外と耐性の終了順を比較"],
    "R-VDSQCO69": ["X", "2012年3月と5月の回答を比較し、5月の回答を全環境で採用"],
    "R-5CB9B20D": ["2", "2013年は調整中。《砂塵の大竜巻》の類例と2014年10月の回答"],
    "R-VPY8GL2M": ["4", "2013年の調整中を経て2014年9月の回答を採用"],
    "R-ODEIQQRD": ["5", "2019年4月の遊戯王カードWikiのユニオン、《アポピスの化神》《くず鉄のかかし》の回答を基に、《六武衆の御霊代》《死霊ゾーマ》にも同じ処理を適用"],
    "R-E8TPF3YT": ["2", "2008年の記録で不明な帰還条件を《黄泉ガエル》の扱いに統一"],
    "R-8Z1C4MH7": ["4", "2011年の素材の扱いと、調整中を経た2015年5月の回答"],
    "R-VAMKSBW0": ["2", "2012年の回答と2015年・2019年の類例を移動経路ごとに参照"],
    "R-RHEWAH1I": ["2", "2013年の《亜空間物質転送装置》と2018年の《ステルスバード》を比較"],
    "R-NQ3EUE77": ["2", "2012年の《甲虫装機 エクサビートル》と2015年の《サクリファイス》の類例"],
    "R-NOJP6RSL": ["X", "2008年と2012～2013年の回答を比べ、環境別に判断"],
    "R-L87UNKVG": ["4t", "2014年10月の国内公式回答の記録と現行裁定、TF6を照合"],
    "R-WQQEHNUI": ["4tw", "2007年と2017年1月の記録を比較し、TF6・WC2011の再計算を採用"],
    "R-PLGWM1LR": ["2tw", "《デーモンの斧》の類例と2017年1月の記録、TF6・WC2011の再計算を照合"],
    "R-1UGGAV80": ["5m", "MDで特殊召喚の後に残す種族を選ぶ処理を確認"],
    "R-7L5EZE36": ["5m", "MDで元から表側の機械族が残る処理を確認"],
    "R-8MRKL7QX": ["5m", "MDで機械族がいない場合の特殊召喚の制限を確認"],
    "R-I5S4Y1O5": ["4", "マスタールール2期は調整中。2014年10月の回答を採用"],
    "R-75J4EGHM": ["5", "当時は調整中。2024年10月の回答を3環境で採用"],
    "R-VD8ET24O": ["Xtw", "1103・1209はTF6・WC2011、1402は2013年12月の記録を採用"],
    "R-ZO8BG4EE": ["Xtw", "2体の破壊処理をTF6・WC2011と2013年12月の記録から環境別に判断"],
    "R-OK9JLTBB": ["2tw", "《デーモンの斧》の類例と2017年1月の記録、TF6・WC2011の再計算を照合"],
    "R-EA563SSY": ["4", "マスタールール2期は調整中。2014年10月の回答を採用"],
    "R-ML9GWCKC": ["X", "2011年と2013年の相違を踏まえ、持ち主のみ確認可と統一"],
    "R-BE5QO1I1": ["Xtm", "整理後のテキストと《即神仏》《破壊指輪》等の裁定から、破壊も手札に加える処理も行わないと判断。TF6・MDでも確認"],
    "R-7AUKBVWB": ["4", "マスタールール2期は調整中。2015年2月の回答を採用"],
    "R-QEHPP14C": ["2t", "《転生の予言》の類例と当時の記録を比較し、1103はTF6を採用"],
    "R-LX2OHDVS": ["X", "2011年7月と2013年11月の回答を環境別に採用"],
    "R-LFFPVK19": ["5", "2026年10月のOCG事務局回答を採用"],
    "R-IDLVJ3JK": ["3", "2010年・2012年の遊戯王カードWikiと2011年の海外公式裁定を環境別に照合"],
    "R-1UJ0HX72": ["2", "2014年5月の回答より当時の《Ｅ・ＨＥＲＯ ワイルドマン》の類例を優先"],
    "R-QX2NK43D": ["Xt", "2011年4月と2016年11月の遊戯王カードWikiの回答を比較。変更時期は特定できないため、３環境とも2011年4月の発動できないという回答を採用。TF6でも確認"],
    "R-IEP3XQ4U": ["5", "当時の直接資料がなく、2026年10月の事務局回答を適用"],
    "R-NC1189FB": ["2", "《禁じられた聖槍》を先に適用した場合について、エンドフェイズにモンスターを破壊・除外する残存効果の類例から判断"],
    "R-P8XLMN9T": ["2", "後から召喚・特殊召喚されたモンスターに《禁じられた聖槍》を適用した場合について、エンドフェイズにモンスターを破壊・除外する残存効果の類例から判断"],
    "R-5F0CIBAS": ["3t", "2011年のTCG公式裁定をTF6と2017年5月の国内記録で照合"],
    "R-JQL79D94": ["Xtm", "整理後のテキストと《即神仏》《破壊指輪》等の裁定から、破壊も手札に加える処理も行わないと判断。TF6・MDでも確認"],
    "R-LOFNQYKD": ["Xw", "2009年の記録と2026年10月の事務局回答を比較し、試合時間も考慮してシャッフルを省くことを推奨。WC2011でも同じ処理を確認"],
    "R-YWTK2PCF": ["4", "当時は調整中のため、2014年10月の《名推理》等の裁定を適用"],
    "R-RN4GXLOS": ["Xtw", "1103・1209はTF6・WC2011の検証、1402は2013年12月の遊戯王カードWikiを採用"],
    "R-2D4KOLLE": ["Xtw", "1103・1209はTF6・WC2011の検証、1402は2013年12月の遊戯王カードWikiを採用"],
    "R-P4KUL3MT": ["2t", "2012年9月の《ボルテック・バイコーン》の裁定とTF6が一致"],
    "R-H53JL1RF": ["5", "2026年10月のOCG事務局回答と一致"],
    "R-ZQPP7A0C": ["2t", "当時の遊戯王カードWikiの変遷とTF6を照合し、類似の強制効果にも適用"],
    "R-417MAETS": ["X", "2012年と2015年の回答を比較し、時間短縮を考慮して推奨"],
    "R-6MYXKKNY": ["5", "効果適用後に自身の効果が無効になった場合について、2021年4月の公式データベースの記述を採用"],
    "R-B43NUMQO": ["2", "2012年の回答を2015年と2019年の類例で補足"],
    "R-PWFH1SPV": ["2", "《E・HERO プリズマー》が《禁止令》で宣言されたカード名を得る場合の裁定を参考に、環境別の扱いを判断"],
    "R-C8HK4PJ5": ["5", "当時の直接資料がなく、2026年10月の事務局回答を適用"],
    "R-5EENUH1D": ["Xt", "旧回答と異なるTF6と2013年4月の回答が一致し、両者を採用"],
    "R-502SL006": ["Xt","《ブラック・ガーデン》の裁定記録とTF6の検証結果を照合し、2011年9月25日の回答に合わせて同カードのコントローラーの特殊召喚として数える。"],
    "R-BB524BEA": ["Xt", "2011年9月の異なる回答のうちTF6と一致した25日の回答を採用"],
    "R-9B1UF4X8": ["X", "2011年9月の回答は召喚者のみ。出す側は当サイトで判断"],
    "R-9737A208": ["Xt", "自分が両方のカードを使った場合は、2008年の国内記録と海外TCG資料を比較し、羊トークンの攻撃力を半分にする処理だけを行うとした国内記録を採用。TF6でも確認"],
    "R-ELMCCPYA": ["5t", "1103では、裏側守備表示の場合は《浅すぎた墓穴》《禁じられた聖槍》の類例から2012年2月の回答を採用。フィールドを離れた場合は当時の類例が確認できず、2008年7月の回答を採用。TF6でも両方を確認。1209・1402では2012年2月の回答を採用"],
    "R-HKEGG0TV": ["Xt", "TF6での挙動から、破壊できる植物族だけで合計する扱いを採用"],
    "R-50ZDCG2L": ["Xt", "2013年11月の回答とTF6の検証結果を踏まえ、植物族を破壊するかどうかを含めて当サイトで判断"],
    "R-LMNTORNE": ["5", "当時の直接資料がなく、2026年10月の事務局回答を適用"],
    "R-HOCROEFJ": ["2t", "当時の遊戯王カードWikiと類似の強制効果を比較し、手札に戻る場合をTF6で検証"],
    "R-JF6796ZM": ["2t", "当時の遊戯王カードWikiの変遷とTF6を照合し、類似の強制効果にも適用"],
    "R-BZVUUUAW": ["2t", "キャシーの旧記録と異なるダンディライオンの裁定とTF6を採用"],
    "R-WQLEW76P": ["4", "当時は調整中で、2014年10月の発動できる裁定を採用"],
  };

  const steps = [
    ['1', '遊戯王カードWiki・国内の裁定記録', '対象環境の処理が明確',
      '当該カードの当時の記録で処理が明確な場合は、難解を付けません。',
      'まず、遊戯王カードWikiで当該カードのマスタールール2期の裁定を確認し、当時のOCG事務局への問い合わせ記録と照らし合わせます。',
      '国内の大会記録、掲示板、個人ブログ、まとめサイト、SNSの投稿も参照します。質問の前提や回答日時を確認し、同じ回答の転載は重複して数えません。',
      '時期によって回答が異なる場合は、変更の経緯をたどり、1103・1209・1402の各環境で採用する処理を判断します。記録がない場合や「調整中」のまま結論が出ない場合は、②の類似カードを確認します。'],
    ['2', '遊戯王カードWikiで類似例を確認', '同じ条件で処理できる',
      '同じ時期の類似カードについて、遊戯王カードWikiの裁定記録を調べます。発動条件、コスト、対象、効果を処理するタイミングを比べ、違いが結論に影響しないか確認します。この欄のQ&Aには、後年の類例や当サイトの関連項目で比較できる例も含みます。'],
    ['3', '当時の海外TCG裁定', '国内OCGにも適用できる',
      '対象環境と同じ時期に、公式サポート地域で公表されたTCGの裁定や問い合わせ記録を調べます。大会記録や掲示板、ブログ、まとめサイト、SNSの投稿は、出典と日付を確認して参照します。',
      '海外の記録を読む際は、公式の回答か、プレイヤーによる報告かを確かめます。国内OCGとテキストやルールを比べ、当時の国内裁定と矛盾する処理はそのまま採用しません。'],
    ['4', 'マスタールール3期の遊戯王カードWiki', '当時のルールと整合',
      'マスタールール2期に記録が残っていない事例や「調整中」だった処理について、遊戯王カードWikiに残るマスタールール3期の記録を、移行直後から順に調べます。',
      '遊戯王カードWikiに初めて回答が載った日が、裁定の変わった日とは限りません。マスタールール3期に初めて記録が見つかった場合も、ルールやテキストの変更が処理に影響せず、当時の類例とも矛盾しなければ採用します。'],
    ['5', '最新の公式裁定とMD', '当時の条件でも成立',
      'ここまでで判断できない場合は、新マスタールール以降の公式カードデータベースやOCG事務局の回答から、確認時点で最新の公式裁定を調べます。当時と同じ条件で成立する場合に採用します。',
      'マスターデュエル（MD）で現在の処理を手動で確認します。公式回答とゲーム内の挙動は分けて記録します。'],
    ['X', '①～⑤の資料を総合した判断', '環境ごとの処理を決定',
      '資料によって回答が違う場合や、一つの資料で結論が出ない場合は、制作・監修メンバーが①～⑤の裁定記録や類例、検証結果を照らし合わせます。環境ごとに採用した処理とその理由、確認できなかった点を掲載します。',
      'この欄には、資料の相違や不足を踏まえた当サイト独自の判断例を掲載しています。個別の協議の有無を示す一覧ではありません。']
  ];
  const games = [
    ['WC2011','2011年世界大会公式ソフト','wc2011',300,270,
      '『遊戯王5D’s WORLD CHAMPIONSHIP 2011 OVER THE NEXUS』は、マスタールール2への移行前の作品です。当時に近い処理を確認し、両作品で再現できる組み合わせはTF6と比較します。エクシーズ召喚など、未対応の処理は検証できません。'],
    ['TF6','1103環境に近い時期の検証','tf6',329,392,
      '『遊戯王5D’s タッグフォース6』はマスタールール2に対応し、ＴＧやエクシーズモンスターも扱えます。1103環境に近い時期の挙動を調べ、回答が揺れていた処理を当時の記録と照合します。収録範囲やゲーム固有の仕様も考慮します。'],
    ['YGOPro','海外資料の補足・非公式','ygopro',554,554,
      'YGOProは非公式の対戦シミュレーターです。ゲーム内で再現できない処理についても裁定の記録が残っているため、当サイトではTCG圏の裁定を調べる際の補助資料にしています。',
      '版や派生ソフトによってはOCGの処理が基準です。検証に使った版と時期を確かめ、ゲームでの挙動だけを根拠にTCGの公式裁定とは判断しません。'],
    ['マスターデュエル','MD ／ 現行の処理を確認','md',800,450,
      '現行のルールにおける挙動を手動で確認します。カードのテキストや関連ルールに変更がないかを確認し、過去の環境でも同じ処理が成立するかを検討します。']
  ];

  const paragraphs = lines => lines.map(line => '<p>'+line+'</p>').join('');
  const fold = (title, ...lines) => `<details class="df-note"><summary>${title}</summary>${paragraphs(lines)}</details>`;

  function buildIndex() {
    const groups = new Map();
    for (const item of allRulings) {
      for (const entry of item.qa || []) {
        if (!isDifficultQa(entry)) continue;
        const record = evidence[entry.managementId];
        if (!record) continue;
        const [codes, reason] = record;
        const step = codes[0];
        if (!groups.has(step)) groups.set(step, new Map());
        const cards = groups.get(step);
        if (!cards.has(item.name)) cards.set(item.name, []);
        cards.get(item.name).push({entry, reason});
      }
    }
    return groups;
  }

  function cardArt(name) {
    const item = name && findCard(name);
    const original = item?.image || item?.imageVariants?.[0]?.src || item?.cardImages?.[0] || item?.coverImage;
    if (!original) {
      return `<span class="df-art df-topic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14"/></svg></span>`;
    }
    const src = window.CARD_IMAGE_PREVIEWS?.[original] || original;
    return `<span class="df-art" aria-hidden="true"><img loading="lazy" decoding="async" fetchpriority="low" alt="" src="${escapeHtml(src)}"></span>`;
  }

  function render(root) {
    const groups = buildIndex();
    function examples(key) {
      const cards = groups.get(key) || new Map();
      const count = [...cards.values()].reduce((sum, rows) => sum + rows.length, 0);
      return `<details class="df-list" data-group="${key}"><summary><span>関連する難解Q&A</span><b>${count}件</b></summary><div class="df-results"></div></details>`;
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
        <details class="df-card"><summary>${cardArt(name)}<span>${escapeHtml(displayBfText(name))}</span></summary>
          ${rows.map(({entry, reason}) => `<a data-flow-qa="${escapeHtml(entry.managementId)}" href="${escapeHtml(qaShareUrl(name, entry.managementId, '', 'all'))}">
          <span>${escapeHtml(displayBfText(cleanQaText(entry.question)))}</span>
          <small>${escapeHtml(reason)}</small><strong>この裁定を開く <span aria-hidden="true">↗</span></strong></a>`).join('')}
        </details>`).join('');
      for (const image of results.querySelectorAll('.df-art img')) {
        image.addEventListener('error', () => { image.parentElement.outerHTML = cardArt(); }, {once:true});
      }
    }
    root.innerHTML = `
      <section class="df-dates" aria-labelledby="df-dates-title">
        <h3 id="df-dates-title">各環境における裁定の採用時期</h3>
        <p>環境名から誤解されやすい点ですが、当サイトでは、原則として<strong>各環境の終了時期に最も近い裁定</strong>を優先して採用しています。</p>
        <p>例えば、1103環境は2011年3月から同年8月末までの環境です。そのため、2011年3月時点から裁定が変更されていた場合は、2011年9月付近の裁定を優先して採用しています。</p>
        <p>1209・1402環境についても同様に、当時の裁定記録や裁定変更の経緯を踏まえ、各環境において最も適切と考えられる処理を採用しています。</p>
        <p class="df-dates-note">※各環境で使用できるカードの収録期限と、裁定を判断する際に参照する資料の時期は、必ずしも一致しません。</p>
      </section>
      <div class="df-intro">
        <div class="df-formats">対象環境 <b>1103</b><b>1209</b><b>1402</b></div>
        <p>上から順に確認し、条件を満たせばその段階で採用します。判断できない場合は次へ進みます。</p>
        <div class="df-key"><span>＋ 詳しい基準</span><span>↓ 次の資料へ</span><span>✓ 採用決定</span></div>
      </div>
      <div class="df-caption">難解Q&amp;Aの分類 <b>試行版</b></div>
      <p class="df-explain">難解Q&Aは、採用した裁定の根拠に応じて、②・③・④・⑤・Xのいずれかに掲載しています。カード名を開くと、質問と分類理由を確認できます。</p>
      <ol class="df-path">${steps.map(([code, title, condition, ...lines]) => `
        <li><span class="df-n">${code}</span><div class="df-stage">
          <details class="df-main"><summary>${title}</summary>${paragraphs(lines)}</details>
          <div class="df-outcome"><span>${condition}</span><i aria-hidden="true"></i><b>✓ 採用</b></div>
          ${code === '1' ? '' : examples(code)}
        </div></li>`).join('')}</ol>
      <h3>記録の調べ方と補足</h3>
      ${fold('当時の記録をたどる方法',
        '閉鎖・削除・更新により、通常の検索では読めなくなった国内外のページがあまたに存在します。',
        '当サイトでは<a href="https://web.archive.org/" target="_blank" rel="noopener noreferrer">Wayback Machine</a>などで必要に応じてまずは国内、なければ海外の裁定情報について、該当時期まで遡り、掲示板レベルから公式の記事まで、ありとあらゆる記録を可能な限り収集し、一覧にまとめて照合及び検証を行っております。')}
      <details class="df-note"><summary>当時のプレイヤーへのヒアリング</summary>
        <p>当時、実際に対戦していたプレイヤーに、大会での処理や当時の運用を伺います。聞き取った内容は、資料を探す手がかりや、記録の内容を確かめるための補足情報として扱います。</p>
        <p>発言者の知名度や実績にかかわらず、特定の方の証言だけで採用する裁定を決めることはありません。記憶の違いや地域差も考慮し、同時期の資料や他の記録と照合します。</p>
      </details>
      ${fold('「！」マークと裁定の見直し','「！」は、調整中のままの処理や記録が食い違う事例、当該カードの回答より類例を優先した事例など、特に判断に注意が必要なQ&Aの目印です。段階の番号だけで一律に決まるものではありません。','掲載内容には当サイトの判断を含みます。大会では当日の運営・ジャッジの判断を優先してください。新しい資料や検証結果が見つかった場合は、掲載済みの裁定も再検討し、必要に応じて修正します。')}
      <h3>検証に使うゲーム・ツール</h3>
      <p class="df-explain">裁定記録や類似カードから判断した処理を、WC2011・TF6などのゲームでも確認しています。画像や名称をタップすると、検証方法が開きます。</p>
      ${games.map(([title, label, file, w, h, ...lines]) => `
        <details class="df-game"><summary><span class="df-cover df-cover-${file}"><img src="./flow-${file}.jpg" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></span><span>${title}<small>${label}</small></span></summary>
          ${paragraphs(lines)}
        </details>`).join('')}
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
