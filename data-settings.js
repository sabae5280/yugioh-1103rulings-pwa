// Cache Storage の走査と画像一覧の取得は、メニューでこのページを開いたときだけ。
window.ArchiveStorage = (() => {
  const media = "gb-archive-media";
  const scope = new URL("./", location.href).href;
  const isImage = url => /\.(?:png|jpe?g|gif|webp|svg)$/i.test(url.pathname) &&
    !/^icons\/icon-(?:192|512)\.png$/.test(url.href.slice(scope.length).split("?")[0]);
  const count = n => n.toLocaleString("ja-JP");
  const size = n => n < 1e6 ? count(Math.ceil(n / 1000)) + " KB" : (n / 1e6).toFixed(1) + " MB";
  let view, catalog, saved, busy, transfer;
  const item = name => view.querySelector("[data-" + name + "]");

  function open(root) {
    root.innerHTML = `<div id="archiveDataSettings">
      <section>
        <h3>この端末の保存状況</h3>
        <dl>
          <div><dt>サイト最終更新</dt><dd data-release></dd></div>
          <div><dt>裁定データ</dt><dd data-core>確認中…</dd></div>
          <div><dt>保存画像</dt><dd data-images>確認中…</dd></div>
          <div><dt>保存容量の目安</dt><dd data-size>確認中…</dd></div>
        </dl>
        <button type="button" data-check>更新を確認</button>
        <div role="status" data-version></div>
      </section>
      <section>
        <h3>画像の一括保存</h3>
        <p>裁定データは自動で保存されます。画像は表示したときに保存されます。まだ開いていない画像もオフラインで見たい場合は、事前に「全画像を保存」を押してください。</p>
        <p>カードやデッキ、監修バナー、資料などの画像を保存します。外部サイトの画像とPDFは対象外です。</p>
        <div class="storage-summary">
          <strong data-plan>未保存の画像を確認中…</strong>
          <span>Wi-Fiでの保存をおすすめします。この画面を離れると保存が中断されます。</span>
          <progress data-progress aria-label="画像の保存状況" hidden></progress>
          <div role="status" data-result></div>
        </div>
        <button type="button" data-save disabled>全画像を保存</button>
        <button type="button" data-stop hidden>保存を中断</button>
      </section>
      <section>
        <h3>端末の空き容量を増やす</h3>
        <p>裁定データとお気に入りは残ります。画像は次の表示時に再び保存します。</p>
        <button type="button" data-clear disabled>保存画像だけを削除</button>
        <div role="status" data-cleared></div>
      </section>
    </div>`;
    view = root.firstElementChild;
    const release = window.SITE_RELEASE;
    item("release").textContent = release.updated.replaceAll("-", "/") + "　" + release.version;
    item("check").onclick = () => run("check");
    item("save").onclick = () => run("save");
    item("stop").onclick = () => transfer?.abort();
    item("clear").onclick = () => run("clear");
    navigator.serviceWorker?.addEventListener("controllerchange", refresh, {once: true});
    if (!busy) run("scan");
    else display();
  }

  function refresh() {
    if (!busy && view.isConnected && !view.closest("[hidden]")) run("scan");
  }

  async function getText(url, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(url, {...options, signal: controller.signal});
      if (!response.ok) throw Error();
      return await response.text();
    } finally {
      clearTimeout(timer);
    }
  }

  async function readCatalog() {
    const version = window.SITE_RELEASE.version.slice(1);
    const files = JSON.parse(await getText("./media-list.json?v=" + version));
    const list = new Map();
    for (const [path, bytes] of Object.entries(files)) {
      const url = new URL(path, scope);
      if (!url.href.startsWith(scope) || !isImage(url) || !Number.isSafeInteger(bytes) || bytes <= 0) throw Error();
      list.set(url.href, bytes);
    }
    if (!list.size) throw Error();
    return list;
  }

  async function storedFiles() {
    const files = [];
    for (const name of await caches.keys()) {
      if (name !== media && !/^rulings-1103-v\d+$/.test(name)) continue;
      const cache = await caches.open(name);
      for (const key of await cache.keys()) {
        if (!key.url.startsWith(scope)) continue;
        files.push({name, cache, key, image: isImage(new URL(key.url))});
      }
    }
    return files;
  }

  // 同じドメインの別サイトも含む storage.estimate() は容量表示に使わない。
  // 画像の本体は読み込まず、一覧のサイズと各キャッシュの応答ヘッダーを使用する。
  async function inspect() {
    const urls = new Set(), other = [];
    let core = false, bytes = 0, partial = false;
    for (const {name, cache, key, image} of await storedFiles()) {
      if (name === "rulings-1103-" + window.SITE_RELEASE.version && key.url === scope + "index.html") core = true;
      if (image) urls.add(key.url);
      if (catalog?.has(key.url)) bytes += catalog.get(key.url);
      else other.push({cache, key});
    }
    for (let i = 0; i < other.length; i += 8) {
      await Promise.all(other.slice(i, i + 8).map(async ({cache, key}) => {
        const response = await cache.match(key);
        const length = response?.headers.get("content-length");
        if (length) bytes += Number(length);
        else partial = true;
      }));
    }
    const missing = catalog ? [...catalog].filter(([url]) => !urls.has(url)) : [];
    const remaining = missing.reduce((sum, [, length]) => sum + length, 0);
    return {core, bytes, partial, images: urls.size, missing, remaining};
  }

  function display() {
    const available = saved && catalog && saved.missing.length;
    if (saved) {
      item("core").textContent = saved.core ? "保存済み" : "保存を確認できません";
      item("images").textContent = count(saved.images) + " 枚";
      item("size").textContent = size(saved.bytes) + (saved.partial ? "（一部を除く）" : "");
      item("plan").textContent = !catalog ? "画像一覧を読み込めませんでした。「更新を確認」を押してもう一度お試しください。"
        : !saved.core ? "裁定データの保存が終わると、画像を一括保存できます。「更新を確認」を押してください。"
        : available ? `未保存 ${count(saved.missing.length)} 枚 ／ 約 ${size(saved.remaining)}`
        : `全 ${count(catalog.size)} 枚を保存済みです。`;
    } else if (!busy) {
      for (const key of ["core", "images", "size"]) item(key).textContent = "確認できません";
      item("plan").textContent = "このブラウザでは保存状況を確認できません。";
    }
    item("save").disabled = !!busy || !available || !saved.core;
    item("save").hidden = busy === "save";
    item("stop").hidden = busy !== "save";
    item("check").disabled = !!busy;
    item("clear").disabled = !!busy || !saved?.images;
  }

  async function checkUpdate() {
    const source = await getText("./site-release.js?check=" + Date.now(), {cache: "no-store"});
    const version = source.match(/"version"\s*:\s*"(v\d+)"/)?.[1];
    if (!version) throw Error();
    const registration = await navigator.serviceWorker?.getRegistration(scope);
    if (registration?.scope === scope) {
      await registration.update();
      const worker = registration.installing || registration.waiting;
      if (worker) {
        item("version").textContent = "更新データを保存しています…";
        await new Promise((resolve, reject) => {
          const timer = setTimeout(() => finish(false), 90000);
          function finish(ok) {
            clearTimeout(timer);
            worker.removeEventListener("statechange", changed);
            if (ok) resolve(); else reject(Error());
          }
          function changed() {
            if (worker.state === "activated") finish(true);
            if (worker.state === "redundant") finish(false);
          }
          worker.addEventListener("statechange", changed);
          changed();
        });
      }
    }
    return version === window.SITE_RELEASE.version ? "最新のバージョンです。"
      : `新しいバージョン（${version}）があります。ページを再読み込みしてください。`;
  }

  async function download() {
    const cache = await caches.open(media);
    const {missing} = saved;
    const controller = new AbortController();
    transfer = controller;
    let next = 0, done = 0, error = "", lastPaint = 0;
    const progress = item("progress");
    progress.max = missing.length;
    progress.value = 0;
    progress.hidden = false;
    const stop = () => controller.abort();
    async function worker() {
      while (!controller.signal.aborted && next < missing.length) {
        if (document.hidden || !view.isConnected || view.closest("[hidden]")) return stop();
        const [url] = missing[next++];
        const timer = setTimeout(() => { error = "通信がタイムアウトしました。"; stop(); }, 45000);
        try {
          const response = await fetch(url, {signal: controller.signal, redirect: "error",
            headers: {"X-Archive-Download": "1"}});
          if (!response.ok || !response.headers.get("content-type")?.startsWith("image/")) throw Error();
          await cache.put(url, response);
          done++;
          if (Date.now() - lastPaint > 200) {
            lastPaint = Date.now();
            progress.value = done;
            item("result").textContent = `保存中　${count(done)} ／ ${count(missing.length)} 枚`;
          }
        } catch (e) {
          if (!controller.signal.aborted) {
            error = e.name === "QuotaExceededError" ? "端末の空き容量が不足しています。" : "画像を保存できませんでした。通信状況と端末の空き容量をご確認ください。";
            stop();
          }
        } finally {
          clearTimeout(timer);
        }
      }
    }
    document.addEventListener("visibilitychange", stop);
    try {
      await Promise.all([worker(), worker(), worker()]);
    } finally {
      document.removeEventListener("visibilitychange", stop);
      transfer = null;
      progress.hidden = true;
    }
    return controller.signal.aborted ? (error || "保存を中断しました。") + "次回はまだ保存していない画像から再開できます。"
      : `${count(done)} 枚を保存しました。`;
  }

  async function run(action) {
    if (busy) return;
    if (action === "save" && !confirm(`未保存の画像 ${count(saved.missing.length)} 枚（約 ${size(saved.remaining)}）を保存しますか？\nWi-Fiでのご利用をおすすめします。`)) return;
    if (action === "clear" && !confirm("この端末に保存した本サイトの画像を削除しますか？\n裁定データとお気に入りは残ります。")) return;
    busy = action;
    display();
    const label = {check: "version", clear: "cleared", save: "result"}[action];
    if (label) {
      for (const key of ["version", "cleared", "result"]) item(key).textContent = "";
      item(label).textContent = {check: "更新を確認しています…", clear: "画像を削除しています…", save: "保存を開始しています…"}[action];
    }
    try {
      if (action === "check" || action === "save") {
        const message = await (action === "check" ? checkUpdate() : download());
        item(label).textContent = message;
      }
      if (action === "clear") {
        const images = (await storedFiles()).filter(file => file.image);
        for (let i = 0; i < images.length; i += 12) {
          await Promise.all(images.slice(i, i + 12).map(({cache, key}) => cache.delete(key)));
        }
        item(label).textContent = "保存画像を削除しました。";
      }
    } catch {
      item(label).textContent = action === "check" ? "更新を確認できませんでした。通信状況をご確認ください。" : "処理を完了できませんでした。";
    }
    try {
      if (!catalog && "caches" in window) catalog = await readCatalog().catch(() => null);
      saved = await inspect();
    } catch {
      saved = null;
    }
    busy = null;
    display();
  }

  return {open};
})();
