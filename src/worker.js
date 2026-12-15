// Worker de Cloudflare: sirve la web (carpeta public/) y hace de caché para las fuentes de datos.
// Así, aunque la usen muchas personas, cada servicio externo recibe pocas peticiones.
//
//   /api/space            clima espacial (NOAA + GFZ), igual para todo el mundo · caché 3 min
//   /api/point?lat&lon    nubes en un punto (MET Norway + FMI) · caché 20 min
//   /api/tile?s&i&j       nubes de una rejilla de 5×5 puntos para el mapa de calor · caché 60 min
//   /api/geocode?q        buscar un lugar (OpenStreetMap Nominatim) · caché 7 días
//   /api/summary          % ahora y mejor hora de esta noche en cada destino · caché 15 min
//   /api/votes?d          votos de los spots de un destino · POST /api/vote {d, spot, v: 1|-1|0}

import '../public/model.js';
import { DESTINATIONS, SPOTS } from '../tools/destinations.mjs';
export { Votes } from './votes.js';
const AM = globalThis.AuroraModel;

const UA = 'auroras-app/1.0 (+https://github.com/JesusRguez1993/auroras)';
const SW = 'https://services.swpc.noaa.gov/';
const FMI = 'https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=';
const STEPS = [4, 2, 1, 0.5, 0.25]; // separación de la rejilla del mapa, en grados
const TN = 5; // puntos por lado en cada tesela

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (url.pathname === '/api/vote' && req.method === 'POST') {
      try { return json(await vote(req, env)); } catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (req.method !== 'GET') return json({ error: 'método no permitido' }, 405);
    try {
      const q = url.searchParams;
      switch (url.pathname) {
        case '/api/space':
          return await cached(ctx, '/api/space', 180, space);
        case '/api/point': {
          const lat = num(q.get('lat'), -90, 90), lon = num(q.get('lon'), -180, 180);
          const la = lat.toFixed(2), lo = lon.toFixed(2);
          return await cached(ctx, `/api/point?lat=${la}&lon=${lo}`, 1200, () => point(+la, +lo));
        }
        case '/api/tile': {
          const s = +q.get('s');
          if (!STEPS.includes(s)) throw bad('paso no válido');
          const per = Math.round(360 / (TN * s));
          const i = Math.trunc(num(q.get('i'), -1000, 1000)), j = ((Math.trunc(num(q.get('j'), -10000, 10000)) % per) + per) % per;
          if (Math.abs(i * TN * s) > 90 + TN * s) throw bad('fuera de rango');
          return await cached(ctx, `/api/tile?s=${s}&i=${i}&j=${j}`, 3600, () => tile(s, i, j));
        }
        case '/api/geocode': {
          const name = (q.get('q') || '').trim().slice(0, 120), lang = ['es', 'en', 'it', 'de', 'fr', 'zh'].includes(q.get('lang')) ? q.get('lang') : 'en';
          if (!name) throw bad('falta el nombre');
          return await cached(ctx, `/api/geocode?lang=${lang}&q=` + encodeURIComponent(name.toLowerCase()), 7 * 86400, () => geocode(name, lang));
        }
        case '/api/summary':
          return await cached(ctx, '/api/summary', 900, () => summary(ctx));
        case '/api/votes': {
          const d = q.get('d');
          if (!SPOTS[d]) throw bad('destino no válido');
          return json(await env.VOTES.get(env.VOTES.idFromName(d)).tally(await voterId(req, d)));
        }
        default:
          return json({ error: 'no existe' }, 404);
      }
    } catch (e) {
      return json({ error: String(e.message || e) }, e.status || 502);
    }
  },
};

