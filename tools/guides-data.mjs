// Guías con datos propios (27 dic 2026): calendario por destino, efecto equinoccio, historia de tormentas,
// escala G1-G5 y luna 2027. Los números salen de tools/data/kpstats.json (node tools/kpstats.mjs <Kp GFZ>)
// y de tools/climate.json (nubes NASA POWER). De momento en es y en; el resto de idiomas, después.
import fs from 'fs';
const K = JSON.parse(fs.readFileSync(new URL('./data/kpstats.json', import.meta.url), 'utf8'));
const CL = JSON.parse(fs.readFileSync(new URL('./climate.json', import.meta.url), 'utf8'));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const n1 = (l, x) => (Math.round(x * 10) / 10).toLocaleString(l === 'es' ? 'es-ES' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const NM = [7, 8, 9, 10, 11, 0, 1, 2, 3]; // agosto → abril
const MS = { es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
const ML = { es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const NORTH = Object.keys(K.cal).filter(s => !K.cal[s].south);
const SRC_KP = ['GFZ Potsdam: índice Kp definitivo desde 1932 (CC BY 4.0)', 'https://kp.gfz.de/en/data'];
const SRC_KP_EN = ['GFZ Potsdam: definitive Kp index since 1932 (CC BY 4.0)', 'https://kp.gfz.de/en/data'];
const SRC_NASA = ['NASA POWER: nubosidad media mensual', 'https://power.larc.nasa.gov/'];
const SRC_NASA_EN = ['NASA POWER: monthly mean cloud cover', 'https://power.larc.nasa.gov/'];
const SRC_NOAA_G = ['NOAA SWPC: escalas de clima espacial (G1-G5)', 'https://www.swpc.noaa.gov/noaa-scales-explanation'];
const SRC_NOAA_G_EN = ['NOAA SWPC: space weather scales (G1-G5)', 'https://www.swpc.noaa.gov/noaa-scales-explanation'];

// ---------- gráficos SVG sencillos ----------
function bars({ labels, series, colors, max, unit = '', w = 720, h = 260, legend = [], title }) {
  const pl = 34, pb = 26, pt = 14, iw = w - pl - 8, ih = h - pb - pt, n = labels.length, gw = iw / n, bw = Math.max(2, (gw - 4) / series.length);
  const top = max || Math.max(...series.flat()) * 1.1, y = v => pt + ih - v / top * ih, step = top > 40 ? 20 : top > 12 ? 5 : top > 6 ? 2 : 1;
  let g = '';
  for (let v = 0; v <= top; v += step) g += `<line x1="${pl}" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".12"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor" fill-opacity=".6">${v}${unit}</text>`;
  series.forEach((s, si) => s.forEach((v, i) => { g += `<rect x="${pl + i * gw + 2 + si * bw}" y="${y(v)}" width="${bw - 1}" height="${Math.max(0, pt + ih - y(v))}" rx="2" fill="${colors[si]}"><title>${esc(labels[i])}: ${v}${unit}</title></rect>`; }));
  const every = n > 40 ? 10 : 1;
  labels.forEach((t, i) => { if (i % every === 0) g += `<text x="${pl + i * gw + gw / 2}" y="${h - 8}" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity=".7">${esc(t)}</text>`; });
  const lg = legend.length ? `<p class="lgd">${legend.map((t, i) => `<span><i style="background:${colors[i]}"></i>${esc(t)}</span>`).join('')}</p>` : '';
  return `<figure class="chart"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">${g}</svg>${lg}<figcaption>${esc(title)}</figcaption></figure>`;
}
const C1 = '#a5e8cd', C2 = '#6aa8ff', C3 = '#f7b267';

// ---------- 1) calendario ----------
const dlink = s => `{dest:${s}}`;
const calRows = (l, f) => NORTH.map(s => [dlink(s), ...NM.map(m => f(s, m))]);
const clearGood = (s, m) => { const c = CL[s] && CL[s].c; return c ? K.cal[s].nights[1][m] * (1 - c[m] / 100) : null; };
const best = s => NM.reduce((b, m) => (clearGood(s, m) || 0) > (clearGood(s, b) || 0) ? m : b, NM[0]);
const calHead = l => [l === 'es' ? 'Destino' : 'Destination', ...NM.map(m => MS[l][m])];
const CAL = {
  id: 'calendario', dests: NORTH,
  slug: { es: 'calendario-auroras-mes-a-mes', en: 'northern-lights-calendar-month-by-month' },
  es: {
    title: 'Calendario de auroras boreales: 11 destinos mes a mes con 30 años de datos',
    short: 'Calendario de auroras mes a mes',
    desc: 'Cuántas noches al mes hay oscuridad, actividad y cielo despejado en Tromsø, Abisko, Rovaniemi, Reikiavik, Fairbanks y 6 destinos más. Datos de Kp 1996-2025 y nubes de la NASA.',
    lead: 'Hemos cruzado 30 años de índice Kp oficial (1996-2025) con las horas de noche cerrada y las nubes medias de cada destino. El resultado es un calendario para elegir mes: no es una previsión para tu viaje, sino lo que suele pasar.',
    sec: [
      { h: 'Cómo leer este calendario', p: ['Cada cifra es una media de noches al mes. Contamos una noche cuando, con el Sol más de 12° bajo el horizonte, hubo al menos un periodo de 3 horas con el Kp que pide ese sitio. Usamos tres niveles: «posible» (el Kp mínimo del sitio), «buena» (2 puntos más, aurora alta y con movimiento) y «tormenta» (Kp 5 o más).', 'Las nubes van aparte, porque el Kp no sabe si el cielo está tapado. Al final juntamos las dos cosas en una estimación de noches buenas y despejadas.'] },
      { h: 'Horas de noche cerrada', p: ['Lo primero que decide la temporada es la noche: horas con el Sol más de 12° bajo el horizonte el día 15 de cada mes. En Tromsø o Alta no hay noche cerrada de mayo a mediados de agosto. Reikiavik, Fairbanks y Yellowknife empiezan antes y acaban más tarde porque están algo más al sur.'],
        table: { wide: true, head: calHead('es'), rows: calRows('es', (s, m) => K.cal[s].darkH[m] ? n1('es', K.cal[s].darkH[m]) + ' h' : '0') } },
      { h: 'Noches con actividad buena', p: ['Noches con al menos 3 horas de Kp 2 puntos por encima del mínimo del sitio (en casi todos, Kp 3 o más). En pleno invierno la mitad de las noches la tienen. Fíjate en que septiembre-octubre y febrero-marzo están a la altura de diciembre aunque tengan menos horas de noche: es el efecto equinoccio.'],
        table: { wide: true, head: calHead('es'), rows: calRows('es', (s, m) => n1('es', K.cal[s].nights[1][m])) } },
      { h: 'Noches con tormenta (Kp 5 o más)', p: ['Las noches de tormenta son las de auroras por todo el cielo, con colores. Son 2-4 al mes en temporada y suben claramente en septiembre, octubre y marzo.'],
        table: { wide: true, head: calHead('es'), rows: calRows('es', (s, m) => n1('es', K.cal[s].nights[2][m])) } },
      { h: 'Nubes: el factor que más pesa', p: ['Nubosidad media del mes (%, día y noche, NASA POWER 2001-2020). La costa noruega y Reikiavik pasan del 80 % casi todo el invierno. El interior de Laponia mejora en febrero-marzo. Fairbanks y Yellowknife tienen los cielos más despejados de finales de invierno.'],
        table: { wide: true, head: calHead('es'), rows: calRows('es', (s, m) => CL[s] ? CL[s].c[m] + ' %' : '–') } },
      { h: 'Noches buenas y despejadas: la estimación', p: ['Multiplicamos las noches con actividad buena por la parte del mes sin nubes. Es una aproximación (las nubes y la actividad no son del todo independientes y la nubosidad es media de día y noche), pero sirve para comparar destinos y meses.'],
        table: { wide: true, head: calHead('es'), rows: calRows('es', (s, m) => { const v = clearGood(s, m); return v == null ? '–' : n1('es', v); }) },
        after: [`Mejor mes por destino según esta estimación: ${NORTH.map(s => `${dlink(s)} ${ML.es[best(s)]}`).join(', ')}.`] },
      { h: 'Qué nos dicen los datos', ul: ['Marzo es el mejor mes en casi toda Laponia: equinoccio, noches aún largas y menos nubes que en otoño.', 'Fairbanks y Yellowknife ganan a todos en cielo despejado de diciembre a marzo: si las nubes te preocupan, son la apuesta más segura.', 'La costa noruega (Tromsø, Lofoten, Alta) tiene tanta actividad como cualquiera, pero más nubes: ahí moverse en coche para buscar claros cambia el viaje.', 'Septiembre y octubre tienen mucha actividad, pero más nubes y menos horas de noche que el invierno.', 'En el hemisferio sur (Tasmania, Nueva Zelanda, Ushuaia) solo se ven con tormentas fuertes: no tiene sentido un calendario fijo, mira la guía de la {guide:austral}.'] },
      { h: 'Métodos y límites', ul: ['Kp: valores definitivos de 3 horas del GFZ de Potsdam, 1996-2025 (30 años, casi tres ciclos solares).', 'Oscuridad: Sol a más de 12° bajo el horizonte en el centro de cada periodo, calculado para cada destino.', 'Kp necesario: el mismo que usa la previsión de NowAurora, según la latitud magnética actual del sitio, fijo para todo el periodo.', 'Nubes: medias mensuales de NASA POWER, no solo de noche.', 'Es un punto de partida para elegir fechas. La noche del viaje manda la previsión: {planner} y la previsión en directo de cada destino.'] },
    ],
    faq: [['¿Cuál es el mejor mes para ver auroras?', 'Con los datos de 30 años, marzo sale el mejor en casi toda Laponia: mucha actividad por el equinoccio, noches todavía largas y menos nubes. Septiembre y octubre tienen la misma actividad pero más nubes.'], ['¿Cuántas noches de auroras hay al mes?', 'En el norte de Escandinavia, en invierno, unas 15-16 noches al mes tienen actividad buena (Kp 3 o más de noche). Despejadas y con actividad buena, entre 2 y 5 según el destino y el mes.'], ['¿Dónde hay menos nubes?', 'Entre nuestros destinos, Fairbanks y Yellowknife en febrero y marzo (50-60 % de nubosidad media frente al 80 % de la costa noruega).']],
    src: [SRC_KP, SRC_NASA, ['Modelo de NowAurora: cómo calculamos', '/aciertos/#como-calculamos']],
  },
  en: {
    title: 'Northern lights calendar: 11 destinations month by month with 30 years of data',
    short: 'Northern lights calendar by month',
    desc: 'How many nights a month have darkness, activity and clear skies in Tromsø, Abisko, Rovaniemi, Reykjavík, Fairbanks and 6 more. Kp data 1996-2025 and NASA cloud data.',
    lead: 'We crossed 30 years of official Kp (1996-2025) with the hours of proper darkness and average cloud at each destination. The result is a calendar to choose your month: not a forecast for your trip, but what usually happens.',
    sec: [
      { h: 'How to read this calendar', p: ['Each figure is an average number of nights per month. We count a night when, with the Sun more than 12° below the horizon, there was at least one 3-hour period with the Kp that place needs. We use three levels: «possible» (the place\'s minimum Kp), «good» (2 points more, aurora higher and moving) and «storm» (Kp 5 or more).', 'Clouds are counted separately, because Kp does not know if the sky is overcast. At the end we combine both into an estimate of good, clear nights.'] },
      { h: 'Hours of proper darkness', p: ['The season is set first by darkness: hours with the Sun more than 12° below the horizon on the 15th of each month. Tromsø and Alta have no proper night from May to mid-August. Reykjavík, Fairbanks and Yellowknife start earlier and end later because they are a bit further south.'],
        table: { wide: true, head: calHead('en'), rows: calRows('en', (s, m) => K.cal[s].darkH[m] ? n1('en', K.cal[s].darkH[m]) + ' h' : '0') } },
      { h: 'Nights with good activity', p: ['Nights with at least 3 hours of Kp 2 points above the place\'s minimum (Kp 3 or more almost everywhere). In midwinter half the nights have it. Note that September-October and February-March match December despite fewer dark hours: that is the equinox effect.'],
        table: { wide: true, head: calHead('en'), rows: calRows('en', (s, m) => n1('en', K.cal[s].nights[1][m])) } },
      { h: 'Storm nights (Kp 5 or more)', p: ['Storm nights are the sky-wide, colourful ones. There are 2-4 a month in season, clearly more in September, October and March.'],
        table: { wide: true, head: calHead('en'), rows: calRows('en', (s, m) => n1('en', K.cal[s].nights[2][m])) } },
      { h: 'Clouds: the biggest factor', p: ['Average cloud cover for the month (%, day and night, NASA POWER 2001-2020). The Norwegian coast and Reykjavík stay above 80% most of the winter. Inland Lapland improves in February-March. Fairbanks and Yellowknife have the clearest late-winter skies.'],
        table: { wide: true, head: calHead('en'), rows: calRows('en', (s, m) => CL[s] ? CL[s].c[m] + '%' : '–') } },
      { h: 'Good, clear nights: the estimate', p: ['We multiply nights with good activity by the cloud-free share of the month. It is an approximation (clouds and activity are not fully independent and cloud cover is a day-and-night mean), but it works for comparing places and months.'],
        table: { wide: true, head: calHead('en'), rows: calRows('en', (s, m) => { const v = clearGood(s, m); return v == null ? '–' : n1('en', v); }) },
        after: [`Best month per destination on this estimate: ${NORTH.map(s => `${dlink(s)} ${ML.en[best(s)]}`).join(', ')}.`] },
      { h: 'What the data tell us', ul: ['March is the best month across most of Lapland: equinox, still-long nights and fewer clouds than in autumn.', 'Fairbanks and Yellowknife beat everyone on clear skies from December to March: if clouds worry you, they are the safest bet.', 'The Norwegian coast (Tromsø, Lofoten, Alta) has as much activity as anywhere but more cloud: driving to find clear sky makes the trip there.', 'September and October have plenty of activity, but more cloud and fewer dark hours than winter.', 'In the southern hemisphere (Tasmania, New Zealand, Ushuaia) you only see it during strong storms, so a fixed calendar makes no sense: see the {guide:austral} guide.'] },
      { h: 'Methods and limits', ul: ['Kp: GFZ Potsdam definitive 3-hour values, 1996-2025 (30 years, almost three solar cycles).', 'Darkness: Sun more than 12° below the horizon at the middle of each period, computed for each destination.', 'Required Kp: the same one NowAurora\'s forecast uses, from the place\'s current magnetic latitude, fixed for the whole period.', 'Clouds: NASA POWER monthly means, not night-only.', 'It is a starting point to choose dates. On the night itself the forecast rules: the {planner} and each destination\'s live forecast.'] },
    ],
    faq: [['What is the best month to see the northern lights?', 'On 30 years of data, March comes out best across most of Lapland: lots of equinox activity, still-long nights and fewer clouds. September and October have the same activity but more cloud.'], ['How many aurora nights are there per month?', 'In northern Scandinavia in winter, about 15-16 nights a month have good activity (Kp 3 or more at night). Clear and with good activity, between 2 and 5 depending on place and month.'], ['Where are there fewer clouds?', 'Among our destinations, Fairbanks and Yellowknife in February and March (50-60% average cloud versus 80% on the Norwegian coast).']],
    src: [SRC_KP_EN, SRC_NASA_EN, ['NowAurora model: how it works', '/en/accuracy/#method']],
  },
};

// ---------- 2) equinoccio ----------
const EQ = K.eq;
const eqChart = l => bars({ labels: MS[l], series: [EQ.all.pct, EQ.recent.pct], colors: [C2, C1], unit: '%', legend: l === 'es' ? ['1932-2025', '1996-2025'] : ['1932-2025', '1996-2025'], title: l === 'es' ? '% de periodos de 3 horas con Kp 5 o más, por mes' : 'Share of 3-hour periods with Kp 5 or more, by month' });
const eqRatio = (EQ.all.pct[2] + EQ.all.pct[8]) / (EQ.all.pct[5] + EQ.all.pct[11]);
const EQUI = {
  id: 'equinoccio', dests: ['rovaniemi', 'abisko', 'tromso', 'reikiavik'],
  slug: { es: 'efecto-equinoccio-auroras', en: 'equinox-effect-northern-lights' },
  es: {
    title: 'Efecto equinoccio: por qué marzo y septiembre traen más auroras (94 años de datos)',
    short: 'Efecto equinoccio y auroras',
    desc: 'Con el Kp de 1932 a 2025: alrededor de los equinoccios hay casi el doble de tormentas geomagnéticas que en los solsticios. Por qué pasa y cómo aprovecharlo para elegir fechas.',
    lead: `Si miras 94 años de índice Kp mes a mes aparece un patrón muy claro: marzo y septiembre tienen ${n1('es', eqRatio)} veces más periodos de tormenta que junio y diciembre. No es casualidad y tiene nombre: efecto Russell-McPherron.`,
    sec: [
      { h: 'Lo que dicen los datos', p: ['Contamos, mes a mes, qué parte de los periodos de 3 horas tuvo Kp 5 o más (nivel de tormenta G1). En azul, todo el registro desde 1932; en verde, los últimos 30 años.'], html: eqChart('es'),
        after: [`Desde 1932, marzo y septiembre tienen un ${n1('es', EQ.all.pct[2])} % y un ${n1('es', EQ.all.pct[8])} % de periodos de tormenta; junio y diciembre, un ${n1('es', EQ.all.pct[5])} % y un ${n1('es', EQ.all.pct[11])} %. En los últimos 30 años, con ciclos solares más flojos, todo baja, pero el patrón se mantiene: septiembre y octubre van en cabeza.`] },
      { h: 'Por qué pasa', p: ['El campo magnético que trae el viento solar solo «engancha» bien con el de la Tierra cuando apunta hacia el sur (Bz negativo). La inclinación del eje de la Tierra y la de su campo magnético hacen que, cerca de los equinoccios, la geometría favorezca ese enganche durante más horas.', 'Es el efecto Russell-McPherron, descrito en 1973. No hace que el Sol esté más activo: hace que la misma actividad solar produzca más auroras en la Tierra.'] },
      { h: 'Días de tormenta al año, por mes', p: ['Media de días al año con al menos un periodo de Kp 5 o más (1996-2025).'],
        table: { head: [l0('es'), ...['Mar', 'Sep', 'Oct', 'Jun', 'Dic']], rows: [[l0r('es'), ...[2, 8, 9, 5, 11].map(m => n1('es', EQ.recent.daysPerYear[m]))]] } },
      { h: 'Cómo aprovecharlo', ul: ['Si puedes elegir, busca fechas entre mediados de febrero y finales de marzo, o entre mediados de septiembre y finales de octubre.', 'En septiembre las noches son más cortas: en Laponia hay unas 6-8 horas de noche cerrada frente a las 15-18 de diciembre. Compensa con más actividad y menos frío.', 'Marzo combina equinoccio, noches todavía largas y, en el interior de Laponia, menos nubes. En nuestro {guide:calendario} sale como el mejor mes en casi toda Laponia.', 'El equinoccio sube las probabilidades, pero no garantiza nada: la noche del viaje mira la previsión.'] },
    ],
    faq: [['¿Hay más auroras en los equinoccios?', `Sí. Con datos de 1932 a 2025, marzo y septiembre tienen ${n1('es', eqRatio)} veces más periodos de tormenta que junio y diciembre.`], ['¿Cuándo son los equinoccios?', 'Hacia el 20 de marzo y el 22-23 de septiembre. El efecto se nota durante unas semanas alrededor de cada fecha.'], ['¿Merece la pena ir en septiembre?', 'Sí, con matices: hay mucha actividad y hace menos frío, pero las noches son más cortas y en la costa llueve más.']],
    src: [SRC_KP, ['Russell, C. T. y McPherron, R. L. (1973), Semiannual variation of geomagnetic activity', 'https://doi.org/10.1029/JA078i001p00092']],
  },
  en: {
    title: 'The equinox effect: why March and September bring more aurora (94 years of data)',
    short: 'Equinox effect and the aurora',
    desc: 'Using Kp from 1932 to 2025: around the equinoxes there are almost twice as many geomagnetic storms as around the solstices. Why it happens and how to use it to pick dates.',
    lead: `Look at 94 years of Kp month by month and a clear pattern appears: March and September have ${n1('en', eqRatio)} times more storm periods than June and December. It is not chance and it has a name: the Russell-McPherron effect.`,
    sec: [
      { h: 'What the data say', p: ['For each month we counted the share of 3-hour periods with Kp 5 or more (G1 storm level). Blue is the full record since 1932; green, the last 30 years.'], html: eqChart('en'),
        after: [`Since 1932, March and September have ${n1('en', EQ.all.pct[2])}% and ${n1('en', EQ.all.pct[8])}% storm periods; June and December, ${n1('en', EQ.all.pct[5])}% and ${n1('en', EQ.all.pct[11])}%. In the last 30 years, with weaker solar cycles, everything drops, but the pattern holds: September and October lead.`] },
      { h: 'Why it happens', p: ['The magnetic field carried by the solar wind only «couples» well with Earth\'s when it points south (negative Bz). The tilt of Earth\'s axis and of its magnetic field mean that near the equinoxes the geometry favours that coupling for more hours.', 'This is the Russell-McPherron effect, described in 1973. It does not make the Sun more active: it makes the same solar activity produce more aurora on Earth.'] },
      { h: 'Storm days per year, by month', p: ['Average days per year with at least one period of Kp 5 or more (1996-2025).'],
        table: { head: [l0('en'), ...['Mar', 'Sep', 'Oct', 'Jun', 'Dec']], rows: [[l0r('en'), ...[2, 8, 9, 5, 11].map(m => n1('en', EQ.recent.daysPerYear[m]))]] } },
      { h: 'How to use it', ul: ['If you can choose, aim for mid-February to late March, or mid-September to late October.', 'In September nights are shorter: Lapland has about 6-8 hours of proper darkness versus 15-18 in December. More activity and milder weather make up for it.', 'March combines the equinox, still-long nights and, inland in Lapland, fewer clouds. In our {guide:calendario} it comes out as the best month across most of Lapland.', 'The equinox raises the odds but guarantees nothing: on the night, check the forecast.'] },
    ],
    faq: [['Are there more auroras at the equinoxes?', `Yes. On data from 1932 to 2025, March and September have ${n1('en', eqRatio)} times more storm periods than June and December.`], ['When are the equinoxes?', 'Around 20 March and 22-23 September. The effect shows for a few weeks around each date.'], ['Is September worth it?', 'Yes, with caveats: lots of activity and milder weather, but shorter nights and more rain on the coast.']],
    src: [SRC_KP_EN, ['Russell, C. T. and McPherron, R. L. (1973), Semiannual variation of geomagnetic activity', 'https://doi.org/10.1029/JA078i001p00092']],
  },
};
function l0(l) { return l === 'es' ? '' : ''; }
function l0r(l) { return l === 'es' ? 'Días/año' : 'Days/year'; }

// ---------- 3) historia de tormentas ----------
const YRS = Object.keys(K.years).map(Number).filter(y => y <= 2026).sort((a, b) => a - b);
const yrChart = l => bars({ labels: YRS.map(String), series: [YRS.map(y => K.years[y].g1), YRS.map(y => K.years[y].g4 * 5)], colors: [C1, C3], legend: l === 'es' ? ['Días con Kp 5 o más', 'Días con Kp 8 o más (×5 para que se vea)'] : ['Days with Kp 5 or more', 'Days with Kp 8 or more (×5 to make it visible)'], title: l === 'es' ? `Días de tormenta geomagnética por año, 1932-2026 (2026 hasta el ${K.until.slice(8)} dic)` : `Geomagnetic storm days per year, 1932-2026 (2026 up to ${K.until.slice(8)} Dec)`, h: 280 });
const NOTE = { '1989-03-13': ['Apagón de Quebec: 6 millones de personas sin luz durante 9 horas. Auroras hasta Texas y Cuba.', 'Quebec blackout: 6 million people without power for 9 hours. Aurora as far south as Texas and Cuba.'], '2024-05-11': ['La «tormenta de mayo de 2024» (Gannon): auroras vistas en toda España y hasta México.', 'The May 2024 «Gannon» storm: aurora seen across Spain and as far as Mexico.'], '2003-10-29': ['Tormentas de Halloween: fallos de satélites y desvío de vuelos polares.', 'Halloween storms: satellite failures and polar flights rerouted.'], '2003-10-30': ['Segundo día de las tormentas de Halloween.', 'Second day of the Halloween storms.'], '1960-11-13': ['La mayor del registro por Ap diario.', 'The largest in the record by daily Ap.'] };
const fmtD = (l, d) => new Date(d + 'T12:00Z').toLocaleDateString(l === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const kpS = k => { const i = Math.floor(k + 0.01), f = k - i; return f > 0.5 ? `${i + 1}−` : f > 0.2 ? `${i}+` : `${i}`; };
const STORM = {
  id: 'tormentas', dests: ['rovaniemi', 'tromso', 'escocia'],
  slug: { es: 'historia-tormentas-geomagneticas', en: 'geomagnetic-storm-history' },
  es: {
    title: 'Historia de las tormentas geomagnéticas: 94 años de auroras, de 1932 a 2026',
    short: 'Historia de las tormentas geomagnéticas',
    desc: 'Las 20 mayores tormentas geomagnéticas desde 1932 y los días de tormenta de cada año. La de mayo de 2024 es la segunda mayor del registro. Qué esperar en 2027.',
    lead: 'El GFZ alemán guarda el índice Kp cada 3 horas desde 1932. Con esos datos hemos contado los días de tormenta de cada año y ordenado las mayores tormentas. Hay sorpresas: la de mayo de 2024 es la segunda mayor en 94 años, y 2025 tuvo el doble de días de tormenta que 2024.',
    sec: [
      { h: 'Días de tormenta por año', p: ['Las montañas del gráfico son los ciclos solares de unos 11 años. Los picos de tormentas no coinciden exactamente con el máximo de manchas: suelen llegar en los 1-3 años siguientes, cuando el Sol lanza más agujeros coronales y eyecciones hacia la Tierra.'], html: yrChart('es') },
      { h: 'Las 20 mayores tormentas desde 1932', p: ['Ordenadas por el índice Ap medio del día, que mide la actividad de todo el día (el Kp máximo solo dice el pico).'],
        table: { head: ['Fecha', 'Kp máx.', 'Ap del día', 'Qué pasó'], rows: K.top.map(t => [fmtD('es', t.date), kpS(t.max), t.ap, NOTE[t.date] ? NOTE[t.date][0] : '']) } },
      { h: 'El ciclo actual y qué esperar en 2027', p: [`El ciclo solar 25 tuvo su máximo de manchas hacia finales de 2024. Pero en días de tormenta (Kp 5 o más), 2025 tuvo ${K.years[2025].g1}, frente a ${K.years[2024].g1} en 2024, y 2026 lleva ${K.years[2026].g1}. Es lo que suele pasar: la fase de bajada del ciclo trae muchas tormentas.`, 'Para quien viaja en 2027 la conclusión es buena: seguirá habiendo bastantes noches de tormenta, aunque cada año algo menos que en el pico.'] },
      { h: 'Cuánto se ve en cada tormenta', ul: ['Kp 5 (G1): auroras activas en toda Laponia, Islandia y norte de Escocia; a veces en el sur de Escandinavia.', 'Kp 7 (G3): visibles en el norte de Alemania, Países Bajos, Inglaterra y el norte de EE. UU.', 'Kp 9 (G5): como mayo de 2024 u octubre de 2003, hasta el sur de Europa. Lo explicamos en la {guide:escala-g}.'] },
    ],
    faq: [['¿Cuál ha sido la mayor tormenta geomagnética?', 'En el registro de Kp desde 1932, la del 13 de noviembre de 1960 por actividad media del día, seguida por la del 11 de mayo de 2024. Antes de 1932, la mayor conocida es el evento Carrington de 1859.'], ['¿Cuántas tormentas hay al año?', 'En los últimos 30 años, unos 49 días al año con Kp 5 o más, unos 6 con Kp 7 o más y entre 0 y 3 con Kp 9.'], ['¿Habrá muchas auroras en 2027?', 'Sí, aunque algo menos que en 2025. La fase de bajada del ciclo solar suele traer muchas tormentas.']],
    src: [SRC_KP, SRC_NOAA_G],
  },
  en: {
    title: 'Geomagnetic storm history: 94 years of aurora, 1932 to 2026',
    short: 'Geomagnetic storm history',
    desc: 'The 20 biggest geomagnetic storms since 1932 and storm days each year. May 2024 is the second largest on record. What to expect in 2027.',
    lead: 'Germany\'s GFZ has kept the Kp index every 3 hours since 1932. With that data we counted storm days per year and ranked the biggest storms. There are surprises: May 2024 is the second largest in 94 years, and 2025 had twice as many storm days as 2024.',
    sec: [
      { h: 'Storm days per year', p: ['The mountains in the chart are the roughly 11-year solar cycles. Storm peaks do not line up exactly with sunspot maximum: they tend to come 1-3 years later, when the Sun sends more coronal holes and ejections towards Earth.'], html: yrChart('en') },
      { h: 'The 20 biggest storms since 1932', p: ['Ranked by the day\'s mean Ap index, which measures activity across the whole day (max Kp only gives the peak).'],
        table: { head: ['Date', 'Max Kp', 'Daily Ap', 'What happened'], rows: K.top.map(t => [fmtD('en', t.date), kpS(t.max), t.ap, NOTE[t.date] ? NOTE[t.date][1] : '']) } },
      { h: 'The current cycle and what to expect in 2027', p: [`Solar cycle 25 peaked in sunspots around late 2024. But in storm days (Kp 5 or more), 2025 had ${K.years[2025].g1} versus ${K.years[2024].g1} in 2024, and 2026 has ${K.years[2026].g1} so far. That is typical: the declining phase of the cycle brings many storms.`, 'For 2027 travellers that is good news: there will still be plenty of storm nights, though a little fewer each year than at the peak.'] },
      { h: 'How far each storm reaches', ul: ['Kp 5 (G1): active aurora across Lapland, Iceland and northern Scotland; sometimes southern Scandinavia.', 'Kp 7 (G3): visible in northern Germany, the Netherlands, England and the northern US.', 'Kp 9 (G5): like May 2024 or October 2003, down to southern Europe. Explained in the {guide:escala-g}.'] },
    ],
    faq: [['What was the biggest geomagnetic storm?', 'In the Kp record since 1932, 13 November 1960 by mean daily activity, followed by 11 May 2024. Before 1932, the biggest known is the 1859 Carrington event.'], ['How many storms are there per year?', 'Over the last 30 years, about 49 days a year with Kp 5 or more, about 6 with Kp 7 or more and between 0 and 3 with Kp 9.'], ['Will there be lots of aurora in 2027?', 'Yes, though a bit less than in 2025. The declining phase of the solar cycle usually brings many storms.']],
    src: [SRC_KP_EN, SRC_NOAA_G_EN],
  },
};

// ---------- 4) escala G1-G5 ----------
const avg = (f, a = 1996, b = 2025) => { let s = 0; for (let y = a; y <= b; y++) s += f(K.years[y]); return s / (b - a + 1); };
const GROWS = l => [['G1', '5', l === 'es' ? 'Menor' : 'Minor', n1(l, avg(y => y.g1))], ['G2', '6', l === 'es' ? 'Moderada' : 'Moderate', n1(l, avg(y => y.g2))], ['G3', '7', l === 'es' ? 'Fuerte' : 'Strong', n1(l, avg(y => y.g3))], ['G4', '8', l === 'es' ? 'Severa' : 'Severe', n1(l, avg(y => y.g4))], ['G5', '9', l === 'es' ? 'Extrema' : 'Extreme', n1(l, avg(y => y.g5))]];
const GSC = {
  id: 'escala-g', dests: ['escocia', 'rovaniemi'],
  slug: { es: 'escala-g-tormentas-geomagneticas', en: 'g-scale-geomagnetic-storms' },
  es: {
    title: '¿Qué es una tormenta G1, G3 o G5? La escala de tormentas geomagnéticas explicada',
    short: 'Escala G1-G5 de tormentas',
    desc: 'Qué significan G1, G2, G3, G4 y G5, a qué Kp equivale cada una, cuántos días al año hay de cada nivel (datos 1996-2025) y hasta dónde se ven las auroras.',
    lead: 'Cuando las noticias hablan de una «tormenta G4» usan la escala de la NOAA, que va de G1 a G5. Cada nivel equivale a un valor del índice Kp. Aquí tienes qué significa cada uno, cuántas veces pasa y hasta dónde llega la aurora.',
    sec: [
      { h: 'La escala en una tabla', p: ['Días al año con al menos un periodo de 3 horas en ese nivel o más, media 1996-2025 con el Kp del GFZ.'],
        table: { head: ['Nivel', 'Kp', 'Nombre', 'Días/año'], rows: GROWS('es') } },
      { h: 'Hasta dónde se ve cada nivel', ul: ['Por debajo de G1 (Kp 0-4): las auroras normales del óvalo. Se ven casi todas las noches despejadas en Laponia, el norte de Noruega, Islandia, Alaska y el norte de Canadá.', 'G1-G2 (Kp 5-6): aurora activa y alta en esos sitios; empieza a verse en el norte de Escocia, el sur de Escandinavia y la frontera de EE. UU. con Canadá.', 'G3 (Kp 7): Escocia, Irlanda, Dinamarca, el norte de Alemania y Polonia, y estados como Michigan o Minnesota.', 'G4 (Kp 8): Inglaterra, Países Bajos, Alemania, el norte de Francia; en fotos, a veces hasta el norte de España.', 'G5 (Kp 9): como en mayo de 2024: auroras en toda Europa, incluida España, y hasta México.'] },
      { h: 'Qué es el Kp y qué tiene que ver', p: ['El Kp mide cuánto se agita el campo magnético de la Tierra en periodos de 3 horas, de 0 a 9. La NOAA usa la parte alta de la escala para avisar de tormentas: G1 empieza en Kp 5. Lo explicamos a fondo en la {guide:kp}.'] },
      { h: 'Una G alta no garantiza verla', ul: ['Las nubes mandan: con el cielo tapado no verás nada, sea G1 o G5.', 'Las previsiones de tormenta fallan a menudo en la hora y la intensidad: la llegada de una eyección solar puede adelantarse o retrasarse muchas horas.', 'Por eso nuestro % de cada hora junta la actividad con las nubes, la oscuridad y la luna, y te avisamos si sube.'] },
    ],
    faq: [['¿Qué es una tormenta G1?', 'Es el nivel más bajo de tormenta geomagnética, con Kp 5. En los últimos 30 años ha habido unos 49 días al año con al menos G1.'], ['¿Una tormenta geomagnética es peligrosa?', 'Para las personas en tierra, no. Las fuertes (G4-G5) pueden afectar a satélites, GPS, redes eléctricas y comunicaciones de radio.'], ['¿Con una G3 veré auroras en España?', 'Normalmente no. Con G4 a veces salen en fotos en el norte; a simple vista, solo con G5 como la de mayo de 2024. Mira la página de auroras en España.']],
    src: [SRC_NOAA_G, SRC_KP],
  },
  en: {
    title: 'What is a G1, G3 or G5 storm? The geomagnetic storm scale explained',
    short: 'G1-G5 storm scale',
    desc: 'What G1, G2, G3, G4 and G5 mean, which Kp each matches, how many days a year reach each level (1996-2025 data) and how far south the aurora shows.',
    lead: 'When the news talks about a «G4 storm» it is using NOAA\'s scale, from G1 to G5. Each level matches a Kp value. Here is what each one means, how often it happens and how far the aurora reaches.',
    sec: [
      { h: 'The scale in one table', p: ['Days per year with at least one 3-hour period at that level or above, 1996-2025 mean using GFZ Kp.'],
        table: { head: ['Level', 'Kp', 'Name', 'Days/year'], rows: GROWS('en') } },
      { h: 'How far each level reaches', ul: ['Below G1 (Kp 0-4): the normal oval aurora. Seen on almost every clear night in Lapland, northern Norway, Iceland, Alaska and northern Canada.', 'G1-G2 (Kp 5-6): active, high aurora there; it starts to show in northern Scotland, southern Scandinavia and along the US-Canada border.', 'G3 (Kp 7): Scotland, Ireland, Denmark, northern Germany and Poland, and states like Michigan or Minnesota.', 'G4 (Kp 8): England, the Netherlands, Germany, northern France; in photos sometimes as far as northern Spain.', 'G5 (Kp 9): like May 2024: aurora all over Europe and down to Mexico.'] },
      { h: 'What Kp is and how it relates', p: ['Kp measures how much Earth\'s magnetic field is disturbed in 3-hour periods, from 0 to 9. NOAA uses the top of the scale for storm warnings: G1 starts at Kp 5. Full explanation in the {guide:kp}.'] },
      { h: 'A high G does not guarantee you will see it', ul: ['Clouds rule: under an overcast sky you see nothing, G1 or G5.', 'Storm forecasts often miss the timing and strength: a solar ejection can arrive many hours early or late.', 'That is why our hourly % combines activity with clouds, darkness and the Moon, and we alert you when it rises.'] },
    ],
    faq: [['What is a G1 storm?', 'The lowest geomagnetic storm level, Kp 5. Over the last 30 years there have been about 49 days a year with at least G1.'], ['Is a geomagnetic storm dangerous?', 'Not for people on the ground. Strong ones (G4-G5) can affect satellites, GPS, power grids and radio.'], ['Will a G3 let me see aurora in England?', 'Often yes in Scotland and northern England with dark, clear skies; further south you usually need G4. See our UK page.']],
    src: [SRC_NOAA_G_EN, SRC_KP_EN],
  },
};

// ---------- 5) luna 2027 ----------
const MO = K.moon2027, D0 = Date.UTC(2027, 0, 1);
const dOf = i => new Date(D0 + i * 864e5);
const moonMonths = () => { const out = []; for (let m = 0; m < 12; m++) { const idx = MO.map((v, i) => [v, i]).filter(([, i]) => dOf(i).getUTCMonth() === m); const full = idx.reduce((a, b) => b[0] > a[0] ? b : a), nw = idx.reduce((a, b) => b[0] < a[0] ? b : a); const dark = idx.filter(([v]) => v < 25).map(([, i]) => i); out.push({ m, full: full[1], nw: nw[1], dark }); } return out; };
const ranges = (l, arr) => { const r = []; let s = null, p = null; for (const i of arr) { if (s == null) s = p = i; else if (i === p + 1) p = i; else { r.push([s, p]); s = p = i; } } if (s != null) r.push([s, p]); return r.map(([a, b]) => a === b ? dOf(a).getUTCDate() : `${dOf(a).getUTCDate()}-${dOf(b).getUTCDate()}`).join(', '); };
const dd = (l, i) => dOf(i).toLocaleDateString(l === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const moonRows = l => moonMonths().filter(x => [0, 1, 2, 3, 7, 8, 9, 10, 11].includes(x.m)).map(x => [ML[l][x.m][0].toUpperCase() + ML[l][x.m].slice(1), dd(l, x.nw), dd(l, x.full), ranges(l, x.dark)]);
const MOON = {
  id: 'luna', dests: ['abisko', 'rovaniemi', 'tromso'],
  slug: { es: 'luna-llena-y-auroras-2027', en: 'full-moon-northern-lights-2027' },
  es: {
    title: 'Luna llena y auroras: calendario lunar de 2027 para elegir fechas',
    short: 'Luna llena y auroras (2027)',
    desc: 'Lunas nuevas y llenas de 2027 y las noches con poca luna de cada mes de temporada. Cuánto molesta la luna llena a las auroras y cuándo no importa.',
    lead: 'La luna llena no impide ver auroras, pero apaga las débiles y quita contraste a las fotos. Si puedes elegir fechas, la semana alrededor de la luna nueva es la mejor. Aquí tienes el calendario de 2027.',
    sec: [
      { h: 'Calendario lunar de la temporada 2027', p: ['Fechas en hora UTC (pueden variar un día según el huso). «Noches con poca luna» son las que tienen menos del 25 % del disco iluminado.'],
        table: { head: ['Mes', 'Luna nueva', 'Luna llena', 'Noches con poca luna'], rows: moonRows('es') } },
      { h: 'Cuánto molesta la luna', ul: ['Luna nueva o creciente fina: el cielo más oscuro. Se ven hasta las auroras más débiles.', 'Media luna: molesta poco si la aurora es moderada o fuerte.', 'Luna llena: las auroras débiles (Kp bajo, lejos del óvalo) desaparecen; las fuertes se siguen viendo bien y la luna ilumina el paisaje en las fotos.', 'En nuestro % de cada hora, la luna por encima del 75 % baja la probabilidad, sobre todo si la actividad es justa.'] },
      { h: 'Cuándo importa más y cuándo menos', ul: ['Ojo en diciembre y enero muy al norte (Tromsø, Alta, Svalbard): la luna llena va alta y puede pasar días sin ponerse. Es cuando más molesta.', 'En cambio, cerca de la luna nueva hay varias noches seguidas sin luna en todo el cielo.', 'Si la luna sale tarde o se pone pronto, tienes horas oscuras igual: mira a qué hora está alta.', 'Con tormentas (Kp 5 o más) la luna casi da igual.'] },
      { h: 'Cómo elegir fechas con la luna', p: ['Junta la luna con el resto: en marzo, la luna nueva cae el 8; en septiembre, el 1 y el 30, en pleno efecto equinoccio. Nuestro {planner} ya tiene en cuenta la luna para cada noche, y cada destino muestra las próximas 3 semanas con la fase de la luna.'] },
    ],
    faq: [['¿Se ven auroras con luna llena?', 'Sí, si son moderadas o fuertes. Las débiles se pierden. Para fotos, la luna llena incluso ayuda a ver el paisaje.'], ['¿Cuándo es la luna nueva en marzo de 2027?', `El ${dd('es', moonMonths()[2].nw)} (hora UTC).`], ['¿Merece la pena ir con luna llena?', 'Si solo puedes esas fechas, sí: en Laponia la mayoría de auroras se siguen viendo. Si puedes elegir, mejor la semana de luna nueva.']],
    src: [['Fases calculadas con el modelo astronómico de NowAurora (iluminación de la luna)', '/aciertos/#como-calculamos']],
  },
  en: {
    title: 'Full moon and the northern lights: 2027 moon calendar to choose dates',
    short: 'Full moon and the aurora (2027)',
    desc: 'New and full moons in 2027 and the low-moon nights of each season month. How much a full moon spoils the aurora and when it does not matter.',
    lead: 'A full moon does not stop you seeing the aurora, but it washes out faint displays and flattens photos. If you can choose dates, the week around new moon is best. Here is the 2027 calendar.',
    sec: [
      { h: '2027 season moon calendar', p: ['Dates in UTC (may shift a day with your time zone). «Low-moon nights» are those with under 25% of the disc lit.'],
        table: { head: ['Month', 'New moon', 'Full moon', 'Low-moon nights'], rows: moonRows('en') } },
      { h: 'How much the Moon gets in the way', ul: ['New or thin crescent moon: the darkest sky. Even the faintest aurora shows.', 'Half moon: little impact on moderate or strong aurora.', 'Full moon: faint aurora (low Kp, far from the oval) disappears; strong displays still look good and moonlight lights the landscape in photos.', 'In our hourly %, a moon above 75% lowers the chance, especially when activity is borderline.'] },
      { h: 'When it matters more and when less', ul: ['Careful in December and January far north (Tromsø, Alta, Svalbard): the full moon rides high and may not set for days. That is when it hurts most.', 'Around new moon, on the other hand, you get several nights in a row with no moon at all.', 'If the Moon rises late or sets early you still get dark hours: check when it is high.', 'In storms (Kp 5 or more) the Moon hardly matters.'] },
      { h: 'Choosing dates with the Moon', p: ['Combine the Moon with everything else: in March 2027 new moon falls on the 8th; in September, on the 1st and the 30th, right in the equinox window. Our {planner} already accounts for the Moon each night, and every destination shows the next 3 weeks with the moon phase.'] },
    ],
    faq: [['Can you see the aurora with a full moon?', 'Yes, if it is moderate or strong. Faint displays get lost. For photos, a full moon even helps show the landscape.'], ['When is the new moon in March 2027?', `On ${dd('en', moonMonths()[2].nw)} (UTC).`], ['Is it worth going at full moon?', 'If those are your only dates, yes: in Lapland most auroras still show. If you can choose, go for new-moon week.']],
    src: [['Phases computed with NowAurora\'s astronomy model (moon illumination)', '/en/accuracy/#method']],
  },
};

export const GUIDES_DATA = [CAL, EQUI, STORM, GSC, MOON];
