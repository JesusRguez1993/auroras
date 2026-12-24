// Imágenes de las páginas de curiosidades: fotos libres (NASA, dominio público) y esquemas propios.
// Fotos en public/img/curios/<nombre>-800.jpg y -1400.jpg. Mapas en public/img/esquemas/ (tools/curio-maps.mjs).
import { kpmap } from './figures.mjs';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const PHOTOS = {
  'mitos-church': { w: 1280, h: 861, credit: 'Frederic Edwin Church, «Aurora Borealis» (1865) · Smithsonian American Art Museum · dominio público', cap: {
    es: 'Así pintó Frederic Church una aurora en 1865, inspirándose en relatos de expediciones al Ártico.',
    en: 'How Frederic Church painted an aurora in 1865, inspired by accounts from Arctic expeditions.',
    fr: 'Une aurore peinte par Frederic Church en 1865, inspirée de récits d\'expéditions arctiques.',
    it: 'Un\'aurora dipinta da Frederic Church nel 1865, ispirata ai racconti delle spedizioni artiche.',
    de: 'So malte Frederic Church 1865 ein Polarlicht, inspiriert von Berichten über Arktisexpeditionen.',
    zh: '弗雷德里克·丘奇 1865 年画的极光，灵感来自北极探险的记述。' } },
  'carrington-sdo': { w: 1400, h: 875, credit: 'NASA / SDO', cap: {
    es: 'Una llamarada solar vista por el satélite SDO de la NASA (el destello brillante a la izquierda). En 1859 Carrington vio algo así con su telescopio.',
    en: 'A solar flare seen by NASA\'s SDO satellite (the bright flash on the left). In 1859 Carrington saw something like this through his telescope.',
    fr: 'Une éruption solaire vue par le satellite SDO de la NASA (l\'éclair brillant à gauche). En 1859, Carrington a vu quelque chose de semblable dans son télescope.',
    it: 'Un brillamento solare visto dal satellite SDO della NASA (il lampo luminoso a sinistra). Nel 1859 Carrington vide qualcosa di simile al telescopio.',
    de: 'Eine Sonneneruption, aufgenommen vom NASA-Satelliten SDO (der helle Blitz links). 1859 sah Carrington so etwas durch sein Teleskop.',
    zh: 'NASA 太阳动力学天文台（SDO）拍到的太阳耀斑（左侧的亮光）。1859 年卡林顿在望远镜里看到的就是类似的景象。' } },
  'apagones-iss': { w: 1400, h: 931, credit: 'NASA', cap: {
    es: 'Aurora sobre las luces de las ciudades, fotografiada desde la Estación Espacial Internacional (2015).',
    en: 'An aurora above city lights, photographed from the International Space Station (2015).',
    fr: 'Une aurore au-dessus des lumières des villes, photographiée depuis la Station spatiale internationale (2015).',
    it: 'Un\'aurora sopra le luci delle città, fotografata dalla Stazione Spaziale Internazionale (2015).',
    de: 'Ein Polarlicht über den Lichtern der Städte, fotografiert von der Internationalen Raumstation (2015).',
    zh: '从国际空间站拍摄的城市灯光上空的极光（2015 年）。' } },
  'espacio-iss': { w: 1400, h: 933, credit: 'NASA', cap: {
    es: 'Aurora vista desde la Estación Espacial Internacional en 2024: verde abajo y roja arriba, tal como explicamos en la página de los colores.',
    en: 'An aurora seen from the International Space Station in 2024: green below and red above, just as we explain on the colours page.',
    fr: 'Une aurore vue depuis la Station spatiale internationale en 2024 : verte en bas et rouge en haut, comme on l\'explique dans la page sur les couleurs.',
    it: 'Un\'aurora vista dalla Stazione Spaziale Internazionale nel 2024: verde in basso e rossa in alto, come spieghiamo nella pagina sui colori.',
    de: 'Ein Polarlicht von der Internationalen Raumstation aus, 2024: unten grün, oben rot, genau wie auf der Seite über die Farben erklärt.',
    zh: '2024 年从国际空间站看到的极光：下面是绿色，上面是红色，正如我们在颜色那一页里解释的。' } },
  'planetas-jupiter': { w: 1400, h: 1120, credit: 'NASA, ESA, J. Nichols (University of Leicester)', cap: {
    es: 'Aurora en el polo norte de Júpiter, fotografiada por el telescopio Hubble en luz ultravioleta.',
    en: 'An aurora at Jupiter\'s north pole, photographed by the Hubble telescope in ultraviolet light.',
    fr: 'Une aurore au pôle nord de Jupiter, photographiée par le télescope Hubble en ultraviolet.',
    it: 'Un\'aurora al polo nord di Giove, fotografata dal telescopio Hubble nell\'ultravioletto.',
    de: 'Ein Polarlicht am Nordpol des Jupiter, aufgenommen vom Hubble-Teleskop im Ultraviolett.',
    zh: '哈勃望远镜在紫外线下拍到的木星北极极光。' } },
};
const CREDIT = { es: 'Imagen', en: 'Image', fr: 'Image', it: 'Immagine', de: 'Bild', zh: '图片' };
const PD = { es: 'dominio público', en: 'public domain', fr: 'domaine public', it: 'pubblico dominio', de: 'gemeinfrei', zh: '公有领域' };

