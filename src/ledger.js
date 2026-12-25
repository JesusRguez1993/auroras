// Registro público de aciertos (/aciertos/). Cada tarde guardamos la previsión de la noche en unos destinos fijos
// y, cada 30 minutos mientras es de noche, medimos lo que pasa de verdad (OVATION con el viento solar del momento,
// oscuridad y nubes del momento, con la observación FMI si hay estación cerca). Un único Durable Object.
import { DurableObject } from 'cloudflare:workers';
import { DESTINATIONS } from '../tools/destinations.mjs';
import { TZ } from './tz.js';
import { spaceModel, point, outlook, json } from './data.js';

import { LOG_DESTS, LOG_GROUP } from './ledger-dests.js';
const SEEN_P = 25, SEEN_RUN = 2, SIGHT_KM = 75, SIGHT_CLEAR = 0.5; // «hubo aurora visible»: ≥25 % durante 2 mediciones seguidas (1 h) o un avistamiento a ≤75 km con el cielo despejado en el destino (desde el 25 dic; antes 150 km sin mirar nubes)
const vl = p => (p < 10 ? 0 : p < 20 ? 1 : p < 40 ? 2 : 3); // igual que la frase de «esta noche» (src/tonight.js)
const km = (a, b, c, d) => Math.hypot((a - c) * 111, (b - d) * 111 * Math.cos((a * Math.PI) / 180));

// hora local y «noche» (la noche del día D va de las 12:00 de D a las 12:00 de D+1)
export function localNight(t, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false }).formatToParts(new Date(t)).map(x => [x.type, x.value]));
  const h = +p.hour % 24, day = `${p.year}-${p.month}-${p.day}`;
  if (h >= 12) return { h, night: day };
  const y = new Date(Date.parse(day + 'T12:00:00Z') - 864e5).toISOString().slice(0, 10);
  return { h, night: y };
}

export class Ledger extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS nights (slug TEXT NOT NULL, night TEXT NOT NULL, fc_p INTEGER, fc_lv INTEGER, fc_ts INTEGER,
      n INTEGER NOT NULL DEFAULT 0, run INTEGER NOT NULL DEFAULT 0, maxrun INTEGER NOT NULL DEFAULT 0, maxp INTEGER NOT NULL DEFAULT 0,
      users INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (slug, night))`);
  }
  rec(list) {
    for (const e of list) {
      this.sql.exec('INSERT OR IGNORE INTO nights (slug, night) VALUES (?, ?)', e.slug, e.night);
      if (e.fc) this.sql.exec('UPDATE nights SET fc_p = ?, fc_lv = ?, fc_ts = ? WHERE slug = ? AND night = ? AND fc_p IS NULL', e.fc.p, vl(e.fc.p), Date.now(), e.slug, e.night);
      if (e.s) this.sql.exec(`UPDATE nights SET n = n + 1, run = CASE WHEN ? >= ? THEN run + 1 ELSE 0 END, maxp = MAX(maxp, ?) WHERE slug = ? AND night = ?`, e.s.p, SEEN_P, e.s.p, e.slug, e.night);
      this.sql.exec('UPDATE nights SET maxrun = MAX(maxrun, run), users = MAX(users, ?) WHERE slug = ? AND night = ?', e.users || 0, e.slug, e.night);
    }
    return { ok: true };
  }
  async tick(slugs) {
    const AM = globalThis.AuroraModel, S = await spaceModel(this.ctx), now = Date.now(), ts = Math.round(now / 1000);
    let seen = [];
    try { seen = await this.env.INBOX.get(this.env.INBOX.idFromName('global')).sightings(); } catch (e) { /* sin avistamientos */ }
    const list = [];
    for (const slug of slugs) {
      const d = DESTINATIONS.find(x => x.slug === slug);
      if (!d || !TZ[slug]) continue;
      let P;
      try { P = await point(d.lat, d.lon, false); } catch (e) { continue; }
      const { h, night } = localNight(now, TZ[slug]);
      const e = { slug, night };
      if (h >= 16 && h < 22) { const o = outlook(S, d.lat, d.lon, P, 18, true); e.fc = { p: Math.max(o.now, o.best ?? 0) }; }
      const r = AM.prob(S, d.lat, d.lon, now, AM.cloudsAt(P.models, ts), AM.triedAt(P.models, ts, P.nordic ? 2 : 1), P.obs);
      if (r.dk >= 0.5 && (h >= 15 || h < 10)) e.s = { p: Math.round(r.p * 100) };
      const start = Date.parse(night + 'T00:00:00Z') + 9 * 36e5; // desde media tarde del día de la noche
      // un avistamiento solo cuenta si ahora mismo el destino tiene el cielo bastante despejado (si no, puede venir de un valle abierto con el destino tapado)
      e.users = r.clear < SIGHT_CLEAR ? 0 : seen.filter(x => x.ts >= start && km(x.lat, x.lon, d.lat, d.lon) <= SIGHT_KM).length;
      list.push(e);
    }
    return this.rec(list);
  }
  list(days = 45) {
    const from = new Date(Date.now() - days * 864e5).toISOString().slice(0, 10);
    return [...this.sql.exec('SELECT slug, night, fc_p, fc_lv, n, maxrun, maxp, users FROM nights WHERE night >= ? ORDER BY night', from)];
  }
}
const ledger = env => env.LEDGER.get(env.LEDGER.idFromName('global'));

// cada 30 minutos (solo en nowaurora.com, la web de prueba no tiene tareas programadas). Va por grupos:
// cada llamada al Durable Object tiene su propio límite de subpeticiones.
export async function ledgerTick(env) {
  for (let i = 0; i < LOG_DESTS.length; i += LOG_GROUP) await ledger(env).tick(LOG_DESTS.slice(i, i + LOG_GROUP));
}
// GET /api/ledger: noches de los últimos 45 días + la noche en curso de cada destino
export async function ledgerRoute(env) {
  const rows = await ledger(env).list(45), now = Date.now();
  const cur = Object.fromEntries(LOG_DESTS.map(s => [s, localNight(now, TZ[s]).night]));
  return json({ ts: now, dests: LOG_DESTS, cur, seenP: SEEN_P, rows: rows.map(r => ({ ...r, seen: r.maxrun >= SEEN_RUN || r.users > 0 ? 1 : 0 })) }, 200, 600);
}
