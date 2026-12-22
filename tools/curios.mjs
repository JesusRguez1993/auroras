// Curiosidades de las auroras (dic 2026): mitos, eventos raros y ciencia curiosa.
// Cada página tiene el mismo formato que las guías (title, short, desc, lead, sec, faq).
// Textos por idioma en tools/curios-<idioma>.mjs. {dest:x}, {guide:x}, {curio:x} y {planner} se convierten en enlaces.
import { CUR_ES } from './curios-es.mjs';
import { CUR_EN } from './curios-en.mjs';
import { CUR_FR } from './curios-fr.mjs';
import { CUR_IT } from './curios-it.mjs';
import { CUR_DE } from './curios-de.mjs';
import { CUR_ZH } from './curios-zh.mjs';

const SLUGS = {
  mitos: { es: 'mitos-y-leyendas-de-las-auroras', en: 'northern-lights-myths-and-legends', fr: 'mythes-et-legendes-des-aurores', it: 'miti-e-leggende-dell-aurora', de: 'polarlichter-mythen-und-legenden', zh: 'myths-and-legends' },
  supersticiones: { es: 'supersticiones-de-las-auroras', en: 'northern-lights-superstitions', fr: 'superstitions-aurores-boreales', it: 'superstizioni-aurora-boreale', de: 'polarlichter-aberglaube', zh: 'superstitions' },
  historia: { es: 'auroras-en-la-historia', en: 'northern-lights-in-history', fr: 'aurores-dans-l-histoire', it: 'aurora-nella-storia', de: 'polarlichter-in-der-geschichte', zh: 'history' },
  carrington: { es: 'tormenta-de-carrington-1859', en: 'carrington-event-1859', fr: 'evenement-de-carrington-1859', it: 'evento-di-carrington-1859', de: 'carrington-ereignis-1859', zh: 'carrington-event' },
  mayo2024: { es: 'auroras-mayo-2024-espana', en: 'may-2024-northern-lights', fr: 'aurores-mai-2024', it: 'aurora-maggio-2024', de: 'polarlichter-mai-2024', zh: 'may-2024' },
  raros: { es: 'sitios-mas-raros-donde-se-han-visto-auroras', en: 'strangest-places-northern-lights-seen', fr: 'endroits-insolites-aurores-boreales', it: 'luoghi-insoliti-aurora-boreale', de: 'ungewoehnlichste-orte-polarlichter', zh: 'strangest-places' },
  apagones: { es: 'tormentas-solares-y-apagones', en: 'solar-storms-and-blackouts', fr: 'tempetes-solaires-et-pannes', it: 'tempeste-solari-e-blackout', de: 'sonnenstuerme-und-stromausfaelle', zh: 'solar-storms-blackouts' },
  sonido: { es: 'hacen-ruido-las-auroras', en: 'do-northern-lights-make-sound', fr: 'les-aurores-font-elles-du-bruit', it: 'l-aurora-fa-rumore', de: 'machen-polarlichter-geraeusche', zh: 'aurora-sounds' },
  colores: { es: 'colores-de-las-auroras', en: 'northern-lights-colours', fr: 'couleurs-des-aurores', it: 'colori-dell-aurora', de: 'farben-der-polarlichter', zh: 'aurora-colours' },
  steve: { es: 'steve-la-aurora-que-no-es-aurora', en: 'steve-aurora', fr: 'steve-aurore', it: 'steve-aurora', de: 'steve-polarlicht', zh: 'steve' },
  planetas: { es: 'auroras-en-otros-planetas', en: 'auroras-on-other-planets', fr: 'aurores-sur-d-autres-planetes', it: 'aurore-su-altri-pianeti', de: 'polarlichter-auf-anderen-planeten', zh: 'other-planets' },
  espacio: { es: 'auroras-vistas-desde-el-espacio', en: 'northern-lights-from-space', fr: 'aurores-vues-de-l-espace', it: 'aurora-vista-dallo-spazio', de: 'polarlichter-aus-dem-weltall', zh: 'from-space' },
  camara: { es: 'por-que-la-camara-ve-mas-color', en: 'why-camera-sees-more-colour', fr: 'pourquoi-l-appareil-voit-plus-de-couleurs', it: 'perche-la-fotocamera-vede-piu-colori', de: 'warum-die-kamera-mehr-farbe-sieht', zh: 'camera-vs-eye' },
  falsos: { es: 'mitos-falsos-sobre-las-auroras', en: 'northern-lights-misconceptions', fr: 'idees-recues-sur-les-aurores', it: 'falsi-miti-sull-aurora', de: 'irrtuemer-ueber-polarlichter', zh: 'misconceptions' },
};

const TEXT = { es: CUR_ES, en: CUR_EN, fr: CUR_FR, it: CUR_IT, de: CUR_DE, zh: CUR_ZH };
export const CURIOS = Object.keys(SLUGS).map(id => ({ id, slug: SLUGS[id], ...Object.fromEntries(Object.entries(TEXT).filter(([, t]) => t[id]).map(([l, t]) => [l, t[id]])) }));

