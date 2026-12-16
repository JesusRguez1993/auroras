// Portada nueva (maqueta G): Kp tipo velocímetro, dónde mirar esta noche, pestañas y límite sur en el mapa,
// barras de Kp de 48 h y avistamientos de la comunidad. Datos: /api/kp, /api/summary y /api/sightings.
(function () {
  const $ = id => document.getElementById(id), D = JSON.parse($('hxData').textContent), T = D.T, KL = D.kpT;
  const loc = document.documentElement.lang, f1 = x => (x == null || !isFinite(x) ? '–' : (+x).toLocaleString(loc, { maximumFractionDigits: 1 }));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const col = k => (k >= 7 ? '#ff4d6d' : k >= 5 ? '#ff9f1c' : k >= 4 ? '#ffe628' : k >= 3 ? '#c8ff3c' : '#2bd68c');
  const lvl = k => KL.level[k >= 9 ? 7 : k >= 8 ? 6 : k >= 7 ? 5 : k >= 6 ? 4 : k >= 5 ? 3 : k >= 4 ? 2 : k >= 3 ? 1 : 0];
  const hm = t => new Date(t).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
  let curKp = null;

  // ---------- velocímetro y barras de Kp ----------
  async function kp() {
    try {
      const r = await fetch('/api/kp', { cache: 'no-store' }); if (!r.ok) throw 0;
      const s = await r.json(), now = Date.now(), cur = s.kp1m != null ? s.kp1m : s.hp30;
      $('hxT').textContent = hm(now);
      if (cur != null) {
        curKp = cur;
        const a = Math.PI * (1 - Math.min(9, Math.max(0, cur)) / 9);
        $('hxNd').setAttribute('x2', (150 + 95 * Math.cos(a)).toFixed(1)); $('hxNd').setAttribute('y2', (150 - 95 * Math.sin(a)).toFixed(1));
        $('hxKp').textContent = f1(cur); $('hxKp').style.color = col(cur);
        const reg = D.regions.filter(x => x[0] <= Math.round(cur)).map(x => x[1]);
        $('hxLvl').textContent = lvl(cur) + ' · ' + (reg.length > 1 ? T.reach + ' ' + reg.slice(-1)[0].replace(/^(además|incluso)\s+/, '') : T.where + ' ' + reg[0]);
        $('hxLvl').style.color = col(cur);
        try { limit(cur); } catch (e) { console.error('limit', e); }
      }
      $('hxBz').textContent = f1(s.bz); $('hxBzT').textContent = s.bz == null ? '' : s.bz < 0 ? T.bzNeg : T.bzPos;
      $('hxBz').style.color = s.bz == null ? '' : s.bz < 0 ? '#2bf5a0' : '#ff8aa1';
      $('hxV').textContent = s.speed == null ? '–' : Math.round(s.speed);
      const list = (s.kp || []).filter(x => x.t > now - 12 * 36e5 && x.t < now + 48 * 36e5), next = list.filter(x => x.t >= now - 3 * 36e5 && x.t < now + 24 * 36e5).map(x => x.kp);
      $('hxMax').textContent = next.length ? f1(Math.max(...next)) : '–';
      const fmt = new Intl.DateTimeFormat(loc, { weekday: 'short', hour: '2-digit', minute: '2-digit' });
      $('hxKpc').innerHTML = list.map(x => { const fut = x.t > now; return `<div class="kb${fut ? ' fut' : ''}" title="${fmt.format(x.t)} · Kp ${f1(x.kp)}"><i style="height:${Math.max(4, x.kp / 9 * 100)}%;background:${col(x.kp)}"></i><span>${f1(x.kp)}</span></div>`; }).join('');
      $('hxKpd').textContent = [...new Set(list.map(x => new Date(x.t).toLocaleDateString(loc, { weekday: 'short', day: 'numeric' })))].join(' · ');
    } catch (e) {}
  }

  // ---------- dónde mirar esta noche ----------
  async function look() {
    try {
      const g = p => fetch('/api/summary?p=' + p).then(r => r.json());
      const j = await g(0);
      if (j.parts > 1) (await Promise.all(Array.from({ length: j.parts - 1 }, (_, i) => g(i + 1).catch(() => ({ d: {} }))))).forEach(x => Object.assign(j.d, x.d));
      const rows = D.dests.map(d => ({ ...d, r: j.d[d.s] })).filter(d => d.r).map(d => ({ ...d, v: Math.max(d.r.now, d.r.best || 0) })).sort((a, b) => b.v - a.v).slice(0, 8);
      if (!rows.length) return;
      $('hxCards').innerHTML = rows.map(d => {
        const c = d.v >= 40 ? '#2bf5a0' : d.v >= 20 ? '#c8ff3c' : d.v >= 8 ? '#ffe628' : '#5d7a96';
        const when = d.r.best != null && d.r.best > d.r.now ? `${T.tonight} ${hm(d.r.bestT)}` : T.nowL;
        return `<a class="hx-c" href="${d.u}" style="--cc:${c}"><span class="hx-p on">${d.v} %</span><em class="hx-w">${esc(when)}</em><b>${esc(d.n)}</b><small>${esc(d.c)}</small><em>${esc(T.need)} ${d.k}</em></a>`;
      }).join('');
    } catch (e) { document.querySelectorAll('#hxCards .hx-p').forEach(x => (x.textContent = T.none)); }
  }

  // ---------- mapa: pestañas por región y línea del límite sur ----------
  const map = window.AURMAP, M = window.AuroraModel;
  const tabs = $('hxTabs'), mapEl = $('map');
  if (map && mapEl) {
    mapEl.parentElement.insertBefore(tabs, mapEl);
    const mh = document.createElement('h2'); mh.textContent = T.mapH; tabs.before(mh);
    const h2 = document.createElement('h2'); h2.className = 'hx-you'; h2.textContent = T.yourH;
    document.querySelector('.card.search').before(h2);
  } else tabs.hidden = true;
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !map) return;
    tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    const t = T.tabs[+b.dataset.i]; map.setView([t[1], t[2]], t[3]);
  });
  let line = null, lbl = null;
  function limit(k) {
    if (!map || !M || !window.L) return;
    const thr = 62.5 - 2 * Math.round(k), pts = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      let lat = null;
      for (let la = 85; la >= 25; la -= 0.5) if (Math.abs(M.magLat(la, lon)) < thr) { lat = la + 0.5; break; }
      if (lat != null) pts.push([lat, lon]);
    }
    if (line) line.remove(); if (lbl) lbl.remove();
    line = L.polyline(pts, { color: '#ff4d6d', weight: 2, dashArray: '6 5', interactive: false }).addTo(map);
    const at = pts.reduce((a, p) => (Math.abs(p[1] - 20) < Math.abs(a[1] - 20) ? p : a), pts[0]);
    lbl = L.marker(at, { interactive: false, icon: L.divIcon({ className: '', html: `<span class="hx-lim">${esc(T.limit)} ${Math.round(k)}</span>`, iconSize: null, iconAnchor: [0, -4] }) }).addTo(map);
  }

  // ---------- botones del hero ----------
  const toHero = () => { const h = $('hero'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('hxGeo').addEventListener('click', () => { $('geo') && $('geo').click(); toHero(); });
  $('hxAlert').addEventListener('click', () => { toHero(); const a = $('alert'); if (a && a.getAttribute('aria-expanded') !== 'true') a.click(); });

  // ---------- avistamientos ----------
  const ago = t => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return T.ago[0] + ' ' + (m < 60 ? m + ' ' + T.ago[1] : Math.round(m / 60) + ' ' + T.ago[2]); };
  function paintSeen(list) {
    $('hxSeen').innerHTML = list.length ? list.slice(0, 8).map(x => { const v = T.lv[x.lvl] || T.lv[0]; return `<li><i style="background:${v[2]}"></i><span><b>${esc(v[0])}</b><small>${esc(x.place || (x.lat.toFixed(1) + ', ' + x.lon.toFixed(1)))} · ${ago(x.ts)}</small></span></li>`; }).join('') : `<li class="mute">${esc(T.seenEmpty)}</li>`;
  }
  async function seen() { try { const r = await fetch('/api/sightings', { cache: 'no-store' }); paintSeen((await r.json()).list || []); } catch (e) { $('hxSeen').innerHTML = ''; } }
  const dlg = $('seenDlg'); let pos = null;
  $('hxSeenB').addEventListener('click', () => { $('seenMsg').textContent = ''; dlg.showModal(); });
  $('seenClose').addEventListener('click', () => dlg.close());
  $('seenLoc').addEventListener('click', () => {
    if (!navigator.geolocation) { $('seenMsg').textContent = T.needLoc; return; }
    navigator.geolocation.getCurrentPosition(p => { pos = { lat: p.coords.latitude, lon: p.coords.longitude }; $('seenLoc').classList.add('ok'); $('seenLoc').lastChild.textContent = T.locOk; }, () => { $('seenMsg').textContent = T.needLoc; });
  });
  $('seenSend').addEventListener('click', async () => {
    if (!pos) { $('seenMsg').textContent = T.needLoc; $('seenLoc').click(); return; }
    const f = $('seenF'), b = $('seenSend'); b.disabled = true;
    try {
      const r = await fetch('/api/sighting', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lvl: +f.lvl.value, lat: pos.lat, lon: pos.lon, lang: loc, web: f.web.value }) });
      const j = await r.json();
      if (r.status === 429) $('seenMsg').textContent = T.limitMsg;
      else if (!r.ok) throw 0;
      else { $('seenMsg').textContent = T.ok; if (j.list) paintSeen(j.list); setTimeout(() => dlg.close(), 1400); }
    } catch (e) { $('seenMsg').textContent = T.err; }
    b.disabled = false;
  });

  kp(); look(); seen();
  setInterval(kp, 5 * 6e4); setInterval(seen, 2 * 6e4);
})();
