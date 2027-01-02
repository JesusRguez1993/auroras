// Cuentas de X y Bluesky de NowAurora: publican solas cuando hay actividad (cron cada 30 min).
// X solo con los secretos X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET; Bluesky con BSKY_HANDLE y BSKY_APP_PASSWORD (los pone Jesús en Cloudflare).
// Reglas: aviso de tormenta cuando la Kp de ahora llega a 5, 6, 7… (sube de nivel, o repite tras 6 h); resumen de la tarde
// (una vez al día, 17-19 UTC) si la previsión de la noche llega a Kp 5. Máximo 4 publicaciones al día. Estado en Inbox (kv).
import { getData, space } from './data.js';

const PLACES = {
  5: 'Scotland, Norway, Iceland, Canada and the northern US (Alaska, North Dakota, Minnesota, Maine)',
  6: 'Scotland, northern England, Ireland, and US states like Michigan, Wisconsin, Washington and New York',
  7: 'most of the UK and Ireland, Germany, and US states as far south as Illinois, Iowa and Pennsylvania',
  8: 'much of Europe, even France and northern Spain, and US states down to Colorado and Virginia',
};
const G = k => (k >= 9 ? 'G5 extreme storm' : k >= 8 ? 'G4 severe storm' : k >= 7 ? 'G3 strong storm' : k >= 6 ? 'G2 storm' : 'G1 storm');
const pl = k => PLACES[Math.min(8, Math.max(5, k))];
export const xText = {
  storm: k => `🟢 Kp ${k} right now (${G(k)}). Northern lights are possible tonight wherever it is dark and clear: ${pl(k)}.\n\nLive chance where you are 👉 nowaurora.com\n#NorthernLights #aurora`,
  watch: (k, day) => `⚡ Storm watch: Kp ${k} forecast for ${day} (${G(k)}). If it holds, the northern lights could reach ${pl(k)}.\n\nLive 👉 nowaurora.com\n#NorthernLights #aurora`,
  outlook: (k, hh) => `🌌 Tonight's aurora outlook: Kp ${k} forecast, peaking around ${hh} UTC. Best chances: ${pl(Math.round(k))}.\n\nCheck the live % for your spot 👉 nowaurora.com\n#NorthernLights #aurora`,
};

// ---------- firma OAuth 1.0a (HMAC-SHA1) ----------
const pct = s => encodeURIComponent(s).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
async function oauthHeader(env, method, url) {
  const o = { oauth_consumer_key: env.X_API_KEY, oauth_nonce: crypto.randomUUID().replace(/-/g, ''), oauth_signature_method: 'HMAC-SHA1', oauth_timestamp: String(Math.floor(Date.now() / 1000)), oauth_token: env.X_ACCESS_TOKEN, oauth_version: '1.0' };
  const base = [method, pct(url), pct(Object.keys(o).sort().map(k => `${pct(k)}=${pct(o[k])}`).join('&'))].join('&');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(`${pct(env.X_API_SECRET)}&${pct(env.X_ACCESS_SECRET)}`), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const sig = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(base)))));
  o.oauth_signature = sig;
  return 'OAuth ' + Object.keys(o).sort().map(k => `${pct(k)}="${pct(o[k])}"`).join(', ');
}
export async function xPost(env, text) {
  const url = 'https://api.x.com/2/tweets';
  const r = await fetch(url, { method: 'POST', headers: { authorization: await oauthHeader(env, 'POST', url), 'content-type': 'application/json' }, body: JSON.stringify({ text }) });
  if (!r.ok) throw new Error('X ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return r.json();
}

// ---------- Bluesky (gratis): sesión con contraseña de aplicación y post con el enlace marcado (facet) ----------
export async function bskyPost(env, text) {
  const B = 'https://bsky.social/xrpc/';
  const r0 = await fetch(B + 'com.atproto.server.createSession', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ identifier: env.BSKY_HANDLE, password: env.BSKY_APP_PASSWORD }) });
  if (!r0.ok) throw new Error('bsky login ' + r0.status);
  const ses = await r0.json(), enc = new TextEncoder(), facets = [];
  for (const m of text.matchAll(/nowaurora\.com|#\w+/g)) {
    const a = enc.encode(text.slice(0, m.index)).length, b = a + enc.encode(m[0]).length;
    facets.push({ index: { byteStart: a, byteEnd: b }, features: [m[0][0] === '#' ? { $type: 'app.bsky.richtext.facet#tag', tag: m[0].slice(1) } : { $type: 'app.bsky.richtext.facet#link', uri: 'https://nowaurora.com/' }] });
  }
  const r = await fetch(B + 'com.atproto.repo.createRecord', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + ses.accessJwt },
    body: JSON.stringify({ repo: ses.did, collection: 'app.bsky.feed.post', record: { $type: 'app.bsky.feed.post', text, facets, langs: ['en'], createdAt: new Date().toISOString() } }) });
  if (!r.ok) throw new Error('bsky post ' + r.status + ' ' + (await r.text()).slice(0, 200));
  return r.json();
}