function photo(name) {
  return l => {
    const p = PHOTOS[name], credit = p.credit.replace('dominio público', PD[l]);
    return `<figure class="fig"><a href="/img/curios/${name}-1400.jpg" target="_blank" rel="noopener"><img src="/img/curios/${name}-800.jpg" srcset="/img/curios/${name}-800.jpg 800w, /img/curios/${name}-1400.jpg 1400w" sizes="(min-width: 900px) 760px, 100vw" width="${p.w}" height="${p.h}" alt="${esc(p.cap[l])}" loading="lazy"></a><figcaption>${esc(p.cap[l])} <span class="cr">${CREDIT[l]}: ${esc(credit)}</span></figcaption></figure>`;
  };
}

const MAPS = {
  raros: { w: 900, h: 520, alt: {
    es: 'Mapa de los sitios a latitudes bajas donde se vieron auroras en grandes tormentas', en: 'Map of low-latitude places where auroras were seen in great storms', fr: 'Carte des lieux de basse latitude où l\'on a vu des aurores lors de grandes tempêtes', it: 'Mappa dei luoghi a bassa latitudine dove si sono viste aurore nelle grandi tempeste', de: 'Karte der Orte in niedrigen Breiten, an denen bei großen Stürmen Polarlichter gesehen wurden', zh: '大型磁暴期间在低纬度地区看到极光的地点地图' }, cap: {
    es: 'Algunos de los sitios más al sur donde se han visto auroras boreales y el año. La línea punteada es el ecuador.',
    en: 'Some of the southernmost places where the northern lights have been seen, and the year. The dotted line is the equator.',
    fr: 'Quelques-uns des lieux les plus au sud où l\'on a vu des aurores boréales, avec l\'année. La ligne pointillée est l\'équateur.',
    it: 'Alcuni dei luoghi più a sud dove si è vista l\'aurora boreale, con l\'anno. La linea tratteggiata è l\'equatore.',
    de: 'Einige der südlichsten Orte, an denen Nordlichter gesehen wurden, mit Jahr. Die gestrichelte Linie ist der Äquator.',
    zh: '曾经看到北极光的一些最南端地点及年份。虚线是赤道。' } },
  ovalo: { w: 640, h: 640, alt: {
    es: 'Vista desde arriba del Polo Norte con el óvalo auroral alrededor del polo magnético', en: 'View from above the North Pole with the auroral oval around the magnetic pole', fr: 'Vue du dessus du pôle Nord avec l\'ovale auroral autour du pôle magnétique', it: 'Vista dall\'alto del Polo Nord con l\'ovale aurorale intorno al polo magnetico', de: 'Blick von oben auf den Nordpol mit dem Polarlichtoval um den Magnetpol', zh: '从北极上空俯视，极光椭圆带环绕地磁极' }, cap: {
    es: 'El óvalo auroral rodea el polo magnético, desplazado hacia Canadá. Pasa por encima de Laponia, Islandia, Canadá y Alaska, no por el Polo Norte.',
    en: 'The auroral oval circles the magnetic pole, which is shifted towards Canada. It passes over Lapland, Iceland, Canada and Alaska, not the North Pole.',
    fr: 'L\'ovale auroral entoure le pôle magnétique, décalé vers le Canada. Il passe au-dessus de la Laponie, de l\'Islande, du Canada et de l\'Alaska, pas du pôle Nord.',
    it: 'L\'ovale aurorale circonda il polo magnetico, spostato verso il Canada. Passa sopra Lapponia, Islanda, Canada e Alaska, non sopra il Polo Nord.',
    de: 'Das Polarlichtoval umgibt den Richtung Kanada verschobenen Magnetpol. Es liegt über Lappland, Island, Kanada und Alaska, nicht über dem Nordpol.',
    zh: '极光椭圆带环绕偏向加拿大的地磁极，经过拉普兰、冰岛、加拿大和阿拉斯加上空，而不是北极点。' } },
};
const map = name => l => { const m = MAPS[name]; return `<figure class="fig"><img src="/img/esquemas/${name}-${l}.svg" width="${m.w}" height="${m.h}" alt="${esc(m.alt[l])}" loading="lazy"><figcaption>${esc(m.cap[l])}</figcaption></figure>`; };

