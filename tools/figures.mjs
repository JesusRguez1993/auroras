// Esquemas explicativos de las guías (hechos a mano, sin IA). Cada uno devuelve un <figure> en el idioma pedido.
//   kpmap   mapa de Europa con hasta dónde llega la aurora con cada Kp (public/img/esquemas/kp-europa.svg,
//           generado con /tmp/geo/kpmap.mjs a partir del mismo umbral que kpNeed en tools/build.mjs)
//   horizon de perfil: por qué desde el sur la aurora se ve baja y roja
//   hours   a qué hora de la noche suele haber más actividad
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const TX = {
  es: {
    kpAlt: 'Mapa de Europa con las líneas hasta donde se puede ver la aurora con Kp 1, 3, 5, 7 y 9',
    kpCap: 'Hasta dónde se puede ver la aurora con cada Kp, baja sobre el horizonte norte. Al norte de cada línea, más alta y más brillante. Al sur de Kp 9 solo con tormentas extremas, como en mayo de 2024.',
    hzA: ['Laponia', 'encima de ti'], hzB: ['Escocia', 'baja, hacia el norte'], hzC: ['España', 'solo asoma el rojo'], hzN: 'Norte', km: 'km de altura',
    hzCap: 'La aurora brilla entre 100 y 300 km de altura. Cuanto más al sur estás, más baja la ves, y la curva de la Tierra tapa la parte verde: por eso desde España solo se ve la parte alta, roja.',
    hrT: 'Actividad típica', hrPeak: 'Lo más probable: 22-01 h', hrCap: 'Actividad típica de la aurora según la hora local (orientativo). El pico suele llegar cerca de la medianoche magnética, entre las 22 y la 1. Con una tormenta fuerte puede empezar nada más anochecer.',
  },
  en: {
    kpAlt: 'Map of Europe with lines showing how far south the aurora can be seen at Kp 1, 3, 5, 7 and 9',
    kpCap: 'How far south the aurora can be seen at each Kp, low over the northern horizon. North of each line it sits higher and brighter. South of the Kp 9 line only in extreme storms, like May 2024.',
    hzA: ['Lapland', 'overhead'], hzB: ['Scotland', 'low in the north'], hzC: ['Spain', 'only the red top'], hzN: 'North', km: 'km up',
    hzCap: 'The aurora glows between 100 and 300 km up. The further south you are, the lower it sits, and the curve of the Earth hides the green part: that is why from Spain you only see the red top.',
    hrT: 'Typical activity', hrPeak: 'Most likely: 10 pm-1 am', hrCap: 'Typical aurora activity by local time (a rough guide). The peak usually comes around magnetic midnight, between 10 pm and 1 am. A strong storm can start right after dark.',
  },
  fr: {
    kpAlt: 'Carte de l\'Europe avec les lignes jusqu\'où l\'aurore est visible avec Kp 1, 3, 5, 7 et 9',
    kpCap: 'Jusqu\'où l\'aurore est visible avec chaque Kp, basse sur l\'horizon nord. Au nord de chaque ligne, plus haute et plus brillante. Au sud de Kp 9, seulement lors d\'orages extrêmes, comme en mai 2024.',
    hzA: ['Laponie', 'au-dessus de vous'], hzB: ['Écosse', 'basse, vers le nord'], hzC: ['Espagne', 'seul le rouge dépasse'], hzN: 'Nord', km: 'km d\'altitude',
    hzCap: 'L\'aurore brille entre 100 et 300 km d\'altitude. Plus vous êtes au sud, plus elle est basse, et la courbure de la Terre cache le vert : voilà pourquoi, depuis le sud, on ne voit que le haut, rouge.',
    hrT: 'Activité typique', hrPeak: 'Le plus probable : 22 h-1 h', hrCap: 'Activité typique de l\'aurore selon l\'heure locale (indicatif). Le pic arrive souvent vers minuit magnétique, entre 22 h et 1 h. Un orage fort peut commencer dès la nuit tombée.',
  },
  it: {
    kpAlt: 'Mappa dell\'Europa con le linee fin dove si può vedere l\'aurora con Kp 1, 3, 5, 7 e 9',
    kpCap: 'Fin dove si può vedere l\'aurora con ogni Kp, bassa sull\'orizzonte nord. A nord di ogni linea, più alta e più luminosa. A sud di Kp 9 solo con tempeste estreme, come a maggio 2024.',
    hzA: ['Lapponia', 'sopra di te'], hzB: ['Scozia', 'bassa, verso nord'], hzC: ['Spagna', 'si vede solo il rosso'], hzN: 'Nord', km: 'km di altezza',
    hzCap: 'L\'aurora brilla tra 100 e 300 km di altezza. Più sei a sud, più la vedi bassa, e la curvatura della Terra nasconde il verde: per questo da sud si vede solo la parte alta, rossa.',
    hrT: 'Attività tipica', hrPeak: 'Più probabile: 22-01', hrCap: 'Attività tipica dell\'aurora secondo l\'ora locale (indicativa). Il picco arriva di solito intorno alla mezzanotte magnetica, tra le 22 e l\'1. Con una tempesta forte può iniziare appena fa buio.',
  },
  de: {
    kpAlt: 'Europakarte mit Linien, bis wohin Polarlichter bei Kp 1, 3, 5, 7 und 9 sichtbar sind',
    kpCap: 'Bis wohin Polarlichter bei jedem Kp sichtbar sind, tief am Nordhorizont. Nördlich jeder Linie stehen sie höher und heller. Südlich von Kp 9 nur bei extremen Stürmen wie im Mai 2024.',
    hzA: ['Lappland', 'über dir'], hzB: ['Schottland', 'tief im Norden'], hzC: ['Spanien', 'nur das Rot'], hzN: 'Norden', km: 'km Höhe',
    hzCap: 'Polarlichter leuchten in 100 bis 300 km Höhe. Je weiter südlich du bist, desto tiefer stehen sie, und die Erdkrümmung verdeckt das Grün: Darum sieht man im Süden nur den oberen, roten Teil.',
    hrT: 'Typische Aktivität', hrPeak: 'Am wahrscheinlichsten: 22-1 Uhr', hrCap: 'Typische Polarlicht-Aktivität nach Ortszeit (Richtwert). Der Höhepunkt kommt meist um die magnetische Mitternacht, zwischen 22 und 1 Uhr. Ein starker Sturm kann gleich nach Einbruch der Dunkelheit beginnen.',
  },
  zh: {
    kpAlt: '欧洲地图：Kp 1、3、5、7、9 时极光可见的南界',
    kpCap: '各 Kp 值下极光可见的南界（低悬在北方地平线上）。线以北，极光更高更亮。Kp 9 线以南只有在极端风暴时才能看到，例如 2024 年 5 月。',
    hzA: ['拉普兰', '头顶'], hzB: ['苏格兰', '北方低空'], hzC: ['西班牙', '只露出红色'], hzN: '北', km: '公里高度',
    hzCap: '极光在 100 到 300 公里高空发光。越往南，看到的位置越低，地球曲率会挡住绿色部分：所以在南方只能看到上方的红色。',
    hrT: '典型活动', hrPeak: '最可能：22-01 点', hrCap: '按当地时间的典型极光活动（仅供参考）。高峰通常在磁午夜前后，22 点到 1 点之间。强风暴时天一黑就可能开始。',
  },
};
const T = l => TX[l] || TX.en;

