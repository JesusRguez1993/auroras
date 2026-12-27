// Primera frase de las páginas de destino con las cifras de esta noche, escrita en el HTML (la lee Google y
// se ve antes de que cargue la app). Usa /api/summary (caché 15 min), el mismo dato que la portada.
import { DESTINATIONS } from '../tools/destinations.mjs';
import { getData, summary, space, SUMMARY_PART } from './data.js';

import { TZ } from './tz.js';
const hhmm = (t, tz) => { try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(new Date(t)); } catch { return new Date(t).toISOString().slice(11, 16) + ' UTC'; } };
// veredicto según lo mejor de la noche: 0 mejor duerme · 1 difícil · 2 puede que sí · 3 sí
const vl = p => (p < 10 ? 0 : p < 20 ? 1 : p < 40 ? 2 : 3);
const sk = c => (c == null ? 1 : c < 25 ? 0 : c < 60 ? 1 : 2);
const V = {
  es: { cv: ['Difícil por las nubes', 'habrá actividad, así que si se abre un claro puede haber algo'], v: ['Hoy mejor duerme', 'Difícil, pero no imposible', 'Puede que sí, merece la pena mirar', 'Sí, merece la pena salir'], sky: ['cielo despejado', 'algunas nubes', 'bastantes nubes'],
    why: { cloud: 'habrá actividad, pero las nubes taparán el cielo', light: 'no oscurece lo suficiente', act: 'la actividad solar es demasiado baja' },
    yes: (n, v, a, b, p, k, w) => `¿Auroras esta noche en ${n}? ${v}: lo mejor, ${w}, entre las ${a} y las ${b} (hora local), con un ${p} % y ${k}.`,
    no: (n, v, w, now) => `¿Auroras esta noche en ${n}? ${v}: ${w}. Ahora mismo, un ${now} %. Si quieres, activa los avisos y te escribimos si cambia.` },
  en: { cv: ['Tricky because of the clouds', 'there will be activity, so if it clears up there could be something'], v: ['Better get some sleep tonight', 'Unlikely, but not impossible', 'Maybe, worth keeping an eye out', 'Yes, worth going out'], sky: ['clear skies', 'some cloud', 'a lot of cloud'],
    why: { cloud: 'there will be activity, but clouds will cover the sky', light: 'it does not get dark enough', act: 'solar activity is too low' },
    yes: (n, v, a, b, p, k, w) => `Northern lights in ${n} tonight? ${v}: best ${w}, between ${a} and ${b} (local time), at ${p}% with ${k}.`,
    no: (n, v, w, now) => `Northern lights in ${n} tonight? ${v}: ${w}. Right now, ${now}%. Turn on alerts and we will tell you if it changes.` },
  fr: { cv: ['Difficile à cause des nuages', 'il y aura de l\'activité : si ça se dégage, il pourrait y avoir quelque chose'], v: ['Ce soir, mieux vaut dormir', 'Difficile, mais pas impossible', 'Peut-être, ça vaut le coup de regarder', 'Oui, ça vaut le coup de sortir'], sky: ['un ciel dégagé', 'quelques nuages', 'beaucoup de nuages'],
    why: { cloud: 'il y aura de l\'activité, mais les nuages couvriront le ciel', light: 'il ne fait pas assez nuit', act: 'l\'activité solaire est trop faible' },
    yes: (n, v, a, b, p, k, w) => `Des aurores ce soir à ${n} ? ${v} : le mieux ${w}, entre ${a} et ${b} (heure locale), avec ${p} % et ${k}.`,
    no: (n, v, w, now) => `Des aurores ce soir à ${n} ? ${v} : ${w}. En ce moment, ${now} %. Activez les alertes et on vous prévient si ça change.` },
  it: { cv: ['Difficile per le nuvole', 'ci sarà attività, quindi se si apre il cielo potrebbe esserci qualcosa'], v: ['Stanotte meglio dormire', 'Difficile, ma non impossibile', 'Forse, vale la pena guardare', 'Sì, vale la pena uscire'], sky: ['cielo sereno', 'qualche nuvola', 'parecchie nuvole'],
    why: { cloud: 'ci sarà attività, ma le nuvole copriranno il cielo', light: 'non fa abbastanza buio', act: 'l\'attività solare è troppo bassa' },
    yes: (n, v, a, b, p, k, w) => `Aurora stanotte a ${n}? ${v}: il meglio ${w}, tra le ${a} e le ${b} (ora locale), con il ${p}% e ${k}.`,
    no: (n, v, w, now) => `Aurora stanotte a ${n}? ${v}: ${w}. Adesso, ${now}%. Attiva gli avvisi e ti scriviamo se cambia.` },
  de: { cv: ['Schwierig wegen der Wolken', 'es gibt Aktivität, wenn es aufklart, könnte also etwas zu sehen sein'], v: ['Heute lieber schlafen', 'Schwierig, aber nicht unmöglich', 'Vielleicht, Hinschauen lohnt sich', 'Ja, Rausgehen lohnt sich'], sky: ['klarem Himmel', 'einigen Wolken', 'recht vielen Wolken'],
    why: { cloud: 'es gibt Aktivität, aber Wolken verdecken den Himmel', light: 'es wird nicht dunkel genug', act: 'die Sonnenaktivität ist zu gering' },
    yes: (n, v, a, b, p, k, w) => `Polarlichter heute Nacht in ${n}? ${v}: am besten ${w} zwischen ${a} und ${b} Uhr (Ortszeit), mit ${p} % und ${k}.`,
    no: (n, v, w, now) => `Polarlichter heute Nacht in ${n}? ${v}: ${w}. Gerade ${now} %. Aktiviere die Hinweise, dann melden wir uns, wenn es sich ändert.` },
  nl: { cv: ['Lastig door de wolken', 'er is activiteit, dus als het opklaart kan er iets te zien zijn'], v: ['Vannacht kun je beter slapen', 'Lastig, maar niet onmogelijk', 'Misschien, het is de moeite om te kijken', 'Ja, het is de moeite om naar buiten te gaan'], sky: ['heldere lucht', 'wat wolken', 'flink wat wolken'],
    why: { cloud: 'er is activiteit, maar wolken bedekken de lucht', light: 'het wordt niet donker genoeg', act: 'de zonneactiviteit is te laag' },
    yes: (n, v, a, b, p, k, w) => `Noorderlicht vannacht in ${n}? ${v}: het best ${w}, tussen ${a} en ${b} uur (lokale tijd), met ${p} % en ${k}.`,
    no: (n, v, w, now) => `Noorderlicht vannacht in ${n}? ${v}: ${w}. Op dit moment ${now} %. Zet meldingen aan, dan laten we het weten als het verandert.` },
  sv: { cv: ['Svårt på grund av molnen', 'det finns aktivitet, så om det klarnar kan något synas'], v: ['Sov hellre i natt', 'Svårt, men inte omöjligt', 'Kanske, värt att titta', 'Ja, det är värt att gå ut'], sky: ['klar himmel', 'en del moln', 'ganska mycket moln'],
    why: { cloud: 'det finns aktivitet, men moln täcker himlen', light: 'det blir inte tillräckligt mörkt', act: 'solaktiviteten är för låg' },
    yes: (n, v, a, b, p, k, w) => `Norrsken i ${n} i natt? ${v}: bäst ${w}, mellan ${a} och ${b} (lokal tid), med ${p} % och ${k}.`,
    no: (n, v, w, now) => `Norrsken i ${n} i natt? ${v}: ${w}. Just nu ${now} %. Slå på aviseringar så säger vi till om det ändras.` },
  no: { cv: ['Vanskelig på grunn av skyene', 'det er aktivitet, så hvis det klarner kan noe være å se'], v: ['Sov heller i natt', 'Vanskelig, men ikke umulig', 'Kanskje, verdt å se etter', 'Ja, det er verdt å gå ut'], sky: ['klar himmel', 'noen skyer', 'ganske mye skyer'],
    why: { cloud: 'det er aktivitet, men skyer dekker himmelen', light: 'det blir ikke mørkt nok', act: 'solaktiviteten er for lav' },
    yes: (n, v, a, b, p, k, w) => `Nordlys i ${n} i natt? ${v}: best ${w}, mellom ${a} og ${b} (lokal tid), med ${p} % og ${k}.`,
    no: (n, v, w, now) => `Nordlys i ${n} i natt? ${v}: ${w}. Akkurat nå ${now} %. Slå på varsler, så sier vi fra hvis det endrer seg.` },
  fi: { cv: ['Vaikeaa pilvien takia', 'aktiivisuutta on, joten jos selkenee, jotain voi näkyä'], v: ['Nuku mieluummin tänä yönä', 'Vaikeaa, mutta ei mahdotonta', 'Ehkä, kannattaa katsoa', 'Kyllä, kannattaa lähteä ulos'], sky: ['selkeä taivas', 'jonkin verran pilviä', 'melko paljon pilviä'],
    why: { cloud: 'aktiivisuutta on, mutta pilvet peittävät taivaan', light: 'ei tule tarpeeksi pimeää', act: 'auringon aktiivisuus on liian vähäistä' },
    yes: (n, v, a, b, p, k, w) => `Revontulia tänä yönä kohteessa ${n}? ${v}: paras ${w} klo ${a}–${b} (paikallista aikaa), ${p} % ja ${k}.`,
    no: (n, v, w, now) => `Revontulia tänä yönä kohteessa ${n}? ${v}: ${w}. Juuri nyt ${now} %. Laita ilmoitukset päälle, niin kerromme, jos tilanne muuttuu.` },
  ru: { cv: ['Сложно из-за облаков', 'активность есть, так что если прояснится, что-то может быть видно'], v: ['Сегодня лучше поспать', 'Сложно, но не невозможно', 'Возможно, стоит посмотреть', 'Да, стоит выйти'], sky: ['ясное небо', 'немного облаков', 'довольно облачно'],
    why: { cloud: 'активность есть, но облака закрывают небо', light: 'недостаточно темнеет', act: 'солнечная активность слишком слабая' },
    yes: (n, v, a, b, p, k, w) => `Северное сияние сегодня (${n})? ${v}: лучше всего ${w}, с ${a} до ${b} (местное время), ${p} % и ${k}.`,
    no: (n, v, w, now) => `Северное сияние сегодня (${n})? ${v}: ${w}. Сейчас ${now} %. Включите уведомления, и мы сообщим, если что-то изменится.` },
  zh: { cv: ['云比较麻烦', '会有极光活动，如果云散开就可能看到'], v: ['今晚还是睡觉吧', '机会不大，但不是没可能', '也许有，值得留意', '值得出门看'], sky: ['晴朗', '有些云', '云比较多'],
    why: { cloud: '会有活动，但云会遮住天空', light: '天不够黑', act: '太阳活动太弱' },
    yes: (n, v, a, b, p, k, w) => `今晚在${n}能看到极光吗？${v}：最佳时段${w} ${a}–${b}（当地时间），概率 ${p}%，${k}。`,
    no: (n, v, w, now) => `今晚在${n}能看到极光吗？${v}：${w}。现在 ${now}%。打开提醒，有变化我们会通知你。` },
};
// cuándo: día de la semana y si es de noche o ya de madrugada (ventana que empieza entre las 3 y las 12)
const WHEN = {
  es: (d, e, d0) => e ? `la madrugada del ${d0} al ${d}` : `el ${d} por la noche`,
  en: (d, e, d0) => e ? `overnight ${d0} into ${d}` : `${d} night`,
  fr: (d, e, d0) => e ? `dans la nuit de ${d0} à ${d}` : `${d} soir`,
  it: (d, e, d0) => e ? `nella notte tra ${d0} e ${d}` : `${d} sera`,
  de: (d, e, d0) => e ? `in der Nacht von ${d0} auf ${d}` : `${d}abend`,
  nl: (d, e, d0) => e ? `in de nacht van ${d0} op ${d}` : `${d}avond`,
  sv: (d, e, d0) => e ? `natten mellan ${d0} och ${d}` : `${d} kväll`,
  no: (d, e, d0) => e ? `natt til ${d}` : `${d} kveld`,
  fi: (d, e, d0) => e ? `${d}n vastaisena yönä` : `${d}-iltana`,
  ru: (d, e, d0) => { const a = d.replace(/а$/, 'у'); return e ? `в ночь на ${a}` : `${/^вт/.test(d) ? 'во' : 'в'} ${a} вечером`; },
  zh: (d, e, d0) => e ? `${d0}夜里到${d}凌晨` : `${d}晚上`,
};
const LOC = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', it: 'it-IT', de: 'de-DE', nl: 'nl-NL', sv: 'sv-SE', no: 'nb-NO', fi: 'fi-FI', ru: 'ru-RU', zh: 'zh-CN' };
function whenText(l, t, tz) {
  try {
    const h = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: tz }).format(new Date(t)) % 24;
    const early = h >= 3 && h < 12, ref = h < 3 ? t - 4 * 36e5 : t; // de 0 a 3 h sigue siendo «la noche del día anterior»
    const wd = x => new Intl.DateTimeFormat(LOC[l] || 'en-GB', { weekday: 'long', timeZone: tz }).format(new Date(x));
    return (WHEN[l] || WHEN.en)(wd(ref), early, wd(t - 864e5));
  } catch { return ''; }
}
// título de la pestaña y de Google con la cifra de esta noche
const TT = {
  es: (n, p) => `Auroras en ${n} esta noche: ${p} % · previsión en directo | NowAurora`,
  en: (n, p) => `Northern lights in ${n} tonight: ${p}% · live forecast | NowAurora`,
  fr: (n, p) => `Aurores à ${n} ce soir : ${p} % · prévisions en direct | NowAurora`,
  it: (n, p) => `Aurora a ${n} stanotte: ${p}% · previsioni in tempo reale | NowAurora`,
  de: (n, p) => `Polarlichter in ${n} heute Nacht: ${p} % · Live-Vorhersage | NowAurora`,
  nl: (n, p) => `Noorderlicht in ${n} vannacht: ${p} % · live verwachting | NowAurora`,
  sv: (n, p) => `Norrsken i ${n} i natt: ${p} % · prognos i realtid | NowAurora`,
  no: (n, p) => `Nordlys i ${n} i natt: ${p} % · varsel i sanntid | NowAurora`,
  fi: (n, p) => `Revontulet tänä yönä, ${n}: ${p} % · reaaliaikainen ennuste | NowAurora`,
  ru: (n, p) => `Северное сияние сегодня, ${n}: ${p} % · прогноз в реальном времени | NowAurora`,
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
  if (lv > 0 && o.w0 && o.w1) return X.yes(n, X.v[lv], hhmm(o.w0, TZ[slug]), hhmm(o.w1, TZ[slug]), best, X.sky[sk(o.bcl)], whenText(l in V ? l : 'en', o.w0, TZ[slug]));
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

// Páginas «¿auroras esta noche en <estado/provincia>?» (tools/regions-en.mjs): veredicto con el pico de Kp previsto
// para la noche local, frente a la Kp que hace falta en el norte (data-kn) y en la ciudad de referencia (data-k).
const H = (t, tz) => { try { return +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: tz }).format(new Date(t)) % 24; } catch { return new Date(t).getUTCHours(); } };
async function regionData(ctx, e) {
  const k = +e.getAttribute('data-k'), kn = +(e.getAttribute('data-kn') || k), tz = e.getAttribute('data-tz') || 'UTC';
  if (!isFinite(k)) return null;
  const S = await getData(ctx, '/api/space', 180, space), AM = globalThis.AuroraModel, now = Date.now();
  if (!S || !S.kp || !S.kp.length) return null;
  const night = t => { const h = H(t, tz); return h >= 17 || h < 8; };
  // la noche que viene (o la de ahora): las próximas horas oscuras en las 20 h siguientes, cortando al amanecer
  let pk = null, pt = null, started = false;
  // de madrugada (desde las 4) o de día ya no cuenta la noche que acaba: miramos la siguiente
  const h0 = H(now, tz); let t0 = now;
  if (h0 >= 4 && h0 < 17) while (!night(t0) || H(t0, tz) < 17 && H(t0, tz) >= 4) t0 += 36e5;
  for (let t = t0; t < t0 + 20 * 36e5; t += 36e5) {
    if (night(t)) { started = true; const v = AM.kpAt(S, t); if (v != null && (pk == null || v > pk)) { pk = v; pt = t; } }
    else if (started) break;
  }
  const cur = AM.kpAt(S, now);
  if (pk == null) return null;
  const r1 = x => (Math.round(x * 10) / 10).toFixed(1).replace(/\.0$/, '');
  return { k, kn, tz, pk, pt, cur, r1, lv: pk >= k ? 3 : pk >= kn ? 2 : pk >= kn - 1 ? 1 : 0 };
}
const RV = ['Unlikely', 'Unlikely (watch the north)', 'Possible in the north', 'Possible'];
// Frase de esta noche para páginas de estado/país con Kp fijo (data-k, data-kn). data-l elige idioma (por defecto inglés).
const RQ = {
  en: n => `Northern lights in ${n} tonight?`, es: n => `¿Auroras esta noche en ${n}?`, it: n => `Aurora stanotte in ${n}?`,
  fr: n => `Des aurores cette nuit en ${n} ?`, de: n => `Polarlichter heute Nacht in ${n}?`,
  nl: n => `Noorderlicht vannacht in ${n}?`,
};
const RL = {
  en: (n, np, ref, r, w) => [['Unlikely tonight', 'Unlikely, but keep an eye on the north', `Possible in the north${np ? ` (around ${np})` : ''}`, `Yes, it is possible across much of ${n}`][r.lv], `the forecast peaks at Kp ${r.r1(r.pk)}${w ? ` ${w}` : ''}, and ${n} needs about Kp ${r.kn} in the north${ref ? ` and Kp ${r.k} around ${ref}` : ''}.`, r.cur != null ? `Right now, Kp ${r.r1(r.cur)}.` : '', r.lv < 2 ? 'Turn on alerts and we will tell you if it changes.' : 'You also need clear skies and a dark view to the north.'],
  es: (n, np, ref, r, w) => [['Poco probable', 'Poco probable, pero atentos al norte', `Posible en el norte${np ? ` (${np})` : ''}`, `Sí, es posible en buena parte de ${n}`][r.lv], `la previsión llega a Kp ${r.r1(r.pk)}${w ? ` ${w}` : ''}, y hace falta Kp ${r.kn} en el norte${ref ? ` y Kp ${r.k} en ${ref}` : ''}.`, r.cur != null ? `Ahora mismo, Kp ${r.r1(r.cur)}.` : '', r.lv < 2 ? 'Activa un aviso y te diremos si cambia.' : 'Además hace falta cielo despejado y un sitio oscuro mirando al norte.'],
  it: (n, np, ref, r, w) => [['Poco probabile', 'Poco probabile, ma tenete d\'occhio il nord', `Possibile al Nord${np ? ` (${np})` : ''}`, `Sì, è possibile in gran parte d\'${n}`][r.lv], `la previsione arriva a Kp ${r.r1(r.pk)}${w ? ` ${w}` : ''}, e serve Kp ${r.kn} al Nord${ref ? ` e Kp ${r.k} a ${ref}` : ''}.`, r.cur != null ? `In questo momento, Kp ${r.r1(r.cur)}.` : '', r.lv < 2 ? 'Attiva un avviso e ti diremo se cambia.' : 'Serve anche cielo sereno e un posto buio con vista a nord.'],
  fr: (n, np, ref, r, w) => [['Peu probable', 'Peu probable, mais surveillez le nord', `Possible dans le nord${np ? ` (${np})` : ''}`, `Oui, c'est possible dans une grande partie de la ${n}`][r.lv], `la prévision atteint Kp ${r.r1(r.pk)}${w ? ` ${w}` : ''}, et il faut Kp ${r.kn} dans le nord${ref ? ` et Kp ${r.k} à ${ref}` : ''}.`, r.cur != null ? `En ce moment, Kp ${r.r1(r.cur)}.` : '', r.lv < 2 ? 'Activez une alerte et nous vous préviendrons si ça change.' : 'Il faut aussi un ciel dégagé et un lieu sombre face au nord.'],
  de: (n, np, ref, r, w) => [['Unwahrscheinlich', 'Unwahrscheinlich, aber den Norden im Blick behalten', `Möglich im Norden${np ? ` (an ${np})` : ''}`, `Ja, in weiten Teilen ${n === 'Deutschland' ? 'Deutschlands' : n} möglich`][r.lv], `die Vorhersage erreicht Kp ${r.r1(r.pk)}${w ? ` ${w}` : ''}, nötig sind Kp ${r.kn} im Norden${ref ? ` und Kp ${r.k} in ${ref}` : ''}.`, r.cur != null ? `Gerade jetzt: Kp ${r.r1(r.cur)}.` : '', r.lv < 2 ? 'Aktiviere eine Benachrichtigung, dann sagen wir dir, wenn sich etwas ändert.' : 'Außerdem braucht es klaren Himmel und einen dunklen Ort mit Blick nach Norden.'],
  nl: (n, np, ref, r, w) => [['Onwaarschijnlijk', 'Onwaarschijnlijk, maar houd het noorden in de gaten', `Mogelijk in het noorden${np ? ` (${np})` : ''}`, `Ja, mogelijk in een groot deel van ${n}`][r.lv], `de verwachting komt tot Kp ${r.r1(r.pk)}${w ? ` ${w}` : ''}, en in het noorden is Kp ${r.kn} nodig${ref ? ` en rond ${ref} Kp ${r.k}` : ''}.`, r.cur != null ? `Op dit moment Kp ${r.r1(r.cur)}.` : '', r.lv < 2 ? 'Zet een melding aan, dan laten we het weten als het verandert.' : 'Je hebt ook een heldere lucht en een donkere plek met zicht op het noorden nodig.'],
};
const RTT = {
  en: (n, k) => `Northern lights ${n} tonight: Kp ${k} forecast · live | NowAurora`,
  es: (n, k) => `¿Auroras hoy en ${n}? Kp ${k} esta noche · previsión en directo | NowAurora`,
  it: (n, k) => `Aurora boreale ${n} stanotte: Kp ${k} · previsione in diretta | NowAurora`,
  fr: (n, k) => `Aurores boréales ${n} cette nuit : Kp ${k} · prévision en direct | NowAurora`,
  de: (n, k) => `Polarlichter ${n} heute Nacht: Kp ${k} · Live-Vorhersage | NowAurora`,
  nl: (n, k) => `Noorderlicht ${n} vannacht: Kp ${k} · live verwachting | NowAurora`,
};
export function regionRewriter(ctx) {
  return {
    async element(e) {
      try {
        const r = await regionData(ctx, e); if (!r) return;
        const l = RL[e.getAttribute('data-l')] ? e.getAttribute('data-l') : 'en';
        const n = e.getAttribute('data-n') || '', np = e.getAttribute('data-np') || '', ref = e.getAttribute('data-ref') || '', w = whenText(l, r.pt, r.tz);
        const [v, a, c, d] = RL[l](n, np, r.k !== r.kn ? ref : '', r, w);
        e.setInnerContent([`${RQ[l](n)} ${v}${l === 'fr' ? ' :' : ':'} ${a}`, c, d].filter(Boolean).join(' '));
        e.setAttribute('data-lv', String(r.lv));
      } catch (err) { /* se queda la frase fija */ }
    },
  };
}
export function regionTitleRewriter(ctx) {
  return {
    async element(e) {
      try { const r = await regionData(ctx, e); const l = RTT[e.getAttribute('data-l')] ? e.getAttribute('data-l') : 'en'; if (r) e.setInnerContent(RTT[l](e.getAttribute('data-tn') || e.getAttribute('data-n'), r.r1(r.pk))); } catch (err) { /* título fijo */ }
    },
  };
}
export function regionRowRewriter(ctx) {
  return {
    async element(e) {
      try { const r = await regionData(ctx, e); if (r) { e.setInnerContent(RV[r.lv]); e.setAttribute('class', 'rv lv' + r.lv); } } catch (err) { /* «–» */ }
    },
  };
}

