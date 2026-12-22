// Genera los mapas SVG de las páginas de curiosidades (uno por idioma) en public/img/esquemas/.
// Necesita d3-geo, topojson-client y world-atlas, que no están en el repo:
//   mkdir -p /tmp/geo && cd /tmp/geo && npm i d3-geo topojson-client world-atlas
//   NODE_PATH=/tmp/geo/node_modules node tools/curio-maps.mjs   (desde la raíz del repo)
//   raros-<l>.svg  sitios a latitudes bajas donde se vieron auroras en grandes tormentas
//   ovalo-<l>.svg  vista desde el polo: el óvalo auroral rodea el polo magnético, no el geográfico
import { createRequire } from 'module';
import { writeFileSync } from 'fs';
const require = createRequire(process.env.NODE_PATH ? process.env.NODE_PATH + '/' : import.meta.url);
const d3 = require('d3-geo'), topo = require('topojson-client');
const world = require('world-atlas/land-50m.json');
const land = topo.feature(world, world.objects.land);
const OUT = new URL('../public/img/esquemas/', import.meta.url).pathname;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LANGS = ['es', 'en', 'fr', 'it', 'de', 'zh'];

// [lon, lat, año, nombres por idioma, ancla del texto]
const SPOTS = [
  [-74.1, 4.6, '1859', { es: 'Colombia', en: 'Colombia', fr: 'Colombie', it: 'Colombia', de: 'Kolumbien', zh: '哥伦比亚' }, 'end'],
  [-79.5, 21.8, '1859', { es: 'Cuba', en: 'Cuba', fr: 'Cuba', it: 'Cuba', de: 'Kuba', zh: '古巴' }, 'end'],
  [-156.3, 20.8, '1859', { es: 'Hawái', en: 'Hawaii', fr: 'Hawaï', it: 'Hawaii', de: 'Hawaii', zh: '夏威夷' }, 'start'],
  [-16.5, 28.4, '1770 · 2024', { es: 'Canarias', en: 'Canary Islands', fr: 'Canaries', it: 'Canarie', de: 'Kanaren', zh: '加那利群岛' }, 'end'],
  [-5.35, 36.1, '1938', { es: 'Gibraltar', en: 'Gibraltar', fr: 'Gibraltar', it: 'Gibilterra', de: 'Gibraltar', zh: '直布罗陀' }, 'end'],
  [14.2, 37.4, '1938', { es: 'Sicilia', en: 'Sicily', fr: 'Sicile', it: 'Sicilia', de: 'Sizilien', zh: '西西里' }, 'start'],
  [-64.8, 32.3, '1938', { es: 'Bermudas', en: 'Bermuda', fr: 'Bermudes', it: 'Bermuda', de: 'Bermuda', zh: '百慕大' }, 'start'],
  [-99.0, 31.0, '1989', { es: 'Texas', en: 'Texas', fr: 'Texas', it: 'Texas', de: 'Texas', zh: '得克萨斯' }, 'end'],
  [-81.7, 28.0, '1989', { es: 'Florida', en: 'Florida', fr: 'Floride', it: 'Florida', de: 'Florida', zh: '佛罗里达' }, 'start'],
  [-107.4, 24.8, '2024', { es: 'Sinaloa', en: 'Sinaloa', fr: 'Sinaloa', it: 'Sinaloa', de: 'Sinaloa', zh: '锡那罗亚' }, 'end'],
];

