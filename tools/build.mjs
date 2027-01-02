// Genera las páginas estáticas de public/ (inicio, destinos, privacidad, sitemap) en español e inglés.
// Uso:  node tools/build.mjs   (el dominio, la analítica y AdSense se configuran en tools/site.json)
import { applyMarks } from './marks.mjs';
import fs from 'fs';
import path from 'path';
import { DESTINATIONS, SPOTS } from './destinations.mjs';
import { LANG_META, UI_X, HOME_X, PRIV_X, DEST_X, SPOT_X } from './i18n.mjs';
import { UI2, PRIV_PUSH, SUG, PRIV_SUG, PRIV_STATS } from './ui2.mjs';
import { GUIDES as GUIDES_ALL, GUIDE_LANGS, GUIDE_INDEX, MOVED } from './guides.mjs';
// guías que existen en el idioma que se está generando (las nuevas pueden empezar solo en es/en)
let GUIDES = GUIDES_ALL;
import { CURIOS, CURIO_GROUPS, CURIO_INDEX } from './curios.mjs';
import { CFIGS } from './curio-figs.mjs';
import { DEST_DATA, COUNTRY } from './seo-x.mjs';
import { MIDLAT, ML_UI } from './midlat.mjs';
import { FWEEKS, FC, FLOCAL, FLV, FCOL, FNEWS, FREG } from './forecast.mjs';
import { WEEKS, WK, WK_LANGS, weekStats, kpBars, G as GSC, LV as WLV, f1, moons as wkMoons } from './weekly.mjs';
import { PRESS } from './press.mjs';
import { SOUTH_UI, SOUTH_MONTHS } from './south.mjs';
import { ABOUT } from './about.mjs';
import { METHOD } from './method.mjs';
import { climBlock, climRows } from './climate-table.mjs';
import { PLAN_X } from './planner-extra.mjs';
import { ACC_FAQ, SITE_MAP, SITE_L } from './pages-extra.mjs';
import { LOCAL_ES_EN } from './local-es-en.mjs';
import { LOCAL_FR } from './local-fr.mjs';
import { LOCAL_IT } from './local-it.mjs';
import { LOCAL_DE } from './local-de.mjs';
import { LOCAL_ZH } from './local-zh.mjs';
// guía local de los 10 destinos principales: LOCAL[slug][l] = { sec, faq }
const LOCAL = Object.fromEntries(Object.keys(LOCAL_ES_EN).map(k => [k, { ...LOCAL_ES_EN[k], fr: LOCAL_FR[k], it: LOCAL_IT[k], de: LOCAL_DE[k], zh: LOCAL_ZH[k] }]));
const LOCAL_H = { es: n => `Guía local de ${n}`, en: n => `${n} local guide`, fr: n => `Guide local de ${n}`, it: n => `Guida locale di ${n}`, de: n => `Vor-Ort-Ratgeber ${n}`, nl: n => `Lokale gids ${n}`, sv: n => `Lokal guide för ${n}`, no: n => `Lokal guide for ${n}`, fi: n => `Paikallisopas: ${n}`, ru: n => `Местный гид: ${n}`, zh: n => `${n}当地指南` };
const localMarkup = (l, d, n) => { const G = LOCAL[d.slug] && LOCAL[d.slug][l]; return G ? `<div class="card prose cols local"><h2>${esc(LOCAL_H[l](n))}</h2>${G.sec.map(x => `<h3>${esc(x.h)}</h3>${x.p.map(y => `<p>${esc(y)}</p>`).join('')}`).join('')}</div>` : ''; };
const ABOUT_ME = {
  es: 'Soy ingeniero de datos. Hoy soy coordinador de viajes en grupo: he coordinado unos 15 viajes, cada uno a un destino distinto, entre ellos la Laponia finlandesa (Rovaniemi) y la sueca (Kiruna y Abisko). También he ido a ver auroras por mi cuenta a Noruega y como viajero a Siberia. NowAurora junta las dos cosas: los datos que miraba cada noche con un grupo esperando y lo que he aprendido sobre el terreno.',
  en: 'I am a data engineer. Today I coordinate group trips: I have led around 15 trips, each to a different destination, including Finnish Lapland (Rovaniemi) and Swedish Lapland (Kiruna and Abisko). I have also chased the northern lights on my own in Norway and as a traveller in Siberia. NowAurora brings both together: the data I checked every night with a group waiting, and what I have learned on the ground.',
  fr: 'Je suis ingénieur informaticien et j\'ai travaillé comme ingénieur de données. Aujourd\'hui je coordonne des voyages de groupe : j\'en ai accompagné une quinzaine, chacun vers une destination différente, dont la Laponie finlandaise (Rovaniemi) et suédoise (Kiruna et Abisko). Je suis aussi allé voir des aurores par mes propres moyens en Norvège et en tant que voyageur en Sibérie. NowAurora réunit les deux : les données que je consultais chaque nuit avec un groupe qui attendait, et ce que j\'ai appris sur le terrain.',
  it: 'Sono data engineer. Oggi coordino viaggi di gruppo: ne ho accompagnati una quindicina, ognuno verso una destinazione diversa, tra cui la Lapponia finlandese (Rovaniemi) e svedese (Kiruna e Abisko). Sono andato a vedere l\'aurora anche per conto mio in Norvegia e da viaggiatore in Siberia. NowAurora unisce le due cose: i dati che controllavo ogni notte con un gruppo in attesa e ciò che ho imparato sul campo.',
  de: 'Ich bin Informatikingenieur und habe früher als Data Engineer gearbeitet. Heute koordiniere ich Gruppenreisen: Rund 15 Reisen habe ich begleitet, jede an ein anderes Ziel, darunter das finnische (Rovaniemi) und das schwedische Lappland (Kiruna und Abisko). Polarlichter habe ich außerdem auf eigene Faust in Norwegen und als Reisender in Sibirien gesucht. NowAurora verbindet beides: die Daten, die ich jede Nacht mit einer wartenden Gruppe geprüft habe, und das, was ich vor Ort gelernt habe.',
  nl: 'Ik ben computeringenieur en werkte eerder als data engineer. Nu ben ik coördinator van groepsreizen: ik heb zo\'n 15 reizen begeleid, elk naar een andere bestemming, waaronder Fins Lapland (Rovaniemi) en Zweeds Lapland (Kiruna en Abisko). Noorderlicht heb ik daarnaast op eigen houtje in Noorwegen gezocht en als reiziger in Siberië. NowAurora brengt beide samen: de gegevens die ik elke nacht met een wachtende groep checkte, en wat ik ter plekke heb geleerd.',
  sv: 'Jag är dataingenjör och har tidigare jobbat som data engineer. Nu är jag reseledare för gruppresor: jag har lett ett femtontal resor, var och en till ett annat resmål, bland dem finska Lappland (Rovaniemi) och svenska Lappland (Kiruna och Abisko). Norrsken har jag dessutom letat efter på egen hand i Norge och som resenär i Sibirien. NowAurora förenar båda: de data jag kollade varje natt med en grupp som väntade, och det jag har lärt mig på plats.',
  no: 'Jeg er dataingeniør og har tidligere jobbet som data engineer. Nå er jeg reiseleder for gruppereiser: jeg har ledet rundt 15 turer, hver til et nytt reisemål, blant dem finsk Lappland (Rovaniemi) og svensk Lappland (Kiruna og Abisko). Nordlys har jeg i tillegg jaktet på egen hånd i Norge og som reisende i Sibir. NowAurora forener begge deler: dataene jeg sjekket hver natt med en gruppe som ventet, og det jeg har lært på stedet.',
  fi: 'Olen tietotekniikan insinööri ja työskentelin aiemmin data engineerinä. Nyt olen ryhmämatkojen matkanjohtaja: olen johtanut noin 15 matkaa, jokaisen eri kohteeseen, muun muassa Suomen Lappiin (Rovaniemi) ja Ruotsin Lappiin (Kiiruna ja Abisko). Revontulia olen lisäksi etsinyt omin päin Norjassa ja matkailijana Siperiassa. NowAurora yhdistää molemmat: datan, jota tarkistin joka yö odottavan ryhmän kanssa, ja sen, mitä olen oppinut paikan päällä.',
  ru: 'Я инженер-программист, раньше работал дата-инженером. Сейчас я руководитель групповых путешествий: провёл около 15 поездок, каждую в новое направление, в том числе в финскую Лапландию (Рованиеми) и шведскую Лапландию (Кируна и Абиско). Кроме того, я искал сияние сам в Норвегии и как путешественник в Сибири. NowAurora объединяет и то и другое: данные, которые я проверял каждую ночь с ожидающей группой, и то, чему научился на месте.',
  zh: '我是计算机工程师，曾做过数据工程师。现在我担任团体旅行领队，已带过约15个团，每次去不同的目的地，其中包括芬兰拉普兰（罗瓦涅米）和瑞典拉普兰（基律纳和阿比斯库）。我还自己去挪威追过极光，也以游客身份去过西伯利亚。NowAurora把这两件事结合在一起：每晚带着等待的团员查看的数据，以及我在实地学到的经验。',
};
import { KP } from './kp.mjs';
import { SUN } from './sun.mjs';
import { EXP } from './expert.mjs';
import { CAMS, CAMS_T } from './cams.mjs';
import { MG_ST } from './magnow.mjs';
const camsMarkup = (l, d, n) => { const C = CAMS[d.slug] || [], T = CAMS_T[l] || CAMS_T.en; return `<div class="card prose cams" id="camsC"${C.length ? '' : ' hidden'}><h2>📷 ${esc(T.h(n))}</h2><p>${esc(T.p)}</p><div class="camcar" id="camCar" data-d="${d.slug}" hidden><button type="button" class="cprev" aria-label="←">‹</button><div class="ctrack" id="camTrack"></div><button type="button" class="cnext" aria-label="→">›</button></div><p class="mute small" id="camCred" hidden>Webcams provided by <a href="https://www.windy.com/" target="_blank" rel="noopener">windy.com</a></p>${C.length ? `<ul>${C.map(([nm, u, k]) => `<li><a href="${u}" rel="noopener" target="_blank">${esc(nm)}</a> <span class="mute small">· ${esc(T[k])}</span></li>`).join('')}</ul>` : ''}</div><script defer src="/cams.js?v=${V}"></script>`; };
import { CTRY, CTRY_UI } from './countries.mjs';
import { HOME_NEW, SEO_HOME } from './home-new.mjs';
import { TOURS, gygSearch, viatorSearch } from './affiliates.mjs';
import { WIDGET } from './widget-page.mjs';
import { PLANNER } from './planner-page.mjs';
import { ACC } from './accuracy-page.mjs';
import { V2, G_ICON, TAB_ORDER, G_SHORT, G_ORDER } from './v2.mjs';
import { CMP_MOVED, buildCompare, cmpPaths } from './compare-build.mjs';
import { LOG_DESTS } from '../src/ledger-dests.js';
import { ROUTES } from './routes.mjs';
import { TIPS, TIP_H, TIP_R } from './tips.mjs';
import { TZ } from '../src/tz.js';
import { OL } from './outlook.mjs';
const CLIMATE = JSON.parse(fs.readFileSync(new URL('./climate.json', import.meta.url), 'utf8'));
import { FIGS } from './figures.mjs';
import { PLAN, moons } from './plan.mjs';
import { PHOTOS, THUMBS, PH_TAG, ABOUT_PH, OWN, PHC, PRIV_PHOTO, GUIDE_PH, GUIDE_GROUPS } from './photos.mjs';
// lista de guías agrupada y con miniatura (portada e índice de guías)
// Sin fotos en la lista (Jesús, 19 dic): GUIDE_PH se queda en photos.mjs por si más adelante hay colección propia
const gRow = (u, ic, bg, h, d, f) => `<a href="${u}" data-f="${f}" data-s="${esc((h + ' ' + d).toLowerCase())}"><span class="gi" style="background:${bg}">${ic}</span><span class="gt"><b>${esc(h)}</b><span>${esc(d)}</span></span><span class="t">›</span></a>`;
const gRows = l => { const G = GUIDE_INDEX[l]; return GUIDES.filter(g => !(g.movedTo && g.movedTo[l])).sort((a, b) => (G_ORDER.indexOf(a.id) + 99) % 99 - (G_ORDER.indexOf(b.id) + 99) % 99).map(g => { const [ic, bg, f] = G_ICON[g.id] || ['📘', '#14304a', [1]]; return gRow(G.path_(g.slug[l]), ic, bg, g[l].short, (G_SHORT[l] && G_SHORT[l][g.id]) || g[l].desc.split(/(?<=[.!?。])\s/)[0], f.join(' ')); }).join(''); };
const guideLi = (l, g, desc) => { const G = GUIDE_INDEX[l]; return `<li><div><a href="${G.path_(g.slug[l])}">${esc(g[l].short)}</a>${desc ? `<span>${esc(desc(g))}</span>` : ''}</div></li>`; };
const OPEN_ALL = { es: 'Abrir todo', en: 'Open all', fr: 'Tout ouvrir', it: 'Apri tutto', de: 'Alle öffnen', zh: '全部展开' }, CLOSE_ALL = { es: 'Cerrar todo', en: 'Close all', fr: 'Tout fermer', it: 'Chiudi tutto', de: 'Alle schließen', zh: '全部收起' };
const guideGroups = (l, desc, H = 'h3') => GUIDE_GROUPS.map(gr => { const gs = gr.ids.map(id => GUIDES.find(g => g.id === id)).filter(g => g && !(g.movedTo && g.movedTo[l])); return gs.length ? `<${H} class="ggh" id="${gr.id}">${esc(gr.h[l])}</${H}><ul class="guides gl">${gs.map(g => guideLi(l, g, desc)).join('')}</ul>` : ''; }).join('') + (() => { const rest = GUIDES.filter(g => !GUIDE_GROUPS.some(gr => gr.ids.includes(g.id))); return rest.length ? `<ul class="guides gl">${rest.map(g => guideLi(l, g, desc)).join('')}</ul>` : ''; })();
import '../public/model.js';
import { HUBS, REGIONS, KP_FIX } from './regions-en.mjs';
import { REGION_RICH } from './regions-rich.mjs';
import './i18n-sv-x.mjs';
import './i18n-no-x.mjs';
import './i18n-fi-x.mjs';
import './i18n-ru-x.mjs';
const AM = globalThis.AuroraModel;

const CONF = JSON.parse(fs.readFileSync(new URL('./site.json', import.meta.url), 'utf8'));
const SITE = (process.env.SITE_URL || CONF.siteUrl).replace(/\/$/, '');
const MOVED_ALL = [...MOVED, ...CMP_MOVED];
// «Cómo calculamos» va dentro de «¿Acertamos?» como desplegables (Jesús, 28 dic)
const MANCHOR = l => l === 'es' ? 'como-calculamos' : 'method';
for (const [l, M] of Object.entries(METHOD)) { if (!ACC[l]) continue; MOVED_ALL.push([M.path, ACC[l].path + '#' + MANCHOR(l)]); M.path = ACC[l].path + '#' + MANCHOR(l); }
// curiosidades: una sola página con anclas (28 dic)
for (const [l, C] of Object.entries(CURIO_INDEX)) { const old = C.path_; for (const c of CURIOS) if (c[l]) MOVED_ALL.push([old(c.slug[l]), C.path + '#' + c.slug[l]]); C.path_ = s => C.path + '#' + s; }
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../public');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const V = Date.now().toString(36); // evita que el navegador use app.js/app.css viejos

