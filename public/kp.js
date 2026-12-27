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

  // ---------- zona experta ----------
  const X = T.exp;
  const svgLine = (pts, o) => { // pts [[t, y]], o: {min, max, h, grid:[[y, label]], col, zero}
    const W = 520, H = o.h || 180, P = 34, t0 = pts[0][0], t1 = pts[pts.length - 1][0] || t0 + 1;
    const xs = t => P + (t - t0) / (t1 - t0 || 1) * (W - P - 6), ys = y => 8 + (1 - (y - o.min) / (o.max - o.min || 1)) * (H - 26);
    const grid = (o.grid || []).map(([y, lb]) => `<line x1="${P}" x2="${W - 6}" y1="${ys(y).toFixed(1)}" y2="${ys(y).toFixed(1)}" stroke="currentColor" stroke-opacity=".18"/><text x="4" y="${(ys(y) + 5).toFixed(1)}" font-size="14" fill="currentColor" fill-opacity=".7">${lb}</text>`).join('');
    const hrs = [0, 6, 12, 18, 24].map(i => { const t = t1 - (24 - i) * 36e5; return t < t0 ? '' : `<text x="${xs(t).toFixed(1)}" y="${H - 2}" font-size="13" text-anchor="middle" fill="currentColor" fill-opacity=".6">${new Date(t).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}</text>`; }).join('');
    const d = pts.map(([t, y], i) => (i ? 'L' : 'M') + xs(t).toFixed(1) + ' ' + ys(Math.max(o.min, Math.min(o.max, y))).toFixed(1)).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img">${grid}${hrs}<path d="${d}" fill="none" stroke="${o.col || '#a5e8cd'}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
  };
  const cls = f => { if (!(f > 0)) return '–'; const L = [['X', 1e-4], ['M', 1e-5], ['C', 1e-6], ['B', 1e-7], ['A', 1e-8]].find(([, v]) => f >= v) || ['A', 1e-8]; return L[0] + (f / L[1]).toFixed(1); };
  const dt = t => new Date(t).toLocaleString(loc, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  async function expert() {
    if (!X) return;
    try {
      const d = await (await fetch('/api/expert', { cache: 'no-store' })).json();
      if (d.xr && d.xr.length > 5) { const last = d.xr[d.xr.length - 1][1]; $('xrChart').innerHTML = svgLine(d.xr.map(([t, f]) => [t, Math.log10(f)]), { min: -8, max: -3, grid: [[-8, 'A'], [-7, 'B'], [-6, 'C'], [-5, 'M'], [-4, 'X']], col: last >= 1e-5 ? '#ff9f1c' : '#f7b267' }) + `<p class="small"><b>${esc(X.now)}: ${cls(last)}</b></p>`; }
      if (d.lasco) { $('lascoImg').src = d.lasco.u; }
      if (d.st && d.st.cme) {
        const all = d.cme || [], hit = all.filter(c => c.earth), rest = all.length - hit.length;
        const row = c => `<div class="cme e${c.earth}"><b>${esc(c.earth === 1 && c.arr ? X.cmeEarth.replace('{d}', dt(c.arr)) : X.cmeGlance)}</b><span class="mute small">${dt(c.t)}${c.v ? ' · ' + Math.round(c.v) + ' km/s' : ''}${c.kp ? ' · ' + esc(X.cmeKp.replace('{k}', c.kp)) : ''}${c.link ? ` · <a href="${esc(c.link)}" target="_blank" rel="noopener">${esc(X.open)}</a>` : ''}</span></div>`;
        $('cmeList').innerHTML = !all.length ? `<p class="mute small">${esc(X.cmeNone)}</p>` : hit.map(row).join('') + (rest ? `<p class="small">${esc((hit.length ? X.cmeOthers : X.cmeAllNo).replace('{n}', rest))}</p>` : '');
      }
      else $('cmeList').innerHTML = `<p class="mute small">${esc(L.err)}</p>`;
      if (d.st && d.st.hss) $('hssList').innerHTML = !d.hss || !d.hss.length ? `<p class="mute small">${esc(X.hssNone)}</p>` : `<ul>${d.hss.map(h => `<li>${esc(X.hssAt)}: ${dt(h.t)}</li>`).join('')}</ul>`;
    } catch (e) { $('cmeList').innerHTML = `<p class="mute small">${esc(L.err)}</p>`; }
  }
  const LAP = ['Kevo', 'Kilpisjärvi', 'Ivalo', 'Muonio', 'Sodankylä', 'Pello'];
  async function mags() {
    if (!X) return;
    try {
      const d = await (await fetch('/api/mag', { cache: 'no-store' })).json(), now = Date.now(); let worst = 0;
      const all = [...(d.fmi || []), ...(d.usgs || [])];
      $('magGrid').innerHTML = all.map(s => {
        const v = s.x.map(p => p[1]).slice().sort((a, b) => a - b), med = v[v.length >> 1], ser = s.x.map(([t, y]) => [t, y - med]);
        const recent = ser.filter(p => p[0] > now - 45 * 6e4), cur = recent.length ? recent.reduce((m, p) => (Math.abs(p[1]) > Math.abs(m) ? p[1] : m), 0) : ser[ser.length - 1][1];
        if (LAP.includes(s.n)) worst = Math.max(worst, Math.abs(cur));
        const a = Math.abs(cur), lab = a >= 300 ? X.storm : a >= 100 ? X.act : X.quiet, col = a >= 300 ? '#ff4d6d' : a >= 100 ? '#ffe628' : '#2bd68c';
        const amp = Math.max(150, ...ser.map(p => Math.abs(p[1])));
        return `<div><b>${esc(s.n)}<small style="color:${col}">${Math.round(cur)} nT · ${esc(lab)}</small></b>${svgLine(ser, { min: -amp, max: amp, h: 150, grid: [[0, '0']], col })}</div>`;
      }).join('');
      if (d.fmi && d.fmi.length) { const lab = worst >= 300 ? X.storm : worst >= 100 ? X.act : X.quiet; $('magNow').innerHTML = `${esc(X.magNow)}: <span style="color:${worst >= 300 ? '#ff4d6d' : worst >= 100 ? '#ffe628' : '#2bd68c'}">${esc(lab)}</span>`; }
    } catch (e) { $('magGrid').innerHTML = `<p class="mute small">${esc(L.err)}</p>`; }
  }
  // globo 3D con el óvalo OVATION (MapLibre, se carga solo al llegar a él)
  function globe() {
    const el = $('globe'); if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(async es => {
      if (!es.some(e => e.isIntersecting)) return; io.disconnect();
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/vendor/maplibre-gl.css'; document.head.appendChild(css);
      if (!window.maplibregl) await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = '/vendor/maplibre-gl.js'; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
      const map = new maplibregl.Map({ container: el, style: 'https://tiles.openfreemap.org/styles/dark', center: [15, 62], zoom: el.clientWidth < 600 ? 0.4 : 1, attributionControl: { compact: true } });
      map.on('style.load', async () => {
        try { map.setProjection({ type: 'globe' }); } catch (e) {}
        try {
          const s = await (await fetch('/api/space')).json();
          const fc = { type: 'FeatureCollection', features: (s.ov || []).filter(p => p[2] >= 3).map(([lo, la, v]) => ({ type: 'Feature', properties: { v }, geometry: { type: 'Point', coordinates: [lo > 180 ? lo - 360 : lo, la] } })) };
          map.addSource('ov', { type: 'geojson', data: fc });
          map.addLayer({ id: 'ov', type: 'circle', source: 'ov', paint: { 'circle-radius': ['interpolate', ['exponential', 2], ['zoom'], 0, 1.3, 2, 3.2, 4, 11, 6, 40], 'circle-blur': 0.6,
            'circle-color': ['interpolate', ['linear'], ['get', 'v'], 3, '#2bd68c', 15, '#c8ff3c', 30, '#ffe628', 50, '#ff4d6d'], 'circle-opacity': ['interpolate', ['linear'], ['get', 'v'], 3, 0.25, 20, 0.7, 50, 0.9] } });
        } catch (e) {}
      });
      let spin = true; const rot = () => { if (!spin) return; const c = map.getCenter(); map.easeTo({ center: [c.lng + 8, c.lat], duration: 1000, easing: t => t }); };
      map.on('moveend', rot); map.on('mousedown', () => (spin = false)); map.on('touchstart', () => (spin = false)); map.once('idle', rot);
    }, { rootMargin: '200px' });
    io.observe(el);
  }
  expert(); mags(); globe(); setInterval(expert, 15 * 6e4); setInterval(mags, 5 * 6e4);
})();