export function kpmap(l) {
  const t = T(l);
  return `<figure class="fig"><img src="/img/esquemas/kp-europa.svg" width="900" height="760" alt="${esc(t.kpAlt)}" loading="lazy"><figcaption>${esc(t.kpCap)}</figcaption></figure>`;
}

// Perfil: Tierra curva (círculo grande), cortina de aurora a la derecha (norte), tres observadores.
export function horizon(l) {
  const t = T(l), cx = 400, cy = 1185, R = 1000, k = 0.55; // k = px por km
  const ys = x => cy - Math.sqrt(R * R - (x - cx) ** 2);
  const ax = 660, ay = ys(ax), g0 = ay - 100 * k, g1 = ay - 200 * k, r1 = ay - 300 * k;
  const obs = [[140, t.hzC, '#ff6b81', r1 + 25], [470, t.hzB, '#ffe628', g1 - 5], [ax, t.hzA, '#3cf0c8', null]];
  const arc = `M0,${ys(0).toFixed(1)} A${R},${R} 0 0 1 800,${ys(800).toFixed(1)} L800,300 L0,300 Z`;
  const ppl = obs.map(([x, [n, s], c, ty]) => {
    const y = ys(x);
    const line = ty == null ? `<path d="M${x},${y - 14} L${x},${g0 + 8}" stroke="${c}" stroke-width="2" stroke-dasharray="5 5" marker-end="url(#ar)"/>`
      : `<path d="M${x},${y - 14} L${ax - 18},${ty}" stroke="${c}" stroke-width="2" stroke-dasharray="5 5"/>`;
    return `${line}<circle cx="${x}" cy="${y - 8}" r="6" fill="${c}"/><text x="${x}" y="${y + 24}" text-anchor="middle" font-size="16" font-weight="700" fill="#e8eefc">${esc(n)}</text><text x="${x}" y="${y + 44}" text-anchor="middle" font-size="14" fill="#9fb0cf">${esc(s)}</text>`;
  }).join('');
  return `<figure class="fig"><svg viewBox="0 0 800 300" role="img" aria-label="${esc(t.hzCap)}" font-family="Inter,system-ui,sans-serif">
<defs><linearGradient id="au" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2bd68c" stop-opacity=".95"/><stop offset=".5" stop-color="#2bd68c" stop-opacity=".7"/><stop offset=".62" stop-color="#ff4d6d" stop-opacity=".7"/><stop offset="1" stop-color="#ff4d6d" stop-opacity=".1"/></linearGradient>
<marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#3cf0c8"/></marker></defs>
<rect width="800" height="300" rx="18" fill="#071021"/>
<rect x="${ax - 18}" y="${r1}" width="36" height="${g0 - r1}" rx="10" fill="url(#au)"/>
${[100, 200, 300].map(h => `<text x="${ax + 28}" y="${(ay - h * k + 5).toFixed(1)}" font-size="13" fill="#9fb0cf">${h}</text>`).join('')}<text x="${ax + 28}" y="${(r1 - 14).toFixed(1)}" font-size="12" fill="#6b7891">${esc(t.km)}</text>
<path d="${arc}" fill="#1a2a47" stroke="#2c4066"/>
${ppl}
<text x="780" y="288" text-anchor="end" font-size="15" font-weight="700" fill="#9fb0cf">${esc(t.hzN)} →</text>
</svg><figcaption>${esc(t.hzCap)}</figcaption></figure>`;
}

