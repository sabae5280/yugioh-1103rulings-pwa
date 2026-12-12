const CACHE_NAME = "rulings-1103-v417";
const MEDIA_CACHE = "gb-archive-media";
const CORE = [
  "./favorites.css?v=337",
  "./category-titles.js?v=395",
  "./favorites.js?v=391",
  "./cyber.css?v=343",
  "./cyber.js?v=343",
  "./gallery.css?v=379",
  "./museum-card-back.webp",
  "./gallery.js?v=379",
  "./rulings-volcanic-allure-20261204.js?v=327",
  "./rulings-1209-1402-20261204.js?v=406",
  "./kaiser-board.html",
  "./kaiser-table-1.html",
  "./kaiser-table-2.html",
  "./kaiser-reference.css",
  "./",
  "./index.html",
  "./card-metadata.js",
  "./card-metadata-a-row-batch-04.js",
  "./card-metadata-a-row-batch-05.js",
  "./card-readings.js?v=416",
  "./rulings.js?v=319",
  "./rulings-a-row-batch-04.js?v=319",
  "./rulings-a-row-batch-05.js?v=371",
  "./rulings-k-row.js?v=392",
  "./rulings-s-row.js?v=371",
  "./rulings-s-row-remaining.js?v=371",
  "./s-row-overview-fixes.js?v=389",
  "./corrections-a-row.js?v=378",
  "./rulings-t-row.js?v=406",
  "./rulings-h-row.js?v=395",
  "./rulings-n-row.js?v=337",
  "./rulings-r-row.js?v=319",
  "./rulings-m-row.js?v=334",
  "./rulings-w-row.js?v=342",
  "./rulings-m-row-fixes.js?v=319",
  "./rulings-a-o-j-row.js?v=406",
  "./site-enhancements.js",
  "./rulings-update-20261004.js?v=416",
  "./crystal-abundance.jpg",
  "./dead-reborn.jpg",
  "./rulings-instructions-20261004.js",
  "./rulings-instructions-20261007.js?v=333",
  "./rulings-instructions-20261007-04.js?v=346",
  "./rulings-instructions-20261007-05.js?v=319",
  "./rulings-instructions-20261009.js?v=327",
  "./rulings-instructions-20261009-2.js?v=406",
  "./rulings-update-v407.js?v=414",
  "./rulings-update-v409.js?v=414",
  "./rulings-update-v411.js?v=414",
  "./rulings-des-lacooda.js?v=417",
  "./des-lacooda-tp03-jp004.jpg",
  "./goblindbergh-1209.jpg",
  "./koaki-meiru-sandman-1103.jpg",
  "./search-config.js?v=389",
  "./rulings-update-20261012.js",
  "./rulings-ta-20261012.js?v=327",
  "./rulings-na-20261021.js?v=417",
  "./rulings-ha-20261022.js?v=406",
  "./rulings-maya-20261022.js?v=406",
  "./rulings-ra-bk-20261022.js?v=406",
  "./hero-background.js?v=319",
  "./rulings-galaxy-20261026.js?v=346",
  "./torrential-qa-order-20261026.js",
  "./rulings-return-cards-20261027.js?v=319",
  "./rulings-convulsion-20261028.js?v=327",
  "./rulings-control-cards-20261029.js",
  "./rulings-chaos-infinity-20261030.js",
  "./rulings-maharaghi-magicbox-20261101.js?v=319",
  "./rulings-summoner-of-illusions-20261102.js?v=319",
  "./rulings-fusion-cards-20261102.js?v=319",
  "./rulings-trap-monsters-20261103.js?v=395",
  "./rulings-metal-reflect-slime-20261103.js",
  "./rulings-econ-squirrel-20261104.js?v=401",
  "./rulings-doomcaliber-kuriboh-20261104.js",
  "./rulings-prison-apprentice-20261104.js",
  "./rulings-royal-oppression-20261105.js",
  "./rulings-jar-rai-oh-20261105.js?v=392",
  "./rulings-light-darkness-dragon-20261105.js",
  "./rulings-laval-update-20261105.js",
  "./rulings-revival-ravine-kycoo-rabbit-20261105.js?v=319",
  "./rulings-samurai-r-row-20261105.js?v=373",
  "./rulings-worm-king-gateway-20261105.js",
  "./rulings-magical-hats-20261105.js",
  "./rulings-battle-trap-interactions-20261105.js?v=395",
  "./rulings-amazoness-20261105.js?v=368",
  "./rulings-phantom-alien-and-more-20261105.js?v=363",
  "./rulings-synchro-three-20261105.js?v=340",
  "./rulings-fairy-relinquished-20261105.js",
  "./rulings-cloudian-starlight-20261105.js",
  "./rulings-imperial-iron-wall-20261106.js",
  "./rulings-wonder-magician-iron-wall-20261106.js",
  "./rulings-macro-trap-eater-20261106.js?v=366",
  "./rulings-fissure-cyberdark-20261106.js?v=319",
  "./rulings-undine-arms-20261106.js?v=319",
  "./rulings-samurai-snipe-20261106.js?v=392",
  "./rulings-samurai-end-phase-20261106.js?v=325",
  "./rulings-kinka-piper-20261106.js",
  "./rulings-radion-20261107.js?v=327",
  "./rulings-decisive-arms-20261108.js",
  "./rulings-koaki-crusader-20261108.js",
  "./rulings-birdman-theme-20261108.js?v=388",
  "./rulings-aoj-justice-20261108.js?v=371",
  "./rulings-darkworld-grave-20261109.js?v=319",
  "./rulings-barbaros-gunner-20261109.js",
  "./rulings-darkworld2-20261109.js",
  "./rulings-spirit-safety-20261109.js?v=363",
  "./rulings-dimension-20261109.js?v=319",
  "./rulings-swordswoman-20261109.js",
  "./rulings-attack-qa-20261110.js?v=319",
  "./rulings-shuffle-20261110.js?v=327",
  "./rulings-successor-quasar-20261110.js",
  "./rulings-falcon-big-bang-shooting-star-20261110.js?v=371",
  "./rulings-phoenix-shooting-star-20261110.js",
  "./rulings-crane-assault-mirror-20261110.js?v=340",
  "./rulings-illusions-fiend-skull-20261112.js",
  "./rulings-screen-necrovalley-chaos-20261112.js",
  "./rulings-odin-moon-20261112.js",
  "./rulings-exterio-kuriboh-20261112.js",
  "./rulings-inverz-naturia-20261112.js",
  "./rulings-worms-tags-20261112.js",
  "./rulings-staplen-worms-20261113.js?v=388",
  "./rulings-merrowgeist-20261113.js",
  "./rulings-roach-dad-custom-20261113.js",
  "./rulings-instant-dd-style-20261114.js?v=319",
  "./rulings-wind-decree-merrow-20261114.js?v=367",
  "./rulings-minefield-merrow-20261115.js",
  "./rulings-dragon-ice-gem-knights-20261116.js?v=363",
  "./rulings-aoi-madira-20261116.js",
  "./rulings-gem-turtle-wingbeat-20261116.js",
  "./rulings-gadjiltron-transporter-20261116.js",
  "./rulings-wisel-infernity-honest-20261116.js?v=319",
  "./rulings-infernity-rest-commander-20261116.js",
  "./rulings-fire-kings-20261116.js?v=325",
  "./rulings-disigma-relinquished-fire-20261116.js?v=319",
  "./rulings-pachy-vanity-zephyros-20261116.js?v=366",
  "./rulings-reasoning-cardcar-20261116.js",
  "./rulings-adoration-chaos-20261116.js",
  "./rulings-laggia-gemini-tuner-20261116.js?v=319",
  "./rulings-rivalry-gozen-20261116.js",
  "./rulings-rivalry-extra-qa-20261116.js",
  "./rulings-gozen-rivalry-followup-20261116.js",
  "./rulings-gozen-zephyros-gorz-20261117.js?v=319",
  "./rulings-veiler-bls-backs-20261117.js?v=389",
  "./rulings-zero-watt-worm-ice-20261117.js",
  "./rulings-chaos-infinity-rivalry-20261117.js",
  "./rulings-rivalry-chaos-followup-20261118.js",
  "./rulings-rivalry-chaos-third-20261118.js",
  "./rulings-gallis-tanngnjostr-20261118.js?v=346",
  "./rulings-shining-darkend-20261118.js",
  "./rulings-hero-ancient-overviews-20261118.js?v=319",
  "./rulings-rivalry-gozen-inline-20261118.js?v=319",
  "./rulings-guard-hedge-thor-20261119.js",
  "./rulings-earthbound-genex-20261119.js",
  "./rulings-ceasefire-20261119.js",
  "./rulings-nightmare-cross-future-20261120.js",
  "./rulings-gladiator-beasts-20261120.js",
  "./rulings-gale-shrink-stat-fixing-20261121.js?v=346",
  "./rulings-karakuri-watt-bicorn-20261122.js?v=319",
  "./rulings-ritua-zombie-merrow-20261122.js?v=361",
  "./rulings-alien-mist-valley-20261127.js?v=340",
  "./rulings-frogs-genex-20261128.js?v=319",
  "./rulings-fortune-lady-20261128.js?v=319",
  "./rulings-aliens-united-20261129.js?v=319",
  "./rulings-megamorph-20261129.js?v=319",
  "./rulings-agents-sanctuary-20261202.js?v=327",
  "./rulings-berserk-dragon-and-deal-20261206.js?v=345",
  "./qa-environments-20261104.js?v=319",
  "./rulings-psychicker-rulings-20261123.js?v=416",
  "./rulings-rabbit-card-guard-and-four-20261124.js",
  "./site-release.js?v=417",
  "./menu-content.js?v=386",
  "./recent-updates.js?v=417",
  "./management-ids.js?v=417",
  "./contributors.js?v=358",
  "./card-margins.js?v=417",
  "./card-image-previews.js?v=400",
  "./rulings-drill-to-heralds-20261205.js?v=329",
  "./rulings-equites-to-night-assailant-20261205.js?v=329",
  "./rulings-merrow-fitzgerald-to-puppet-plant-20261205.js?v=367",
  "./rulings-scopen-monarchs-crystal-beasts-20261205.js?v=388",
  "./rulings-virus-to-one-for-one-20261206.js?v=340",
  "./rulings-infernity-general-20261207.js?v=356",
  "./damage-step-guide-corrections.js?v=340",
  "./rulings-end-phase-residual-effects.js?v=361",
  "./card-profile.css?v=381",
  "./card-records.js?v=416",
  "./card-effect-rows.js?v=417",
  "./card-profile.js?v=388",
  "./rulings-negation-overlap.js?v=389",
  "./rulings-negation-topic.js?v=401",
  "./effect-negation.jpg",
  "./rulings-infernity-beetle.js?v=368",
  "./rulings-evil-thorn-kageki.js?v=368",
  "./rulings-kizan-shiens-dojo.js?v=372",
  "./rulings-gravekeepers.js?v=373",
  "./rulings-fenrir-and-x-sabers.js?v=393",
  "./rulings-irou-and-gravekeepers.js?v=398",
  "./rulings-parshath-and-jinzo.js?v=398",
  "./rulings-ha-des.js?v=400",
  "./mr2-battle-cards.js?v=416",
  "./mr2-34.js?v=410",
  "./mr2-34-images/10125.webp",
  "./mr2-34-images/10509.webp",
  "./mr2-34-images/7922.webp",
  "./mr2-34-images/11096.webp",
  "./mr2-34-images/7587.webp",
  "./mr2-34-images/9317.webp",
  "./mr2-34-images/6399.webp",
  "./mr2-34-images/7558.webp",
  "./mr2-34-images/4664.webp",
  "./mr2-34-images/10795.webp",
  "./mr2-34-images/7091.webp",
  "./mr2-34-images/6405.webp",
  "./mr2-34-images/7598.webp",
  "./mr2-34-images/6397.webp",
  "./mr2-34-images/10943.webp",
  "./mr2-34-images/9395.webp",
  "./mr2-34-images/10172.webp",
  "./mr2-34-images/7079.webp",
  "./mr2-34-images/4886.webp",
  "./mr2-34-images/6149.webp",
  "./mr2-34-images/5868.webp",
  "./mr2-34-images/8188.webp",
  "./mr2-34-images/8134.webp",
  "./mr2-34-images/6316.webp",
  "./mr2-34-images/5302.webp",
  "./mr2-34-images/6503.webp",
  "./mr2-34-images/7184.webp",
  "./mr2-34-images/5377.webp",
  "./mr2-34-images/4876.webp",
  "./mr2-34-images/5918.webp",
  "./mr2-34-images/6612.webp",
  "./mr2-34-images/8516.webp",
  "./mr2-34-images/7415.webp",
  "./mr2-34-images/6090.webp",
  "./mr2-34-images/6582.webp",
  "./mr2-34-images/7167.webp",
  "./mr2-34-images/7537.webp",
  "./mr2-34-images/9322.webp",
  "./mr2-34-images/8316.webp",
  "./mr2-34-images/8159.webp",
  "./mr2-34-images/4909.webp",
  "./mr2-34-images/4891.webp",
  "./mr2-34-images/4910.webp",
  "./mr2-34-images/5544.webp",
  "./mr2-34-images/5236.webp",
  "./mr2-battle-6196.webp",
  "./mr2-battle-5251.webp",
  "./mr2-battle-6278.webp",
  "./mr2-battle-4557.webp",
  "./mr2-battle-5020.webp",
  "./mr2-battle-9746.webp",
  "./mr2-battle-7413.webp",
  "./mr2-battle-8816.webp",
  "./mr2-battle-7716.webp",
  "./mr2-battle-10027.webp",
  "./mr2-battle-5113.webp",
  "./mr2-battle-5439.webp",
  "./mr2-battle-11092.webp",
  "./mr2-battle-9368.webp",
  "./mr2-battle-4887.webp",
  "./mr2-battle-mirror-force.jpg",
  "./mr2-battle-5493.webp",
  "./mr2-battle-5124.webp",
  "./mr2-battle-8616.webp",
  "./mr2-battle-10747.webp",
  "./mr2-battle-5990.webp",
  "./mr2-battle-6103.webp",
  "./mr2-battle-9323.webp",
  "./mr2-battle-8813.webp",
  "./mr2-battle-8259.webp",
  "./mr2-battle-6111.webp",
  "./mr2-battle-6185.webp",
  "./mr2-battle-7591.webp",
  "./mr2-battle-jain-ds14-jpl04.jpg",
  "./mr2-battle-9378.webp",
  "./mr2-battle-8646.webp",
  "./mr2-battle-8414.webp",
  "./mr2-battle-10503.webp",
  "./mr2-battle-10217.webp",
  "./rainbow-dragon.jpg",
  "./mr2-battle-10708.webp",
  "./mr2-battle-4762.webp",
  "./mr2-battle-6387.webp",
  "./mr2-battle-7409.webp",
  "./mr2-battle-10939.webp",
  "./mr2-battle-10855.webp",
  "./mr2-battle-11021.webp",
  "./mr2-battle-5028.webp",
  "./mr2-battle-7824.webp",
  "./mr2-battle-7990.webp",
  "./mr2-battle-7279.webp",
  "./mr2-battle-5627.webp",
  "./mr2-battle-6523.webp",
  "./dark-ruler-ha-des-dl5-001.jpg",
  "./dark-ruler-ha-des-preview.webp",
  "./revived-king-ha-des-csoc-jp044.jpg",
  "./revived-king-ha-des-preview.webp",
  "./app.js?v=417",
  "./decision-flow.js?v=410",
  "./decision-flow.css?v=379",
  "./reference-library.js?v=336",
  "./menu-guide.js?v=353",
  "./menu-update.js?v=362",
  "./admin-config.js?v=319",
  "./admin-mode.js?v=384",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./styles.css?v=401",
  "./menu-update.css?v=376",
  "./charcoal.css?v=376",
  "./admin-mode.css?v=319",
  "./icons/icon-512.png",
  "./fonts/gb-title.woff2",
  "./image-guard.js?v=376",
  "./notice-376.ttf"
];
const isMedia = url => /\.(?:png|jpe?g|gif|webp|svg|pdf)$/i.test(url.pathname);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      const version = /^rulings-1103-v(\d+)$/.exec(name);
      if (!version || name === CACHE_NAME) continue;
      // Existing installs may already have hundreds of offline images. Keep those accessible.
      if (Number(version[1]) < 314) {
        const cache = await caches.open(name);
        const keys = await cache.keys();
        for (const key of keys) {
          if (!isMedia(new URL(key.url))) await cache.delete(key);
        }
        if (keys.some(key => isMedia(new URL(key.url)))) continue;
      }
      await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