export const CURIO_GROUPS = [
  { id: 'culturas', nav: { es: 'Culturas y creencias', en: 'Cultures and beliefs', fr: 'Cultures et croyances', it: 'Culture e credenze', de: 'Kulturen und Glaube', zh: '文化与信仰' }, ids: ['mitos', 'supersticiones', 'historia'], h: { es: 'Mitos, creencias e historia', en: 'Myths, beliefs and history', fr: 'Mythes, croyances et histoire', it: 'Miti, credenze e storia', de: 'Mythen, Glaube und Geschichte', zh: '神话、信仰与历史' } },
  { id: 'eventos', nav: { es: 'Eventos raros', en: 'Rare events', fr: 'Événements rares', it: 'Eventi rari', de: 'Seltene Ereignisse', zh: '罕见事件' }, ids: ['carrington', 'mayo2024', 'raros', 'apagones'], h: { es: 'Tormentas y eventos raros', en: 'Storms and rare events', fr: 'Tempêtes et événements rares', it: 'Tempeste ed eventi rari', de: 'Stürme und seltene Ereignisse', zh: '磁暴与罕见事件' } },
  { id: 'ciencia', nav: { es: 'Ciencia curiosa', en: 'Curious science', fr: 'Science insolite', it: 'Scienza curiosa', de: 'Kuriose Wissenschaft', zh: '有趣的科学' }, ids: ['sonido', 'colores', 'steve', 'camara', 'espacio', 'planetas', 'falsos'], h: { es: 'Ciencia curiosa', en: 'Curious science', fr: 'Science insolite', it: 'Scienza curiosa', de: 'Kuriose Wissenschaft', zh: '有趣的科学' } },
];

export const CURIO_INDEX = {
  es: { allNav: 'Ver todas →', path: '/curiosidades/', path_: s => `/curiosidades/${s}/`, nav: 'Curiosidades', title: 'Curiosidades de las auroras boreales: mitos, historia y ciencia', desc: 'Curiosidades de las auroras boreales: mitos y leyendas, la tormenta de Carrington, las auroras de mayo de 2024 en España, si hacen ruido, por qué tienen colores y auroras en otros planetas.', h1: 'Curiosidades de las auroras', lead: 'Leyendas, tormentas históricas y la ciencia más rara de las auroras. Para leer en la sala de espera del aeropuerto o mientras esperas a que se despeje.', more: 'Más curiosidades', toc: 'En esta página' },
  en: { allNav: 'See all →', path: '/en/aurora-facts/', path_: s => `/en/aurora-facts/${s}/`, nav: 'Aurora facts', title: 'Northern lights facts: myths, history and curious science', desc: 'Fun facts about the northern lights: myths and legends, the Carrington Event, the May 2024 storm, whether auroras make sound, why they have colours and auroras on other planets.', h1: 'Northern lights facts', lead: 'Legends, historic storms and the strangest science of the aurora. Something to read at the airport gate or while you wait for the clouds to clear.', more: 'More aurora facts', toc: 'On this page' },
  fr: { allNav: 'Tout voir →', path: '/fr/curiosites/', path_: s => `/fr/curiosites/${s}/`, nav: 'Curiosités', title: 'Curiosités des aurores boréales : mythes, histoire et science', desc: 'Curiosités des aurores boréales : mythes et légendes, l\'événement de Carrington, la tempête de mai 2024, les aurores font-elles du bruit, leurs couleurs et les aurores sur d\'autres planètes.', h1: 'Curiosités des aurores', lead: 'Légendes, tempêtes historiques et la science la plus étrange des aurores. À lire à l\'aéroport ou en attendant que le ciel se dégage.', more: 'Plus de curiosités', toc: 'Sur cette page' },
  it: { allNav: 'Vedi tutte →', path: '/it/curiosita/', path_: s => `/it/curiosita/${s}/`, nav: 'Curiosità', title: 'Curiosità sull\'aurora boreale: miti, storia e scienza', desc: 'Curiosità sull\'aurora boreale: miti e leggende, l\'evento di Carrington, la tempesta di maggio 2024, se l\'aurora fa rumore, perché ha colori diversi e le aurore su altri pianeti.', h1: 'Curiosità sull\'aurora', lead: 'Leggende, tempeste storiche e la scienza più strana dell\'aurora. Da leggere in aeroporto o mentre aspetti che il cielo si apra.', more: 'Altre curiosità', toc: 'In questa pagina' },
  de: { allNav: 'Alle ansehen →', path: '/de/wissenswertes/', path_: s => `/de/wissenswertes/${s}/`, nav: 'Wissenswertes', title: 'Wissenswertes über Polarlichter: Mythen, Geschichte und Wissenschaft', desc: 'Wissenswertes über Polarlichter: Mythen und Legenden, das Carrington-Ereignis, der Sturm im Mai 2024, ob Polarlichter Geräusche machen, warum sie farbig sind und Polarlichter auf anderen Planeten.', h1: 'Wissenswertes über Polarlichter', lead: 'Legenden, historische Stürme und die seltsamste Wissenschaft der Polarlichter. Zum Lesen am Flughafen oder während man auf klaren Himmel wartet.', more: 'Mehr Wissenswertes', toc: 'Auf dieser Seite' },
  zh: { allNav: '查看全部 →', path: '/zh/curiosities/', path_: s => `/zh/curiosities/${s}/`, nav: '极光趣闻', title: '极光趣闻：神话、历史与科学', desc: '关于北极光的趣闻：神话传说、卡林顿事件、2024 年 5 月的大磁暴、极光会不会发出声音、为什么有不同颜色，以及其他行星上的极光。', h1: '极光趣闻', lead: '传说、历史上的大磁暴和极光最奇特的科学。适合在机场候机或等待云散时阅读。', more: '更多极光趣闻', toc: '本页内容' },
};
