// v412: ゴブリンドバーグ、コアキメイル・サンドマンの概要と裁定更新
(() => {
  "use strict";
  const rulings = window.RULINGS || [];
  const card = name => rulings.find(item => item.name === name);
  const norm = value => String(value || "").normalize("NFKC").replace(/[\\s　]/g, "");
  const hasEnv = (item, env) => (item.environments || []).includes(env);

  function setQa(cardName, find, patch) {
    const target = card(cardName);
    if (!target) return;
    target.qa ||= [];
    let item = target.qa.find(find);
    if (!item) {
      item = {};
      target.qa.push(item);
    }
    Object.assign(item, patch);
  }

  const goblin = card("ゴブリンドバーグ");
  if (goblin) {
    goblin.overview = "■手札からモンスターを特殊召喚する効果\n▷モンスターゾーンで発動する誘発効果。\n▷このカードの召喚成功直後にのみ発動できる。チェーン２以降の効果で召喚された場合など、召喚後に別の処理が続いた場合は発動できない。\n▷効果処理時に、手札からレベル４以下のモンスター１体を特殊召喚する。特殊召喚に成功し、このカードが攻撃表示の場合、その後このカードを守備表示にする。\n▷特殊召喚する処理と、このカードを守備表示にする処理は同時に行わない。";
  }
  setQa("ゴブリンドバーグ",
    qa => qa.managementId === "R-G9B1N002",
    {
      question: "このカードで《Ｅ・ＨＥＲＯ エアーマン》を特殊召喚する効果にチェーンして、相手がこのカードを対象に《強制脱出装置》を発動しました。この場合、《Ｅ・ＨＥＲＯ エアーマン》の効果は発動できますか？",
      answer: "いいえ、発動できません。\n\n[[補足:裁定の経緯]]\n本来は、効果解決時にこのカードがフィールド上に存在しない場合、守備表示にする処理を行わないため、特殊召喚したモンスターの「時」の任意効果はタイミングを逃さないのが正しい処理と考えられます。しかし、このカードの登場から2017年までの公式回答は、一貫してタイミングを逃すというものでした。2019年にはタイミングを逃さないという回答が出ていますが、本サイトでは当時の公式回答に則り、タイミングを逃す扱いとします。\n[[/補足]]",
      environments: ["1209", "1402"],
      supportedEnvironments: ["1209", "1402"]
    });

  const sandman = card("コアキメイル・サンドマン");
  if (sandman) {
    sandman.overview = "■維持コストについて\n▷自分のエンドフェイズに、手札の《コアキメイルの鋼核》１枚を墓地へ送るか、手札の岩石族モンスター１体を相手に見せることで維持できる。\n▷維持コストに関する記述は効果外テキストであり、チェーンブロックを作らない。\n▷《スキルドレイン》《エフェクト・ヴェーラー》等で効果が無効になっていても、維持コストの扱いは変わらない。\n▷維持コストを支払わなかった場合、このカードは自壊する。この破壊はカードの効果による破壊として扱わず、「カードの効果を受けない」耐性では防げない。\n▷《コアキメイルの金剛核》等の破壊を防ぐ効果が適用されている場合は、維持コストを支払わなくても自壊を防ぐことができる。\n\n■罠カードの発動を無効にして破壊する効果\n▷相手が罠カードを発動した時に、このカード自身をリリースして発動できる誘発即時効果。罠カードの発動を無効にして、そのカードを破壊する。対象を取らず、ダメージステップ中でも発動できる。";
  }

  const shrinkQuestion = "このカードの効果を受けたモンスターに《収縮》を発動した場合、攻撃力はどうなりますか？";
  setQa("天狼王ブルーセイリオス",
    qa => norm(qa.question) === norm(shrinkQuestion) && hasEnv(qa, "1209"),
    {
      question: shrinkQuestion,
      answer: "元々の攻撃力の半分になります。2400の攻撃力ダウンは再計算しません。《収縮》の効果が切れてもこのカードの効果は消えたままです。他に攻守をアップ・ダウンする効果を受けていなければ、元々の攻撃力に戻ります。",
      environments: ["1209"]
    });
  setQa("天狼王ブルーセイリオス",
    qa => norm(qa.question) === norm(shrinkQuestion) && hasEnv(qa, "1402"),
    {
      question: shrinkQuestion,
      answer: "元々の攻撃力を半分にした後、2400の攻撃力ダウンを再計算します。《収縮》の効果が切れた後も、2400の攻撃力ダウンは適用されたままです。",
      environments: ["1402"]
    });

  setQa("トーラの魔導書",
    qa => norm(qa.question).includes(norm("罠カードの効果を受けない")) && hasEnv(qa, "1209"),
    {
      question: "このカードの効果で「罠カードの効果を受けない」を選びました。そのターンのエンドフェイズに、この効果を受けた魔法使い族モンスターを《ヒーローブラスト》で破壊できますか？",
      answer: "できません。このカードの効果は「このターン」適用されるため、エンドフェイズの優先権確認や効果の発動タイミングを経て、次のターンに移るまで罠カードの効果を受けません。",
      environments: ["1209"]
    });

  setQa("トリック・デーモン",
    qa => norm(qa.question).includes(norm("《ダーク・グレファー》")) && norm(qa.question).includes(norm("《ヘルウェイ・パトロール》")) && hasEnv(qa, "1402"),
    {
      question: "《ダーク・グレファー》の効果を発動し、コストとしてこのカードを手札から捨て、《ヘルウェイ・パトロール》を墓地へ送りました。その後、このカードの効果で《インフェルニティ・デーモン》を手札に加えられますか？",
      answer: "いいえ、できません。このカードの効果はタイミングを逃さない効果ですが、コストとして墓地へ送られた場合は、効果によって墓地へ送られたことにはならず、発動条件を満たしません。\n\nなお、《ダーク・グレファー》の効果でこのカードをデッキから墓地へ送った場合は、《インフェルニティ・デーモン》を手札に加える効果を発動できます。",
      environments: ["1402"]
    });

  setQa("No.7 ラッキー・ストライプ",
    qa => qa.managementId === "R-UPFJCVIY",
    {
      answer: "英語版のテキストでは、攻撃力を元に戻す処理が記載されておらず、出た目の合計が７の場合に適用する効果も任意です。ただし、英語表記のこのカードを使用する場合も日本語表記のテキストに従います。また、日本語表記のテキストが存在する英語表記のこのカードは、公認大会等でも使用できます。(13/01/31)"
    });

  setQa("No.8 紋章王ゲノム・ヘリター",
    qa => norm(qa.question).includes(norm("効果をコピーした後")) || norm(qa.question).includes(norm("効果コピーしたあと")),
    {
      question: "効果をコピーした後、このカードの効果が無効になった場合、コピーした効果はどうなりますか？",
      answer: "コピーした効果は無効になりません。",
      environments: ["1209"]
    });

  const plain = card("No.18 紋章祖プレイン・コート");
  if (plain) {
    plain.overview = String(plain.overview || "").replace(
      "（[DS表④ダメージ計算後]または[DS表⑥ダメージステップ終了時]など、墓地へ送られたタイミングに応じて発動）",
      "（戦闘破壊されて墓地へ送られた場合は[DS表⑥ダメージステップ終了時]、効果で破壊されて墓地へ送られた場合は[DS表④ダメージ計算後]など、破壊されたタイミングで発動）"
    );
    const qa = (plain.qa || []).find(item =>
      item.managementId === "R-6EYT077L" ||
      (String(item.question || "").includes("《閃珖竜 スターダスト》") && String(item.question || "").includes("効果解決後"))
    );
    if (qa && !String(qa.answer || "").includes("新たに《閃珖竜 スターダスト》を特殊召喚")) {
      const note = "なお、このカードの永続効果が適用されているため、《閃珖竜 スターダスト》を新たに特殊召喚することはできません。";
      const date = String(qa.answer || "").match(/\(\d{2}\/\d{2}\/\d{2}\)$/);
      qa.answer = date ? String(qa.answer).replace(date[0], "\n" + note + date[0]) : String(qa.answer || "").trimEnd() + "\n" + note;
    }
  }

  setQa("No.33 先史遺産－超兵器マシュ＝マック",
    qa => qa.managementId === "R-AV4V6YQL",
    {
      answer: "はい、発動できます。相手に1500のダメージを与え、このカードの攻撃力も1500アップします。(12/04/23)"
    });

  // The overview was expanded; keep the effect-tag fingerprints and line links aligned.
  function fingerprint(text) {
    let hash = 2166136261;
    for (const c of text) hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
    return hash >>> 0;
  }
  function basicLines(overview) {
    return String(overview || "").split(/^【(?!基本情報)/m, 1)[0]
      .replace(/\[\[(?:補足:.*?|表)\]\][\s\S]*?\[\[\/(?:補足|表)\]\]/g, "")
      .split(/\r?\n/).map(line => line.trim()).filter(line => line && !/^(?:【|[─━—–－ｰー_=]{3}|－区切り線－)/.test(line))
      .map(line => line.replace(/^[■▶▷・\uFE0E\uFE0F\s]+/, "").trim());
  }
  const effectRows = window.GBEffectRows || {};
  if (goblin && effectRows["9621:v1"]) {
    const entry = effectRows["9621:v1"];
    entry[1] = fingerprint(basicLines(goblin.overview).join("\n"));
    if (entry[2]?.[0]) entry[2][0][1] = [0, 1, 2, 3];
  }
  if (sandman && effectRows["8804:v1"]) {
    const entry = effectRows["8804:v1"];
    entry[1] = fingerprint(basicLines(sandman.overview).join("\n"));
    if (entry[2]?.[0]) entry[2][0][1] = [0, 1, 2, 3, 4];
    if (entry[2]?.[1]) entry[2][1][1] = [5];
  }
})();
