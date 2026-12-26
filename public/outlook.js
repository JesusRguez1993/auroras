// Previsión a 3 semanas en la página de un destino.
// Actividad: NOAA 27 días (/api/outlook27); los 3 primeros días, la previsión real de Kp (/api/kp).
// Nivel de cada noche = Kp previsto frente al Kp que necesita el destino, menos un punto con luna llena; 0 si no hay noche cerrada.
(function () {
  const box = document.getElementById('olk'), cfg = document.getElementById('olData');
  if (!box || !cfg) return;
  const C = JSON.parse(cfg.textContent), T = C.t;
  const COL = ['#1b3550', '#2a6b8a', '#2bc48a', '#2bf5a0'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ymd = (t, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
  const SYN = 29.530588853, REF = Date.UTC(2000, 0, 6, 18, 14);
  const moonAge = d => (((Date.parse(d + 'T22:00Z') - REF) / 864e5) % SYN + SYN) % SYN;
  const moonF = d => (1 - Math.cos(2 * Math.PI * moonAge(d) / SYN)) / 2;
  const moonIcon = d => { const f = moonF(d), a = moonAge(d); return f > 0.9 ? '🌕' : f < 0.1 ? '🌑' : a < SYN / 2 ? (f < 0.5 ? '🌒' : '🌔') : (f < 0.5 ? '🌘' : '🌖'); };
  const level = x => {
    if ((C.dk[+x.d.slice(5, 7) - 1] || 0) < 2) return 0;
    const s = Math.max(0, Math.min(3, Math.floor(x.kp - C.k)));
    return moonF(x.d) > 0.75 && s < 3 ? Math.max(0, s - 1) : s;
  };
  const cl = box.querySelector('.olcl');
  if (cl) { const m = new Date().getMonth(), c = cl.dataset.c.split(',')[m], M = cl.dataset.m.split('|')[m]; cl.textContent = cl.dataset.t.replace('{m}', M).replace('{c}', c); }
  const fd = d => new Date(d + 'T12:00Z').toLocaleDateString(T.loc, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  Promise.all([fetch('/api/outlook27').then(r => r.ok ? r.json() : Promise.reject(r.status)), fetch('/api/kp').then(r => r.ok ? r.json() : null).catch(() => null)])
    .then(([O, K]) => {
      const now = Date.now(), today = ymd(now - 12 * 36e5, C.tz); // la «noche de hoy» sigue siendo hoy hasta el mediodía
      const real = {};
      if (K && Array.isArray(K.kp)) for (const e of K.kp) {
        const t = typeof e.t === 'number' ? e.t : Date.parse(e.t); if (!(t > now - 6 * 36e5) || e.kp == null) continue;
        const d = ymd(t - 12 * 36e5, C.tz); real[d] = Math.max(real[d] ?? 0, e.kp);
      }
      const rd = Object.keys(real).filter(d => d >= today).sort().slice(0, 3);
      const days = (O.days || []).filter(x => x.d >= today).map(x => rd.includes(x.d) ? { d: x.d, kp: real[x.d], real: 1 } : { d: x.d, kp: x.kp });
      if (days.length < 7) throw new Error('pocos días');
      // rejilla
      const off = (new Date(days[0].d + 'T12:00Z').getUTCDay() + 6) % 7;
      let g = T.days.map(d => `<div class="h">${esc(d)}</div>`).join('') + '<div></div>'.repeat(off);
      for (const x of days) { x.s = level(x); g += `<div class="c${x.real ? ' r' : ''}" style="background:${COL[x.s]}" title="Kp ${Math.round(x.kp)}"><b>${+x.d.slice(8)}</b><i>${moonIcon(x.d)}</i></div>`; }
      box.querySelector('.olg').innerHTML = g;
      box.querySelector('.ollg').innerHTML = T.lv.map((l, i) => `<span style="--c:${COL[i]}">${esc(l)}</span>`).join('');
      // mejores rachas: noches seguidas con nivel ≥ 2, las 3 más fuertes, en orden de fecha
      const runs = []; let cur = null;
      for (const x of days) { if (x.s >= 2) { if (cur) { cur.b = x.d; cur.m = Math.max(cur.m, x.s); cur.k = Math.max(cur.k, x.kp); } else cur = { a: x.d, b: x.d, m: x.s, k: x.kp }; } else if (cur) { runs.push(cur); cur = null; } }
      if (cur) runs.push(cur);
      const best = runs.sort((p, q) => q.m - p.m || q.k - p.k).slice(0, 3).sort((p, q) => (p.a < q.a ? -1 : 1));
      const noDark = days.every(x => (C.dk[+x.d.slice(5, 7) - 1] || 0) < 2);
      box.querySelector('.olb').innerHTML = noDark ? `<p>${esc(T.noDark)}</p>` : best.length ? best.map(r => {
        const f = moonF(r.a), m = T.moon[f < 0.25 ? 0 : f < 0.6 ? 1 : 2];
        return `<div class="b"><em>${esc(r.a === r.b ? fd(r.a) : fd(r.a) + T.sep + fd(r.b))}</em><p>${esc(T.kp.replace('{k}', Math.round(r.k)))}, ${esc(r.k >= C.k + 3 ? T.hi : T.mid)}. ${esc(m)}.</p></div>`;
      }).join('') : `<p>${esc(T.noBest)}</p>`;
      box.classList.add('ok');
    })
    .catch(() => { box.querySelector('.olg').innerHTML = `<p class="mute">${esc(T.err)}</p>`; box.querySelector('.olb').closest('.olbest').hidden = true; });
})();
