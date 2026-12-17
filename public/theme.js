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
// ---------- buzón de sugerencias ----------
(() => {
  const dlg = document.getElementById('sug'), f = document.getElementById('sugF');
  if (!dlg || !f || !dlg.showModal) return;
  const D = JSON.parse(document.getElementById('sugData').textContent), msg = document.getElementById('sugMsg');
  const fill = () => {
    const d = D.d.find(x => x.s === f.dest.value);
    f.spot.innerHTML = d ? d.p.map(([id, n]) => `<option value="${id}">${n.replace(/</g, '&lt;')}</option>`).join('') : '<option value="">—</option>';
  };
  const kind = () => {
    const k = f.kind.value;
    f.querySelectorAll('[data-for]').forEach(el => { el.hidden = el.dataset.for !== k; });
  };
  f.dest.addEventListener('change', fill);
  f.addEventListener('change', e => { if (e.target.name === 'kind') kind(); });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sug]');
    if (!b) return;
    const m = document.getElementById('menu'); if (m) m.open = false;
    f.reset(); msg.textContent = ''; document.getElementById('sugSend').disabled = false;
    f.dest.value = b.dataset.dest || document.body.dataset.dest || '';
    fill(); kind(); dlg.showModal();
  });
  document.getElementById('sugClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = document.getElementById('sugSend'); btn.disabled = true; msg.textContent = '…';
    const v = Object.fromEntries(new FormData(f));
    if (v.kind !== 'comment') v.spot = ''; if (v.kind !== 'spot') { v.place = ''; v.url = ''; }
    v.lang = document.documentElement.lang;
    try {
      const r = await fetch('/api/suggest', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(v) });
      if (r.status === 429) { msg.textContent = D.limit; return; }
      if (!r.ok) throw new Error();
      msg.textContent = D.ok; f.text.value = ''; setTimeout(() => dlg.open && dlg.close(), 2500);
    } catch (err) { msg.textContent = D.err; btn.disabled = false; }
  });
})();
// acceso al panel privado: se ve en el menú solo en el dispositivo donde ya se entró con la clave,
// y tocar 5 veces seguidas el logo abre el panel (útil en la app instalada, que no tiene barra de direcciones)
(() => {
  try { if (localStorage.getItem('aur-admin')) { const a = document.getElementById('admLink'); if (a) a.hidden = false; } } catch (e) {}
  const brand = document.querySelector('header.site .brand'); if (!brand) return;
  let n = 0, timer = 0;
  brand.addEventListener('click', e => {
    e.preventDefault(); n++; clearTimeout(timer);
    if (n >= 5) { location.href = '/admin/'; return; }
    timer = setTimeout(() => { if (n === 1) location.href = brand.href; n = 0; }, 450);
  });
})();
