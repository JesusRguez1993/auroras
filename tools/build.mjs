// Genera las páginas estáticas de public/ (inicio, destinos, privacidad, sitemap) en español e inglés.
// Uso:  node tools/build.mjs        (SITE_URL=https://midominio.com node tools/build.mjs al tener dominio)
import fs from 'fs';
import path from 'path';
import { DESTINATIONS, SPOTS } from './destinations.mjs';

const SITE = (process.env.SITE_URL || 'https://auroras.jesus-rguez1993.workers.dev').replace(/\/$/, '');
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../public');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const V = Date.now().toString(36); // evita que el navegador use app.js/app.css viejos

const url = {
  home: l => (l === 'es' ? '/' : '/en/'),
  dest: (l, d) => (l === 'es' ? `/auroras/${d.slug}/` : `/en/northern-lights/${d.en}/`),
  privacy: l => (l === 'es' ? '/privacidad/' : '/en/privacy/'),
};

const UI = {
  es: {
    brand: 'Auroras ahora', other: 'English', placeholder: 'Enlace de Google Maps, coordenadas (68.35, 18.83) o nombre de lugar',
    calc: 'Calcular', myloc: 'Mi ubicación', mapHint: 'El mapa de calor cubre toda la vista: muévelo o haz zoom.', pick: 'Elige un punto',
    heatLbl: 'mapa de calor para la hora elegida', h36: 'Próximas 36 horas · toca una hora', space: 'Clima espacial',
    clouds: 'Nubes por fuente en la hora elegida', th: ['Fuente', 'Total', 'Bajas', 'Medias', 'Altas'],
    sources: 'Fuentes: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>, <a href="https://www.swpc.noaa.gov/products/planetary-k-index">índice Kp</a>, <a href="https://kp.gfz-potsdam.de/">Hp30 de GFZ Potsdam</a> (CC BY 4.0) y viento solar en tiempo real (NOAA RTSW). Nubes: datos de <a href="https://api.met.no/">MET Norway</a> (CC BY 4.0), previsión MEPS y nubosidad observada del <a href="https://en.ilmatieteenlaitos.fi/open-data">Instituto Meteorológico de Finlandia</a> (CC BY 4.0). Mapa: <a href="https://openfreemap.org">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">colaboradores de OpenStreetMap</a>. Búsqueda: <a href="https://nominatim.org/">Nominatim</a>.',
    method: 'Es una estimación: probabilidad = actividad auroral visible desde el punto × oscuridad × cielo despejado × efecto de la Luna. OVATION solo cubre la próxima hora; más allá se usa la previsión de Kp.',
    destTitle: 'Probabilidad de auroras por destino', privacy: 'Privacidad', when: 'Consejos', more: 'Otros destinos',
  },
  en: {
    brand: 'Aurora now', other: 'Español', placeholder: 'Google Maps link, coordinates (68.35, 18.83) or place name',
    calc: 'Calculate', myloc: 'My location', mapHint: 'The heat map covers the whole view: pan or zoom it.', pick: 'Pick a spot',
    heatLbl: 'heat map for the selected hour', h36: 'Next 36 hours · tap an hour', space: 'Space weather',
    clouds: 'Clouds by source at the selected hour', th: ['Source', 'Total', 'Low', 'Mid', 'High'],
    sources: 'Sources: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>, <a href="https://www.swpc.noaa.gov/products/planetary-k-index">Kp index</a>, <a href="https://kp.gfz-potsdam.de/">GFZ Potsdam Hp30</a> (CC BY 4.0) and real-time solar wind (NOAA RTSW). Clouds: data from <a href="https://api.met.no/">MET Norway</a> (CC BY 4.0), MEPS forecast and observed cloud cover from the <a href="https://en.ilmatieteenlaitos.fi/open-data">Finnish Meteorological Institute</a> (CC BY 4.0). Map: <a href="https://openfreemap.org">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Search: <a href="https://nominatim.org/">Nominatim</a>.',
    method: 'This is an estimate: probability = aurora activity visible from the spot × darkness × clear sky × moon effect. OVATION only covers the next hour; beyond that the Kp forecast is used.',
    destTitle: 'Aurora forecast by destination', privacy: 'Privacy', when: 'Tips', more: 'Other destinations',
  },
};

