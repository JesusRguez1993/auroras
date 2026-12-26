// Tabla «mes a mes» de cada destino: horas de noche oscura, nubes de noche, temperatura nocturna y la opción
// de ver al menos una aurora en 3 o 5 noches. Datos propios calculados al generar: clima medio de NASA POWER
// (tools/climate.json) + el mismo modelo climatológico del planificador (public/planner.js, función pNight).
import CLIMATE from './climate.json' with { type: 'json' };

const DAY = 864e5;
const KPS = [1, .97, .86, .62, .36, .16, .07, .03, .012, .005];
const kpSurv = k => { if (k <= 0) return 1; if (k >= 9) return KPS[9]; const i = Math.floor(k), f = k - i; return KPS[i] * (1 - f) + KPS[i + 1] * f; };
const SEASON = [1, 1.05, 1.15, 1.1, 1, 1, 1, 1, 1.12, 1.15, 1, .95];

// media del mes (noches del 1 al 28, con la Luna que toque) para una temporada fija: la de 2026-2027
function monthStats(d, m) {
  const AM = globalThis.AuroraModel;
  const c = CLIMATE[d.slug]; if (!c) return null;
  const y = d.south ? 2027 : (m >= 7 ? 2026 : 2027), ml = Math.abs(AM.magLat(d.lat, d.lon));
  const act = Math.min(.85, .72 * kpSurv((62 - ml) / 2) * SEASON[d.south ? (m + 6) % 12 : m]) * (ml > 73 ? .7 : 1);
  const clear = Math.max(.04, Math.min(.8, (100 - c.c[m]) / 100 * 1.15));
  let sp = 0, sdark = 0; const ps = [];
  for (let day = 1; day <= 28; day++) {
    const noon = Date.UTC(y, m, day, 12) - d.lon / 15 * 36e5; let dark = 0;
    for (let i = 0; i < 96; i++) dark += AM.dark(AM.sunEl(noon + i * 9e5, d.lat, d.lon)) / 4;
    const moon = AM.moonIllum(noon + 12 * 36e5), p = act * clear * Math.min(1, dark / 5) * (1 - .3 * moon * (dark > 0 ? 1 : 0));
    ps.push(p); sp += p; sdark += dark;
  }
  // al menos una en N noches seguidas, de media sobre todos los días de salida del mes (exponente 0,8 como el planificador)
  const trip = N => { let s = 0, k = 0; for (let i = 0; i + N <= ps.length; i++) { let q = 1; for (let j = 0; j < N; j++) q *= Math.pow(1 - ps[i + j], .8); s += 1 - q; k++; } return s / k; };
  return { m, cloud: c.c[m], temp: c.t[m], dark: sdark / 28, p1: sp / 28, p3: trip(3), p5: trip(5) };
}
export function climRows(d, months) { return months.map(m => monthStats(d, m)).filter(Boolean); }