// ---------- utilidades ----------
function bad(m) { const e = new Error(m); e.status = 400; return e; }
function num(v, a, b) { const x = parseFloat(v); if (!isFinite(x) || x < a || x > b) throw bad('parámetro no válido'); return x; }
function json(d, status = 200, ttl = 0) {
  return new Response(JSON.stringify(d), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': ttl ? `public, max-age=${Math.min(ttl, 600)}` : 'no-store',
      'access-control-allow-origin': '*',
    },
  });
}
// caché en dos niveles: memoria del propio Worker y caché de Cloudflare (solo con dominio propio)
const mem = new Map();
async function getData(ctx, key, ttl, fn) {
  const now = Date.now(), m = mem.get(key);
  if (m && now - m.ts < ttl * 1000) return m.d;
  const ck = new Request('https://cache.auroras' + key);
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  if (cache) { const hit = await cache.match(ck); if (hit) { const d = await hit.json(); mem.set(key, { ts: now, d }); return d; } }
  const d = await fn();
  if (mem.size > 500) mem.clear();
  mem.set(key, { ts: now, d });
  if (cache) ctx.waitUntil(cache.put(ck, new Response(JSON.stringify(d), { headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${ttl}` } })));
  return d;
}
async function cached(ctx, key, ttl, fn) { return json(await getData(ctx, key, ttl, fn), 200, ttl); }
async function get(u, ttl, type = 'json') {
  const r = await fetch(u, { headers: { 'User-Agent': UA, Accept: type === 'json' ? 'application/json' : '*/*' }, cf: { cacheTtl: ttl, cacheEverything: true } });
  if (!r.ok) { const e = new Error('HTTP ' + r.status); e.status = 502; e.http = r.status; throw e; }
  return type === 'json' ? r.json() : r.text();
}
const settle = ps => Promise.allSettled(ps);
const rows = j => (Array.isArray(j) && Array.isArray(j[0]) ? j.slice(1).map(r => Object.fromEntries(j[0].map((k, i) => [k, r[i]]))) : j);
const tt = s => { s = String(s).replace(' ', 'T'); return Date.parse(/Z|[+-]\d\d:?\d\d$/.test(s) ? s : s + 'Z'); };
const r1 = x => (x == null || !isFinite(x) ? null : Math.round(x * 10) / 10);
const rnd = x => (x == null || !isFinite(x) ? null : Math.round(x));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// nubes que tapan: bajas y medias cuentan enteras; solo se descuenta un poco si es nube alta sola
export const effCloud = (t, l, m, h) => { if (t == null) return null; const lm = Math.max(l ?? 0, m ?? 0); return clamp(Math.max(lm, t - 0.3 * Math.max(0, (h ?? 0) - lm)), 0, 100); };

// ---------- clima espacial ----------
export async function space() {
  const iso = d => new Date(d).toISOString().slice(0, 19) + 'Z';
  const [ov, kp, mag, pla, k1, hp] = await settle([
    get(SW + 'json/ovation_aurora_latest.json', 120),
    get(SW + 'products/noaa-planetary-k-index-forecast.json', 600),
    get(SW + 'json/rtsw/rtsw_mag_1m.json', 60),
    get(SW + 'json/rtsw/rtsw_wind_1m.json', 60),
    get(SW + 'json/planetary_k_index_1m.json', 60),
    get('https://kp.gfz-potsdam.de/app/json/?start=' + iso(Date.now() - 6 * 36e5) + '&end=' + iso(Date.now()) + '&index=Hp30', 300),
  ]);
  const s = { st: {}, ts: Date.now() };
  if (ov.status === 'fulfilled' && Array.isArray(ov.value.coordinates)) {
    // solo los puntos con actividad: de ~65 000 valores a unos pocos miles
    s.ov = ov.value.coordinates.filter(c => c[2] > 0).map(([lo, la, v]) => [lo, la, v]);
    s.ovTime = ov.value['Forecast Time'] || ov.value['Observation Time'] || null;
    s.st.ovation = 1;
  } else s.st.ovation = 0;
  if (kp.status === 'fulfilled') {
    s.kp = rows(kp.value).map(r => ({ t: tt(r.time_tag), kp: +(r.kp ?? r.Kp ?? r.kp_index) })).filter(r => isFinite(r.kp) && isFinite(r.t)).sort((a, b) => a.t - b.t);
    s.st.kp = s.kp.length ? 1 : 0;
  } else s.st.kp = 0;
  // media de los últimos 30 min de datos válidos (fuente activa)
  const recent = (arr, key) => {
    const ok = rows(arr).filter(r => r && r.active !== false && r[key] != null && isFinite(+r[key])).map(r => ({ t: tt(r.time_tag), v: +r[key] })).filter(r => isFinite(r.t));
    if (!ok.length) return null;
    const last = Math.max(...ok.map(r => r.t));
    if (Date.now() - last > 6 * 36e5) return null;
    const v = ok.filter(r => r.t > last - 30 * 6e4).map(r => r.v);
    return v.reduce((a, b) => a + b) / v.length;
  };
  s.st.mag = s.st.plasma = s.st.kp1m = s.st.hp30 = 0;
  if (mag.status === 'fulfilled') { s.bz = r1(recent(mag.value, 'bz_gsm')); s.bt = r1(recent(mag.value, 'bt')); s.st.mag = s.bz != null ? 1 : 0; }
  if (pla.status === 'fulfilled') { s.speed = rnd(recent(pla.value, 'proton_speed')); s.dens = r1(recent(pla.value, 'proton_density')); s.st.plasma = s.speed != null ? 1 : 0; }
  if (k1.status === 'fulfilled') { const v = recent(k1.value, 'estimated_kp') ?? recent(k1.value, 'kp_index'); s.kp1m = r1(v); s.st.kp1m = s.kp1m != null ? 1 : 0; }
  if (hp.status === 'fulfilled' && hp.value && Array.isArray(hp.value.Hp30)) {
    const a = hp.value.Hp30.filter(x => x != null && x >= 0);
    if (a.length) { s.hp30 = a[a.length - 1]; s.st.hp30 = 1; }
  }
  return s;
}

// ---------- MET Norway (yr.no) ----------
async function met(lat, lon, ttl) {
  const j = await get(`https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=${lat.toFixed(4)}&lon=${lon.toFixed(4)}`, ttl);
  const ts = j.properties.timeseries.filter(x => Date.parse(x.time) < Date.now() + 72 * 36e5), d = x => x.data.instant.details;
  return {
    n: 'MET Norway (yr.no)', src: 'MET',
    time: ts.map(x => Date.parse(x.time) / 1000),
    t: ts.map(x => rnd(d(x).cloud_area_fraction)), l: ts.map(x => rnd(d(x).cloud_area_fraction_low)),
    m: ts.map(x => rnd(d(x).cloud_area_fraction_medium)), h: ts.map(x => rnd(d(x).cloud_area_fraction_high)),
  };
}

// ---------- FMI (Finlandia), XML WFS ----------
export function fmiParse(xml) {
  const out = [], tag = (s, n) => { const m = s.match(new RegExp('<(?:\\w+:)?' + n + '[^>]*>([^<]*)<')); return m ? m[1].trim() : ''; };
  for (const m of xml.matchAll(/<(?:\w+:)?BsWfsElement\b[\s\S]*?<\/(?:\w+:)?BsWfsElement>/g)) {
    const e = m[0], pos = tag(e, 'pos').split(/\s+/).map(Number);
    out.push({ t: Date.parse(tag(e, 'Time')), k: tag(e, 'ParameterName'), v: parseFloat(tag(e, 'ParameterValue')), lat: pos[0], lon: pos[1] });
  }
  return out;
}
const inNordic = (lat, lon) => lat >= 53 && lat <= 75 && lon >= -15 && lon <= 45;
async function fmiForecast(lat, lon, lite) {
  const P = 'TotalCloudCover,LowCloudCover,MediumCloudCover,HighCloudCover';
  let rs = [];
  for (const q of lite ? ['fmi::forecast::meps::surface::point::simple'] : ['fmi::forecast::meps::surface::point::simple', 'fmi::forecast::harmonie::surface::point::simple']) {
    try { rs = fmiParse(await get(FMI + q + `&latlon=${lat},${lon}&parameters=${P}&timestep=60`, 1800, 'text')); if (rs.length) break; } catch (e) {}
  }
  if (!rs.length) throw new Error('sin datos FMI');
  const by = new Map();
  for (const r of rs) { const s = Math.round(r.t / 1000); if (!by.has(s)) by.set(s, {}); by.get(s)[r.k] = isFinite(r.v) ? Math.round(r.v) : null; }
  const time = [...by.keys()].sort((a, b) => a - b), f = k => time.map(x => by.get(x)[k] ?? null);
  return { n: 'FMI MEPS', src: 'FMI', time, t: f('TotalCloudCover'), l: f('LowCloudCover'), m: f('MediumCloudCover'), h: f('HighCloudCover') };
}
async function fmiObs(lat, lon) {
  const st = new Date(Date.now() - 3 * 36e5).toISOString().slice(0, 19) + 'Z';
  const rs = fmiParse(await get(FMI + `fmi::observations::weather::simple&latlon=${lat},${lon}&maxlocations=1&parameters=n_man&timestep=10&starttime=${st}`, 300, 'text')).filter(r => isFinite(r.v) && r.v >= 0);
  if (!rs.length) return null;
  const r = rs.sort((a, b) => b.t - a.t)[0], dist = Math.hypot((r.lat - lat) * 111, (r.lon - lon) * 111 * Math.cos((lat * Math.PI) / 180));
  return { cl: r.v >= 8 ? 100 : (r.v / 8) * 100, octas: r.v, t: r.t, dist: Math.round(dist) };
}

export async function point(lat, lon, lite = false) {
  const nordic = inNordic(lat, lon);
  const [mt, fm, ob] = await settle([met(lat, lon, 1200), nordic ? fmiForecast(lat, lon, lite) : Promise.reject(new Error('fuera de zona')), nordic && !lite ? fmiObs(lat, lon) : Promise.resolve(null)]);
  const models = [mt, fm].filter(r => r.status === 'fulfilled').map(r => r.value);
  const errs = { 'MET Norway': mt.status === 'rejected' ? mt.reason.message : null, FMI: nordic && fm.status === 'rejected' ? fm.reason.message : null };
  if (!models.length) { const e = new Error('ninguna fuente de nubes ha respondido'); e.status = 502; throw e; }
  return { models, errs, obs: ob.status === 'fulfilled' ? ob.value : null, nordic };
}

// ---------- tesela de nubes para el mapa de calor ----------
// Cada tesela son 5×5 puntos fijos de una rejilla mundial, así todas las personas que miran
// la misma zona comparten la misma caché.
export async function tile(s, i, j) {
  const t0 = Math.floor(Date.now() / 36e5) * 3600 - 3600, H = 50, pts = [];
  for (let a = 0; a < TN; a++) for (let b = 0; b < TN; b++) {
    const lat = (i * TN + a) * s, lon = ((((j * TN + b) * s + 180) % 360) + 360) % 360 - 180;
    pts.push({ lat, lon });
  }
  const out = new Array(pts.length).fill(null);
  // de 10 en 10 para no superar el límite de MET Norway (20 peticiones/segundo)
  for (let k = 0; k < pts.length; k += 10) {
    const batch = pts.slice(k, k + 10);
    const res = await settle(batch.map(p => (Math.abs(p.lat) > 85 ? Promise.resolve(null) : metRetry(p.lat, p.lon))));
    res.forEach((r, n) => {
      if (r.status !== 'fulfilled' || !r.value) return;
      const M = r.value, e = [];
      let q = 0;
      for (let h = 0; h < H; h++) {
        const ts = t0 + h * 3600;
        while (q < M.time.length - 1 && M.time[q + 1] <= ts) q++;
        e.push(M.time[q] <= ts + 1800 ? rnd(effCloud(M.t[q], M.l[q], M.m[q], M.h[q])) : null);
      }
      out[k + n] = e;
    });
    if (k + 10 < pts.length) await new Promise(r => setTimeout(r, 400));
  }
  if (out.every(x => x == null)) { const e = new Error('sin datos de nubes'); e.status = 502; throw e; }
  return { s, i, j, n: TN, t0, e: out };
}
async function metRetry(lat, lon) {
  try { return await met(lat, lon, 3600); }
  catch (e) { if (e.http === 429) { await new Promise(r => setTimeout(r, 1500)); return met(lat, lon, 3600); } throw e; }
}

// ---------- buscador de lugares ----------
async function geocode(name, lang) {
  const j = await get('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=' + lang + '&q=' + encodeURIComponent(name), 7 * 86400);
  const g = j && j[0];
  if (!g) return { found: false };
  return { found: true, lat: +(+g.lat).toFixed(4), lon: +(+g.lon).toFixed(4), name: String(g.display_name || name).split(',').slice(0, 3).join(',').trim() };
}

// ---------- resumen de destinos para la portada ----------
// Usa el mismo modelo que la web (public/model.js). Sin observación FMI ni reintentos, para no pasar
// del límite de 50 peticiones externas por llamada del plan gratuito.
export async function summary(ctx) {
  const S = { ...(await getData(ctx, '/api/space', 180, space)) };
  if (S.ov) S.ov = AM.ovGrid(S.ov);
  const res = await settle(DESTINATIONS.map(d => point(d.lat, d.lon, true)));
  const now = Date.now(), h0 = Math.floor(now / 36e5) * 36e5, out = {};
  DESTINATIONS.forEach((d, n) => {
    if (res[n].status !== 'fulfilled') { out[d.slug] = null; return; }
    const P = res[n].value, tried = P.nordic ? 2 : 1;
    const at = t => AM.prob(S, d.lat, d.lon, t, AM.cloudsAt(P.models, Math.round(t / 1000)), tried, null);
    const cur = at(now);
    let best = null;
    for (let h = 1; h <= 18; h++) { const r = at(h0 + h * 36e5); if (!best || r.p > best.p) best = r; }
    out[d.slug] = { now: Math.round(cur.p * 100), cl: cur.cl == null ? null : Math.round(cur.cl), best: best ? Math.round(best.p * 100) : null, bestT: best ? best.t : null };
  });
  return { ts: now, d: out };
}

// ---------- votos ----------
async function voterId(req, d) {
  const ip = req.headers.get('cf-connecting-ip') || 'local';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('auroras-votos|' + d + '|' + ip));
  return [...new Uint8Array(buf)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
}
async function vote(req, env) {
  let b;
  try { b = await req.json(); } catch (e) { throw bad('cuerpo no válido'); }
  const list = SPOTS[b && b.d], v = b && +b.v;
  if (!list || !list.some(s => s.id === b.spot) || ![1, -1, 0].includes(v)) throw bad('voto no válido');
  return env.VOTES.get(env.VOTES.idFromName(b.d)).vote(b.spot, await voterId(req, b.d), v);
}
