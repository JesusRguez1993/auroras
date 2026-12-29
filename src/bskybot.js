// /api/bot: la cuenta de Bluesky de NowAurora, llevada por Claude (Jesús lo pidió el 23 dic 2026).
// Usa los secretos BSKY_HANDLE y BSKY_APP_PASSWORD que ya están en Cloudflare: la contraseña nunca sale de aquí.
// Cada petición va firmada con Ed25519: la clave pública está abajo (no es secreta); la privada no está en el repositorio.
// Cabeceras: x-bot-ts (ms) y x-bot-sig (base64url de la firma de `${ts}\n${cuerpo}`); caduca a los 5 min y no se puede repetir.
// Cuerpo: { op: 'get', nsid, params } · { op: 'post', text, link?, langs? } · { op: 'record', collection, record } · { op: 'delete', collection, rkey }
const PUB = 'OQtSSnuvqp5qxUDDwDgnKrwSeyQvZ2ZvKQqF6NqFibU';
const B = 'https://bsky.social/xrpc/';
const GETS = new Set(['app.bsky.actor.getProfile', 'app.bsky.actor.getProfiles', 'app.bsky.actor.searchActors', 'app.bsky.notification.listNotifications',
  'app.bsky.feed.searchPosts', 'com.atproto.repo.listRecords', 'app.bsky.feed.getAuthorFeed', 'app.bsky.feed.getTimeline', 'app.bsky.feed.getPostThread', 'app.bsky.feed.getPosts',
  'app.bsky.graph.getFollows', 'app.bsky.graph.getFollowers', 'app.bsky.unspecced.getPopularFeedGenerators', 'app.bsky.feed.getFeed',
  'chat.bsky.convo.listConvos', 'chat.bsky.convo.getMessages']);
// lo que puede escribir: publicar, me gusta, republicar y seguir (nada de bloquear, listas ni cambiar el perfil)
const COLS = new Set(['app.bsky.feed.post', 'app.bsky.feed.like', 'app.bsky.feed.repost', 'app.bsky.graph.follow']);
const FOLLOW_DAY = 10, FOLLOW_TOTAL = 300; // límites de Jesús (23 dic): 10 al día, 300 en los primeros meses

const b64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function session(env, ib) {
  const c = JSON.parse((await ib.kvGet('bot:ses')) || 'null');
  if (c && c.exp > Date.now()) return c;
  const r = await fetch(B + 'com.atproto.server.createSession', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ identifier: env.BSKY_HANDLE, password: env.BSKY_APP_PASSWORD }) });
  if (!r.ok) throw new Error('login ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const s = await r.json(), out = { jwt: s.accessJwt, did: s.did, exp: Date.now() + 90 * 60e3 };
  await ib.kvSet('bot:ses', JSON.stringify(out));
  return out;
}

// enlaces y etiquetas como facetas (posiciones en bytes UTF-8)
function facets(text) {
  const enc = new TextEncoder(), out = [];
  for (const m of text.matchAll(/https?:\/\/[^\s)]+|(?<![\w/])nowaurora\.com(\/[^\s)]*)?|(?<!\w)#[\p{L}\p{N}_]+/gu)) {
    const a = enc.encode(text.slice(0, m.index)).length, b = a + enc.encode(m[0]).length;
    const f = m[0][0] === '#' ? { $type: 'app.bsky.richtext.facet#tag', tag: m[0].slice(1) } : { $type: 'app.bsky.richtext.facet#link', uri: m[0].startsWith('http') ? m[0] : 'https://' + m[0] };
    out.push({ index: { byteStart: a, byteEnd: b }, features: [f] });
  }
  return out;
}

