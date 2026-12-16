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
      $('kpChart').innerHTML = kp.map(x => { const fut = x.t > now; return `<div class="kb${fut ? ' fut' : ''}" title="${fmt.format(x.t)} · Kp ${f1(x.kp)} (${fut ? L.fut : L.past})"><i style="height:${Math.max(4, x.kp / max * 100)}%;background:${col(x.kp)}"></i><span>${f1(x.kp)}</span></div>`; }).join('');
      const days = [...new Set(kp.map(x => new Date(x.t).toLocaleDateString(loc, { weekday: 'short', day: 'numeric' })))];
      $('kpDays').textContent = days.join(' · ');
      $('kpUpd').textContent = L.updated + ': ' + new Date().toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { $('kpUpd').textContent = L.err; }
  }
  load(); setInterval(load, 5 * 6e4);
})();