// Curva de actividad típica de 16 h a 8 h (hora local): gaussiana centrada a las 23:30 sobre una base baja.
export function hours(l) {
  const t = T(l), x0 = 40, x1 = 760, yb = 170, top = 50, h0 = 16, h1 = 32;
  const X = h => x0 + (h - h0) / (h1 - h0) * (x1 - x0), f = h => 0.15 + 0.85 * Math.exp(-((h - 23.5) ** 2) / (2 * 2.1 ** 2));
  const pts = []; for (let h = h0; h <= h1; h += 0.25) pts.push([X(h), yb - f(h) * (yb - top)]);
  const line = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' L');
  const ticks = [18, 20, 22, 24, 26, 28, 30].map(h => `<line x1="${X(h)}" y1="${yb}" x2="${X(h)}" y2="${yb + 6}" stroke="#2c4066"/><text x="${X(h)}" y="${yb + 24}" text-anchor="middle" font-size="14" fill="#9fb0cf">${String(h % 24).padStart(2, '0')}h</text>`).join('');
  return `<figure class="fig"><svg viewBox="0 0 800 210" role="img" aria-label="${esc(t.hrCap)}" font-family="Inter,system-ui,sans-serif">
<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2bd68c" stop-opacity=".55"/><stop offset="1" stop-color="#2bd68c" stop-opacity="0"/></linearGradient></defs>
<rect width="800" height="210" rx="18" fill="#071021"/>
<rect x="${X(22)}" y="${top - 18}" width="${X(25) - X(22)}" height="${yb - top + 18}" fill="#2bd68c" opacity=".08"/>
<path d="${line} L${X(h1)},${yb} L${X(h0)},${yb} Z" fill="url(#hg)"/><path d="${line}" fill="none" stroke="#3cf0c8" stroke-width="3"/>
<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="#2c4066"/>${ticks}
<text x="${x0}" y="30" font-size="14" fill="#9fb0cf">${esc(t.hrT)}</text><text x="${X(23.5)}" y="${top - 26}" text-anchor="middle" font-size="15" font-weight="700" fill="#3cf0c8">${esc(t.hrPeak)}</text>
</svg><figcaption>${esc(t.hrCap)}</figcaption></figure>`;
}

// Dónde va cada esquema: guía → [[índice de sección tras la que va, función], …]
export const FIGS = { kp: [[1, kpmap], [1, horizon]], epoca: [[1, hours]] };
