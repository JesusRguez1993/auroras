// Cuenta de X de NowAurora: publica sola cuando hay actividad (cron cada 30 min).
// Solo actúa si existen los cuatro secretos X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET (los pone Jesús en Cloudflare).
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

export async function socialTick(env, ctx) {
  if (!env.X_API_KEY || !env.X_API_SECRET || !env.X_ACCESS_TOKEN || !env.X_ACCESS_SECRET || env.DEV) return;
  const ib = env.INBOX.get(env.INBOX.idFromName('global')), AM = globalThis.AuroraModel;
  const S = await getData(ctx, '/api/space', 180, space); if (!S || !S.kp) return;
  const now = Date.now(), day = new Date(now).toISOString().slice(0, 10);
  const st = JSON.parse((await ib.kvGet('x:state')) || '{}');
  if (st.day !== day) Object.assign(st, { day, n: 0, outlook: false });
  if (st.n >= 4) return;
  let text = null;
  const k = Math.round(AM.kpAt(S, now) ?? 0);
  if (k >= 5 && (k > (st.lvl || 0) || now - (st.t || 0) > 6 * 36e5)) { text = xText.storm(k); st.lvl = k; st.t = now; }
  else {
    if (k < 5 && now - (st.t || 0) > 6 * 36e5) st.lvl = 0;
    const h = new Date(now).getUTCHours();
    if (!st.outlook && h >= 17 && h < 19) {
      let pk = 0, pt = now; for (let t = now; t < now + 14 * 36e5; t += 36e5) { const v = AM.kpAt(S, t); if (v > pk) { pk = v; pt = t; } }
      if (pk >= 4.67) { text = xText.outlook(Math.round(pk * 10) / 10, new Date(pt).toISOString().slice(11, 16)); st.outlook = true; }
    }
  }
  if (text) { await xPost(env, text); st.n++; st.last = now; }
  await ib.kvSet('x:state', JSON.stringify(st));
}