// Colores según la altura (km). Escala 0-320 km.
const COL = {
  es: { km: 'km', red: 'Oxígeno: rojo', green: 'Oxígeno: verde', vio: 'Nitrógeno: violeta y rosa', plane: 'Avión', cap: 'Cada color sale de un gas y de una altura distinta. Desde lejos solo asoma la parte de arriba, la roja.' },
  en: { km: 'km', red: 'Oxygen: red', green: 'Oxygen: green', vio: 'Nitrogen: purple and pink', plane: 'Plane', cap: 'Each colour comes from a different gas at a different height. From far away only the top, red part peeks over the horizon.' },
  fr: { km: 'km', red: 'Oxygène : rouge', green: 'Oxygène : vert', vio: 'Azote : violet et rose', plane: 'Avion', cap: 'Chaque couleur vient d\'un gaz et d\'une altitude différents. De loin, seul le haut, rouge, dépasse l\'horizon.' },
  it: { km: 'km', red: 'Ossigeno: rosso', green: 'Ossigeno: verde', vio: 'Azoto: viola e rosa', plane: 'Aereo', cap: 'Ogni colore viene da un gas e da un\'altezza diversi. Da lontano spunta solo la parte alta, quella rossa.' },
  de: { km: 'km', red: 'Sauerstoff: rot', green: 'Sauerstoff: grün', vio: 'Stickstoff: violett und rosa', plane: 'Flugzeug', cap: 'Jede Farbe stammt von einem anderen Gas in einer anderen Höhe. Aus der Ferne ragt nur der obere, rote Teil über den Horizont.' },
  zh: { km: '公里', red: '氧：红色', green: '氧：绿色', vio: '氮：紫色和粉色', plane: '飞机', cap: '每种颜色来自不同高度的不同气体。从远处只能看到地平线上露出的顶部红色部分。' },
};
function colores(l) {
  const t = COL[l], Y = km => 262 - km * 0.72, bx = 150, bw = 150;
  const lab = (km, s, c) => `<line x1="${bx + bw + 10}" x2="${bx + bw + 40}" y1="${Y(km)}" y2="${Y(km)}" stroke="${c}"/><text x="${bx + bw + 48}" y="${Y(km) + 5}" font-size="16" font-weight="700" fill="${c}">${esc(s)}</text>`;
  const ticks = [100, 200, 300].map(k => `<line x1="78" x2="88" y1="${Y(k)}" y2="${Y(k)}" stroke="#2c4066"/><text x="70" y="${Y(k) + 5}" text-anchor="end" font-size="13" fill="#9fb0cf">${k}</text>`).join('');
  const st = (km, c, o) => `<stop offset="${((km - 88) / (330 - 88)).toFixed(3)}" stop-color="${c}" stop-opacity="${o}"/>`;
  return `<figure class="fig"><svg viewBox="0 0 640 300" role="img" aria-label="${esc(t.cap)}" font-family="Inter,system-ui,sans-serif">
<defs><linearGradient id="cg" x1="0" y1="1" x2="0" y2="0">${st(88, '#b06bff', .95)}${st(100, '#c77dff', .9)}${st(110, '#2bd68c', .95)}${st(190, '#2bd68c', .85)}${st(235, '#ff4d6d', .7)}${st(300, '#ff4d6d', .45)}${st(330, '#ff4d6d', 0)}</linearGradient>
<filter id="cb"><feGaussianBlur stdDeviation="3"/></filter></defs>
<rect width="640" height="300" rx="18" fill="#071021"/>
<line x1="88" x2="88" y1="${Y(330)}" y2="${Y(0)}" stroke="#2c4066"/>${ticks}<text x="70" y="${Y(330) + 4}" text-anchor="end" font-size="12" fill="#6b7891">${t.km}</text>
<path d="M${bx},${Y(88)} C${bx + 40},${Y(92)} ${bx + 90},${Y(84)} ${bx + bw},${Y(90)} L${bx + bw - 12},${Y(330)} L${bx + 12},${Y(330)} Z" fill="url(#cg)" filter="url(#cb)"/>
<text x="${bx + bw / 2}" y="${Y(10) + 5}" text-anchor="middle" font-size="13" fill="#9fb0cf">✈ ${esc(t.plane)} · 10 ${t.km}</text>
<rect x="0" y="${Y(0)}" width="640" height="${300 - Y(0)}" fill="#1a2a47"/><rect x="0" y="${Y(0)}" width="640" height="2" fill="#2c4066"/>
${lab(270, t.red, '#ff8fa3')}${lab(160, t.green, '#3cf0c8')}${lab(95, t.vio, '#c9a0ff')}
</svg><figcaption>${esc(t.cap)}</figcaption></figure>`;
}

