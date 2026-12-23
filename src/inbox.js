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
      CREATE TABLE IF NOT EXISTS spots (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, dest TEXT NOT NULL, name TEXT NOT NULL, text TEXT, url TEXT, lang TEXT);
      CREATE TABLE IF NOT EXISTS photos (id INTEGER PRIMARY KEY AUTOINCREMENT, ts INTEGER NOT NULL, dest TEXT NOT NULL, name TEXT NOT NULL, date TEXT, lang TEXT,
        who TEXT NOT NULL, st INTEGER NOT NULL DEFAULT 0, w INTEGER, h INTEGER, img BLOB NOT NULL, th BLOB NOT NULL);
      CREATE INDEX IF NOT EXISTS photos_dest ON photos(dest, st);
      CREATE TABLE IF NOT EXISTS wg (host TEXT PRIMARY KEY, dest TEXT, n INTEGER NOT NULL, first INTEGER NOT NULL, last INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS ev (day TEXT NOT NULL, name TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, name));`);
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
  // ---------- fotos de la comunidad (st: 0 pendiente, 1 publicada, 2 publicada y de portada) ----------
  addPhoto(x) {
    const n = [...this.sql.exec('SELECT COUNT(*) AS n FROM photos WHERE who = ? AND ts > ?', x.who, Date.now() - DAY)][0].n;
    if (n >= 5) return { ok: false, error: 'limit' };
    const pend = [...this.sql.exec('SELECT COUNT(*) AS n FROM photos WHERE st = 0')][0].n;
    if (pend >= 200) return { ok: false, error: 'full' };
    this.sql.exec('INSERT INTO photos (ts, dest, name, date, lang, who, w, h, img, th) VALUES (?,?,?,?,?,?,?,?,?,?)',
      Date.now(), x.dest, x.name, x.date, x.lang, x.who, x.w, x.h, x.img, x.th);
    return { ok: true };
  }
  photos(dest) { return [...this.sql.exec('SELECT id, name, date, st FROM photos WHERE dest = ? AND st > 0 ORDER BY st DESC, id DESC LIMIT 12', dest)]; }
  photoList() { return [...this.sql.exec('SELECT id, ts, dest, name, date, lang, st, w, h FROM photos ORDER BY st ASC, id DESC LIMIT 200')]; }
  photoImg(id, full, any) {
    const r = [...this.sql.exec(`SELECT ${full ? 'img' : 'th'} AS b, st FROM photos WHERE id = ?`, id)][0];
    return r && (any || r.st > 0) ? r.b : null;
  }
  photoAct(id, act) {
    const r = [...this.sql.exec('SELECT dest FROM photos WHERE id = ?', id)][0];
    if (!r) return { ok: false, error: 'no existe' };
    if (act === 'del') this.sql.exec('DELETE FROM photos WHERE id = ?', id);
    else if (act === 'pend') this.sql.exec('UPDATE photos SET st = 0 WHERE id = ?', id);
    else if (act === 'pub') this.sql.exec('UPDATE photos SET st = 1 WHERE id = ?', id);
    else if (act === 'hero') { this.sql.exec('UPDATE photos SET st = 1 WHERE dest = ? AND st = 2', r.dest); this.sql.exec('UPDATE photos SET st = 2 WHERE id = ?', id); }
    else return { ok: false, error: 'acción no válida' };
    return { ok: true, dest: r.dest };
  }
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
  kvGet(k) { const r = [...this.sql.exec('SELECT v FROM kv WHERE k = ?', k)][0]; return r ? r.v : null; }
  kvSet(k, v) { this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', k, String(v)); return true; }
  setDash(txt) { this.sql.exec('INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)', 'dash', txt); return { ok: true }; }
  // ---------- contador de uso (sin cookies ni datos personales: solo nombre del evento y día) ----------
  hit(names) {
    const day = new Date().toISOString().slice(0, 10);
    for (const n of names) this.sql.exec('INSERT INTO ev (day, name, n) VALUES (?, ?, 1) ON CONFLICT(day, name) DO UPDATE SET n = n + 1', day, n);
    if (Math.random() < .01) this.sql.exec('DELETE FROM ev WHERE day < ?', new Date(Date.now() - 120 * DAY).toISOString().slice(0, 10));
    return { ok: true };
  }
  // webs que tienen el widget puesto (según el navegador de quien las visita)
  wgHost(host, dest) {
    const now = Date.now();
    this.sql.exec('INSERT INTO wg (host, dest, n, first, last) VALUES (?, ?, 1, ?, ?) ON CONFLICT(host) DO UPDATE SET n = n + 1, last = ?, dest = ?', host, dest, now, now, now, dest);
    return { ok: true };
  }
  events(days = 30) { return [...this.sql.exec('SELECT day, name, n FROM ev WHERE day >= ? ORDER BY day DESC', new Date(Date.now() - days * DAY).toISOString().slice(0, 10))]; }
  // ---------- panel ----------
  data() {
    const dash = [...this.sql.exec("SELECT v FROM kv WHERE k = 'dash'")][0];
    return {
      dash: dash ? JSON.parse(dash.v) : null,
      ev: this.events(30),
      wg: [...this.sql.exec('SELECT host, dest, n, first, last FROM wg ORDER BY last DESC LIMIT 50')],
      spots: [...this.sql.exec('SELECT id, ts, dest, name, text, url, lang FROM spots ORDER BY id DESC')],
      photos: this.photoList(),
      sugg: [...this.sql.exec('SELECT * FROM sugg ORDER BY done ASC, ts DESC LIMIT 300')].map(r => ({ ...r, who: undefined })),
      health: [...this.sql.exec('SELECT ts, src, ok, ms, err FROM health WHERE ts > ? ORDER BY ts DESC', Date.now() - 2 * DAY)],
      errs: [...this.sql.exec('SELECT ts, path, msg FROM errs ORDER BY ts DESC LIMIT 100')],
      errCount: Object.fromEntries([...this.sql.exec('SELECT path, COUNT(*) AS n FROM errs WHERE ts > ? GROUP BY path', Date.now() - DAY)].map(r => [r.path, r.n])),
    };
  }
}