const LANGS = Object.keys(LANG_META);
const OG = []; // imágenes de vista previa que genera tools/og.mjs
const url = { home: l => LANG_META[l].home, dest: (l, d) => LANG_META[l].dest(d), privacy: l => LANG_META[l].privacy };
const cPath = (l, c) => LANG_META[l].dest({ slug: c.slug[l], en: c.slug[l] });
const cOf = d => CTRY.find(c => c.dests.includes(d.slug));
// textos de un destino / spot en cualquier idioma
// Primera frase de cada destino: responde «¿auroras esta noche?». El Worker la cambia en cada visita por las cifras
// del momento (src/tonight.js); esto es lo que se ve si no hay datos.
const TONIGHT_FB = {
  es: n => `¿Habrá auroras esta noche en ${n}? Aquí tienes la probabilidad de verlas ahora y hora a hora, con nubes, actividad solar, oscuridad y Luna.`,
  en: n => `Will you see the northern lights in ${n} tonight? Here is your chance right now and hour by hour, from clouds, solar activity, darkness and the Moon.`,
  fr: n => `Des aurores ce soir à ${n} ? Voici la probabilité de les voir maintenant et heure par heure, selon les nuages, l'activité solaire, l'obscurité et la Lune.`,
  it: n => `Aurora stanotte a ${n}? Ecco la probabilità di vederla adesso e ora per ora, con nuvole, attività solare, buio e Luna.`,
  de: n => `Polarlichter heute Nacht in ${n}? Hier ist deine Chance jetzt und Stunde für Stunde, aus Wolken, Sonnenaktivität, Dunkelheit und Mond.`,
  nl: n => `Noorderlicht vannacht in ${n}? Hier is je kans nu en per uur, op basis van bewolking, zonneactiviteit, duisternis en de maan.`,
  sv: n => `Norrsken i ${n} i natt? Här är din chans nu och per timme, utifrån moln, solaktivitet, mörker och månen.`,
  no: n => `Nordlys i ${n} i natt? Her er sjansen din nå og per time, ut fra skyer, solaktivitet, mørke og månen.`,
  fi: n => `Revontulia tänä yönä kohteessa ${n}? Tässä mahdollisuutesi nyt ja tunneittain pilvien, auringon aktiivisuuden, pimeyden ja kuun perusteella.`,
  ru: n => `Северное сияние сегодня (${n})? Вот ваш шанс сейчас и по часам с учётом облаков, солнечной активности, темноты и Луны.`,
  zh: n => `今晚在${n}能看到极光吗？这里是现在和逐小时的概率，综合云量、太阳活动、天色和月亮。`,
};
// Bloque de excursiones (afiliado GetYourGuide) en cada destino
const SYN_MS = 29.530588853 * 864e5;
function planMarkup(l, d) {
  const P = PLAN[l] || PLAN.en, n = dName(l, d), loc = LANG_META[l].loc.replace('_', '-');
  const MONTHS = d.south ? SOUTH_MONTHS : MONTHS_N, darkM = new Set(MONTHS.filter(m => darkHours(d.lat, d.lon, m).h >= 2));
  const f = t => new Date(t).toLocaleDateString(loc, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const now = Date.now(), rows = moons(now - SYN_MS, 6).filter(x => x.fu > now && (darkM.has(new Date(x.nw).getUTCMonth()) || darkM.has(new Date(x.fu).getUTCMonth()))).slice(0, 5);
  const g = GUIDES.find(x => x.id === 'epoca'), gl = g && g[l] ? ` ${esc(P.more)} <a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(g[l].short)}</a>.` : '';
  return `<div class="card prose plan"><h2>${esc(P.h(n))}</h2><p>${esc(P.nights)}</p><p>${esc(P.moon)}</p>${rows.length ? `<table class="dk"><thead><tr><th>${esc(P.th[0])}</th><th>${esc(P.th[1])}</th></tr></thead><tbody>${rows.map(x => `<tr><td>${x.nw < now ? '–' : f(x.nw)}</td><td>${f(x.fu)}</td></tr>`).join('')}</tbody></table><p class="mute">${esc(P.note)}${gl}</p>` : `<p class="mute">${gl}</p>`}<p><a class="cta sm" href="${PLANNER[l].path}?d=${d.slug}">${esc(PLANNER[l].open)} →</a></p></div>`;
}
function toursMarkup(l, d) {
  if (!CONF.toursOn) return '';
  const T = TOURS[l] || TOURS.en, n = dName(l, d), en = d.name ? d.name.en : n, cmp = 'nowaurora-' + d.slug;
  const g = GUIDES.find(x => x.id === 'excursion'), gl = g && g[l] ? `<a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(g[l].short)}</a>` : '';
  const card = ([h, s], q, vq) => `<li><div><a href="${gygSearch(l, q, cmp)}" rel="sponsored noopener" target="_blank">${esc(h)} ↗</a><span>${esc(s)}</span><a class="via" href="${viatorSearch(vq, cmp)}" rel="sponsored noopener" target="_blank">${esc(T.via)} ↗</a></div></li>`;
  return `<div class="card prose tours"><h2>${esc(T.h(n))}</h2><p>${esc(T.p)}</p><ul class="guides">${card(T.a, en + ' ' + (d.south ? T.south : T.aurora), en + ' ' + (d.south ? 'aurora australis' : 'northern lights'))}${card(T.b, en, en)}</ul>
<p class="disc">${esc(T.disc)}${gl ? ` ${esc(T.worth)} ${gl}` : ''}</p></div>`;
}
const dName = (l, d) => d.t ? d.t[l][0] : (DEST_X[l] && DEST_X[l][d.slug][0]) || d.name[l] || d.name.en;
const dCountry = (l, d) => d.t ? d.t[l][1] : (DEST_X[l] ? DEST_X[l][d.slug][1] : d.country[l]);
const dText = (l, d) => d.t ? d.t[l][2] : (DEST_X[l] ? DEST_X[l][d.slug][2] : d.text[l]);
const dTips = (l, d) => d.t ? d.t[l][3] : (DEST_X[l] ? DEST_X[l][d.slug][3] : d.tips[l]);
const sName = (l, s) => { if (s.t) return s.t[l][0]; const x = SPOT_X[s.id] || {}; return l === 'es' ? s.name : l === 'en' ? x.en || s.name : (x[l] && x[l][0]) || x.en || s.name; };
const sDesc = (l, s) => (s.t ? s.t[l][1] : l === 'es' || l === 'en' ? s[l] : SPOT_X[s.id][l][1]);

const ISO = { abisko: 'SE', siberia: 'RU', akureyri: 'IS', alta: 'NO', 'cabo-norte': 'NO', escocia: 'GB', fairbanks: 'US', groenlandia: 'GL', 'inari-saariselka': 'FI', 'islas-feroe': 'FO', kilpisjarvi: 'FI', kiruna: 'SE', levi: 'FI', lofoten: 'NO', lulea: 'SE', 'nueva-zelanda': 'NZ', reikiavik: 'IS', rovaniemi: 'FI', senja: 'NO', svalbard: 'SJ', tasmania: 'AU', tromso: 'NO', ushuaia: 'AR', whitehorse: 'CA', yellowknife: 'CA' };
const CONTACT = { es: 'Contacto', en: 'Contact', fr: 'Contact', it: 'Contatti', de: 'Kontakt', nl: 'Contact', sv: 'Kontakt', no: 'Kontakt', fi: 'Yhteystiedot', ru: 'Контакты', zh: '联系我们' };
const UI = {
  es: {
    brand: 'NowAurora', other: 'English', placeholder: 'Enlace de Google Maps, coordenadas (68.35, 18.83) o nombre de lugar',
    calc: 'Calcular', myloc: 'Mi ubicación', mapHint: 'El mapa de calor cubre toda la vista: muévelo o haz zoom.', pick: 'Elige un punto',
    heatLbl: 'mapa de calor para la hora elegida', h36: 'Próximas 36 horas · toca una hora', space: 'Clima espacial',
    clouds: 'Nubes por fuente en la hora elegida', th: ['Fuente', 'Total', 'Bajas', 'Medias', 'Altas'],
    sources: 'Fuentes: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>, <a href="https://www.swpc.noaa.gov/products/planetary-k-index">índice Kp</a>, <a href="https://kp.gfz-potsdam.de/">Hp30 de GFZ Potsdam</a> (CC BY 4.0) y viento solar en tiempo real (NOAA RTSW). Nubes: datos de <a href="https://api.met.no/">MET Norway</a> (CC BY 4.0), previsión MEPS y nubosidad observada del <a href="https://en.ilmatieteenlaitos.fi/open-data">Instituto Meteorológico de Finlandia</a> (CC BY 4.0). Mapa: <a href="https://openfreemap.org">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">colaboradores de OpenStreetMap</a>. Búsqueda: <a href="https://nominatim.org/">Nominatim</a>.',
    method: 'Es una estimación: probabilidad = actividad auroral visible desde el punto × oscuridad × cielo despejado × efecto de la Luna. OVATION solo cubre la próxima hora; más allá se usa la previsión de Kp.',
    lProb: 'Probabilidad', lCloud: 'Nubes', lBoth: 'Ambas',
    destTitle: 'Probabilidad de auroras por destino', privacy: 'Privacidad', when: 'Consejos', more: 'Otros destinos',
    spotsH: n => `Mejores sitios para ver auroras en ${n}`, spotsIntro: '¿Has estado? Vota con 👍 o 👎 los sitios que te han funcionado: los más votados suben arriba.',
    maps: 'Ver en Google Maps', up: 'Me gusta', down: 'No me gusta', spotsNote: 'Ubicaciones aproximadas: comprueba el acceso, el estado de la carretera y la seguridad antes de ir.',
    seeH: n => `Ver auroras en ${n}`, faqH: 'Preguntas frecuentes',
    title: n => `Auroras boreales en ${n} hoy: probabilidad y previsión en directo`, h1: n => `Probabilidad de auroras en ${n}`,
    desc: (n, c) => `Probabilidad de ver auroras en ${n} (${c}) ahora y en las próximas 36 horas: actividad solar, nubes y mapa de calor. Consejos y mejores sitios.`,
  },
  en: {
    brand: 'NowAurora', other: 'Español', placeholder: 'Google Maps link, coordinates (68.35, 18.83) or place name',
    calc: 'Calculate', myloc: 'My location', mapHint: 'The heat map covers the whole view: pan or zoom it.', pick: 'Pick a spot',
    heatLbl: 'heat map for the selected hour', h36: 'Next 36 hours · tap an hour', space: 'Space weather',
    clouds: 'Clouds by source at the selected hour', th: ['Source', 'Total', 'Low', 'Mid', 'High'],
    sources: 'Sources: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>, <a href="https://www.swpc.noaa.gov/products/planetary-k-index">Kp index</a>, <a href="https://kp.gfz-potsdam.de/">GFZ Potsdam Hp30</a> (CC BY 4.0) and real-time solar wind (NOAA RTSW). Clouds: data from <a href="https://api.met.no/">MET Norway</a> (CC BY 4.0), MEPS forecast and observed cloud cover from the <a href="https://en.ilmatieteenlaitos.fi/open-data">Finnish Meteorological Institute</a> (CC BY 4.0). Map: <a href="https://openfreemap.org">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. Search: <a href="https://nominatim.org/">Nominatim</a>.',
    method: 'This is an estimate: probability = aurora activity visible from the spot × darkness × clear sky × moon effect. OVATION only covers the next hour; beyond that the Kp forecast is used.',
    lProb: 'Probability', lCloud: 'Clouds', lBoth: 'Both',
    destTitle: 'Aurora forecast by destination', privacy: 'Privacy', when: 'Tips', more: 'Other destinations',
    spotsH: n => `Best northern lights spots in ${n}`, spotsIntro: 'Been there? Vote 👍 or 👎 for the spots that worked for you: the best-rated rise to the top.',
    maps: 'Open in Google Maps', up: 'Thumbs up', down: 'Thumbs down', spotsNote: 'Approximate locations: check access, road conditions and safety before you go.',
    seeH: n => `Seeing the northern lights in ${n}`, faqH: 'FAQ',
    title: n => `Northern lights in ${n} tonight: live aurora forecast`, h1: n => `Aurora forecast for ${n}`,
    desc: (n, c) => `Chance of seeing the aurora in ${n} (${c}) now and over the next 36 hours: solar activity, clouds and heat map. Tips and best spots.`,
  },
  ...UI_X,
};

const HOME0 = {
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

const HOME = { ...HOME0, ...HOME_X };

const ICON = {
  pin: '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-7.4 7-12a7 7 0 1 0-14 0c0 4.6 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  share: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v13M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>',
  bell: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/></svg>',
};
function appMarkup(l) {
  const t = UI[l], u = UI2[l];
  return `<div class="card search">
<form id="f">
<input id="q" placeholder="${esc(t.placeholder)}" autocomplete="off" aria-label="${esc(t.placeholder)}">
<button>${t.calc}</button>
<button type="button" class="alt" id="geo">${t.myloc}</button>
</form>
<div id="msg">${t.mapHint}</div>
</div>
<div class="top">
<section class="card hero" id="hero" aria-live="polite">
<div class="hero-top">
<div class="gauge" id="gauge"><div><b id="big">–</b><small id="bigW">${esc(u.now)}</small></div></div>
<div>
<div class="where">${ICON.pin}<span id="where"></span></div>
<div id="verdict">${t.pick}</div>
<div id="pmean" class="pmean"></div>
<div id="when"></div>
</div>
</div>
<div id="bestW" class="bestw"></div>
<div id="factors" class="chips"></div>
<div class="hrs" id="hrs" role="group"></div><div class="hl" id="hrsL"></div>
<p id="fresh" class="fresh"></p>
<div id="askBox" class="askbox" hidden></div>
<div class="actions"><button type="button" id="share">${ICON.share}${esc(u.share)}</button><button type="button" class="alt" id="alert" aria-expanded="false">${ICON.bell}${esc(u.alert)}</button></div>
<div id="alertBox" hidden></div>
<div class="kprow" id="kpRow"></div>
<div class="dialw"><svg id="dial" viewBox="0 0 300 300" tabindex="0" role="slider" aria-label="${esc(t.h36)}"></svg></div>
</section>
<div class="card">
<div id="map"></div>
<div class="layers" id="layers" role="group"><button type="button" data-m="prob" class="on">${t.lProb}</button><button type="button" data-m="cloud">${t.lCloud}</button><button type="button" data-m="both">${t.lBoth}</button></div>
<div class="grad" id="grad"></div>
<div class="legend"><span id="lg0">0 %</span><span id="heatSt">${t.heatLbl}</span><span id="lg1">60 %+</span></div>
</div>
</div>
<details class="card fold"><summary>${esc(u.tech)}</summary>
<h2>${t.space}</h2>
<div class="grid" id="sw"></div>
<h2 style="margin-top:18px">${t.clouds}</h2>
<table><thead><tr>${t.th.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody id="mods"></tbody></table>
</details>`;
}

// textos de la página de un destino: los del sur cambian "aurora boreal" por "aurora austral"
const UId = (l, d) => (d.south ? { ...UI[l], ...SOUTH_UI[l] } : UI[l]);
function spotsMarkup(l, d) {
  const t = UId(l, d), n = esc(dName(l, d));
  return `<div class="card prose" id="spots" data-d="${d.slug}"><h2>${t.spotsH(n)}</h2>
<p class="mute">${t.spotsIntro}</p>
<ol class="spots">${SPOTS[d.slug].map(s => `<li data-id="${s.id}"><div><b>${esc(sName(l, s))}</b><p>${esc(sDesc(l, s))}</p><a href="${s.url ? esc(s.url) : `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(s.q)}`}" target="_blank" rel="noopener">${t.maps}</a></div><div class="vote"><button type="button" data-v="1" aria-label="${t.up}">👍 <span>0</span></button><button type="button" data-v="-1" aria-label="${t.down}">👎 <span>0</span></button></div></li>`).join('')}</ol>
<p class="mute">${t.spotsNote}</p><p><button type="button" class="alt" data-sug data-dest="${d.slug}">${esc(SUG[l].spots)}</button></p></div>`;
}
// fotos de la comunidad: propias fijas + las aprobadas en el panel (public/photos.js las añade y cambia la cabecera si hay "de portada")
function photosMarkup(l, d) {
  const P = PHC[l], n = dName(l, d);
  const fig = img => `<figure><a href="/img/fotos/${img}-1200.jpg" target="_blank" rel="noopener"><img src="/img/fotos/${img}-600.jpg" alt="${esc(P.h(n))}" loading="lazy"></a><figcaption><b>📷 ${P.own}</b></figcaption></figure>`;
  return `<div class="card prose" id="cphotos" data-d="${d.slug}"><h2>${esc(P.h(n))}</h2><p class="mute">${esc(P.p)}</p><div class="cg" id="cg">${(OWN[d.slug] || []).map(fig).join('')}</div>
<button type="button" class="wide" data-ph>${esc(P.btn(n))}</button></div>
<dialog id="phDlg" class="dlg" aria-labelledby="phT"><form method="dialog" id="phF">
<h2 id="phT">${esc(P.t)}</h2><p class="mute">${esc(P.intro)}</p>
<label class="phpick" id="phPick"><input type="file" accept="image/*" id="phFile" hidden><img id="phPrev" alt="" hidden><span>${esc(P.pick)}</span></label>
<label class="fl">${esc(P.dest)}<select name="d">${DESTINATIONS.map(x => `<option value="${x.slug}"${x === d ? ' selected' : ''}>${esc(dName(l, x))}</option>`).join('')}</select></label>
<label class="fl">${esc(P.name)}<input name="name" maxlength="40" autocomplete="name" required></label>
<label class="fl">${esc(P.date)} <small>(${esc(P.dateAuto)})</small><input name="date" type="date"></label>
<label class="phok"><input type="checkbox" name="ok" value="1" required><span>${esc(P.ok)}</span></label>
<input name="web" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
<p id="phMsg" role="status"></p>
<div class="row"><button type="submit" value="send" id="phSend">${esc(P.send)}</button><button type="button" class="alt" id="phClose">${esc(P.close)}</button></div>
</form><script type="application/json" id="phData">${JSON.stringify({ l, own: P.own, change: P.change, sending: P.sending, done: P.done, err: P.err, limit: P.limit, need: P.need, bad: P.bad, send: P.send }).replace(/</g, '\\u003c')}</script></dialog>
<script defer src="/photos.js?v=${V}"></script>`;
}
function destLinks(l, current) {
  const li = list => `<ul class="dest">${list.filter(d => d !== current).map(d => `<li${THUMBS[d.slug] ? ` class="ph" style="--pi:url(/img/fotos/${THUMBS[d.slug][0]}-600.jpg);--php:${THUMBS[d.slug][1]}"` : ''}><a href="${url.dest(l, d)}">${esc(dName(l, d))}</a> <span>${esc(dCountry(l, d))}</span><span class="pp" data-pp="${d.slug}"></span></li>`).join('')}</ul>`;
  return `<p class="ctry">${CTRY.map(c => `<a href="${cPath(l, c)}">${esc(c.t[l][0])}</a>`).join(' · ')}</p>` + li(DESTINATIONS.filter(d => !d.south)) + `<h3 class="dsouth">${esc(SOUTH_UI[l].homeH)}</h3><p class="mute">${esc(SOUTH_UI[l].homeP)}</p>` + li(DESTINATIONS.filter(d => d.south));
}


// ---------- datos propios de cada destino (se calculan al generar las páginas) ----------
const MONTHS_N = [7, 8, 9, 10, 11, 0, 1, 2, 3]; // agosto → abril (en el sur, SOUTH_MONTHS)
const AND = { es: ' y ', en: ' and ', fr: ' et ', it: ' e ', de: ' und ', nl: ' en ', sv: ' och ', no: ' og ', fi: ' ja ', ru: ' и ', zh: '和' };
const mName = (l, m) => new Date(Date.UTC(2026, m, 15)).toLocaleDateString(LANG_META[l].loc.replace('_', '-'), { month: 'long', timeZone: 'UTC' });
function darkHours(lat, lon, m) {
  const t0 = Date.UTC(m >= 7 ? 2026 : 2027, m, 15, 12) - lon / 15 * 36e5; // mediodía local aproximado
  let n = 0, up = false;
  for (let k = 0; k < 144; k++) { const el = AM.sunEl(t0 + k * 6e5, lat, lon); if (el < -12) n++; if (el > 0) up = true; }
  return { h: Math.round(n / 6 * 10) / 10, polar: !up };
}
function kpNeed(lat, lon) { const ml = Math.abs(AM.magLat(lat, lon)); return { k: AM.kpNeed(lat, lon), ml: ml.toFixed(1) }; }
function destData(l, d) {
  const T = DEST_DATA[l], n = dName(l, d), MONTHS = d.south ? SOUTH_MONTHS : MONTHS_N, rows = MONTHS.map(m => ({ m, ...darkHours(d.lat, d.lon, m) }));
  const ok = rows.filter(r => r.h >= 2), best = [...rows].sort((a, b) => b.h - a.h).slice(0, 2).sort((a, b) => MONTHS.indexOf(a.m) - MONTHS.indexOf(b.m));
  const kp = kpNeed(d.lat, d.lon);
  const faq = [
    ok.length ? [(d.south ? SOUTH_UI[l].q1 : T.q1)(n), T.a1(n, mName(l, ok[0].m), mName(l, ok[ok.length - 1].m), best.map(r => mName(l, r.m)).join(AND[l]))] : null,
    [T.q2(n), T.a2(n, kp.k, Number(kp.ml).toLocaleString(LANG_META[l].loc.replace('_', '-')))],
    [T.q3(n), T.a3(n)],
  ].filter(Boolean);
  const table = `<h3>${esc(T.darkH(n))}</h3><p class="mute">${esc(T.darkIntro)}</p><table class="dk"><thead><tr><th>${T.th[0]}</th><th>${T.th[1]}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(mName(l, r.m))}</td><td><span class="hbar" style="--w:${Math.round(r.h / 24 * 100)}%"></span>${r.h ? r.h.toLocaleString(LANG_META[l].loc.replace('_', '-')) + ' h' : esc(T.none)}${r.polar ? ' · ' + esc(T.polar) : ''}</td></tr>`).join('')}</tbody></table>`;
  { const G = LOCAL[d.slug] && LOCAL[d.slug][l]; if (G && G.faq) faq.push(...G.faq); }
  const C = climBlock(l, d, n, MONTHS, mName, LANG_META[l].loc.replace('_', '-'), m => darkHours(d.lat, d.lon, m).h);
  if (C) { if (C.faq) faq.push(C.faq); return { faq, table: C.table }; }
  return { faq, table };
}
const faqHtml = (l, faq, id) => `<div class="card prose"${id ? ` id="${id}"` : ''}><h2>${UI[l].faqH}</h2>${faq.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
// previsión a 3 semanas (public/outlook.js rellena la rejilla y las ventanas)
function outlookMarkup(l, d, n) {
  const O = OL[l]; if (!O) return { html: '', js: '' };
  const cl = CLIMATE[d.slug];
  const t = { days: O.days, lv: O.lv, kp: O.kp('{k}'), hi: O.hi, mid: O.mid, moon: O.moon, noBest: O.noBest, noDark: O.noDark, err: O.err, loc: O.loc, sep: O.sep };
  const cfg = { t, k: kpNeed(d.lat, d.lon).k, tz: TZ[d.slug], dk: Array.from({ length: 12 }, (_, m) => darkHours(d.lat, d.lon, m).h) };
  const mo = new Date().getUTCMonth(), cloud = cl ? `<p class="olcl" data-c="${cl.c.join(',')}" data-t="${esc(O.cloud(n, '{m}', '{c}'))}" data-m="${esc(O.months.join('|'))}">${esc(O.cloud(n, O.months[mo], cl.c[mo]))}</p>` : '';
  const html = `<section class="card prose olk" id="olk"><h2>${esc(O.h(n))}</h2><p class="mute">${esc(O.sub)}</p>
<div class="olg"></div><div class="ollg"></div>
<div class="olbest"><h3>${esc(O.bestH)}</h3><div class="olb"></div></div>
<h3>${esc(O.confH)}</h3><div class="olbar"></div><div class="olk3"><span>${esc(O.c[0])}</span><span>${esc(O.c[1])}</span><span>${esc(O.c[2])}</span></div>
<p>${esc(O.conf)}</p>${cloud}<p class="mute sm">${esc(O.src)}</p></section>`;
  const js = `<script type="application/json" id="olData">${JSON.stringify(cfg).replace(/</g, '\\u003c')}</script>\n<script defer src="/outlook.js?v=${V}"></script>`;
  return { html, js };
}
const faqLD = faq => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
// mejor mes por destino (planificador y páginas de país): misma cuenta que la tabla mes a mes
const bestRow = d => { const r = climRows(d, d.south ? SOUTH_MONTHS : MONTHS_N).filter(x => x.dark >= 2); return r.length ? r.sort((a, b) => b.p5 - a.p5)[0] : null; };
const bestTable = (l, ds, th) => { const rows = ds.map(d => ({ d, b: bestRow(d) })).filter(x => x.b).sort((a, b) => b.b.p5 - a.b.p5);
  return `<div class="tscroll"><table class="dk"><thead><tr>${th.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(({ d, b }) => `<tr><td><a href="${url.dest(l, d)}">${esc(dName(l, d))}</a></td><td>${esc(mName(l, b.m))}</td><td>${b.cloud} %</td><td><span class="hbar" style="--w:${Math.round(b.p5 * 100)}%"></span>${Math.round(b.p5 * 100)} %</td></tr>`).join('')}</tbody></table></div>`; };
const planExtra = l => { const X = PLAN_X[l]; if (!X) return '';
  return `<div class="card prose"><h2>${esc(X.tabH)}</h2><p>${esc(X.tabP)}</p>${bestTable(l, DESTINATIONS.filter(d => CLIMATE[d.slug]), X.th)}</div><div class="card prose"><h2>${esc(X.tipsH)}</h2>${X.tips.map(([b, t]) => `<p><b>${esc(b)}</b> ${esc(t)}</p>`).join('')}</div>${faqHtml(l, X.faq)}`; };
const CBEST = {
  es: [n => `Cuándo ir: el mejor mes en cada destino de ${n}`, 'Con el clima medio de cada mes (NASA POWER) y nuestro modelo: opciones de ver al menos una aurora en 5 noches en el mejor mes.', 'Para tus fechas exactas, usa el', 'planificador de viaje'],
  en: [n => `When to go: the best month at each destination in ${n}`, 'From each month\'s average climate (NASA POWER) and our model: the chance of seeing at least one aurora in 5 nights in the best month.', 'For your exact dates, use the', 'trip planner'],
  fr: [n => `Quand partir : le meilleur mois pour chaque destination (${n})`, 'D\'après le climat moyen de chaque mois (NASA POWER) et notre modèle : chances de voir au moins une aurore en 5 nuits le meilleur mois.', 'Pour vos dates exactes, utilisez le', 'planificateur de voyage'],
  it: [n => `Quando andare: il mese migliore per ogni destinazione (${n})`, 'Dal clima medio di ogni mese (NASA POWER) e dal nostro modello: probabilità di vedere almeno un\'aurora in 5 notti nel mese migliore.', 'Per le tue date esatte, usa il', 'pianificatore di viaggio'],
  de: [n => `Wann reisen: der beste Monat für jedes Reiseziel (${n})`, 'Aus dem mittleren Klima jedes Monats (NASA POWER) und unserem Modell: Chance auf mindestens ein Polarlicht in 5 Nächten im besten Monat.', 'Für deine genauen Daten nutze den', 'Reiseplaner'],
  nl: [n => `Wanneer gaan: de beste maand voor elke bestemming (${n})`, 'Op basis van het gemiddelde klimaat van elke maand (NASA POWER) en ons model: de kans op minstens één keer noorderlicht in 5 nachten in de beste maand.', 'Gebruik voor je precieze data de', 'reisplanner'],
  sv: [n => `När ska man åka: bästa månaden för varje resmål (${n})`, 'Utifrån varje månads genomsnittsklimat (NASA POWER) och vår modell: chansen att se norrsken minst en gång på 5 nätter under den bästa månaden.', 'För dina exakta datum, använd', 'reseplaneraren'],
  no: [n => `Når bør man dra: beste måned for hvert reisemål (${n})`, 'Ut fra hver måneds gjennomsnittsklima (NASA POWER) og modellen vår: sjansen for å se nordlys minst én gang på 5 netter i den beste måneden.', 'For de nøyaktige datoene dine, bruk', 'reiseplanleggeren'],
  fi: [n => `Milloin lähteä: paras kuukausi kullekin kohteelle (${n})`, 'Kunkin kuukauden keskimääräisen ilmaston (NASA POWER) ja mallimme perusteella: mahdollisuus nähdä revontulet ainakin kerran viidessä yössä parhaana kuukautena.', 'Tarkkoja päiviäsi varten käytä', 'matkasuunnittelijaa'],
  ru: [n => `Когда ехать: лучший месяц для каждого направления (${n})`, 'По среднему климату каждого месяца (NASA POWER) и нашей модели: шанс увидеть сияние хотя бы раз за пять ночей в лучший месяц.', 'Для ваших точных дат используйте', 'планировщик поездки'],
  zh: [n => `何时去：${n}各目的地的最佳月份`, '根据每月平均气候（NASA POWER）和我们的模型：最佳月份中 5 晚内至少看到一次极光的机会。', '想按具体日期估算，请用', '旅行规划工具'],
};
// curiosidades relacionadas (revisión 25 dic): enlaces cruzados desde guías, destinos y páginas de país
const CUR_H = { es: 'Curiosidades relacionadas', en: 'Related aurora facts', fr: 'Curiosités liées', it: 'Curiosità correlate', de: 'Passendes Wissenswertes', nl: 'Verwante weetjes', sv: 'Relaterad kuriosa', no: 'Relatert kuriosa', fi: 'Aiheeseen liittyvää', ru: 'Интересное по теме', zh: '相关极光趣闻' };
const CUR_BY_GUIDE = { foto: ['camara', 'colores', 'espacio'], kp: ['carrington', 'mayo2024', 'apagones', 'steve'], epoca: ['falsos', 'historia', 'mayo2024'], nubes: ['falsos', 'espacio', 'camara'],
  ropa: ['falsos', 'supersticiones'], noches: ['falsos', 'camara'], excursion: ['camara', 'colores'], ninos: ['mitos', 'supersticiones', 'sonido'], 'tromso-rovaniemi': ['mitos', 'sonido'],
  'tromso-abisko': ['mitos', 'colores'], 'islandia-laponia': ['mitos', 'sonido'], austral: ['planetas', 'raros', 'espacio'], 'ruta-rovaniemi': ['mitos', 'supersticiones'], 'ruta-abisko': ['mitos', 'sonido'], 'ruta-islandia': ['mitos', 'colores'] };
const CUR_BY_DEST = { siberia: ['supersticiones', 'mitos', 'historia'], rovaniemi: ['mitos', 'sonido', 'supersticiones'], levi: ['mitos', 'sonido'], 'inari-saariselka': ['mitos', 'sonido'], kilpisjarvi: ['mitos', 'sonido'],
  abisko: ['mitos', 'colores'], kiruna: ['mitos', 'apagones'], lulea: ['mitos', 'sonido'], tromso: ['mitos', 'historia'], alta: ['historia', 'mitos'], lofoten: ['colores', 'mitos'], 'cabo-norte': ['historia', 'mitos'], senja: ['colores', 'mitos'],
  svalbard: ['raros', 'steve'], reikiavik: ['mitos', 'colores'], akureyri: ['mitos', 'colores'], 'islas-feroe': ['mitos', 'falsos'], escocia: ['mitos', 'mayo2024'], groenlandia: ['mitos', 'supersticiones'],
  fairbanks: ['sonido', 'mitos', 'apagones'], yellowknife: ['mitos', 'steve'], whitehorse: ['mitos', 'steve'], tasmania: ['planetas', 'raros'], 'nueva-zelanda': ['planetas', 'mitos'], ushuaia: ['planetas', 'raros'] };
const curioMini = (l, ids) => { const C = CURIO_INDEX[l]; if (!C || !ids || !ids.length) return ''; const cs = ids.map(id => CURIOS.find(c => c.id === id)).filter(c => c && c[l]); if (!cs.length) return '';
  return `<div class="card prose"><h2>${esc(CUR_H[l])}</h2><ul class="guides">${cs.map(c => `<li><a href="${C.path_(c.slug[l])}">${esc(c[l].short)}</a></li>`).join('')}<li><a href="${C.path}">${esc(C.allNav)}</a></li></ul></div>`; };
const TOC_H = { es: 'En esta guía', en: 'In this guide', fr: 'Dans ce guide', it: 'In questa guida', de: 'In diesem Ratgeber', nl: 'In deze gids', sv: 'I den här guiden', no: 'I denne guiden', fi: 'Tässä oppaassa', ru: 'В этом гиде', zh: '本指南内容' };
// «Sigue leyendo»: como mucho 3 guías y 2 curiosidades relacionadas + enlaces a todo (Jesús, 28 dic: «no meter mucha info que no tiene que ver»)
const FAQP = { es: '/preguntas-frecuentes/', en: '/en/faq/', fr: '/fr/faq/', it: '/it/faq/', de: '/de/faq/', nl: '/nl/faq/', sv: '/sv/faq/', no: '/no/faq/', fi: '/fi/ukk/', ru: '/ru/faq/', zh: '/zh/faq/' };
const FAQ_ALL = { es: 'Ver todas las preguntas frecuentes →', en: 'See all FAQs →', fr: 'Toutes les questions fréquentes →', it: 'Tutte le domande frequenti →', de: 'Alle häufigen Fragen →', nl: 'Alle veelgestelde vragen →', sv: 'Alla vanliga frågor →', no: 'Alle vanlige spørsmål →', fi: 'Kaikki usein kysytyt →', ru: 'Все частые вопросы →', zh: '查看全部常见问题 →' };
const FAQ_T = { es: ['Preguntas frecuentes sobre auroras boreales', 'Todas las dudas sobre auroras, agrupadas por tema: el índice Kp, cuándo y dónde ir, cada destino y cómo funciona NowAurora. Pulsa un tema para abrirlo.'], en: ['Northern lights FAQ', 'Every common question about the aurora, grouped by topic: the Kp index, when and where to go, each destination and how NowAurora works. Tap a topic to open it.'], fr: ['Questions fréquentes sur les aurores boréales', 'Toutes les questions, classées par thème. Touchez un thème pour l\'ouvrir.'], it: ['Domande frequenti sull\'aurora boreale', 'Tutte le domande, raggruppate per tema. Tocca un tema per aprirlo.'], de: ['Häufige Fragen zu Polarlichtern', 'Alle Fragen nach Thema geordnet. Tippe auf ein Thema, um es zu öffnen.'], nl: ['Veelgestelde vragen over het noorderlicht', 'Alle vragen per onderwerp. Tik op een onderwerp om het te openen.'], sv: ['Vanliga frågor om norrsken', 'Alla frågor efter ämne. Tryck på ett ämne för att öppna det.'], no: ['Vanlige spørsmål om nordlys', 'Alle spørsmål etter tema. Trykk på et tema for å åpne det.'], fi: ['Usein kysyttyä revontulista', 'Kaikki kysymykset aiheittain. Avaa aihe napauttamalla.'], ru: ['Частые вопросы о северном сиянии', 'Все вопросы по темам. Нажмите на тему, чтобы открыть.'], zh: ['北极光常见问题', '按主题整理的全部问题。点开一个主题查看。'] };
const FAQ_REG = {};
const MORE_H = { es: 'Sigue leyendo', en: 'Keep reading', fr: 'À lire aussi', it: 'Continua a leggere', de: 'Weiterlesen', nl: 'Lees verder', sv: 'Läs vidare', no: 'Les videre', fi: 'Lue lisää', ru: 'Читать дальше', zh: '继续阅读' };
const ALL_G = { es: 'Todas las guías →', en: 'All guides →', fr: 'Tous les guides →', it: 'Tutte le guide →', de: 'Alle Ratgeber →', nl: 'Alle gidsen →', sv: 'Alla guider →', no: 'Alle guider →', fi: 'Kaikki oppaat →', ru: 'Все гиды →', zh: '全部指南 →' };
const relGuides = (l, d, ids) => { const GL = GUIDES.filter(g => g[l] && !(g.movedTo && g.movedTo[l])); const pick = ids ? ids.map(id => GL.find(g => g.id === id)).filter(Boolean) : []; const rel = d ? GL.filter(g => (g.dests || []).includes(d.slug)) : []; return [...new Set([...pick, ...rel, ...GL])].slice(0, 3); };
const moreCard = (l, gs, cids) => { const C = CURIO_INDEX[l], cs = C ? (cids || []).map(id => CURIOS.find(c => c.id === id)).filter(c => c && c[l]).slice(0, 2) : [];
  if (!gs.length && !cs.length) return '';
  return `<div class="card prose more"><h2>${esc(MORE_H[l])}</h2><ul class="guides">${gs.map(g => `<li><a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(g[l].short)}</a></li>`).join('')}${cs.map(c => `<li><a href="${C.path_(c.slug[l])}">${esc(c[l].short)}</a></li>`).join('')}</ul><p class="allk">${GUIDE_INDEX[l] ? `<a href="${GUIDE_INDEX[l].path}">${esc(ALL_G[l])}</a>` : ''}${C ? ` · <a href="${C.path}">${esc(C.allNav)}</a>` : ''}</p></div>`; };
const guidesMini = (l, d) => GUIDE_INDEX[l] ? `<div class="card prose"><h2>${esc(DEST_DATA[l].guidesH)}</h2><ul class="guides">${((GL => d ? [...GL.filter(g => (g.dests || []).includes(d.slug)), ...GL.filter(g => !(g.dests || []).includes(d.slug))] : GL)(GUIDES.filter(g => !(g.movedTo && g.movedTo[l])))).map(g => `<li${d && (g.dests || []).includes(d.slug) ? ' class="rel"' : ''}><a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(g[l].short)}</a></li>`).join('')}${COUNTRY[l] ? `<li><a href="${COUNTRY[l].path}">${esc(COUNTRY[l].short)}</a></li>` : ''}</ul></div>` : '';