const HOME = {
  es: {
    title: 'Probabilidad de auroras hoy: previsión en directo y mapa de calor',
    desc: 'Calcula la probabilidad de ver auroras boreales en cualquier lugar: actividad solar en tiempo real (NOAA), nubes de MET Norway y FMI, y mapa de calor de las próximas 36 horas.',
    h1: '¿Veré auroras aquí?',
    lead: 'Elige un punto y te decimos la probabilidad de ver auroras ahora y en las próximas 36 horas, combinando la actividad solar en tiempo real con la previsión de nubes.',
    faq: [
      ['¿Qué es el índice Kp?', 'El Kp mide de 0 a 9 cuánto está alterado el campo magnético de la Tierra. Cuanto más alto, más al sur llega la aurora. En Laponia, Islandia o el norte de Noruega basta con Kp 2–3; en el centro de Europa hace falta Kp 7 o más.'],
      ['¿Cómo se calcula la probabilidad?', 'Multiplicamos cuatro factores: la actividad auroral que se ve desde el punto (modelo OVATION de NOAA y previsión de Kp), la oscuridad del cielo, la parte de cielo despejado según las previsiones de nubes y el brillo de la Luna. Las nubes bajas y medias tapan por completo; las altas y finas, solo en parte.'],
      ['¿Cuál es la mejor época y hora?', 'En el hemisferio norte, de finales de agosto a principios de abril, cuando hay noche cerrada. La actividad suele ser mayor entre las 21:00 y la 1:00, hora local, pero puede aparecer en cualquier momento de la noche.'],
      ['¿Por qué sale 0 % si hay mucha actividad?', 'Porque está nublado o aún es de día. Mira el mapa de calor: a veces conducir 30–50 km te saca de debajo de las nubes.'],
      ['¿Puedo instalarla en el móvil?', 'Sí. En el menú del navegador elige "Instalar app" o "Añadir a pantalla de inicio" y se abrirá como una aplicación.'],
    ],
  },
  en: {
    title: 'Aurora forecast tonight: live northern lights probability and heat map',
    desc: 'Work out your chance of seeing the northern lights anywhere: real-time solar activity (NOAA), cloud forecasts from MET Norway and FMI, and a 36-hour heat map.',
    h1: 'Will I see the northern lights here?',
    lead: 'Pick a spot and we tell you the chance of seeing the aurora now and over the next 36 hours, combining real-time solar activity with the cloud forecast.',
    faq: [
      ['What is the Kp index?', 'Kp measures, from 0 to 9, how disturbed the Earth\'s magnetic field is. The higher it is, the further south the aurora reaches. In Lapland, Iceland or northern Norway Kp 2–3 is enough; in central Europe you need Kp 7 or more.'],
      ['How is the probability calculated?', 'We multiply four factors: the aurora activity visible from the spot (NOAA\'s OVATION model and the Kp forecast), how dark the sky is, the share of clear sky from the cloud forecasts and the brightness of the Moon. Low and mid clouds block it completely; thin high clouds only partly.'],
      ['When is the best season and time?', 'In the northern hemisphere, from late August to early April, when nights are fully dark. Activity tends to peak between 21:00 and 01:00 local time, but it can appear at any time of the night.'],
      ['Why does it show 0 % when activity is high?', 'Because it is cloudy or still daylight. Check the heat map: sometimes driving 30–50 km gets you out from under the clouds.'],
      ['Can I install it on my phone?', 'Yes. In your browser menu choose "Install app" or "Add to Home screen" and it will open like an app.'],
    ],
  },
};

function appMarkup(l) {
  const t = UI[l];
  return `<div class="card">
<form id="f">
<input id="q" placeholder="${esc(t.placeholder)}" autocomplete="off" aria-label="${esc(t.placeholder)}">
<button>${t.calc}</button>
<button type="button" class="alt" id="geo">${t.myloc}</button>
</form>
<div id="msg">${t.mapHint}</div>
</div>
<div class="top">
<div class="card">
<div id="big">–</div>
<div id="verdict">${t.pick}</div>
<div id="where"></div><div id="when"></div>
<div id="factors"></div>
</div>
<div class="card">
<div id="map"></div>
<div class="grad" style="margin-top:10px"></div>
<div class="legend"><span>0 %</span><span id="heatSt">${t.heatLbl}</span><span>80 %+</span></div>
</div>
</div>
<div class="card">
<h2>${t.h36}</h2>
<div id="selLbl"></div>
<div id="tl"></div>
</div>
<div class="card">
<h2>${t.space}</h2>
<div class="grid" id="sw"></div>
</div>
<div class="card">
<h2>${t.clouds}</h2>
<table><thead><tr>${t.th.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody id="mods"></tbody></table>
</div>`;
}

