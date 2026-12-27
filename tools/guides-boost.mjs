// Datos añadidos a guías que ya existían (27 dic 2026): tablas con números propios al final de cada guía,
// para que no sean solo texto. Solo es/en de momento. Las secciones nuevas van DETRÁS (FIGS usa índices).
import fs from 'fs';
import { createRequire } from 'module';
import { DESTINATIONS } from './destinations.mjs';
import { DEST2 } from './destinations-2.mjs';
createRequire(import.meta.url)('../public/model.js');
const AM = globalThis.AuroraModel;
const K = JSON.parse(fs.readFileSync(new URL('./data/kpstats.json', import.meta.url), 'utf8'));
const CL = JSON.parse(fs.readFileSync(new URL('./climate.json', import.meta.url), 'utf8'));
const ALL = [...DESTINATIONS, ...(DEST2 || [])].filter((d, i, a) => a.findIndex(x => x.slug === d.slug) === i);
const n1 = (l, x) => (Math.round(x * 10) / 10).toLocaleString(l === 'es' ? 'es-ES' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pc = (l, x) => `${Math.round(x)}${l === 'es' ? ' %' : '%'}`;
const MS = { es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
const DIM = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const need = d => Math.min(9, Math.max(1, Math.ceil((62.5 - Math.abs(AM.magLat(d.lat, d.lon))) / 2)));
const clearGood = (s, m) => K.cal[s] && CL[s] ? K.cal[s].nights[1][m] * (1 - CL[s].c[m] / 100) : null;
const dl = s => `{dest:${s}}`;
const SRC = { es: [['GFZ Potsdam: índice Kp desde 1932 (CC BY 4.0)', 'https://kp.gfz.de/en/data'], ['NASA POWER: nubosidad y temperatura medias', 'https://power.larc.nasa.gov/']], en: [['GFZ Potsdam: Kp index since 1932 (CC BY 4.0)', 'https://kp.gfz.de/en/data'], ['NASA POWER: mean cloud cover and temperature', 'https://power.larc.nasa.gov/']] };

const MAIN = ['tromso', 'abisko', 'kiruna', 'rovaniemi', 'reikiavik', 'fairbanks', 'yellowknife'];
const SEAS = [8, 9, 10, 11, 0, 1, 2]; // sep → mar

export const BOOST = {
  epoca: l => ({
    sec: [{ h: l === 'es' ? 'Los datos: noches buenas y despejadas por mes' : 'The data: good, clear nights per month',
      p: [l === 'es' ? 'Estimación con 30 años de Kp (1996-2025) y nubes medias de la NASA: noches al mes con actividad buena y cielo despejado. Marzo sale el mejor mes en casi toda Laponia; Fairbanks y Yellowknife destacan por sus cielos más despejados. El detalle de 11 destinos está en el {guide:calendario}.' : 'Estimate from 30 years of Kp (1996-2025) and NASA mean cloud: nights per month with good activity and clear sky. March comes out best across most of Lapland; Fairbanks and Yellowknife stand out for clearer skies. Detail for 11 destinations in the {guide:calendario}.'],
      table: { wide: true, head: [l === 'es' ? 'Destino' : 'Destination', ...SEAS.map(m => MS[l][m])], rows: MAIN.map(s => [dl(s), ...SEAS.map(m => { const v = clearGood(s, m); return v == null ? '–' : n1(l, v); })]) } }],
    src: SRC[l],
  }),
  kp: l => {
    const north = ALL.filter(d => !d.south).map(d => [d, need(d)]).sort((a, b) => a[1] - b[1] || b[0].lat - a[0].lat);
    const groups = {}; for (const [d, k] of north) (groups[k] = groups[k] || []).push(d.slug);
    return {
      sec: [{ h: l === 'es' ? 'Qué Kp necesita cada destino' : 'What Kp each destination needs',
        p: [l === 'es' ? 'El Kp mínimo con el que suele verse la aurora en cada destino, según su latitud magnética (la misma regla que usa nuestra previsión). Con 2 puntos más la aurora sube en el cielo y se mueve más.' : 'The minimum Kp at which aurora is usually seen at each destination, from its magnetic latitude (the same rule our forecast uses). With 2 points more the aurora climbs higher and moves more.'],
        table: { head: ['Kp', l === 'es' ? 'Destinos' : 'Destinations'], rows: Object.keys(groups).sort((a, b) => a - b).map(k => [k, groups[k].map(dl).join(', ')]) } },
      { h: l === 'es' ? 'Cuántas veces se alcanza cada Kp' : 'How often each Kp is reached',
        p: [l === 'es' ? `Días al año con al menos un periodo de 3 horas en ese Kp o más (media 1996-2025, GFZ). Kp 5 o más: unos ${Math.round(avgY(y => y.g1))} días al año; Kp 7 o más: ${Math.round(avgY(y => y.g3))}; Kp 9: menos de 1. Más en la {guide:escala-g}.` : `Days per year with at least one 3-hour period at that Kp or more (1996-2025 mean, GFZ). Kp 5 or more: about ${Math.round(avgY(y => y.g1))} days a year; Kp 7 or more: ${Math.round(avgY(y => y.g3))}; Kp 9: under 1. More in the {guide:escala-g}.`] }],
      src: SRC[l],
    };
  },
  ropa: l => {
    const D = ['tromso', 'abisko', 'kiruna', 'rovaniemi', 'levi', 'inari-saariselka', 'reikiavik', 'fairbanks', 'yellowknife'], M = [10, 11, 0, 1, 2];
    return { sec: [{ h: l === 'es' ? 'Temperatura media por destino' : 'Average temperature by destination',
      p: [l === 'es' ? 'Media mensual de día y noche (NASA POWER). De noche, y con viento, la sensación es bastante más fría: en el interior de Laponia y en Canadá son normales noches de -25 °C o menos en enero.' : 'Monthly day-and-night mean (NASA POWER). At night, and with wind, it feels much colder: inland Lapland and Canada regularly see -25 °C nights or colder in January.'],
      table: { head: [l === 'es' ? 'Destino' : 'Destination', ...M.map(m => MS[l][m])], rows: D.filter(s => CL[s]).map(s => [dl(s), ...M.map(m => `${CL[s].t[m]} °C`)]) } }], src: [SRC[l][1]] };
  },
  noches: l => {
    const D = ['tromso', 'abisko', 'rovaniemi', 'reikiavik', 'fairbanks'], m = 1, N = [1, 2, 3, 4, 5, 7];
    const p1 = s => Math.min(0.95, clearGood(s, m) / DIM[m]);
    return { sec: [{ h: l === 'es' ? 'Los números: probabilidad de al menos una buena noche' : 'The numbers: chance of at least one good night',
      p: [l === 'es' ? 'Estimación para febrero con 30 años de Kp y nubes medias: probabilidad de tener al menos una noche con actividad buena y cielo despejado según cuántas noches te quedes. Supone noches independientes, que no lo son del todo (las nubes van por rachas), así que tómalo como orientación.' : 'February estimate from 30 years of Kp and mean cloud: chance of at least one night with good activity and clear sky depending on how many nights you stay. It assumes independent nights, which they are not quite (cloud comes in spells), so take it as a guide.'],
      table: { head: [l === 'es' ? 'Destino' : 'Destination', ...N.map(n => `${n} ${l === 'es' ? (n === 1 ? 'noche' : 'noches') : (n === 1 ? 'night' : 'nights')}`)], rows: D.map(s => [dl(s), ...N.map(n => pc(l, (1 - Math.pow(1 - p1(s), n)) * 100))]) },
      after: [l === 'es' ? 'Por eso recomendamos 3-4 noches como mínimo: con una sola dependes mucho de la suerte; con cuatro, las probabilidades suben mucho en casi todos los destinos.' : 'That is why we recommend 3-4 nights minimum: with one you rely heavily on luck; with four, the odds rise a lot almost everywhere.'] }], src: SRC[l] };
  },
  foto: l => ({ sec: [{ h: l === 'es' ? 'Ajustes de partida según la aurora' : 'Starting settings for each kind of aurora',
    p: [l === 'es' ? 'Valores para empezar en modo manual o «Pro» del móvil, con trípode. Si la foto sale muy clara, baja el tiempo; si sale oscura, súbelo antes que el ISO, que mete ruido.' : 'Values to start from in your phone\'s manual or «Pro» mode, on a tripod. If the photo is too bright, shorten the exposure; if dark, lengthen it before raising ISO, which adds noise.'],
    table: { head: [l === 'es' ? 'Aurora' : 'Aurora', 'ISO', l === 'es' ? 'Tiempo' : 'Exposure', l === 'es' ? 'Notas' : 'Notes'], rows: l === 'es'
      ? [['Débil, quieta', '1600-3200', '8-15 s', 'Parece una nube gris a simple vista'], ['Moderada', '800-1600', '4-8 s', 'Arcos y cortinas que se mueven despacio'], ['Fuerte, bailando', '400-800', '1-3 s', 'Tiempos cortos para no perder las formas'], ['Con luna llena', '400-800', '2-5 s', 'El paisaje sale iluminado: aprovéchalo']]
      : [['Faint, still', '1600-3200', '8-15 s', 'Looks like grey cloud to the eye'], ['Moderate', '800-1600', '4-8 s', 'Arcs and curtains moving slowly'], ['Strong, dancing', '400-800', '1-3 s', 'Short exposures keep the shapes'], ['Full moon', '400-800', '2-5 s', 'The landscape is lit: use it']] } }], src: [] }),
  'tromso-rovaniemi': l => cmpBoost(l, ['tromso', 'rovaniemi']),
  'islandia-laponia': l => cmpBoost(l, ['reikiavik', 'akureyri', 'rovaniemi', 'abisko']),
  'tromso-abisko': l => cmpBoost(l, ['tromso', 'abisko']),
};
function avgY(f) { let s = 0, n = 0; for (let y = 1996; y <= 2025; y++) { s += f(K.years[y]); n++; } return s / n; }
function cmpBoost(l, ds) {
  const M = [1, 2]; // feb-mar
  const rows = [
    [l === 'es' ? 'Nubes medias dic-mar' : 'Mean cloud Dec-Mar', ...ds.map(s => CL[s] ? pc(l, [11, 0, 1, 2].reduce((a, m) => a + CL[s].c[m], 0) / 4) : '–')],
    [l === 'es' ? 'Temperatura media enero' : 'Mean temperature January', ...ds.map(s => CL[s] ? `${CL[s].t[0]} °C` : '–')],
    [l === 'es' ? 'Noches con actividad buena (feb)' : 'Nights with good activity (Feb)', ...ds.map(s => K.cal[s] ? n1(l, K.cal[s].nights[1][1]) : '–')],
    [l === 'es' ? 'Noches buenas y despejadas (feb-mar, est.)' : 'Good clear nights (Feb-Mar, est.)', ...ds.map(s => { const v = M.map(m => clearGood(s, m)); return v.every(x => x != null) ? n1(l, (v[0] + v[1]) / 2) : '–'; })],
    [l === 'es' ? 'Kp mínimo' : 'Minimum Kp', ...ds.map(s => { const d = ALL.find(x => x.slug === s); return d ? String(need(d)) : '–'; })],
  ];
  return { sec: [{ h: l === 'es' ? 'Comparados con datos' : 'Compared with data', p: [l === 'es' ? 'Medias de 30 años de Kp (1996-2025) y nubes y temperatura de NASA POWER. Las noches «buenas y despejadas» son una estimación; el detalle mes a mes está en el {guide:calendario}.' : '30-year means of Kp (1996-2025) and NASA POWER cloud and temperature. «Good clear nights» is an estimate; month-by-month detail in the {guide:calendario}.'],
    table: { head: ['', ...ds.map(dl)], rows } }], src: SRC[l] };
}
export function applyBoost(GUIDES) {
  for (const g of GUIDES) { const f = BOOST[g.id]; if (!f) continue; for (const l of ['es', 'en']) { if (!g[l]) continue; const b = f(l); g[l].sec = [...g[l].sec, ...b.sec]; g[l].src = [...(g[l].src || []), ...b.src]; } }
}
