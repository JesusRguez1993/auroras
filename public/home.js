// Portada nueva (maqueta G): Kp tipo velocímetro, dónde mirar esta noche, pestañas y límite sur en el mapa,
// barras de Kp de 48 h y avistamientos de la comunidad. Datos: /api/kp, /api/summary y /api/sightings.
(function () {
  const $ = id => document.getElementById(id), D = JSON.parse($('hxData').textContent), T = D.T, KL = D.kpT;
  const loc = document.documentElement.lang, f1 = x => (x == null || !isFinite(x) ? '–' : (+x).toLocaleString(loc, { maximumFractionDigits: 1 }));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const col = k => (k >= 7 ? '#ff4d6d' : k >= 5 ? '#ff9f1c' : k >= 4 ? '#ffe628' : k >= 3 ? '#c8ff3c' : '#2bd68c');
  const lvl = k => KL.level[k >= 9 ? 7 : k >= 8 ? 6 : k >= 7 ? 5 : k >= 6 ? 4 : k >= 5 ? 3 : k >= 4 ? 2 : k >= 3 ? 1 : 0];
  const hm = (t, tz) => { try { return new Date(t).toLocaleTimeString(loc, tz ? { hour: '2-digit', minute: '2-digit', timeZone: tz } : { hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(t).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }); } };
  let curKp = null;

  // ---------- velocímetro y barras de Kp ----------
  async function kp() {
    try {
      const r = await ((window.HXF && HXF.k) || fetch('/api/kp', { cache: 'no-store' })); if (window.HXF) HXF.k = null; if (!r.ok) throw 0;
      const s = await r.json(), now = Date.now(), cur = s.kp1m != null ? s.kp1m : s.hp30;
      $('hxT').textContent = hm(now);
      if (cur != null) {
        curKp = cur;
        $('hxNd').style.left = (Math.min(9, Math.max(0, cur)) / 9 * 100).toFixed(1) + '%';
        $('hxLv1').textContent = lvl(cur); $('hxLv1').style.color = col(cur);
        $('hxKp').textContent = f1(cur); $('hxKp').style.color = col(cur);
        const reg = D.regions.filter(x => x[0] <= Math.round(cur)).map(x => x[1]);
        $('hxLvl').textContent = (reg.length > 1 ? T.reach + ' ' + reg.slice(-1)[0].replace(new RegExp(T.strip), '') : T.where + ' ' + reg[0]);
      }
      $('hxBz').textContent = 'Bz ' + f1(s.bz); $('hxBzT').textContent = s.bz == null ? '' : s.bz < 0 ? T.bzNeg : T.bzPos;
      $('hxBzT').style.color = s.bz == null ? '' : s.bz < 0 ? '#2bf5a0' : '#ff8aa1';
      $('hxV').textContent = s.speed == null ? '–' : Math.round(s.speed);
      const list = (s.kp || []).filter(x => x.t > now - 12 * 36e5 && x.t < now + 48 * 36e5), next = list.filter(x => x.t >= now - 3 * 36e5 && x.t < now + 24 * 36e5).map(x => x.kp);
      $('hxMax').textContent = next.length ? f1(Math.max(...next)) : '–';
      const fmt = new Intl.DateTimeFormat(loc, { weekday: 'short', hour: '2-digit', minute: '2-digit' });
      const hk = t => new Date(t).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' }), wdd = t => new Date(t).toLocaleDateString(loc, { weekday: 'short', day: 'numeric' });
      const curI = list.findIndex(x => x.t <= now && now < x.t + 3 * 36e5);
      $('hxKpc').innerHTML = list.map((x, i) => { const fut = x.t > now, h = new Date(x.t).getHours(), day = h < 3; return `<button type="button" class="kb${fut ? ' fut' : ''}${i === curI ? ' now' : ''}${day ? ' day' : ''}" data-i="${i}" aria-label="${wdd(x.t)} ${hk(x.t)}–${hk(x.t + 3 * 36e5)} · Kp ${f1(x.kp)}"><span>${f1(x.kp)}</span><i style="height:${Math.max(4, x.kp / 9 * 100)}%;background:${col(x.kp)}"></i>${day ? `<small>${wdd(x.t)}</small>` : ''}<em>${String(h).padStart(2, '0')}h</em></button>`; }).join('');
      const sel = i => { const x = list[i]; if (!x) return; $('hxKpc').querySelectorAll('.kb').forEach(b => b.classList.toggle('sel', +b.dataset.i === i)); $('hxKpd').innerHTML = `<b>${wdd(x.t)}, ${hk(x.t)}–${hk(x.t + 3 * 36e5)}</b> · Kp ${f1(x.kp)} · ${i === curI ? T.kpNow : x.t > now ? T.kpLeg[1] : T.kpLeg[0]}`; };
      $('hxKpc').onclick = e => { const b = e.target.closest('.kb'); if (b) sel(+b.dataset.i); };
      sel(curI >= 0 ? curI : 0);
    } catch (e) {}
  }

  // ---------- dónde mirar esta noche ----------
  async function look() {
    try {
      const g = p => fetch('/api/summary?p=' + p).then(r => r.json());
      const j = await ((window.HXF && HXF.s) || g(0)); if (window.HXF) HXF.s = null;
      if (j.parts > 1) (await Promise.all(Array.from({ length: j.parts - 1 }, (_, i) => g(i + 1).catch(() => ({ d: {} }))))).forEach(x => Object.assign(j.d, x.d));
      let F = []; try { F = JSON.parse(localStorage.getItem('aur-fav') || '[]'); } catch (e) {}
      const all = D.dests.map(d => ({ ...d, r: j.d[d.s] })).filter(d => d.r).map(d => ({ ...d, v: Math.max(d.r.now, d.r.best || 0), f: F.includes(d.s) })).sort((a, b) => b.v - a.v);
      // tus destinos guardados primero, luego los mejores de esta noche
      const rows = [...all.filter(d => d.f), ...all.filter(d => !d.f)].slice(0, Math.max(8, F.length));
      if (!rows.length) return;
      $('hxCards').innerHTML = rows.map(d => {
        const c = d.v >= 40 ? '#2bf5a0' : d.v >= 20 ? '#c8ff3c' : d.v >= 8 ? '#ffe628' : '#5d7a96';
        const when = d.r.best != null && d.r.best > d.r.now ? `${T.tonight} ${hm(d.r.bestT, d.r.tz)}` : T.nowL;
        return `<a class="hx-c${d.ph ? ' ph' : ''}" href="${d.u}" style="--cc:${c}${d.ph ? `;--ph:url(${d.ph})` : ''}"><span class="hx-p on">${d.v} %</span>${d.f ? '<i class="hx-fav" aria-hidden="true">★</i>' : ''}<em class="hx-w">${esc(when)}</em><b>${esc(d.n)}</b><small>${esc(d.c)}</small><em>${esc(T.need)} ${d.k}</em></a>`;
      }).join('');
    } catch (e) { document.querySelectorAll('#hxCards .hx-p').forEach(x => (x.textContent = T.none)); }
  }

  // ---------- mapa: pestañas por región y línea del límite sur ----------
  // el mapa (app.js) se carga después de este archivo: se engancha cuando el documento está listo
  document.addEventListener('DOMContentLoaded', () => {
    const map = window.AURMAP;
    const tabs = $('hxTabs'), mapEl = $('map');
    if (map && mapEl) {
      mapEl.parentElement.insertBefore(tabs, mapEl);
      const mh = document.createElement('h2'); mh.textContent = T.mapH; tabs.before(mh);
      const h2 = document.createElement('h2'); h2.className = 'hx-you'; h2.innerHTML = `${esc(T.yourH)} <b id="hxPlace"></b>`;
      document.querySelector('.card.search').before(h2);
    } else tabs.hidden = true;
    tabs.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !map) return;
      tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      const t = T.tabs[+b.dataset.i]; map.setView([t[1], t[2]], t[3]);
    });
  });
  // ---------- botones del hero ----------
  const toHero = () => { const h = $('hero'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('hxGeo').addEventListener('click', () => { $('geo') && $('geo').click(); toHero(); });
  $('hxAlert').addEventListener('click', () => { toHero(); const a = $('alert'); if (a && a.getAttribute('aria-expanded') !== 'true') a.click(); });

  // ---------- avistamientos ----------
  const ago = t => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return ((T.ago[0] ? T.ago[0] + ' ' : '') + (m < 60 ? m + ' ' + T.ago[1] : Math.round(m / 60) + ' ' + T.ago[2])).trim(); };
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
      window.nowEv && nowEv('sighting'); const r = await fetch('/api/sighting', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lvl: +f.lvl.value, lat: pos.lat, lon: pos.lon, lang: loc, web: f.web.value }) });
      const j = await r.json();
      if (r.status === 429) $('seenMsg').textContent = T.limitMsg;
      else if (!r.ok) throw 0;
      else { $('seenMsg').textContent = T.ok; if (j.list) paintSeen(j.list); stamp(+f.lvl.value, pos, j.list); setTimeout(() => dlg.close(), 1400); }
    } catch (e) { $('seenMsg').textContent = T.err; }
    b.disabled = false;
  });

  // ---------- mi pasaporte de auroras (solo en este navegador) ----------
  const P = D.P, PK = 'aur-pass';
  const passGet = () => { try { const a = JSON.parse(localStorage.getItem(PK)); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const passSet = a => { try { localStorage.setItem(PK, JSON.stringify(a.slice(0, 500))); } catch (e) {} };
  const passId = () => { try { return localStorage.getItem('aur-pass-id') || ''; } catch (e) { return ''; } };
  // enlace de otro dispositivo: ?pass=<id> une este navegador a ese pasaporte
  { const q = new URLSearchParams(location.search).get('pass'); if (q && /^[a-f0-9]{32}$/.test(q)) { try { localStorage.setItem('aur-pass-id', q); } catch (e) {} const u = new URL(location.href); u.searchParams.delete('pass'); history.replaceState(null, '', u.pathname + u.search + u.hash); } }
  async function passSync() { // une lo local con lo del servidor (los sellos se identifican por su hora)
    const id = passId(); if (!id) return;
    try { const r = await fetch('/api/pass', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id, stamps: passGet() }) }); if (!r.ok) return; const j = await r.json(); if (Array.isArray(j.stamps)) { passSet(j.stamps); paintPass(); } } catch (e) {}
  }
  async function passShare() {
    let id = passId(); if (!id) { const b = new Uint8Array(16); crypto.getRandomValues(b); id = [...b].map(x => x.toString(16).padStart(2, '0')).join(''); try { localStorage.setItem('aur-pass-id', id); } catch (e) {} }
    await passSync();
    const link = location.origin + location.pathname + '?pass=' + id, box = $('passShare');
    box.innerHTML = `<p class="small">${esc(P.syncP)}</p><div class="qr" id="passQr"></div><p><input type="text" readonly value="${esc(link)}" id="passLink" style="width:100%"></p><button type="button" class="alt" id="passCopy">${esc(P.copy)}</button>`;
    $('passCopy').onclick = async () => { try { await navigator.clipboard.writeText(link); } catch (e) { $('passLink').select(); document.execCommand && document.execCommand('copy'); } $('passCopy').textContent = P.copied; };
    try { if (!window.qrcode) await new Promise((ok, ko) => { const s = document.createElement('script'); s.src = '/vendor/qrcode.js'; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); const q = qrcode(0, 'M'); q.addData(link); q.make(); $('passQr').innerHTML = q.createSvgTag({ cellSize: 5, margin: 3, scalable: true }); } catch (e) {}
  }
  function stamp(lvl, p, list) {
    const near = (list || []).find(x => Math.abs(x.lat - p.lat) < 0.3 && Math.abs(x.lon - p.lon) < 0.3 && x.place);
    const a = passGet(); a.unshift({ ts: Date.now(), lvl, lat: +p.lat.toFixed(1), lon: +p.lon.toFixed(1), place: near ? near.place : '' });
    passSet(a); paintPass(); passSync();
  }
  function paintPass() {
    const box = $('hxPass'); if (!box || !P) return; const a = passGet(); if (!a.length) { if (passId()) box.innerHTML = `<p class="mute">${esc(P.empty)}</p><p class="small">${esc(P.linked)}</p>`; return; }
    const places = new Set(a.map(x => x.place || (Math.round(x.lat) + ',' + Math.round(x.lon)))).size, best = a.reduce((m, x) => (x.lvl > m.lvl ? x : m), a[0]);
    const d = t => new Date(t).toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' }), nm = x => x.place || (x.lat + ', ' + x.lon);
    box.innerHTML = `<p><b>${esc((a.length === 1 ? P.n11 : places === 1 ? P.nA1 : P.n).replace('{a}', a.length).replace('{p}', places))}</b> · ${esc(P.best)}: ${esc((T.lv[best.lvl] || T.lv[0])[0])}</p><ul class="stamps">${a.slice(0, 24).map(x => { const v = T.lv[x.lvl] || T.lv[0]; return `<li><i style="background:${v[2]}"></i><b>${esc(nm(x))}</b><small>${d(x.ts)} · ${esc(v[0])}</small></li>`; }).join('')}</ul>${passId() ? `<p class="small">${esc(P.linked)}</p>` : ''}<p><button type="button" class="alt" id="passSh">${esc(P.sync)}</button></p><div id="passShare"></div><button type="button" class="lnk" id="passClr">${esc(P.clear)}</button>`;
    $('passSh').onclick = passShare;
    $('passClr').onclick = () => { if (confirm(P.sure)) { try { localStorage.removeItem(PK); localStorage.removeItem('aur-pass-id'); } catch (e) {} location.reload(); } };
  }
  paintPass(); passSync();

  kp(); look(); seen();
  setInterval(kp, 5 * 6e4); setInterval(seen, 2 * 6e4);
})();
