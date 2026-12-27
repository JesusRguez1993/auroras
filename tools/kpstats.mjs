// Estadísticas propias a partir del histórico oficial de Kp del GFZ (Kp_ap_since_1932.txt, CC BY 4.0).
// Uso: node tools/kpstats.mjs /ruta/Kp_ap_since_1932.txt  → escribe tools/data/kpstats.json (lo leen las guías de datos).
// Descarga: https://kp.gfz.de/app/files/Kp_ap_since_1932.txt
import fs from 'fs';
import { createRequire } from 'module';
import { DESTINATIONS } from './destinations.mjs';
createRequire(import.meta.url)('../public/model.js');
const AM = globalThis.AuroraModel;
const file = process.argv[2]; if (!file) { console.error('falta el fichero de Kp'); process.exit(1); }
const rows = [];
for (const ln of fs.readFileSync(file, 'utf8').split('\n')) {
  if (!ln || ln[0] === '#') continue;
  const f = ln.trim().split(/\s+/); if (f.length < 9) continue;
  const kp = +f[7]; if (kp < 0) continue;
  rows.push({ t: Date.UTC(+f[0], +f[1] - 1, +f[2], Math.floor(+f[3])), y: +f[0], m: +f[1] - 1, d: +f[2], kp, ap: +f[8], def: f[9] === '1' });
}
const last = rows[rows.length - 1];
const need = d => Math.min(9, Math.max(1, Math.ceil((62.5 - Math.abs(AM.magLat(d.lat, d.lon))) / 2)));
// 1) calendario: noches al mes (media 1996-2025) con al menos un intervalo de 3 h de noche cerrada (Sol < -12°) y Kp >= el que necesita el sitio
const CAL = ['tromso', 'abisko', 'kiruna', 'rovaniemi', 'levi', 'alta', 'lofoten', 'reikiavik', 'fairbanks', 'yellowknife', 'escocia', 'tasmania', 'nueva-zelanda', 'ushuaia'];
const y0 = 1996, y1 = 2025, NY = y1 - y0 + 1;
const cal = {};
for (const s of CAL) {
  const d = DESTINATIONS.find(x => x.slug === s); if (!d) continue;
  const k = need(d), L = [k, k + 2, k + 4], nights = L.map(() => Array.from({ length: 12 }, () => new Set())), darkN = Array.from({ length: 12 }, () => new Set());
  for (const r of rows) {
    if (r.y < y0 || r.y > y1) continue;
    let dk = false; for (const off of [0.5, 1.5, 2.5]) if (AM.sunEl(r.t + off * 36e5, d.lat, d.lon) < -12) { dk = true; break; }
    if (!dk) continue;
    const loc = new Date(r.t + 1.5 * 36e5 + d.lon / 15 * 36e5 - 12 * 36e5); // fecha local de la noche
    const key = loc.toISOString().slice(0, 10), m = loc.getUTCMonth();
    darkN[m].add(key);
    L.forEach((lv, i) => { if (r.kp >= lv - 0.34) nights[i][m].add(key); });
  }
  const darkH = Array.from({ length: 12 }, (_, m) => { const t0 = Date.UTC(2026, m, 15, 12) - d.lon / 15 * 36e5; let n = 0; for (let i = 0; i < 144; i++) if (AM.sunEl(t0 + i * 6e5, d.lat, d.lon) < -12) n++; return Math.round(n / 6 * 10) / 10; });
  cal[s] = { k, L, darkH, lat: d.lat, south: !!d.south, nights: nights.map(a => a.map(x => Math.round(x.size / NY * 10) / 10)), dark: darkN.map(x => Math.round(x.size / NY * 10) / 10) };
}
// 2) efecto equinoccio: % de intervalos con Kp >= 5 (G1) por mes, 1996-2025 y 1932-2025, y días de tormenta por mes
const eq = (a, b) => { const n = Array(12).fill(0), g = Array(12).fill(0), days = Array.from({ length: 12 }, () => new Set());
  for (const r of rows) if (r.y >= a && r.y <= b) { n[r.m]++; if (r.kp >= 4.66) { g[r.m]++; days[r.m].add(`${r.y}-${r.m}-${r.d}`); } }
  return { pct: g.map((x, i) => Math.round(x / n[i] * 1000) / 10), daysPerYear: days.map(x => Math.round(x.size / (b - a + 1) * 10) / 10) }; };
// 3) historia: por año, días con Kp máx >= 5, >= 7, >= 8; y las mayores tormentas (por Ap diario)
const byDay = new Map();
for (const r of rows) { const k = `${r.y}-${String(r.m + 1).padStart(2, '0')}-${String(r.d).padStart(2, '0')}`; const o = byDay.get(k) || { y: r.y, max: 0, ap: 0, n: 0 }; o.max = Math.max(o.max, r.kp); o.ap += r.ap; o.n++; byDay.set(k, o); }
const years = {};
for (const [, o] of byDay) { const Y = years[o.y] || (years[o.y] = { g1: 0, g2: 0, g3: 0, g4: 0, g5: 0 }); if (o.max >= 4.66) Y.g1++; if (o.max >= 5.66) Y.g2++; if (o.max >= 6.66) Y.g3++; if (o.max >= 7.66) Y.g4++; if (o.max >= 8.66) Y.g5++; }
const top = [...byDay].map(([k, o]) => ({ date: k, max: Math.round(o.max * 1000) / 1000, ap: Math.round(o.ap / o.n) })).sort((a, b) => b.ap - a.ap).slice(0, 20);
// 4) luna 2027: iluminación a medianoche UTC de cada noche
const moon = []; for (let t = Date.UTC(2027, 0, 1); t < Date.UTC(2028, 0, 1); t += 864e5) moon.push(Math.round(AM.moonIllum(t) * 100));
fs.writeFileSync(new URL('./data/kpstats.json', import.meta.url), JSON.stringify({ src: 'GFZ Potsdam Kp (CC BY 4.0)', until: `${last.y}-${String(last.m + 1).padStart(2, '0')}-${String(last.d).padStart(2, '0')}`, period: [y0, y1], cal, eq: { recent: eq(1996, 2025), all: eq(1932, 2025) }, years, top, moon2027: moon }));
console.log('ok', Object.keys(cal).length, 'destinos;', top.slice(0, 5));