function spotsMarkup(l, d) {
  const es = l === 'es', n = esc(d.name[l]);
  return `<div class="card prose" id="spots" data-d="${d.slug}"><h2>${es ? `Mejores sitios para ver auroras en ${n}` : `Best northern lights spots in ${n}`}</h2>
<p class="mute">${es ? '¿Has estado? Vota con 👍 o 👎 los sitios que te han funcionado: los más votados suben arriba.' : 'Been there? Vote 👍 or 👎 for the spots that worked for you: the best-rated rise to the top.'}</p>
<ol class="spots">${SPOTS[d.slug].map(s => `<li data-id="${s.id}"><div><b>${esc(s.name)}</b><p>${esc(s[l])}</p><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener">${es ? 'Ver en Google Maps' : 'Open in Google Maps'}</a></div><div class="vote"><button type="button" data-v="1" aria-label="${es ? 'Me gusta' : 'Thumbs up'}">👍 <span>0</span></button><button type="button" data-v="-1" aria-label="${es ? 'No me gusta' : 'Thumbs down'}">👎 <span>0</span></button></div></li>`).join('')}</ol>
<p class="mute">${es ? 'Ubicaciones aproximadas: comprueba el acceso, el estado de la carretera y la seguridad antes de ir.' : 'Approximate locations: check access, road conditions and safety before you go.'}</p></div>`;
}
function destLinks(l, current) {
  return `<ul class="dest">${DESTINATIONS.filter(d => d !== current).map(d => `<li><a href="${url.dest(l, d)}">${esc(d.name[l])}</a> <span>${esc(d.country[l])}</span><span class="pp" data-pp="${d.slug}"></span></li>`).join('')}</ul>`;
}

function page({ l, path: p, alt, title, desc, h1, lead, body, data = {}, app = true, jsonld }) {
  const t = UI[l], o = l === 'es' ? 'en' : 'es';
  const dataAttr = Object.entries(data).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${p}">
<link rel="alternate" hreflang="${l}" href="${SITE}${p}">
<link rel="alternate" hreflang="${o}" href="${SITE}${alt}">
<link rel="alternate" hreflang="x-default" href="${SITE}${l === 'en' ? p : alt}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${p}">
<meta property="og:image" content="${SITE}/icon-512.png">
<meta property="og:locale" content="${l === 'es' ? 'es_ES' : 'en_GB'}">
<meta name="theme-color" content="#07131f">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icon-192.png">
${app ? '<link rel="stylesheet" href="/vendor/leaflet.css">\n<link rel="stylesheet" href="/vendor/maplibre-gl.css">\n' : ''}<link rel="stylesheet" href="/app.css?v=${V}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>\n` : ''}</head>
<body${dataAttr}>
<header class="site"><a class="brand" href="${url.home(l)}">${t.brand}</a><a href="${alt}" hreflang="${o}" lang="${o}">${t.other}</a></header>
<main>
<h1>${esc(h1)}</h1>
${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
${app ? appMarkup(l) : ''}
${body}
<div class="card" id="src">
${app ? '<p id="st"></p>' : ''}
<p>${t.sources}</p>
<p>${t.method}</p>
<p><a href="${url.privacy(l)}">${t.privacy}</a></p>
</div>
</main>
${app ? `<script src="/vendor/leaflet.js"></script>
<script src="/vendor/maplibre-gl.js"></script>
<script src="/vendor/leaflet-maplibre-gl.js"></script>
<script src="/model.js?v=${V}"></script>
<script src="/app.js?v=${V}"></script>` : ''}
</body>
</html>
`;
}

function write(p, html) {
  const f = path.join(OUT, p.endsWith('/') ? p + 'index.html' : p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

const pages = [];
for (const l of ['es', 'en']) {
  const o = l === 'es' ? 'en' : 'es', H = HOME[l], t = UI[l];
  // inicio
  const faq = `<div class="card prose"><h2>${l === 'es' ? 'Preguntas frecuentes' : 'FAQ'}</h2>${H.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>`;
  write(url.home(l), page({
    l, path: url.home(l), alt: url.home(o), title: H.title, desc: H.desc, h1: H.h1, lead: H.lead,
    body: `<div class="card prose"><h2>${t.destTitle}</h2>${destLinks(l)}</div>${faq}`,
    jsonld: { '@context': 'https://schema.org', '@type': 'WebApplication', name: t.brand, url: SITE + url.home(l), applicationCategory: 'TravelApplication', operatingSystem: 'Any', inLanguage: l, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } },
  }));
  pages.push([url.home(l), url.home(o)]);
  // destinos
  for (const d of DESTINATIONS) {
    const n = d.name[l];
    const title = l === 'es' ? `Auroras boreales en ${n} hoy: probabilidad y previsión en directo` : `Northern lights in ${n} tonight: live aurora forecast`;
    const desc = l === 'es'
      ? `Probabilidad de ver auroras en ${n} (${d.country.es}) ahora y en las próximas 36 horas: actividad solar, nubes y mapa de calor. Consejos y mejores sitios.`
      : `Chance of seeing the aurora in ${n} (${d.country.en}) now and over the next 36 hours: solar activity, clouds and heat map. Tips and best spots.`;
    const h1 = l === 'es' ? `Probabilidad de auroras en ${n}` : `Aurora forecast for ${n}`;
    const body = `<div class="card prose"><h2>${l === 'es' ? `Ver auroras en ${esc(n)}` : `Seeing the northern lights in ${esc(n)}`}</h2>${d.text[l].map(x => `<p>${esc(x)}</p>`).join('')}
<h3>${t.when}</h3><ul>${d.tips[l].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
${spotsMarkup(l, d)}
<div class="card prose"><h2>${t.more}</h2>${destLinks(l, d)}</div>`;
    write(url.dest(l, d), page({
      l, path: url.dest(l, d), alt: url.dest(o, d), title, desc, h1, lead: '', body,
      data: { lat: d.lat, lon: d.lon, place: `${n}, ${d.country[l]}` },
      jsonld: { '@context': 'https://schema.org', '@type': 'WebPage', name: title, inLanguage: l, about: { '@type': 'Place', name: n, geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lon } } },
    }));
    pages.push([url.dest(l, d), url.dest(o, d)]);
  }
  // privacidad
  const priv = l === 'es'
    ? ['Esta web no pide registro ni guarda datos personales en ningún servidor.', 'El último punto consultado y algunos datos de previsión se guardan solo en tu navegador (almacenamiento local) para que la página cargue más rápido. Puedes borrarlos desde los ajustes del navegador.', 'Si usas "Mi ubicación", la posición se usa en tu dispositivo para calcular la previsión y se envía redondeada (unos 1 km) a nuestro servidor para pedir el tiempo. No la asociamos a ti ni la usamos para nada más.', 'La web está alojada en Cloudflare, que puede registrar datos técnicos de las visitas (como la dirección IP) por seguridad. El mapa se carga desde OpenFreeMap.', 'Si en el futuro se muestran anuncios (Google AdSense), se pedirá tu consentimiento antes de usar cookies publicitarias, y esta página se actualizará.']
    : ['This site does not ask you to register and does not store personal data on any server.', 'The last spot you checked and some forecast data are stored only in your browser (local storage) so the page loads faster. You can clear them in your browser settings.', 'If you use "My location", your position is used on your device to calculate the forecast and is sent, rounded to about 1 km, to our server to request the weather. It is not linked to you or used for anything else.', 'The site is hosted on Cloudflare, which may log technical visit data (such as the IP address) for security. The map is loaded from OpenFreeMap.', 'If ads (Google AdSense) are shown in the future, your consent will be requested before any advertising cookies are used, and this page will be updated.'];
  write(url.privacy(l), page({ l, path: url.privacy(l), alt: url.privacy(o), title: t.privacy + ' · ' + t.brand, desc: t.privacy, h1: t.privacy, lead: '', app: false, body: `<div class="card prose">${priv.map(x => `<p>${esc(x)}</p>`).join('')}</div>` }));
}

// sitemap y robots
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(([p, a]) => `<url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><xhtml:link rel="alternate" hreflang="${p.startsWith('/en/') ? 'en' : 'es'}" href="${SITE}${p}"/><xhtml:link rel="alternate" hreflang="${a.startsWith('/en/') ? 'en' : 'es'}" href="${SITE}${a}"/></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${pages.length} páginas generadas para ${SITE}`);
