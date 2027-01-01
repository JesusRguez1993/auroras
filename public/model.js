// Modelo de probabilidad de auroras. Lo usan la web (window.AuroraModel) y el servidor (globalThis.AuroraModel),
// para que el % de la portada y el de cada página salgan exactamente igual.
(function (G) {
  const R = Math.PI / 180, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function sunEl(t, lat, lon) {
    const d = t / 864e5 + 2440587.5 - 2451545, g = (357.529 + .98560028 * d) * R, q = 280.459 + .98564736 * d;
    const L = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * R, e = (23.439 - 3.6e-7 * d) * R;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
    const gmst = ((18.697374558 + 24.06570982441908 * d) % 24 + 24) % 24, ha = (gmst * 15 + lon) * R - ra;
    return Math.asin(Math.sin(lat * R) * Math.sin(dec) + Math.cos(lat * R) * Math.cos(dec) * Math.cos(ha)) / R;
  }
  const dark = el => el > -6 ? 0 : el < -12 ? 1 : (-6 - el) / 6;
  function moonIllum(t) { const p = (((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1 + 1) % 1; return (1 - Math.cos(2 * Math.PI * p)) / 2; }
  function magLat(lat, lon) { const pl = 80.8 * R, pn = -72.7 * R; return Math.asin(Math.sin(lat * R) * Math.sin(pl) + Math.cos(lat * R) * Math.cos(pl) * Math.cos(lon * R - pn)) / R; }
  // OVATION llega como lista [lon, lat, valor]; se pasa a una rejilla 360×181
  function ovGrid(list) { const g = new Float32Array(360 * 181); for (const [lo, la, v] of list) g[((lo % 360 + 360) % 360) * 181 + (la + 90)] = v; return g; }
  function kpNowRT(S) { const a = [S && S.kp1m, S && S.hp30].filter(x => x != null && isFinite(x)); return a.length ? a.reduce((x, y) => x + y) / a.length : null; }
  function kpAt(S, t) {
    if (Math.abs(t - Date.now()) < 75 * 6e4) { const rt = kpNowRT(S); if (rt != null) return rt; }
    if (!S || !S.kp || !S.kp.length) return null;
    let k = null; for (const r of S.kp) { if (r.t <= t) k = r; else break; }
    return k ? k.kp : S.kp[0].kp;
  }
  function ovEff(S, lat, lon) {
    if (!S || !S.ov) return null;
    let best = 0; const lo0 = (lon % 360 + 360) % 360;
    for (let dl = -9; dl <= 9; dl++) {
      const la = Math.round(lat) + dl; if (la < -90 || la > 90) continue;
      const span = Math.min(180, Math.ceil(9 / Math.max(.15, Math.cos(la * R))));
      for (let dn = -span; dn <= span; dn++) {
        const lo = ((Math.round(lo0) + dn) % 360 + 360) % 360, v = S.ov[lo * 181 + la + 90]; if (!v) continue;
        const x = Math.cos(((la + lat) / 2) * R) * dn * 111, y = (la - lat) * 111, d = Math.hypot(x, y);
        if (d < 1000) best = Math.max(best, v * Math.exp(-d / 380));
      }
    }
    return best;
  }
  function pAurora(S, lat, lon, t, hoursAhead) {
    const ml = Math.abs(magLat(lat, lon)), kp = kpAt(S, t);
    let pk = null;
    if (kp != null) {
      const horizon = 66 - 2 * kp - 4, sig = 1 / (1 + Math.exp(-(ml - horizon) / 1.3));
      let inten = 1 - Math.exp(-(kp + .3) / 4);
      if (hoursAhead <= 3 && S.bz != null) inten *= clamp(1 - S.bz / 12, .75, 1.4);
      pk = clamp(sig * inten * (ml > 77 ? .6 : 1), 0, .85);
    }
    if (hoursAhead <= 1) { const v = ovEff(S, lat, lon); if (v != null) { const po = clamp(1 - Math.exp(-v / 25), 0, .9); return pk == null ? po : .7 * po + .3 * pk; } }
    return pk ?? 0;
  }
  // nubes que tapan: bajas y medias cuentan enteras; solo se descuenta un poco si es nube alta sola
  const effCloud = (t, l, m, h) => { if (t == null) return null; const lm = Math.max(l ?? 0, m ?? 0); return clamp(Math.max(lm, t - .3 * Math.max(0, (h ?? 0) - lm)), 0, 100); };
  const clearOf = cl => cl == null ? .5 : Math.pow(1 - cl / 100, 1.5);
  // consenso: media entre la mediana y el valor más nuboso, para no fiarse del modelo más optimista
  function consensus(mc) {
    if (!mc.length) return { cl: null, sd: null };
    const v = mc.map(m => m.e).sort((a, b) => a - b), med = v.length % 2 ? v[v.length >> 1] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
    const mean = v.reduce((a, b) => a + b) / v.length, sd = Math.sqrt(v.reduce((a, b) => a + (b - mean) ** 2, 0) / v.length);
    return { cl: .75 * med + .25 * v[v.length - 1], sd };
  }
  // nubes de cada modelo en el instante ts (segundos), con la hora más cercana a ±30 min
  function cloudsAt(models, ts) {
    const out = [];
    for (const M of models) {
      let i = -1, best = 1801;
      for (let k = 0; k < M.time.length; k++) { const d = Math.abs(M.time[k] - ts); if (d < best) { best = d; i = k; } }
      if (i < 0 || M.t[i] == null) continue;
      out.push({ n: M.n, t: M.t[i], l: M.l[i], m: M.m[i], h: M.h[i], e: effCloud(M.t[i], M.l[i], M.m[i], M.h[i]) });
    }
    return out;
  }
  // probabilidad completa en un punto e instante. mc = nubes por modelo; tried = fuentes esperadas; obs = observación
  function prob(S, lat, lon, t, mc, tried, obs) {
    const ahead = (t - Date.now()) / 36e5;
    let { cl, sd } = consensus(mc), usedObs = false;
    // la observación real manda en la hora actual (estación a menos de 60 km, dato de menos de 2 h)
    // peso: 0,75 hasta 30 km, baja a 0,4 a 120 km; se mantiene 1 h y se apaga en las 2 h siguientes
    if (obs && obs.dist < 120 && Date.now() - obs.t < 2 * 36e5 && t - Date.now() < 3 * 36e5 && Date.now() - t < 2 * 36e5) {
      const fut = Math.max(0, (t - Date.now()) / 36e5 - 1), w = (obs.dist <= 30 ? .75 : .75 - .35 * (obs.dist - 30) / 90) * Math.max(0, 1 - fut / 2);
      if (w > 0) { cl = cl == null ? obs.cl : w * obs.cl + (1 - w) * cl; usedObs = true; }
    }
    // si falta alguna fuente: se asume algo más de nubes de lo que dicen las que quedan
    if (cl != null && mc.length < tried && !usedObs) cl = Math.max(cl, cl + (100 - cl) * .35);
    const a = pAurora(S, lat, lon, t, ahead), dk = dark(sunEl(t, lat, lon)), clear = clearOf(cl), moon = 1 - .25 * moonIllum(t);
    return { t, a, dk, clear, moon, p: a * dk * clear * moon, cl, sd, usedObs };
  }
  // fuentes esperadas a esa hora: un modelo que llegó pero aún no empieza (MEPS arranca a la hora siguiente)
  // o ya terminó no cuenta como "falta", así no penaliza la hora actual
  function triedAt(models, ts, tried) {
    let n = tried;
    for (const M of models) { const T = M.time || []; if (T.length && (ts < T[0] - 1800 || ts > T[T.length - 1] + 1800)) n--; }
    return Math.max(1, n);
  }
  // Kp que hace falta para verla a simple vista en un lugar (una sola fórmula para toda la web).
  // Norte: calibrada con lo observado en 2024-26 (Lerwick 4, Inverness 5, Edimburgo 6, Ámsterdam/Berlín 7, París 8; Laponia 1-2),
  // porque la latitud del dipolo exagera la de Europa. Sur: fórmula simple del dipolo. Con cámara suele bastar un punto menos.
  function kpNeed(lat, lon) {
    const ml = Math.abs(magLat(lat, lon));
    const k = lat < 0 ? (62.5 - ml) / 2 : ml >= 64 ? 1 : ml >= 61.8 ? 1 + (64 - ml) / 2.2 * 3 : 4 + (61.8 - ml) * 0.36;
    return Math.min(9, Math.max(1, Math.ceil(k - 1e-9)));
  }
  G.AuroraModel = { kpNeed, kpNowRT, sunEl, dark, moonIllum, magLat, ovGrid, kpAt, ovEff, pAurora, effCloud, clearOf, consensus, cloudsAt, triedAt, prob, clamp };
})(typeof self !== 'undefined' ? self : globalThis);