function sugDialog(l) {
  const S = SUG[l], data = DESTINATIONS.map(d => ({ s: d.slug, n: dName(l, d), p: SPOTS[d.slug].map(x => [x.id, sName(l, x)]) }));
  return `<dialog id="sug" aria-labelledby="sugT"><form method="dialog" id="sugF">
<h2 id="sugT">${esc(S.title)}</h2><p class="mute">${esc(S.intro)}</p>
<div class="seg3" role="radiogroup">${S.kinds.map((k, i) => `<label><input type="radio" name="kind" value="${['spot', 'comment', 'idea'][i]}"${i === 0 ? ' checked' : ''}><span>${esc(k)}</span></label>`).join('')}</div>
<label class="fl">${esc(S.dest)}<select name="dest"><option value="">${S.any}</option>${data.map(d => `<option value="${d.s}">${esc(d.n)}</option>`).join('')}</select></label>
<label class="fl" data-for="comment">${esc(S.spot)}<select name="spot"></select></label>
<label class="fl" data-for="spot">${esc(S.place)}<input name="place" maxlength="120"></label>
<label class="fl" data-for="spot">${esc(S.url)}<input name="url" type="url" maxlength="300" placeholder="https://maps.app.goo.gl/…"></label>
<label class="fl">${esc(S.text)}<textarea name="text" rows="4" maxlength="1000" required></textarea></label>
<input name="web" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
<p class="mute small">${esc(S.note)}</p><p id="sugMsg" role="status"></p>
<div class="row"><button type="submit" value="send" id="sugSend">${esc(S.send)}</button><button type="button" class="alt" id="sugClose">${esc(S.close)}</button></div>
</form><script type="application/json" id="sugData">${JSON.stringify({ d: data, ok: S.ok, err: S.err, limit: S.limit }).replace(/</g, '\\u003c')}</script></dialog>`;
}

function page({ l, path: p, alts, title, desc, h1, lead, leadHtml = '', body, data = {}, app = true, jsonld, og, crumbs, top = '', after = '', scripts = '', pre = '', hero = null, side = '', titleD = '' }) {
  const t = UI[l], u = UI2[l];
  // la marca en el título: delante en la portada, detrás en el resto (para que salga al buscar "NowAurora" / "now aurora")
  title = p === url.home(l) ? `${t.brand} – ${title}` : title.includes(t.brand) ? title : `${title} | ${t.brand}`;
  const ogImg = og && fs.existsSync(path.join(OUT, 'og', og + '.jpg')) ? `/og/${og}.jpg` : '/icon-512.png';
  if (og) OG.push({ key: og, kicker: t.brand, title: h1 });
  const LD = jsonld ? (Array.isArray(jsonld) ? jsonld : [jsonld]) : [];
  // preguntas: como mucho 3 en cada página y el resto en la página de preguntas frecuentes (Jesús, 28 dic)
  if (FAQP[l] && p !== FAQP[l]) {
    const fh = UI[l].faqH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    body = body.replace(new RegExp(`(<div class="card prose"[^>]*><h2>${fh}</h2>)((?:<details class="qa">[\\s\\S]*?</details>)+)</div>`), (m, hd, items) => { const it = items.match(/<details class="qa">[\s\S]*?<\/details>/g); return `${hd}${it.slice(0, 3).join('')}<p class="allk"><a href="${FAQP[l]}">${esc(FAQ_ALL[l])}</a></p></div>`; });
    for (const x of LD) if (x['@type'] === 'FAQPage' && x.mainEntity && x.mainEntity.length) { (FAQ_REG[l] = FAQ_REG[l] || []).push({ p, h: h1 || title, q: x.mainEntity }); x.mainEntity = x.mainEntity.slice(0, 3); }
  }
  const dataAttr = Object.entries(data).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('');
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title${titleD}>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${SITE}${p}">
${LANGS.filter(x => alts[x]).map(x => `<link rel="alternate" hreflang="${x === 'zh' ? 'zh-Hans' : x}" href="${SITE}${alts[x]}">`).join('\n')}
${alts.en ? `<link rel="alternate" hreflang="x-default" href="${SITE}${alts.en}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${t.brand}">
<meta name="application-name" content="${t.brand}">
<meta name="apple-mobile-web-app-title" content="${t.brand}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${p}">
<meta property="og:image" content="${SITE}${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:locale" content="${LANG_META[l].loc}">
<meta name="theme-color" content="#050b16">
<meta name="p:domain_verify" content="5f02f9bdb1b35e67b909bc5d6363cc92">
<script>try{var th=localStorage.getItem('aur-theme');if(th)document.documentElement.dataset.theme=th}catch(e){}</script>
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icon-192.png">
${app ? '<link rel="preconnect" href="https://tiles.openfreemap.org" crossorigin>\n' : ''}${CONF.adsensePub ? `<meta name="google-adsense-account" content="ca-${CONF.adsensePub}">\n` : ''}${CONF.adsOn && CONF.adsensePub ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${CONF.adsensePub}" crossorigin="anonymous"></script>\n` : ''}${app ? '<link rel="stylesheet" href="/vendor/leaflet.css">\n<link rel="stylesheet" href="/vendor/maplibre-gl.css">\n' : ''}<link rel="stylesheet" href="/app.css?v=${V}">
${LD.map(x => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...x }).replace(/</g, '\\u003c')}</script>\n`).join('')}</head>
<body${dataAttr}>
<header class="site"><a class="brand" href="${url.home(l)}"><i></i>${t.brand}</a>
<details class="menu" id="menu"><summary aria-label="${esc(u.menu)}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>${esc(u.menu)}</span></summary>
<div class="panel">
<div class="mh">${esc(u.theme)}</div>
<div class="seg" id="themes" role="group" aria-label="${esc(u.theme)}">${['aurora', 'minimal', 'revista'].map((x, i) => `<button type="button" data-theme="${x}"><i class="sw sw-${x}"></i>${esc(u.themes[i])}</button>`).join('')}</div>
<div class="mh">${esc(u.lang)}</div>
<div class="langs">${LANGS.map(x => `<a href="${alts[x] || url.home(x)}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="true"' : ''}>${LANG_META[x].label}</a>`).join('')}</div>
<div class="mh">${esc(u.go)}</div>
<nav class="go"><a href="${url.home(l)}#destinos">${esc(u.dests)}</a><a href="${KP[l].path}">${esc(KP[l].nav)}</a>${CURIO_INDEX[l] ? `<details class="sub"><summary>${esc(CURIO_INDEX[l].nav)}</summary><div>${CURIO_GROUPS.map(g => `<a href="${CURIO_INDEX[l].path}#${g.id}">${esc(g.nav[l])}</a>`).join('')}<a href="${CURIO_INDEX[l].path}">${esc(CURIO_INDEX[l].allNav || '→')}</a></div></details>` : ''}${GUIDE_INDEX[l] ? `<a href="${GUIDE_INDEX[l].path}">${esc(GUIDE_INDEX[l].nav)}</a>` : ''}<a href="${PLANNER[l].path}">${esc(PLANNER[l].short)}</a><a href="${ACC[l].path}">${esc(ACC[l].short)}</a><a href="${url.home(l)}#faq">${esc(t.faqH)}</a><a href="${url.privacy(l)}">${esc(t.privacy)}</a><a href="/admin/" id="admLink" hidden>Panel privado</a></nav>
<button type="button" class="alt wide" data-sug>${esc(SUG[l].btn)}</button>
<button type="button" class="alt wide" id="install" hidden>${esc(u.install)}</button>
</div></details></header>
<div class="storm" data-storm="${l}" hidden></div>
<main${side ? ' class="wside"' : !app ? ' class="narrow"' : ''}>
${hero ? `<div class="phero"><img src="/img/fotos/${hero.img}-1200.jpg" srcset="/img/fotos/${hero.img}-600.jpg 600w, /img/fotos/${hero.img}-1200.jpg 1200w" sizes="(min-width:1120px) 1088px, 100vw" alt="${esc(hero.alt[l])}" style="object-position:${hero.pos}" fetchpriority="high">${hero.cap ? `<span class="phero-cr">📷 ${esc(PH_TAG[l])} · ${esc(hero.cap[l])}</span>` : ''}` : ''}
${crumbs ? `<nav class="crumbs" aria-label="breadcrumb">${crumbs.map(([n, h]) => h ? `<a href="${h}">${esc(n)}</a>` : esc(n)).join(' › ')}</nav>` : ''}
${top || `<h1>${esc(h1)}</h1>
${leadHtml || (lead ? `<p class="lead">${esc(lead)}</p>` : '')}`}
${hero ? '</div>' : ''}
${app ? appMarkup(l) : ''}
${after}
${body}
<details class="card fold" id="src"><summary>${esc(u.srcH)}</summary>
${app ? '<p id="st"></p>' : ''}
<p>${t.sources}</p>
<p>${t.method}</p>
<p><a href="${url.privacy(l)}">${t.privacy}</a></p>
</details>
${side ? `<aside class="side">${side}</aside>` : ''}
</main>
<footer class="sitef"><a href="${ABOUT[l].path}">${esc(ABOUT[l].nav)}</a>${FAQP[l] ? ` · <a href="${FAQP[l]}">${esc(UI[l].faqH)}</a>` : ''} · <a href="${METHOD[l].path}">${esc(METHOD[l].nav)}</a> · <a href="${url.privacy(l)}">${t.privacy}</a> · <a href="${PLANNER[l].path}">${esc(PLANNER[l].short)}</a> · <a href="${WIDGET[l].path}">${esc(WIDGET[l].short)}</a> · <a href="${ACC[l].path}">${esc(ACC[l].short)}</a>${cmpPaths(l) ? ` · <a href="${cmpPaths(l).best('app')}">${l === 'es' ? 'Mejor app de auroras' : 'Best aurora app'}</a> · <a href="${cmpPaths(l).hub}">${l === 'es' ? 'Comparativas' : 'Comparisons'}</a>` : ''}${WK[l] ? ` · <a href="${WK[l].path}">${esc(WK[l].nav)}</a>` : ''}${FC[l] ? ` · <a href="${FC[l].path}">${esc(FC[l].nav)}</a>` : ''}${PRESS[l] ? ` · <a href="${PRESS[l].path}">${esc(PRESS[l].short)}</a>` : ''}${CONF.contact ? ` · <a href="mailto:${esc(CONF.contact)}">${esc(CONTACT[l])}: ${esc(CONF.contact)}</a>` : ''}</footer>
${sugDialog(l)}
<script defer src="/theme.js?v=${V}"></script>
<script defer src="/ev.js?v=${V}"></script><script defer src="/fav.js?v=${V}"></script>
${CONF.cfBeacon ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${esc(CONF.cfBeacon)}"}'></script>` : ''}
${pre}
${app ? `<script defer src="/vendor/leaflet.js"></script>
<script defer src="/vendor/maplibre-gl.js"></script>
<script defer src="/vendor/leaflet-maplibre-gl.js"></script>
<script defer src="/model.js?v=${V}"></script>
${l !== 'es' && l !== 'en' ? `<script defer src="/i18n.js?v=${V}"></script>\n` : ''}
<script defer src="/app.js?v=${V}"></script>` : ''}
${scripts}
<script>(function(){var u=document.querySelectorAll('ul.dest');if(!u.length)return;var on=function(x){x.classList.add('on')};if(!('IntersectionObserver'in window))return u.forEach(on);var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){on(e.target);o.unobserve(e.target)}})},{rootMargin:'600px'});u.forEach(function(x){o.observe(x)})})()</script>
</body>
</html>
`;
}

// ---------- portada nueva (maqueta G) ----------
function homeNew(l) {
  const T = HOME_NEW[l], X = V2[l] || V2.en;
  const dests = DESTINATIONS.filter(d => !d.south).map(d => ({ s: d.slug, n: dName(l, d), c: dCountry(l, d), u: url.dest(l, d), k: kpNeed(d.lat, d.lon).k, ...(THUMBS[d.slug] ? { ph: `/img/fotos/${THUMBS[d.slug][0]}-600.jpg` } : {}) }));
  const grid = [[...X.grid[0], PLANNER[l].path], GUIDE_INDEX[l] ? [...X.grid[1], GUIDE_INDEX[l].path] : ['⚡', KP[l].short, X.now, KP[l].path], [...X.grid[2], ACC[l].path], FC[l] && FWEEKS.length ? [...X.grid[3], FC[l].path + FWEEKS[0].id + '/'] : WK[l] ? ['📊', WK[l].nav, '', WK[l].path] : ['📰', X.press.slice(3), '', ABOUT[l].path]];
  const top = `<script>window.HXF={s:fetch('/api/summary?p=0').then(r=>r.json()),k:fetch('/api/kp',{cache:'no-store'})}</script>
