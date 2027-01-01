// Cache Storage の走査と画像一覧の取得は、メニューでこのページを開いたときだけ。
window.ArchiveStorage = (() => {
  const media = "gb-archive-media";
  const scope = new URL("./", location.href).href;
  const isImage = url => /\.(?:png|jpe?g|gif|webp|svg)$/i.test(url.pathname) &&
    !/^icons\/icon-(?:192|512)\.png$/.test(url.href.slice(scope.length).split("?")[0]);
  const count = n => n.toLocaleString("ja-JP");
  const size = n => n < 1e6 ? count(Math.ceil(n / 1000)) + " KB" : (n / 1e6).toFixed(1) + " MB";
  let view, catalog, saved, busy;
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
    return {core, bytes, partial, images: urls.size};
  }

  function display() {
    if (saved) {
      item("core").textContent = saved.core ? "保存済み" : "保存を確認できません";
      item("images").textContent = count(saved.images) + " 枚";
      item("size").textContent = size(saved.bytes) + (saved.partial ? "（一部を除く）" : "");
    } else if (!busy) {
      for (const key of ["core", "images", "size"]) item(key).textContent = "確認できません";
    }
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

  async function run(action) {
    if (busy) return;
    if (action === "clear" && !confirm("この端末に保存した本サイトの画像を削除しますか？\n裁定データとお気に入りは残ります。")) return;
    busy = action;
    display();
    const label = {check: "version", clear: "cleared"}[action];
    if (label) {
      for (const key of ["version", "cleared"]) item(key).textContent = "";
      item(label).textContent = {check: "更新を確認しています…", clear: "画像を削除しています…"}[action];
    }
    try {
      if (action === "check") item(label).textContent = await checkUpdate();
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
