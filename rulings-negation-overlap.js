// 現行の管理IDで既存のQ&Aを並べ替え、指定された2件の回答と難解設定を更新する。
window.NEGATION_OVERLAP_REVISIONS = [
  {
    name: "エフェクト・ヴェーラー",
    qa: [
      { managementId: "R-5V9IZ9EX" },
      { managementId: "R-OW3V6ZJS" },
      { managementId: "R-IXICEWHE" },
      { managementId: "R-MOG7L5TO" },
      {
        managementId: "R-UIL9MVPD",
        difficult: true,
        answer: "いいえ、発動できません。\n\nこのカードは効果を無効にする処理だけを行うため、既に効果が無効になっているモンスターを対象に発動することはできません。《禁じられた聖杯》のように、攻撃力を変化させる処理も行うカードとは扱いが異なります。\n\n[[補足:当時の裁定記録と採用した扱い]]\n2012年12月のWikiでは、《デモンズ・チェーン》が適用されているモンスターを対象に、このカードの効果を発動できるとされていました。その後、2013年5月には、《スキルドレイン》《デモンズ・チェーン》によって既に効果が無効になっているモンスターには発動できないとの回答が記録されています。\n\n本サイトでは、2012年12月の回答は、モンスター効果の無効化を重ねて適用する場合のルールが十分に整備されていなかった時期の扱いと判断しています。3環境とも、その後に整備された、効果を無効にするほかに行う処理があるかどうかで重ね掛けの可否を判断する扱いを採用します。\n[[/補足]]"
      },
      { managementId: "R-BOF676SC" },
      { managementId: "R-QOYCLIDW" },
      { managementId: "R-IZF3TKDK" },
      { managementId: "R-S91G14PU" },
      { managementId: "R-I94S7OM6" },
      { managementId: "R-INMIKP1G" },
      { managementId: "R-461942TK" },
      { managementId: "R-L0BAXBAJ" },
      { managementId: "R-017PBX9B" },
      { managementId: "R-YOEZ3KW8" },
      { managementId: "R-9PW326NZ" },
      { managementId: "R-KZ6E1LV9" },
      { managementId: "R-ZAI56FXS" },
      { managementId: "R-I61EWU48" },
      { managementId: "R-X8O6Y936" },
    ]
  },
  {
    name: "デモンズ・チェーン",
    qa: [
      { managementId: "R-LO8O6Z0T" },
      { managementId: "R-WSK3ULJV" },
      { managementId: "R-MMF1280Q" },
      { managementId: "R-WLQQVWXS" },
      { managementId: "R-JMGPULAG" },
      { managementId: "R-OS3ZYBEE" },
      { managementId: "R-DYNGHE85" },
      {
        managementId: "R-CPEURXRN",
        difficult: true,
        answer: "はい、発動できます。このカードには、対象のモンスターの効果を無効にするほかに、そのモンスターの攻撃を封じる効果もあるためです。\n\n[[補足:当時の裁定記録と採用した扱い]]\n2013年9月のWikiでは、《エフェクト・ヴェーラー》によって既に効果が無効になっている効果モンスターを対象に、このカードは発動できないとされていました。その後、マスタールール3への移行前の2014年3月17日には、同じ状況で発動できるとの回答が記録されています。\n\n本サイトでは、2013年9月の回答は、モンスター効果の無効化を重ねて適用する場合のルールが十分に整備されていなかった時期の扱いと判断しています。3環境とも、その後に整備された、効果を無効にするほかに行う処理があるかどうかで重ね掛けの可否を判断する扱いを採用します。\n[[/補足]]"
      },
      { managementId: "R-218D4E5F" },
      { managementId: "R-VAHOCEMV" },
      { managementId: "R-6HI7ASZA" },
      { managementId: "R-8AHHDJAY" },
      { managementId: "R-ZGX9K3LL" },
      { managementId: "R-1KALX3AV" },
      { managementId: "R-9J1ETS1A" },
      { managementId: "R-H53JL1RF" },
    ]
  },
  {
    name: "スキルドレイン",
    qa: [
      { managementId: "R-VF1HHP2A" },
      { managementId: "R-Z0NZ0YPM" },
      { managementId: "R-78FK6EYV" },
      { managementId: "R-A01VTDSI" },
      { managementId: "R-N0TDUZNT" },
      { managementId: "R-LFFPVK19" },
    ]
  },
  {
    name: "禁じられた聖杯",
    qa: [
      { managementId: "R-ZLSKUZ7D" },
      { managementId: "R-9XH90XX2" },
      { managementId: "R-Z3U27ID0" },
      { managementId: "R-6U2HA3XZ" },
      { managementId: "R-NBRR752Q" },
      { managementId: "R-6Q04OP9R" },
      { managementId: "R-C0GSACKC" },
      { managementId: "R-KT1PZISA" },
      { managementId: "R-3OOG002Z" },
      { managementId: "R-DRRPYD0O" },
      { managementId: "R-B9D8B22W" },
      { managementId: "R-1TI6ACDB" },
      { managementId: "R-4XBO01U2" },
      { managementId: "R-6V3DPTQO" },
      { managementId: "R-WD5SSDNU" },
      { managementId: "R-9CM861DE" },
      { managementId: "R-2600VIWH" },
    ]
  },
];
