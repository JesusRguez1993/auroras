// Primera frase de las páginas de destino con las cifras de esta noche, escrita en el HTML (la lee Google y
// se ve antes de que cargue la app). Usa /api/summary (caché 15 min), el mismo dato que la portada.
import { DESTINATIONS } from '../tools/destinations.mjs';
import { getData, summary, space, SUMMARY_PART } from './data.js';

const LVL = {
  es: ['casi nulas', 'bajas', 'posibles', 'buenas', 'muy buenas'],
  en: ['almost none', 'low', 'possible', 'good', 'very good'],
  fr: ['quasi nulles', 'faibles', 'possibles', 'bonnes', 'très bonnes'],
  it: ['quasi nulle', 'basse', 'possibili', 'buone', 'ottime'],
  de: ['kaum', 'gering', 'möglich', 'gut', 'sehr gut'],
  zh: ['几乎没有', '较低', '有可能', '不错', '很好'],
};
const lvl = p => (p < 3 ? 0 : p < 10 ? 1 : p < 25 ? 2 : p < 50 ? 3 : 4);
const T = {
  es: (n, now, best, h, v) => `¿Auroras esta noche en ${n}? Posibilidades ${v}: ahora mismo un ${now} %` + (best > now ? `, y lo mejor de la noche, un ${best} %, dentro de unas ${h} h.` : '.'),
  en: (n, now, best, h, v) => `Northern lights in ${n} tonight? Chances are ${v}: ${now}% right now` + (best > now ? `, and the best of the night, ${best}%, in about ${h} h.` : '.'),
  fr: (n, now, best, h, v) => `Des aurores ce soir à ${n} ? Chances ${v} : ${now} % en ce moment` + (best > now ? `, et le meilleur de la nuit, ${best} %, dans environ ${h} h.` : '.'),
  it: (n, now, best, h, v) => `Aurora stanotte a ${n}? Possibilità ${v}: ${now}% adesso` + (best > now ? `, e il meglio della notte, ${best}%, tra circa ${h} h.` : '.'),
  de: (n, now, best, h, v) => `Polarlichter heute Nacht in ${n}? Chancen ${v}: gerade ${now} %` + (best > now ? `, am besten in etwa ${h} Std. mit ${best} %.` : '.'),
  zh: (n, now, best, h, v) => `今晚在${n}能看到极光吗？机会${v}：现在 ${now}%` + (best > now ? `，今晚最佳约 ${h} 小时后，${best}%。` : '。'),
};

export function tonightRewriter(ctx) {
  return {
    async element(e) {
      try {
        const slug = e.getAttribute('data-d'), n = e.getAttribute('data-n') || '', l = T[e.getAttribute('data-l')] ? e.getAttribute('data-l') : 'en';
        const i = DESTINATIONS.findIndex(d => d.slug === slug);
        if (i < 0) return;
        const part = Math.floor(i / SUMMARY_PART);
        const S = await getData(ctx, '/api/summary?p=' + part, 900, () => summary(ctx, part));
        const o = S && S.d && S.d[slug];
        if (!o || o.now == null) return;
        const best = o.best ?? o.now, h = o.bestT ? Math.max(1, Math.round((o.bestT - Date.now()) / 36e5)) : 0;
        e.setInnerContent(T[l](n, o.now, best, h, LVL[l][lvl(Math.max(o.now, best))]));
      } catch (err) { /* si falla, se queda la frase genérica */ }
    },
  };
}

// Portada: el % de cada tarjeta de «Dónde mirar esta noche» y el Kp de ahora, escritos en el HTML
// (los ven los buscadores y la gente antes de que cargue la app; home.js luego reordena con los mejores).
export function homeCardRewriter(ctx) {
  return {
    async element(e) {
      try {
        const slug = e.getAttribute('data-s'), i = DESTINATIONS.findIndex(d => d.slug === slug);
        if (i < 0) return;
        const part = Math.floor(i / SUMMARY_PART), S = await getData(ctx, '/api/summary?p=' + part, 900, () => summary(ctx, part));
        const o = S && S.d && S.d[slug];
        if (!o || o.now == null) return;
        e.setInnerContent(Math.max(o.now, o.best ?? 0) + ' %');
      } catch (err) { /* se queda «Calculando…» */ }
    },
  };
}
export function homeKpRewriter(ctx) {
  return {
    async element(e) {
      try {
        const S = await getData(ctx, '/api/space', 180, space), k = globalThis.AuroraModel.kpAt(S, Date.now());
        if (k != null && isFinite(k)) e.setInnerContent((Math.round(k * 10) / 10).toFixed(1));
      } catch (err) { /* se queda «–» */ }
    },
  };
}
