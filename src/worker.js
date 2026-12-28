import MOVED from './moved.json';
// Worker de Cloudflare: sirve la web (carpeta public/) y hace de caché para las fuentes de datos.
// Así, aunque la usen muchas personas, cada servicio externo recibe pocas peticiones.
//
//   /api/space            clima espacial (NOAA + GFZ), igual para todo el mundo · caché 3 min
//   /api/point?lat&lon    nubes en un punto (MET Norway + FMI) · caché 20 min
//   /api/tile?s&i&j       nubes de una rejilla de 5×5 puntos para el mapa de calor · caché 60 min
//   /api/geocode?q        buscar un lugar (OpenStreetMap Nominatim) · caché 7 días
//   /api/revgeo?lat&lon   pueblo/ciudad más cercano (Nominatim reverse) · caché 30 días
//   /api/summary          % ahora y mejor hora de esta noche en cada destino · caché 15 min
//   /api/votes?d          votos de los spots de un destino · POST /api/vote {d, spot, v: 1|-1|0}

import { SPOTS, DESTINATIONS } from '../tools/destinations.mjs';
import { STEPS, TN, bad, num, json, cached, getData, space, outlook27, sun, expert, mag, webcams, point, tile, geocode, revgeo, summary, summaryParts } from './data.js';
import { pushRoute } from './alerts.js';
import { socialTick } from './social.js';
import { botRoute } from './bskybot.js';
import { tonightRewriter, titleRewriter, homeCardRewriter, homeKpRewriter, regionRewriter, regionTitleRewriter, regionRowRewriter, countryRewriter, countryTitleRewriter, stormRewriter } from './tonight.js';
import { widgetRoute } from './widget.js';
import { suggestRoute, sightingRoute, photoRoute, spotsRoute, hasExtraSpot, adminRoute, healthCheck, logApiError, evRoute } from './admin.js';
export { Votes } from './votes.js';
export { Alerts } from './alerts.js';
export { Inbox } from './inbox.js';
export { Ledger } from './ledger.js';
export { Limiter } from './limiter.js';
import { magRewriter, MAG_KEY } from './magnow.js';
import { ledgerTick, ledgerRoute } from './ledger.js';

// Web de prueba (wrangler --env dev): no se indexa, no cuenta en la analítica y lleva un aviso arriba.
async function devAsset(req, env, url) {
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain' } });
  const r = await env.ASSETS.fetch(req), h = new Headers(r.headers);
  h.set('X-Robots-Tag', 'noindex, nofollow');
  const out = new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  if (!(h.get('content-type') || '').includes('text/html')) return out;
  return new HTMLRewriter()
    .on('script[src*="cloudflareinsights"]', { element: e => e.remove() })
    .on('meta[name="robots"]', { element: e => e.setAttribute('content', 'noindex,nofollow') })
    .on('body', { element: e => e.prepend('<div style="background:#ff9f1c;color:#1a1200;text-align:center;font:600 13px/1.3 system-ui,sans-serif;padding:7px 10px">Versión de prueba · la web real es <a href="https://nowaurora.com" style="color:inherit">nowaurora.com</a></div>', { html: true }) })
    .transform(out);
}

// ---------- límite de peticiones por IP (protege las fuentes externas y el panel) ----------
// Contadores aproximados por centro de datos de Cloudflare (binding "ratelimits" en wrangler.jsonc).
// Si el binding no existe o falla, no se bloquea a nadie.
const RL_KIND = (p, m) =>
  p === '/api/geocode' ? 'RL_SLOW' :                                           // Nominatim: 1 petición/s como máximo para todo el servicio
  p === '/api/point' || p === '/api/revgeo' ? 'RL_MID' :                        // MET Norway, FMI y Nominatim por coordenadas
  m !== 'GET' && m !== 'HEAD' && !p.startsWith('/api/admin/') ? 'RL_WRITE' :                // votos, buzón, avistamientos, fotos, avisos, contador
  p.startsWith('/api/admin/') ? 'RL_ADMIN' : 'RL_API';
