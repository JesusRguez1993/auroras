// Primera frase de las páginas de destino con las cifras de esta noche, escrita en el HTML (la lee Google y
// se ve antes de que cargue la app). Usa /api/summary (caché 15 min), el mismo dato que la portada.
import { DESTINATIONS } from '../tools/destinations.mjs';
import { getData, summary, space, SUMMARY_PART } from './data.js';

// Zona horaria de cada destino, para decir la ventana en hora local.
const TZ = { rovaniemi: 'Europe/Helsinki', levi: 'Europe/Helsinki', 'inari-saariselka': 'Europe/Helsinki', kilpisjarvi: 'Europe/Helsinki',
  abisko: 'Europe/Stockholm', kiruna: 'Europe/Stockholm', lulea: 'Europe/Stockholm', tromso: 'Europe/Oslo', alta: 'Europe/Oslo', lofoten: 'Europe/Oslo',
  'cabo-norte': 'Europe/Oslo', senja: 'Europe/Oslo', svalbard: 'Arctic/Longyearbyen', reikiavik: 'Atlantic/Reykjavik', akureyri: 'Atlantic/Reykjavik',
  fairbanks: 'America/Anchorage', yellowknife: 'America/Edmonton', whitehorse: 'America/Whitehorse', escocia: 'Europe/London', 'islas-feroe': 'Atlantic/Faroe',
  groenlandia: 'America/Nuuk', siberia: 'Asia/Yekaterinburg', tasmania: 'Australia/Hobart', 'nueva-zelanda': 'Pacific/Auckland', ushuaia: 'America/Argentina/Ushuaia' };
const hhmm = (t, tz) => { try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(new Date(t)); } catch { return new Date(t).toISOString().slice(11, 16) + ' UTC'; } };
// veredicto según lo mejor de la noche: 0 mejor duerme · 1 difícil · 2 puede que sí · 3 sí
const vl = p => (p < 10 ? 0 : p < 20 ? 1 : p < 40 ? 2 : 3);
const sk = c => (c == null ? 1 : c < 25 ? 0 : c < 60 ? 1 : 2);
const V = {
  es: { cv: ['Difícil por las nubes', 'habrá actividad, así que si se abre un claro puede haber algo'], v: ['Hoy mejor duerme', 'Difícil, pero no imposible', 'Puede que sí, merece la pena mirar', 'Sí, merece la pena salir'], sky: ['cielo despejado', 'algunas nubes', 'bastantes nubes'],
    why: { cloud: 'habrá actividad, pero las nubes taparán el cielo', light: 'no oscurece lo suficiente', act: 'la actividad solar es demasiado baja' },
    yes: (n, v, a, b, p, k) => `¿Auroras esta noche en ${n}? ${v}: lo mejor, entre las ${a} y las ${b} (hora local), con un ${p} % y ${k}.`,
    no: (n, v, w, now) => `¿Auroras esta noche en ${n}? ${v}: ${w}. Ahora mismo, un ${now} %. Si quieres, activa los avisos y te escribimos si cambia.` },
  en: { cv: ['Tricky because of the clouds', 'there will be activity, so if it clears up there could be something'], v: ['Better get some sleep tonight', 'Unlikely, but not impossible', 'Maybe, worth keeping an eye out', 'Yes, worth going out'], sky: ['clear skies', 'some cloud', 'a lot of cloud'],
    why: { cloud: 'there will be activity, but clouds will cover the sky', light: 'it does not get dark enough', act: 'solar activity is too low' },
    yes: (n, v, a, b, p, k) => `Northern lights in ${n} tonight? ${v}: best between ${a} and ${b} (local time), at ${p}% with ${k}.`,
    no: (n, v, w, now) => `Northern lights in ${n} tonight? ${v}: ${w}. Right now, ${now}%. Turn on alerts and we will tell you if it changes.` },
  fr: { cv: ['Difficile à cause des nuages', 'il y aura de l\'activité : si ça se dégage, il pourrait y avoir quelque chose'], v: ['Ce soir, mieux vaut dormir', 'Difficile, mais pas impossible', 'Peut-être, ça vaut le coup de regarder', 'Oui, ça vaut le coup de sortir'], sky: ['un ciel dégagé', 'quelques nuages', 'beaucoup de nuages'],
    why: { cloud: 'il y aura de l\'activité, mais les nuages couvriront le ciel', light: 'il ne fait pas assez nuit', act: 'l\'activité solaire est trop faible' },
    yes: (n, v, a, b, p, k) => `Des aurores ce soir à ${n} ? ${v} : le mieux entre ${a} et ${b} (heure locale), avec ${p} % et ${k}.`,
    no: (n, v, w, now) => `Des aurores ce soir à ${n} ? ${v} : ${w}. En ce moment, ${now} %. Activez les alertes et on vous prévient si ça change.` },
  it: { cv: ['Difficile per le nuvole', 'ci sarà attività, quindi se si apre il cielo potrebbe esserci qualcosa'], v: ['Stanotte meglio dormire', 'Difficile, ma non impossibile', 'Forse, vale la pena guardare', 'Sì, vale la pena uscire'], sky: ['cielo sereno', 'qualche nuvola', 'parecchie nuvole'],
    why: { cloud: 'ci sarà attività, ma le nuvole copriranno il cielo', light: 'non fa abbastanza buio', act: 'l\'attività solare è troppo bassa' },
    yes: (n, v, a, b, p, k) => `Aurora stanotte a ${n}? ${v}: il meglio tra le ${a} e le ${b} (ora locale), con il ${p}% e ${k}.`,
    no: (n, v, w, now) => `Aurora stanotte a ${n}? ${v}: ${w}. Adesso, ${now}%. Attiva gli avvisi e ti scriviamo se cambia.` },
  de: { cv: ['Schwierig wegen der Wolken', 'es gibt Aktivität, wenn es aufklart, könnte also etwas zu sehen sein'], v: ['Heute lieber schlafen', 'Schwierig, aber nicht unmöglich', 'Vielleicht, Hinschauen lohnt sich', 'Ja, Rausgehen lohnt sich'], sky: ['klarem Himmel', 'einigen Wolken', 'recht vielen Wolken'],
    why: { cloud: 'es gibt Aktivität, aber Wolken verdecken den Himmel', light: 'es wird nicht dunkel genug', act: 'die Sonnenaktivität ist zu gering' },
    yes: (n, v, a, b, p, k) => `Polarlichter heute Nacht in ${n}? ${v}: am besten zwischen ${a} und ${b} Uhr (Ortszeit), mit ${p} % und ${k}.`,
    no: (n, v, w, now) => `Polarlichter heute Nacht in ${n}? ${v}: ${w}. Gerade ${now} %. Aktiviere die Hinweise, dann melden wir uns, wenn es sich ändert.` },
  zh: { cv: ['云比较麻烦', '会有极光活动，如果云散开就可能看到'], v: ['今晚还是睡觉吧', '机会不大，但不是没可能', '也许有，值得留意', '值得出门看'], sky: ['晴朗', '有些云', '云比较多'],
    why: { cloud: '会有活动，但云会遮住天空', light: '天不够黑', act: '太阳活动太弱' },
    yes: (n, v, a, b, p, k) => `今晚在${n}能看到极光吗？${v}：最佳时段 ${a}–${b}（当地时间），概率 ${p}%，${k}。`,
    no: (n, v, w, now) => `今晚在${n}能看到极光吗？${v}：${w}。现在 ${now}%。打开提醒，有变化我们会通知你。` },
};
// título de la pestaña y de Google con la cifra de esta noche
const TT = {
  es: (n, p) => `Auroras en ${n} esta noche: ${p} % · previsión en directo | NowAurora`,
  en: (n, p) => `Northern lights in ${n} tonight: ${p}% · live forecast | NowAurora`,
  fr: (n, p) => `Aurores à ${n} ce soir : ${p} % · prévisions en direct | NowAurora`,
  it: (n, p) => `Aurora a ${n} stanotte: ${p}% · previsioni in tempo reale | NowAurora`,
  de: (n, p) => `Polarlichter in ${n} heute Nacht: ${p} % · Live-Vorhersage | NowAurora`,
  zh: (n, p) => `今晚${n}极光概率 ${p}% · 实时预报 | NowAurora`,
};