// Sonido: aurora a más de 100 km (escala cortada) y capa de inversión a ~70 m con chispas.
const SON = {
  es: { aur: 'Aurora: más de 100 km', no: 'su sonido no llega', inv: 'Capa de inversión: ~70 m', spark: 'chasquidos', warm: 'aire más templado', cold: 'aire muy frío', cap: 'Los chasquidos no vienen de la aurora sino de unos 70 m de altura, donde la capa de inversión descarga electricidad durante la tormenta (Laine, Universidad Aalto).' },
  en: { aur: 'Aurora: over 100 km', no: 'its sound never arrives', inv: 'Inversion layer: ~70 m', spark: 'crackles', warm: 'milder air', cold: 'very cold air', cap: 'The crackles come not from the aurora but from about 70 m up, where the inversion layer discharges electricity during the storm (Laine, Aalto University).' },
  fr: { aur: 'Aurore : plus de 100 km', no: 'son bruit n\'arrive pas', inv: 'Couche d\'inversion : ~70 m', spark: 'crépitements', warm: 'air plus doux', cold: 'air très froid', cap: 'Les crépitements ne viennent pas de l\'aurore mais d\'environ 70 m d\'altitude, où la couche d\'inversion se décharge pendant la tempête (Laine, université Aalto).' },
  it: { aur: 'Aurora: oltre 100 km', no: 'il suono non arriva', inv: 'Strato di inversione: ~70 m', spark: 'crepitii', warm: 'aria più mite', cold: 'aria molto fredda', cap: 'I crepitii non vengono dall\'aurora ma da circa 70 m di altezza, dove lo strato di inversione si scarica durante la tempesta (Laine, Università Aalto).' },
  de: { aur: 'Polarlicht: über 100 km', no: 'sein Schall kommt nicht an', inv: 'Inversionsschicht: ~70 m', spark: 'Knistern', warm: 'mildere Luft', cold: 'sehr kalte Luft', cap: 'Das Knistern kommt nicht vom Polarlicht, sondern aus etwa 70 m Höhe, wo sich die Inversionsschicht während des Sturms entlädt (Laine, Aalto-Universität).' },
  zh: { aur: '极光：100 公里以上', no: '声音传不下来', inv: '逆温层：约 70 米', spark: '噼啪声', warm: '较暖的空气', cold: '极冷的空气', cap: '噼啪声不是来自极光，而是来自约 70 米高处：风暴期间逆温层放电所致（阿尔托大学莱内教授）。' },
};
function sonido(l) {
  const t = SON[l];
  const sparks = [[200, 168], [260, 160], [330, 170], [400, 158], [470, 166], [540, 160]].map(([x, y]) => `<path d="M${x},${y - 10} l-5,9 l6,0 l-5,10" fill="none" stroke="#ffe628" stroke-width="2"/>`).join('');
  return `<figure class="fig"><svg viewBox="0 0 640 300" role="img" aria-label="${esc(t.cap)}" font-family="Inter,system-ui,sans-serif">
<defs><linearGradient id="sa" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2bd68c" stop-opacity=".9"/><stop offset="1" stop-color="#2bd68c" stop-opacity="0"/></linearGradient></defs>
<rect width="640" height="300" rx="18" fill="#071021"/>
<path d="M60,70 C160,40 260,80 360,52 S540,40 600,62 L600,90 C540,70 460,100 360,82 S160,70 60,98 Z" fill="url(#sa)"/>
<text x="320" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#3cf0c8">${esc(t.aur)}</text>
<text x="320" y="118" text-anchor="middle" font-size="13" fill="#6b7891">${esc(t.no)} ✕</text>
<path d="M20,132 l12,-6 l12,6 l12,-6 l12,6 M584,132 l12,-6 l12,6 l12,-6" fill="none" stroke="#2c4066" stroke-width="2"/>
<rect x="40" y="150" width="560" height="34" rx="8" fill="#ffe628" opacity=".09" stroke="#ffe628" stroke-opacity=".35" stroke-dasharray="5 5"/>
${sparks}<text x="590" y="146" text-anchor="end" font-size="15" font-weight="700" fill="#ffe628">${esc(t.inv)} · ${esc(t.spark)}</text>
<text x="48" y="206" font-size="13" fill="#9fb0cf">${esc(t.warm)} ↑</text><text x="48" y="240" font-size="13" fill="#9fb0cf">${esc(t.cold)} ↓</text>
<rect x="0" y="252" width="640" height="48" fill="#1a2a47"/><rect x="0" y="252" width="640" height="2" fill="#e8eefc" opacity=".5"/>
<circle cx="330" cy="226" r="7" fill="#e8eefc"/><path d="M330,233 l0,14 M322,240 l16,0 M330,247 l-6,6 M330,247 l6,6" stroke="#e8eefc" stroke-width="2.5" stroke-linecap="round"/>
<path d="M345,220 q8,6 0,12 M352,215 q13,11 0,22" fill="none" stroke="#ffe628" stroke-width="2"/>
</svg><figcaption>${esc(t.cap)}</figcaption></figure>`;
}

