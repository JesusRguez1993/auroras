// Previsión semanal de auroras: guarda tools/forecast/AAAA-SS.json con las 7 noches (lunes a domingo) de la semana ISO indicada.
// Uso: node tools/forecast-fetch.mjs            → las 7 noches desde hoy (el workflow lo lanza los lunes); id = semana ISO de hoy
//      node tools/forecast-fetch.mjs 2027-01-01 → las 7 noches desde esa fecha
//      node tools/forecast-fetch.mjs 2026-53 --recon  → reconstruida solo con lo que se sabía el lunes: la previsión de 27 días
//                                                         de la NOAA emitida ese día y las nubes medias del mes (sin previsión de nubes)
// Actividad: Kp de NOAA (3 días, cada 3 h) y, después, la previsión de 27 días (/api/outlook27). Nubes: MET Noruega (hasta ~9 días).
// Cada noche: la mejor hora entre el atardecer y el amanecer con el mismo modelo que la web (public/model.js: aurora × oscuridad × cielo despejado × luna).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { DESTINATIONS } from './destinations.mjs';
import { LOG_DESTS } from '../src/ledger-dests.js';
createRequire(import.meta.url)('../public/model.js');
const AM = globalThis.AuroraModel;
const SITE = 'https://nowaurora.com', UA = { 'user-agent': 'NowAurora weekly forecast (+https://nowaurora.com)' };
const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), 'forecast');
const CLIM = JSON.parse(fs.readFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), 'climate.json'), 'utf8'));
const args = process.argv.slice(2), recon = args.includes('--recon'), force = args.includes('--force'), want = args.find(a => /^\d{4}-\d{2}$/.test(a));
const get = async (u, tries = 3) => { for (let i = 0; ; i++) { try { const r = await fetch(u, { headers: UA }); if (!r.ok) throw new Error(r.status + ' ' + u); return await r.json(); } catch (e) { if (i + 1 >= tries) throw e; await new Promise(r => setTimeout(r, 3000 * (i + 1))); } } };
function isoWeek(t) { const d = new Date(t); d.setUTCHours(0, 0, 0, 0); const mon = new Date(d - ((d.getUTCDay() + 6) % 7) * 864e5), thu = new Date(+mon + 3 * 864e5); const y = thu.getUTCFullYear(), w = Math.floor((thu - Date.UTC(y, 0, 1)) / 864e5 / 7) + 1; return { id: `${y}-${String(w).padStart(2, '0')}`, mon: +mon }; }
function mondayOf(id) { const [y, w] = id.split('-').map(Number), j4 = Date.UTC(y, 0, 4), mon1 = j4 - ((new Date(j4).getUTCDay() + 6) % 7) * 864e5; return mon1 + (w - 1) * 7 * 864e5; }

const fromArg = args.find(a => /^\d{4}-\d{2}-\d{2}$/.test(a)); // o una fecha de inicio: las 7 noches desde ese día
const today = Date.parse(new Date().toISOString().slice(0, 10) + 'T00:00:00Z');
const mon = want ? mondayOf(want) : fromArg ? Date.parse(fromArg + 'T00:00:00Z') : today, id = isoWeek(mon).id; // por defecto: 7 noches desde hoy
const from = new Date(mon).toISOString().slice(0, 10), to = new Date(mon + 6 * 864e5).toISOString().slice(0, 10);
const file = path.join(DIR, id + '.json');
if (fs.existsSync(file) && !force) { console.log('ya existe', file); process.exit(0); }

const O = await get(SITE + '/api/outlook27?v=' + Date.now());
if (recon && !(O.days || []).some(x => x.d === from)) { console.log('la previsión de 27 días guardada no empieza el', from, ': no se puede reconstruir'); process.exit(1); }
const kpl = (O.days || []).map(x => ({ t: Date.parse(x.d + 'T00:00:00Z'), kp: x.kp, src: 27 }));
let news = null;
if (!recon) {
  const sp = await get(SITE + '/api/space?v=' + Date.now());
  const fut = (sp.kp || []).filter(x => x.t > Date.now() - 3 * 36e5).map(x => ({ t: x.t, kp: x.kp, src: 3 }));
  if (fut.length) { const end = fut[fut.length - 1].t + 3 * 36e5; kpl.splice(0, kpl.length, ...fut, ...kpl.filter(x => x.t >= end)); }
  try { // avisos de la NOAA de los últimos 7 días (tormentas previstas o medidas)
    const sun = await get(SITE + '/api/sun?v=' + Date.now()), A = (sun.alerts || []).filter(a => a.t > Date.now() - 7 * 864e5);
    news = { n: A.length, kmax: Math.max(0, ...A.map(a => a.k || 0)), gmax: Math.max(0, ...A.map(a => a.g || 0)) };
  } catch (e) { /* sin noticias */ }
}
kpl.sort((a, b) => a.t - b.t);
const S = { kp: kpl };
const pubT = recon ? mon + 8 * 36e5 : Date.now(); // la «hora de emisión»: en la reconstrucción, el lunes por la mañana

async function clouds(d) {
  if (process.env.NO_MET) return null; // nubes por hora (ms → %); null si no hay previsión
  if (recon) return null;
  try { const j = await get(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${d.lat.toFixed(2)}&lon=${d.lon.toFixed(2)}`); return (j.properties?.timeseries || []).map(x => [Date.parse(x.time), x.data.instant.details.cloud_area_fraction]); } catch (e) { return null; }
}
const dests = {}; let metOk = 0;
for (const slug of LOG_DESTS) {
  const d = DESTINATIONS.find(x => x.slug === slug); if (!d) continue;
  const C = await clouds(d), clim = CLIM[slug]?.c; if (C && C.length) metOk++;
  dests[slug] = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(mon + i * 864e5).toISOString().slice(0, 10);
    const t0 = Date.parse(day + 'T00:00:00Z') + (15 - d.lon / 15) * 36e5; // 15:00 hora solar → 09:00 del día siguiente
    let best = { p: 0 }, kmax = 0;
    for (let h = 0; h <= 18; h++) {
      const t = t0 + h * 36e5, dk = AM.dark(AM.sunEl(t, d.lat, d.lon)); if (!(dk > 0)) continue;
      let cl = null;
      if (C && C.length) { let bi = -1, bd = 4 * 36e5; for (let k = 0; k < C.length; k++) { const dd = Math.abs(C[k][0] - t); if (dd < bd) { bd = dd; bi = k; } } if (bi >= 0) cl = C[bi][1]; }
      if (cl == null && clim) cl = clim[new Date(t).getUTCMonth()];
      const k = AM.kpAt(S, t); kmax = Math.max(kmax, k ?? 0);
      const p = AM.pAurora(S, d.lat, d.lon, t, 99) * dk * AM.clearOf(cl) * (1 - .25 * AM.moonIllum(t));
      if (p > best.p) best = { p, t, cl, k };
    }
    dests[slug].push({ d: day, p: Math.round(best.p * 100), k: Math.round(kmax * 100) / 100, cl: best.cl == null ? null : Math.round(best.cl), t: best.t || null });
  }
}
const kpd = []; for (let i = 0; i < 7; i++) { const a = mon + i * 864e5, b = a + 864e5; kpd.push(Math.max(0, ...kpl.filter(x => x.t >= a - 3 * 36e5 && x.t < b).map(x => x.kp))); }
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(file, JSON.stringify({ id, from, to, pub: new Date(pubT).toISOString().slice(0, 10), recon, issued: O.issued, cl: metOk ? 'met' : 'clim', kpd, news, dests }) + '\n');
console.log('guardado', file, Object.keys(dests).length, 'destinos');