// tarjeta del enlace (título, descripción e imagen OG de la página)
// las páginas propias se leen de los archivos de la web (pedirse a sí mismo desde el Worker no funciona)
const get = (env, u) => (new URL(u).hostname.endsWith('nowaurora.com') ? env.ASSETS.fetch(new Request(new URL(new URL(u).pathname, 'https://nowaurora.com'))) : fetch(u, { headers: { 'user-agent': 'NowAuroraBot/1.0' } }));
async function card(env, link, jwt) {
  const h = await (await get(env, link)).text();
  const meta = p => { const m = h.match(new RegExp(`<meta[^>]+property="og:${p}"[^>]+content="([^"]*)"`)); return m ? m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") : ''; };
  const ext = { uri: link, title: meta('title').slice(0, 300), description: meta('description').slice(0, 1000) };
  const img = meta('image');
  if (img) {
    const ir = await get(env, new URL(img, link).href);
    if (ir.ok) {
      const up = await fetch(B + 'com.atproto.repo.uploadBlob', { method: 'POST', headers: { authorization: 'Bearer ' + jwt, 'content-type': ir.headers.get('content-type') || 'image/jpeg' }, body: await ir.arrayBuffer() });
      if (up.ok) ext.thumb = (await up.json()).blob;
    }
  }
  return { $type: 'app.bsky.embed.external', external: ext };
}

async function createRecord(s, collection, record) {
  const r = await fetch(B + 'com.atproto.repo.createRecord', { method: 'POST', headers: { authorization: 'Bearer ' + s.jwt, 'content-type': 'application/json' }, body: JSON.stringify({ repo: s.did, collection, record: { $type: collection, createdAt: new Date().toISOString(), ...record } }) });
  return J(await r.json(), r.status);
}

export async function botRoute(req, env) {
  if (req.method !== 'POST') return J({ error: 'POST' }, 405);
  if (!env.BSKY_HANDLE || !env.BSKY_APP_PASSWORD) return J({ error: 'sin cuenta' }, 503);
  const ts = +req.headers.get('x-bot-ts'), sig = req.headers.get('x-bot-sig') || '', body = await req.text();
  if (!ts || Math.abs(Date.now() - ts) > 5 * 60e3) return J({ error: 'caducada' }, 401);
  const key = await crypto.subtle.importKey('raw', b64u(PUB), { name: 'Ed25519' }, false, ['verify']);
  let ok = false; try { ok = await crypto.subtle.verify({ name: 'Ed25519' }, key, b64u(sig), new TextEncoder().encode(ts + '\n' + body)); } catch (e) {}
  if (!ok) return J({ error: 'firma' }, 401);
  const ib = env.INBOX.get(env.INBOX.idFromName('global'));
  if (Number((await ib.kvGet('bot:last')) || 0) >= ts) return J({ error: 'repetida' }, 401);
  await ib.kvSet('bot:last', ts);
  const q = JSON.parse(body), s = await session(env, ib);
  if (q.op === 'get') {
    if (!GETS.has(q.nsid)) return J({ error: 'no permitido' }, 400);
    const u = new URL(B + q.nsid);
    for (const [k, v] of Object.entries(q.params || {})) for (const x of [].concat(v)) u.searchParams.append(k, x);
    const h = { authorization: 'Bearer ' + s.jwt };
    if (q.nsid.startsWith('chat.')) h['atproto-proxy'] = 'did:web:api.bsky.chat#bsky_chat';
    const r = await fetch(u, { headers: h });
    return J(await r.json().catch(() => ({ error: r.status })), r.status);
  }
  if (q.op === 'post') {
    const text = String(q.text || '');
    if (!text || [...new Intl.Segmenter().segment(text)].length > 300) return J({ error: 'texto' }, 400);
    const rec = { text, facets: facets(text), langs: q.langs || ['en'] };
    if (q.reply) rec.reply = q.reply;
    if (q.link) rec.embed = await card(env, q.link, s.jwt);
    return createRecord(s, 'app.bsky.feed.post', rec);
  }
  if (q.op === 'record') {
    if (!COLS.has(q.collection)) return J({ error: 'no permitido' }, 400);
    if (q.collection === 'app.bsky.graph.follow') {
      const day = new Date().toISOString().slice(0, 10), st = JSON.parse((await ib.kvGet('bot:follows')) || '{}');
      if (st.day !== day) Object.assign(st, { day, n: 0 });
      if (st.n >= FOLLOW_DAY || (st.total || 0) >= FOLLOW_TOTAL) return J({ error: 'límite de seguir', ...st }, 429);
      const r = await createRecord(s, q.collection, q.record || {});
      if (r.ok) { st.n++; st.total = (st.total || 0) + 1; await ib.kvSet('bot:follows', JSON.stringify(st)); }
      return r;
    }
    return createRecord(s, q.collection, q.record || {});
  }
  if (q.op === 'delete') {
    if (!COLS.has(q.collection)) return J({ error: 'no permitido' }, 400);
    const r = await fetch(B + 'com.atproto.repo.deleteRecord', { method: 'POST', headers: { authorization: 'Bearer ' + s.jwt, 'content-type': 'application/json' }, body: JSON.stringify({ repo: s.did, collection: q.collection, rkey: q.rkey }) });
    return J(await r.json().catch(() => ({})), r.status);
  }
  if (q.op === 'stats') return J({ follows: JSON.parse((await ib.kvGet('bot:follows')) || '{}') });
  return J({ error: 'op' }, 400);
}
