// 初回は裁定を優先し、英語版と収縮ちゃんは使う時に読み込む。
(() => {
  "use strict";
  const requests = new Map();
  function load(url, ready) {
    if (requests.has(url)) return requests.get(url);
    const request = new Promise((resolve, reject) => {
      const css = /\.css(?:\?|$)/.test(url);
      const node = document.createElement(css ? 'link' : 'script');
      if (css) {
        node.rel = 'stylesheet';
        node.href = url;
      } else {
        node.src = url;
      }
      const failed = () => {
        requests.delete(url);
        node.remove();
        reject(new Error(url));
      };
      node.onerror = failed;
      node.onload = () => ready && !ready() ? failed() : resolve();
      document.head.append(node);
    });
    requests.set(url, request);
    return request;
  }

  // rulings-update-v548.js など、従来は英語版ファイルの後に適用した追記を優先する。
  window.GBEnglishCards ||= {};
  let overrides;
  const loaded = new Set();
  const englishUrl = type => document.querySelector(
    `meta[data-feature="english"][data-offline-optional*="card-english-${type}s.js"]`
  )?.dataset.offlineOptional;
  window.canLoadEnglishCards = type => !loaded.has(type) && !!englishUrl(type);
  window.loadEnglishCards = async type => {
    if (loaded.has(type)) return;
    const url = englishUrl(type);
    if (!url) throw new Error(type);
    overrides ??= {...window.GBEnglishCards};
    await load(url);
    Object.assign(window.GBEnglishCards, overrides);
    loaded.add(type);
  };

  window.openSimulator = async root => {
    if (!root || root.hasAttribute('aria-busy')) return;
    if (window.ShrinkSimulator) {
      window.ShrinkSimulator.show(root);
      return;
    }
    root.setAttribute('aria-busy', 'true');
    root.innerHTML = '<p role="status">収縮ちゃんを読み込んでいます…</p>';
    try {
      const [css, cards, engine, chain, board, ui] = Array.from(
        document.querySelectorAll('meta[data-feature="simulator"]'), node => node.dataset.offlineOptional
      );
      if (!css || !cards || !engine || !chain || !board || !ui) throw new Error('simulator');
      await Promise.all([
        load(css),
        load(cards, () => window.ShrinkCards),
        load(engine, () => window.ShrinkEngine)
      ]);
      await load(chain, () => window.ShrinkChain);
      await load(board, () => window.ShrinkBoard);
      await load(ui, () => window.ShrinkSimulator);
      if (root.isConnected) window.ShrinkSimulator.show(root);
    } catch {
      root.innerHTML = '<p role="alert">収縮ちゃんを読み込めませんでした。通信状況を確認してください。</p><button type="button">再試行</button>';
      root.querySelector('button').onclick = () => window.openSimulator(root);
    } finally {
      root.removeAttribute('aria-busy');
    }
  };
})();