const RU_IN = { 'Норвегия': 'в Норвегии', 'Финляндия': 'в Финляндии', 'Швеция': 'в Швеции', 'Исландия': 'в Исландии', 'Канада': 'в Канаде' };
// Páginas por país (Noruega, Finlandia, Suecia, Islandia, Canadá): el mejor destino del país esta noche (data-ds), en los 6 idiomas.
const CQ = {
  es: n => `¿Auroras hoy en ${n}?`, en: n => `Northern lights in ${n} tonight?`, fr: n => `Des aurores ce soir ${n === 'Canada' ? 'au' : 'en'} ${n} ?`,
  it: n => `Aurora stanotte in ${n}?`, de: n => `Polarlichter heute Nacht in ${n}?`, nl: n => `Noorderlicht vannacht in ${n}?`, sv: n => `Norrsken i ${n} i natt?`, no: n => `Nordlys i ${n} i natt?`, fi: n => `Revontulia tänä yönä: ${n}?`, ru: n => `Северное сияние сегодня ${RU_IN[n] || n}?`, zh: n => `今晚${n}能看到极光吗？`,
};
const CBEST = { es: 'El mejor sitio esta noche: ', en: 'Best place tonight: ', fr: 'Meilleur endroit ce soir : ', it: 'Il posto migliore stanotte: ', de: 'Bester Ort heute Nacht: ', nl: 'Beste plek vannacht: ', sv: 'Bästa platsen i natt: ', no: 'Beste sted i natt: ', fi: 'Paras paikka tänä yönä: ', ru: 'Лучшее место сегодня: ', zh: '今晚最佳地点：' };
const CTT = {
  es: (n, p) => `¿Auroras hoy en ${n}? ${p} % esta noche · previsión en directo | NowAurora`,
  en: (n, p) => `Northern lights in ${n} tonight? ${p}% · live forecast | NowAurora`,
  fr: (n, p) => `Aurores ce soir ${n === 'Canada' ? 'au' : 'en'} ${n} ? ${p} % · prévisions en direct | NowAurora`,
  it: (n, p) => `Aurora stanotte in ${n}? ${p}% · previsioni in diretta | NowAurora`,
  de: (n, p) => `Polarlichter heute Nacht in ${n}? ${p} % · Live-Vorhersage | NowAurora`,
  nl: (n, p) => `Noorderlicht vannacht in ${n}? ${p} % · live verwachting | NowAurora`,
  sv: (n, p) => `Norrsken i ${n} i natt? ${p} % · prognos i realtid | NowAurora`,
  no: (n, p) => `Nordlys i ${n} i natt? ${p} % · varsel i sanntid | NowAurora`,
  fi: (n, p) => `Revontulia tänä yönä: ${n}? ${p} % · reaaliaikainen ennuste | NowAurora`,
  ru: (n, p) => `Северное сияние сегодня ${RU_IN[n] || n}? ${p} % · прогноз в реальном времени | NowAurora`,
  zh: (n, p) => `今晚${n}极光概率 ${p}% · 实时预报 | NowAurora`,
};
async function countryData(ctx, e) {
  const l = V[e.getAttribute('data-l')] ? e.getAttribute('data-l') : 'en', ds = (e.getAttribute('data-ds') || '').split(',').filter(Boolean);
  const names = (e.getAttribute('data-dn') || '').split('|');
  let best = null;
  const parts = [...new Set(ds.map(s => Math.floor(DESTINATIONS.findIndex(d => d.slug === s) / SUMMARY_PART)).filter(p => p >= 0))];
  const S = Object.assign({}, ...(await Promise.all(parts.map(p => getData(ctx, '/api/summary?p=' + p, 900, () => summary(ctx, p)).then(x => (x && x.d) || {}).catch(() => ({}))))));
  ds.forEach((s, i) => { const o = S[s]; if (o && o.now != null) { const v = Math.max(o.now, o.best ?? 0); if (!best || v > best.v) best = { s, o, v, dn: names[i] || s }; } });
  return best ? { l, n: e.getAttribute('data-n') || '', ...best } : null;
}
export function countryRewriter(ctx) {
  return {
    async element(e) {
      try {
        const r = await countryData(ctx, e); if (!r) return;
        const body = verdictText(r.l, r.dn, r.s, r.o), i = body.search(/[?？]/);
        e.setInnerContent(`${CQ[r.l](r.n)} ${CBEST[r.l]}${r.dn}. ${i > 0 ? body.slice(i + 1).trim() : body}`);
      } catch (err) { /* frase fija */ }
    },
  };
}
export function countryTitleRewriter(ctx) {
  return { async element(e) { try { const r = await countryData(ctx, e); if (r) e.setInnerContent(CTT[r.l](r.n, r.v)); } catch (err) { /* título fijo */ } } };
}

