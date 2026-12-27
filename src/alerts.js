// Avisos de auroras (Web Push). Un único Durable Object guarda las suscripciones y, cada 30 minutos
// (cron del Worker), calcula la probabilidad en cada lugar suscrito y avisa si supera el umbral elegido.
// Trabaja por tandas (alarmas encadenadas) para no pasar de 50 peticiones externas por invocación.
import { DurableObject } from 'cloudflare:workers';
import '../public/model.js';
import { json, bad, space, point, outlook } from './data.js';
import { newVapidKeys, sendPush } from './webpush.js';

const SUBJECT = 'https://github.com/JesusRguez1993/auroras';
const PUSH_HOSTS = /(^|\.)(fcm\.googleapis\.com|android\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/;
const COOLDOWN = 10 * 36e5; // como mucho un aviso cada 10 h por suscripción
const LOC_PER_RUN = 10, SEND_PER_RUN = 15, AHEAD_H = 3;
const LANGS = ['es', 'en', 'fr', 'it', 'de', 'nl', 'sv', 'no', 'fi', 'ru', 'zh'];
const T = {
  es: { now: (p, n) => `Ahora hay un ${p} % de probabilidad de ver auroras en ${n}. ¡Sal y mira al norte!`, soon: (p, n, h) => `Hasta un ${p} % hacia las ${h} en ${n}. Ve preparándote.` },
  en: { now: (p, n) => `There is a ${p}% chance of seeing the aurora in ${n} right now. Go out and look north!`, soon: (p, n, h) => `Up to ${p}% around ${h} in ${n}. Get ready.` },
  fr: { now: (p, n) => `${p} % de chances de voir des aurores à ${n} en ce moment. Sortez et regardez vers le nord !`, soon: (p, n, h) => `Jusqu'à ${p} % vers ${h} à ${n}. Préparez-vous.` },
  it: { now: (p, n) => `In questo momento c'è il ${p}% di probabilità di vedere l'aurora a ${n}. Esci e guarda a nord!`, soon: (p, n, h) => `Fino al ${p}% verso le ${h} a ${n}. Preparati.` },
  de: { now: (p, n) => `Gerade ${p} % Chance auf Polarlichter in ${n}. Raus und nach Norden schauen!`, soon: (p, n, h) => `Bis zu ${p} % gegen ${h} Uhr in ${n}. Mach dich bereit.` },
  nl: { now: (p, n) => `Op dit moment ${p} % kans op noorderlicht in ${n}. Ga naar buiten en kijk naar het noorden!`, soon: (p, n, h) => `Tot ${p} % rond ${h} uur in ${n}. Maak je klaar.` },
  sv: { now: (p, n) => `Just nu är det ${p} % chans att se norrsken i ${n}. Gå ut och titta norrut!`, soon: (p, n, h) => `Upp till ${p} % runt ${h} i ${n}. Gör dig redo.` },
  no: { now: (p, n) => `Akkurat nå er det ${p} % sjanse for å se nordlys i ${n}. Gå ut og se mot nord!`, soon: (p, n, h) => `Opptil ${p} % rundt ${h} i ${n}. Gjør deg klar.` },
  fi: { now: (p, n) => `Juuri nyt revontulien mahdollisuus kohteessa ${n} on ${p} %. Mene ulos ja katso pohjoiseen!`, soon: (p, n, h) => `Jopa ${p} % noin klo ${h} kohteessa ${n}. Valmistaudu.` },
  ru: { now: (p, n) => `Прямо сейчас шанс увидеть сияние (${n}) — ${p} %. Выходите и смотрите на север!`, soon: (p, n, h) => `До ${p} % около ${h} (${n}). Готовьтесь.` },
  zh: { now: (p, n) => `${n}现在看到极光的概率为 ${p}%。快出门朝北看！`, soon: (p, n, h) => `${n}约 ${h} 概率最高可达 ${p}%。做好准备。` },
};
const LOCALE = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', nl: 'nl-NL', sv: 'sv-SE', no: 'nb-NO', fi: 'fi-FI', ru: 'ru-RU', zh: 'zh-CN' };
const r2 = x => Math.round(x * 2) / 2; // los lugares se agrupan en una rejilla de 0,5° (~50 km)

export class Alerts extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS subs (id TEXT PRIMARY KEY, endpoint TEXT NOT NULL, p256dh TEXT NOT NULL, auth TEXT NOT NULL,
        lat REAL NOT NULL, lon REAL NOT NULL, name TEXT NOT NULL, lang TEXT NOT NULL, thr INTEGER NOT NULL, url TEXT NOT NULL,
        tz TEXT NOT NULL, last INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS subs_ep ON subs(endpoint);
      CREATE TABLE IF NOT EXISTS admins (endpoint TEXT PRIMARY KEY, p256dh TEXT NOT NULL, auth TEXT NOT NULL);`);
  }
  kget(k) { const r = [...this.sql.exec('SELECT v FROM kv WHERE k = ?', k)][0]; return r ? JSON.parse(r.v) : null; }
  kset(k, v) { this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, JSON.stringify(v)); }
  async keys() {
    let k = this.kget('vapid');
    if (!k) { k = await newVapidKeys(); this.kset('vapid', k); }
    return k;
  }
  async publicKey() { return (await this.keys()).pub; }

  subscribe(s) {
    const n = [...this.sql.exec('SELECT COUNT(*) AS n FROM subs WHERE endpoint = ?', s.endpoint)][0].n;
    const id = s.endpoint + '|' + s.lat.toFixed(2) + ',' + s.lon.toFixed(2);
    const exists = [...this.sql.exec('SELECT 1 FROM subs WHERE id = ?', id)].length;
    if (!exists && n >= 5) throw bad('máximo 5 lugares por dispositivo');
    this.sql.exec(`INSERT INTO subs (id, endpoint, p256dh, auth, lat, lon, name, lang, thr, url, tz, last, created) VALUES (?,?,?,?,?,?,?,?,?,?,?,0,?)
      ON CONFLICT(id) DO UPDATE SET p256dh = excluded.p256dh, auth = excluded.auth, name = excluded.name, lang = excluded.lang, thr = excluded.thr, url = excluded.url, tz = excluded.tz`,
      id, s.endpoint, s.p256dh, s.auth, s.lat, s.lon, s.name, s.lang, s.thr, s.url, s.tz, Date.now());
    return { ok: true, places: this.places(s.endpoint) };
  }
  unsubscribe(endpoint, lat, lon) {
    if (lat == null) this.sql.exec('DELETE FROM subs WHERE endpoint = ?', endpoint);
    else this.sql.exec('DELETE FROM subs WHERE id = ?', endpoint + '|' + lat.toFixed(2) + ',' + lon.toFixed(2));
    return { ok: true, places: this.places(endpoint) };
  }
  places(endpoint) {
    return [...this.sql.exec('SELECT lat, lon, name, thr FROM subs WHERE endpoint = ?', endpoint)];
  }

  // ---------- avisos para el administrador (fallos de fuentes) ----------
  setAdmin(sub) { this.sql.exec('INSERT OR REPLACE INTO admins (endpoint, p256dh, auth) VALUES (?,?,?)', sub.endpoint, sub.p256dh, sub.auth); return { ok: true }; }
  async adminNotify(payload) {
    let n = 0;
    for (const a of [...this.sql.exec('SELECT * FROM admins')]) {
      let st = 0;
      try { st = await sendPush({ endpoint: a.endpoint, keys: { p256dh: a.p256dh, auth: a.auth } }, payload, await this.keys(), SUBJECT, 12 * 3600); } catch (e) {}
      if (st === 404 || st === 410) this.sql.exec('DELETE FROM admins WHERE endpoint = ?', a.endpoint); else if (st >= 200 && st < 300) n++;
    }
    return { sent: n };
  }
  stats() {
    const q = sql => [...this.sql.exec(sql)][0].n;
    return { alerts: q('SELECT COUNT(*) AS n FROM subs'), devices: q('SELECT COUNT(DISTINCT endpoint) AS n FROM subs'), admins: q('SELECT COUNT(*) AS n FROM admins'),
      sent24h: q(`SELECT COUNT(*) AS n FROM subs WHERE last > ${Date.now() - 864e5}`) };
  }

  // Lo llama el cron. Empieza una ronda nueva si no hay otra en marcha.
  async tick() {
    const job = this.kget('job');
    if (job && Date.now() - job.started < 25 * 6e4) return { running: true };
    const since = Date.now() - COOLDOWN, groups = new Map();
    for (const r of this.sql.exec('SELECT lat, lon FROM subs WHERE last < ?', since)) {
      const k = r2(r.lat) + ',' + r2(r.lon);
      groups.set(k, true);
    }
    this.kset('job', { started: Date.now(), locs: [...groups.keys()], i: 0, pending: [] });
    await this.ctx.storage.setAlarm(Date.now() + 100);
    return { locs: groups.size };
  }

  async alarm() {
    const job = this.kget('job');
    if (!job) return;
    let budget = SEND_PER_RUN;
    // 1) avisos pendientes de la tanda anterior
    while (job.pending.length && budget > 0) { await this.send(job.pending.shift()); budget--; }
    // 2) siguiente tanda de lugares
    if (job.i < job.locs.length && !job.pending.length) {
      let raw = this.kget('space');
      if (!raw || Date.now() - raw.ts > 10 * 6e4) { raw = await space(); this.kset('space', raw); }
      const S = { ...raw };
      if (S.ov) S.ov = globalThis.AuroraModel.ovGrid(S.ov);
      const batch = job.locs.slice(job.i, job.i + LOC_PER_RUN);
      job.i += batch.length;
      const res = await Promise.allSettled(batch.map(k => { const [la, lo] = k.split(',').map(Number); return point(la, lo, true); }));
      const since = Date.now() - COOLDOWN;
      batch.forEach((k, n) => {
        if (res[n].status !== 'fulfilled') return;
        const [la, lo] = k.split(',').map(Number);
        const o = outlook(S, la, lo, res[n].value, AHEAD_H);
        const p = Math.max(o.now, o.best ?? 0);
        for (const s of this.sql.exec('SELECT id, thr FROM subs WHERE last < ? AND lat >= ? AND lat < ? AND lon >= ? AND lon < ? AND thr <= ?', since, la - 0.25, la + 0.25, lo - 0.25, lo + 0.25, p)) {
          job.pending.push({ id: s.id, now: o.now, best: o.best, bestT: o.bestT });
        }
      });
      while (job.pending.length && budget > 0) { await this.send(job.pending.shift()); budget--; }
    }
    if (job.pending.length || job.i < job.locs.length) {
      this.kset('job', job);
      await this.ctx.storage.setAlarm(Date.now() + 1000);
    } else this.sql.exec("DELETE FROM kv WHERE k = 'job'");
  }

  async send(h) {
    const s = [...this.sql.exec('SELECT * FROM subs WHERE id = ?', h.id)][0];
    if (!s) return;
    const t = T[s.lang] || T.en, nowGood = h.now >= s.thr || !(h.best > h.now);
    const hh = h.bestT ? new Date(h.bestT).toLocaleTimeString(LOCALE[s.lang] || 'en-GB', { hour: '2-digit', minute: '2-digit', timeZone: s.tz }) : '';
    const p = nowGood ? h.now : h.best;
    const payload = { title: `🌌 ${p} % · ${s.name}`, body: nowGood ? t.now(h.now, s.name) : t.soon(h.best, s.name, hh), url: s.url + (s.url.includes('?') ? '&' : '?') + 'src=alert', tag: 'aurora-' + s.lat.toFixed(1) + ',' + s.lon.toFixed(1) };
    let st = 0;
    try { st = await sendPush({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, await this.keys(), SUBJECT); } catch (e) { st = 0; }
    if (st === 404 || st === 410) this.sql.exec('DELETE FROM subs WHERE endpoint = ?', s.endpoint);
    else if (st >= 200 && st < 300) this.sql.exec('UPDATE subs SET last = ? WHERE id = ?', Date.now(), s.id);
  }
}

// ---------- rutas /api/push/* del Worker ----------
const stub = env => env.ALERTS.get(env.ALERTS.idFromName('global'));
export async function pushRoute(req, env, path) {
  if (path === '/api/push/key' && req.method === 'GET') return json({ key: await stub(env).publicKey() });
  if (req.method !== 'POST') return json({ error: 'método no permitido' }, 405);
  let b;
  try { b = await req.json(); } catch (e) { throw bad('cuerpo no válido'); }
  const ep = String((b && (b.endpoint || (b.sub && b.sub.endpoint))) || '');
  let host = '';
  try { const u = new URL(ep); if (u.protocol === 'https:') host = u.hostname; } catch (e) {}
  if (!PUSH_HOSTS.test(host) || ep.length > 1000) throw bad('suscripción no válida');
  const optNum = (v, a, z) => { const x = +v; if (!isFinite(x) || x < a || x > z) throw bad('parámetro no válido'); return x; };
  if (path === '/api/push/unsub') {
    return json(await stub(env).unsubscribe(ep, b.lat == null ? null : optNum(b.lat, -90, 90), b.lat == null ? null : optNum(b.lon, -180, 180)));
  }
  if (path === '/api/push/list') return json({ places: await stub(env).places(ep) });
  if (path !== '/api/push/sub') return json({ error: 'no existe' }, 404);
  const k = b.sub.keys || {};
  if (!/^[\w-]{80,100}$/.test(k.p256dh || '') || !/^[\w-]{16,30}$/.test(k.auth || '')) throw bad('claves no válidas');
  let tz = String(b.tz || 'UTC').slice(0, 64);
  try { new Intl.DateTimeFormat('en', { timeZone: tz }); } catch (e) { tz = 'UTC'; }
  const url = String(b.url || '/');
  return json(await stub(env).subscribe({
    endpoint: ep, p256dh: k.p256dh, auth: k.auth,
    lat: optNum(b.lat, -90, 90), lon: optNum(b.lon, -180, 180),
    name: String(b.name || '').replace(/[<>]/g, '').trim().slice(0, 60) || 'tu zona',
    lang: LANGS.includes(b.lang) ? b.lang : 'en',
    thr: [10, 20, 35, 50].includes(+b.thr) ? +b.thr : 20,
    url: url.startsWith('/') && !url.startsWith('//') ? url.slice(0, 200) : '/', tz,
  }));
}