// Ojo frente a cámara: la misma aurora débil.
const CAM = {
  es: { eye: 'A simple vista', cam: 'Foto de 3 s en modo noche', eyeS: 'gris o blanquecina', camS: 'verde', cap: 'La misma aurora débil. De noche el ojo usa los bastones, que no ven el color; la cámara acumula luz varios segundos y saca el verde.' },
  en: { eye: 'To the naked eye', cam: '3 s night mode photo', eyeS: 'grey or whitish', camS: 'green', cap: 'The same faint aurora. At night your eye relies on rods, which can\'t see colour; the camera collects light for several seconds and brings out the green.' },
  fr: { eye: 'À l\'œil nu', cam: 'Photo de 3 s en mode nuit', eyeS: 'grise ou blanchâtre', camS: 'verte', cap: 'La même aurore faible. La nuit, l\'œil utilise les bâtonnets, qui ne voient pas les couleurs ; l\'appareil accumule la lumière plusieurs secondes et fait ressortir le vert.' },
  it: { eye: 'A occhio nudo', cam: 'Foto di 3 s in modalità notte', eyeS: 'grigia o biancastra', camS: 'verde', cap: 'La stessa aurora debole. Di notte l\'occhio usa i bastoncelli, che non vedono i colori; la fotocamera accumula luce per alcuni secondi e tira fuori il verde.' },
  de: { eye: 'Mit bloßem Auge', cam: '3-s-Foto im Nachtmodus', eyeS: 'grau oder weißlich', camS: 'grün', cap: 'Dasselbe schwache Polarlicht. Nachts sieht das Auge mit den Stäbchen, die keine Farben erkennen; die Kamera sammelt mehrere Sekunden Licht und holt das Grün heraus.' },
  zh: { eye: '肉眼看', cam: '夜景模式拍 3 秒', eyeS: '灰色或发白', camS: '绿色', cap: '同一道微弱的极光。夜里眼睛靠视杆细胞看东西，分不出颜色；相机曝光几秒钟积累光线，就把绿色拍出来了。' },
};
function camara(l) {
  const t = CAM[l];
  const panel = (x, c1, o, title, sub) => `<g transform="translate(${x},0)"><rect x="0" y="40" width="290" height="190" rx="14" fill="#040912"/>
<path d="M10,150 C70,90 120,140 170,100 S250,90 280,120 L280,170 C240,140 200,170 150,150 S60,170 10,190 Z" fill="${c1}" opacity="${o}" filter="url(#cbl)"/>
<path d="M0,205 L60,185 L110,198 L170,178 L230,196 L290,186 L290,230 L0,230 Z" fill="#0b1426"/>
<text x="145" y="26" text-anchor="middle" font-size="16" font-weight="700" fill="#e8eefc">${esc(title)}</text>
<text x="145" y="254" text-anchor="middle" font-size="14" fill="#9fb0cf">${esc(sub)}</text></g>`;
  return `<figure class="fig"><svg viewBox="0 0 640 270" role="img" aria-label="${esc(t.cap)}" font-family="Inter,system-ui,sans-serif">
<defs><filter id="cbl"><feGaussianBlur stdDeviation="6"/></filter></defs>
<rect width="640" height="270" rx="18" fill="#071021"/>
${panel(20, '#b9c2cc', .28, t.eye, t.eyeS)}${panel(330, '#2bd68c', .85, t.cam, t.camS)}
</svg><figcaption>${esc(t.cap)}</figcaption></figure>`;
}