async function destData(ctx, e) {
  const slug = e.getAttribute('data-d'), n = e.getAttribute('data-n') || '', l = V[e.getAttribute('data-l')] ? e.getAttribute('data-l') : 'en';
  const i = DESTINATIONS.findIndex(d => d.slug === slug);
  if (i < 0) return null;
  const part = Math.floor(i / SUMMARY_PART);
  const S = await getData(ctx, '/api/summary?p=' + part, 900, () => summary(ctx, part));
  const o = S && S.d && S.d[slug];
  return o && o.now != null ? { slug, n, l, o } : null;
}
export function verdictText(l, n, slug, o) {
  const X = V[l] || V.en, best = Math.max(o.now, o.best ?? 0), lv = vl(best);
  if (lv > 0 && !o.w0 && o.bestT) o = { ...o, w0: o.bestT, w1: o.bestT + 36e5 }; // datos de caché antiguos sin ventana
  if (lv > 0 && o.w0 && o.w1) return X.yes(n, X.v[lv], hhmm(o.w0, TZ[slug]), hhmm(o.w1, TZ[slug]), best, X.sky[sk(o.bcl)]);
  // solo nubes: no mandamos a dormir, puede abrirse un claro
  if (o.why === 'cloud') return X.no(n, X.cv[0], X.cv[1], o.now);
  return X.no(n, X.v[0], X.why[o.why || 'act'], o.now);
}
export function tonightRewriter(ctx) {
  return {
    async element(e) {
      try { const r = await destData(ctx, e); if (r) { e.setInnerContent(verdictText(r.l, r.n, r.slug, r.o)); e.setAttribute('data-p', String(Math.max(r.o.now, r.o.best ?? 0))); } } catch (err) { /* se queda la frase genérica */ }
    },
  };
}
export function titleRewriter(ctx) {
  return {
    async element(e) {
      try { const r = await destData(ctx, e); if (r) e.setInnerContent(TT[r.l](r.n, Math.max(r.o.now, r.o.best ?? 0))); } catch (err) { /* se queda el título fijo */ }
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
