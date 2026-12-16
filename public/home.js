// Portada: pestañas de países. Sin JS se ven todas las listas.
(function () {
  const tabs = [...document.querySelectorAll('.ctabs [data-tab]')], panels = [...document.querySelectorAll('[data-panel]')];
  if (!tabs.length) return;
  const KEY = 'aur-ctab';
  function show(id, scroll) {
    if (!panels.some(p => p.dataset.panel === id)) id = tabs[0].dataset.tab;
    tabs.forEach(t => t.toggleAttribute('aria-current', t.dataset.tab === id));
    panels.forEach(p => { p.hidden = p.dataset.panel !== id; });
    try { localStorage.setItem(KEY, id); } catch (e) {}
    if (scroll) document.getElementById('destinos').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  tabs.forEach(t => t.addEventListener('click', e => { e.preventDefault(); show(t.dataset.tab, true); }));
  let first = tabs[0].dataset.tab;
  try { first = (location.hash.match(/^#c-(.+)/) || [])[1] || localStorage.getItem(KEY) || first; } catch (e) {}
  show(first, false);
})();
