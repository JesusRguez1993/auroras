// Afiliados (dic 2026). Enlaces con el ID de socio de Jesús; van con rel="sponsored" y aviso visible.
// GetYourGuide: partner_id público (va en la URL). Viator: pid + mcid (públicos, van en la URL). IATI y Heymondo: pendientes.
export const GYG_ID = 'UNJXH4O';
const GYG_HOST = { es: 'www.getyourguide.es', en: 'www.getyourguide.com', fr: 'www.getyourguide.fr', it: 'www.getyourguide.it', de: 'www.getyourguide.de', zh: 'www.getyourguide.com' };
export const gygSearch = (l, q, cmp) => `https://${GYG_HOST[l] || GYG_HOST.en}/s/?q=${encodeURIComponent(q)}&partner_id=${GYG_ID}&cmp=${encodeURIComponent(cmp)}`;

export const VIATOR = { pid: 'P00339077', mcid: '42383' };
export const viatorSearch = (q, cmp) => `https://www.viator.com/searchResults/all?text=${encodeURIComponent(q).replace(/%20/g, '+')}&pid=${VIATOR.pid}&mcid=${VIATOR.mcid}&medium=link&campaign=${encodeURIComponent(cmp)}`;

export const TOURS = {
  es: { via: 'También en Viator', h: n => `Excursiones de auroras en ${n}`, p: '¿Sin coche o con poco tiempo? Una excursión te lleva lejos de las luces, con un guía que sabe dónde mirar. Antes de reservar, mira arriba el % de esta noche.',
    a: ['Excursiones para ver auroras', 'Salidas de noche en furgoneta o a pie, con guía'], b: ['Todas las actividades', 'Huskies, renos, motos de nieve y más'],
    disc: 'Enlaces de afiliado: si reservas, NowAurora se lleva una pequeña comisión sin que te cueste más.', worth: '¿Dudas? Lee', aurora: 'northern lights', south: 'aurora australis' },
  en: { via: 'Also on Viator', h: n => `Northern lights tours in ${n}`, p: 'No car or short on time? A tour takes you away from the lights with a guide who knows where to look. Before booking, check tonight\'s % above.',
    a: ['Northern lights tours', 'Night trips by minibus or on foot, with a guide'], b: ['All activities', 'Huskies, reindeer, snowmobiles and more'],
    disc: 'Affiliate links: if you book, NowAurora earns a small commission at no extra cost to you.', worth: 'Not sure? Read', aurora: 'northern lights', south: 'aurora australis' },
  fr: { via: 'Aussi sur Viator', h: n => `Excursions aurores boréales à ${n}`, p: 'Pas de voiture ou peu de temps ? Une excursion vous emmène loin des lumières avec un guide qui sait où regarder. Avant de réserver, regardez le % de ce soir plus haut.',
    a: ['Excursions aurores boréales', 'Sorties de nuit en minibus ou à pied, avec guide'], b: ['Toutes les activités', 'Huskies, rennes, motoneige et plus'],
    disc: 'Liens affiliés : si vous réservez, NowAurora touche une petite commission sans surcoût pour vous.', worth: 'Vous hésitez ? Lisez', aurora: 'aurores boréales', south: 'aurore australe' },
  it: { via: 'Anche su Viator', h: n => `Escursioni aurora boreale a ${n}`, p: 'Senza auto o con poco tempo? Un\'escursione ti porta lontano dalle luci con una guida che sa dove guardare. Prima di prenotare, guarda sopra la % di stanotte.',
    a: ['Escursioni per l\'aurora boreale', 'Uscite notturne in minibus o a piedi, con guida'], b: ['Tutte le attività', 'Husky, renne, motoslitte e altro'],
    disc: 'Link di affiliazione: se prenoti, NowAurora riceve una piccola commissione senza costi in più per te.', worth: 'Dubbi? Leggi', aurora: 'aurora boreale', south: 'aurora australe' },
  de: { via: 'Auch bei Viator', h: n => `Polarlicht-Touren in ${n}`, p: 'Kein Auto oder wenig Zeit? Eine Tour bringt dich weg von den Lichtern, mit einem Guide, der weiß, wo man schaut. Vor dem Buchen: oben die Chance für heute Nacht prüfen.',
    a: ['Polarlicht-Touren', 'Nachttouren im Minibus oder zu Fuß, mit Guide'], b: ['Alle Aktivitäten', 'Huskys, Rentiere, Schneemobile und mehr'],
    disc: 'Affiliate-Links: Wenn du buchst, erhält NowAurora eine kleine Provision, ohne Mehrkosten für dich.', worth: 'Unsicher? Lies', aurora: 'Polarlichter', south: 'Südlicht' },
  zh: { via: '也可在 Viator 查看', h: n => `${n}极光团`, p: '没有车或时间不多？跟团可以远离灯光，向导知道该往哪里看。预订前先看看上面今晚的概率。',
    a: ['极光团', '夜间小巴或徒步出发，有向导'], b: ['全部活动', '哈士奇、驯鹿、雪地摩托等'],
    disc: '联盟链接：如果你预订，NowAurora 会获得少量佣金，你不需要多付钱。', worth: '还在犹豫？看看', aurora: 'northern lights', south: 'aurora australis' },
};
TOURS.nl = { via: 'Ook op Viator', h: n => `Noorderlichttours in ${n}`, p: 'Geen auto of weinig tijd? Een tour brengt je weg van de lichten, met een gids die weet waar je moet kijken. Bekijk voor het boeken eerst hierboven de kans voor vannacht.',
  a: ['Noorderlichttours', 'Nachtelijke tochten per minibus of te voet, met gids'], b: ['Alle activiteiten', 'Husky\'s, rendieren, sneeuwscooters en meer'],
  disc: 'Affiliatelinks: als je boekt, krijgt NowAurora een kleine commissie, zonder extra kosten voor jou.', worth: 'Twijfel je? Lees', aurora: 'noorderlicht', south: 'zuiderlicht' };