<div class="magnow" data-mg="home" data-l="${l}" hidden></div>
<section class="hx2"><div class="k" id="hxKick">&nbsp;</div><h1>${esc(X.h1q)}</h1>
<button type="button" class="srch" id="hxSrch">📍 ${esc(X.search)}</button></section>
<section class="hx">
<div class="hx-row"><span class="hx-live"><i></i>${esc(T.live)} · <span id="hxT">–</span></span><span class="hx-lv1" id="hxLv1"></span></div>
<div class="hx-row hx-tt"><span class="hx-small">Kp</span><div class="hx-kp" id="hxKpL"><span class="sr">${esc(T.gaugeLbl)}: </span>Kp <b id="hxKp">–</b>${T.kpEst ? `<small class="hx-kps">${esc(T.kpEst)}</small>` : ''}</div></div>
<div class="hx-bar" role="img" aria-labelledby="hxKpL"><i id="hxNd"></i></div>
<p class="hx-lvl"><span id="hxBz">–</span> <span id="hxBzT"></span> · <span id="hxV">–</span> km/s · ${esc(T.max24)} <span id="hxMax">–</span> · <span id="hxLvl"></span></p>
<div class="hx-act"><button type="button" id="hxGeo">${ICON.pin}${esc(T.geo)}</button><button type="button" class="alt" id="hxAlert">${ICON.bell}${esc(T.alert)}</button></div>
<p class="hx-free">${esc(T.free)}</p>
</section>
<section class="hx-rank"><div class="hx-hd"><h2>${esc(X.rankH)}</h2><a href="#destinos">${esc(X.all(dests.length))}</a></div>
<div class="rank" id="hxRank">${dests.slice(0, 5).map((d, i) => `<a href="${d.u}"><span>${i + 1}</span><span>${esc(d.n)} <em>${esc(T.loading)}</em></span><span class="tr"><i></i></span><b>–</b></a>`).join('')}</div></section>
<a class="card news" href="${KP[l].path}"><span class="ic">☀</span><span><b>${esc(X.sunH)}</b><span id="hxSun">…</span></span><span class="t">›</span></a>
<div class="grid2">${grid.map(([ic, h, p, u]) => `<a class="card" href="${u}"><b>${ic} ${esc(h)}</b><span>${esc(p)}</span></a>`).join('')}</div>
<div class="chips hx-chips">${PRESS[l] ? `<a class="chip" href="${PRESS[l].path}">${esc(X.press)}</a>` : ''}<button type="button" class="chip" id="hxAlert2">${esc(X.alert)}</button></div>
<div class="hx-tabs" id="hxTabs" role="group" aria-label="${esc(T.mapH)}">${T.tabs.map((x, i) => `<button type="button" data-i="${i}"${i ? '' : ' class="on"'}>${esc(x[0])}</button>`).join('')}</div>`;
  const after = `<div class="card"><h2>${esc(T.kpH)}</h2><div class="kpchart" id="hxKpc"></div><div class="kpleg"><span id="hxKpd"></span><span>▮ ${esc(T.kpLeg[0])} · ▯ ${esc(T.kpLeg[1])}</span></div></div>
