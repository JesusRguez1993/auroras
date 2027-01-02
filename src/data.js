// Fuentes de datos y caché, compartidas por el Worker (web) y por los avisos (Durable Object Alerts).
import '../public/model.js';
import { DESTINATIONS } from '../tools/destinations.mjs';
import { TZ } from './tz.js';
const AM = globalThis.AuroraModel;

const UA = 'auroras-app/1.0 (+https://github.com/JesusRguez1993/auroras)';
const SW = 'https://services.swpc.noaa.gov/';
const FMI = 'https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=';
export const STEPS = [4, 2, 1, 0.5, 0.25]; // separación de la rejilla del mapa, en grados
export const TN = 5; // puntos por lado en cada tesela

// ---------- utilidades ----------
export function bad(m) { const e = new Error(m); e.status = 400; return e; }
export function num(v, a, b) { const x = parseFloat(v); if (!isFinite(x) || x < a || x > b) throw bad('parámetro no válido'); return x; }
export function json(d, status = 200, ttl = 0) {
  return new Response(JSON.stringify(d), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': ttl ? `public, max-age=${Math.min(ttl, 600)}` : 'no-store',
      'access-control-allow-origin': '*',
    },
  });
}
// caché en dos niveles: memoria del propio Worker y caché de Cloudflare (solo con dominio propio).
// Si el dato ha caducado pero no hace mucho (hasta 3×ttl o 30 min más), se devuelve el viejo al momento y se renueva en segundo plano
// (así nadie espera los ~5 s que tarda GFZ u otra fuente lenta).
const mem = new Map(), busy = new Set();
export async function getData(ctx, key, ttl, fn) {
  const now = Date.now(), m = mem.get(key), STALE = (ttl + Math.min(3 * ttl, 1800)) * 1000;
  if (m && now - m.ts < ttl * 1000) return m.d;
  const ck = new Request('https://cache.auroras' + key);
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  let stale = m && now - m.ts < STALE ? m : null;
  if (cache && !stale) {
    const hit = await cache.match(ck);
    if (hit) {
      const j = await hit.json(), e = j && j.__ts ? { ts: j.__ts, d: j.d } : { ts: now - ttl * 500, d: j };
      mem.set(key, e);
      if (now - e.ts < ttl * 1000) return e.d;
      if (now - e.ts < STALE) stale = e;
    }
  }
  const refresh = async () => {
    const d = await fn(), ts = Date.now();
    if (mem.size > 500) mem.clear();
    mem.set(key, { ts, d });
    if (cache) await cache.put(ck, new Response(JSON.stringify({ __ts: ts, d }), { headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${ttl + Math.min(3 * ttl, 1800)}` } }));
    return d;
  };
  if (stale) {
    if (!busy.has(key)) { busy.add(key); ctx.waitUntil(refresh().catch(() => {}).finally(() => busy.delete(key))); }
    return stale.d;
  }
  const d = await fn(), ts = Date.now();
  if (mem.size > 500) mem.clear();
  mem.set(key, { ts, d });
  if (cache) ctx.waitUntil(cache.put(ck, new Response(JSON.stringify({ __ts: ts, d }), { headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${ttl + Math.min(3 * ttl, 1800)}` } })));
  return d;
}
export async function cached(ctx, key, ttl, fn) { return json(await getData(ctx, key, ttl, fn), 200, ttl); }
async function get(u, ttl, type = 'json', ms = 0) {
  const r = await fetch(u, { headers: { 'User-Agent': UA, Accept: type === 'json' ? 'application/json' : '*/*' }, cf: { cacheTtl: ttl, cacheEverything: true }, ...(ms ? { signal: AbortSignal.timeout(ms) } : {}) });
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

// ---------- previsión a 27 días (NOAA, recurrencia por la rotación solar) ----------
const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
export async function outlook27() {
  const t = await get(SW + 'text/27-day-outlook.txt', 3600, 'text', 8000);
  const issued = (t.match(/:Issued:\s*(.+)/) || [])[1] || null, days = [];
  for (const m of t.matchAll(/^(\d{4})\s+([A-Z][a-z]{2})\s+(\d{1,2})\s+(\d+)\s+(\d+)\s+(\d+)/gm))
    days.push({ d: new Date(Date.UTC(+m[1], MON[m[2]], +m[3])).toISOString().slice(0, 10), f107: +m[4], ap: +m[5], kp: +m[6] });
  if (days.length < 10) throw new Error('27 días: formato inesperado');
  return { issued, days };
}

// ---------- clima espacial ----------
export async function space() {
  const iso = d => new Date(d).toISOString().slice(0, 19) + 'Z';
  const [ov, kp, mag, pla, k1, hp] = await settle([
    get(SW + 'json/ovation_aurora_latest.json', 120),
    get(SW + 'products/noaa-planetary-k-index-forecast.json', 600),
    get(SW + 'json/rtsw/rtsw_mag_1m.json', 60),
    get(SW + 'json/rtsw/rtsw_wind_1m.json', 60),
    get(SW + 'json/planetary_k_index_1m.json', 60),
    // GFZ tarda 4-6 s: como mucho 2,5 s (el Hp30 es solo respaldo del Kp de NOAA)
    get('https://kp.gfz-potsdam.de/app/json/?start=' + iso(Date.now() - 6 * 36e5) + '&end=' + iso(Date.now()) + '&index=Hp30', 300, 'json', 2500),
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
    n: 'MET Norway (yr.no)', src: 'MET', upd: Date.parse(j.properties.meta && j.properties.meta.updated_at) || null,
    time: ts.map(x => Date.parse(x.time) / 1000),
    t: ts.map(x => rnd(d(x).cloud_area_fraction)), l: ts.map(x => rnd(d(x).cloud_area_fraction_low)),
    m: ts.map(x => rnd(d(x).cloud_area_fraction_medium)), h: ts.map(x => rnd(d(x).cloud_area_fraction_high)),
    ta: ts.map(x => d(x).air_temperature ?? null), ws: ts.map(x => d(x).wind_speed ?? null),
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
// Nubes observadas en aeropuertos (METAR, aviationweather.gov): la estación más cercana a menos de 120 km con dato de menos de 2 h.
// Sirve para corregir la previsión cuando falla (29 dic 2026: MET daba 66 % de nubes en Hella y el cielo estaba despejado).
const COVER = { SKC: 0, CLR: 0, NSC: 0, NCD: 0, CAVOK: 0, FEW: 20, SCT: 45, BKN: 75, OVC: 100, OVX: 100, VV: 100 };
async function metarObs(lat, lon) {
  const b = [lat - 1.2, lon - 2.5, lat + 1.2, lon + 2.5].map(x => x.toFixed(1)).join(',');
  const j = await get(`https://aviationweather.gov/api/data/metar?bbox=${b}&format=json&hours=2`, 600, 'json', 4000);
  let best = null;
  for (const m of Array.isArray(j) ? j : []) {
    const cs = (Array.isArray(m.clouds) ? m.clouds : []).map(c => COVER[c.cover]).filter(v => v != null);
    const top = String(m.cover || '').toUpperCase(), cl = cs.length ? Math.max(...cs) : COVER[top] ?? (/CAVOK|NSC|SKC|CLR/.test(m.rawOb || '') ? 0 : null);
    const t = m.obsTime ? m.obsTime * 1000 : Date.parse(m.reportTime || '');
    if (cl == null || !isFinite(t) || !isFinite(m.lat) || !isFinite(m.lon)) continue;
    const dist = Math.hypot((m.lat - lat) * 111, (m.lon - lon) * 111 * Math.cos((lat * Math.PI) / 180));
    if (dist > 120 || Date.now() - t > 2 * 36e5) continue;
    if (!best || dist < best.dist || (Math.round(dist) === Math.round(best.dist) && t > best.t)) best = { cl, t, dist: Math.round(dist), st: m.icaoId || '' };
  }
  return best;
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
  const [mt, fm, ob, mo] = await settle([met(lat, lon, 1200), nordic ? fmiForecast(lat, lon, lite) : Promise.reject(new Error('fuera de zona')), nordic && !lite ? fmiObs(lat, lon) : Promise.resolve(null), metarObs(lat, lon)]);
  const models = [mt, fm].filter(r => r.status === 'fulfilled').map(r => r.value);
  const errs = { 'MET Norway': mt.status === 'rejected' ? mt.reason.message : null, FMI: nordic && fm.status === 'rejected' ? fm.reason.message : null };
  if (!models.length) { const e = new Error('ninguna fuente de nubes ha respondido'); e.status = 502; throw e; }
  // observación real: la estación más cercana entre FMI (Finlandia) y METAR de aeropuertos (todo el mundo)
  const obs = [ob, mo].map(r => (r.status === 'fulfilled' ? r.value : null)).filter(Boolean).sort((a, b) => a.dist - b.dist)[0] || null;
  // zona horaria del destino más cercano (a menos de 500 km) para enseñar las horas en la hora del lugar
  let tz = null, bd = 500;
  for (const d of DESTINATIONS) { const k = Math.hypot((d.lat - lat) * 111, (d.lon - lon) * 111 * Math.cos((lat * Math.PI) / 180)); if (k < bd && TZ[d.slug]) { bd = k; tz = TZ[d.slug]; } }
  return { models, errs, obs, nordic, tz };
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
export async function geocode(name, lang) {
  const j = await get('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=' + lang + '&q=' + encodeURIComponent(name), 7 * 86400);
  const g = j && j[0];
  if (!g) return { found: false };
  return { found: true, lat: +(+g.lat).toFixed(4), lon: +(+g.lon).toFixed(4), name: String(g.display_name || name).split(',').slice(0, 3).join(',').trim() };
}

// Nombre del pueblo o ciudad más cercano a unas coordenadas (para "Cerca de X")
export async function revgeo(lat, lon, lang) {
  const j = await get('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=' + lang + '&lat=' + lat + '&lon=' + lon, 30 * 86400);
  const a = (j && j.address) || {};
  const name = a.city || a.town || a.village || a.hamlet || a.municipality || a.county || a.state_district || a.state || a.country;
  return name ? { found: true, name: String(name).slice(0, 60), country: a.country_code ? String(a.country_code).toUpperCase() : null } : { found: false };
}

// ---------- resumen de destinos para la portada ----------
// Usa el mismo modelo que la web (public/model.js). Sin observación FMI ni reintentos, para no pasar
// del límite de 50 peticiones externas por llamada del plan gratuito.
export async function spaceModel(ctx) {
  const S = { ...(await getData(ctx, '/api/space', 180, space)) };
  if (S.ov) S.ov = AM.ovGrid(S.ov);
  return S;
}
// % ahora y mejor hora de las próximas `hours` horas en un punto, con los datos de point()
// tonight=true: solo hasta las 10:00 (hora solar del lugar) de la mañana siguiente, como mínimo 3 h por delante,
// para que "esta noche" no acabe siendo la tarde de mañana.
export function outlook(S, lat, lon, P, hours = 18, tonight = false) {
  const tried = P.nordic ? 2 : 1, now = Date.now(), h0 = Math.floor(now / 36e5) * 36e5;
  if (tonight) { const off = lon / 15 * 36e5, day = Math.floor((now + off) / 864e5) * 864e5; let end = day + 10 * 36e5 - off; while (end < now + 3 * 36e5) end += 864e5; hours = Math.min(hours, Math.floor((end - h0) / 36e5)); }
  const at = t => { const ts = Math.round(t / 1000); return AM.prob(S, lat, lon, t, AM.cloudsAt(P.models, ts), AM.triedAt(P.models, ts, tried), P.obs || null); };
  const cur = at(now);
  let best = null, sky = 0, dkMax = 0; const hs = [];
  for (let h = 1; h <= hours; h++) { const r = at(h0 + h * 36e5); hs.push(r); if (!best || r.p > best.p) best = r; sky = Math.max(sky, r.a * r.dk * r.moon); dkMax = Math.max(dkMax, r.dk); }
  // ventana: horas seguidas alrededor del mejor momento con al menos el 60 % de su probabilidad
  let w0 = null, w1 = null;
  if (best && best.p >= .1) { const bi = hs.indexOf(best), th = best.p * .6; let a = bi, b = bi; while (a > 0 && hs[a - 1].p >= th) a--; while (b < hs.length - 1 && hs[b + 1].p >= th) b++; w0 = hs[a].t; w1 = hs[b].t + 36e5; }
  // por qué es baja: nubes (sin nubes sería buena), no oscurece, o poca actividad
  const why = !best || best.p >= .1 ? null : dkMax < .2 ? 'light' : sky >= .2 ? 'cloud' : 'act';
  return { now: Math.round(cur.p * 100), cl: cur.cl == null ? null : Math.round(cur.cl), best: best ? Math.round(best.p * 100) : null, bestT: best ? best.t : null,
    bcl: best && best.cl != null ? Math.round(best.cl) : null, w0, w1, why, oc: !!cur.usedObs };
}
// En partes de 12 destinos: cada parte es una petición distinta y así no pasa de 50 subpeticiones (plan gratis).
export const SUMMARY_PART = 12;
export const summaryParts = () => Math.ceil(DESTINATIONS.length / SUMMARY_PART);
export async function summary(ctx, part = 0) {
  const S = await spaceModel(ctx);
  const list = DESTINATIONS.slice(part * SUMMARY_PART, (part + 1) * SUMMARY_PART);
  const res = await settle(list.map(d => point(d.lat, d.lon, true)));
  const out = {};
  list.forEach((d, n) => { out[d.slug] = res[n].status === 'fulfilled' ? { ...outlook(S, d.lat, d.lon, res[n].value, 18, true), tz: TZ[d.slug] } : null; });
  return { ts: Date.now(), parts: summaryParts(), d: out };
}

// ---------- boletines oficiales de NOAA y fulguraciones (página del índice Kp) ----------
const MON3 = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
export async function sun() {
  const [al, fl] = await settle([get(SW + 'products/alerts.json', 600, 'json', 8000), get(SW + 'json/goes/primary/xray-flares-7-day.json', 600, 'json', 8000)]);
  const now = Date.now(), alerts = [];
  for (const a of (al.value || [])) {
    const t = Date.parse(String(a.issue_datetime || '').replace(' ', 'T') + 'Z');
    if (!(t > now - 72 * 36e5)) continue;
    const m = String(a.message || ''), h = m.match(/^(WATCH|WARNING|EXTENDED WARNING|ALERT|SUMMARY|CANCEL \w+):\s*(.+)$/m);
    if (!h || !/Geomagnetic|X-ray/i.test(h[2])) continue;
    const yr = new Date(t).getUTCFullYear();
    const days = [...m.matchAll(/\b([A-Z][a-z]{2}) (\d{1,2}):\s+(G[1-5]|None)/g)].filter(x => x[1] in MON3)
      .map(x => ({ d: new Date(Date.UTC(yr + (MON3[x[1]] === 0 && new Date(t).getUTCMonth() === 11 ? 1 : 0), MON3[x[1]], +x[2])).toISOString().slice(0, 10), g: x[3] === 'None' ? 0 : +x[3][1] }));
    alerts.push({
      t, kind: /^CANCEL/.test(h[1]) ? 'cancel' : h[1].split(' ').pop().toLowerCase(), title: h[2].trim().slice(0, 140),
      g: +((h[2].match(/\bG([1-5])\b/) || [])[1] || 0) || Math.max(0, ...days.map(x => x.g)), k: +((h[2].match(/K-index of (\d)/) || [])[1] || 0),
      si: /Sudden Impulse/i.test(h[2]) ? 1 : 0, xr: /X-ray/i.test(h[2]) ? 1 : 0, days,
    });
  }
  alerts.sort((a, b) => b.t - a.t);
  let flares = null;
  if (Array.isArray(fl.value)) {
    const f = fl.value.filter(x => x.max_class && x.max_time).map(x => ({ c: String(x.max_class), t: Date.parse(x.max_time) }));
    const rank = c => ({ X: 4, M: 3, C: 2, B: 1, A: 0 }[c[0]] ?? 0) * 100 + (parseFloat(c.slice(1)) || 0);
    const top = f.reduce((a, b) => (!a || rank(b.c) > rank(a.c) ? b : a), null), last = f.reduce((a, b) => (!a || b.t > a.t ? b : a), null);
    flares = { m: f.filter(x => x.c[0] === 'M').length, x: f.filter(x => x.c[0] === 'X').length, top, last };
  }
  if (al.status === 'rejected' && !flares) throw new Error('NOAA no responde');
  return { alerts: alerts.slice(0, 6), alertsOk: al.status === 'fulfilled', flares };
}

// ---------- zona experta: rayos X (GOES), coronógrafo (SOHO LASCO C3), eyecciones y viento rápido (NASA DONKI) ----------
const DONKI = 'https://ccmc.gsfc.nasa.gov/DONKI/WS/get/'; // antes kauai.ccmc.gsfc.nasa.gov (mudado en 2026)
export async function expert() {
  const day = d => new Date(d).toISOString().slice(0, 10), now = Date.now(), q = `?startDate=${day(now - 10 * 864e5)}&endDate=${day(now + 864e5)}`;
  const [xr, la, cm, hs] = await settle([
    get(SW + 'json/goes/primary/xrays-1-day.json', 600, 'json', 8000), get(SW + 'products/animations/lasco-c3.json', 900, 'json', 8000),
    get(DONKI + 'CME' + q, 1800, 'json', 10000), get(DONKI + 'HSS' + q, 1800, 'json', 10000)]);
  const o = { err: [cm, hs].filter(x => x.status === 'rejected').map(x => String(x.reason && x.reason.message || x.reason).slice(0, 120)), st: { xr: xr.status === 'fulfilled' ? 1 : 0, lasco: la.status === 'fulfilled' ? 1 : 0, cme: cm.status === 'fulfilled' ? 1 : 0, hss: hs.status === 'fulfilled' ? 1 : 0 } };
  if (Array.isArray(xr.value)) { // 0,1-0,8 nm, máximo de cada 10 min
    const b = new Map();
    for (const r of xr.value) { if (r.energy !== '0.1-0.8nm' || !(r.flux > 0)) continue; const t = Math.floor(Date.parse(r.time_tag) / 6e5) * 6e5; if (!(b.get(t) >= r.flux)) b.set(t, r.flux); }
    o.xr = [...b].sort((a, c) => a[0] - c[0]);
  }
  if (Array.isArray(la.value) && la.value.length) { const u = la.value[la.value.length - 1].url; if (u) o.lasco = { u: new URL(u, SW).href, t: (u.match(/(\d{8})_(\d{4})/) || []).slice(1).join(' ') }; }
  if (Array.isArray(cm.value)) o.cme = cm.value.map(c => {
    const an = (c.cmeAnalyses || []).find(a => a.isMostAccurate) || (c.cmeAnalyses || [])[0] || {};
    const en = (an.enlilList || []).filter(e => e.isEarthGB || e.estimatedShockArrivalTime).pop();
    return { t: Date.parse(c.startTime + (/(Z|[+-]\d\d:?\d\d)$/.test(c.startTime || '') ? '' : 'Z')), v: an.speed || null, type: an.type || '', earth: en ? (en.estimatedShockArrivalTime ? 1 : (en.isEarthGB ? 2 : 0)) : 0,
      arr: en && en.estimatedShockArrivalTime ? Date.parse(en.estimatedShockArrivalTime + (/(Z)$/.test(en.estimatedShockArrivalTime) ? '' : 'Z')) : null, kp: en ? (en.kp_90 || en.kp_135 || en.kp_180 || null) : null, link: c.link || null };
  }).filter(c => isFinite(c.t)).sort((a, b) => b.t - a.t).slice(0, 8);
  if (Array.isArray(hs.value)) o.hss = hs.value.map(h => ({ t: Date.parse(h.eventTime + (/(Z)$/.test(h.eventTime || '') ? '' : 'Z')), link: h.link || null })).filter(h => isFinite(h.t)).sort((a, b) => b.t - a.t).slice(0, 5);
  if (!o.xr && !o.cme && !o.lasco) throw new Error('zona experta: sin datos');
  return o;
}

// ---------- magnetómetros: Laponia y Finlandia (FMI, datos abiertos CC BY 4.0) y Alaska (USGS, dominio público) ----------
const MAGST = [['Kevo', 69.76, 27.01], ['Kilpisjärvi', 69.06, 20.77], ['Ivalo', 68.56, 27.29], ['Muonio', 68.02, 23.53], ['Sodankylä', 67.37, 26.63], ['Pello', 66.90, 24.08], ['Ranua', 65.90, 26.41], ['Oulujärvi', 64.52, 27.23], ['Mekrijärvi', 62.77, 30.97], ['Hankasalmi', 62.25, 26.60], ['Nurmijärvi', 60.50, 24.65], ['Tartu', 58.26, 26.46]];
export async function mag() {
  const now = Date.now(), iso = t => new Date(t).toISOString().slice(0, 19) + 'Z';
  const [fm, us] = await settle([
    get(FMI + `fmi::observations::magnetometer::simple&starttime=${iso(now - 24 * 36e5)}&endtime=${iso(now)}&timestep=10`, 300, 'text', 12000),
    Promise.resolve([]), // USGS (Alaska) no responde a Cloudflare (522/tiempo agotado, 27 dic 2026)
  ]);
  const out = { st: { fmi: 0, usgs: 0 }, fmi: [], usgs: [] };
  if (fm.status === 'fulfilled') {
    const S = new Map();
    for (const m of fm.value.matchAll(/<BsWfs:BsWfsElement[\s\S]*?<gml:pos>([\d.\-]+)\s+([\d.\-]+)\s*<\/gml:pos>[\s\S]*?<BsWfs:Time>([^<]+)<\/BsWfs:Time>[\s\S]*?<BsWfs:ParameterName>([^<]+)<\/BsWfs:ParameterName>[\s\S]*?<BsWfs:ParameterValue>([^<]+)<\/BsWfs:ParameterValue>/g)) {
      const v = parseFloat(m[5]); if (!isFinite(v)) continue;
      const k = m[1] + ',' + m[2]; if (!S.has(k)) S.set(k, { lat: +m[1], lon: +m[2], p: {} });
      (S.get(k).p[m[4]] ||= []).push([Date.parse(m[3]), v]);
    }
    for (const s of S.values()) {
      const near = MAGST.reduce((a, b) => (Math.hypot(b[1] - s.lat, b[2] - s.lon) < Math.hypot(a[1] - s.lat, a[2] - s.lon) ? b : a));
      const key = Object.keys(s.p).find(x => /X$/i.test(x) || /^X/i.test(x)) || Object.keys(s.p)[0];
      const ser = (s.p[key] || []).sort((a, b) => a[0] - b[0]);
      if (ser.length > 10) out.fmi.push({ n: Math.hypot(near[1] - s.lat, near[2] - s.lon) < 0.3 ? near[0] : s.lat.toFixed(1) + ', ' + s.lon.toFixed(1), lat: s.lat, lon: s.lon, par: key, x: ser.map(([t, v]) => [t, Math.round(v * 10) / 10]) });
    }
    out.fmi.sort((a, b) => b.lat - a.lat); out.st.fmi = out.fmi.length ? 1 : 0;
    if (!out.fmi.length) out.dbg = { fmiLen: fm.value.length, fmiHead: fm.value.slice(0, 300).replace(/\s+/g, ' ') };
  }
  if (us.status === 'fulfilled') for (const [id, j, err] of us.value) {
    if (!j) { (out.dbgUs ||= []).push(id + ': ' + err); continue; } const times = j.times || [], vals = ((j.values || []).find(v => v.id === 'H') || (j.values || [])[0] || {}).values || [];
    const ser = []; for (let i = 0; i < times.length; i += 10) { const v = vals[i]; if (v != null && isFinite(v)) ser.push([Date.parse(times[i]), Math.round(v * 10) / 10]); }
    if (ser.length > 10) out.usgs.push({ n: id === 'CMO' ? 'College (Fairbanks)' : 'Utqiaġvik (Barrow)', id, x: ser });
  }
  out.st.usgs = out.usgs.length ? 1 : 0;
  if (!out.fmi.length && !out.usgs.length) { const e = new Error('magnetómetros: sin datos ' + JSON.stringify(out.dbg || {})); throw e; }
  return out;
}

// ---------- webcams cercanas (Windy Webcams API, plan gratuito: imagen enlazada a windy.com y su crédito) ----------
export async function webcams(key, lat, lon, raw) {
  const r = await fetch(`https://api.windy.com/webcams/api/v3/webcams?nearby=${lat.toFixed(2)},${lon.toFixed(2)},60&include=images,location,urls,categories&limit=50`, { headers: { 'x-windy-api-key': key, 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) { const e = new Error('Windy HTTP ' + r.status); e.status = 502; throw e; }
  const j = await r.json();
  // Solo cielo, paisaje y tiempo: fuera carreteras, ciudad, interiores y edificios (también por el título: muchas de tráfico no traen categoría)
  const BAD = new Set(['traffic', 'city', 'building', 'indoor', 'square', 'pool', 'sportarea', 'airport', 'port', 'harbor', 'harbour', 'bridge', 'parking', 'golf', 'underwater', 'camping']);
  const GOOD = { meteo: 3, sky: 3, observatory: 3, landscape: 2, mountain: 2, lake: 2, coast: 1, bay: 1, beach: 1, forest: 1, island: 1, water: 1, area: 0, village: 0, resort: 0, park: 0 };
  const ROAD = /\b(E\s?\d{1,3}|Rv\.?\s?\d+|Fv\.?\s?\d+|vt\s?\d+|väg|vägen|road|tie|tiellä|vei|veien|trafik|traffic|liikenne|kamera\s?\d|korsning|rondell|risteys|bro|bridge|parkering|parking|airport|flygplats|lentoasema|lufthavn|station|asema|street|gata|katu)\b/i;
  const cat = w => (w.categories || []).map(c => String(c.id || c).toLowerCase());
  if (raw) return { raw: (j.webcams || []).map(w => [w.status, cat(w).join(','), String(w.title || '')]) };
  return { list: (j.webcams || []).filter(w => w.status === 'active' && w.images && w.images.current && w.images.current.preview)
    .map(w => ({ w, c: cat(w) }))
    .filter(({ w, c }) => !c.some(x => BAD.has(x)) && !ROAD.test(String(w.title || '')) && !/tie\s?\d|vegur|kryss|tienpinta|vägen|veien|tunnel/i.test(String(w.title || '')) && c.some(x => x in GOOD))
    .map(o => ({ ...o, s: Math.max(...o.c.map(x => GOOD[x] ?? 0)) }))
    .sort((a, b) => b.s - a.s).slice(0, 12)
    .map(({ w, c }) => ({
      id: w.webcamId, t: String(w.title || '').slice(0, 80), img: w.images.current.preview, city: (w.location && w.location.city) || '', cat: c.join(','),
      link: (w.urls && (w.urls.detail || w.urls.provider)) || `https://www.windy.com/webcams/${w.webcamId}`,
    })) };
}
