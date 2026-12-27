// Cámaras del cielo en directo cerca de cada destino. Solo enlaces (las imágenes son de sus dueños: no se incrustan).
// sci = cámara de cielo completo de un observatorio (ojo de pez, mira hacia arriba); web = webcam turística.
const SOD = ['Sodankylä (SGO)', 'https://www.sgo.fi/Data/RealTime/allsky.php', 'sci'];
const KIR = ['Kiruna (IRF)', 'https://www.irf.se/en/observatory-activities/allsky-camera/', 'sci'];
const ABI = ['STF Abisko Turiststation', 'https://www.swedishtouristassociation.com/facilities/stf-abisko-turiststation/webcam', 'web'];
const LOL = ['Lights over Lapland (Abisko)', 'https://www.skylinewebcams.com/webcam/svezia/norrland/kiruna/northern-lights-over-lapland.html', 'web'];
const TRO = ['Tromsø (UiT)', 'https://fox.phys.uit.no/ASC/', 'sci'];
const TROW = ['Tromsø (SkylineWebcams)', 'https://www.skylinewebcams.com/en/webcam/norge/northern-norway/tromso/tromso.html', 'web'];
const PKR = ['Poker Flat (UAF)', 'https://allsky.gi.alaska.edu/poker-flat', 'sci'];
const FAIW = ['Fairbanks (SkylineWebcams)', 'https://www.skylinewebcams.com/webcam/united-states/alaska/fairbanks/northern-lights.html', 'web'];
export const CAMS = {
  rovaniemi: [SOD], levi: [SOD, KIR], 'inari-saariselka': [SOD], kilpisjarvi: [KIR, TRO], abisko: [ABI, LOL, KIR], kiruna: [KIR, LOL], lulea: [KIR],
  tromso: [TRO, TROW], senja: [TRO, TROW], alta: [TRO], lofoten: [TRO], fairbanks: [PKR, FAIW],
};
export const CAMS_T = {
  es: { h: n => `Cámaras del cielo en directo cerca de ${n}`, p: 'Míralas antes de salir: si en la cámara ya se ve verde, la aurora está encendida aunque el Kp no lo diga todavía. Se abren en la web de cada observatorio o webcam.', sci: 'cámara de cielo completo de un observatorio', web: 'webcam' },
  en: { h: n => `Live sky cameras near ${n}`, p: 'Check them before heading out: if the camera already shows green, the aurora is on even if Kp has not caught up yet. They open on each observatory\'s or webcam\'s own site.', sci: 'observatory all-sky camera', web: 'webcam' },
  fr: { h: n => `Caméras du ciel en direct près de ${n}`, p: 'Regardez-les avant de sortir : si la caméra montre déjà du vert, l\'aurore est là même si le Kp ne l\'indique pas encore. Elles s\'ouvrent sur le site de chaque observatoire ou webcam.', sci: 'caméra plein ciel d\'observatoire', web: 'webcam' },
  it: { h: n => `Telecamere del cielo in diretta vicino a ${n}`, p: 'Guardale prima di uscire: se la telecamera mostra già il verde, l\'aurora è accesa anche se il Kp non lo dice ancora. Si aprono sul sito di ogni osservatorio o webcam.', sci: 'telecamera all-sky di un osservatorio', web: 'webcam' },
  de: { h: n => `Live-Himmelskameras bei ${n}`, p: 'Schau vor dem Rausgehen nach: Zeigt die Kamera schon Grün, leuchtet das Polarlicht, auch wenn der Kp noch nicht nachzieht. Sie öffnen sich auf der Seite des jeweiligen Observatoriums oder der Webcam.', sci: 'Allsky-Kamera eines Observatoriums', web: 'Webcam' },
  nl: { h: n => `Live hemelcamera's bij ${n}`, p: 'Kijk ernaar voor je naar buiten gaat: toont de camera al groen, dan is het noorderlicht er, ook als de Kp nog achterloopt. Ze openen op de site van elk observatorium of elke webcam.', sci: 'all-sky camera van een observatorium', web: 'webcam' },
  zh: { h: n => `${n}附近的实时天空摄像头`, p: '出门前先看看：如果画面里已经出现绿色，即使 Kp 还没反映，极光也已经亮了。链接会打开各观测站或摄像头的官网。', sci: '观测站全天空相机', web: '网络摄像头' },
  sv: { h: n => `Himmelskameror live nära ${n}`, p: 'Titta innan du går ut: syns det redan grönt i kameran är norrskenet tänt, även om Kp inte hunnit visa det. De öppnas på respektive observatoriums eller webbkameras sida.', sci: 'helhimmelskamera vid ett observatorium', web: 'webbkamera' },
  no: { h: n => `Himmelkameraer direkte nær ${n}`, p: 'Sjekk dem før du går ut: viser kameraet allerede grønt, er nordlyset der, selv om Kp ikke har tatt det igjen ennå. De åpnes på nettsiden til hvert observatorium eller webkamera.', sci: 'allsky-kamera ved et observatorium', web: 'webkamera' },
  fi: { h: n => `Taivaskamerat livenä lähellä: ${n}`, p: 'Katso ne ennen kuin lähdet ulos: jos kamerassa näkyy jo vihreää, revontulet palavat, vaikka Kp ei vielä näyttäisi sitä. Linkit avautuvat kunkin observatorion tai webkameran sivulle.', sci: 'observatorion kokotaivaskamera', web: 'webkamera' },
  ru: { h: n => `Камеры неба онлайн рядом (${n})`, p: 'Загляните перед выходом: если на камере уже зелёное, сияние идёт, даже если Kp ещё не успел это показать. Ссылки открывают сайт обсерватории или веб-камеры.', sci: 'камера всего неба обсерватории', web: 'веб-камера' },
};