function raros(l) {
  const W = 900, H = 520;
  const proj = d3.geoEquirectangular().fitExtent([[10, 10], [W - 10, H - 10]], { type: 'MultiPoint', coordinates: [[-165, 2], [32, 62]] });
  const path = d3.geoPath(proj);
  const grat = d3.geoGraticule().step([30, 15])();
  const dots = SPOTS.map(([lo, la, y, n, a]) => {
    const [x, yy] = proj([lo, la]), dx = a === 'end' ? -12 : 12;
    return `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="9" fill="#ff4d6d" opacity=".25"/><circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="4.5" fill="#ff6b81"/>`
      + `<text x="${(x + dx).toFixed(1)}" y="${(yy - 2).toFixed(1)}" text-anchor="${a}" font-size="15" font-weight="700" fill="#e8eefc">${esc(n[l])}</text>`
      + `<text x="${(x + dx).toFixed(1)}" y="${(yy + 15).toFixed(1)}" text-anchor="${a}" font-size="13" fill="#ffb3c0">${y}</text>`;
  }).join('');
  const eq = proj([-165, 0])[1];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Inter,system-ui,sans-serif">
<rect width="${W}" height="${H}" rx="18" fill="#071021"/>
<path d="${path(grat)}" fill="none" stroke="#14223d" stroke-width="1"/>
<path d="${path(land)}" fill="#1a2a47" stroke="#2c4066" stroke-width=".6"/>
<line x1="10" x2="${W - 10}" y1="${eq.toFixed(1)}" y2="${eq.toFixed(1)}" stroke="#3cf0c8" stroke-opacity=".35" stroke-dasharray="6 6"/>
${dots}
</svg>`;
}

const OVAL = {
  es: { np: 'Polo Norte', mp: 'Polo magnético', ov: 'Óvalo auroral', lap: 'Laponia', ice: 'Islandia', can: 'Canadá', ala: 'Alaska', sib: 'Siberia' },
  en: { np: 'North Pole', mp: 'Magnetic pole', ov: 'Auroral oval', lap: 'Lapland', ice: 'Iceland', can: 'Canada', ala: 'Alaska', sib: 'Siberia' },
  fr: { np: 'Pôle Nord', mp: 'Pôle magnétique', ov: 'Ovale auroral', lap: 'Laponie', ice: 'Islande', can: 'Canada', ala: 'Alaska', sib: 'Sibérie' },
  it: { np: 'Polo Nord', mp: 'Polo magnetico', ov: 'Ovale aurorale', lap: 'Lapponia', ice: 'Islanda', can: 'Canada', ala: 'Alaska', sib: 'Siberia' },
  de: { np: 'Nordpol', mp: 'Magnetpol', ov: 'Polarlichtoval', lap: 'Lappland', ice: 'Island', can: 'Kanada', ala: 'Alaska', sib: 'Sibirien' },
  zh: { np: '北极点', mp: '地磁极', ov: '极光椭圆带', lap: '拉普兰', ice: '冰岛', can: '加拿大', ala: '阿拉斯加', sib: '西伯利亚' },
};

function ovalo(l) {
  const W = 640, H = 640, t = OVAL[l];
  const proj = d3.geoAzimuthalEqualArea().rotate([0, -90]).clipAngle(48).fitExtent([[20, 20], [W - 20, H - 20]], { type: 'Sphere' });
  const path = d3.geoPath(proj);
  const gm = [-72.7, 80.7]; // polo geomagnético norte (aprox.)
  const ring = r => path(d3.geoCircle().center(gm).radius(r).precision(2)());
  const P = c => proj(c).map(v => v.toFixed(1));
  const lab = (c, s, o = {}) => { const [x, y] = P(c); return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${o.fs || 15}" font-weight="${o.fw || 600}" fill="${o.fill || '#9fb0cf'}">${esc(s)}</text>`; };
  const [nx, ny] = P([0, 90]), [mx, my] = P(gm);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Inter,system-ui,sans-serif">
<defs><clipPath id="c"><path d="${path({ type: 'Sphere' })}"/></clipPath></defs>
<rect width="${W}" height="${H}" rx="18" fill="#071021"/>
<g clip-path="url(#c)"><path d="${path({ type: 'Sphere' })}" fill="#0a1830"/>
<path d="${path(d3.geoGraticule().step([30, 10])())}" fill="none" stroke="#14223d"/>
<path d="${path(land)}" fill="#1a2a47" stroke="#2c4066" stroke-width=".6"/>
<path d="${ring(26)} ${ring(19)}" fill="#2bd68c" fill-opacity=".35" fill-rule="evenodd" stroke="#3cf0c8" stroke-opacity=".6"/></g>
<circle cx="${nx}" cy="${ny}" r="6" fill="#e8eefc"/><text x="${nx}" y="${(+ny - 12).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="#e8eefc">${esc(t.np)}</text>
<circle cx="${mx}" cy="${my}" r="6" fill="#ffe628"/><text x="${mx}" y="${(+my + 24).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="#ffe628">${esc(t.mp)}</text>
${lab([22, 68.5], t.lap, { fill: '#e8eefc' })}${lab([-19, 65], t.ice, { fill: '#e8eefc' })}${lab([-105, 60], t.can, { fill: '#e8eefc' })}${lab([-152, 64], t.ala, { fill: '#e8eefc' })}${lab([95, 62], t.sib, { fill: '#e8eefc' })}
${lab([-160, 76], t.ov, { fill: '#3cf0c8', fw: 700, fs: 16 })}
</svg>`;
}

for (const l of LANGS) {
  writeFileSync(OUT + `raros-${l}.svg`, raros(l));
  writeFileSync(OUT + `ovalo-${l}.svg`, ovalo(l));
}
console.log('mapas de curiosidades generados');