// Dónde va cada imagen: curiosidad → [[índice de sección tras la que va, función], …]
export const CFIGS = {
  mitos: [[0, photo('mitos-church')]],
  carrington: [[0, photo('carrington-sdo')]],
  mayo2024: [[1, kpmap]],
  raros: [[0, map('raros')]],
  apagones: [[0, photo('apagones-iss')]],
  sonido: [[2, sonido]],
  colores: [[1, colores]],
  camara: [[1, camara]],
  espacio: [[1, photo('espacio-iss')]],
  planetas: [[0, photo('planetas-jupiter')]],
  falsos: [[3, map('ovalo')]],
};

// ---------- 24 dic: STEVE (esquema), historia (línea del tiempo) y supersticiones (foto propia de Yamal) ----------
PHOTOS['supers-yamal'] = { w: 1400, h: 662, credit: 'Jesús · NowAurora', cap: {
  es: 'Aurora sobre un chum, la tienda de los pastores de renos nenets, en Yamal (Siberia). Como los sami, los pueblos del Ártico siberiano tienen sus propias creencias sobre las luces del norte.',
  en: 'An aurora over a chum, the tent of Nenets reindeer herders, in Yamal (Siberia). Like the Sámi, the peoples of the Siberian Arctic have their own beliefs about the northern lights.',
  fr: 'Une aurore au-dessus d\'un tchoum, la tente des éleveurs de rennes nénètses, à Yamal (Sibérie). Comme les Samis, les peuples de l\'Arctique sibérien ont leurs propres croyances sur les aurores.',
  it: 'Un\'aurora sopra un chum, la tenda degli allevatori di renne nenets, nello Yamal (Siberia). Come i sami, i popoli dell\'Artico siberiano hanno le loro credenze sulle aurore.',
  de: 'Polarlicht über einem Tschum, dem Zelt der nenzischen Rentierhirten, auf Jamal (Sibirien). Wie die Samen haben auch die Völker der sibirischen Arktis eigene Vorstellungen vom Nordlicht.',
  zh: '西伯利亚亚马尔半岛，涅涅茨驯鹿牧民的帐篷“楚姆”上空的极光。和萨米人一样，西伯利亚北极的民族也有自己关于极光的信仰。' } };

