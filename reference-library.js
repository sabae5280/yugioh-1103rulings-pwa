(() => {
  const entries = [
    {name:'ダメージステップ表', file:'damage-step-reference', key:'damage-step', image:'./damage-step-reference.png'},
    ...Object.entries(window.MR2Guides).map(([key, guide]) => ({
      name:guide.title, file:guide.source, key, image:'./' + guide.source + (key === 'valley' ? '.webp' : '.png')
    }))
  ];

  // Match routes to registered material only. Card-specific originals share
  // the zoom controls, but do not appear in the list of printable guides.
  const references = new Map(entries.map(entry => [entry.key, entry]));
  const byURL = new Map(entries.map(entry => [new URL(entry.image, location.href).href, entry]));
  // Index only the archive's own materials. Opening the viewer fetches the original.
  function register(source, card) {
    const image = typeof source === 'string' ? {src:source} : source;
    if (!image?.src) return;
    const url = new URL(image.src, location.href);
    const key = url.pathname.match(/\/([a-z0-9-]+)\.(?:png|webp|jpe?g)$/i)?.[1];
    if (!key || url.origin !== location.origin || byURL.has(url.href) || references.has(key)) return;
    const name = image.alt || image.caption || card.name + 'の参考資料';
    const entry = {key, name, image:image.src};
    references.set(key,entry);
    byURL.set(url.href,entry);
  }
  for (const card of allRulings) {
    for (const image of card.overviewImages || []) register(image,card);
    for (const image of card.supplementalImages || []) register(image,card);
    for (const entry of card.qa || []) for (const image of entry.images || []) register(image,card);
  }

  function chartLink(entry, detail = false) {
    const link = document.createElement('a');
    link.href = entry.key === 'damage-step' ? document.getElementById('damageStepLink').href : window.mr2GuideURL(entry.key);
    link.dataset.guide = entry.key;
    link.textContent = detail ? 'デジタル版を開く' : entry.name;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '›';
    link.append(arrow);
    link.className = 'manual-link';
    return link;
  }

  function list(content) {
    content.innerHTML = '<h3>デジタル版</h3><div class="reference-tools"></div>'
      + window.DestinationGuide.link(window.DestinationGuide.topic).replace(window.DestinationGuide.title, 'カードの行き先早見表')
      + '<h3>原本の画像・PDF</h3>'
      + entries.map(e => `<a class="reference-choice" href="#reference=${e.key}" data-reference="${e.key}">${e.name}<span aria-hidden="true">›</span></a>`).join('');
    content.querySelector('.reference-tools').append(...entries.map(entry => chartLink(entry)));
  }

  function show(content, entry) {
    content.innerHTML = '<div class="reference-tools"><button id="referenceZoom" type="button" aria-pressed="false">拡大する</button></div>'
      + '<div class="reference-image"><img alt=""></div>';
    const frame = content.querySelector('.reference-image');
    const image = frame.querySelector('img');
    image.addEventListener('error', () => {
      const message = document.createElement('p');
      message.setAttribute('role','status');
      message.textContent = '資料を読み込めませんでした。通信できる環境でもう一度開いてください。';
      frame.replaceChildren(message);
      zoom.disabled = true;
    }, {once:true});
    image.src = entry.image;
    image.alt = entry.name;
    const zoom = content.querySelector('#referenceZoom');
    zoom.onclick = () => {
      const enlarged = frame.classList.toggle('is-zoomed');
      frame.tabIndex = enlarged ? 0 : -1;
      zoom.setAttribute('aria-pressed', String(enlarged));
      zoom.textContent = enlarged ? '全体を表示' : '拡大する';
    };
    if (!entry.file) return;
    const pdf = document.createElement('a');
    pdf.href = './' + entry.file + '.pdf';
    pdf.download = entry.name + '.pdf';
    pdf.textContent = 'PDFをダウンロード';
    pdf.dataset.pdfDownload = '';
    const tools = content.querySelector('.reference-tools');
    tools.prepend(chartLink(entry, true), pdf);
    const status = document.createElement('p');
    status.className = 'reference-save-status';
    status.setAttribute('role', 'status');
    status.textContent = 'iPhoneでPDFが開いた場合は、共有ボタンから「“ファイル”に保存」を選んでください。';
    tools.after(status);
    pdf.onclick = async event => {
      event.preventDefault();
      if (pdf.dataset.busy) return;
      pdf.dataset.busy = '1';
      pdf.setAttribute('aria-disabled', 'true');
      status.textContent = 'PDFを準備しています…';
      try {
        const response = await fetch(pdf.href);
        if (!response.ok) throw new Error('PDF unavailable');
        const blob = await response.blob();
        const url = URL.createObjectURL(new Blob([blob], {type:'application/octet-stream'}));
        const save = document.createElement('a');
        save.href = url;
        save.download = pdf.download;
        document.body.append(save);
        save.click();
        save.remove();
        setTimeout(() => URL.revokeObjectURL(url), 120000);
        status.textContent = '保存を開始しました。iPhoneでPDFが表示された場合は、共有 →「“ファイル”に保存」を選んでください。';
      } catch {
        status.textContent = 'PDFを取得できませんでした。通信状態を確認して、もう一度お試しください。';
      } finally {
        delete pdf.dataset.busy;
        pdf.removeAttribute('aria-disabled');
      }
    };
  }

  function render(root, key) {
    const content = document.createElement('div');
    content.id = 'referenceContent';
    const entry = references.get(key);
    if (entry) show(content, entry);
    else list(content);
    root.replaceChildren(content);
  }
  window.ArchiveReferences = {
    render,
    title: key => references.get(key)?.name || '裁定資料・早見表'
  };

  window.openChartReference = target => {
    const key = target.dataset.reference || byURL.get(new URL(target.dataset.imageSrc || target.href, location.href).href)?.key;
    if (!key || !references.has(key)) return false;
    window.ArchivePages.open('reference=' + key);
    return true;
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-reference], a.material-link');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (window.openChartReference(link)) event.preventDefault();
  });
})();