async function networkResponse(event, cacheName) {
  const response = await fetch(event.request);
  if (response.status === 200 && !event.request.headers.has("Range")) {
    const copy = response.clone();
    event.waitUntil(caches.open(cacheName).then(cache => cache.put(event.request, copy)).catch(() => {}));
  }
  return response;
}

async function mediaResponse(event, url) {
  const cache = await caches.open(MEDIA_CACHE);
  const hit = await cache.match(event.request) || await caches.match(event.request);
  if (!hit) return networkResponse(event, MEDIA_CACHE);
  // Fingerprinted previews never change. Originals can be replaced at the same URL.
  if (!/\/(?:preview-[\w-]+-[a-f0-9]{10}|thumb376-\d{3})\.webp$/.test(url.pathname) && !event.request.headers.has("Range")) {
    event.waitUntil(networkResponse(event, MEDIA_CACHE).catch(() => {}));
  }
  return hit;
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  if (url.pathname.startsWith(new URL("./ai/", self.registration.scope).pathname)) {
    event.respondWith(new Response("AI専用ページは公開を終了しました。通常のサイトをご利用ください。", {status: 410, headers: {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store"}}));
    return;
  }
  // The large interactive chart is loaded only on demand. Its URL is release-versioned.
  if (url.pathname.endsWith("/damage-step.html") && url.searchParams.get("v") === "413") {
    event.respondWith(caches.open(CACHE_NAME).then(async cache =>
      (await cache.match(event.request)) || networkResponse(event, CACHE_NAME)));
    return;
  }
  if (isMedia(url)) {
    event.respondWith(mediaResponse(event, url));
    return;
  }
  event.respondWith(networkResponse(event, CACHE_NAME).catch(async () => {
    const cache = await caches.open(CACHE_NAME);
    return await cache.match(event.request) || (event.request.mode === "navigate" && await cache.match("./index.html")) || Response.error();
  }));
});
