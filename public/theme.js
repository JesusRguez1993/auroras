// Menú: apariencia (aurora, minimal, revista; se guarda en este navegador), idioma y enlaces.
(() => {
  const H = document.documentElement;
  const TC = { aurora: '#050b16', minimal: '#000000', revista: '#eef3f7' };
  const cur = () => (TC[H.dataset.theme] ? H.dataset.theme : 'aurora');
  const meta = () => { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = TC[cur()]; };
  const box = document.getElementById('themes');
  const mark = () => box && box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === cur())));
  meta(); mark();
  box && box.addEventListener('click', e => {
    const b = e.target.closest('button[data-theme]');
    if (!b) return;
    H.dataset.theme = b.dataset.theme;
    try { localStorage.setItem('aur-theme', b.dataset.theme); } catch (err) {}
    meta(); mark();
    window.dispatchEvent(new CustomEvent('themechange', { detail: b.dataset.theme }));
  });
  // cerrar el menú al tocar fuera, al pulsar Escape o al ir a un ancla de la misma página
  const menu = document.getElementById('menu');
  if (!menu) return;
  document.addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  menu.addEventListener('click', e => { if (e.target.closest('a[href*="#"]')) menu.open = false; });
})();
