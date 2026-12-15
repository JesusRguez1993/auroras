// Selector de apariencia: aurora (por defecto), minimal y revista. Se guarda en este navegador.
(() => {
  const H = document.documentElement, sel = document.getElementById('theme');
  const TC = { aurora: '#050b16', minimal: '#000000', revista: '#eef3f7' };
  const cur = () => (TC[H.dataset.theme] ? H.dataset.theme : 'aurora');
  const meta = () => { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = TC[cur()]; };
  meta();
  if (!sel) return;
  sel.value = cur();
  sel.hidden = false;
  sel.addEventListener('change', () => {
    const t = TC[sel.value] ? sel.value : 'aurora';
    H.dataset.theme = t;
    try { localStorage.setItem('aur-theme', t); } catch (e) {}
    meta();
    window.dispatchEvent(new CustomEvent('themechange', { detail: t }));
  });
})();