<div class="card" id="hxSeenC"><h2>${esc(T.seenH)}</h2><ul class="hx-seen" id="hxSeen"><li class="mute">…</li></ul>
<button type="button" class="wide hx-seenb" id="hxSeenB">${esc(T.seenBtn)}</button></div>
<dialog id="seenDlg" class="dlg"><form method="dialog" id="seenF">
<h2>${esc(T.dlgH)}</h2><p class="mute">${esc(T.dlgP)}</p>
<fieldset class="hx-lv"><legend>${esc(T.intensity)}</legend>${T.lv.map(([h, p, c], i) => `<label><input type="radio" name="lvl" value="${i}"${i === 1 ? ' checked' : ''}><i style="background:${c}"></i><span><b>${esc(h)}</b><small>${esc(p)}</small></span></label>`).join('')}</fieldset>
<div class="mh">${esc(T.place)}</div><button type="button" class="alt wide" id="seenLoc">${ICON.pin}<span>${esc(T.locAsk)}</span></button>
<input type="text" name="web" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
<p class="mute small">${esc(T.note)}</p><p id="seenMsg" role="status"></p>
<div class="row"><button type="button" id="seenSend">${esc(T.send)}</button><button type="button" class="alt" id="seenClose">${esc(T.close)}</button></div>
</form></dialog>
<script type="application/json" id="hxData">${JSON.stringify({ T, dests, kpT: KP[l].live, regions: KP[l].regions, X: { best: X.best, now: X.now, kick: X.kick }, S: (({ none, watch, warning, alert, xr, si }) => ({ none, watch, warning, alert, xr, si }))(SUN[l] || SUN.en) }).replace(/</g, '\\u003c')}</script>`;
  return { top, after, pre: `<script defer src="/home.js?v=${V}"></script>` };
}

function write(p, html) {
  const f = path.join(OUT, p.endsWith('/') ? p + 'index.html' : p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, applyMarks(p, html));
}

const PRIV = {
  es: ['Esta web no pide registro: no guardamos tu nombre, tu correo ni tu IP. Solo se guardan los datos técnicos que se explican aquí.', 'El último punto consultado y algunos datos de previsión se guardan solo en tu navegador (almacenamiento local) para que la página cargue más rápido. Puedes borrarlos desde los ajustes del navegador.', 'Si usas "Mi ubicación", la posición se usa en tu dispositivo para calcular la previsión y se envía redondeada (unos 1 km) a nuestro servidor para pedir el tiempo. No la asociamos a ti ni la usamos para nada más.', 'La web está alojada en Cloudflare, que puede registrar datos técnicos de las visitas (como la dirección IP) por seguridad. El mapa se carga desde OpenFreeMap. Los votos de los spots, las sugerencias y las fotos se guardan con un seudónimo (un código calculado a partir de la IP con una clave secreta), nunca con la IP: sirve para evitar votos repetidos y abusos.', 'Cuánto tiempo se guardan: las suscripciones a avisos, hasta que los desactives o el navegador las dé de baja; los votos, sugerencias y fotos, mientras estén publicados o hasta que pidas borrarlos escribiendo a hola@nowaurora.com, igual que para cualquier otra consulta sobre tus datos.', 'Si en el futuro se muestran anuncios (Google AdSense), se pedirá tu consentimiento antes de usar cookies publicitarias, y esta página se actualizará.'],
  en: ['This site does not ask you to register: we do not store your name, email or IP address. Only the technical data explained here is stored.', 'The last spot you checked and some forecast data are stored only in your browser (local storage) so the page loads faster. You can clear them in your browser settings.', 'If you use "My location", your position is used on your device to calculate the forecast and is sent, rounded to about 1 km, to our server to request the weather. It is not linked to you or used for anything else.', 'The site is hosted on Cloudflare, which may log technical visit data (such as the IP address) for security. The map is loaded from OpenFreeMap. Spot votes, suggestions and photos are stored with a pseudonym (a code computed from the IP address with a secret key), never the IP itself: it is used to prevent repeat votes and abuse.', 'How long data is kept: alert subscriptions until you turn them off or your browser drops them; votes, suggestions and photos while they are published or until you ask us to delete them at hola@nowaurora.com, which is also the address for any other question about your data.', 'If ads (Google AdSense) are shown in the future, your consent will be requested before any advertising cookies are used, and this page will be updated.'],
  ...PRIV_X,
};
const today = new Date().toISOString().slice(0, 10);
const allAlts = f => Object.fromEntries(LANGS.map(x => [x, f(x)]));
const pages = [];
for (const l of LANGS) {
  GUIDES = GUIDES_ALL.filter(g => g[l]);
  const live = g => !(g.movedTo && g.movedTo[l]);
  const H = SEO_HOME[l] ? { ...HOME[l], title: SEO_HOME[l].title, desc: SEO_HOME[l].desc, faq: [...SEO_HOME[l].faq, ...HOME[l].faq] } : HOME[l], t = UI[l];
  // inicio
  const faq = `<div class="card prose" id="faq"><h2>${t.faqH}</h2>${H.faq.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`;
  const G = GUIDE_INDEX[l];
  const guidesCard = G ? `<div class="card"><h2>${esc(UI2[l].guidesH)}</h2><nav class="glist">${gRows(l)}${CURIO_INDEX[l] ? gRow(CURIO_INDEX[l].path, '💡', '#33240c', CURIO_INDEX[l].nav, CURIO_INDEX[l].lead.split(/(?<=[.!?。])\s/)[0], '4') : ''}</nav></div>` : '';
  write(url.home(l), page({
    l, path: url.home(l), alts: allAlts(url.home), title: H.title, desc: H.desc, h1: H.h1, lead: H.lead, og: 'home-' + l, ...(HOME_NEW[l] ? homeNew(l) : {}),
    body: `<div class="card prose" id="destinos"><h2>${t.destTitle}</h2>${destLinks(l)}</div><div class="duo"><div class="card prose kpmini"><h2>${esc(KP[l].h1)}</h2><p>${esc(KP[l].desc)}</p><p><a class="cta sm" href="${KP[l].path}">${esc(KP[l].nav)}</a></p></div>${COUNTRY[l] ? `<div class="card prose"><h2>${esc(DEST_DATA[l].countryH)}</h2><ul class="guides"><li><a href="${COUNTRY[l].path}">${esc(COUNTRY[l].h1)}</a><span>${esc(COUNTRY[l].desc.split(':')[0])}.</span></li>${l === 'en' ? Object.values(HUBS).map(H => `<li><a href="${H.path}">${esc(H.h1)}</a><span>${esc(H.desc.split('?')[0])}?</span></li>`).join('') + `<li><a href="/en/northern-lights-ireland/">Northern lights in Ireland tonight?</a></li>` : ''}</ul></div>` : ''}</div>${guidesCard}${faq}`,
    jsonld: [
      { '@type': 'WebSite', name: t.brand, alternateName: ['Now Aurora', 'nowaurora.com'], url: SITE + url.home(l), inLanguage: l, publisher: { '@id': SITE + '/#org' } },
      { '@type': 'Organization', '@id': SITE + '/#org', name: t.brand, alternateName: 'Now Aurora', url: SITE + '/', logo: SITE + '/icon-512.png', email: CONF.contact, founder: { '@type': 'Person', name: CONF.owner } },
      { '@type': 'WebApplication', name: t.brand, url: SITE + url.home(l), applicationCategory: 'TravelApplication', operatingSystem: 'Any', inLanguage: l, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } },
      { '@type': 'FAQPage', mainEntity: H.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  }));
  pages.push([url.home(l), allAlts(url.home)]);
  // destinos
  for (const d of DESTINATIONS) {
    const t = UId(l, d), n = dName(l, d), c = dCountry(l, d), title = t.title(n), DD = destData(l, d);
    const tip = TIPS[d.slug] && TIPS[d.slug][l] ? (() => { const g = GUIDES.find(x => x.id === TIPS[d.slug].route); return `<aside class="card prose tip"><b>💬 ${esc(TIP_H[l])}</b><p>${esc(TIPS[d.slug][l])}</p>${g && g[l] ? `<a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(TIP_R[l])} →</a>` : ''}</aside>`; })() : '';
    const OLK = outlookMarkup(l, d, n);
    const X = V2[l] || V2.en, cam = (CAMS[d.slug] || [])[0], CT = CAMS_T[l] || CAMS_T.en, tipTxt = TIPS[d.slug] && TIPS[d.slug][l], DT = dText(l, d);
    const distTxt = tipTxt || DT[0], colsP = tipTxt ? DT : DT.slice(1);
    const fcLink = FC[l] && FWEEKS.length ? `<a class="n7l" href="${FC[l].path}${FWEEKS[0].id}/">${esc(X.n7L)}</a>` : '';
    const n7 = `<section class="card n7" id="n7"><h2>${esc(X.n7H)} <small>${esc(X.n7S)}</small></h2><div class="week" id="n7w" data-c="${esc(JSON.stringify(CLIMATE[d.slug] ? CLIMATE[d.slug].c : []))}"></div><p class="chg" id="n7c" hidden></p>${fcLink}</section>`;
    const nowin = `<section class="card nowin" id="nowin"><h2>${esc(X.nowH(n))}</h2><div class="live">
<div class="lc" id="nwS"><b>🟢 …</b><span>&nbsp;</span></div>
${cam ? `<a class="lc" href="${esc(cam[1])}" target="_blank" rel="noopener"><b>📷 ${esc(X.camsH)}</b><span>${esc(cam[0])} ↗</span></a>` : `<a class="lc" href="${KP[l].path}"><b>⚡ ${esc(KP[l].short)}</b><span>${esc(X.now)} →</span></a>`}
<div class="lc" id="nwT"><b>🌡 –</b><span>&nbsp;</span></div>
<div class="lc" id="nwN"><b>🕓 ${esc(({ es: 'Noche', en: 'Night', fr: 'Nuit', it: 'Notte', de: 'Nacht', zh: '夜晚', nl: 'Nacht', sv: 'Natt', no: 'Natt', fi: 'Yö', ru: 'Ночь' })[l])}</b><span>&nbsp;</span></div></div></section>`;
    const panels = [
      `${localMarkup(l, d, n)}${spotsMarkup(l, d)}`,
      `<div class="card prose cols"><h2>${esc(t.seeH(n))}</h2>${colsP.map(x => `<p>${esc(x)}</p>`).join('')}
<h3>${t.when}</h3><ul>${dTips(l, d).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<div class="tblk">${DD.table}</div></div>${planMarkup(l, d)}`,
      `${toursMarkup(l, d) || ''}`,
      faqHtml(l, DD.faq),
    ];
    const ord = (TAB_ORDER[d.slug] || [0, 1, 2, 3]).filter(k => panels[k].trim());
    const tabs = `<div class="dtabs" id="dtabs" role="tablist">${ord.map((k, i) => `<button type="button" role="tab" data-p="${k}"${i ? '' : ' class="on" aria-selected="true"'}>${esc(X.tabs[k])}</button>`).join('')}</div>
${ord.map((k, i) => `<div class="tabp" data-p="${k}" role="tabpanel"${i ? ' hidden' : ''}>${panels[k]}</div>`).join('')}`;
    const fold = (h, inner) => inner && inner.trim() ? `<details class="mfold"><summary>${esc(h)}</summary>${inner}</details>` : '';
    const more = `<div class="card prose more"><h2>${esc(X.moreH)}</h2>
${fold(OL[l] ? OL[l].h(n) : '', OLK.html)}
${fold(PHC[l] ? PHC[l].h(n) : 'Fotos', photosMarkup(l, d))}
${(CAMS[d.slug] || []).length ? fold(CT.h(n), camsMarkup(l, d, n)) : camsMarkup(l, d, n)}
${GUIDE_INDEX[l] ? fold(GUIDE_INDEX[l].nav, moreCard(l, relGuides(l, d), CUR_BY_DEST[d.slug] || ['mitos', 'colores'])) : ''}
${fold(X.otherH, `<div>${destLinks(l, d)}</div>`)}</div>`;
    const body = `${MG_ST[d.slug] ? `<div class="magnow" data-mg="${d.slug}" data-l="${l}" data-n="${esc(n)}" hidden></div>` : ''}${n7}${nowin}
<div class="dwrap">${tabs}</div>
<div class="card prose dist"><h2>${esc(X.dist(n))}</h2><p>${esc(distTxt)}</p></div>
${more}<script defer src="/v2.js?v=${V}"></script>`;
    const alts = allAlts(x => url.dest(x, d));
    write(url.dest(l, d), page({
      l, path: url.dest(l, d), alts, title, desc: t.desc(n, c), h1: t.h1(n), lead: '', leadHtml: `<p class="lead tonight" data-d="${d.slug}" data-n="${esc(n)}" data-l="${l}">${esc(TONIGHT_FB[l](n))}</p>`, body, titleD: ` data-d="${d.slug}" data-n="${esc(n)}" data-l="${l}"`, og: d.slug + '-' + l, hero: PHOTOS[d.slug] || null,
      crumbs: [[UI2[l].home, url.home(l)], ...(cOf(d) ? [[cOf(d).t[l][0], cPath(l, cOf(d))]] : []), [n]],
      data: { lat: d.lat, lon: d.lon, place: `${n}, ${c}`, dest: d.slug, tz: TZ[d.slug] }, scripts: OLK.js,
      jsonld: [
        { '@type': 'WebPage', name: title, url: SITE + url.dest(l, d), inLanguage: l, about: { '@type': 'Place', name: n, address: { '@type': 'PostalAddress', addressRegion: c, addressCountry: ISO[d.slug] }, geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lon } } },
        { '@type': 'BreadcrumbList', itemListElement: [[t.brand, url.home(l)], ...(cOf(d) ? [[cOf(d).t[l][0], cPath(l, cOf(d))]] : []), [n, url.dest(l, d)]].map(([nm, u], i) => ({ '@type': 'ListItem', position: i + 1, name: nm, item: SITE + u })) },
        faqLD(DD.faq),
        { '@type': 'ItemList', name: t.spotsH(n), itemListElement: SPOTS[d.slug].map((sp, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'TouristAttraction', name: sName(l, sp), description: sDesc(l, sp) } })) },
      ],
    }));
    pages.push([url.dest(l, d), alts]);
  }
  // guías
  if (GUIDE_LANGS.includes(l)) {
    const G = GUIDE_INDEX[l], gAlts = Object.fromEntries(GUIDE_LANGS.map(x => [x, GUIDE_INDEX[x].path]));
    const linkify = txt => esc(txt).replace(/\{kp\}/g, () => `<a href="${KP[l].path}">${esc(KP[l].short)}</a>`).replace(/\{dest:([\w-]+)\}/g, (m, sl) => { const d = DESTINATIONS.find(x => x.slug === sl); return d ? `<a href="${url.dest(l, d)}">${esc(dName(l, d))}</a>` : sl; }).replace(/\{planner\}/g, () => `<a href="${PLANNER[l].path}">${esc(PLANNER[l].short)}</a>`).replace(/\{guide:([\w-]+)\}/g, (m, id) => { const g = GUIDES.find(x => x.id === id); return g && g[l] ? `<a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(g[l].short)}</a>` : id; }).replace(/\{lesson:([\w-]+)\}/g, (m, k) => { const M = GUIDES.find(x => x.id === 'master'), ls = M && M[l] && M[l].lessons; if (!ls) return k; if (k === 'top') return `<a href="#s3">${l === 'es' ? 'el temario' : 'the syllabus'}</a>`; const z = ls.find(o => o.key === k); return z ? `<a href="#${z.id}" class="ljump">${esc(z.label)}: ${esc(z.short)}</a>` : k; });
    write(G.path, page({
      l, path: G.path, alts: gAlts, title: G.title, desc: G.desc, h1: G.h1, lead: G.lead, app: false, og: 'guides-' + l,
      crumbs: [[UI2[l].home, url.home(l)], [G.nav]],
      body: (() => { const X = V2[l] || V2.en, gl = GUIDES.filter(live), nC = CURIOS.filter(c => c[l]).length + GUIDES_ALL.filter(g => g.movedTo && g.movedTo[l] === 'curios' && g[l]).length;
        const row = (u, ic, bg, h, d, f) => `<a href="${u}" data-f="${f}" data-s="${esc((h + ' ' + d).toLowerCase())}"><span class="gi" style="background:${bg}">${ic}</span><span class="gt"><b>${esc(h)}</b><span>${esc(d)}</span></span><span class="t">›</span></a>`;
        return `<div class="card gidx"><input type="search" id="gq" class="gq" placeholder="🔎 ${esc(X.gSearch)}" aria-label="${esc(X.gSearch)}">
<div class="chips gch" id="gch">${X.gChips.map((c, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-f="${i}">${esc(c)}</button>`).join('')}</div>
<nav class="glist" id="glist">${gRows(l)}
${cmpPaths(l) ? row(cmpPaths(l).hub, '📱', '#1d2740', X.apps, X.appsD, '2') : ''}
${CURIO_INDEX[l] ? row(CURIO_INDEX[l].path, '💡', '#33240c', `${CURIO_INDEX[l].nav} (${nC})`, CURIO_INDEX[l].lead.split(/(?<=[.!?。])\s/)[0], '4') : ''}</nav>
<p class="mute" id="gnone" hidden>${esc(X.gNone)}</p></div><script defer src="/v2.js?v=${V}"></script>`; })(),
      jsonld: [{ '@type': 'CollectionPage', name: G.title, url: SITE + G.path, inLanguage: l }],
    }));
    pages.push([G.path, gAlts]);
    for (const g of GUIDES.filter(live)) {
      const x = g[l], gp = G.path_(g.slug[l]), ga = Object.fromEntries(GUIDE_LANGS.filter(k => g[k]).map(k => [k, GUIDE_INDEX[k].path_(g.slug[k])]));
      const others = GUIDES.filter(o => o !== g && live(o));
      const hid = (h, i) => 's' + (i + 1);
      const secH = (sc, si, H = 'h2', pre = '', fid = g.id) => `<${H} id="${pre}${hid(sc.h, si)}">${esc(sc.h)}</${H}>${(sc.p || []).map(pp => `<p>${linkify(pp)}</p>`).join('')}${sc.ul ? `<ul>${sc.ul.map(li => `<li>${linkify(li)}</li>`).join('')}</ul>` : ''}${sc.table ? `<div class="cmpt${sc.table.wide ? ' wide' : ''}"><table class="dt">${sc.table.cap ? `<caption>${esc(sc.table.cap)}</caption>` : ''}<thead><tr>${sc.table.head.map(h => `<th>${linkify(String(h))}</th>`).join('')}</tr></thead><tbody>${sc.table.rows.map(r => `<tr>${r.map((c, ci) => ci ? `<td>${linkify(String(c))}</td>` : `<th scope="row">${linkify(String(c))}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${sc.html || ''}${sc.after ? sc.after.map(pp => `<p>${linkify(pp)}</p>`).join('') : ''}${(FIGS[fid] || []).filter(([i]) => i === si).map(([, fn]) => fn(l)).join('')}`;
      const lessonsH = x.lessons && x.lessons.length ? `${x.lessons.map((z, zi) => `<details class="lesson" id="${z.id}"><summary>${z.label ? `<span class="lnum">${esc(z.label)}</span>` : ''}<h2>${esc(z.h)}</h2></summary><div class="lbody"><p class="lead2">${linkify(z.lead)}</p>${z.sec.map((sc, si) => secH(sc, si, 'h3', z.id + '-', z.figId || '')).join('')}<p class="lnav">${x.lessons[zi + 1] ? `<a href="#${x.lessons[zi + 1].id}" class="ljump">${({ es: 'Siguiente', en: 'Next', fr: 'Suivant', it: 'Successivo', de: 'Weiter', zh: '下一部分' })[l]}: ${esc(x.lessons[zi + 1].short.replace(/^(Lección|Lesson) \d+:\s*/, ''))} →</a>` : ''}<button type="button" class="lclose">${({ es: 'Cerrar ↑', en: 'Close ↑', fr: 'Fermer ↑', it: 'Chiudi ↑', de: 'Schließen ↑', zh: '收起 ↑' })[l]}</button></p></div></details>`).join('')}<script defer src="/master.js?v=${V}"></script>` : '';
      const planCta = g.id === 'donde' && PLANNER[l] ? `<p class="plan-cta"><a class="cta" href="${PLANNER[l].path}">${({ es: '🗓️ Planifica tu viaje: compara destinos y fechas', en: '🗓️ Plan your trip: compare destinations and dates' })[l] || esc(PLANNER[l].short)} →</a></p>` : '';
      const body = `<article class="card prose">${planCta}${x.by ? `<p class="by">${esc(x.by)}</p>` : ''}${x.sec.map((sc, si) => secH(sc, si)).join('')}${lessonsH}${(x.secEnd || []).map((sc, si) => secH(sc, si, 'h2', 'end-', '')).join('')}
<p><a class="cta" href="${url.home(l)}">${esc(UI2[l].openApp)}</a></p></article>${x.src ? `<div class="card prose"><h2>${({ es: 'Fuentes y datos', en: 'Sources and data', fr: 'Sources et données', it: 'Fonti e dati', de: 'Quellen und Daten', zh: '来源与数据' })[l]}</h2><ul>${x.src.map(([n, u]) => `<li>${u ? `<a href="${u}" rel="noopener" target="_blank">${esc(n)}</a>` : esc(n)}</li>`).join('')}</ul></div>` : ''}
<div class="card prose" id="faqg"><h2>${t.faqH}</h2>${x.faq.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
${moreCard(l, others.slice(0, 3), CUR_BY_GUIDE[g.id] || ['falsos', 'colores'])}`;
      write(gp, page({
        l, path: gp, alts: ga, title: x.title, desc: x.desc, h1: x.h1 || x.title.split(/[:：]/)[0].trim(), lead: x.lead, app: false, og: 'guide-' + g.id + '-' + l, body, hero: null,
        side: `<nav class="toc card"><b>${esc(TOC_H[l])}</b>${x.sec.map((sc, i) => `<a href="#${hid(sc.h, i)}">${esc(sc.h)}</a>`).join('')}${(x.lessons || []).map(z => `<a href="#${z.id}" class="ljump">${z.n}. ${esc(z.short)}</a>`).join('')}<a href="#faqg">${t.faqH}</a><a class="cta" href="${url.home(l)}">${esc(UI2[l].openApp)}</a></nav><div class="ad-side" hidden></div>`,
        crumbs: [[UI2[l].home, url.home(l)], [G.nav, G.path], [x.short]],
        jsonld: [
          { '@type': 'Article', headline: x.title, description: x.desc, inLanguage: l, url: SITE + gp, datePublished: '2026-12-15', dateModified: today, author: g.route ? { '@type': 'Person', name: 'Jesús' } : { '@type': 'Organization', name: t.brand, url: SITE + url.home(l) }, publisher: { '@type': 'Organization', name: t.brand, logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png' } }, image: SITE + (fs.existsSync(path.join(OUT, 'og', 'guide-' + g.id + '-' + l + '.jpg')) ? '/og/guide-' + g.id + '-' + l + '.jpg' : '/icon-512.png') },
          { '@type': 'FAQPage', mainEntity: x.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
          ...(x.lessons ? [{ '@type': 'Course', name: x.h1 || x.title, description: x.desc, inLanguage: l, url: SITE + gp, isAccessibleForFree: true, educationalLevel: l === 'es' ? 'Principiante' : 'Beginner', provider: { '@type': 'Organization', name: t.brand, sameAs: SITE }, offers: [{ '@type': 'Offer', category: 'Free', price: 0, priceCurrency: 'EUR' }], hasCourseInstance: [{ '@type': 'CourseInstance', courseMode: 'Online', courseWorkload: 'PT45M' }], syllabusSections: x.lessons.map(z => ({ '@type': 'Syllabus', name: z.h, description: z.lead.split('. ')[0] + '.', timeRequired: 'PT5M' })) }] : []),
          { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.brand, item: SITE + url.home(l) }, { '@type': 'ListItem', position: 2, name: G.nav, item: SITE + G.path }, { '@type': 'ListItem', position: 3, name: x.short, item: SITE + gp }] },
        ],
      }));
      pages.push([gp, ga]);
    }
  }
  // curiosidades (tools/curios.mjs)
  // Curiosidades en UNA página (Jesús, 28 dic): cada curiosidad es un plegable con ancla; las antiguas páginas redirigen (301) aquí
  if (CURIO_INDEX[l] && CURIOS.some(c => c[l])) {
    const C = CURIO_INDEX[l], cLangs = GUIDE_LANGS.filter(k => CURIOS.some(c => c[k]));
    const cAlts = Object.fromEntries(cLangs.map(k => [k, CURIO_INDEX[k].path]));
    // guías que se mudaron aquí (tormentas, a simple vista)
    const gx = GUIDES_ALL.filter(g => g.movedTo && g.movedTo[l] === 'curios' && g[l]).map(g => ({ id: g.id, gid: g.id, slug: { [l]: g.slug[l].split('#')[1] }, [l]: g[l] }));
    const cs = [...CURIOS.filter(c => c[l]), ...gx];
    const cLink = c => `<a href="${C.path_(c.slug[l])}">${esc(c[l].short)}</a>`;
    const linkC = txt => esc(txt).replace(/\{kp\}/g, () => `<a href="${KP[l].path}">${esc(KP[l].short)}</a>`).replace(/\{dest:([\w-]+)\}/g, (m, sl) => { const d = DESTINATIONS.find(x => x.slug === sl); return d ? `<a href="${url.dest(l, d)}">${esc(dName(l, d))}</a>` : sl; }).replace(/\{planner\}/g, () => `<a href="${PLANNER[l].path}">${esc(PLANNER[l].short)}</a>`).replace(/\{guide:([\w-]+)\}/g, (m, id) => { const g = GUIDES_ALL.find(x => x.id === id); return g && g[l] && GUIDE_INDEX[l] ? `<a href="${GUIDE_INDEX[l].path_(g.slug[l])}">${esc(g[l].short)}</a>` : id; }).replace(/\{curio:([\w-]+)\}/g, (m, id) => { const c = cs.find(x => x.id === id); return c ? cLink(c) : id; });
    const secC = (c, sc, si) => { const a = c.slug[l] + '-' + (si + 1); return `<h3 id="${a}">${esc(sc.h)}</h3>${(sc.p || []).map(pp => `<p>${linkC(pp)}</p>`).join('')}${sc.ul ? `<ul>${sc.ul.map(li => `<li>${linkC(li)}</li>`).join('')}</ul>` : ''}${sc.table ? `<div class="cmpt${sc.table.wide ? ' wide' : ''}"><table class="dt">${sc.table.cap ? `<caption>${esc(sc.table.cap)}</caption>` : ''}<thead><tr>${sc.table.head.map(h => `<th>${linkC(String(h))}</th>`).join('')}</tr></thead><tbody>${sc.table.rows.map(r => `<tr>${r.map((v, ci) => ci ? `<td>${linkC(String(v))}</td>` : `<th scope="row">${linkC(String(v))}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}${sc.html || ''}${sc.after ? sc.after.map(pp => `<p>${linkC(pp)}</p>`).join('') : ''}${((c.gid ? FIGS[c.gid] : CFIGS[c.id]) || []).filter(([k]) => k === si).map(([, fn]) => fn(l)).join('')}`; };
    const MINR = { es: ' min de lectura', en: ' min read', fr: ' min de lecture', it: ' min di lettura', de: ' Min. Lesezeit', zh: ' 分钟阅读' };
    const mins = x => Math.max(2, Math.round(x.sec.reduce((n, sc) => n + [...(sc.p || []), ...(sc.ul || []), ...(sc.after || [])].join(' ').split(/\s+/).length, 0) / 180));
    const GROUPS = CURIO_GROUPS.map(gr => ({ ...gr, items: [...gr.ids, ...(gr.id === 'eventos' ? ['tormentas'] : gr.id === 'ciencia' ? ['simple-vista'] : [])].map(id => cs.find(c => c.id === id)).filter(Boolean) })).filter(gr => gr.items.length);
    const faqAll = [], seenQ = new Set();
    for (const c of cs) for (const f of c[l].faq || []) if (!seenQ.has(f[0])) { seenQ.add(f[0]); faqAll.push(f); }
    const item = (c, ci, arr) => { const x = c[l], nx = arr[ci + 1]; return `<details class="lesson" id="${c.slug[l]}"><summary><h3>${esc(x.title.split(/[:：]/)[0].trim())}</h3></summary><div class="lbody"><p class="lead2">${linkC(x.lead)}</p>${x.sec.map((sc, si) => secC(c, sc, si)).join('')}<p class="lnav">${nx ? `<a href="#${nx.slug[l]}" class="ljump">${({ es: 'Siguiente', en: 'Next', fr: 'Suivant', it: 'Successivo', de: 'Weiter', zh: '下一个' })[l]}: ${esc(nx[l].short)} →</a>` : ''}<button type="button" class="lclose">${({ es: 'Cerrar ↑', en: 'Close ↑', fr: 'Fermer ↑', it: 'Chiudi ↑', de: 'Schließen ↑', zh: '收起 ↑' })[l]}</button></p></div></details>`; };
    const body = `<article class="card prose">${GROUPS.map(gr => `<h2 class="ggh" id="${gr.id}">${esc(gr.h[l])}</h2>${gr.items.map(item).join('')}`).join('')}<script defer src="/master.js?v=${V}"></script>
<p><a class="cta" href="${url.home(l)}">${esc(UI2[l].openApp)}</a></p></article>
<div class="card prose" id="faqg"><h2>${t.faqH}</h2>${faqAll.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
${GUIDE_INDEX[l] ? moreCard(l, relGuides(l, null, ['que-es', 'master', 'epoca']), []) : ''}`;
    write(C.path, page({
      l, path: C.path, alts: cAlts, title: C.title, desc: C.desc, h1: C.h1, lead: C.lead, app: false, og: 'curios-' + l, body,
      side: `<nav class="toc card"><b>${esc(C.toc)}</b>${GROUPS.map(gr => `<a href="#${gr.id}">${esc(gr.nav[l])}</a>${gr.items.map(c => `<a class="ljump" href="#${c.slug[l]}">· ${esc(c[l].short)}</a>`).join('')}`).join('')}<a href="#faqg">${t.faqH}</a></nav><div class="ad-side" hidden></div>`,
      crumbs: [[UI2[l].home, url.home(l)], [C.nav]],
      jsonld: [{ '@type': 'CollectionPage', name: C.title, url: SITE + C.path, inLanguage: l, hasPart: cs.map(c => ({ '@type': 'Article', headline: c[l].title, url: SITE + C.path_(c.slug[l]) })) },
        { '@type': 'FAQPage', mainEntity: faqAll.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }],
    }));
    pages.push([C.path, cAlts]);
  }
  // páginas «¿auroras esta noche en <país>?» de latitud media (tools/midlat.mjs): España, Italia, Reino Unido, Alemania, Francia, Países Bajos
  for (const M of MIDLAT.filter(x => x.l === l)) {
    const U = ML_UI[l], ca = { [l]: M.path, ...(M.alt || {}) }, [rn, rla, rlo] = M.ref;
    const gl = id => { const g = GUIDES.find(x => x.id === id); return g && GUIDE_INDEX[l] && g.slug[l] ? GUIDE_INDEX[l].path_(g.slug[l]) : url.home(l); };
    const fill = x => x.replace(/\{guide:([\w-]+)\}/g, (m, id) => gl(id));
    const tn = M.tn || (M.id === 'uk' ? 'UK' : M.id === 'nl' ? 'Netherlands' : M.name);
    const att = ` data-k="${M.k}" data-kn="${M.kn}" data-tz="${M.tz}" data-n="${esc(M.name)}" data-tn="${esc(tn)}" data-np="${esc(M.np)}" data-ref="${esc(rn)}" data-l="${l}"`;
    const FB = {
      es: `¿Auroras esta noche en ${M.name}? En el norte suele hacer falta Kp ${M.kn} y en ${rn} Kp ${M.k}. La probabilidad en directo para ${rn}, con la actividad solar, las nubes y la oscuridad, está justo debajo.`,
      en: `Northern lights in ${M.name} tonight? Around ${M.np} you usually need Kp ${M.kn}, and around ${rn} Kp ${M.k}. The live chance for ${rn}, from solar activity, clouds and darkness, is right below.`,
      it: `Aurora stanotte in ${M.name}? Al Nord di solito serve Kp ${M.kn} e a ${rn} Kp ${M.k}. La probabilità in diretta per ${rn}, con attività solare, nuvole e buio, è qui sotto.`,
      fr: `Des aurores cette nuit en ${M.name} ? Dans ${M.np}, il faut en général Kp ${M.kn}, et à ${rn} Kp ${M.k}. La probabilité en direct pour ${rn}, avec l'activité solaire, les nuages et l'obscurité, est juste en dessous.`,
      de: `Polarlichter heute Nacht in ${M.name}? An ${M.np} braucht es meist Kp ${M.kn}, in ${rn} Kp ${M.k}. Die Live-Chance für ${rn}, aus Sonnenaktivität, Wolken und Dunkelheit, steht direkt darunter.`,
      nl: `Noorderlicht vannacht in ${M.name}? In ${M.np} is meestal Kp ${M.kn} nodig en rond ${rn} Kp ${M.k}. De live kans voor ${rn}, op basis van zonneactiviteit, bewolking en duisternis, staat hieronder.`,
    }[l];
    const tt = `<div class="tscroll"><table class="dk"><thead><tr>${U.th.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${M.cities.map(([n, , , k, note]) => `<tr><td>${esc(n)}${note ? ` <span class="mute">· ${esc(note)}</span>` : ''}</td><td>Kp ${k}</td><td>${esc(U.often(k))}</td></tr>`).join('')}</tbody></table></div>`;
    const hist = `<ul class="hist">${M.hist.map(([d, x]) => `<li><b>${esc(d)}.</b> ${esc(x)}</li>`).join('')}</ul>`;
    const pl = M.places.map(([n, la, lo, x]) => `<h3>${esc(n)}</h3><p>${esc(x)} <a href="${M.path}?lat=${la}&amp;lon=${lo}#hero">${esc(U.live)}</a></p>`).join('');
    const cl = M.clim.map(([slug, n]) => { const c = M.cities.find(x => x[0] === n) || [n, rla, rlo]; return climBlock(l, { slug, lat: c[1], lon: c[2] }, n, MONTHS_N, mName, LANG_META[l].loc.replace('_', '-'), m => darkHours(c[1], c[2], m).h); }).filter(Boolean);
    const others = MIDLAT.filter(x => x !== M && x.path !== (M.alt || {})[x.l]);
    const body = `<div class="card prose"><p><b>${esc(M.lead)}</b></p>${M.intro.map(x => `<p>${esc(x)}</p>`).join('')}</div>
<div class="card prose"><h2>${esc(U.kpH(M.nameIn))}</h2><p>${esc(U.kpP)}</p>${tt}<p>${U.kpMore(KP[l].path)}</p></div>
<div class="card prose"><h2>${esc(U.histH(M.nameIn))}</h2>${hist}</div>${M.when ? `<div class="card prose" id="cuando"><h2>${esc(M.when.h)}</h2>${M.when.p.map(x => `<p>${esc(x)}</p>`).join('')}</div>` : ''}
<div class="card prose"><h2>${esc(U.placesH(M.nameIn))}</h2><p>${esc(U.placesP)}</p>${pl}</div>
<div class="card prose"><h2>${esc(U.climH)}</h2>${M.weather.map(x => `<p>${esc(x)}</p>`).join('')}${cl.map(c => c.table).join('')}</div>
<div class="card prose"><h2>${esc(U.lookH)}</h2>${M.look.map(x => `<p>${esc(x)}</p>`).join('')}</div>
<div class="card prose"><h2>${esc(U.dayH)}</h2><ol>${U.day.map(x => `<li>${fill(x)}</li>`).join('')}</ol><p class="mute">${U.seeAlso(KP[l].path, ACC[l].path, METHOD[l].path)}</p></div>
${faqHtml(l, M.faq)}<div class="card prose"><h2>${esc(U.moreH)}</h2><p class="ctry">${others.map(x => `<a href="${x.path}" hreflang="${x.l}">${esc(x.short)}</a>`).join(' · ')}${l === 'en' ? ` · <a href="/en/northern-lights-ireland/">Ireland</a> · ${Object.values(HUBS).map(H => `<a href="${H.path}">${esc(H.short)}</a>`).join(' · ')}` : ''}</p></div>${GUIDE_INDEX[l] ? moreCard(l, relGuides(l, null, ['epoca', 'master', 'consejos']), ['mayo2024', 'carrington']) : ''}`;
    write(M.path, page({
      l, path: M.path, alts: ca, title: M.title, desc: M.desc, h1: M.h1, lead: '', og: 'country-' + l,
      leadHtml: `<p class="lead tonight"${att}>${esc(FB)}</p>`, titleD: att,
      crumbs: [[UI2[l].home, url.home(l)], [M.short]],
      data: { lat: rla, lon: rlo, place: `${rn}, ${M.name}` },
      body,
      jsonld: [
        { '@type': 'WebPage', name: M.title, url: SITE + M.path, inLanguage: l, dateModified: today, about: { '@type': 'Country', name: M.name } },
        faqLD(M.faq),
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.brand, item: SITE + url.home(l) }, { '@type': 'ListItem', position: 2, name: M.short, item: SITE + M.path }] },
      ],
    }));
    pages.push([M.path, ca]);
  }

  // resumen semanal (tools/weekly.mjs + tools/weekly/*.json)
  if (WK[l]) {
    const T = WK[l], loc = LANG_META[l].loc.replace('_', '-');
    const dm = (d, y) => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, { day: 'numeric', month: 'long', ...(y ? { year: 'numeric' } : {}), timeZone: 'UTC' });
    const dw = d => { const x = new Date(d + 'T12:00:00Z').toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }); return l === 'de' ? x : x.replace(',', ''); };
    const span = W => W.from.slice(0, 7) === W.to.slice(0, 7) ? [String(+W.from.slice(8)) + (l === 'de' ? '.' : ''), dm(W.to, true)] : [dm(W.from), dm(W.to, true)];
    const wAlts = Object.fromEntries(WK_LANGS.map(x => [x, WK[x].path]));
    const dl = slug => { const d = DESTINATIONS.find(x => x.slug === slug); return d ? `<a href="${url.dest(l, d)}">${esc(dName(l, d))}</a>` : esc(slug); };
    const dn = slug => { const d = DESTINATIONS.find(x => x.slug === slug); return d ? dName(l, d) : slug; };
    const sum = W => { const S = weekStats(W, LOG_DESTS); const [a, b] = span(W); return { S, a, b, k: f1(S.peak.k, l), lead: T.lead1(T.kind[WLV(S.peak.k)], f1(S.peak.k, l), dw(S.peak.d), GSC(S.peak.k)) }; };
    const links = `<p class="ctry">${FC[l] && FWEEKS.length ? `<a href="${FC[l].path}${FWEEKS[0].id}/">${esc(FC[l].nav)}</a> · ` : ''}<a href="${KP[l].path}">${esc(T.kpL)}</a> · <a href="${PLANNER[l].path}">${esc(T.planL)}</a> · <a href="${ACC[l].path}">${esc(ACC[l].short)}</a></p>`;
    WEEKS.forEach((W, i) => {
      const { S, a, b, k, lead } = sum(W), wp = T.path + W.id + '/', wa = Object.fromEntries(WK_LANGS.map(x => [x, WK[x].path + W.id + '/']));
      const peakH = S.peak.t ? ` ${new Date(S.peak.t).toISOString().slice(11, 16)} UTC` : '';
      const seen = S.dests.filter(x => x.seen);
      const seenHtml = seen.length ? `<ul class="hist">${seen.map(x => `<li><b>${dl(x.slug)}:</b> ${esc(T.nights(x.seen, x.n))}</li>`).join('')}</ul>${S.best && S.best.maxp ? `<p>${esc(T.bestN(dn(S.best.slug), dw(S.best.night), S.best.maxp))}</p>` : ''}` : `<p>${esc(T.none)}</p>`;
      const [y, yt, nn, nt] = S.acc, accTxt = T.acc(y, yt, nn, nt);
      const N = W.next, t0 = Date.parse(W.to + 'T23:59:00Z'), lim = t0 + 10 * 864e5, MS = wkMoons(t0 - 20 * 864e5, 2).flatMap(m => [['n', m.nw], ['f', m.fu]]).filter(([, t]) => t > t0 && t <= lim);
      const moonTxt = MS.map(([w, t]) => (w === 'n' ? T.moonNew : T.moonFull)(dw(new Date(t).toISOString().slice(0, 10)))).join(' ');
      const nextTxt = N && N.k != null ? `${T.next(f1(N.k, l), dw(new Date(N.t).toISOString().slice(0, 10)))} ${N.k >= 6 ? T.nextStorm : T.nextCalm}` : T.nextCalm;
      const note = W.note && W.note[l];
      const prev = WEEKS.slice(i + 1, i + 9);
      const body = `<div class="card prose"><p><b>${esc(lead)}</b>${esc(T.days4(S.days4))}</p></div>
${note ? `<div class="card prose"><h2>${esc(T.noteH)}</h2>${[].concat(note).map(x => `<p>${esc(x)}</p>`).join('')}</div>` : ''}
<div class="card prose"><h2>${esc(T.actH)}</h2><p>${esc(T.actP)}</p>${kpBars(S, l, loc)}<p class="mute">Kp ${k}${peakH} · ${esc(dw(S.peak.d))}${GSC(S.peak.k) ? ` · ${T.g(GSC(S.peak.k))}` : ''}</p></div>
${S.tracked ? `<div class="card prose"><h2>${esc(T.seenH)}</h2><p>${esc(T.seenP(S.seenN, S.tracked))}</p>${seenHtml}</div>` : ''}
${accTxt ? `<div class="card prose"><h2>${esc(T.accH)}</h2><p>${esc(accTxt)} ${esc(T.accMore)} <a href="${ACC[l].path}">${esc(T.accL)}</a>.</p></div>` : ''}
<div class="card prose"><h2>${esc(T.nextH)}</h2><p>${esc(nextTxt)}</p>${moonTxt ? `<p>${esc(moonTxt)}</p>` : ''}</div>
<div class="card prose"><h2>${esc(prev.length ? T.archH : T.more)}</h2>${prev.length ? `<ul class="guides">${prev.map(P => { const x = sum(P); return `<li><a href="${T.path}${P.id}/">${esc(T.wH1(x.a, x.b))}</a><span>${esc(x.lead)}</span></li>`; }).join('')}</ul>` : ''}<p><a href="${T.path}">${esc(T.h1)}</a></p>${links}</div>`;
      write(wp, page({ l, path: wp, alts: wa, title: T.wTitle(a, b), desc: T.wDesc(a, b, k, S.seenN, S.tracked), h1: T.wH1(a, b), lead: '', app: false,
        crumbs: [[UI2[l].home, url.home(l)], [T.h1, T.path], [W.id]], body,
        jsonld: [{ '@type': 'Article', headline: T.wH1(a, b), description: T.wDesc(a, b, k, S.seenN, S.tracked), inLanguage: l, url: SITE + wp, datePublished: W.pub || W.to, dateModified: W.pub || W.to, author: { '@type': 'Organization', name: 'NowAurora' } }] }));
      pages.push([wp, wa]);
    });
    const list = WEEKS.length ? `<ul class="guides">${WEEKS.map(W => { const x = sum(W); return `<li><a href="${T.path}${W.id}/">${esc(T.wH1(x.a, x.b))}</a><span>${esc(x.lead)}</span></li>`; }).join('')}</ul>` : `<p>${esc(T.empty)}</p>`;
    write(T.path, page({ l, path: T.path, alts: wAlts, title: T.title, desc: T.desc, h1: T.h1, lead: T.lead, app: false,
      crumbs: [[UI2[l].home, url.home(l)], [T.h1]], body: `<div class="card prose">${list}${links}</div>`,
      jsonld: [{ '@type': 'CollectionPage', name: T.h1, url: SITE + T.path, inLanguage: l }] }));
    pages.push([T.path, wAlts]);
  }
  // previsión semanal (tools/forecast.mjs + tools/forecast/*.json)
  if (FC[l]) {
    const T = FC[l], loc = LANG_META[l].loc.replace('_', '-'), FL = Object.keys(FC);
    const dm = (d, y) => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, { day: 'numeric', month: 'long', ...(y ? { year: 'numeric' } : {}), timeZone: 'UTC' });
    const dw = d => { const x = new Date(d + 'T12:00:00Z').toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }); return l === 'de' ? x : x.replace(',', ''); };
    const wd = d => new Date(d + 'T12:00:00Z').toLocaleDateString(loc, { weekday: 'short', timeZone: 'UTC' }).replace('.', '');
    const span = W => W.from.slice(0, 7) === W.to.slice(0, 7) ? [String(+W.from.slice(8)) + (l === 'de' ? '.' : ''), dm(W.to, true)] : [dm(W.from), dm(W.to, true)];
    const DD = slug => DESTINATIONS.find(x => x.slug === slug);
    const dn = slug => { const d = DD(slug); return d ? dName(l, d) : slug; };
    const dl = slug => { const d = DD(slug); return d ? `<a href="${url.dest(l, d)}">${esc(dName(l, d))}</a>` : esc(slug); };
    const fAlts = Object.fromEntries(FL.map(x => [x, FC[x].path]));
    const sum = W => {
      const all = Object.entries(W.dests).flatMap(([s, a]) => a.map(x => ({ s, ...x })));
      const best = all.reduce((a, b) => (b.p > (a ? a.p : -1) ? b : a), null);
      const top = Object.entries(W.dests).map(([s, a]) => [s, Math.max(...a.map(x => x.p))]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
      const ki = W.kpd.reduce((a, b, i) => (b > W.kpd[a] ? i : a), 0), kmax = W.kpd[ki], kday = new Date(Date.parse(W.from + 'T00:00:00Z') + ki * 864e5).toISOString().slice(0, 10);
      const [a, b] = span(W);
      const head = best && best.p >= 10 ? T.head(dn(best.s), dw(best.d)) : T.headNone;
      return { best, top, kmax, kday, a, b, head };
    };
    FWEEKS.forEach((W, i) => {
      const x = sum(W), wp = T.path + W.id + '/', wa = Object.fromEntries(FL.map(k => [k, FC[k].path + W.id + '/']));
      const t0 = Date.parse(W.from + 'T00:00:00Z'), MS = wkMoons(t0 - 20 * 864e5, 2).flatMap(m => [['n', m.nw], ['f', m.fu]]).filter(([, t]) => t >= t0 && t < t0 + 7 * 864e5);
      const moonTxt = MS.map(([w, t]) => (w === 'n' ? T.moonNew : T.moonFull)(dw(new Date(t).toISOString().slice(0, 10)))).join(' ');
      const s3 = [T.act(f1(x.kmax, l), dw(x.kday)) + ' ' + (x.kmax >= 6 ? T.actStorm : T.actCalm), T.top(x.top.map(dn).join(', ')), moonTxt].filter(Boolean);
      const days = W.dests[Object.keys(W.dests)[0]].map(n => n.d);
      const rows = Object.entries(W.dests).sort((a, b) => Math.max(...b[1].map(n => n.p)) - Math.max(...a[1].map(n => n.p)))
        .map(([s, a]) => `<tr><th>${dl(s)}</th>${a.map(n => `<td style="color:${FCOL[FLV(n.p)]}" title="${esc(T.lv[FLV(n.p)])} · Kp ${f1(n.k, l)}${n.cl != null ? ` · ☁ ${n.cl} %` : ''}">${n.p}</td>`).join('')}</tr>`).join('');
      const tbl = `<div class="fctw"><table class="fct"><thead><tr><th>${esc(T.dest)}</th>${days.map(d => `<th>${esc(wd(d))}<small>${+d.slice(8)}</small></th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div><p class="fclg">${T.lv.map((t, k) => `<span style="--c:${FCOL[k]}">${esc(t)}</span>`).join('')}</p>`;
      const [c, la, lo] = FLOCAL[l], need = AM.kpNeed(la, lo), kx = Math.max(...W.kpd);
      const loc2 = (kx >= need ? T.locYes : T.locNo)(c, need, f1(kx, l));
      const news = W.news ? `<div class="card prose"><h2>${esc(T.newsH)}</h2><p>${esc(T.news(W.news.n, W.news.kmax, W.news.gmax))}</p></div>` : '';
      const wk = WEEKS.find(V => V.pub === W.from || V.to < W.from);
      const prev = FWEEKS.slice(i + 1, i + 9);
      const links = `<p class="ctry"><a href="${url.home(l)}">${esc(T.liveL)}</a>${wk && WK[l] ? ` · <a href="${WK[l].path}${wk.id}/">${esc(T.wkL)}</a>` : ''} · <a href="${KP[l].path}">Kp</a> · <a href="${ACC[l].path}">${esc(ACC[l].short)}</a>${PRESS[l] ? ` · <a href="${PRESS[l].path}">${esc(PRESS[l].short)}</a>` : ''}</p>`;
      const body = `<div class="card prose"><h2>${esc(T.s3H)}</h2>${s3.map(t => `<p>${esc(t)}</p>`).join('')}</div>
<div class="card prose"><h2>${esc(T.tblH)}</h2><p>${esc(T.tblP)}</p>${tbl}<p class="mute">${esc(T.src(W.issued, W.cl))}</p></div>
<div class="card prose"><h2>${esc(T.locH(c))}</h2><p>${esc(loc2)}</p></div>
${news}
<div class="card prose"><h2>${esc(prev.length ? T.archH : T.more)}</h2>${prev.length ? `<ul class="guides">${prev.map(P => { const y = sum(P); return `<li><a href="${T.path}${P.id}/">${esc(T.wH1(y.a, y.b))}</a><span>${esc(y.head)}</span></li>`; }).join('')}</ul>` : ''}<p><a href="${T.path}">${esc(T.h1)}</a></p>${links}</div>`;
      const bd = x.best ? dn(x.best.s) : '', bn = x.best ? dw(x.best.d) : '';
      const N = FNEWS[l]; let h1 = T.wH1(x.a, x.b), lead = x.head, bodyF = body;
      if (N) { // boletín en forma de noticia
        const bp = x.best ? x.best.p : 0, lo = Math.min(...W.kpd), mp = Math.round(AM.moonIllum(t0 + 3.5 * 864e5) * 100);
        h1 = x.best ? N.headline(bd, bn, bp) : N.headline('', '', 0); lead = N.kicker(x.a, x.b, dm(W.pub, true));
        const entr = N.lead(f1(x.kmax, l), dw(x.kday), x.best && bp >= 5 ? N.topS(bd, bn, bp) : '', moonTxt || N.moonPct(mp));
        const regs = FREG.map(([r, ss]) => { const all = ss.filter(q => W.dests[q]).flatMap(q => W.dests[q].map(n => ({ q, ...n }))); if (!all.length) return '';
          const b = all.reduce((u, v) => (v.p > u.p ? v : u)); return b.p >= 10 ? N.regS(N.reg[r], dl(b.q), esc(dw(b.d)), b.p, b.cl) : N.regNone(N.reg[r]); }).filter(Boolean);
        const sorted = Object.entries(W.dests).sort((a, b) => Math.max(...b[1].map(n => n.p)) - Math.max(...a[1].map(n => n.p)));
        const trow = ([q, a]) => `<tr><th>${dl(q)}</th>${a.map(n => `<td style="color:${FCOL[FLV(n.p)]}" title="${esc(T.lv[FLV(n.p)])} · Kp ${f1(n.k, l)}${n.cl != null ? ` · ☁ ${n.cl} %` : ''}">${n.p}</td>`).join('')}</tr>`;
        const head = `<thead><tr><th>${esc(T.dest)}</th>${days.map(d => `<th>${esc(wd(d))}<small>${+d.slice(8)}</small></th>`).join('')}</tr></thead>`;
        const tblN = `<div class="fctw"><table class="fct">${head}<tbody>${sorted.slice(0, 8).map(trow).join('')}</tbody></table></div><details class="fcmore"><summary>+ ${sorted.length - 8}</summary><div class="fctw"><table class="fct">${head}<tbody>${sorted.slice(8).map(trow).join('')}</tbody></table></div></details><p class="fclg">${T.lv.map((t, k) => `<span style="--c:${FCOL[k]}">${esc(t)}</span>`).join('')}</p>`;
        const lw = WEEKS.find(V => V.to < W.from), lws = lw ? weekStats(lw, LOG_DESTS) : null;
        bodyF = `<div class="card prose fcnews"><p class="fclead">${esc(entr)}</p></div>
<div class="card prose"><h2>${esc(N.sunH)}</h2><p>${esc(N.sun(f1(x.kmax, l), dw(x.kday), lo < x.kmax ? f1(lo, l) : null, x.kmax < 6))}</p>${W.news ? `<p>${esc(T.news(W.news.n, W.news.kmax, W.news.gmax))}</p>` : ''}</div>
<div class="card prose"><h2>${esc(N.regH)}</h2>${regs.map(t => `<p>${t}</p>`).join('')}</div>
<div class="card prose"><h2>${esc(T.tblH)}</h2><p>${esc(T.tblP)}</p>${tblN}<p class="mute">${esc(T.src(W.issued, W.cl))}</p></div>
<div class="card prose"><h2>${esc(T.locH(c))}</h2><p>${esc(loc2)}</p></div>
${x.best && bp >= 10 ? `<div class="card prose"><h2>${esc(N.tipH)}</h2><p>${esc(N.tip(bd, bn))}</p></div>` : ''}
${lws ? `<div class="card prose"><h2>${esc(N.lastH)}</h2><p>${esc(N.last(f1(lws.peak.k, l), lws.seenN, lws.tracked))} <a href="${WK[l].path}${lw.id}/">${esc(N.lastL)}</a></p></div>` : ''}
<div class="card prose"><h2>${esc(prev.length ? T.archH : T.more)}</h2>${prev.length ? `<ul class="guides">${prev.map(P => { const y = sum(P); return `<li><a href="${T.path}${P.id}/">${esc(T.wH1(y.a, y.b))}</a><span>${esc(y.head)}</span></li>`; }).join('')}</ul>` : ''}<p><a href="${T.path}">${esc(T.h1)}</a></p>${links}</div>`;
      }
      write(wp, page({ l, path: wp, alts: wa, title: T.wTitle(x.a, x.b), desc: T.wDesc(x.a, x.b, bd, bn), h1, lead, app: false,
        crumbs: [[UI2[l].home, url.home(l)], [T.h1, T.path], [W.id]], body: bodyF,
        jsonld: [{ '@type': 'NewsArticle', headline: h1, description: T.wDesc(x.a, x.b, bd, bn), inLanguage: l, url: SITE + wp, datePublished: W.pub, dateModified: W.pub, author: { '@type': 'Organization', name: 'NowAurora' } }] }));
      pages.push([wp, wa]);
    });
    const list = FWEEKS.length ? `<ul class="guides">${FWEEKS.map(W => { const y = sum(W); return `<li><a href="${T.path}${W.id}/">${esc(T.wH1(y.a, y.b))}</a><span>${esc(y.head)}</span></li>`; }).join('')}</ul>` : `<p>${esc(T.empty)}</p>`;
    write(T.path, page({ l, path: T.path, alts: fAlts, title: T.title, desc: T.desc, h1: T.h1, lead: T.lead, app: false,
      crumbs: [[UI2[l].home, url.home(l)], [T.h1]], body: `<div class="card prose">${list}</div>`,
      jsonld: [{ '@type': 'CollectionPage', name: T.h1, url: SITE + T.path, inLanguage: l }] }));
    pages.push([T.path, fAlts]);
  }
  // kit de prensa (tools/press.mjs)
  if (PRESS[l]) {
    // cifras siempre sacadas del código (Jesús: «tener esto presente SIEMPRE para que no haya estos desfases»)
    const P = JSON.parse(JSON.stringify(PRESS[l]).replaceAll('{nl}', LANGS.length).replaceAll('{nd}', DESTINATIONS.length).replaceAll('{langs}', LANGS.map(x => LANG_META[x].label).join(', '))), pa = Object.fromEntries(Object.entries(PRESS).map(([k, x]) => [k, x.path]));
    const mail = `<a href="mailto:${esc(CONF.contact)}">${esc(CONF.contact)}</a>`;
    const ctryL = MIDLAT.filter(x => x.l === l).map(x => `<a href="${x.path}">${esc(x.short)}</a>`).join(' · ');
    const body = `<div class="card prose"><h2>${esc(P.whatH)}</h2>${P.what.map(x => `<p>${esc(x)}</p>`).join('')}</div>
<div class="card prose"><h2>${esc(P.factsH)}</h2><ul>${P.facts.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join('')}</ul><p><a href="${METHOD[l].path}">${esc(METHOD[l].nav)}</a> · <a href="${ACC[l].path}">${esc(ACC[l].short)}</a></p></div>
<div class="card prose"><h2>${esc(P.stormH)}</h2>${P.storm.map(x => `<p>${esc(x)}</p>`).join('')}<ul>${P.stormL.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p>${ctryL} · <a href="${WIDGET[l].path}">${esc(WIDGET[l].short)}</a> · <a href="${KP[l].path}">${esc(KP[l].nav)}</a></p></div>
<div class="card prose"><h2>${esc(P.whoH)}</h2><p>${esc(P.who)}</p><p><a href="${ABOUT[l].path}">${esc(ABOUT[l].nav)}</a></p>${P.quotesOk ? `<h2>${esc(P.quotesH)}</h2>${P.quotes.map(q => `<blockquote><p>${esc(q)}</p></blockquote>`).join('')}` : ''}</div>
<div class="card prose"><h2>${esc(P.imgH)}</h2><p>${esc(P.imgP)}</p><div class="gal pgal">${P.imgs.map(([f, c]) => `<a href="/prensa/${f}.jpg" download><img src="/prensa/${f}-800.jpg" alt="${esc(c)}" width="800" height="479" loading="lazy"><span>${esc(c)}</span></a>`).join('')}<a href="/prensa/nowaurora-logo-512.png" download><img src="/prensa/nowaurora-logo-512.png" alt="${esc(P.logo)}" width="256" height="256" loading="lazy"><span>${esc(P.logo)} (PNG)</span></a></div><p><a href="/prensa/nowaurora-logo.svg" download>${esc(P.logo)} SVG</a></p></div>
<div class="card prose"><h2>${esc(P.contactH)}</h2><p>${esc(P.contact).replace('{mail}', mail)}</p></div>`;
    write(P.path, page({ l, path: P.path, alts: pa, title: P.title, desc: P.desc, h1: P.h1, lead: P.lead, app: false, og: 'country-' + l, body,
      crumbs: [[UI2[l].home, url.home(l)], [P.short]],
      jsonld: [{ '@type': 'WebPage', name: P.title, url: SITE + P.path, inLanguage: l }, { '@type': 'Organization', name: 'NowAurora', url: SITE, logo: SITE + '/icon-512.png', email: CONF.contact, founder: { '@type': 'Person', name: CONF.owner } }] }));
    pages.push([P.path, pa]);
  }
  // EE. UU., Canadá e Irlanda: «¿auroras esta noche en <estado/provincia>?» (solo inglés; frase de esta noche en src/tonight.js)
  let provTable = '';
  if (l === 'en') {
    const kOf = R => ({ kn: (KP_FIX[R.slug] || {}).kn ?? kpNeed(R.n[0], R.n[1]).k, k: (KP_FIX[R.slug] || {}).k ?? kpNeed(R.r[0], R.r[1]).k });
    const word = R => R.hub === 'canada' ? 'province' : R.hub === 'usa' ? 'state' : 'country';
    const fillDest = x => esc(x).replace(/\{dest:([\w-]+)\}/g, (m, sl) => { const d = DESTINATIONS.find(y => y.slug === sl); return d ? `<a href="${url.dest(l, d)}">${esc(dName(l, d))}</a>` : sl; });
    const tonAttr = (R, K) => ` data-k="${K.k}" data-kn="${K.kn}" data-tz="${R.tz}" data-n="${esc(R.name)}" data-np="${esc(R.n[2])}" data-ref="${esc(R.r[2])}"`;
    const more = R => {
      const sib = REGIONS.filter(x => x.hub === R.hub && x !== R);
      const H = HUBS[R.hub];
      return `<div class="card prose"><h2>${H ? `More ${R.hub === 'canada' ? 'provinces' : 'states'}` : 'Nearby'}</h2><p class="ctry">${H ? `<a href="${H.path}">${esc(H.short)}</a> · ` : ''}${(H ? sib : [{ path: COUNTRY.en.path, name: 'the UK' }]).map(x => `<a href="${x.path}">${esc(x.name)}</a>`).join(' · ')}</p></div>`;
    };
    // páginas de estado con texto propio (tools/regions-rich.mjs): tabla de Kp por pueblo, sitios con enlace a la previsión, clima mes a mes
    const KPS_ = [1, .97, .86, .62, .36, .16, .07, .03, .012, .005];
    const often = k => { const q = KPS_[Math.min(9, Math.max(0, k))]; return q >= .8 ? 'most nights' : q >= .5 ? 'about every other night' : `roughly 1 night in ${Math.round(1 / q)}`; };
    const gl = id => { const g = GUIDES.find(x => x.id === id); return g ? GUIDE_INDEX.en.path_(g.slug.en) : '/en/'; };
    const fillRich = x => fillDest(x).replace(/\{guide:([\w-]+)\}/g, (m, id) => gl(id));
    const richBody = (R, K, RR) => {
      const towns = RR.towns.map(([n, la, lo, note, fk]) => { const k = fk || (KP_FIX[R.slug] && n === R.r[2] && KP_FIX[R.slug].k) || kpNeed(la, lo).k; return { n, k, note }; });
      const tt = `<div class="tscroll"><table class="dk"><thead><tr><th>Place</th><th>Kp needed</th><th>How often (active year)</th></tr></thead><tbody>${towns.map(x => `<tr><td>${esc(x.n)} <span class="mute">· ${esc(x.note)}</span></td><td>Kp ${x.k}</td><td>${often(x.k)}</td></tr>`).join('')}</tbody></table></div>`;
      const pl = RR.places.map(x => `<h3>${esc(x.n)}</h3><p>${esc(x.t)} <a href="${R.path}?lat=${x.at[0]}&amp;lon=${x.at[1]}#hero">Live chance here</a></p>`).join('');
      const cl = RR.clim.map(([slug, n]) => { const d = DESTINATIONS.find(y => y.slug === slug) || { slug, lat: 0, lon: 0 }; const pt = RR.towns.find(t => t[0].startsWith(n)) || [n, d.lat, d.lon]; return climBlock('en', { ...d, slug, lat: d.lat || pt[1], lon: d.lon || pt[2] }, n, MONTHS_N, mName, 'en-GB', m => darkHours(d.lat || pt[1], d.lon || pt[2], m).h); }).filter(Boolean);
      const see = RR.see.map(sl => REGIONS.find(x => x.slug === sl)).filter(Boolean);
      const fair = R.slug === 'alaska' ? DESTINATIONS.find(d => d.slug === 'fairbanks') : null;
      return { cl, html: `<div class="card prose">${RR.intro.map(x => `<p>${esc(x)}</p>`).join('')}
<h2>What Kp do you need in ${esc(R.name)}, place by place</h2><p>Our own calculation from each place's magnetic latitude: the Kp at which the aurora usually appears low on the northern horizon from a dark spot nearby. With 2 points more it climbs higher in the sky. "How often" is a rough share of nights that reach that Kp in an active year, like 2024 to 2026; in quiet years it happens less.</p>${tt}<p>See the Kp right now and the 3-day forecast on the <a href="${KP.en.path}">live Kp index page</a>, and what each value means in our <a href="${gl('kp')}">Kp guide</a>.</p></div>
<div class="card prose"><h2>Where to see the northern lights in ${esc(R.name)}</h2><p>Each link opens the live chance for that exact spot, with tonight's clouds, darkness and activity.</p>${pl}</div>
<div class="card prose"><h2>Weather and the best months</h2>${RR.weather.map(x => `<p>${esc(x)}</p>`).join('')}${cl.map(c => c.table).join('')}<p>How the clouds affect your chances, and how to read the cloud map: <a href="${gl('nubes')}">northern lights and clouds</a>.</p></div>
<div class="card prose"><h2>Before you go</h2><ul><li>Check the live chance on this page in the afternoon and again at dusk, or turn on an alert with a low threshold (10 to 20%) so your phone tells you when it rises.</li><li>Give your eyes 15 minutes in the dark and take a test photo to the north in night mode: the camera sees the colour first. Settings for your phone are in the <a href="${gl('foto')}">photo guide</a>.</li><li>Dress for standing still in the cold: <a href="${gl('ropa')}">what to wear</a>.</li><li>Pull fully off the road, away from traffic, and never stop on a highway shoulder to watch.</li>${fair ? `<li>Planning a trip? See the live <a href="${url.dest('en', fair)}">Fairbanks forecast</a> and compare dates in the <a href="${PLANNER.en.path}?d=fairbanks">trip planner</a>.</li>` : `<li>Thinking of a trip to see it overhead? Compare dates and places in the <a href="${PLANNER.en.path}">trip planner</a>.</li>`}<li>How we work out the percentage: <a href="/en/how-it-works/">how it works</a>, and how often we get it right: <a href="/en/accuracy/">accuracy log</a>.</li></ul></div>`, see };
    };
    for (const R of REGIONS) {
      const K = kOf(R), N = R.name, w = word(R), H = HUBS[R.hub], RR = REGION_RICH[R.slug];
      const title = `Northern lights ${N} tonight: live aurora forecast and where to see them`;
      const faq = [
        [`Can you see the northern lights in ${N} tonight?`, `It depends on tonight's geomagnetic activity and on clouds. The line at the top of this page updates with tonight's Kp forecast, and the live chance below adds clouds and darkness for ${R.r[2]}. As a rule, ${N} needs about Kp ${K.kn} in the north and Kp ${K.k} around ${R.r[2]}.`],
        R.slug === 'alaska' ? [`When is the best time to see the northern lights in Alaska?`, `From late August to mid-April, on clear dark nights. Around Fairbanks, under the auroral oval, it shows on most clear nights even with low activity; around Anchorage you need a bit more activity and to get away from the city lights.`]
          : [`When were the northern lights last seen across ${N}?`, `The most widely seen recent displays were on 10-11 May 2024 and 10 October 2024, two extreme geomagnetic storms that brought the aurora over the whole ${w}, even to the brightest cities.`],
        [`Why does the aurora look stronger in photos?`, `Phone cameras gather light for several seconds and pick up colours your eyes cannot see in the dark. In ${N} a moderate aurora often looks like a pale grey glow to the eye, and green or pink on the screen.`],
      ];
      const body = `<div class="card prose"><h2>What Kp do you need in ${esc(N)}?</h2><p>Around ${esc(R.n[2])}, about <b>Kp ${K.kn}</b> is usually enough to see the aurora low on the northern horizon from a dark spot. Around ${esc(R.r[2])} you need about <b>Kp ${K.k}</b>. With Kp ${Math.min(9, K.k + 2)} or more it can rise high in the sky and show over most of the ${w}.</p><p>Kp is a 0 to 9 scale of geomagnetic activity. See the value right now and the 3-day forecast on the <a href="${KP.en.path}">live Kp index page</a>.</p>
<h2>Best places to see the northern lights in ${esc(N)}</h2><ul>${R.spots.map(x => `<li>${fillDest(x)}</li>`).join('')}</ul><p>Anywhere dark with a clear, low view to the north works: a lake shore, a hilltop or open fields, well away from town lights.</p>
<h2>When to look</h2><p>The darkest hours, roughly 10 pm to 2 am local time, are usually best, but a strong storm can light up the sky right after dusk. Nights are dark enough from late August to April, and the weeks around the equinoxes (March and September) often bring more activity. If the activity is only just enough, avoid the nights around the full Moon.</p>
<h2>How to tell if it is the aurora</h2><p>A faint aurora looks like a pale grey or whitish arc low in the north, like thin cloud that does not drift with the wind. Point your phone at it in night mode: if it turns green or pink in the photo, it is the aurora.</p>
<h2>Get an alert</h2><p>Turn on an alert on this page with a low threshold (10%) and you will get a notification on your phone if the chance rises. The percentage is worked out for ${esc(R.r[2])}; tap "My location" to see it where you are.</p></div>
${faqHtml(l, faq)}${more(R)}${GUIDE_INDEX[l] ? moreCard(l, relGuides(l), []) : ''}`;
      let body2 = body;
      if (RR) { const X = richBody(R, K, RR); faq.splice(1, faq.length - 1, ...RR.faq, ...X.cl.map(c => c.faq).filter(Boolean).slice(0, 1)); body2 = `${X.html}${faqHtml(l, faq)}<div class="card prose"><h2>Nearby states and provinces</h2><p class="ctry">${H ? `<a href="${H.path}">${esc(H.short)}</a> · ` : ''}${X.see.map(x => `<a href="${x.path}">${esc(x.name)}</a>`).join(' · ')}</p></div>${guidesMini(l)}`; }
      write(R.path, page({ l, path: R.path, alts: { en: R.path }, title, desc: `Will the northern lights be visible in ${N} tonight? Live Kp forecast, the Kp you need (about ${K.kn} in the north, ${K.k} around ${R.r[2]}), the best dark-sky places and when to look.`, h1: `Northern lights in ${N} tonight?`, lead: '',
        leadHtml: `<p class="lead tonight"${tonAttr(R, K)}>Will the northern lights be visible in ${esc(N)} tonight? ${esc(N)} usually needs about Kp ${K.kn} in the north and Kp ${K.k} around ${esc(R.r[2])}. The live chance for ${esc(R.r[2])}, from solar activity, clouds and darkness, is right below.</p>`,
        titleD: tonAttr(R, K), og: 'country-en',
        crumbs: [[UI2[l].home, url.home(l)], ...(H ? [[H.short, H.path]] : []), [N]],
        data: { lat: R.r[0], lon: R.r[1], place: `${R.r[2]}, ${N}` },
        body: body2,
        jsonld: [
          { '@type': 'WebPage', name: title, url: SITE + R.path, inLanguage: l, about: { '@type': 'Place', name: N } },
          faqLD(faq),
          { '@type': 'BreadcrumbList', itemListElement: [[t.brand, url.home(l)], ...(H ? [[H.short, H.path]] : []), [N, R.path]].map(([nm, u], i) => ({ '@type': 'ListItem', position: i + 1, name: nm, item: SITE + u })) },
        ] }).replace('index,follow', RR ? 'index,follow' : 'noindex,follow')); if (RR) pages.push([R.path, { en: R.path }]); // AdSense (25 dic): plantillas casi iguales; fuera de Google hasta que tengan texto propio (REGION_OK)
      // sin sitemap mientras sean noindex
    }
    for (const [hid, H] of Object.entries(HUBS)) {
      const rs = REGIONS.filter(x => x.hub === hid).map(R => ({ R, K: kOf(R) })).sort((a, b) => a.K.kn - b.K.kn || a.K.k - b.K.k);
      const unit = hid === 'canada' ? 'province' : 'state';
      const faq = [
        [`Where in ${H.name} can you see the northern lights tonight?`, `Look at the "Tonight" column in the table: it compares tonight's Kp forecast with the Kp each ${unit} needs. The further north and the darker the spot, the better your chances.`],
        [`What Kp do you need to see the northern lights in ${H.name}?`, hid === 'usa' ? 'Alaska sees it with almost any activity. The northern tier, from Washington and Montana to Minnesota, Michigan and Maine, needs about Kp 4 to 6. The middle of the country, such as Illinois, Iowa, New York or Pennsylvania, needs about Kp 6 to 7, and the South Kp 8 or 9.' : 'In the territories and the north of the Prairies almost any activity is enough. Around Calgary, Edmonton, Saskatoon and Winnipeg, about Kp 2 to 3. Near Toronto, Montreal, Vancouver and the Maritimes, about Kp 4 to 5, from a dark spot out of town.'],
        [`When were the northern lights last seen across ${H.name}?`, `The most widely seen recent displays were on 10-11 May 2024 and 10 October 2024, two extreme geomagnetic storms that brought the aurora over almost the whole country.`],
      ];
      const table = `<table class="dk"><thead><tr><th>${unit === 'state' ? 'State' : 'Province'}</th><th>Kp needed (north / ${unit === 'state' ? 'main city' : 'main city'})</th><th>Tonight</th></tr></thead><tbody>${rs.map(({ R, K }) => `<tr><td><a href="${R.path}">${esc(R.name)}</a></td><td>Kp ${K.kn} / ${K.k} <span class="mute">(${esc(R.r[2])})</span></td><td><span class="rv"${tonAttr(R, K)}>–</span></td></tr>`).join('')}</tbody></table>`;
      if (hid === 'canada') { provTable = `<div class="card prose" id="provinces"><h2>Tonight, province by province</h2><p>The "Tonight" column compares tonight's Kp forecast with the Kp each province needs: first in the north of the province, then around its main city. It updates through the day.</p>${table}</div>`; continue; } // las provincias van en la página de Canadá
      const richL = REGIONS.filter(x => x.hub === hid && REGION_RICH[x.slug]); const richP = richL.length ? `<p><b>Full state guides:</b> ${richL.map(x => `<a href="${x.path}">${esc(x.name)}</a>`).join(' · ')}, with the Kp you need town by town, the best dark-sky spots and the weather month by month.</p>` : '';
      const otherHub = Object.entries(HUBS).filter(([x]) => x !== hid).map(([, X]) => `<a href="${X.path}">${esc(X.short)}</a>`).join(' · ');
      const body = `<div class="card prose">${richP}<h2>Tonight, ${unit} by ${unit}</h2><p>The "Tonight" column compares tonight's Kp forecast with the Kp each ${unit} needs: first in the north of the ${unit}, then around its main city. It updates through the day.</p>${table}
<h2>How to make the most of a good night</h2><p>Drive away from city lights to a spot with a clear, low view to the north, such as a lake shore or open fields. Give your eyes 15 minutes to adapt to the dark, and take a test photo north in night mode: the camera sees the colour before you do.</p><p>Kp is a 0 to 9 scale of geomagnetic activity. See the value right now and the 3-day forecast on the <a href="${KP.en.path}">live Kp index page</a>. For trips to see the aurora overhead, look at <a href="${cPath(l, CTRY.find(c => c.id === 'canada') || CTRY[0])}">Yellowknife, Whitehorse</a> and <a href="${url.dest(l, DESTINATIONS.find(d => d.slug === 'fairbanks'))}">Fairbanks</a>.</p></div>
${faqHtml(l, faq)}<div class="card prose"><h2>More</h2><p class="ctry">${otherHub} · <a href="${COUNTRY.en.path}">${esc(COUNTRY.en.short)}</a> · <a href="/en/northern-lights-ireland/">Northern lights in Ireland</a></p></div>${guidesMini(l)}`;
      write(H.path, page({ l, path: H.path, alts: { en: H.path }, title: H.title, desc: H.desc, h1: H.h1, lead: H.lead, og: 'country-en',
        crumbs: [[UI2[l].home, url.home(l)], [H.short]],
        data: { lat: H.r[0], lon: H.r[1], place: H.r[2] },
        body,
        jsonld: [
          { '@type': 'CollectionPage', name: H.title, url: SITE + H.path, inLanguage: l },
          faqLD(faq),
          { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.brand, item: SITE + url.home(l) }, { '@type': 'ListItem', position: 2, name: H.short, item: SITE + H.path }] },
          { '@type': 'ItemList', itemListElement: rs.map(({ R }, i) => ({ '@type': 'ListItem', position: i + 1, name: R.name, url: SITE + R.path })) },
        ] }));
      pages.push([H.path, { en: H.path }]);
    }
  }
  // páginas por país
  for (const c of CTRY) {
    const U = CTRY_UI[l], cn = c.t[l][0], cp = cPath(l, c), cAlts = Object.fromEntries(LANGS.map(x => [x, cPath(x, c)]));
    const ds = c.dests.map(sl => DESTINATIONS.find(d => d.slug === sl)), d0 = ds[0];
    const rows = ds.map(d => ({ d, k: kpNeed(d.lat, d.lon).k, h: darkHours(d.lat, d.lon, 11) }));
    const nf = x => x.toLocaleString(LANG_META[l].loc.replace('_', '-'));
    const best = [...rows].sort((a, b) => a.k - b.k).slice(0, 3).map(r => `${dName(l, r.d)} (Kp ${r.k})`).join(', ');
    const faq = [[U.q1(cn), U.a1(cn, best)], [U.q2(cn), U.a2]];
    const body = `<div class="card prose">${c.t[l][1].map(x => `<p>${esc(x)}</p>`).join('')}
<h2>${esc(U.tableH(cn))}</h2><table class="dk"><thead><tr>${U.th.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><td><a href="${url.dest(l, r.d)}">${esc(dName(l, r.d))}</a> <span class="pp" data-pp="${r.d.slug}"></span></td><td>Kp ${r.k}</td><td>${nf(r.h.h)} h${r.h.polar ? ' · ' + esc(DEST_DATA[l].polar) : ''}</td></tr>`).join('')}</tbody></table></div>
${(() => { const B = CBEST[l], P = PLAN_X[l]; return B && P ? `<div class="card prose"><h2>${esc(B[0](cn))}</h2><p>${esc(B[1])}</p>${bestTable(l, ds.filter(d => CLIMATE[d.slug]), P.th)}<p>${esc(B[2])} <a href="${PLANNER[l].path}?d=${d0.slug}">${esc(B[3])}</a>.</p></div>` : ''; })()}
${faqHtml(l, faq)}
${GUIDE_INDEX[l] ? moreCard(l, relGuides(l, d0), ['mitos', 'colores']) : ''}`;
    const cAttr = ` data-c="${c.id}" data-ds="${ds.map(d => d.slug).join(',')}" data-dn="${esc(ds.map(d => dName(l, d)).join('|'))}" data-n="${esc(cn)}" data-l="${l}"`;
    write(cp, page({ l, path: cp, alts: cAlts, title: U.title(cn), desc: U.desc(cn, ds.slice(0, 3).map(d => dName(l, d)).join(', ')), h1: U.h1(cn), lead: '', leadHtml: `<p class="lead tonight"${cAttr}>${esc(U.live(cn))}</p>`, titleD: cAttr, body: body + (l === 'en' && c.id === 'canada' ? provTable : ''), og: 'ctry-' + c.id + '-' + l,
      crumbs: [[UI2[l].home, url.home(l)], [cn]],
      data: { lat: d0.lat, lon: d0.lon, place: `${dName(l, d0)}, ${dCountry(l, d0)}`, dest: d0.slug, tz: TZ[d0.slug] },
      jsonld: [
        { '@type': 'CollectionPage', name: U.title(cn), url: SITE + cp, inLanguage: l, about: { '@type': 'Country', name: cn } },
        faqLD(faq),
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.brand, item: SITE + url.home(l) }, { '@type': 'ListItem', position: 2, name: cn, item: SITE + cp }] },
        { '@type': 'ItemList', itemListElement: ds.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: dName(l, d), url: SITE + url.dest(l, d) })) },
      ] }));
    pages.push([cp, cAlts]);
  }
  // índice Kp en directo
  { const K = KP[l], kAlts = Object.fromEntries(LANGS.map(x => [x, KP[x].path])), Gk = GUIDE_INDEX[l] && GUIDES.find(g => g.id === 'kp');
    const scale = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<tr><td><b>${k}</b></td><td>${esc(K.live.level[k >= 9 ? 7 : k >= 8 ? 6 : k >= 7 ? 5 : k >= 6 ? 4 : k >= 5 ? 3 : k >= 4 ? 2 : k >= 3 ? 1 : 0])}</td><td>${esc(K.regions.filter(r => r[0] <= k).map(r => r[1]).pop())}</td></tr>`).join('');
    const body = `<div class="card"><div class="kpnow"><div class="big" id="kpBig">–</div><div><div class="lv" id="kpLvl"></div><div class="mute small">${esc(K.live.now)}</div></div></div>
<p id="kpWhere"></p><div class="kpgrid" id="kpGrid"></div>
<h2 style="margin-top:18px">${esc(K.live.chartH)}</h2><div class="kpchart" id="kpChart" role="img" aria-label="${esc(K.live.chartH)}"></div>
<div class="kpleg"><span id="kpDays"></span><span>▮ ${esc(K.live.past)} · ▯ ${esc(K.live.fut)}</span></div><p class="mute small" id="kpUpd"></p>
<p><a class="cta" href="${url.home(l)}">${esc(K.cta)}</a></p></div>
<div class="card" id="noaaBox"><h2>${esc(SUN[l].alH)}</h2><div id="noaaList"><p class="mute small">…</p></div><p class="mute small">${esc(SUN[l].gScale)}</p><p class="mute small"><a href="https://www.swpc.noaa.gov/products/alerts-watches-and-warnings" rel="noopener" target="_blank">${esc(SUN[l].src)}</a></p></div>
<div class="card sunbox"><h2>${esc(SUN[l].sunH)}</h2><div class="sunrow"><img src="https://sdo.gsfc.nasa.gov/assets/img/latest/latest_512_0193.jpg" width="256" height="256" loading="lazy" alt="${esc(SUN[l].sunH)} (NASA SDO, 193 Å)"><div><p>${esc(SUN[l].sunP)}</p><h3>${esc(SUN[l].flH)}</h3><div class="kpgrid" id="flGrid"></div><p class="mute small">${esc(SUN[l].flP)}</p></div></div><p class="mute small">${esc(SUN[l].cred)}</p></div>
<div class="card" id="expZone"><h2>🔭 ${esc(EXP[l].h)}</h2><p class="mute">${esc(EXP[l].lead)}</p>${(Gm => Gm && Gm[l] && GUIDE_INDEX[l] ? `<p><a class="cta sm" href="${GUIDE_INDEX[l].path_(Gm.slug[l])}">🎓 ${esc(Gm[l].short)}</a></p>` : '')(GUIDES.find(g => g.id === 'master'))}
<div class="exgrid"><div><h3>${esc(EXP[l].xrH)}</h3><div class="spark" id="xrChart"></div><p class="mute small">${esc(EXP[l].xrP)}</p></div>
<div><h3>${esc(EXP[l].lascoH)}</h3><a id="lascoA" href="https://www.swpc.noaa.gov/products/lasco-coronagraph" target="_blank" rel="noopener"><img id="lascoImg" class="lasco" width="256" height="256" alt="${esc(EXP[l].lascoH)}" loading="lazy"></a><p class="mute small">${esc(EXP[l].lascoP)}</p></div></div>
<h3>${esc(EXP[l].cmeH)}</h3><div id="cmeList"><p class="mute small">…</p></div>
<h3>${esc(EXP[l].hssH)}</h3><p class="mute small">${esc(EXP[l].hssP)}</p><div id="hssList"></div>
<p class="mute small">${esc(EXP[l].credX)}</p></div>
<div class="card" id="magBox"><h2>🧲 ${esc(EXP[l].magH)}</h2><p>${esc(EXP[l].magP)}</p><p class="magnow" id="magNow"></p><div class="maggrid" id="magGrid"></div><p class="mute small">${esc(EXP[l].credM)}</p></div>
<div class="card" id="globeBox"><h2>🌍 ${esc(EXP[l].globeH)}</h2><p>${esc(EXP[l].globeP)}</p><div id="globe" class="globe"></div></div>
<div class="card prose">${K.sec.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map(x => `<p>${esc(x)}</p>`).join('')}`).join('')}
<table class="kptab"><thead><tr><th>Kp</th><th></th><th>${esc(K.live.where)}</th></tr></thead><tbody>${scale}</tbody></table>
${Gk ? `<p><a href="${GUIDE_INDEX[l].path_(Gk.slug[l])}">${esc(Gk[l].short)}</a></p>` : ''}</div>
${faqHtml(l, K.faq)}
${GUIDE_INDEX[l] ? moreCard(l, relGuides(l, null, ['master', 'epoca']), ['carrington']) : ''}
<script type="application/json" id="kpT">${JSON.stringify({ live: K.live, regions: K.regions, sun: SUN[l], exp: EXP[l] }).replace(/</g, '\\u003c')}</script>
<script defer src="/kp.js?v=${V}"></script>`;
    write(K.path, page({ l, path: K.path, alts: kAlts, title: K.title, desc: K.desc, h1: K.h1, lead: K.lead, app: false, og: 'kp-' + l, body,
      crumbs: [[UI2[l].home, url.home(l)], [K.short]],
      jsonld: [
        { '@type': 'WebPage', name: K.title, description: K.desc, url: SITE + K.path, inLanguage: l, dateModified: today },
        faqLD(K.faq),
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.brand, item: SITE + url.home(l) }, { '@type': 'ListItem', position: 2, name: K.short, item: SITE + K.path }] },
      ] }));
    pages.push([K.path, kAlts]); }
  // planificador de viaje
  { const PL = PLANNER[l], plAlts = Object.fromEntries(LANGS.map(x => [x, PLANNER[x].path])), U = PL.u, T = TOURS[l] || TOURS.en;
    const gp = id => { const g = GUIDES.find(x => x.id === id); return g && g[l] ? GUIDE_INDEX[l].path_(g.slug[l]) : null; };
    const D = [...DESTINATIONS].filter(d => CLIMATE[d.slug]).sort((a, b) => dName(l, a).localeCompare(dName(l, b))).map(d => { const en = d.name ? d.name.en : dName('en', d), cmp = 'nowaurora-plan-' + d.slug;
      return { s: d.slug, n: dName(l, d), p: url.dest(l, d), la: d.lat, lo: d.lon, so: d.south ? 1 : 0, c: CLIMATE[d.slug].c, t: CLIMATE[d.slug].t, en,
        g: gygSearch(l, en + ' ' + (d.south ? T.south : T.aurora), cmp), v: viatorSearch(en + ' ' + (d.south ? 'aurora australis' : 'northern lights'), cmp),
        r: [...GUIDES.filter(g => g.route && g.dests.includes(d.slug) && g[l]).map(g => [g[l].short, GUIDE_INDEX[l].path_(g.slug[l])]), ...(ROUTES[d.slug] || []).filter(x => x.t[l] || x.t.en).map(x => [x.t[l] || x.t.en, x.url])], cg: GUIDES.filter(g => !g.route && g.dests && g.dests.includes(d.slug) && g[l]).map(g => [g[l].short, GUIDE_INDEX[l].path_(g.slug[l])]) }; });
    const data = { l, loc: LANG_META[l].loc.replace('_', '-'), D, U: Object.fromEntries(Object.entries(U).filter(([, v]) => typeof v !== 'function')), G: { ropa: gp('ropa'), foto: gp('foto'), exc: gp('excursion') }, ins: CONF.insurance ? { url: CONF.insurance.url, name: CONF.insurance.name[l] || CONF.insurance.name.en } : null };
    const fn = Object.fromEntries(Object.entries(U).filter(([, v]) => typeof v === 'function').map(([k, v]) => [k, v.toString()]));
    write(PL.path, page({ l, path: PL.path, alts: plAlts, title: PL.title, desc: PL.desc, h1: PL.h1, lead: PL.lead, app: false,
      crumbs: [[UI2[l].home, url.home(l)], [PL.short]],
      body: `<div id="planner" class="pl"><div class="card plf"><label>${esc(U.dest)}<select id="plD">${D.map(d => `<option value="${d.s}">${esc(d.n)}</option>`).join('')}</select></label><div><span class="lbl">${esc(U.when)}</span><div class="seg" id="plW"><button type="button" data-m="d" class="on">${esc(U.dates)}</button><button type="button" data-m="m">${esc(U.month)}</button><button type="button" data-m="u">${esc(U.unk)}</button></div></div><label id="plFL">${esc(U.from)}<input type="date" id="plF"></label><label id="plML" hidden>${esc(U.month)}<select id="plM"></select></label><label>${esc(U.nights)}<select id="plN">${[1, 2, 3, 4, 5, 6, 7, 10, 14].map(n => `<option${n === 4 ? ' selected' : ''}>${n}</option>`).join('')}</select></label><button type="button" class="cta" id="plGo">${esc(U.go)}</button><p class="mute s"><a href="#" id="plPick">${esc(U.pickMe)}</a></p></div><div id="plOut"></div><p class="mute s pl-m">${esc(U.method)}</p></div>` + planExtra(l),
      scripts: `<script type="application/json" id="plData">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>\n<script>window.PLFN={${Object.entries(fn).map(([k, v]) => `${k}:${v}`).join(',')}}</script>\n<script defer src="/model.js?v=${V}"></script>\n<script defer src="/planner.js?v=${V}"></script>`,
      jsonld: [{ '@type': 'WebApplication', name: PL.h1, url: SITE + PL.path, inLanguage: l, applicationCategory: 'TravelApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } }, ...(PLAN_X[l] ? [faqLD(PLAN_X[l].faq)] : [])] }));
    pages.push([PL.path, plAlts]); }
  // «Cómo calculamos»: tarjeta de desplegables al final de «¿Acertamos?»
  const methodCard = l => { const M = METHOD[l];
    const lk = x => esc(x).replace('{acc}', `<a href="#accOut">${esc(M.accL)}</a>`).replace('{kp}', `<a href="${KP[l].path}">${esc(M.kpL)}</a>`).replace('{about}', `<a href="${ABOUT[l].path}">${esc(M.aboutL)}</a>`);
    return `<div class="card prose" id="${MANCHOR(l)}"><h2>${esc(M.h1)}</h2><p>${esc(M.lead)}</p>${M.sec.map(x => `<details class="qa"${x.id ? ` id="${x.id}"` : ''}><summary>${esc(x.h)}</summary>${(x.p || []).map(i => `<p>${lk(i)}</p>`).join('')}${x.ul ? `<ul>${x.ul.map(i => `<li>${lk(i)}</li>`).join('')}</ul>` : ''}</details>`).join('')}${M.faq.map(([q, a]) => `<details class="qa"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}<p class="mute">${lk(M.by)}</p></div>`; };
  // registro público de aciertos
  { const A = ACC[l], aAlts = Object.fromEntries(LANGS.map(x => [x, ACC[x].path]));
    const names = Object.fromEntries(LOG_DESTS.map(s => { const d = DESTINATIONS.find(x => x.slug === s); return [s, [dName(l, d), url.dest(l, d)]]; }));
    const fns = Object.fromEntries(Object.entries(A.t).filter(([, v]) => typeof v === 'function').map(([k, v]) => [k, v.toString()]));
    write(A.path, page({ l, path: A.path, alts: aAlts, title: A.title, desc: A.desc, h1: A.h1, lead: A.lead, app: false,
      crumbs: [[UI2[l].home, url.home(l)], [A.short]],
      body: `<div id="accOut"><div class="card"><p class="mute">…</p></div></div><div class="card prose"><h2>${esc(A.how[0])}</h2>${A.how[1].map(x => `<p>${esc(x)}</p>`).join('')}</div>${methodCard(l)}${ACC_FAQ[l] ? faqHtml(l, ACC_FAQ[l].filter(f => !METHOD[l].faq.some(g => g[0] === f[0]))) : ''}`,
      scripts: `<script type="application/json" id="accData">${JSON.stringify({ l, loc: LANG_META[l].loc.replace('_', '-'), names, t: Object.fromEntries(Object.entries(A.t).filter(([, v]) => typeof v !== 'function')) }).replace(/</g, '\\u003c')}</script>\n<script>window.ACCFN={${Object.entries(fns).map(([k, v]) => `${k}:${v}`).join(',')}}</script>\n<script defer src="/acc.js?v=${V}"></script>`,
      jsonld: [{ '@type': 'WebPage', name: A.h1, url: SITE + A.path, inLanguage: l }, faqLD([...(ACC_FAQ[l] || []), ...METHOD[l].faq].filter((f, i, arr) => arr.findIndex(g => g[0] === f[0]) === i))] }));
    pages.push([A.path, aAlts]); }
  // comparativas y «mejor app» (tools/compare.mjs)
  buildCompare(l, { page, write, pages, esc, url, SITE, faqHtml, faqLD, UI2, ACC, N: { d: DESTINATIONS.length, l: LANGS.length } });
  // widget para otras webs
  { const W = WIDGET[l], wAlts = Object.fromEntries(LANGS.map(x => [x, WIDGET[x].path])), F = W.f;
    const def = l === 'es' || l === 'en' ? 'rovaniemi' : 'tromso';
    const opts = [...DESTINATIONS].sort((a, b) => dName(l, a).localeCompare(dName(l, b))).map(d => `<option value="${d.slug}"${d.slug === def ? ' selected' : ''}>${esc(dName(l, d))}</option>`).join('');
    write(W.path, page({ l, path: W.path, alts: wAlts, title: W.title, desc: W.desc, h1: W.h1, lead: W.lead, app: false,
      crumbs: [[UI2[l].home, url.home(l)], [W.short]],
      body: `<div class="card wg"><div class="wgf"><label>${esc(F.dest)}<select id="wgD"><option value="spot">${esc(F.spot)}</option>${opts}</select></label><div id="wgSp" class="wgsp" hidden><label>${esc(F.spotN)}<input id="wgSN" maxlength="40" autocomplete="off"></label><label>${esc(F.spotC)}<input id="wgSC" inputmode="decimal" placeholder="68.35, 18.83" autocomplete="off"></label><p class="mute s">${esc(F.spotH)}</p></div><label>${esc(F.lang)}<select id="wgL">${LANGS.map(x => `<option value="${x}"${x === l ? ' selected' : ''}>${esc(LANG_META[x].label)}</option>`).join('')}</select></label><label>${esc(F.size)}<select id="wgS">${['card', 'bar', 'square'].map((x, i) => `<option value="${x}">${esc(F.sizes[i])}</option>`).join('')}</select></label><fieldset><legend>${esc(F.theme)}</legend><label><input type="radio" name="wgT" value="dark" checked> ${esc(F.dark)}</label><label><input type="radio" name="wgT" value="light"> ${esc(F.light)}</label></fieldset><label class="wgc">${esc(F.color)} <input type="color" id="wgC" value="#3cf0c8"> <button type="button" class="lnk" id="wgCR">${esc(F.reset)}</button></label></div><div class="wgp"><h3>${esc(F.prev)}</h3><iframe id="wgPrev" title="NowAurora" width="340" height="175" style="border:0;border-radius:14px;max-width:100%"></iframe></div><h3>${esc(F.code)}</h3><textarea id="wgCode" rows="3" readonly></textarea><p><button type="button" class="cta sm" id="wgCopy">${esc(F.copy)}</button></p></div><div class="card prose">${W.sec.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map(x => `<p>${esc(x)}</p>`).join('')}`).join('')}</div>`,
      scripts: `<script type="application/json" id="wgT">${JSON.stringify({ copy: F.copy, copied: F.copied, def: def })}</script>\n<script defer src="/widget-gen.js?v=${V}"></script>`,
      jsonld: [{ '@type': 'WebPage', name: W.title, url: SITE + W.path, inLanguage: l }] }));
    pages.push([W.path, wAlts]); }
  // privacidad
  write(url.privacy(l), page({ l, path: url.privacy(l), alts: allAlts(url.privacy), title: t.privacy + ' · ' + t.brand, desc: t.privacy, h1: t.privacy, lead: '', app: false, body: `<div class="card prose">${[...PRIV[l].slice(0, -1), ...(CONF.cfBeacon ? [PRIV_STATS[l]] : []), PRIV_PUSH[l], PRIV_SUG[l], PRIV_PHOTO[l], PRIV[l][PRIV[l].length - 1]].map(x => `<p>${esc(x)}</p>`).join('')}</div>` }));
  // sobre nosotros + aviso legal
  { const A = ABOUT[l], aAlts = Object.fromEntries(LANGS.map(x => [x, ABOUT[x].path]));
    const rows = [[A.owner, esc(CONF.owner)], [A.contact, `<a href="mailto:${esc(CONF.contact)}">${esc(CONF.contact)}</a>`], ...(CONF.nif ? [[A.nif, esc(CONF.nif)]] : [])];
    write(A.path, page({ l, path: A.path, alts: aAlts, title: A.title, desc: A.desc, h1: A.h1, lead: '', app: false,
      body: `<div class="card prose">${A.p(CONF.owner).map(x => `<p>${esc(x)}</p>`).join('')}<div class="me"><img src="/img/fotos/${ABOUT_PH.hero.img}-600.jpg" alt="${esc(ABOUT_PH.hero.alt[l])}" width="84" height="84" loading="lazy" style="object-position:${ABOUT_PH.hero.pos}"><div><b>${esc(CONF.owner)}</b><p>${esc(ABOUT_ME[l])}</p></div></div>${(() => { const S = SITE_MAP[l], L = SITE_L[l]; if (!S) return ''; const hr = { home: url.home(l), kp: KP[l].path, planner: PLANNER[l].path, acc: ACC[l].path, method: METHOD[l].path, guides: GUIDE_INDEX[l] ? GUIDE_INDEX[l].path : url.home(l), curios: CURIO_INDEX[l] ? CURIO_INDEX[l].path : url.home(l), widget: WIDGET[l].path }; return `<h2>${esc(S[0])}</h2><ul>${S[1].map(x => `<li>${esc(x).replace(/\{(\w+)\}/g, (m, k) => k === 'nd' ? DESTINATIONS.length : hr[k] ? `<a href="${hr[k]}">${esc(L[k])}</a>` : m)}</li>`).join('')}</ul>`; })()}<p><a class="cta sm" href="${METHOD[l].path}">${esc(METHOD[l].h1)}</a></p><h3>${esc(ABOUT_PH.galH[l])}</h3><div class="gal">${ABOUT_PH.gallery.map(([im, ds]) => { const d = DESTINATIONS.find(x => x.slug === ds); return `<a href="${url.dest(l, d)}"><img src="/img/fotos/${im}-600.jpg" alt="${esc(dName(l, d))}" loading="lazy"><span>${esc(dName(l, d))}</span></a>`; }).join('')}</div></div><div class="card prose"><h2>${esc(A.legalH)}</h2><ul>${rows.map(([k, v]) => `<li><b>${esc(k)}:</b> ${v}</li>`).join('')}</ul><p class="mute">${esc(A.legal)}</p></div>`,
      jsonld: [{ '@type': 'AboutPage', name: A.title, url: SITE + A.path, inLanguage: l, mainEntity: { '@type': 'Person', name: CONF.owner, email: CONF.contact } }] }));
    pages.push([A.path, aAlts]); }
}

// página de preguntas frecuentes: todas las de la web, agrupadas por página (plegables)
for (const l of LANGS) {
  const R = FAQ_REG[l]; if (!R || !R.length) continue;
  const P = FAQP[l], alts = Object.fromEntries(LANGS.filter(k => FAQ_REG[k] && FAQ_REG[k].length).map(k => [k, FAQP[k]]));
  const seen = new Set(), groups = [];
  for (const g of R) { const q = g.q.filter(x => !seen.has(x.name)); q.forEach(x => seen.add(x.name)); if (q.length) groups.push({ ...g, q }); }
  const GO = { es: 'Ir a la página →', en: 'Go to the page →', fr: 'Aller à la page →', it: 'Vai alla pagina →', de: 'Zur Seite →', nl: 'Naar de pagina →', sv: 'Till sidan →', no: 'Til siden →', fi: 'Siirry sivulle →', ru: 'Перейти на страницу →', zh: '前往页面 →' };
  const body = `<div class="card prose"><div class="lbar"><button type="button" class="lall" data-o="${OPEN_ALL[l] || OPEN_ALL.en}" data-c="${CLOSE_ALL[l] || CLOSE_ALL.en}">${OPEN_ALL[l] || OPEN_ALL.en}</button></div>${groups.map(g => `<details class="lesson" id="${g.p.replace(/^\/|\/$/g, '').replace(/[^\w-]+/g, '-') || 'inicio'}"><summary><span class="lnum">${g.q.length}</span><h2>${esc(g.h)}</h2></summary><div class="lbody">${g.q.map(x => `<details class="qa"><summary>${esc(x.name)}</summary><p>${esc(x.acceptedAnswer.text)}</p></details>`).join('')}<p class="lnav"><a href="${g.p}">${esc(GO[l])}</a><button type="button" class="lclose">↑</button></p></div></details>`).join('')}<script defer src="/master.js?v=${V}"></script></div>`;
  write(P, page({ l, path: P, alts, title: FAQ_T[l][0] + ' | NowAurora', desc: FAQ_T[l][1], h1: FAQ_T[l][0], lead: FAQ_T[l][1], app: false, body,
    crumbs: [[UI2[l].home, url.home(l)], [FAQ_T[l][0]]],
    jsonld: [{ '@type': 'FAQPage', mainEntity: groups.flatMap(g => g.q) }] }));
  pages.push([P, alts]);
}

// datos de los destinos para el widget del Worker (src/widget.js)
fs.writeFileSync(path.join(path.dirname(OUT), 'src', 'widget-dests.js'), '// Generado por tools/build.mjs: nombre y ruta de cada destino por idioma, para el widget.\nexport const WD = ' + JSON.stringify(Object.fromEntries(DESTINATIONS.map(d => [d.slug, Object.fromEntries(LANGS.map(l => [l, [dName(l, d), url.dest(l, d)]]))]))) + ';\n');

// direcciones que ya no existen (páginas juntadas): redirección 301 en src/worker.js y fuera de public/
{
  const live = new Set(pages.map(p => p[0]));
  const moved = Object.fromEntries(MOVED_ALL.filter(([a]) => !live.has(a)));
  fs.writeFileSync(path.join(OUT, '..', 'src', 'moved.json'), JSON.stringify(moved, null, 0) + '\n');
  for (const a of Object.keys(moved)) { const d = path.join(OUT, a); if (a.endsWith('/') && fs.existsSync(path.join(d, 'index.html'))) fs.rmSync(d, { recursive: true }); }
}
// sitemap y robots
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.map(([p, alts]) => `<url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod>${Object.entries(alts).map(([x, a]) => `<xhtml:link rel="alternate" hreflang="${x === 'zh' ? 'zh-Hans' : x}" href="${SITE}${a}"/>`).join('')}</url>`).join('\n')}
</urlset>
`);
write('/404.html', page({ l: 'es', path: '/404.html', alts: { es: '/', en: '/en/' }, title: 'Página no encontrada · ' + UI.es.brand, desc: 'Página no encontrada', h1: 'Esta página no existe', lead: 'Puede que el enlace esté mal o que la página se haya movido. Prueba con uno de estos destinos.', app: false,
  body: `<div class="card prose"><p><a class="cta" href="/">Ir a la previsión</a> &nbsp; <a href="/en/">English</a></p>${destLinks('es')}</div>` }).replace('index,follow', 'noindex'));
fs.writeFileSync(path.join(OUT, '_headers'), `/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/vendor/*\n  Cache-Control: public, max-age=2592000\n/og/*\n  Cache-Control: public, max-age=604800\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Strict-Transport-Security: max-age=31536000\n  X-Frame-Options: SAMEORIGIN\n  Content-Security-Policy: frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'\n  Permissions-Policy: camera=(), microphone=(), payment=(), usb=(), geolocation=(self)\n  Cross-Origin-Opener-Policy: same-origin-allow-popups\n`); // cabeceras de seguridad (26 dic 2026)
if (CONF.adsensePub) fs.writeFileSync(path.join(OUT, 'ads.txt'), `google.com, ${CONF.adsensePub}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(path.dirname(OUT), 'tools', 'og-list.json'), JSON.stringify(OG));
console.log(`${pages.length} páginas generadas para ${SITE}`);
