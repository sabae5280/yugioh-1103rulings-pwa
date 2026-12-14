window.RULINGS.push(
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "ドラゴン族",
  "attack": 1600,
  "defense": 600,
  "level": 4,
  "name": "ミラージュ・ドラゴン",
  "reading": "ミラージュ・ドラゴン",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-6196.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■相手の罠カードの発動を封じる効果\n▷モンスターゾーンで適用する永続効果。\n▷このカードが自分のモンスターゾーンに表側表示で存在する限り、お互いのバトルフェイズ中、相手は罠カードを発動できない。\n▷バトルフェイズのスタートステップに入った時点から適用する。\n▷既に表側表示で存在する罠カードの効果の発動は封じない。",
  "qa": [
    {
      "managementId": "R-01J6OY8C",
      "question": "相手のモンスターゾーンにこのカードが表側表示で存在しています。相手のバトルフェイズのスタートステップに、自分は《威嚇する咆哮》を発動できますか？",
      "answer": "いいえ、発動できません。\nスタートステップに入った時点で、既にこのカードの効果が適用されています。\n相手の最初の攻撃宣言を防ぐには、メインフェイズ１の終了時までに《威嚇する咆哮》を発動する必要があります。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    },
    {
      "managementId": "R-01GTPPXQ",
      "question": "相手のモンスターゾーンにこのカードが表側表示で存在しています。相手モンスターの攻撃宣言時に、自分フィールドに既に表側表示で存在する《モンスターＢＯＸ》の効果は発動しますか？",
      "answer": "はい、発動します。\nこのカードの効果によって封じられるのは罠カードの発動です。既に表側表示で存在する罠カードの効果の発動は封じられません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "スタートステップ",
  "originalReferenceStage": "スタートステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター",
    "特殊召喚"
  ],
  "attribute": "光属性",
  "race": "天使族",
  "attack": 2000,
  "defense": 1800,
  "level": 6,
  "name": "神聖なる魂",
  "reading": "ホーリーシャイン・ソウル",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5251.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■手札からの特殊召喚手順\n▷このカードは通常召喚できない。\n▷自分の墓地から光属性モンスター２体を除外し、手札から特殊召喚する。\n▷墓地のモンスターを除外するのは特殊召喚の手順であり、モンスター効果として扱わない。この特殊召喚はチェーンブロックを作らない。\n\n■相手モンスターの攻撃力を下げる効果\n▷モンスターゾーンで適用する永続効果。\n▷このカードが自分のモンスターゾーンに表側表示で存在する限り、相手のバトルフェイズ中のみ、相手フィールドのモンスター全ての攻撃力は300ダウンする。\n▷相手のバトルフェイズのスタートステップに入った時点から適用する。",
  "qa": [
    {
      "managementId": "R-00T2UR8I",
      "question": "自分のこのカードで相手モンスターに攻撃する場合、その相手モンスターの攻撃力は300ダウンしますか？",
      "answer": "いいえ、ダウンしません。\nこのカードの効果は相手のバトルフェイズ中にのみ適用されるため、自分のバトルフェイズ中には適用されません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "スタートステップ",
  "originalReferenceStage": "スタートステップ"
},
{
  "type": "trap",
  "cardClass": "normal",
  "trapType": "通常罠",
  "name": "威嚇する咆哮",
  "reading": "いかくするほうこう",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-6278.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■相手の攻撃宣言を封じる効果\n▷対象を取らない通常罠。\n▷ダメージステップ中には発動できない。\n▷このカードの効果処理後、ターン終了時まで相手は攻撃宣言を行えない。\n▷既に宣言された攻撃を無効にする効果ではない。\n▷相手の最初の攻撃を防ぐには、バトルフェイズのスタートステップなど、その攻撃宣言より前に発動する必要がある。",
  "qa": [
    {
      "managementId": "R-01X8VV4S",
      "question": "相手モンスターの攻撃宣言時にこのカードを発動した場合、その攻撃を防ぐことはできますか？",
      "answer": "いいえ、防ぐことはできません。\n既に攻撃宣言が行われているため、その攻撃は続行します。\nただし、このカードの効果処理後、そのターン中に相手が新たに攻撃宣言を行うことはできません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "スタートステップ",
  "originalReferenceStage": "スタートステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "闇属性",
  "race": "魔法使い族",
  "attack": 2000,
  "defense": 800,
  "level": 4,
  "name": "ダーク・エルフ",
  "reading": "ダーク・エルフ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-4557.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■攻撃宣言の際に1000LPを払う効果\n▷モンスターゾーンで適用する永続効果。\n▷このカードで攻撃宣言を行う際に、自分は1000LPを払う。\n▷LPを払う際にチェーンブロックは作らない。\n▷このカードの効果が無効になっている場合は、LPを払わずに攻撃宣言を行える。",
  "qa": [
    {
      "managementId": "R-0075CBOW",
      "question": "《スキルドレイン》の効果によってこのカードの効果が無効になっている場合、攻撃宣言の際に1000LPを払う必要がありますか？",
      "answer": "いいえ、払う必要はありません。\n攻撃宣言の際に1000LPを払う永続効果も無効になっているため、LPを払わずに攻撃宣言を行えます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "闇属性",
  "race": "アンデット族",
  "attack": 2000,
  "defense": 1400,
  "level": 5,
  "name": "ノーブル・ド・ノワール",
  "reading": "ノーブル・ド・ノワール",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5020.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■相手モンスターの攻撃対象を自分が選択する効果\n▷モンスターゾーンで適用する永続効果。\n▷このカードが自分のモンスターゾーンに表側表示で存在する限り、相手モンスターの攻撃対象は自分が選択する。\n▷相手が攻撃宣言を行い、攻撃対象を選択した後、自分がその攻撃モンスターの攻撃可能な対象の中から攻撃対象を選択する。\n▷攻撃対象を選択する際にチェーンブロックは作らない。",
  "qa": [
    {
      "managementId": "R-01CYA21I",
      "question": "相手のモンスターが直接攻撃とモンスターへの攻撃の両方を行える状態で、相手が直接攻撃を宣言しました。\nこのカードの効果で、自分フィールドのモンスターを攻撃対象に選択できますか？",
      "answer": "はい、選択できます。\nその攻撃モンスターが攻撃可能な対象の中から、自分が攻撃対象を選択します。\n\nただし、直接攻撃しか行えないモンスターの場合は、自分フィールドのモンスターを攻撃対象に選択することはできません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "雷族",
  "attack": 1000,
  "defense": 500,
  "level": 4,
  "name": "エレキングコブラ",
  "reading": "エレキングコブラ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【エレキ】"
  ],
  "image": "./mr2-battle-9746.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■直接攻撃できる効果\n▷モンスターゾーンで適用する永続効果。相手フィールドにモンスターが存在する場合も、直接攻撃できる。\n\n■デッキから「エレキ」モンスターを手札に加える効果\n▷モンスターゾーンで発動する誘発効果。対象を取らない。\n▷このカードが直接攻撃で相手に戦闘ダメージを与えた[DS表④ダメージ計算後]に、必ず発動する。\n▷効果処理時に、自分のデッキから「エレキ」モンスター１体を手札に加える。\n▷モンスター同士の戦闘で相手に戦闘ダメージを与えた場合は発動しない。",
  "qa": [
    {
      "managementId": "R-01UKJ4LJ",
      "question": "このカードが相手の攻撃表示モンスターと戦闘を行い、相手に戦闘ダメージを与えました。\nこの場合、デッキから「エレキ」モンスターを手札に加える効果は発動しますか？",
      "answer": "いいえ、発動しません。\nこのカードの効果は、直接攻撃によって相手に戦闘ダメージを与えた場合にのみ発動します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "機械族",
  "attack": 0,
  "defense": 0,
  "level": 1,
  "name": "サイバー・ヴァリー",
  "reading": "サイバー・ヴァリー",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-7413.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■３種類の効果\n▷発動する効果によって、発動できるタイミングと除外を行う時点が異なる。\n\n■攻撃対象に選択された時のドロー\n▷表側表示のこのカードが相手の攻撃対象に選択された時、このカードを除外して発動できる。１枚ドローし、その後バトルフェイズを終了する。\n\n■モンスター２体を除外してドロー\n▷自分のメインフェイズに、このカード以外の自分の表側表示モンスター１体を対象として発動する。効果処理でそのモンスターとこのカードを除外し、その後２枚ドローする。\n\n■墓地のカードをデッキの一番上に戻す\n▷自分のメインフェイズに発動できる。効果処理でこのカードと手札１枚を除外し、その後、自分の墓地のカード１枚をデッキの一番上に戻す。\n[[補足:墓地のカードを選ぶタイミング（環境別）]]\n1103・1209では発動時に対象を取らない。このカードと手札１枚を除外した後、効果処理時に自分の墓地のカード１枚を選ぶ。\n1402では発動時に自分の墓地のカード１枚を対象とする。このカードと手札１枚を除外した後、その対象のカードをデッキの一番上に戻す。\nこの区分は各環境の収録テキストと当時の回答に基づく。扱いが切り替わった正確な日は未確認。\n[[/補足]]",
  "qa": [
    {
      "managementId": "R-00WN349L",
      "question": "どの効果でも、発動時にこのカードを除外しますか？",
      "answer": "いいえ。攻撃対象に選択された時だけ、発動コストとして除外します。自分のメインフェイズに発動する２種類の効果では、効果処理時に除外します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "synchro",
  "monsterTags": [
    "効果モンスター",
    "シンクロ"
  ],
  "attribute": "闇属性",
  "race": "悪魔族",
  "attack": 2600,
  "defense": 2600,
  "level": 7,
  "name": "デーモン・カオス・キング",
  "reading": "デーモン・カオス・キング",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【デーモン】"
  ],
  "image": "./mr2-battle-8816.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■相手モンスターの攻撃力と守備力を入れ替える\n▷このカードの攻撃宣言時に発動できる。相手フィールドの表側表示モンスター全てについて、効果処理時の攻撃力と守備力をバトルフェイズ終了時まで入れ替える。",
  "qa": [
    {
      "managementId": "R-00HXGRP9",
      "question": "このカードが相手モンスターに攻撃された場合にも、攻撃力と守備力を入れ替えられますか？",
      "answer": "いいえ、このカード自身が攻撃宣言した時に発動できます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター",
    "チューナー"
  ],
  "attribute": "闇属性",
  "race": "サイキック族",
  "attack": 1200,
  "defense": 400,
  "level": 2,
  "name": "クレボンス",
  "reading": "クレボンス",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-7716.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■自分への攻撃を無効にする\n▷表側表示のこのカードが攻撃対象に選択された時、８００ＬＰを払って発動できる。その攻撃を無効にする。１ターンに１度の制限はない。",
  "qa": [
    {
      "managementId": "R-00VL20TT",
      "question": "１体目の攻撃をこのカードの効果で無効にした後、別のモンスターがこのカードを攻撃した場合、再び発動できますか？",
      "answer": "はい、新たに８００ＬＰを払って、その攻撃も無効にできます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "戦士族",
  "attack": 1700,
  "defense": 100,
  "level": 4,
  "name": "タスケナイト",
  "reading": "タスケナイト",
  "environments": [
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-10027.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■墓地から特殊召喚してバトルフェイズを終了する\n▷自分の手札が０枚で、このカードが墓地に存在する場合、相手モンスターの攻撃宣言時に発動できる。このカードを特殊召喚し、バトルフェイズを終了する。同名カードを含めてデュエル中に１度しか使用できない。",
  "qa": [
    {
      "managementId": "R-01AKL1F2",
      "question": "効果にチェーンして墓地のこのカードが除外された場合、バトルフェイズは終了しますか？",
      "answer": "いいえ、終了しません。このカードを墓地から特殊召喚できなかったためです。",
      "environments": [
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "continuous",
  "trapType": "永続罠",
  "name": "モンスターＢＯＸ",
  "reading": "モンスターボックス",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5113.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■攻撃モンスターの攻撃力を０にする\n▷表側表示で存在する場合、相手モンスターの攻撃宣言時に必ず効果が発動する。効果処理時にコインの裏表を当てると、その攻撃モンスターの攻撃力はバトルフェイズ終了時まで０になる。セットしたこのカードは、攻撃宣言時に表にしてこの処理を行うこともできる。\n\n■スタンバイフェイズの支払い\n▷自分のスタンバイフェイズごとに５００ＬＰを払う。払わない場合はこのカードを破壊する。",
  "qa": [
    {
      "managementId": "R-015G0AG8",
      "question": "コイントスを当てた後、ダメージ計算までにこのカードがフィールドを離れた場合、攻撃力は０のままですか？",
      "answer": "いいえ、０にする効果の適用がなくなります。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    },
    {
      "managementId": "R-00TNG70E",
      "question": "自分の《モンスターＢＯＸ》と《旅人の試練》がすでに表側表示で存在します。相手の攻撃宣言時に両方の効果を発動する場合、どちらを先に処理しますか？",
      "answer": "この２枚だけなら、強制発動の《モンスターＢＯＸ》がチェーン１、任意発動の《旅人の試練》がチェーン２となり、《旅人の試練》から処理します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "continuous",
  "trapType": "永続罠",
  "name": "旅人の試練",
  "reading": "たびびとのしれん",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5439.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■カードの種類を当て、外れた場合に手札に戻す\n▷相手モンスターの攻撃宣言時に発動できる。相手は自分の手札をランダムに１枚選び、その種類を宣言する。宣言と異なる場合、その攻撃モンスターを持ち主の手札に戻す。表側表示で存在する場合も、攻撃のたびに発動するかを選べる。",
  "qa": [
    {
      "managementId": "R-0193LWLV",
      "question": "同じ攻撃宣言に対し、表側表示のこのカードの効果にさらに同じカードの効果をチェーンできますか？",
      "answer": "いいえ、同じ攻撃宣言に対して、このカード１枚の効果を繰り返しチェーンすることはできません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "spell",
  "cardClass": "field",
  "spellType": "フィールド魔法",
  "name": "ゴーストリック・パレード",
  "reading": "ゴーストリック・パレード",
  "environments": [
    "1402"
  ],
  "specialTags": [
    "【ゴーストリック】"
  ],
  "image": "./mr2-battle-11092.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■裏側守備表示モンスターと直接攻撃\n▷お互いに裏側守備表示モンスターを攻撃できない。相手のモンスターが全て裏側守備表示の場合、攻撃側のプレイヤーは相手に直接攻撃できる。\n\n■「ゴーストリック」カードを手札に加える\n▷相手モンスターの直接攻撃宣言時、自分のデッキから「ゴーストリック」カード１枚を手札に加える効果を発動できる。\n\n■相手が受けるダメージ\n▷このカードが適用されている間、このカードのコントローラーから見て相手が受ける戦闘ダメージ・効果ダメージは全て０になる。",
  "qa": [
    {
      "managementId": "R-01OGDGSF",
      "question": "自分のこのカードの効果で相手モンスターが直接攻撃した場合、自分が受けるダメージも０になりますか？",
      "answer": "いいえ、自分が受けるダメージには適用されません。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "continuous",
  "trapType": "永続罠",
  "name": "心鎮壷のレプリカ",
  "reading": "シン・ツェン・フーのレプリカ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-9368.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■セットされた魔法・罠カードの発動を封じる\n▷自分または相手フィールドにセットされた魔法・罠カード１枚を対象として発動する。このカードが適用されている間、対象のカードは発動できない。\n\n■このカードの発動にチェーンできない\n▷お互いに、このカードの発動に対して魔法・罠・モンスターの効果を発動できない。",
  "qa": [
    {
      "managementId": "R-00SYJ84W",
      "question": "自分の攻撃宣言時、最初のチェーンで自分がこのカードをチェーン１に発動しました。処理後、相手はその攻撃宣言に対して《聖なるバリア －ミラーフォース－》を発動できますか？",
      "answer": "いいえ、このカードにチェーンできず、その処理後には攻撃宣言時の発動機会を過ぎています。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "normal",
  "trapType": "通常罠",
  "name": "聖なるバリア －ミラーフォース－",
  "reading": "せいなるバリア　－ミラーフォース－",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-mirror-force.jpg",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■相手の攻撃表示モンスターを全て破壊する\n▷相手モンスターの攻撃宣言時に発動できる。効果処理時に相手フィールドに存在する攻撃表示モンスターを全て破壊する。",
  "qa": [
    {
      "managementId": "R-01VX3F5H",
      "question": "相手の攻撃モンスター以外にも、攻撃表示と守備表示のモンスターが存在します。どのモンスターを破壊しますか？",
      "answer": "相手の攻撃表示モンスターを全て破壊します。守備表示モンスターは破壊しません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "normal",
  "trapType": "通常罠",
  "name": "邪神の大災害",
  "reading": "じゃしんのだいさいがい",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5493.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■フィールドの魔法・罠カードを全て破壊する\n▷相手モンスターの攻撃宣言時に発動できる。お互いのフィールドの魔法・罠カードを全て破壊する。表側表示・セットのどちらも含む。",
  "qa": [
    {
      "managementId": "R-01RYRX7K",
      "question": "相手が直接攻撃を宣言した時でも、このカードを発動できますか？",
      "answer": "はい、発動できます。自分フィールドの魔法・罠カードも破壊します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "normal",
  "trapType": "通常罠",
  "name": "魔法の筒",
  "reading": "マジック・シリンダー",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5124.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■攻撃を無効にしてダメージを与える\n▷相手モンスターの攻撃宣言時、攻撃モンスター１体を対象として発動する。その攻撃を無効にし、そのモンスターの攻撃力分の効果ダメージを相手に与える。",
  "qa": [
    {
      "managementId": "R-00DLFMMU",
      "question": "攻撃モンスターがこのカードの効果処理前にフィールドを離れた場合、相手にダメージを与えますか？",
      "answer": "いいえ、その攻撃を無効にできないため、ダメージを与えません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "闇属性",
  "race": "悪魔族",
  "attack": 0,
  "defense": 0,
  "level": 4,
  "name": "血涙のオーガ",
  "reading": "けつるいのオーガ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-8616.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■２回目の直接攻撃に対する特殊召喚\n▷相手ターンの同じバトルフェイズ中、２回目の直接攻撃が宣言された時に手札で発動できる。１回目の直接攻撃を無効にした場合、その攻撃は回数に数えない。\n\n■１回目の直接攻撃を行ったモンスターの攻守を参照する\n▷自身の効果で特殊召喚した時に発動する。１回目に直接攻撃したモンスターがフィールドに表側表示で存在する場合、このカードの攻撃力・守備力をそのモンスターと同じ数値にする。\n\n■攻撃対象を制限する\n▷自身の効果で特殊召喚したターン、このカードが表側表示で存在する限り、相手はこのカード以外のモンスターを攻撃対象に選べない。",
  "qa": [
    {
      "managementId": "R-01OJ5Z1Y",
      "question": "１回目に直接攻撃したモンスターがすでにフィールドを離れています。２回目の直接攻撃宣言時にこのカードを特殊召喚できますか？",
      "answer": "はい、特殊召喚できます。参照するモンスターが表側表示で存在しないため、このカードの攻撃力・守備力は変化しません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "闇属性",
  "race": "悪魔族",
  "attack": 800,
  "defense": 0,
  "level": 1,
  "name": "ゴーストリック・ランタン",
  "reading": "ゴーストリック・ランタン",
  "environments": [
    "1402"
  ],
  "specialTags": [
    "【ゴーストリック】"
  ],
  "image": "./mr2-battle-10747.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■表側表示で召喚する条件\n▷自分フィールドに表側表示の「ゴーストリック」モンスターが存在する場合に表側表示で召喚できる。セットする際にはこの条件を満たす必要はない。\n\n■自身を裏側守備表示にする\n▷自分のメインフェイズに１ターンに１度発動できる。このカードを裏側守備表示にする。\n\n■攻撃を無効にして手札から特殊召喚する\n▷相手の直接攻撃宣言時、または自分の表側表示の「ゴーストリック」モンスターが攻撃対象に選択された時に発動できる。その攻撃を無効にし、このカードを手札から裏側守備表示で特殊召喚する。",
  "qa": [
    {
      "managementId": "R-009JKZVF",
      "question": "裏側守備表示の「ゴーストリック」モンスターが攻撃された時、手札のこのカードを発動できますか？",
      "answer": "いいえ、発動できません。攻撃対象が裏側守備表示の場合、「ゴーストリック」モンスターが攻撃対象に選択された条件を満たしません。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "trap",
  "cardClass": "continuous",
  "trapType": "永続罠",
  "name": "光の護封壁",
  "reading": "ひかりのごふうへき",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5990.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■支払ったＬＰを基準に攻撃を制限する\n▷発動時に１０００の倍数のＬＰを払う。このカードが適用されている間、払った数値以下の攻撃力を持つ相手モンスターは攻撃できない。自分のモンスターには適用しない。",
  "qa": [
    {
      "managementId": "R-001ONS9Y",
      "question": "２０００ＬＰを払ってこのカードを発動しました。相手の攻撃力２０００のモンスターは攻撃できますか？",
      "answer": "いいえ、攻撃できません。支払った数値と等しい攻撃力のモンスターも含まれます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "⓪ バトルステップ",
  "originalReferenceStage": "⓪ バトルステップ"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "地属性",
  "race": "戦士族",
  "attack": 900,
  "defense": 0,
  "level": 2,
  "name": "ミスティック・ソードマン ＬＶ２",
  "reading": "ミスティック・ソードマン　レベル２",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ＬＶ】"
  ],
  "image": "./mr2-battle-6103.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■裏側守備表示のモンスターを破壊する\n▷このカードが裏側守備表示のモンスターを攻撃した場合、[DS表①ダメージステップ開始時]に必ず発動する。攻撃対象を裏側守備表示のまま効果で破壊し、ダメージ計算を行わない。\n\n■「ＬＶ４」を特殊召喚する\n▷このカードがモンスターを戦闘で破壊したターンのエンドフェイズに、このカードを墓地へ送って発動できる。手札・デッキから《ミスティック・ソードマン ＬＶ４》１体を特殊召喚する。当時の個別回答では、相手ターンにも発動できる起動効果としている。",
  "qa": [
    {
      "managementId": "R-00R60MH3",
      "question": "このカードの効果で裏側守備表示のモンスターを破壊しただけで、そのターンのエンドフェイズに「ＬＶ４」を特殊召喚できますか？",
      "answer": "いいえ、できません。この効果による破壊は戦闘破壊に含まれません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "① ダメージステップ開始時",
  "originalReferenceStage": "① ダメージステップ開始時"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "雷族",
  "attack": 0,
  "defense": 100,
  "level": 3,
  "name": "エレキンモグラ",
  "reading": "エレキンモグラ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【エレキ】"
  ],
  "image": "./mr2-battle-9323.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■２回攻撃\n▷１度のバトルフェイズ中に２回攻撃できる。２回目の攻撃を行うかどうかは自分が選ぶ。\n\n■裏側守備表示のモンスターを破壊する\n▷このカードが裏側守備表示のモンスターを攻撃した場合、[DS表①ダメージステップ開始時]に発動できる。攻撃対象を裏側守備表示のまま効果で破壊し、ダメージ計算を行わない。",
  "qa": [
    {
      "managementId": "R-01WH77DX",
      "question": "裏側守備表示のモンスターを攻撃した場合、破壊効果を発動せずに戦闘を続けられますか？",
      "answer": "はい、続けられます。その場合は攻撃対象をダメージ計算前に表側守備表示にし、通常の戦闘を行います。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "① ダメージステップ開始時",
  "originalReferenceStage": "① ダメージステップ開始時"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "闇属性",
  "race": "機械族",
  "attack": 1200,
  "defense": 200,
  "level": 3,
  "name": "Ａ・Ｏ・Ｊ コアデストロイ",
  "reading": "アーリー・オブ・ジャスティス　コアデストロイ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【Ａ・Ｏ・Ｊ】"
  ],
  "image": "./mr2-battle-8813.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■戦闘を行う光属性モンスターを破壊する\n▷このカードが表側表示の光属性モンスターと戦闘を行う場合、[DS表①ダメージステップ開始時]に必ず発動する。その光属性モンスターを効果で破壊し、ダメージ計算を行わない。自分から攻撃する場合も、攻撃される場合も該当する。",
  "qa": [
    {
      "managementId": "R-00ITFEQA",
      "question": "このカードで裏側守備表示の光属性モンスターを攻撃した場合、破壊効果は発動しますか？",
      "answer": "いいえ、発動しません。ダメージステップ開始時には相手モンスターの属性を確認できず、表側守備表示になる時点では発動タイミングを過ぎています。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "① ダメージステップ開始時",
  "originalReferenceStage": "① ダメージステップ開始時"
},
{
  "type": "monster",
  "cardClass": "synchro",
  "monsterTags": [
    "効果モンスター",
    "シンクロ"
  ],
  "attribute": "炎属性",
  "race": "恐竜族",
  "attack": "?",
  "defense": "?",
  "level": 5,
  "name": "ジュラック・ヴェルヒプト",
  "reading": "ジュラック・ヴェルヒプト",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ジュラック】"
  ],
  "image": "./mr2-battle-8259.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■シンクロ素材から攻撃力・守備力を決定する\n▷シンクロ素材にしたモンスターの元々の攻撃力を合計し、その数値をこのカードの攻撃力・守備力とする。素材の守備力は合計しない。\n\n■裏側守備表示のモンスターを破壊する\n▷裏側守備表示のモンスターを攻撃した場合、[DS表①ダメージステップ開始時]に発動できる。ダメージ計算を行わず、裏側守備表示のまま攻撃対象を破壊する。",
  "qa": [
    {
      "managementId": "R-01QVZK32",
      "question": "素材にしたモンスターの元々の攻撃力が１０００と１８００の場合、このカードの攻撃力・守備力はいくつになりますか？",
      "answer": "どちらも２８００になります。攻撃力・守備力の両方に、素材の元々の攻撃力の合計を用います。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "① ダメージステップ開始時",
  "originalReferenceStage": "① ダメージステップ開始時"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "戦士族",
  "attack": 1800,
  "defense": 1000,
  "level": 4,
  "name": "忍者マスター ＳＡＳＵＫＥ",
  "reading": "にんじゃマスター　サスケ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【忍者】"
  ],
  "image": "./mr2-battle-6111.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■表側守備表示のモンスターを破壊する\n▷表側守備表示のモンスターを攻撃した場合、[DS表①ダメージステップ開始時]に必ず発動する。そのモンスターを効果で破壊し、ダメージ計算を行わない。",
  "qa": [
    {
      "managementId": "R-00NZUZZM",
      "question": "裏側守備表示のモンスターを攻撃し、ダメージ計算前に表側守備表示になりました。このカードの効果で破壊しますか？",
      "answer": "いいえ、破壊しません。ダメージステップ開始時に攻撃対象が表側守備表示である必要があります。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "① ダメージステップ開始時",
  "originalReferenceStage": "① ダメージステップ開始時"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "風属性",
  "race": "戦士族",
  "attack": 1200,
  "defense": 1200,
  "level": 4,
  "name": "一撃必殺侍",
  "reading": "いちげきひっさつざむらい",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-6185.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■コイントスで戦闘の相手を破壊する\n▷表側表示のこのカードが相手モンスターと戦闘を行う場合、[DS表①ダメージステップ開始時]に必ず発動する。コインの裏表を当てれば相手モンスターを効果で破壊する。裏側守備表示のモンスターを攻撃した場合も、表側にする前に行う。",
  "qa": [
    {
      "managementId": "R-01XB60O5",
      "question": "裏側守備表示のこのカードが攻撃され、ダメージ計算前に表側守備表示になった場合、コイントスを行いますか？",
      "answer": "いいえ、行いません。このカード自身が表側表示になった時には発動タイミングを過ぎています。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    },
    {
      "managementId": "R-005IIN9P",
      "question": "表側守備表示のこのカードを相手の《ドリルロイド》が攻撃しました。どちらが先に発動しますか？",
      "answer": "ダメージステップ開始時にこのカードが先に発動します。コイントスを当てて《ドリルロイド》を破壊した場合、その破壊効果は発動しません。外れた場合はダメージ計算前に《ドリルロイド》の効果が発動します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "① ダメージステップ開始時",
  "originalReferenceStage": "① ダメージステップ開始時"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "戦士族",
  "attack": 1800,
  "defense": 1200,
  "level": 4,
  "name": "ライトロード・パラディン ジェイン",
  "reading": "ライトロード・パラディン　ジェイン",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ライトロード】"
  ],
  "image": "./mr2-battle-7591.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■自分から攻撃する戦闘で攻撃力が上がる\n▷相手モンスターに攻撃するダメージステップの間、このカードの攻撃力は３００アップする。攻撃力を上げる際にチェーンブロックは作らない。\n\n■デッキの上から２枚を墓地へ送る\n▷自分のエンドフェイズに、このカードが自分のモンスターゾーンに表側表示で存在する場合に必ず発動する。自分のデッキの上からカードを２枚墓地へ送る。\n▷1103・1209環境では、効果処理時にもこのカードが自分のモンスターゾーンに表側表示で存在する場合に、デッキの上からカードを２枚墓地へ送る。\n▷1402環境では、効果処理時にこのカードが自分のモンスターゾーンに表側表示で存在しなくなっていても、デッキの上からカードを２枚墓地へ送る。",
  "qa": [
    {
      "managementId": "R-01HPQFR2",
      "question": "相手モンスターから攻撃された場合や、自分が直接攻撃する場合にも、攻撃力は３００アップしますか？",
      "answer": "いいえ、どちらの場合もアップしません。自分から相手モンスターに攻撃する戦闘で適用します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前",
  "errataNotice": {
    "text": "このカードには、裁定・効果処理に影響するテキストの変更（エラッタ）があります。使用する環境に対応したテキストを確認してください。",
    "detail": "1103・1209環境ではエラッタ前、1402環境ではエラッタ後のテキストを使用します。 環境による違い：エンドフェイズの墓地送り効果の処理が異なります。詳細は概要欄を確認してください。"
  },
  "imageVariants": [
    {
      "src": "./mr2-battle-7591.webp",
      "caption": "エラッタ前／対応：1103環境・1209環境"
    },
    {
      "src": "./mr2-battle-jain-ds14-jpl04.jpg",
      "caption": "エラッタ後／対応：1402環境"
    }
  ]
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター",
    "チューナー"
  ],
  "attribute": "光属性",
  "race": "雷族",
  "attack": 1500,
  "defense": 1500,
  "level": 4,
  "name": "ヴァイロン・プリズム",
  "reading": "ヴァイロン・プリズム",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ヴァイロン】"
  ],
  "image": "./mr2-battle-9378.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■墓地から装備カードになる\n▷このカードがモンスターゾーンから墓地へ送られた場合、５００ＬＰを払い、自分の表側表示モンスター１体を対象として発動できる。このカードをそのモンスターに装備する。戦闘で破壊されて墓地へ送られた場合は[DS表⑥ダメージステップ終了時]に発動できる。\n\n■装備モンスターの攻撃力を上げる\n▷装備モンスターが戦闘を行うダメージステップの間、その攻撃力は１０００アップする。装備モンスターが攻撃を受ける場合にも適用する。",
  "qa": [
    {
      "managementId": "R-016501IX",
      "question": "装備モンスターが攻撃された時、攻撃力を１０００アップするために効果を発動しますか？",
      "answer": "いいえ、発動の必要はありません。装備カードの効果がチェーンブロックを作らずに適用されます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    },
    {
      "question": "《ヴァイロン・プリズム》を装備しているモンスターの攻撃力・守備力が《ＢＦ－疾風のゲイル》の効果で半分になりました。その後、そのモンスターが戦闘を行うダメージステップの間、攻撃力は１０００アップしますか？",
      "answer": "いいえ、アップしません。そのダメージステップの間も、装備モンスターの攻撃力は《ＢＦ－疾風のゲイル》の効果で半分になった数値のままです。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ],
      "managementId": "R-017JI9SW"
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "機械族",
  "attack": 1500,
  "defense": 1000,
  "level": 4,
  "name": "サイバー・ドラゴン・ツヴァイ",
  "reading": "サイバー・ドラゴン・ツヴァイ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【サイバー・ドラゴン】"
  ],
  "image": "./mr2-battle-8646.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■自分から攻撃する戦闘で攻撃力が上がる\n▷相手モンスターに攻撃するダメージステップの間、このカードの攻撃力は３００アップする。相手から攻撃された場合と直接攻撃の場合には適用しない。\n\n■フィールドでカード名を変更する\n▷自分のメインフェイズに１ターンに１度、手札の魔法カード１枚を相手に見せて発動できる。エンドフェイズまでこのカードのカード名を《サイバー・ドラゴン》として扱う。\n\n■墓地でのカード名\n▷墓地に存在する間は、手札の魔法カードを相手に見せることなく、このカードのカード名を《サイバー・ドラゴン》として扱う。",
  "qa": [
    {
      "managementId": "R-00JHMU1B",
      "question": "フィールドでカード名を変更する効果を発動していない場合でも、墓地では《サイバー・ドラゴン》として扱いますか？",
      "answer": "はい、墓地に存在する限り《サイバー・ドラゴン》として扱います。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "synchro",
  "monsterTags": [
    "効果モンスター",
    "シンクロ"
  ],
  "attribute": "風属性",
  "race": "ドラゴン族",
  "attack": 2000,
  "defense": 1100,
  "level": 6,
  "name": "ドラグニティナイト－ゲイボルグ",
  "reading": "ドラグニティナイト－ゲイボルグ",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ドラグニティ】"
  ],
  "image": "./mr2-battle-8414.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■ダメージ計算時まで攻撃力を上げられる\n▷このカードが戦闘を行うダメージステップに１度、自分の墓地の鳥獣族モンスター１体を除外して発動できる。このカードの攻撃力は、エンドフェイズまで除外したモンスターの攻撃力分アップする。\n▷[DS表③ダメージ計算時]が最後の発動機会。[DS表①ダメージステップ開始時]・[DS表②ダメージ計算前]にも発動できる。\n[[補足:現行テキストとの違い]]\nマスタールール２ではダメージ計算時にも発動できる。現行テキストで指定されている発動範囲は、ダメージステップ開始時からダメージ計算前まで。\n[[/補足]]",
  "qa": [
    {
      "managementId": "R-01H2NHVH",
      "question": "相手ターンにこのカードが攻撃された場合も、ダメージ計算時まで待って発動できますか？",
      "answer": "はい、その戦闘でまだこの効果を使用していなければ、ダメージ計算時に発動できます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "③ ダメージ計算時",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "風属性",
  "race": "機械族",
  "attack": 1700,
  "defense": 1200,
  "level": 4,
  "name": "幻獣機テザーウルフ",
  "reading": "げんじゅうきテザーウルフ",
  "environments": [
    "1402"
  ],
  "specialTags": [
    "【幻獣機】"
  ],
  "image": "./mr2-battle-10503.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■「幻獣機トークン」を特殊召喚する\n▷このカードの召喚に成功した時に必ず発動する。自分フィールドに「幻獣機トークン」１体を特殊召喚する。反転召喚・特殊召喚では発動しない。\n\n■「幻獣機トークン」のレベルを加える\n▷自分フィールドの「幻獣機トークン」のレベルの合計だけ、このカードのレベルが上がる。\n\n■トークンが存在する間の破壊耐性\n▷自分フィールドにトークンが存在する限り、このカードは戦闘・効果で破壊されない。「幻獣機トークン」以外のトークンでも適用する。\n\n■トークンをリリースして攻撃力を上げる\n▷このカードが相手モンスターと戦闘を行うダメージステップに１度、自分フィールドのトークン１体をリリースして発動できる。このカードの攻撃力はエンドフェイズまで８００アップする。\n▷[DS表③ダメージ計算時]が最後の発動機会。[DS表①ダメージステップ開始時]・[DS表②ダメージ計算前]にも発動できる。\n[[補足:現行テキストとの違い]]\nマスタールール２ではダメージ計算時にも発動できる。現行テキストで指定されている発動範囲は、ダメージステップ開始時からダメージ計算前まで。\n[[/補足]]",
  "qa": [
    {
      "managementId": "R-0125JMDD",
      "question": "自分フィールドのトークンが「幻獣機トークン」以外の１体だけの場合、そのトークンをダメージ計算時にリリースできますか？",
      "answer": "はい、できます。攻撃力は８００アップします。リリースによって自分フィールドのトークンがいなくなるため、このカードの破壊耐性もなくなります。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "③ ダメージ計算時",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "xyz",
  "monsterTags": [
    "効果モンスター",
    "エクシーズ"
  ],
  "attribute": "地属性",
  "race": "戦士族",
  "attack": 2500,
  "defense": 400,
  "rank": 4,
  "name": "六武衆の影－紫炎",
  "reading": "ろくぶしゅうのかげ－シエン",
  "environments": [
    "1209",
    "1402"
  ],
  "specialTags": [
    "【六武衆】"
  ],
  "image": "./mr2-battle-10217.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■「六武衆」の元々の攻撃力を２０００にする\n▷１ターンに１度、エクシーズ素材を１つ取り除き、自分の表側表示の攻撃力２０００未満の「六武衆」モンスター１体を対象として発動できる。そのモンスターの元々の攻撃力はエンドフェイズまで２０００になる。相手ターンにも発動でき、ダメージステップでは[DS表②ダメージ計算前]まで発動できる。\n▷元々の攻撃力を変更する効果と他の攻守の増減効果との関係は、【攻守を一定の数値にする効果に伴うステータス固定】を参照。",
  "qa": [
    {
      "managementId": "R-01DDXS34",
      "question": "自分の「六武衆」の攻撃力がちょうど２０００の場合、このカードの効果の対象にできますか？",
      "answer": "いいえ、対象にできません。発動時の攻撃力が２０００未満である必要があります。",
      "environments": [
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター",
    "特殊召喚"
  ],
  "attribute": "光属性",
  "race": "ドラゴン族",
  "attack": 4000,
  "defense": 0,
  "level": 10,
  "name": "究極宝玉神 レインボー・ドラゴン",
  "reading": "きゅうきょくほうぎょくしん　レインボー・ドラゴン",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【宝玉獣】"
  ],
  "image": "./rainbow-dragon.jpg",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■「宝玉獣」７種類を必要とする特殊召喚\n▷通常召喚できない。自分のフィールド・墓地に「宝玉獣」カードが合計７種類存在する場合のみ、手札から特殊召喚できる。魔法＆罠ゾーンに表側表示で存在する「宝玉獣」も数える。\n\n■特殊召喚したターンの制限\n▷このカードを特殊召喚したターンは、攻撃力を上げる効果と、フィールドのカードをデッキに戻す効果のどちらも発動できない。\n\n■「宝玉獣」を墓地へ送って攻撃力を上げる\n▷自分のモンスターゾーンの表側表示の「宝玉獣」モンスターを全て墓地へ送って発動する。送った数×１０００だけこのカードの攻撃力が上がる。相手ターンにも発動でき、ダメージステップでは[DS表②ダメージ計算前]まで発動できる。\n\n■フィールドのカードをデッキに戻す\n▷自分のメインフェイズに、自分の墓地の「宝玉獣」モンスターを全て除外して発動する。お互いのフィールドのカードを全て持ち主のデッキに戻す。",
  "qa": [
    {
      "managementId": "R-005M191P",
      "question": "自分の「宝玉獣」が攻撃され、ダメージステップに入った後、その「宝玉獣」をこのカードの攻撃力を上げる効果のコストで墓地へ送った場合、攻撃の巻き戻しは発生しますか？",
      "answer": "いいえ、発生しません。攻撃対象がいなくなったため、その戦闘はダメージ計算を行わずに終了します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "xyz",
  "monsterTags": [
    "効果モンスター",
    "エクシーズ"
  ],
  "attribute": "水属性",
  "race": "植物族",
  "attack": 3200,
  "defense": 2800,
  "rank": 8,
  "name": "Ｎｏ．８７ 雪月花美神クイーン・オブ・ナイツ",
  "reading": "ナンバーズ８７ せつげっかびしんクイーン・オブ・ナイツ",
  "environments": [
    "1402"
  ],
  "specialTags": [
    "【Ｎｏ．】"
  ],
  "image": "./mr2-battle-10708.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■エクシーズ素材と３種類の効果\n▷１ターンに１度、エクシーズ素材を１つ取り除き、３種類の効果のうち１つを選んで発動する。いずれも相手ターンに発動できる。\n\n■セットされた魔法・罠カードを封じる\n▷相手フィールドにセットされた魔法・罠カード１枚を対象とする。このカードが表側表示で存在する限り、対象のカードは発動できない。\n\n■植物族モンスターを裏側守備表示にする\n▷フィールドの表側表示の植物族モンスター１体を対象とし、裏側守備表示にする。\n\n■モンスターの攻撃力を上げる\n▷フィールドの表側表示モンスター１体を対象とし、その攻撃力を３００アップする。ダメージステップではこの効果だけを[DS表②ダメージ計算前]まで選べる。",
  "qa": [
    {
      "managementId": "R-01MRWMDL",
      "question": "ダメージ計算前に、相手の植物族モンスターを裏側守備表示にする効果を選べますか？",
      "answer": "いいえ、選べません。ダメージステップ中に選べるのは、攻撃力を３００アップする効果だけです。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "機械族",
  "attack": 1700,
  "defense": 1000,
  "level": 4,
  "name": "魔鏡導士リフレクト・バウンダー",
  "reading": "まきょうどうしリフレクト・バウンダー",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-4762.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■攻撃モンスターの攻撃力分のダメージを与える\n▷表側攻撃表示のこのカードが相手モンスターに攻撃された場合、[DS表②ダメージ計算前]に必ず発動する。攻撃モンスターの攻撃力分の効果ダメージを相手に与える。\n\n■ダメージ計算後に自身を破壊する\n▷このカードの効果で相手にダメージを与えた場合、[DS表④ダメージ計算後]に自身を破壊する効果が発動する。ダメージを与える効果とは別にチェーンブロックを作る。",
  "qa": [
    {
      "managementId": "R-0159V6TO",
      "question": "このカードを攻撃力０のモンスターが攻撃し、相手に効果ダメージを与えられませんでした。ダメージ計算後に自身を破壊する効果は発動しますか？",
      "answer": "いいえ、発動しません。このカードの効果で相手にダメージを与えている必要があります。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    },
    {
      "managementId": "R-00HSP5JH",
      "question": "《最終突撃命令》の適用中に、裏側守備表示のこのカードが攻撃されて表側攻撃表示になりました。攻撃モンスターの攻撃力分のダメージを与えますか？",
      "answer": "いいえ、与えません。このカードが表側攻撃表示の状態で攻撃されている必要があります。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "地属性",
  "race": "機械族",
  "attack": 1600,
  "defense": 1600,
  "level": 4,
  "name": "ドリルロイド",
  "reading": "ドリルロイド",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ロイド】"
  ],
  "image": "./mr2-battle-6387.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■守備表示のモンスターをダメージ計算前に破壊する\n▷このカードが守備表示モンスターを攻撃した場合、[DS表②ダメージ計算前]に必ず発動する。裏側守備表示のモンスターを攻撃した場合は、表側守備表示にした後に、そのモンスターを効果で破壊する。",
  "qa": [
    {
      "managementId": "R-011SBP1J",
      "question": "このカードが裏側守備表示のリバース効果モンスターを攻撃し、効果で破壊した場合、相手のリバース効果は発動しますか？",
      "answer": "はい、発動します。攻撃対象は破壊される前に表側表示になっています。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "闇属性",
  "race": "悪魔族",
  "attack": 0,
  "defense": 0,
  "level": 10,
  "name": "ユベル",
  "reading": "ユベル",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【ユベル】"
  ],
  "image": "./mr2-battle-7409.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■戦闘破壊と戦闘ダメージを防ぐ\n▷このカードは戦闘で破壊されない。このカードの戦闘で自分が受ける戦闘ダメージは０になる。\n\n■攻撃モンスターの攻撃力分のダメージを与える\n▷表側攻撃表示のこのカードが相手モンスターに攻撃された場合、[DS表②ダメージ計算前]に必ず発動する。その攻撃モンスターの攻撃力分の効果ダメージを相手に与える。\n\n■エンドフェイズのリリースまたは自壊\n▷自分のエンドフェイズに必ず発動する。効果処理時に、他の自分のモンスター１体をリリースするか、このカードを破壊する。リリースは発動コストではない。\n\n■破壊された時に次の形態を特殊召喚する\n▷自身のエンドフェイズの効果以外で破壊された時に発動できる。自分の手札・デッキ・墓地から《ユベル－Ｄａｓ Ａｂｓｃｈｅｕｌｉｃｈ Ｒｉｔｔｅｒ》１体を特殊召喚する。ダメージステップ中にも、破壊されたタイミングに応じて発動できる。",
  "qa": [
    {
      "managementId": "R-00Z73QZN",
      "question": "自分のエンドフェイズに他のモンスターをリリースせず、このカードを自身の効果で破壊しました。次の形態を特殊召喚できますか？",
      "answer": "いいえ、この破壊では特殊召喚する効果を発動できません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "xyz",
  "monsterTags": [
    "効果モンスター",
    "エクシーズ"
  ],
  "attribute": "闇属性",
  "race": "悪魔族",
  "attack": 1000,
  "defense": 0,
  "rank": 1,
  "name": "ゴーストリック・デュラハン",
  "reading": "ゴーストリック・デュラハン",
  "environments": [
    "1402"
  ],
  "specialTags": [
    "【ゴーストリック】"
  ],
  "image": "./mr2-battle-10939.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■「ゴーストリック」カードの数で攻撃力が上がる\n▷自分フィールドの表側表示の「ゴーストリック」カードの数×２００だけ、このカードの攻撃力が上がる。このカード自身も数える。\n\n■表側表示モンスターの攻撃力を半分にする\n▷１ターンに１度、エクシーズ素材を１つ取り除き、フィールドの表側表示モンスター１体を対象として発動する。エンドフェイズまでその攻撃力を半分にする。相手ターンにも発動でき、ダメージステップでは[DS表②ダメージ計算前]まで発動できる。\n\n■墓地の「ゴーストリック」カードを手札に加える\n▷このカードが墓地へ送られた場合、このカード以外の自分の墓地の「ゴーストリック」カード１枚を対象として発動できる。ダメージステップ中に墓地へ送られた場合も発動できる。",
  "qa": [
    {
      "managementId": "R-010Z3A0J",
      "question": "ダメージ計算時に攻撃力を半分にする効果を発動できますか？",
      "answer": "いいえ、発動できません。攻撃力を半分にする効果の最後の発動機会はダメージ計算前です。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    },
    {
      "managementId": "R-00GELI7Y",
      "question": "このカードが戦闘で破壊されて墓地へ送られた場合、「ゴーストリック」カードを手札に加える効果を発動できますか？",
      "answer": "はい、墓地へ送られたダメージステップ終了時に発動できます。攻撃力を半分にする効果とは発動できる時点が異なります。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "xyz",
  "monsterTags": [
    "効果モンスター",
    "エクシーズ"
  ],
  "attribute": "水属性",
  "race": "戦士族",
  "attack": 2200,
  "defense": 1600,
  "rank": 5,
  "name": "Ｎｏ．９４ 極氷姫クリスタル・ゼロ",
  "reading": "ナンバーズ９４ きょくひょうきクリスタル・ゼロ",
  "environments": [
    "1402"
  ],
  "specialTags": [
    "【Ｎｏ．】"
  ],
  "image": "./mr2-battle-10855.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■自分のエンドフェイズまで攻撃力を半分にする効果\n▷エクシーズ素材を１つ取り除き、フィールドの表側表示モンスター１体を対象として発動できる。相手ターンにも発動でき、ダメージステップでは[DS表②ダメージ計算前]まで。１ターンに１度の制限はなく、素材があれば同一チェーン上でも再度発動できる。\n▷ステータス変更効果の処理については、【攻守を一定の数値にする効果に伴うステータス固定】を参照。",
  "qa": [
    {
      "managementId": "R-00HQ8YGC",
      "question": "相手ターンにこのカードの効果を適用した場合、いつまで対象の攻撃力は半分になりますか？",
      "answer": "次の自分のエンドフェイズまでです。発動した相手ターンの終了時を過ぎても効果は続きます。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "xyz",
  "monsterTags": [
    "効果モンスター",
    "エクシーズ"
  ],
  "attribute": "水属性",
  "race": "海竜族",
  "attack": 1800,
  "defense": 1500,
  "rank": 3,
  "name": "トライエッジ・リヴァイア",
  "reading": "トライエッジ・リヴァイア",
  "environments": [
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-11021.webp",
  "damageStepGuide": true,
  "basicHeading": "基本情報",
  "overview": "■戦闘で破壊したモンスターを除外する\n▷このカードが戦闘で破壊したモンスターを、墓地へ送る代わりに除外する。この処理でチェーンブロックは作らない。\n\n■攻撃力を下げ、効果を無効にする\n▷１ターンに１度、エクシーズ素材を１つ取り除き、フィールドの表側表示モンスター１体を対象として発動する。ターン終了時まで攻撃力を８００ダウンし、その効果を無効にする。相手ターンにも発動でき、ダメージステップでは[DS表②ダメージ計算前]まで発動できる。",
  "qa": [
    {
      "managementId": "R-01N789MA",
      "question": "攻撃力がすでに０の表側表示の効果モンスターにも、このカードの効果を発動できますか？",
      "answer": "はい、発動できます。そのモンスターの効果を無効にします。一方、攻撃力０の通常モンスターを対象にして発動することはできません。",
      "environments": [
        "1402"
      ],
      "supportedEnvironments": [
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "光属性",
  "race": "雷族",
  "attack": 1900,
  "defense": 800,
  "level": 4,
  "name": "雷電娘々",
  "reading": "らいでんにゃんにゃん",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5028.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■光属性以外のモンスターが存在する場合の自壊\n▷自分フィールドに光属性以外の表側表示モンスターが存在する場合、このカードを破壊する。このカードが裏側守備表示で攻撃された場合、表側になった時点でダメージ計算を打ち切らない。",
  "qa": [
    {
      "managementId": "R-003SGCCP",
      "question": "自分フィールドに光属性以外の表側表示モンスターが存在し、裏側守備表示のこのカードが攻撃されました。いつ破壊されますか？",
      "answer": "ダメージ計算を行います。戦闘で破壊される場合は戦闘破壊として扱い、戦闘で破壊されない場合はダメージ計算後に自身の効果で破壊されます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター",
    "チューナー"
  ],
  "attribute": "地属性",
  "race": "戦士族",
  "attack": 100,
  "defense": 0,
  "level": 2,
  "name": "Ｘ－セイバー パシウル",
  "reading": "エックス－セイバー　パシウル",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【Xセイバー】"
  ],
  "image": "./mr2-battle-7824.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■戦闘では破壊されない\n▷攻撃表示・守備表示のいずれでも戦闘で破壊されない。裏側守備表示で攻撃され、ダメージ計算前に表側表示になった場合にも適用する。\n\n■相手スタンバイフェイズのダメージ\n▷相手のスタンバイフェイズにこのカードが自分フィールドに表側守備表示で存在する場合に発動し、自分は１０００の効果ダメージを受ける。",
  "qa": [
    {
      "managementId": "R-00PVJXJS",
      "question": "このカードが表側攻撃表示で相手のスタンバイフェイズを迎えた場合、自分は１０００ダメージを受けますか？",
      "answer": "いいえ、受けません。表側守備表示で存在する場合に発動します。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "風属性",
  "race": "鳥獣族",
  "attack": 0,
  "defense": 900,
  "level": 2,
  "name": "シールド・ウィング",
  "reading": "シールド・ウィング",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-7990.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■１ターンに２度までの戦闘破壊耐性\n▷１ターンに２度まで、戦闘で破壊される場合に破壊されない。ダメージ計算は通常どおり行う。",
  "qa": [
    {
      "managementId": "R-0067ZYYH",
      "question": "戦闘で破壊されない攻撃を一度受け、同じターン中にさらに攻撃されました。最初の戦闘も２度のうちに含みますか？",
      "answer": "もともと戦闘で破壊されない戦闘では回数を消費しません。戦闘で破壊されるところを自身の効果で免れた回数を数えます。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "monster",
  "cardClass": "effect",
  "monsterTags": [
    "効果モンスター"
  ],
  "attribute": "水属性",
  "race": "天使族",
  "attack": 900,
  "defense": 0,
  "level": 4,
  "name": "雲魔物－キロスタス",
  "reading": "クラウディアン－キロスタス",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [
    "【雲魔物】"
  ],
  "image": "./mr2-battle-7279.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■戦闘では破壊されない\n▷このカードは戦闘では破壊されない。裏側守備表示で攻撃され、ダメージ計算前に表側守備表示になった場合にも適用する。\n\n■表側守備表示での自壊\n▷表側守備表示で存在する場合、自身の効果で破壊される。裏側守備表示から戦闘で表側になった場合はダメージ計算を行い、その後、表側守備表示で残っていれば自身の効果で破壊される。\n\n■召喚時にフォッグカウンターを置く\n▷召喚に成功した時に必ず発動する。フィールドの表側表示の「雲魔物」モンスターの数だけ、このカードにフォッグカウンターを置く。\n\n■フォッグカウンターを取り除いて破壊する\n▷自分のメインフェイズに、このカードのフォッグカウンターを２つ取り除き、フィールドのモンスター１体を対象として発動できる。そのモンスターを破壊する。",
  "qa": [
    {
      "managementId": "R-01MWCL6R",
      "question": "セットされていたこのカードを攻撃で表側守備表示にした場合、フォッグカウンターを置きますか？",
      "answer": "いいえ、置きません。攻撃で表側表示になった場合は召喚に成功した時に該当しません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "trap",
  "cardClass": "continuous",
  "trapType": "永続罠",
  "name": "最終突撃命令",
  "reading": "さいしゅうとつげきめいれい",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-5627.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■表側表示モンスターを攻撃表示にする\n▷このカードが適用されている間、お互いの表側表示モンスターは攻撃表示になる。裏側守備表示のモンスターが攻撃された場合、[DS表②ダメージ計算前]に表側になった後、攻撃表示にしてダメージ計算を行う。",
  "qa": [
    {
      "managementId": "R-01T4EDYP",
      "question": "このカードの適用中、裏側守備表示の相手モンスターを攻撃しました。攻撃力と守備力のどちらを使ってダメージ計算を行いますか？",
      "answer": "相手モンスターは表側になった後に攻撃表示となるため、攻撃力を使います。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
},
{
  "type": "trap",
  "cardClass": "continuous",
  "trapType": "永続罠",
  "name": "レベル制限Ａ地区",
  "reading": "レベルせいげんＡちく",
  "environments": [
    "1103",
    "1209",
    "1402"
  ],
  "specialTags": [],
  "image": "./mr2-battle-6523.webp",
  "damageStepGuide": false,
  "basicHeading": "基本情報",
  "overview": "■レベル３以下のモンスターを攻撃表示にする\n▷お互いのフィールドの表側表示のレベル３以下のモンスターを全て攻撃表示にする。該当する裏側守備表示モンスターが攻撃された場合は、[DS表②ダメージ計算前]に表側になった後で適用する。",
  "qa": [
    {
      "managementId": "R-00XBHBWE",
      "question": "ランク３のエクシーズモンスターが表側守備表示で存在する場合、このカードの効果で攻撃表示になりますか？",
      "answer": "いいえ、なりません。エクシーズモンスターはレベルを持たないため、このカードの効果を受けません。",
      "environments": [
        "1103",
        "1209",
        "1402"
      ],
      "supportedEnvironments": [
        "1103",
        "1209",
        "1402"
      ]
    }
  ],
  "referenceStage": "② ダメージ計算前",
  "originalReferenceStage": "② ダメージ計算前"
}
);
