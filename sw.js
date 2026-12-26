const CACHE_NAME = "rulings-1103-v598";
const MEDIA_CACHE = "gb-archive-media";
const VERSION = CACHE_NAME.split("-v").pop();
const SCOPE = self.registration.scope;
const INDEX = new URL("./index.html", SCOPE).href;
const RELEASE = new URL("./site-release.js?v=" + VERSION, SCOPE).href;

// 更新時は CACHE_NAME と index.html の site-release.js、変更したファイルの ?v= を更新する。
// JS・CSS は index.html が正本。動的読込は data-offline-core / data-offline-optional で指定。
// 画像・PDF は使った時だけ保存。同じファイル名で差し替える時は参照URLの版も更新する。
const CORE = [
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/gb-title.woff2",
  "./notice-376.ttf"
];
const icons = new Set(CORE.filter(path => path.endsWith(".png")).map(path => new URL(path, SCOPE).href));
const isMedia = url => /\.(?:png|jpe?g|gif|webp|svg|pdf)$/i.test(url.pathname) && !icons.has(url.href);

function resources(html) {
  const core = new Set(CORE.map(path => new URL(path, SCOPE).href));
  const optional = new Set();
  // Worker では DOMParser が使えないため、静的な開始タグと引用符付きの属性だけを読む。
  for (const [tag] of html.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(?:script|link|meta)\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...tag.matchAll(/\s([\w-]+)\s*=\s*["']([^"']+)["']/g)]
      .map(([, key, value]) => [key.toLowerCase(), value]));
    const lazy = attrs["data-offline-optional"];
    const path = lazy || attrs["data-offline-core"] ||
      (/^<script\b/i.test(tag) ? attrs.src : attrs.rel === "stylesheet" && attrs.href);
    if (!path) continue;
    const url = new URL(path.replaceAll("&amp;", "&"), SCOPE);
    if (url.href.startsWith(SCOPE)) (lazy ? optional : core).add(url.href);
  }
  // 公開反映の途中で別の版の HTML が返った時は、現在動いている版を残す。
  if (!core.has(RELEASE) || !/<\/html>/i.test(html)) throw Error("index.html version mismatch");
  return {core, optional};
}

async function download(url, cache) {
  const response = await fetch(url, {cache});
  if (response.status !== 200 || response.redirected ||
      (url !== INDEX && /^text\/html/i.test(response.headers.get("Content-Type")))) {
    throw Error("Unavailable: " + url);
  }
  return response;
}

async function install() {
  const index = await download(INDEX, "no-cache");
  const {core, optional} = resources(await index.clone().text());
  const previous = (await caches.keys()).reverse().find(name => /^rulings-1103-v\d+$/.test(name) && name !== CACHE_NAME);
  const old = previous && await caches.open(previous);
  const cache = await caches.open(CACHE_NAME);
  if (await cache.match(INDEX)) return;
  try {
    // 初回は本体の読み込みで作られた HTTP キャッシュを利用する。
    // 更新時は同一の版付きURLだけを旧キャッシュから移し、版のないURLは再検証する。
    // 反映中に古い公開情報が応答された場合、再試行時にも必ず再検証する。
    const release = await download(RELEASE, "no-cache");
    const published = (await release.clone().text()).match(/["']version["']\s*:\s*["']v(\d+)["']/);
    if (published?.[1] !== VERSION) throw Error("site-release.js version mismatch");
    await cache.put(RELEASE, release);
    core.delete(RELEASE);
    const files = [...core];
    for (let i = 0; i < files.length; i += 8) {
      await Promise.all(files.slice(i, i + 8).map(async url => {
        const versioned = new URL(url).searchParams.has("v");
        const hit = old && versioned && await old.match(url);
        const response = hit || await download(url, old && !versioned ? "no-cache" : "force-cache");
        await cache.put(url, response);
      }));
    }
    if (old) {
      for (const url of optional) {
        if (!new URL(url).searchParams.has("v")) continue;
        const hit = await old.match(url);
        if (hit) await cache.put(url, hit).catch(() => {});
      }
    }
    // index.html が保存完了の印。必須ファイルがすべて揃うまで切り替えない。
    await cache.put(INDEX, index);
  } catch (error) {
    await caches.delete(CACHE_NAME);
    throw error;
  }
}

self.addEventListener("install", event => {
  event.waitUntil(install().then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    for (const name of await caches.keys()) {
      const version = /^rulings-1103-v(\d+)$/.exec(name);
      if (!version || Number(version[1]) >= Number(VERSION)) continue;
      // 旧版で保存済みの画像は、複製も再ダウンロードもせずそのまま使う。
      const cache = await caches.open(name);
      const keys = await cache.keys();
      const stale = keys.filter(key => !isMedia(new URL(key.url)));
      if (stale.length === keys.length) await caches.delete(name);
      else await Promise.all(stale.map(key => cache.delete(key)));
    }
  })());
});

