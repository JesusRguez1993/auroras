import { stormAdmin } from './social.js';
// Buzón de sugerencias, panel privado (/admin/) y comprobación del estado de las fuentes.
import { json, bad } from './data.js';
import { DESTINATIONS, SPOTS } from '../tools/destinations.mjs';

const inbox = env => env.INBOX.get(env.INBOX.idFromName('global'));
const alerts = env => env.ALERTS.get(env.ALERTS.idFromName('global'));
const LANGS = ['es', 'en', 'fr', 'it', 'de', 'nl', 'sv', 'no', 'fi', 'ru', 'zh'];
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

// Seudónimo de la IP con HMAC y una clave secreta (la del panel): sin la clave no se puede sacar la IP probando todas.
export async function hmacHex(env, msg, n) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode('ip|' + (env.ADMIN_KEY || 'sin-clave')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const buf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
  return [...new Uint8Array(buf)].slice(0, n).map(b => b.toString(16).padStart(2, '0')).join('');
}
async function whoId(req, env) {
  const ip = req.headers.get('cf-connecting-ip') || 'local';
  return hmacHex(env, 'auroras-buzon|' + ip, 12);
}

// POST /api/suggest {kind:'spot'|'comment'|'idea', dest?, spot?, place?, url?, text, lang, web (trampa para bots)}
export async function suggestRoute(req, env) {
  if (req.method !== 'POST') return json({ error: 'método no permitido' }, 405);
  let b;
  try { b = await req.json(); } catch (e) { throw bad('cuerpo no válido'); }
  if (b.web) return json({ ok: true }); // campo oculto: solo lo rellenan los bots
  const kind = ['spot', 'comment', 'idea'].includes(b.kind) ? b.kind : 'idea';
  const dest = DESTINATIONS.some(d => d.slug === b.dest) ? b.dest : null;
  const spot = dest && SPOTS[dest].some(s => s.id === b.spot) ? b.spot : null;
  const text = clean(b.text, 1000);
  if (text.length < 3) throw bad('texto demasiado corto');
  let url = clean(b.url, 300);
  if (url && !/^https:\/\//.test(url)) url = '';
  const r = await inbox(env).suggest({ kind, dest, spot, place: clean(b.place, 120) || null, url: url || null, text, lang: LANGS.includes(b.lang) ? b.lang : null, who: await whoId(req, env) });
  if (r.ok) {
    const what = { spot: 'Nuevo spot', comment: 'Comentario', idea: 'Idea' }[kind];
    try { await alerts(env).adminNotify({ title: '📬 ' + what + (dest ? ' · ' + dest : ''), body: (b.place ? clean(b.place, 60) + ': ' : '') + text.slice(0, 120), url: '/admin/#sugg', tag: 'admin-sugg' }); } catch (e) {}
  }
  return r.ok ? json(r) : json(r, 429);
}

// GET /api/spots?d=destino: spots publicados desde el panel (se añaden a la lista de cada destino)
export async function spotsRoute(url, env) {
  const d = url.searchParams.get('d');
  if (!SPOTS[d]) throw bad('destino no válido');
  return json({ list: await inbox(env).spots(d) }, 200, 60);
}
export const hasExtraSpot = (env, d, id) => inbox(env).hasSpot(d, id);

// GET /api/sightings · POST /api/sighting {lvl: 0..3, lat, lon, web (trampa)}: avistamientos de las últimas 24 h.
// La posición se redondea a 0,05° (unos 5 km) y el nombre del sitio sale de Nominatim (a nivel de ciudad).
export async function sightingRoute(req, env) {
  if (req.method === 'GET') return json({ list: await inbox(env).sightings() });
  if (req.method !== 'POST') return json({ error: 'método no permitido' }, 405);
  let b;
  try { b = await req.json(); } catch (e) { throw bad('cuerpo no válido'); }
  if (b.web) return json({ ok: true });
  const lvl = Math.trunc(+b.lvl), lat = +b.lat, lon = +b.lon;
  if (!(lvl >= 0 && lvl <= 3) || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180)) throw bad('datos no válidos');
  const la = Math.round(lat * 20) / 20, lo = Math.round(lon * 20) / 20;
  const lang = LANGS.includes(b.lang) ? b.lang : 'en';
  let place = null;
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=${lang}&lat=${la}&lon=${lo}`, { headers: { 'User-Agent': 'auroras-app (nowaurora.com)' }, cf: { cacheTtl: 30 * 86400, cacheEverything: true } });
    const j = r.ok ? await r.json() : null, a = (j && j.address) || {};
    const town = a.city || a.town || a.village || a.municipality || a.county || a.state || '';
    place = clean([town, a.country].filter(Boolean).join(', '), 80) || null;
  } catch (e) {}
  const r = await inbox(env).addSighting({ lvl, lat: la, lon: lo, place, who: await whoId(req, env) });
  if (r.ok) try { await alerts(env).adminNotify({ title: '🌌 Avistamiento: ' + ['nublado', 'tenue', 'clara', 'muy activa'][lvl], body: place || la + ', ' + lo, url: '/', tag: 'admin-seen' }); } catch (e) {}
  return r.ok ? json(r) : json(r, 429);
}

// ---------- fotos de la comunidad ----------
// POST /api/photo (formulario): d, name, date (AAAA-MM-DD), lang, ok=1, web (trampa), img (JPEG ≤1600 px), thumb (JPEG ≤600 px).
// El móvil reduce la foto antes de enviarla (y así se pierden el GPS y demás datos ocultos). Se publica solo tras aprobarla en el panel.
const isJpeg = b => b.byteLength > 3 && new Uint8Array(b, 0, 3).every((v, i) => v === [0xff, 0xd8, 0xff][i]);
export async function photoRoute(req, env, url) {
  if (req.method === 'GET' && url.pathname === '/api/photos') {
    const d = url.searchParams.get('d');
    if (!SPOTS[d]) throw bad('destino no válido');
    return json({ list: await inbox(env).photos(d) }, 200, 60);
  }
  if (req.method === 'GET' && url.pathname === '/api/photo') {
    const id = Math.trunc(+url.searchParams.get('id')), full = url.searchParams.get('s') === 'f';
    if (!(id > 0)) throw bad('foto no válida');
    const b = await inbox(env).photoImg(id, full, false);
    if (!b) return json({ error: 'no existe' }, 404);
    return new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=3600', 'x-content-type-options': 'nosniff' } });
  }
  if (req.method !== 'POST' || url.pathname !== '/api/photo') return json({ error: 'método no permitido' }, 405);
  if (+(req.headers.get('content-length') || 0) > 2500000) throw bad('foto demasiado grande');
  let f;
  try { f = await req.formData(); } catch (e) { throw bad('formulario no válido'); }
  if (f.get('web')) return json({ ok: true });
  const dest = DESTINATIONS.some(d => d.slug === f.get('d')) ? f.get('d') : null, name = clean(f.get('name'), 40);
  let date = clean(f.get('date'), 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) date = null;
  if (!dest || name.length < 2 || f.get('ok') !== '1') throw bad('faltan datos');
  const img = f.get('img'), th = f.get('thumb');
  if (!img || !th || typeof img === 'string' || typeof th === 'string' || img.size > 1600000 || th.size > 300000) throw bad('foto no válida');
  const [ib, tb] = await Promise.all([img.arrayBuffer(), th.arrayBuffer()]);
  if (!isJpeg(ib) || !isJpeg(tb)) throw bad('foto no válida');
  const w = Math.min(4000, Math.trunc(+f.get('w')) || 0), h = Math.min(4000, Math.trunc(+f.get('h')) || 0);
  const lang = LANGS.includes(f.get('lang')) ? f.get('lang') : null;
  const r = await inbox(env).addPhoto({ dest, name, date, lang, w, h, img: ib, th: tb, who: await whoId(req, env) });
  if (r.ok) try { await alerts(env).adminNotify({ title: '📷 Foto nueva · ' + dest, body: name + (date ? ' · ' + date : '') + '. Revísala en el Buzón.', url: '/admin/#buzon', tag: 'admin-photo' }); } catch (e) {}
  return r.ok ? json(r) : json(r, 429);
}

// /api/admin/* : necesita la cabecera x-admin-key igual al secreto ADMIN_KEY
export async function adminRoute(req, env, path) {
  if (!env.ADMIN_KEY) return json({ error: 'falta configurar ADMIN_KEY' }, 503);
  const key = req.headers.get('x-admin-key') || '';
  const a = new TextEncoder().encode(key), k = new TextEncoder().encode(env.ADMIN_KEY);
  let diff = a.length ^ k.length;
  for (let i = 0; i < k.length; i++) diff |= (a[i] || 0) ^ k[i];
  if (diff) { await new Promise(r => setTimeout(r, 400)); return json({ error: 'clave incorrecta' }, 401); }
  if (path === '/api/admin/data' && req.method === 'GET') {
    const votes = await Promise.all(DESTINATIONS.map(d => Promise.resolve().then(() => env.VOTES.get(env.VOTES.idFromName(d.slug)).total()).catch(() => 0)));
    return json({ ...(await inbox(env).data()), stats: { ...(await alerts(env).stats()), votes: votes.reduce((x, y) => x + y, 0) } });
  }
  if (path === '/api/admin/photos' && req.method === 'GET') return json({ list: await inbox(env).photoList() });
  if (path === '/api/admin/photo-img' && req.method === 'GET') {
    const u = new URL(req.url), b = await inbox(env).photoImg(Math.trunc(+u.searchParams.get('id')), u.searchParams.get('s') === 'f', true);
    return b ? new Response(b, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'no-store' } }) : json({ error: 'no existe' }, 404);
  }
  if (req.method !== 'POST') return json({ error: 'método no permitido' }, 405);
  if (path === '/api/admin/stats') {
    const txt = await req.text();
    if (txt.length > 900000) throw bad('demasiado grande');
    const j = JSON.parse(txt);
    if (!j || !Array.isArray(j.days)) throw bad('formato no válido');
    return json(await inbox(env).setDash(txt));
  }
  let b = {};
  try { b = await req.json(); } catch (e) {}
  if (path === '/api/admin/spot') {
    const dest = DESTINATIONS.some(d => d.slug === b.dest) ? b.dest : null, name = clean(b.name, 80), text = clean(b.text, 400);
    let url = clean(b.url, 300);
    if (!dest || name.length < 2) throw bad('falta el destino o el nombre');
    if (url && !/^https:\/\//.test(url)) url = '';
    return json(await inbox(env).addSpot({ dest, name, text, url: url || null, lang: LANGS.includes(b.lang) ? b.lang : 'es', sugg: +b.sugg || null }));
  }
  if (path === '/api/admin/photo') return json(await inbox(env).photoAct(Math.trunc(+b.id), String(b.act || '')));
  if (path === '/api/admin/spot-remove') return json(await inbox(env).removeSpot(+b.id));
  if (path === '/api/admin/done') return json(await inbox(env).setDone(+b.id, !!b.done));
  if (path === '/api/admin/remove') return json(await inbox(env).remove(+b.id));
  if (path === '/api/admin/notify-me') {
    const s = b.sub || {}, k2 = s.keys || {};
    if (!/^https:\/\//.test(s.endpoint || '') || !k2.p256dh || !k2.auth) throw bad('suscripción no válida');
    return json(await alerts(env).setAdmin({ endpoint: s.endpoint, p256dh: k2.p256dh, auth: k2.auth }));
  }
  if (path === '/api/admin/test') { let b = {}; try { b = await req.clone().json(); } catch (e) {} return json(await alerts(env).adminNotify(b.storm ? stormAdmin(7, 'prueba') : { title: '✅ Prueba del panel', body: 'Los avisos de fallos llegan a este móvil.', url: '/admin/', tag: 'admin-test' })); }
  if (path === '/api/admin/check') return json({ results: await healthCheck(env) });
  return json({ error: 'no existe' }, 404);
}

// ---------- comprobación de fuentes (cada 30 min, con el cron) ----------
const UA = 'auroras-app/1.0 (+https://github.com/JesusRguez1993/auroras)';
const CHECKS = () => [
  ['NOAA', 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json'],
  ['GFZ Hp30', 'https://kp.gfz-potsdam.de/app/json/?start=' + new Date(Date.now() - 36e5 * 3).toISOString().slice(0, 19) + 'Z&end=' + new Date().toISOString().slice(0, 19) + 'Z&index=Hp30'],
  ['MET Norway', 'https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=66.50&lon=25.73'],
  ['FMI', 'https://opendata.fmi.fi/wfs?service=WFS&version=2.0.0&request=getFeature&storedquery_id=fmi::forecast::meps::surface::point::simple&latlon=66.5,25.73&parameters=TotalCloudCover&timestep=60'],
  ['OpenFreeMap', 'https://tiles.openfreemap.org/styles/dark'],
];
async function probe([src, u]) {
  const t = Date.now();
  try {
    const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
    await r.arrayBuffer();
    return { src, ok: r.ok, ms: Date.now() - t, err: r.ok ? null : 'HTTP ' + r.status + (r.status === 429 ? ' (demasiadas peticiones)' : '') };
  } catch (e) { return { src, ok: false, ms: Date.now() - t, err: String(e.name === 'TimeoutError' ? 'no responde (10 s)' : e.message || e).slice(0, 200) }; }
}
export async function healthCheck(env) {
  const results = await Promise.all(CHECKS().map(probe));
  const warn = await inbox(env).health(results);
  if (warn.length) await alerts(env).adminNotify({ title: '⚠️ Fallo en ' + warn.map(w => w.src).join(', '), body: warn.map(w => w.src + ': ' + w.err).join(' · ') + '. Lleva al menos 1 hora fallando.', url: '/admin/', tag: 'admin-health' });
  return results;
}
// guarda errores 5xx de la API (como mucho 1 por ruta y minuto en cada instancia)
const lastErr = new Map();
export function logApiError(env, ctx, path, msg) {
  const now = Date.now();
  if (now - (lastErr.get(path) || 0) < 6e4) return;
  lastErr.set(path, now);
  ctx.waitUntil(inbox(env).logError(path, msg).catch(() => {}));
}

// ---------- contador de uso: POST /api/ev con «nombre,nombre» (solo nombres de esta lista) ----------
export const EVENTS = new Set(['day1', 'ret1', 'ret', 'app', 'plan', 'plan_pick', 'plan_cal', 'plan_share', 'gyg', 'viator', 'booking', 'ins', 'wg_copy', 'wg_view', 'share', 'alert_on', 'photo_send', 'sighting', 'vote', 'planner_btn', 'ret1_hi', 'ret1_lo', 'ret1_alert', 'ret1_self', 'from_alert', 'fav', 'alert_ask_show', 'alert_ask_yes', 'alert_ask_no', 'acc_view']);
export async function evRoute(req, env) {
  if (req.method !== 'POST') return json({ error: 'método no permitido' }, 405);
  const txt = (await req.text()).slice(0, 200), names = [...new Set(txt.split(',').map(x => x.trim()))].filter(x => EVENTS.has(x)).slice(0, 6);
  if (names.length) await inbox(env).hit(names);
  return new Response(null, { status: 204 });
}
export const countEvent = (env, ctx, name) => ctx.waitUntil(inbox(env).hit([name]).catch(() => {}));