const STV = {
  es: { aur: 'Aurora (más al norte)', st: 'STEVE: cinta morada de este a oeste', fence: '«Valla» de franjas verdes', n: 'N', s: 'S', cap: 'STEVE aparece al sur de la aurora: una cinta morada y estrecha que cruza el cielo, a veces con una «valla» verde debajo.' },
  en: { aur: 'Aurora (further north)', st: 'STEVE: purple ribbon, east to west', fence: 'Green "picket fence"', n: 'N', s: 'S', cap: 'STEVE shows up south of the aurora: a narrow purple ribbon across the sky, sometimes with a green "picket fence" below it.' },
  fr: { aur: 'Aurore (plus au nord)', st: 'STEVE : ruban violet d\'est en ouest', fence: '« Palissade » de bandes vertes', n: 'N', s: 'S', cap: 'STEVE apparaît au sud de l\'aurore : un ruban violet étroit qui traverse le ciel, parfois avec une « palissade » verte en dessous.' },
  it: { aur: 'Aurora (più a nord)', st: 'STEVE: nastro viola da est a ovest', fence: '«Staccionata» di strisce verdi', n: 'N', s: 'S', cap: 'STEVE compare a sud dell\'aurora: un nastro viola e stretto che attraversa il cielo, a volte con una «staccionata» verde sotto.' },
  de: { aur: 'Polarlicht (weiter nördlich)', st: 'STEVE: violettes Band von Ost nach West', fence: 'Grüner „Lattenzaun“', n: 'N', s: 'S', cap: 'STEVE erscheint südlich des Polarlichts: ein schmales violettes Band quer über den Himmel, manchmal mit einem grünen „Lattenzaun“ darunter.' },
  zh: { aur: '极光（更靠北）', st: 'STEVE：东西向的紫色光带', fence: '绿色“栅栏”', n: '北', s: '南', cap: 'STEVE 出现在极光以南：一条横跨天空的窄紫色光带，下方有时伴有绿色“栅栏”。' },
};
function steve(l) {
  const t = STV[l];
  const fence = Array.from({ length: 16 }, (_, i) => { const x = 110 + i * 20; return `<rect x="${x}" y="${178 + (i % 3) * 3}" width="7" height="${34 - (i % 4) * 4}" rx="3" fill="#2bd68c" opacity=".75" filter="url(#sb)"/>`; }).join('');
  return `<figure class="fig"><svg viewBox="0 0 640 300" role="img" aria-label="${esc(t.cap)}" font-family="Inter,system-ui,sans-serif">
<defs><filter id="sb"><feGaussianBlur stdDeviation="3"/></filter><filter id="sb2"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1d3a"/><stop offset="1" stop-color="#071021"/></linearGradient></defs>
<rect width="640" height="300" rx="18" fill="url(#sg)"/>
<path d="M20,70 C160,30 470,30 620,72 L620,100 C470,62 160,62 20,100 Z" fill="#2bd68c" opacity=".55" filter="url(#sb2)"/>
<path d="M30,150 C200,128 440,128 610,150" stroke="#c77dff" stroke-width="9" fill="none" opacity=".9" filter="url(#sb)"/>
<path d="M30,150 C200,128 440,128 610,150" stroke="#e7c8ff" stroke-width="2.5" fill="none"/>
${fence}
<path d="M0,250 L80,232 L150,244 L230,226 L320,242 L410,228 L500,244 L640,230 L640,300 L0,300 Z" fill="#0b1426"/>
<text x="320" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#7ff0c0">${esc(t.aur)}</text>
<text x="320" y="122" text-anchor="middle" font-size="15" font-weight="700" fill="#e2c4ff">${esc(t.st)}</text>
<text x="610" y="200" text-anchor="end" font-size="14" fill="#9fe8c4">${esc(t.fence)}</text>
<text x="612" y="34" text-anchor="middle" font-size="13" fill="#6b7891">↑ ${t.n}</text><text x="612" y="282" text-anchor="middle" font-size="13" fill="#6b7891">↓ ${t.s}</text>
</svg><figcaption>${esc(t.cap)}</figcaption></figure>`;
}

