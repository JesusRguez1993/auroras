// Máster en auroras: lecciones plegables en una sola página
(() => {
  const L = [...document.querySelectorAll('details.lesson')];
  if (!L.length) return;
  const openHash = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    const el = document.getElementById(h);
    const d = el && (el.matches('details.lesson') ? el : el.closest('details.lesson'));
    if (d) { d.open = true; requestAnimationFrame(() => el.scrollIntoView({ block: 'start' })); }
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a.ljump');
    if (a) { const id = a.getAttribute('href').slice(1), d = document.getElementById(id); if (d) { e.preventDefault(); d.open = true; history.replaceState(null, '', '#' + id); d.scrollIntoView({ block: 'start', behavior: 'smooth' }); } return; }
    const c = e.target.closest('.lclose');
    if (c) { const d = c.closest('details.lesson'); d.open = false; d.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    const b = e.target.closest('.lall');
    if (b) { const any = L.some(d => !d.open); L.forEach(d => { d.open = any; }); b.textContent = any ? b.dataset.c : b.dataset.o; }
  });
  L.forEach(d => d.addEventListener('toggle', () => { if (d.open && location.hash.slice(1) !== d.id) history.replaceState(null, '', '#' + d.id); }));
  window.addEventListener('hashchange', openHash);
  openHash();
})();
