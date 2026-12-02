(() => {
  if (!('serviceWorker' in navigator)) return;
  const button = document.querySelector('#saveOfflineMedia');
  const status = document.querySelector('#offlineProgress');
  const workers = navigator.serviceWorker;
  function enable() {
    const worker = workers.controller;
    if (!worker) return;
    const channel = new MessageChannel();
    channel.port1.onmessage = () => { button.hidden = false; channel.port1.close(); };
    worker.postMessage('offline-media-supported', [channel.port2]);
  }
  workers.addEventListener('controllerchange', enable);
  enable();
  button.addEventListener('click', () => {
    if (!workers.controller) return;
    button.disabled = true;
    status.textContent = '保存済みの画像と資料を確認中…';
    const channel = new MessageChannel();
    channel.port1.onmessage = ({data}) => {
      if (!data.finished) {
        status.textContent = `保存中　${data.done} / ${data.total}件`;
        return;
      }
      button.disabled = false;
      status.textContent = data.error || data.failed
        ? '一部を保存できませんでした。もう一度押すと未保存分を再試行します。'
        : '画像と資料をオフラインで使えます。';
      channel.port1.close();
    };
    workers.controller.postMessage('save-offline-media', [channel.port2]);
  });
})();
