// Registro público de aciertos: dibuja /api/ledger en la página /aciertos/ (textos en #accData y window.ACCFN)
(() => {
  const D = JSON.parse(document.getElementById('accData').textContent), T = { ...D.t, ...(window.ACCFN || {}) }, out = document.getElementById('accOut');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const COL = ['#2a3a52', '#8a6d1f', '#c9a227', '#1ee68c'];
  const BK = [[0, 10, '0-10 %', 5], [10, 20, '10-20 %', 15], [20, 40, '20-40 %', 30], [40, 101, T.o40, 60]];
  const day = (s, n) => new Date(Date.parse(s + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
  const fmt = s => new Date(s + 'T12:00:00Z').toLocaleDateString(D.loc, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  window.nowEv && nowEv('acc_view'); // ¿alguien mira el registro? (pregunta de IH, 25 dic)
  fetch('/api/ledger', { cache: 'no-store' }).then(r => r.json()).then(J => {
    if (!J.rows) throw new Error('sin datos');
    const by = {}; for (const r of J.rows) by[r.slug + '|' + r.night] = r;
    // noches cerradas con previsión guardada, últimos 30 días
    const closed = J.rows.filter(r => r.fc_p != null && r.night < J.cur[r.slug] && r.night >= day(J.cur[r.slug], -30));
    let html = '';
    if (closed.length < 5) html += `<div class="card"><p>${esc(T.few)}</p></div>`;
    else {
      const yes = closed.filter(r => r.fc_lv === 3), no = closed.filter(r => r.fc_lv === 0), k = a => a.filter(r => r.seen).length;
      const pc = a => a.length ? Math.round(100 * k(a) / a.length) + ' %' : '–';
      html += `<div class="card prose"><h2>${esc(T.last)}</h2><div class="acc-k"><div><b>${pc(yes)}</b><span>${esc(T.yes(yes.length, k(yes)))}</span></div><div><b>${no.length ? Math.round(100 * (no.length - k(no)) / no.length) + ' %' : '–'}</b><span>${esc(T.no(no.length, no.length - k(no)))}</span></div><div><b>${closed.length}</b><span>${esc(T.tot(closed.length, J.dests.length))}</span></div></div></div>`;
      html += `<div class="card prose"><h2>${esc(T.calH)}</h2><p>${esc(T.calP)}</p>${BK.map(([a, b, n, f]) => { const g = closed.filter(r => r.fc_p >= a && r.fc_p < b), o = g.length ? Math.round(100 * k(g) / g.length) : 0, m = g.length ? Math.round(g.reduce((t, r) => t + r.fc_p, 0) / g.length) : null; f = m == null ? f : m;
        return `<div class="acc-b"><span>${esc(n)}</span><div class="tr"><div class="ob" style="width:${o}%"></div><div class="fc" style="left:${f}%"></div></div><em>${esc(T.of(o, g.length, m))}</em></div>`; }).join('')}</div>`;
      // puntuación de Brier frente a decir siempre la media (climatología de la propia muestra)
      const bs = closed.reduce((t, r) => t + (r.fc_p / 100 - (r.seen ? 1 : 0)) ** 2, 0) / closed.length, base = k(closed) / closed.length, ref = base * (1 - base);
      const f3 = x => x.toLocaleString(D.loc, { minimumFractionDigits: 3, maximumFractionDigits: 3 }), sk = ref > 0 ? Math.round(100 * (1 - bs / ref)) : 0;
      html += `<div class="card prose"><h2>${esc(T.skH)}</h2><p>${esc(sk > 0 ? T.skP(f3(bs), f3(ref), sk, closed.length) : T.skNeg(f3(bs), f3(ref), closed.length))}</p><p><a href="/api/ledger" download="nowaurora-ledger.json">${esc(T.dl)}</a></p></div>`;
    }
    // calendario: 30 noches por destino, la última es la de esta noche
    html += `<div class="card prose"><h2>${esc(T.nightsH)}</h2>${J.dests.map(s => { const [n, href] = D.names[s] || [s, '#'], c = J.cur[s];
      const cells = Array.from({ length: 30 }, (_, i) => { const nt = day(c, i - 29), r = by[s + '|' + nt], open = nt === c;
        const lv = r && r.fc_lv != null ? r.fc_lv : null, tip = `${fmt(nt)} · ${lv == null ? T.none : T.lv[lv] + ' (' + r.fc_p + ' %)'}${open ? ' · ' + T.open : r && r.seen ? ' · ✓ ' + T.hit : ''}`;
        return `<i class="${lv == null ? 'nd' : ''}${open ? ' op' : ''}" style="${lv != null ? 'background:' + COL[lv] : ''}" title="${esc(tip)}">${!open && r && r.seen && lv != null ? '✓' : ''}</i>`; }).join('');
      return `<div class="acc-r"><a href="${esc(href)}">${esc(n)}</a><div class="acc-c">${cells}</div></div>`; }).join('')}
<div class="acc-l">${[3, 2, 1, 0].map(i => `<span><i style="background:${COL[i]}"></i>${esc(T.lv[i])}</span>`).join('')}<span>✓ ${esc(T.hit)}</span><span><i class="op"></i>${esc(T.open)}</span></div></div>`;
    out.innerHTML = html;
  }).catch(() => { out.innerHTML = `<div class="card"><p class="mute">${esc(T.err)}</p></div>`; });
})();
