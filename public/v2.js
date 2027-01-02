// Versión 2: pestañas de los destinos y filtro/buscador del índice de guías.
(function () {
  const $ = id => document.getElementById(id);
  // ---------- pestañas (Dónde mirar · Cuándo ir · Consejos · Dudas) ----------
  const tabs = $('dtabs');
  if (tabs) {
    const show = p => {
      tabs.querySelectorAll('button').forEach(b => { const on = b.dataset.p === p; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
      document.querySelectorAll('.tabp').forEach(x => (x.hidden = x.dataset.p !== p));
    };
    tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.p); });
    // un enlace a algo que está en otra pestaña o en un plegable de «Más» lo abre
    const reveal = () => {
      const id = decodeURIComponent(location.hash.slice(1)); if (!id) return; const el = document.getElementById(id); if (!el) return;
      const tp = el.closest('.tabp'); if (tp) show(tp.dataset.p);
      const dt = el.closest('details.mfold'); if (dt) dt.open = true;
      setTimeout(() => el.scrollIntoView({ block: 'start' }), 50);
    };
    addEventListener('hashchange', reveal); reveal();
  }
  // ---------- índice de guías ----------
  const gl = $('glist');
  if (gl) {
    let f = '0';
    const run = () => {
      const q = ($('gq').value || '').trim().toLowerCase(); let n = 0;
      gl.querySelectorAll('a').forEach(a => { const ok = (f === '0' || a.dataset.f.split(' ').includes(f)) && (!q || a.dataset.s.includes(q)); a.hidden = !ok; if (ok) n++; });
      $('gnone').hidden = n > 0;
    };
    $('gq').addEventListener('input', run);
    $('gch').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; f = b.dataset.f; $('gch').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); run(); });
  }
})();