const HIS = {
  es: { ev: ['Babilonia: «resplandor rojo»', 'Galileo la llama «aurora borealis»', 'Tenerife: «arden las montañas»', 'Tormenta de Carrington', 'Fredericksburg', 'La gran aurora roja', 'Auroras en toda España'], bc: 'a. C.', cap: 'Algunos momentos en los que las auroras aparecieron en la historia, de una tablilla de arcilla a las fotos con el móvil de mayo de 2024.' },
  en: { ev: ['Babylon: "red glow"', 'Galileo calls it "aurora borealis"', 'Tenerife: "the mountains are burning"', 'Carrington storm', 'Fredericksburg', 'The great red aurora', 'Auroras all over Europe'], bc: 'BC', cap: 'Some moments when auroras showed up in history, from a clay tablet to phone photos in May 2024.' },
  fr: { ev: ['Babylone : « lueur rouge »', 'Galilée la nomme « aurora borealis »', 'Tenerife : « les montagnes brûlent »', 'Tempête de Carrington', 'Fredericksburg', 'La grande aurore rouge', 'Aurores dans toute l\'Europe'], bc: 'av. J.-C.', cap: 'Quelques moments où les aurores ont marqué l\'histoire, d\'une tablette d\'argile aux photos au téléphone de mai 2024.' },
  it: { ev: ['Babilonia: «bagliore rosso»', 'Galileo la chiama «aurora borealis»', 'Tenerife: «bruciano i monti»', 'Tempesta di Carrington', 'Fredericksburg', 'La grande aurora rossa', 'Aurore in tutta Europa'], bc: 'a.C.', cap: 'Alcuni momenti in cui le aurore sono comparse nella storia, da una tavoletta d\'argilla alle foto col telefono di maggio 2024.' },
  de: { ev: ['Babylon: „rotes Leuchten“', 'Galilei nennt es „aurora borealis“', 'Teneriffa: „die Berge brennen“', 'Carrington-Sturm', 'Fredericksburg', 'Das große rote Polarlicht', 'Polarlichter in ganz Europa'], bc: 'v. Chr.', cap: 'Einige Momente, in denen Polarlichter in der Geschichte auftauchten, von einer Tontafel bis zu Handyfotos im Mai 2024.' },
  zh: { ev: ['巴比伦：“红光”', '伽利略命名“北极光”', '特内里费：“山在燃烧”', '卡林顿事件', '弗雷德里克斯堡', '1938 年红色大极光', '欧洲各地出现极光'], bc: '公元前', cap: '极光在历史上出现的一些时刻：从一块泥板到 2024 年 5 月的手机照片。' },
};
function historia(l) {
  const t = HIS[l], Y = ['567', '1619', '1770', '1859', '1862', '1938', '2024'], C = ['#ff6b81', '#7ff0c0', '#ff8fa3', '#ffd166', '#9fb0cf', '#ff4d6d', '#c77dff'];
  const x0 = 80, x1 = 560, step = (x1 - x0) / 6;
  const items = Y.map((y, i) => { const x = x0 + i * step, up = i % 2 === 0, ty = up ? 92 : 214;
    return `<line x1="${x}" x2="${x}" y1="150" y2="${up ? 112 : 188}" stroke="${C[i]}" stroke-opacity=".6"/><circle cx="${x}" cy="150" r="7" fill="${C[i]}"/>
<text x="${x}" y="${up ? ty - 18 : ty + 2}" text-anchor="middle" font-size="16" font-weight="700" fill="#e8eefc">${y}${i === 0 ? ' ' + esc(t.bc) : ''}</text>
<foreignObject x="${x - 54}" y="${up ? ty - 12 : ty + 8}" width="108" height="48"><div xmlns="http://www.w3.org/1999/xhtml" style="font:12px/1.25 Inter,system-ui,sans-serif;color:#9fb0cf;text-align:center">${esc(t.ev[i])}</div></foreignObject>`; }).join('');
  return `<figure class="fig"><svg viewBox="0 0 640 290" role="img" aria-label="${esc(t.cap)}" font-family="Inter,system-ui,sans-serif">
<rect width="640" height="290" rx="18" fill="#071021"/>
<line x1="${x0 - 30}" x2="${x1 + 30}" y1="150" y2="150" stroke="#2c4066" stroke-width="3"/>
${items}
</svg><figcaption>${esc(t.cap)}</figcaption></figure>`;
}
CFIGS.steve = [[2, steve]];
CFIGS.historia = [[0, historia]];
CFIGS.supersticiones = [[0, photo('supers-yamal')]];
