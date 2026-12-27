// Página del índice Kp: pinta /api/kp (clima espacial sin la malla OVATION) y se refresca cada 5 min.
(function () {
  const T = JSON.parse(document.getElementById('kpT').textContent), L = T.live, $ = id => document.getElementById(id);
  const loc = document.documentElement.lang, f1 = x => (x == null || !isFinite(x) ? '–' : (+x).toLocaleString(loc, { maximumFractionDigits: 1 }));
  const col = k => (k >= 7 ? '#ff4d6d' : k >= 5 ? '#ff9f1c' : k >= 4 ? '#ffe628' : k >= 3 ? '#c8ff3c' : '#2bd68c');
  const lvl = k => L.level[k >= 9 ? 7 : k >= 8 ? 6 : k >= 7 ? 5 : k >= 6 ? 4 : k >= 5 ? 3 : k >= 4 ? 2 : k >= 3 ? 1 : 0];
  const where = k => T.regions.filter(r => r[0] <= Math.round(k)).map(r => r[1]).join('; ');
  async function load() {
    try {
      const r = await fetch('/api/kp', { cache: 'no-store' }); if (!r.ok) throw 0;
      const s = await r.json(), now = Date.now(), kp = (s.kp || []).filter(x => x.t > now - 24 * 36e5 && x.t < now + 72 * 36e5);
      const cur = s.kp1m != null ? s.kp1m : s.hp30, next = kp.filter(x => x.t >= now - 3 * 36e5 && x.t < now + 24 * 36e5).map(x => x.kp);
      $('kpBig').textContent = f1(cur); $('kpBig').style.color = col(cur || 0); $('kpLvl').textContent = cur == null ? '' : lvl(cur);
      $('kpWhere').textContent = cur == null ? '' : L.where + ': ' + where(cur) + '.';
      const cells = [[f1(s.hp30), L.hp30], [next.length ? f1(Math.max(...next)) : '–', L.max24], [f1(s.bz), L.bz + (s.bz == null ? '' : ' · ' + (s.bz < 0 ? L.bzNeg : L.bzPos))], [s.speed == null ? '–' : Math.round(s.speed), L.speed], [f1(s.dens), L.dens]];
      $('kpGrid').innerHTML = cells.map(([v, t]) => `<div><b>${v}</b><small>${t}</small></div>`).join('');
      const max = 9, fmt = new Intl.DateTimeFormat(loc, { weekday: 'short', hour: '2-digit', minute: '2-digit' });
      const hm = t => new Date(t).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }), wdd = t => new Date(t).toLocaleDateString(loc, { weekday: 'short', day: 'numeric' });
      const curI = kp.findIndex(x => x.t <= now && now < x.t + 3 * 36e5);
      $('kpChart').innerHTML = kp.map((x, i) => { const fut = x.t > now, h = new Date(x.t).getHours(), day = h < 3; return `<button type="button" class="kb${fut ? ' fut' : ''}${i === curI ? ' now' : ''}${day ? ' day' : ''}" data-i="${i}" aria-label="${wdd(x.t)} ${hm(x.t)}–${hm(x.t + 3 * 36e5)} · Kp ${f1(x.kp)}"><span>${f1(x.kp)}</span><i style="height:${Math.max(4, x.kp / max * 100)}%;background:${col(x.kp)}"></i>${day ? `<small>${wdd(x.t)}</small>` : ''}<em>${String(h).padStart(2, '0')}h</em></button>`; }).join('');
      const sel = i => { const x = kp[i]; if (!x) return; $('kpChart').querySelectorAll('.kb').forEach(b => b.classList.toggle('sel', +b.dataset.i === i)); $('kpDays').innerHTML = `<b>${wdd(x.t)}, ${hm(x.t)}–${hm(x.t + 3 * 36e5)}</b> · Kp ${f1(x.kp)} · ${i === curI ? L.nowL : x.t > now ? L.fut : L.past}`; };
      $('kpChart').onclick = e => { const b = e.target.closest('.kb'); if (b) sel(+b.dataset.i); };
      sel(curI >= 0 ? curI : 0);
      if (!load.done) { load.done = 1; const c = $('kpChart').querySelector('.now'); if (c) $('kpChart').scrollLeft = c.offsetLeft - $('kpChart').clientWidth / 2; }
      $('kpUpd').textContent = L.updated + ': ' + new Date().toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { $('kpUpd').textContent = L.err; }
  }
  load(); setInterval(load, 5 * 6e4);

  // boletines oficiales de NOAA y fulguraciones (/api/sun)
  const S = T.sun, esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const when = t => new Date(t).toLocaleString(loc, { weekday: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  async function sun() {
    if (!S) return;
    try {
      const r = await fetch('/api/sun', { cache: 'no-store' }); if (!r.ok) throw 0;
      const d = await r.json(), list = $('noaaList');
      if (d.alertsOk) list.innerHTML = !d.alerts.length ? `<p>${esc(S.none)}</p>` : d.alerts.map(a => {
        const head = a.si ? S.si : a.xr ? S.xr : a.kind === 'watch' && a.g ? S.watch : a.kind === 'warning' && a.k ? S.warning : a.kind === 'alert' && a.k ? S.alert : S[a.kind] || S.summary;
        const days = a.days && a.days.length ? `<div class="days" title="${esc(S.byDay)}">${a.days.map(x => `<span>${new Date(x.d + 'T12:00Z').toLocaleDateString(loc, { weekday: 'short', day: 'numeric' })}: ${x.g ? 'G' + x.g : '–'}</span>`).join('')}</div>` : '';
        return `<div class="noaa${a.g ? ' g' + a.g : a.k >= 5 ? ' g' + Math.min(5, a.k - 4) : ''}"><b>${esc(head.replace('{g}', a.g).replace('{k}', a.k))}</b><span class="mute small">${when(a.t)}</span>${days}<details><summary>${esc(S.orig)}</summary>${esc(a.title)}</details></div>`;
      }).join('');
      else list.innerHTML = `<p class="mute small">${esc(L.err)}</p>`;
      const f = d.flares;
      if (f) $('flGrid').innerHTML = [[f.m, 'M'], [f.x, 'X'], [f.top ? f.top.c : '–', S.top + (f.top ? ' · ' + when(f.top.t) : '')], [f.last ? f.last.c : '–', S.last + (f.last ? ' · ' + when(f.last.t) : '')]]
        .map(([v, t]) => `<div><b>${esc(v)}</b><small>${esc(t)}</small></div>`).join('');
    } catch (e) { $('noaaList').innerHTML = `<p class="mute small">${esc(L.err)}</p>`; }
  }
  sun(); setInterval(sun, 10 * 6e4);
})();