const RL_MAX = { RL_MID: 60, RL_SLOW: 10, RL_WRITE: 30, RL_ADMIN: 30 }; // peticiones por IP y minuto
async function overLimit(req, env, p) {
  if (p === '/api/bot') return false; // va firmada; tiene sus propios límites
  const kind = RL_KIND(p, req.method), ip = req.headers.get('cf-connecting-ip') || 'local';
  try {
    // lo caro: contador exacto en el Durable Object Limiter (uno por tipo)
    if (kind !== 'RL_API' && env.LIMITER && !(await env.LIMITER.get(env.LIMITER.idFromName(kind)).hit(ip, RL_MAX[kind]))) return true;
    return env.RL_API ? !(await env.RL_API.limit({ key: 'api:' + ip })).success : false;
  } catch (e) { return false; }
}
const tooMany = () => new Response(JSON.stringify({ error: 'demasiadas peticiones, prueba en un minuto' }), { status: 429, headers: { 'content-type': 'application/json; charset=utf-8', 'retry-after': '60', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    // Widget para otras webs (iframe)
    if (url.pathname.startsWith('/w/')) { if (url.pathname.startsWith('/w/spot') && await overLimit(req, env, '/api/point')) return tooMany(); return widgetRoute(req, env, ctx, url); }
    if (!url.pathname.startsWith('/api/')) {
      // Páginas juntadas (27-28 dic): las direcciones antiguas apuntan a su sección (src/moved.json lo escribe tools/build.mjs)
      { const p0 = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/', mv = url.pathname.match(/^\/(guias\/master-auroras|en\/guides\/aurora-masterclass)-(\d)-[\w-]+\/?$/);
        const to = MOVED[p0] || (mv && (mv[1].startsWith('en') ? `/en/guides/understand-the-northern-lights/#lesson-${mv[2]}` : `/guias/entender-las-auroras/#leccion-${mv[2]}`));
        if (to) return new Response(null, { status: 301, headers: { location: to, 'cache-control': 'public, max-age=86400' } }); }
      const r = await (env.DEV ? devAsset(req, env, url) : env.ASSETS.fetch(req));
      // barra final e index.html: Workers Assets redirige con 307 (temporal); para Google, 301 (permanente)
      if (r.status === 307 && r.headers.get('location')) return new Response(null, { status: 301, headers: { location: r.headers.get('location'), 'cache-control': 'public, max-age=86400' } });
      // Páginas de destino: la primera frase lleva las cifras de esta noche
      if (r.status !== 200 || !(r.headers.get('content-type') || '').includes('text/html')) return r;
      return new HTMLRewriter().on('div.storm[data-storm]', stormRewriter(ctx, env.DEV && url.searchParams.get('storm'))).on('div.magnow[data-mg]', magRewriter(ctx, env.DEV && url.searchParams.get('mag'))).on('title[data-d]', titleRewriter(ctx)).on('p.tonight[data-d]', tonightRewriter(ctx)).on('#hxCards span.hx-p[data-s]', homeCardRewriter(ctx)).on('b#hxKp', homeKpRewriter(ctx)).on('title[data-k]', regionTitleRewriter(ctx)).on('p.tonight[data-k]', regionRewriter(ctx)).on('span.rv[data-k]', regionRowRewriter(ctx)).on('title[data-c]', countryTitleRewriter(ctx)).on('p.tonight[data-c]', countryRewriter(ctx)).transform(r);
    }
    if (await overLimit(req, env, url.pathname)) return tooMany();
    // Web de prueba: el panel privado lee y escribe los datos reales de nowaurora.com (la clave la comprueba la web real).
    // (salvo las fotos, que se prueban con los datos propios de la web de prueba)
    if (env.DEV && url.pathname.startsWith('/api/admin/') && !url.pathname.startsWith('/api/admin/photo')) {
      const h = { 'content-type': 'application/json', 'x-admin-key': req.headers.get('x-admin-key') || '' };
      const r = await fetch('https://nowaurora.com' + url.pathname + url.search, { method: req.method, headers: h, body: req.method === 'POST' ? await req.text() : undefined });
      return new Response(r.body, { status: r.status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    }
    // registro de aciertos: la web de prueba enseña el de nowaurora.com (ella no tiene tareas programadas)
    if (url.pathname === '/api/ledger') {
      try {
        if (env.DEV) { const r = await fetch('https://nowaurora.com/api/ledger'); if (r.ok) return new Response(r.body, { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } }); }
        return await ledgerRoute(env);
      } catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (url.pathname === '/api/bot') { try { return await botRoute(req, env); } catch (e) { return new Response(JSON.stringify({ error: String(e.message || e).slice(0, 300) }), { status: 502, headers: { 'content-type': 'application/json' } }); } }
    if (url.pathname === '/api/ev') { try { return await evRoute(req, env); } catch (e) { return new Response(null, { status: 204 }); } }
    if (url.pathname === '/api/sighting' || url.pathname === '/api/sightings') {
      try { return await sightingRoute(req, env); } catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (url.pathname === '/api/photo' || url.pathname === '/api/photos') {
      try { return await photoRoute(req, env, url); } catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (url.pathname === '/api/vote' && req.method === 'POST') {
      try { return json(await vote(req, env)); } catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (url.pathname === '/api/suggest' || url.pathname.startsWith('/api/admin/')) {
      try { return await (url.pathname === '/api/suggest' ? suggestRoute(req, env) : adminRoute(req, env, url.pathname)); }
      catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (url.pathname.startsWith('/api/push/')) {
      try { return await pushRoute(req, env, url.pathname); } catch (e) { return json({ error: String(e.message || e) }, e.status || 500); }
    }
    if (req.method !== 'GET') return json({ error: 'método no permitido' }, 405);
    try {
      const q = url.searchParams;
      switch (url.pathname) {
        case '/api/space':
          return await cached(ctx, '/api/space', 180, space);
        case '/api/outlook27':
          return await cached(ctx, '/api/outlook27', 3600, outlook27);
        case '/api/cams': { // webcams de Windy cerca de un destino (sin clave: apagado)
          const d = DESTINATIONS.find(x => x.slug === url.searchParams.get('d'));
          if (!d) throw bad('destino no válido');
          if (!env.WINDY_KEY) return json({ off: 1, list: [] }, 200, 600);
          if (env.DEV && url.searchParams.get('raw')) return json(await webcams(env.WINDY_KEY, d.lat, d.lon, true), 200, 0);
          return await cached(ctx, '/api/cams3?' + d.slug, 600, () => webcams(env.WINDY_KEY, d.lat, d.lon));
        }
        case '/api/expert':
          return await cached(ctx, '/api/expert?v3', 900, expert);
        case '/api/mag':
          return await cached(ctx, MAG_KEY, 300, mag);
        case '/api/sun':
          return await cached(ctx, '/api/sun', 600, sun);
        case '/api/kp': { // versión ligera para la página del índice Kp (sin la malla OVATION)
          const { ov, ...k } = await getData(ctx, '/api/space', 180, space);
          return json(k, 200, 180);
        }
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
          const name = (q.get('q') || '').trim().slice(0, 120), lang = ['es', 'en', 'it', 'de', 'fr', 'nl', 'sv', 'no', 'fi', 'ru', 'zh'].includes(q.get('lang')) ? q.get('lang') : 'en';
          if (!name) throw bad('falta el nombre');
          return await cached(ctx, `/api/geocode?lang=${lang}&q=` + encodeURIComponent(name.toLowerCase()), 7 * 86400, () => geocode(name, lang));
        }
        case '/api/revgeo': {
          const lat = num(q.get('lat'), -90, 90).toFixed(2), lon = num(q.get('lon'), -180, 180).toFixed(2), lang = ['es', 'en', 'it', 'de', 'fr', 'nl', 'sv', 'no', 'fi', 'ru', 'zh'].includes(q.get('lang')) ? q.get('lang') : 'en';
          return await cached(ctx, `/api/revgeo?lang=${lang}&lat=${lat}&lon=${lon}`, 30 * 86400, () => revgeo(lat, lon, lang));
        }
        case '/api/summary': {
          const p = Math.min(summaryParts() - 1, Math.max(0, parseInt(q.get('p') || '0', 10) || 0));
          return await cached(ctx, '/api/summary?p=' + p, 900, () => summary(ctx, p));
        }
        case '/api/spots':
          return await spotsRoute(url, env);
        case '/api/votes': {
          const d = q.get('d');
          if (!SPOTS[d]) throw bad('destino no válido');
          return json(await env.VOTES.get(env.VOTES.idFromName(d)).tally(await voterId(req, d)));
        }
        default:
          return json({ error: 'no existe' }, 404);
      }
    } catch (e) {
      const st = e.status || 502;
      if (st >= 500) logApiError(env, ctx, url.pathname, e.message || e);
      return json({ error: String(e.message || e) }, st);
    }
  },
  // cada 30 minutos: revisar los avisos
  async scheduled(event, env, ctx) {
    ctx.waitUntil(env.ALERTS.get(env.ALERTS.idFromName('global')).tick());
    ctx.waitUntil(healthCheck(env));
    ctx.waitUntil(ledgerTick(env).catch(e => logApiError(env, ctx, 'ledger', e.message || e)));
    ctx.waitUntil(socialTick(env, ctx).catch(e => logApiError(env, ctx, 'x', e.message || e)));
  },
};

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
  const extra = list && /^u\d{1,6}$/.test(b.spot || '') && (await hasExtraSpot(env, b.d, +b.spot.slice(1)));
  if (!list || !(extra || list.some(s => s.id === b.spot)) || ![1, -1, 0].includes(v)) throw bad('voto no válido');
  return env.VOTES.get(env.VOTES.idFromName(b.d)).vote(b.spot, await voterId(req, b.d), v);
}
