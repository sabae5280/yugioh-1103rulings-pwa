'use strict';
(() => {
  const guide = document.getElementById('impactGuide');
  for (const button of document.querySelectorAll('.impactLine button')) {
    button.addEventListener('click', () => {
      const key = button.dataset.impact;
      for (const block of guide.querySelectorAll('[data-impact]')) {
        block.classList.toggle('chosen', block.dataset.impact === key);
      }
      // 開いた項目の説明を比較表のすぐ下に置く。
      guide.querySelector('table').after(guide.querySelector('section.chosen'));
      modal(guide);
    });
  }
  for (const paragraph of guide.querySelectorAll('p')) window.decorateDamageReferences?.(paragraph);
})();