// 初回だけ、SW が動き始める前に画面で読み込んだ画像を回収する。
// HTTP キャッシュになければ見送り、画像のための新しい通信は発生させない。
self.addEventListener("message", event => {
  const data = event.data;
  if (data?.type !== "GB_SAVE_VISIBLE_MEDIA" || !Array.isArray(data.urls) ||
      !event.source?.url?.startsWith(SCOPE)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(MEDIA_CACHE);
    for (const path of new Set(data.urls)) {
      try {
        const url = new URL(path);
        if (!url.href.startsWith(SCOPE) || url.href.startsWith(SCOPE + "ai/") ||
            !isMedia(url) || await caches.match(url.href)) continue;
        const response = await fetch(url.href, {mode: "same-origin", cache: "only-if-cached"});
        if (response.status === 200 && !response.redirected) await cache.put(url.href, response);
      } catch (_) { /* HTTP キャッシュ未保存、または保存できない環境 */ }
    }
  })().catch(() => {}));
});

async function cached(event, key, media) {
  const name = media ? MEDIA_CACHE : CACHE_NAME;
  const cache = await caches.open(name).catch(() => null);
  const hit = cache && await cache.match(key).catch(() => null) ||
    media && await caches.match(key).catch(() => null);
  if (hit) return hit;
  const response = await fetch(event.request);
  if (cache && key !== INDEX && response.status === 200 && !response.redirected) {
    event.waitUntil(cache.put(key, response.clone()).catch(() => {}));
  }
  return response;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(SCOPE)) return;
  const url = new URL(request.url);
  if (url.href.startsWith(SCOPE + "ai/")) {
    event.respondWith(new Response("AI専用ページは公開を終了しました。通常のサイトをご利用ください。", {status: 410, headers: {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store"}}));
    return;
  }
  if (request.headers.has("Range") || request.headers.has("X-Archive-Download") ||
      request.cache === "no-store" || (url.pathname.endsWith("/site-release.js") && url.searchParams.has("check"))) return;

  // 同一の版の HTML と日本語データを組み合わせる。更新検知は registration.update() に任せる。
  const path = url.origin + url.pathname;
  const home = path === SCOPE || path === INDEX;
  const media = isMedia(url);
  if (!home && !media && !/\.(?:js|css|woff2?|ttf|webmanifest|html|json|png)$/i.test(url.pathname)) return;
  // カード名や戻り先が違ってもダメステ表・早見表の HTML は版ごとに共通。
  const chart = /\/(?:damage-step|mr2-guide)\.html$/.test(url.pathname) && url.searchParams.get("v");
  const key = home ? INDEX : chart ? path + "?v=" + encodeURIComponent(chart) : request;
  event.respondWith(cached(event, key, media).catch(() => {
    if (request.mode !== "navigate") return Response.error();
    return new Response('<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>オフライン</title><p>このページはまだ保存されていません。通信できるときにもう一度開いてください。</p><a href="./">裁定アーカイブに戻る</a></html>',
      {status: 503, headers: {"Content-Type": "text/html; charset=utf-8"}});
  }));
});