// Modo tormenta: franja arriba en todas las páginas cuando la Kp de ahora o la prevista en 48 h llega a 6 (G2) o más.
const STZ = { es: 'Europe/Madrid', en: 'Europe/London', fr: 'Europe/Paris', it: 'Europe/Rome', de: 'Europe/Berlin', nl: 'Europe/Amsterdam', sv: 'Europe/Stockholm', no: 'Europe/Oslo', fi: 'Europe/Helsinki', ru: 'Europe/Moscow', zh: 'Asia/Shanghai' };
const SWHERE = {
  es: ['el norte de Europa: Escocia, Escandinavia y el norte de Alemania', 'el Reino Unido, Alemania, los Países Bajos y el norte de Francia', 'gran parte de Europa, también el norte de España y de Italia', 'casi toda Europa, también España e Italia'],
  en: ['Scotland, Ireland, northern England and the north of Germany and the Netherlands', 'most of the UK and Ireland, Germany, the Netherlands and northern France', 'much of Europe, even France, northern Spain and northern Italy', 'almost all of Europe, even Spain and Italy'],
  fr: ['le nord de l\'Europe : Écosse, Scandinavie, nord de l\'Allemagne', 'le Royaume-Uni, l\'Allemagne, les Pays-Bas et le nord de la France', 'une grande partie de l\'Europe, y compris la France', 'presque toute l\'Europe, même le sud de la France'],
  it: ['il Nord Europa: Scozia, Scandinavia, Germania del nord', 'il Regno Unito, la Germania, i Paesi Bassi e il nord della Francia', 'gran parte d\'Europa, anche le Alpi e il Nord Italia', 'quasi tutta l\'Europa, anche il Centro-Sud Italia'],
  de: ['Nordeuropa: Schottland, Skandinavien und die deutsche Küste', 'ganz Norddeutschland, die Niederlande, Großbritannien und Nordfrankreich', 'große Teile Europas, auch Süddeutschland', 'fast ganz Europa, auch Süddeutschland und die Alpen'],
  nl: ['Noord-Europa: Schotland, Scandinavië en het noorden van Nederland en Duitsland', 'heel Nederland, het VK, Duitsland en Noord-Frankrijk', 'een groot deel van Europa, ook België en Frankrijk', 'bijna heel Europa, tot in Spanje en Italië'],
  sv: ['Nordeuropa: Skottland, Norge, Sverige upp till Mälardalen och Finland', 'hela Sverige, Danmark, Storbritannien och norra Tyskland', 'stora delar av Europa, även Tyskland och Frankrike', 'nästan hela Europa, ända till Spanien och Italien'],
  no: ['Nord-Europa: Skottland, Norge opp til Trøndelag, Sverige og Finland', 'hele Norge, Danmark, Storbritannia og Nord-Tyskland', 'store deler av Europa, også Tyskland og Frankrike', 'nesten hele Europa, helt til Spania og Italia'],
  fi: ['Pohjois-Eurooppa: Skotlanti, Norja, Ruotsi ja Suomi Ouluun asti', 'koko Suomi, Tanska, Iso-Britannia ja Pohjois-Saksa', 'suuri osa Eurooppaa, myös Saksa ja Ranska', 'lähes koko Eurooppa, Espanjaa ja Italiaa myöten'],
  ru: ['север Европы и России: Мурманск, Карелия, Архангельск и Санкт-Петербург', 'Москва, Прибалтика, Скандинавия и Великобритания', 'большая часть европейской России, Урал и центр Европы', 'почти вся Европа и европейская Россия, вплоть до юга'],
  zh: ['北欧、苏格兰和德国北部', '英国、德国、荷兰和法国北部', '欧洲大部分地区，包括法国和意大利北部', '几乎整个欧洲'],
};
const SLINK = {
  es: ['/auroras-en-espana/', '¿Se verá desde España?'], en: ['/en/northern-lights-uk/', 'UK and Netherlands: will it be visible?'],
  fr: ['/fr/aurores-boreales-france/', 'Visible en France ?'], it: ['/it/aurora-boreale-italia/', 'Si vedrà in Italia?'],
  de: ['/de/polarlichter-deutschland/', 'Sichtbar in Deutschland?'], nl: ['/nl/noorderlicht-nederland/', 'Te zien in Nederland?'], sv: ['/sv/', 'Se chansen i realtid'], no: ['/no/', 'Se sjansen i sanntid'], fi: ['/fi/', 'Katso reaaliaikainen mahdollisuus'], ru: ['/ru/', 'Смотреть шанс в реальном времени'], zh: ['/zh/', '查看实时概率'],
};
const SMSG = {
  es: (k, w, now, wh) => now ? `Tormenta solar en marcha: Kp ${k} ahora mismo. Podría verse en ${wh}.` : `Aviso de tormenta solar: se espera Kp ${k} ${w}. Podría verse en ${wh}.`,
  en: (k, w, now, wh) => now ? `Solar storm under way: Kp ${k} right now. The aurora could be seen over ${wh}.` : `Solar storm watch: Kp ${k} expected ${w}. The aurora could be seen over ${wh}.`,
  fr: (k, w, now, wh) => now ? `Orage solaire en cours : Kp ${k} en ce moment. Aurores possibles sur ${wh}.` : `Alerte orage solaire : Kp ${k} attendu ${w}. Aurores possibles sur ${wh}.`,
  it: (k, w, now, wh) => now ? `Tempesta solare in corso: Kp ${k} adesso. L'aurora potrebbe vedersi in ${wh}.` : `Allerta tempesta solare: previsto Kp ${k} ${w}. L'aurora potrebbe vedersi in ${wh}.`,
  de: (k, w, now, wh) => now ? `Sonnensturm im Gange: gerade Kp ${k}. Polarlichter möglich über ${wh}.` : `Sonnensturm-Warnung: Kp ${k} erwartet ${w}. Polarlichter möglich über ${wh}.`,
  nl: (k, w, now, wh) => now ? `Zonnestorm bezig: nu Kp ${k}. Noorderlicht mogelijk boven ${wh}.` : `Waarschuwing zonnestorm: Kp ${k} verwacht ${w}. Noorderlicht mogelijk boven ${wh}.`,
  sv: (k, w, now, wh) => now ? `Solstorm pågår: just nu Kp ${k}. Norrsken möjligt över ${wh}.` : `Varning för solstorm: Kp ${k} väntas ${w}. Norrsken möjligt över ${wh}.`,
  no: (k, w, now, wh) => now ? `Solstorm pågår: akkurat nå Kp ${k}. Nordlys mulig over ${wh}.` : `Varsel om solstorm: Kp ${k} ventes ${w}. Nordlys mulig over ${wh}.`,
  fi: (k, w, now, wh) => now ? `Aurinkomyrsky käynnissä: nyt Kp ${k}. Revontulet mahdollisia: ${wh}.` : `Aurinkomyrskyvaroitus: Kp ${k} odotettavissa ${w}. Revontulet mahdollisia: ${wh}.`,
  ru: (k, w, now, wh) => now ? `Идёт солнечная буря: сейчас Kp ${k}. Сияние возможно: ${wh}.` : `Предупреждение о солнечной буре: ожидается Kp ${k} ${w}. Сияние возможно: ${wh}.`,
  zh: (k, w, now, wh) => now ? `太阳风暴进行中：当前 Kp ${k}。${wh}可能看到极光。` : `太阳风暴预警：预计${w} Kp ${k}。${wh}可能看到极光。`,
};
export async function stormData(ctx) {
  const S = await getData(ctx, '/api/space', 180, space), AM = globalThis.AuroraModel, now = Date.now();
  if (!S || !S.kp || !S.kp.length) return null;
  const cur = AM.kpAt(S, now) ?? 0; let pk = 0, pt = now;
  for (let t = now; t < now + 48 * 36e5; t += 36e5) { const v = AM.kpAt(S, t); if (v != null && v > pk) { pk = v; pt = t; } }
  const k = Math.round(Math.max(cur, pk));
  return k >= 6 ? { k, cur: Math.round(cur) >= 6, pt } : null;
}
export function stormRewriter(ctx, test) {
  return {
    async element(e) {
      try {
        const r = test ? { k: Math.min(9, Math.max(6, +test || 7)), cur: false, pt: Date.now() + 20 * 36e5 } : await stormData(ctx); if (!r) { e.remove(); return; }
        const l = SMSG[e.getAttribute('data-storm')] ? e.getAttribute('data-storm') : 'en';
        const wh = SWHERE[l][Math.min(3, r.k - 6)], [href, lab] = SLINK[l];
        const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
        e.setInnerContent(`<b>⚡ ${esc(SMSG[l](r.k, whenText(l, r.pt, STZ[l]), r.cur, wh))}</b> <a href="${href}">${esc(lab)}</a>`, { html: true });
        e.removeAttribute('hidden'); e.setAttribute('data-k', String(r.k));
      } catch (err) { e.remove(); }
    },
  };
}
