// Buzón de sugerencias, estado de las fuentes de datos y errores recientes. Un único Durable Object.
// Solo se lee desde el panel privado /admin/ con la clave ADMIN_KEY.
import { DurableObject } from 'cloudflare:workers';

const DAY = 864e5;
export class Inbox extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS sugg (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, kind TEXT NOT NULL, dest TEXT, spot TEXT,
        place TEXT, url TEXT, text TEXT NOT NULL, lang TEXT, who TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0);
      CREATE TABLE IF NOT EXISTS health (ts INTEGER NOT NULL, src TEXT NOT NULL, ok INTEGER NOT NULL, ms INTEGER, err TEXT);
      CREATE INDEX IF NOT EXISTS health_ts ON health(ts);
      CREATE TABLE IF NOT EXISTS errs (ts INTEGER NOT NULL, path TEXT NOT NULL, msg TEXT);
      CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS seen (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, lvl INTEGER NOT NULL, lat REAL NOT NULL, lon REAL NOT NULL, place TEXT, who TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS seen_ts ON seen(ts);
      CREATE TABLE IF NOT EXISTS spots (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, dest TEXT NOT NULL, name TEXT NOT NULL, text TEXT, url TEXT, lang TEXT);`);
  }
  // ---------- sugerencias ----------
  suggest(s) {
    const n = [...this.sql.exec('SELECT COUNT(*) AS n FROM sugg WHERE who = ? AND ts > ?', s.who, Date.now() - DAY)][0].n;
    if (n >= 5) return { ok: false, error: 'limit' };
    const total = [...this.sql.exec('SELECT COUNT(*) AS n FROM sugg WHERE done = 0')][0].n;
    if (total >= 2000) return { ok: false, error: 'full' };
    this.sql.exec('INSERT INTO sugg (ts, kind, dest, spot, place, url, text, lang, who) VALUES (?,?,?,?,?,?,?,?,?)',
      Date.now(), s.kind, s.dest, s.spot, s.place, s.url, s.text, s.lang, s.who);
    return { ok: true };
  }
  setDone(id, done) { this.sql.exec('UPDATE sugg SET done = ? WHERE id = ?', done ? 1 : 0, id); return { ok: true }; }
  remove(id) { this.sql.exec('DELETE FROM sugg WHERE id = ?', id); return { ok: true }; }
  // ---------- avistamientos de la comunidad ----------
  addSighting(x) {
    const n = [...this.sql.exec('SELECT COUNT(*) AS n FROM seen WHERE who = ? AND ts > ?', x.who, Date.now() - 36e5)][0].n;
    if (n >= 3) return { ok: false, error: 'limit' };
    this.sql.exec('DELETE FROM seen WHERE ts < ?', Date.now() - 30 * DAY);
    this.sql.exec('INSERT INTO seen (ts, lvl, lat, lon, place, who) VALUES (?,?,?,?,?,?)', Date.now(), x.lvl, x.lat, x.lon, x.place, x.who);
    return { ok: true, list: this.sightings() };
  }
  sightings() {
    return [...this.sql.exec('SELECT ts, lvl, lat, lon, place FROM seen WHERE ts > ? ORDER BY ts DESC LIMIT 40', Date.now() - DAY)];
  }
  // ---------- spots publicados desde el panel (sin volver a generar la web) ----------
  addSpot(x) {
    this.sql.exec('INSERT INTO spots (ts, dest, name, text, url, lang) VALUES (?,?,?,?,?,?)', Date.now(), x.dest, x.name, x.text, x.url, x.lang);
    if (x.sugg) this.sql.exec('UPDATE sugg SET done = 1 WHERE id = ?', x.sugg);
    return { ok: true };
  }
  removeSpot(id) { this.sql.exec('DELETE FROM spots WHERE id = ?', id); return { ok: true }; }
  spots(dest) { return [...this.sql.exec('SELECT id, dest, name, text, url, lang FROM spots WHERE dest = ? ORDER BY id', dest)]; }
  hasSpot(dest, id) { return [...this.sql.exec('SELECT 1 FROM spots WHERE dest = ? AND id = ?', dest, id)].length > 0; }
  // ---------- estado de las fuentes ----------
  // Guarda el resultado de una ronda de comprobaciones y devuelve las fuentes que llevan 2 rondas seguidas fallando
  // y de las que no se ha avisado en las últimas 6 horas.
  health(results) {
    const now = Date.now();
    for (const r of results) this.sql.exec('INSERT INTO health (ts, src, ok, ms, err) VALUES (?,?,?,?,?)', now, r.src, r.ok ? 1 : 0, r.ms, r.err || null);
    this.sql.exec('DELETE FROM health WHERE ts < ?', now - 7 * DAY);
    this.sql.exec('DELETE FROM errs WHERE ts < ?', now - 7 * DAY);
    const alert = [];
    for (const r of results) {
      const last = [...this.sql.exec('SELECT ok FROM health WHERE src = ? ORDER BY ts DESC LIMIT 2', r.src)];
      const k = 'warned:' + r.src, w = [...this.sql.exec('SELECT v FROM kv WHERE k = ?', k)][0];
      if (last.length === 2 && last.every(x => !x.ok)) {
        if (!w || now - +w.v > 6 * 36e5) { alert.push(r); this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, String(now)); }
      } else if (w && last[0] && last[0].ok) this.sql.exec('DELETE FROM kv WHERE k = ?', k);
    }
    return alert;
  }
  logError(path, msg) {
    const n = [...this.sql.exec('SELECT COUNT(*) AS n FROM errs WHERE ts > ?', Date.now() - 36e5)][0].n;
    if (n < 300) this.sql.exec('INSERT INTO errs (ts, path, msg) VALUES (?,?,?)', Date.now(), path, String(msg).slice(0, 300));
  }
  // ---------- estadísticas de tráfico (las manda GitHub dos veces al día) ----------
  setDash(txt) { this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'dash', txt); return { ok: true }; }
  // ---------- panel ----------
  data() {
    const dash = [...this.sql.exec("SELECT v FROM kv WHERE k = 'dash'")][0];
    return {
      dash: dash ? JSON.parse(dash.v) : null,
      spots: [...this.sql.exec('SELECT id, ts, dest, name, text, url, lang FROM spots ORDER BY id DESC')],
      sugg: [...this.sql.exec('SELECT * FROM sugg ORDER BY done ASC, ts DESC LIMIT 300')].map(r => ({ ...r, who: undefined })),
      health: [...this.sql.exec('SELECT ts, src, ok, ms, err FROM health WHERE ts > ? ORDER BY ts DESC', Date.now() - 2 * DAY)],
      errs: [...this.sql.exec('SELECT ts, path, msg FROM errs ORDER BY ts DESC LIMIT 100')],
      errCount: Object.fromEntries([...this.sql.exec('SELECT path, COUNT(*) AS n FROM errs WHERE ts > ? GROUP BY path', Date.now() - DAY)].map(r => [r.path, r.n])),
    };
  }
}