const pc = x => Math.round(x * 100);
export const CLIM = {
  es: {
    cl:(n,a,b)=>`El mes con menos nubes en ${n} suele ser ${a.m} (${a.v} % de nubosidad media) y el que más ${b.m} (${b.v} %).`, flat:(n,a,b)=>`En ${n} la nubosidad media apenas cambia en toda la temporada (${a}-${b} %): aquí la clave es la previsión de cada noche, no el mes.`, cold:c=>`La noche más fría de media llega en ${c.m}, con unos ${c.v} °C.`, pr:(b3,b5)=>`Con 3 noches, el mejor mes da alrededor de un ${b3.v} % de opciones de ver al menos una aurora (${b3.m}); con 5 noches, un ${b5.v} %.`, low:'Desde aquí solo se ven auroras con tormentas fuertes, que no siguen un calendario: no tiene sentido calcular opciones por mes.',
    h: n => `${n} mes a mes: oscuridad, nubes, frío y probabilidad`,
    intro: n => `Cálculo propio para ${n} con el clima medio de cada mes (nubosidad media y temperatura nocturna de NASA POWER, medias de unos 20 años) y el mismo modelo que usa nuestro planificador. Sirve para elegir fechas, no para saber qué pasará una noche concreta.`,
    th: ['Mes', 'Noche oscura', 'Nubosidad media', 'Temp. noche', 'En 3 noches', 'En 5 noches'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `El mes más despejado de noche en ${n} suele ser ${clr.m} (${clr.v} % de nubes) y el más nublado ${cld.m} (${cld.v} %). La noche más fría de media llega en ${cold.m}, con unos ${cold.v} °C. Con 3 noches, el mejor mes da alrededor de un ${b3.v} % de opciones de ver al menos una aurora (${b3.m}); con 5 noches sube a un ${b5.v} %.${m1 ? ' ' + m1 : ''}`,
    noDark: m => `En ${m} todavía no hay noche oscura suficiente.`,
    note: '«En 3 noches» y «En 5 noches» es la probabilidad de ver al menos una aurora en ese número de noches seguidas, de media en el mes. La previsión real de cada noche está arriba.',
    qN: n => `¿Cuántas noches necesito en ${n} para ver auroras?`,
    aN: (n, b3, b5, best) => `Con el clima medio de ${n}, 3 noches en ${best} dan alrededor de un ${b3} % de opciones de ver al menos una aurora, y 5 noches un ${b5} %. Cuantas más noches, más margen para que coincidan cielo despejado y actividad.`,
  },
  en: {
    cl:(n,a,b)=>`The least cloudy month in ${n} is usually ${a.m} (${a.v}% average cloud cover) and the cloudiest ${b.m} (${b.v}%).`, flat:(n,a,b)=>`In ${n} average cloud cover barely changes over the season (${a}-${b}%): what matters is each night's forecast, not the month.`, cold:c=>`The coldest nights on average come in ${c.m}, around ${c.v} °C.`, pr:(b3,b5)=>`With 3 nights, the best month gives roughly a ${b3.v}% chance of seeing at least one aurora (${b3.m}); with 5 nights, about ${b5.v}%.`, low:'From here the aurora only shows during strong storms, which follow no calendar, so a monthly chance makes no sense.',
    h: n => `${n} month by month: darkness, clouds, cold and chances`,
    intro: n => `Our own calculation for ${n} from each month's average climate (average cloud cover and night-time temperature from NASA POWER, averages over about 20 years) and the same model our trip planner uses. It helps you pick dates; it does not tell you what will happen on a given night.`,
    th: ['Month', 'Dark night', 'Average cloud', 'Night temp.', 'In 3 nights', 'In 5 nights'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `The clearest month at night in ${n} is usually ${clr.m} (${clr.v}% cloud) and the cloudiest ${cld.m} (${cld.v}%). The coldest nights on average come in ${cold.m}, around ${cold.v} °C. With 3 nights, the best month gives roughly a ${b3.v}% chance of seeing at least one aurora (${b3.m}); with 5 nights it rises to about ${b5.v}%.${m1 ? ' ' + m1 : ''}`,
    noDark: m => `In ${m} there is not enough dark night yet.`,
    note: '"In 3 nights" and "In 5 nights" is the chance of seeing at least one aurora over that many nights in a row, averaged over the month. Each night\'s real forecast is at the top of the page.',
    qN: n => `How many nights do I need in ${n} to see the northern lights?`,
    aN: (n, b3, b5, best) => `With ${n}'s average climate, 3 nights in ${best} give roughly a ${b3}% chance of seeing at least one aurora, and 5 nights about ${b5}%. More nights mean more room for a clear sky and activity to line up.`,
  },
  fr: {
    cl:(n,a,b)=>`Le mois le moins nuageux à ${n} est en général ${a.m} (${a.v} % de nébulosité moyenne) et le plus nuageux ${b.m} (${b.v} %).`, flat:(n,a,b)=>`À ${n}, la nébulosité moyenne change à peine sur la saison (${a}-${b} %) : ce qui compte, c'est la prévision de chaque nuit, pas le mois.`, cold:c=>`Les nuits les plus froides arrivent en ${c.m}, autour de ${c.v} °C.`, pr:(b3,b5)=>`Avec 3 nuits, le meilleur mois donne environ ${b3.v} % de chances de voir au moins une aurore (${b3.m}) ; avec 5 nuits, environ ${b5.v} %.`, low:'Ici, les aurores ne se voient que lors de fortes tempêtes, qui ne suivent aucun calendrier : une chance par mois n\'aurait pas de sens.',
    h: n => `${n} mois par mois : obscurité, nuages, froid et chances`,
    intro: n => `Notre propre calcul pour ${n} à partir du climat moyen de chaque mois (nébulosité moyenne et température nocturne de NASA POWER, moyennes sur une vingtaine d’années) et du même modèle que notre planificateur. Il aide à choisir des dates ; il ne dit pas ce qui se passera une nuit donnée.`,
    th: ['Mois', 'Nuit noire', 'Nébulosité moy.', 'Temp. nuit', 'En 3 nuits', 'En 5 nuits'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `Le mois le plus dégagé la nuit à ${n} est en général ${clr.m} (${clr.v} % de nuages) et le plus nuageux ${cld.m} (${cld.v} %). Les nuits les plus froides arrivent en ${cold.m}, autour de ${cold.v} °C. Avec 3 nuits, le meilleur mois donne environ ${b3.v} % de chances de voir au moins une aurore (${b3.m}) ; avec 5 nuits, environ ${b5.v} %.${m1 ? ' ' + m1 : ''}`,
    noDark: m => `En ${m}, il n'y a pas encore assez de nuit noire.`,
    note: '« En 3 nuits » et « En 5 nuits » : probabilité de voir au moins une aurore sur ce nombre de nuits d\'affilée, en moyenne sur le mois. La vraie prévision de chaque nuit est en haut de la page.',
    qN: n => `Combien de nuits faut-il à ${n} pour voir des aurores ?`,
    aN: (n, b3, b5, best) => `Avec le climat moyen de ${n}, 3 nuits en ${best} donnent environ ${b3} % de chances de voir au moins une aurore, et 5 nuits environ ${b5} %. Plus de nuits laissent plus de marge pour que ciel dégagé et activité coïncident.`,
  },
  it: {
    cl:(n,a,b)=>`Il mese meno nuvoloso a ${n} di solito è ${a.m} (${a.v} % di nuvolosità media) e il più nuvoloso ${b.m} (${b.v} %).`, flat:(n,a,b)=>`A ${n} la nuvolosità media cambia appena durante la stagione (${a}-${b} %): conta la previsione di ogni notte, non il mese.`, cold:c=>`Le notti più fredde arrivano a ${c.m}, intorno a ${c.v} °C.`, pr:(b3,b5)=>`Con 3 notti, il mese migliore dà circa il ${b3.v} % di probabilità di vedere almeno un'aurora (${b3.m}); con 5 notti circa il ${b5.v} %.`, low:'Da qui l\'aurora si vede solo con tempeste forti, che non seguono un calendario: una probabilità mensile non avrebbe senso.',
    h: n => `${n} mese per mese: buio, nuvole, freddo e probabilità`,
    intro: n => `Calcolo nostro per ${n} con il clima medio di ogni mese (nuvolosità media e temperatura notturna di NASA POWER, medie di circa 20 anni) e lo stesso modello del nostro pianificatore. Serve a scegliere le date, non a sapere cosa succederà in una notte precisa.`,
    th: ['Mese', 'Notte buia', 'Nuvolosità media', 'Temp. notte', 'In 3 notti', 'In 5 notti'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `Il mese più sereno di notte a ${n} di solito è ${clr.m} (${clr.v} % di nuvole) e il più nuvoloso ${cld.m} (${cld.v} %). Le notti più fredde arrivano a ${cold.m}, intorno a ${cold.v} °C. Con 3 notti, il mese migliore dà circa il ${b3.v} % di probabilità di vedere almeno un'aurora (${b3.m}); con 5 notti circa il ${b5.v} %.${m1 ? ' ' + m1 : ''}`,
    noDark: m => `A ${m} non c'è ancora abbastanza notte buia.`,
    note: '«In 3 notti» e «In 5 notti» è la probabilità di vedere almeno un\'aurora in quel numero di notti di fila, in media nel mese. La previsione reale di ogni notte è in cima alla pagina.',
    qN: n => `Quante notti servono a ${n} per vedere l'aurora?`,
    aN: (n, b3, b5, best) => `Con il clima medio di ${n}, 3 notti a ${best} danno circa il ${b3} % di probabilità di vedere almeno un'aurora, e 5 notti circa il ${b5} %. Più notti lasciano più margine perché cielo sereno e attività coincidano.`,
  },
  de: {
    cl:(n,a,b)=>`Der wolkenärmste Monat in ${n} ist meist der ${a.m} (${a.v} % mittlere Bewölkung), der bewölkteste der ${b.m} (${b.v} %).`, flat:(n,a,b)=>`In ${n} ändert sich die mittlere Bewölkung über die Saison kaum (${a}-${b} %): Entscheidend ist die Vorhersage jeder Nacht, nicht der Monat.`, cold:c=>`Die kältesten Nächte kommen im ${c.m}, mit etwa ${c.v} °C.`, pr:(b3,b5)=>`Mit 3 Nächten bietet der beste Monat rund ${b3.v} % Chance auf mindestens ein Polarlicht (${b3.m}); mit 5 Nächten etwa ${b5.v} %.`, low:'Von hier sieht man Polarlichter nur bei starken Stürmen, die keinem Kalender folgen: Eine Monatschance ergibt keinen Sinn.',
    h: n => `${n} Monat für Monat: Dunkelheit, Wolken, Kälte und Chancen`,
    intro: n => `Eigene Berechnung für ${n} aus dem durchschnittlichen Klima jedes Monats (mittlere Bewölkung und nächtliche Temperatur von NASA POWER, Mittel über etwa 20 Jahre) und demselben Modell wie unser Reiseplaner. Sie hilft bei der Wahl der Reisezeit, sagt aber nicht, was in einer bestimmten Nacht passiert.`,
    th: ['Monat', 'Dunkle Nacht', 'Mittl. Bewölkung', 'Temp. nachts', 'In 3 Nächten', 'In 5 Nächten'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `Der klarste Monat bei Nacht in ${n} ist meist der ${clr.m} (${clr.v} % Wolken), der bewölkteste der ${cld.m} (${cld.v} %). Die kältesten Nächte kommen im ${cold.m}, mit etwa ${cold.v} °C. Mit 3 Nächten bietet der beste Monat rund ${b3.v} % Chance auf mindestens ein Polarlicht (${b3.m}); mit 5 Nächten etwa ${b5.v} %.${m1 ? ' ' + m1 : ''}`,
    noDark: m => `Im ${m} gibt es noch nicht genug dunkle Nacht.`,
    note: '„In 3 Nächten“ und „In 5 Nächten“ ist die Chance, in so vielen Nächten hintereinander mindestens ein Polarlicht zu sehen, gemittelt über den Monat. Die echte Vorhersage jeder Nacht steht oben auf der Seite.',
    qN: n => `Wie viele Nächte brauche ich in ${n} für Polarlichter?`,
    aN: (n, b3, b5, best) => `Mit dem durchschnittlichen Klima von ${n} geben 3 Nächte im ${best} rund ${b3} % Chance auf mindestens ein Polarlicht, 5 Nächte etwa ${b5} %. Mehr Nächte bedeuten mehr Spielraum, bis klarer Himmel und Aktivität zusammenpassen.`,
  },
  nl: {
    cl:(n,a,b)=>`De minst bewolkte maand in ${n} is meestal ${a.m} (${a.v} % gemiddelde bewolking), de meest bewolkte ${b.m} (${b.v} %).`, flat:(n,a,b)=>`In ${n} verandert de gemiddelde bewolking nauwelijks over het seizoen (${a}-${b} %): de verwachting per nacht telt, niet de maand.`, cold:c=>`De koudste nachten vallen in ${c.m}, met ongeveer ${c.v} °C.`, pr:(b3,b5)=>`Met 3 nachten geeft de beste maand zo'n ${b3.v} % kans op minstens één keer noorderlicht (${b3.m}); met 5 nachten ongeveer ${b5.v} %.`, low:'Vanaf hier zie je noorderlicht alleen bij sterke stormen, die geen kalender volgen: een kans per maand heeft geen zin.',
    h: n => `${n} maand voor maand: duisternis, wolken, kou en kansen`,
    intro: n => `Eigen berekening voor ${n} op basis van het gemiddelde klimaat van elke maand (gemiddelde bewolking en nachttemperatuur van NASA POWER, gemiddelde over zo'n 20 jaar) en hetzelfde model als onze reisplanner. Het helpt bij het kiezen van de reisperiode, maar zegt niet wat er in een bepaalde nacht gebeurt.`,
    th: ['Maand', 'Donkere nacht', 'Gem. bewolking', 'Temp. \'s nachts', 'In 3 nachten', 'In 5 nachten'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `De helderste maand 's nachts in ${n} is meestal ${clr.m} (${clr.v} % bewolking), de meest bewolkte ${cld.m} (${cld.v} %). De koudste nachten vallen in ${cold.m}, met ongeveer ${cold.v} °C. Met 3 nachten geeft de beste maand zo'n ${b3.v} % kans op minstens één keer noorderlicht (${b3.m}); met 5 nachten ongeveer ${b5.v} %.${m1 ? ' ' + m1 : ''}`,
    noDark: m => `In ${m} is er nog niet genoeg donkere nacht.`,
    note: '"In 3 nachten" en "In 5 nachten" is de kans om in zoveel nachten achter elkaar minstens één keer noorderlicht te zien, gemiddeld over de maand. De echte verwachting voor elke nacht staat bovenaan de pagina.',
    qN: n => `Hoeveel nachten heb ik nodig voor noorderlicht in ${n}?`,
    aN: (n, b3, b5, best) => `Met het gemiddelde klimaat van ${n} geven 3 nachten in ${best} zo'n ${b3} % kans op minstens één keer noorderlicht, 5 nachten ongeveer ${b5} %. Meer nachten betekent meer speelruimte tot heldere lucht en activiteit samenvallen.`,
  },
  zh: {
    cl:(n,a,b)=>`${n}云最少的月份通常是${a.m}（平均云量 ${a.v}%），最多的是${b.m}（${b.v}%）。`, flat:(n,a,b)=>`${n}整个季节的平均云量变化不大（${a}-${b}%）：关键是每晚的预报，而不是月份。`, cold:c=>`平均最冷的夜晚在${c.m}，约 ${c.v} °C。`, pr:(b3,b5)=>`住 3 晚时，最佳月份（${b3.m}）至少看到一次极光的概率约 ${b3.v}%；住 5 晚约 ${b5.v}%。`, low:'这里只有强烈的地磁暴才能看到极光，而地磁暴不按月份出现，所以按月计算概率没有意义。',
    h: n => `${n}逐月数据：黑夜、云量、气温和概率`,
    intro: n => `这是我们为${n}做的计算，基于每月的平均气候（NASA POWER 约 20 年平均的云量和夜间气温）以及与行程规划器相同的模型。它适合用来选日期，不能告诉你某一晚具体会怎样。`,
    th: ['月份', '黑夜时长', '平均云量', '夜间气温', '3 晚内', '5 晚内'],
    sum: (n, clr, cld, cold, b3, b5, m1) => `${n}夜间最晴朗的通常是${clr.m}（云量 ${clr.v}%），最多云的是${cld.m}（${cld.v}%）。平均最冷的夜晚在${cold.m}，约 ${cold.v} °C。住 3 晚时，最佳月份（${b3.m}）至少看到一次极光的概率约 ${b3.v}%；住 5 晚约 ${b5.v}%。${m1 ? m1 : ''}`,
    noDark: m => `${m}的黑夜还不够长。`,
    note: '「3 晚内」「5 晚内」是连续住这么多晚至少看到一次极光的概率（全月平均）。每晚的实时预报在页面顶部。',
    qN: n => `在${n}需要住几晚才能看到极光？`,
    aN: (n, b3, b5, best) => `按${n}的平均气候，${best}住 3 晚至少看到一次极光的概率约 ${b3}%，住 5 晚约 ${b5}%。住得越久，晴空和极光活动碰上的机会越多。`,
  },
};

// tabla + resumen + pregunta «¿cuántas noches?» para la página del destino
export function climBlock(l, d, n, months, mName, loc, darkH) {
  const T = CLIM[l], rows = climRows(d, months).map(r => ({ ...r, dark: darkH(r.m) })); if (rows.length < 3) return null;
  const nf = x => x.toLocaleString(loc, { maximumFractionDigits: 1 });
  const ok = rows.filter(r => r.dark >= 2), M = r => mName(l, r.m);
  const by = (a, f, s) => [...a].sort((x, y) => s * (f(x) - f(y)))[0];
  const clr = by(ok, r => r.cloud, 1), cld = by(ok, r => r.cloud, -1), cold = by(rows, r => r.temp, 1), b3 = by(ok, r => r.p3, -1), b5 = b3;
  const first = rows.find(r => r.dark < 2);
  const lowAct = b3.p3 < .05;
  const sum = [cld.cloud - clr.cloud <= 4 ? T.flat(n, clr.cloud, cld.cloud) : T.cl(n, { m: M(clr), v: clr.cloud }, { m: M(cld), v: cld.cloud }), T.cold({ m: M(cold), v: nf(cold.temp) }),
    lowAct ? T.low : T.pr({ m: M(b3), v: pc(b3.p3) }, { m: M(b5), v: pc(b5.p5) }), first && !lowAct ? T.noDark(M(first)) : ''].filter(Boolean).join(' ');
  const cell = (v, max) => `<span class="hbar" style="--w:${Math.round(Math.min(1, v / max) * 100)}%"></span>`;
  const table = `<h3>${esc(T.h(n))}</h3><p>${esc(sum)}</p><div class="tscroll"><table class="dk clim"><thead><tr>${(lowAct ? T.th.slice(0, 4) : T.th).map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => {
    const ms = new Date(Date.UTC(2026, r.m, 15)).toLocaleDateString(loc, { month: 'short', timeZone: 'UTC' });
    const dk = r.dark > 0; return `<tr><td>${esc(ms)}</td><td>${dk ? nf(Math.round(r.dark * 10) / 10) + ' h' : '–'}</td><td>${r.cloud} %</td><td>${nf(r.temp)} °C</td>${lowAct ? '' : `<td>${dk ? cell(r.p3, 1) + pc(r.p3) + ' %' : '–'}</td><td>${dk ? cell(r.p5, 1) + pc(r.p5) + ' %' : '–'}</td>`}</tr>`; }).join('')}</tbody></table></div><p class="mute">${esc(T.intro(n))}${lowAct ? '' : ' ' + esc(T.note)}</p>`;
  return { table, faq: lowAct ? null : [T.qN(n), T.aN(n, pc(b3.p3), pc(b3.p5), M(b3))] };
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
