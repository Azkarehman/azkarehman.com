// Project filters, and click-to-enlarge for project figures.
(() => {
  const buttons = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.grid .card');
  buttons.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.mod !== f; });
  }));

  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.innerHTML = '<button class="lb-close" type="button" aria-label="Close">×</button><img alt=""><p></p>';
  document.body.appendChild(dlg);
  const img = dlg.querySelector('img');
  const cap = dlg.querySelector('p');
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-full]');
    if (!t) return;
    e.preventDefault();
    img.src = t.dataset.full;
    img.alt = t.dataset.caption || '';
    cap.textContent = t.dataset.caption || '';
    dlg.showModal();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('.lb-close')) dlg.close();
  });
})();
