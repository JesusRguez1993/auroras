// Guarda los datos del resumen semanal en tools/weekly/AAAA-SS.json (semana ISO, lunes a domingo).
// Uso: node tools/weekly-fetch.mjs            → la última semana terminada
//      node tools/weekly-fetch.mjs 2026-52    → esa semana (no sobrescribe si ya existe, salvo con --force)
// Kp cada 3 h: GFZ Potsdam (dato definitivo o casi); si falla, el de NOAA que sirve nowaurora.com/api/space.
// Noches: registro de aciertos (nowaurora.com/api/ledger). Previsión: Kp de NOAA de los 3 días siguientes.
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://nowaurora.com';
const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), 'weekly');
const args = process.argv.slice(2), force = args.includes('--force'), want = args.find(a => /^\d{4}-\d{2}$/.test(a));

function isoWeek(t) { // id AAAA-SS y lunes (UTC) de la semana que contiene t
  const d = new Date(t); d.setUTCHours(0, 0, 0, 0);
  const mon = new Date(d - ((d.getUTCDay() + 6) % 7) * 864e5), thu = new Date(+mon + 3 * 864e5);
  const y = thu.getUTCFullYear(), w = Math.floor((thu - Date.UTC(y, 0, 1)) / 864e5 / 7) + 1;
  return { id: `${y}-${String(w).padStart(2, '0')}`, mon: +mon };
}
function mondayOf(id) { // lunes de la semana ISO id
  const [y, w] = id.split('-').map(Number), j4 = Date.UTC(y, 0, 4), mon1 = j4 - ((new Date(j4).getUTCDay() + 6) % 7) * 864e5;
  return mon1 + (w - 1) * 7 * 864e5;
}
const get = async (u, tries = 3) => { for (let i = 0; ; i++) { try { const r = await fetch(u, { headers: { 'user-agent': 'NowAurora weekly report (+https://nowaurora.com)' } }); if (!r.ok) throw new Error(r.status + ' ' + u); return await r.json(); } catch (e) { if (i + 1 >= tries) throw e; await new Promise(r => setTimeout(r, 3000 * (i + 1))); } } };

const mon = want ? mondayOf(want) : isoWeek(Date.now() - 7 * 864e5).mon, id = isoWeek(mon).id;
const from = new Date(mon).toISOString().slice(0, 10), to = new Date(mon + 6 * 864e5).toISOString().slice(0, 10);
const file = path.join(DIR, id + '.json');
if (fs.existsSync(file) && !force) { console.log('ya existe', file); process.exit(0); }

let kp = [], kpSrc = 'GFZ';
try {
  const j = await get(`https://kp.gfz-potsdam.de/app/json/?start=${from}T00:00:00Z&end=${to}T23:59:59Z&index=Kp`);
  kp = (j.datetime || []).map((t, i) => [Date.parse(t), Math.round(j.Kp[i] * 100) / 100]).filter(([t, k]) => isFinite(t) && isFinite(k) && k >= 0);
} catch (e) { console.log('GFZ falló:', e.message); }
const space = await get(SITE + '/api/space?v=' + Date.now());
if (kp.length < 40) { // GFZ no respondió o le faltan días: Kp de NOAA (solo cubre unos 7 días hacia atrás)
  const t0 = Date.parse(from + 'T00:00:00Z'), t1 = Date.parse(to + 'T23:59:59Z');
  const noaa = (space.kp || []).filter(x => x.t >= t0 && x.t <= t1 && x.t <= Date.now()).map(x => [x.t, x.kp]);
  if (noaa.length > kp.length) { kp = noaa; kpSrc = 'NOAA'; }
}
const fut = (space.kp || []).filter(x => x.t > Date.now() && x.t <= Date.now() + 72 * 36e5);
const nx = fut.reduce((a, b) => (b.kp > (a ? a.kp : -1) ? b : a), null);
const led = await get(SITE + '/api/ledger?v=' + Date.now());
const rows = (led.rows || []).filter(r => r.night >= from && r.night <= to).map(r => ({ slug: r.slug, night: r.night, fc_lv: r.fc_lv, fc_p: r.fc_p, maxp: r.maxp, seen: r.seen }));

if (kp.length < (args.includes('--partial') ? 1 : 40)) { console.log('faltan datos de Kp (' + kp.length + ' de 56): no se guarda'); process.exit(1); }
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(file, JSON.stringify({ id, from, to, pub: new Date().toISOString().slice(0, 10), kpSrc, kp, rows, next: nx ? { k: nx.kp, t: nx.t } : null }) + '\n');
console.log('guardado', file, kp.length, 'Kp,', rows.length, 'noches, fuente', kpSrc);
