// Aviso en directo: si un magnetómetro de Laponia (FMI) se ha movido mucho en los últimos 40 min y es de noche allí, se avisa en la página.
import { getData, mag } from './data.js';
import { MG_ST, MG_T } from '../tools/magnow.mjs';
import { DESTINATIONS } from '../tools/destinations.mjs';
const AM = globalThis.AuroraModel;
const KEVO = { lat: 69.76, lon: 27.01 };
export const MAG_KEY = '/api/mag?v5';

async function nowByStation(ctx) {
  const d = await getData(ctx, MAG_KEY, 300, mag), now = Date.now(), out = {};
  for (const s of d.fmi || []) {
    const v = s.x.map(p => p[1]).sort((a, b) => a - b), med = v[v.length >> 1], rec = s.x.filter(p => p[0] > now - 40 * 6e4);
    if (!rec.length) continue;
    out[s.n] = rec.reduce((m, p) => Math.max(m, Math.abs(p[1] - med)), 0);
  }
  return out;
}

export function magRewriter(ctx, test) {
  return {
    async element(e) {
      try {
        const key = e.getAttribute('data-mg'), l = MG_T[e.getAttribute('data-l')] ? e.getAttribute('data-l') : 'en', T = MG_T[l];
        const dst = key === 'home' ? KEVO : DESTINATIONS.find(x => x.slug === key);
        if (!dst || !MG_ST[key]) { e.remove(); return; }
        const st = test ? { [MG_ST[key][0]]: +test } : await nowByStation(ctx);
        const best = MG_ST[key].map(n => [n, st[n] || 0]).sort((a, b) => b[1] - a[1])[0];
        if (!best || best[1] < 150 || (!test && AM.sunEl(Date.now(), dst.lat, dst.lon) > -8)) { e.remove(); return; }
        const place = key === 'home' ? T.lap : e.getAttribute('data-n') || T.lap, n = Math.round(best[1]);
        const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        e.setInnerContent(`<b>🧲 ${esc((best[1] >= 400 ? T.s : T.a)(place, best[0], n))}</b>`, { html: true });
        e.removeAttribute('hidden'); if (best[1] >= 400) e.setAttribute('data-strong', '1');
      } catch (err) { e.remove(); }
    },
  };
}