// aviso privado a Jesús cuando hay o se prevé tormenta: que destaque (se queda en pantalla, vibra, imagen grande y botones)
export function stormAdmin(k, day) {
  const where = k >= 8 ? 'podría verse hasta en el norte de España, Francia e Italia' : k >= 7 ? 'podría verse en todo Reino Unido, Países Bajos y el norte de Alemania' : 'podría verse en Escocia, Dinamarca y el norte de Alemania';
  const now = !day, g = k >= 9 ? 5 : k >= 8 ? 4 : k >= 7 ? 3 : 2;
  return {
    title: now ? `🚨 TORMENTA SOLAR G${g} AHORA · Kp ${k}` : `⚡ TORMENTA SOLAR G${g} EN CAMINO · Kp ${k}`,
    body: (now ? `Está pasando ya: ${where}. ` : `Prevista para la noche del ${day}: ${where}. `) + 'Es el momento de escribir a la prensa y a los grupos. Toca para abrir el kit de prensa.',
    image: '/img/fotos/abisko-1-dos-personas-1200.jpg', requireInteraction: true, vibrate: [300, 120, 300, 120, 600],
    actions: [{ action: 'press', title: '📰 Kit de prensa' }, { action: 'web', title: '🌌 Ver la web' }],
    url: 'https://claude.ai/artifact/VpCd1YNN6foyijL7qirDEL', web: 'https://nowaurora.com/', tag: 'storm-admin',
  };
}
export async function socialTick(env, ctx) {
  const hasX = env.X_API_KEY && env.X_API_SECRET && env.X_ACCESS_TOKEN && env.X_ACCESS_SECRET, hasB = env.BSKY_HANDLE && env.BSKY_APP_PASSWORD;
  if ((!hasX && !hasB) || env.DEV) return;
  const ib = env.INBOX.get(env.INBOX.idFromName('global')), AM = globalThis.AuroraModel;
  const S = await getData(ctx, '/api/space', 180, space); if (!S || !S.kp) return;
  const now = Date.now(), day = new Date(now).toISOString().slice(0, 10);
  const st = JSON.parse((await ib.kvGet('x:state')) || '{}');
  if (st.day !== day) Object.assign(st, { day, n: 0, outlook: false });
  if (st.n >= 4) return;
  let text = null, adm = null;
  const k = Math.round(AM.kpAt(S, now) ?? 0);
  // aviso anticipado (modo tormenta): previsión de Kp ≥ 6 en las próximas 72 h, una vez por nivel o cada 24 h
  let fk = 0, ft = now; for (let t = now + 3 * 36e5; t < now + 72 * 36e5; t += 36e5) { const v = AM.kpAt(S, t); if (v != null && v > fk) { fk = v; ft = t; } }
  fk = Math.round(fk);
  if (k >= 5 && (k > (st.lvl || 0) || now - (st.t || 0) > 6 * 36e5)) { text = xText.storm(k); st.lvl = k; st.t = now; if (k >= 6) adm = stormAdmin(Math.round(k)); }
  else if (fk >= 6 && k < 5 && (fk > (st.fc || 0) || now - (st.ft || 0) > 24 * 36e5)) { text = xText.watch(fk, new Date(ft).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) + ' night'); st.fc = fk; st.ft = now; adm = stormAdmin(Math.round(fk), new Date(ft).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', timeZone: 'Europe/Madrid' })); }
  else {
    if (k < 5 && now - (st.t || 0) > 6 * 36e5) st.lvl = 0;
    if (fk < 6 && now - (st.ft || 0) > 24 * 36e5) st.fc = 0;
    const h = new Date(now).getUTCHours();
    if (!st.outlook && h >= 17 && h < 19) {
      let pk = 0, pt = now; for (let t = now; t < now + 14 * 36e5; t += 36e5) { const v = AM.kpAt(S, t); if (v > pk) { pk = v; pt = t; } }
      if (pk >= 4.67) { text = xText.outlook(Math.round(pk * 10) / 10, new Date(pt).toISOString().slice(11, 16)); st.outlook = true; }
    }
  }
  // aviso privado al móvil de Jesús (suscripción de administrador del panel)
  if (adm && env.ALERTS) ctx.waitUntil(env.ALERTS.get(env.ALERTS.idFromName('global')).adminNotify(adm).catch(() => {}));
  if (text) {
    const out = await Promise.allSettled([hasX ? xPost(env, text) : null, hasB ? bskyPost(env, text) : null]);
    st.n++; st.last = now;
    const bad = out.filter(o => o.status === 'rejected').map(o => o.reason.message);
    if (bad.length) { await ib.kvSet('x:state', JSON.stringify(st)); throw new Error(bad.join(' | ')); }
  }
  await ib.kvSet('x:state', JSON.stringify(st));
}
