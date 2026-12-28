// Revisión de páginas (25 dic): FAQ de la página de aciertos y «qué hay en la web» en Sobre nosotros, 6 idiomas.
// En SITE_MAP: {home} {kp} {planner} {acc} {method} {guides} {curios} {widget} se convierten en enlaces.
export const ACC_FAQ = {
  es: [
    ['¿Qué cuenta como «aurora visible»?', 'Que nuestra estimación en directo (con datos reales de actividad, nubes y oscuridad) pasara del 25 % durante al menos una hora esa noche, o que alguien enviara un avistamiento a menos de 75 km con el cielo despejado en el destino.'],
    ['¿Por qué publicáis también los fallos?', 'Porque una previsión solo sirve si sabes cuánto fiarte de ella. Aquí ves cada noche de cada destino, lo que dijimos por la tarde y lo que pasó, sin quitar nada.'],
    ['¿Cada cuánto se actualiza?', 'Cada 30 minutos se guarda la estimación de cada destino. La noche se cierra a la mañana siguiente y entra en las cifras de esta página.'],
  ],
  en: [
    ['What counts as a "visible aurora"?', 'Our live estimate, using real activity, cloud and darkness data, went above 25% for at least an hour that night, or someone sent a sighting within 75 km with a clear sky at the destination.'],
    ['Why do you publish the misses too?', 'Because a forecast is only useful if you know how much to trust it. Here you see every night at every destination, what we said in the afternoon and what happened, with nothing removed.'],
    ['How often is it updated?', 'Every 30 minutes we save the estimate for each destination. Each night closes the next morning and goes into the figures on this page.'],
  ],
  fr: [
    ['Qu\'est-ce qui compte comme « aurore visible » ?', 'Notre estimation en direct, avec les vraies données d\'activité, de nuages et d\'obscurité, a dépassé 25 % pendant au moins une heure cette nuit-là, ou quelqu\'un a signalé une aurore à moins de 75 km avec un ciel dégagé sur la destination.'],
    ['Pourquoi publier aussi les erreurs ?', 'Parce qu\'une prévision n\'est utile que si l\'on sait à quel point s\'y fier. Ici, vous voyez chaque nuit de chaque destination, ce que nous avons dit l\'après-midi et ce qui s\'est passé, sans rien retirer.'],
    ['À quelle fréquence est-ce mis à jour ?', 'Toutes les 30 minutes, nous enregistrons l\'estimation de chaque destination. Chaque nuit est clôturée le lendemain matin et entre dans les chiffres de cette page.'],
  ],
  it: [
    ['Cosa conta come «aurora visibile»?', 'La nostra stima in diretta, con dati reali di attività, nuvole e buio, ha superato il 25% per almeno un\'ora quella notte, oppure qualcuno ha segnalato un avvistamento entro 75 km con cielo sereno nella destinazione.'],
    ['Perché pubblicate anche gli errori?', 'Perché una previsione serve solo se sai quanto fidarti. Qui vedi ogni notte di ogni destinazione, cosa abbiamo detto nel pomeriggio e cosa è successo, senza togliere nulla.'],
    ['Ogni quanto si aggiorna?', 'Ogni 30 minuti salviamo la stima di ogni destinazione. Ogni notte si chiude la mattina dopo ed entra nei numeri di questa pagina.'],
  ],
  de: [
    ['Was zählt als „sichtbares Polarlicht“?', 'Unsere Live-Schätzung mit echten Daten zu Aktivität, Wolken und Dunkelheit lag in dieser Nacht mindestens eine Stunde über 25 %, oder jemand hat eine Sichtung im Umkreis von 75 km bei klarem Himmel am Reiseziel gemeldet.'],
    ['Warum veröffentlicht ihr auch die Fehler?', 'Weil eine Vorhersage nur nützt, wenn man weiß, wie sehr man ihr trauen kann. Hier siehst du jede Nacht an jedem Reiseziel, was wir am Nachmittag gesagt haben und was passiert ist, ohne etwas wegzulassen.'],
    ['Wie oft wird das aktualisiert?', 'Alle 30 Minuten speichern wir die Schätzung für jedes Reiseziel. Jede Nacht wird am nächsten Morgen abgeschlossen und fließt in die Zahlen dieser Seite ein.'],
  ],
  zh: [
    ['什么算“看得到极光”？', '当晚我们的实时估算（使用真实的活动、云量和黑暗数据）至少有一小时超过 25%，或者有人在目的地 75 公里内、晴朗天空下提交了目击报告。'],
    ['为什么连没猜中的也公布？', '因为只有知道能信几分，预报才有用。这里能看到每个目的地的每一晚：我们下午怎么说、实际发生了什么，什么都不删。'],
    ['多久更新一次？', '每 30 分钟保存一次各目的地的估算。每晚在第二天早上结束，并计入本页数据。'],
  ],
};

export const SITE_MAP = {
  es: ['Qué encontrarás en NowAurora', [
    '{home}: la probabilidad de ver auroras hora a hora en cualquier lugar, con mapa de nubes y avisos al móvil.',
    'Páginas de {nd} destinos con sus mejores sitios, el clima mes a mes y la previsión en directo: Laponia finlandesa y sueca, Noruega, Islandia, Groenlandia, Islas Feroe, Escocia, Svalbard, Siberia, Alaska y Canadá, y en el hemisferio sur Nueva Zelanda, Tasmania y Ushuaia.',
    '{kp}: la actividad geomagnética ahora y los próximos 3 días, y qué Kp basta en cada sitio.',
    '{planner}: qué semanas son mejores para tu viaje y cuántas noches necesitas.',
    '{guides} prácticas (mejor época, ropa, fotos con el móvil, nubes, rutas) y {curios} sobre mitos, historia y ciencia.',
    '{acc}: cada noche, lo que dijimos y lo que pasó. Y {method}, paso a paso.',
    'Un {widget} gratuito para poner la previsión de un destino en otra web.',
  ]],
  en: ['What you will find on NowAurora', [
    '{home}: the hour-by-hour chance of seeing the aurora anywhere, with a cloud map and phone alerts.',
    'Pages for {nd} destinations with the best spots, the climate month by month and the live forecast: Finnish and Swedish Lapland, Norway, Iceland, Greenland, the Faroe Islands, Scotland, Svalbard, Siberia, Alaska and Canada, and in the southern hemisphere New Zealand, Tasmania and Ushuaia.',
    '{kp}: geomagnetic activity now and for the next 3 days, and the Kp each place needs.',
    '{planner}: which weeks are best for your trip and how many nights you need.',
    'Practical {guides} (best time, clothing, phone photos, clouds, itineraries) and {curios} about myths, history and science.',
    '{acc}: every night, what we said and what happened. And {method}, step by step.',
    'A free {widget} to put a destination\'s forecast on another website.',
  ]],
  fr: ['Ce que vous trouverez sur NowAurora', [
    '{home} : la probabilité de voir des aurores heure par heure partout, avec carte des nuages et alertes sur le téléphone.',
    'Des pages pour {nd} destinations (Laponie, Norvège, Islande, Canada, Alaska…) avec les meilleurs spots, le climat mois par mois et la prévision en direct.',
    '{kp} : l\'activité géomagnétique maintenant et pour les 3 prochains jours, et le Kp qu\'il faut à chaque endroit.',
    '{planner} : les meilleures semaines pour votre voyage et le nombre de nuits nécessaires.',
    'Des {guides} pratiques (meilleure période, vêtements, photos au téléphone, nuages, itinéraires) et des {curios} sur les mythes, l\'histoire et la science.',
    '{acc} : chaque nuit, ce que nous avons dit et ce qui s\'est passé. Et {method}, étape par étape.',
    'Un {widget} gratuit pour afficher la prévision d\'une destination sur un autre site.',
  ]],
  it: ['Cosa trovi su NowAurora', [
    '{home}: la probabilità di vedere l\'aurora ora per ora ovunque, con mappa delle nuvole e avvisi sul telefono.',
    'Pagine per {nd} destinazioni (Lapponia, Norvegia, Islanda, Canada, Alaska…) con i posti migliori, il clima mese per mese e la previsione in diretta.',
    '{kp}: l\'attività geomagnetica adesso e nei prossimi 3 giorni, e il Kp che serve in ogni posto.',
    '{planner}: le settimane migliori per il tuo viaggio e quante notti servono.',
    '{guides} pratiche (periodo migliore, abbigliamento, foto col telefono, nuvole, itinerari) e {curios} su miti, storia e scienza.',
    '{acc}: ogni notte, cosa abbiamo detto e cosa è successo. E {method}, passo per passo.',
    'Un {widget} gratuito per mettere la previsione di una destinazione su un altro sito.',
  ]],
  de: ['Was du auf NowAurora findest', [
    '{home}: die stündliche Polarlicht-Chance für jeden Ort, mit Wolkenkarte und Benachrichtigungen aufs Handy.',
    'Seiten für 25 Reiseziele (Lappland, Norwegen, Island, Kanada, Alaska…) mit den besten Plätzen, dem Klima Monat für Monat und der Live-Vorhersage.',
    '{kp}: die geomagnetische Aktivität jetzt und für die nächsten 3 Tage, und welcher Kp an jedem Ort reicht.',
    '{planner}: welche Wochen für deine Reise am besten sind und wie viele Nächte du brauchst.',
    'Praktische {guides} (beste Reisezeit, Kleidung, Handyfotos, Wolken, Routen) und {curios} über Mythen, Geschichte und Wissenschaft.',
    '{acc}: jede Nacht, was wir gesagt haben und was passiert ist. Und {method}, Schritt für Schritt.',
    'Ein kostenloses {widget}, um die Vorhersage eines Reiseziels auf einer anderen Website zu zeigen.',
  ]],
  zh: ['你能在 NowAurora 找到什么', [
    '{home}：任何地点逐小时看到极光的概率，附云图和手机提醒。',
    '25 个目的地页面（拉普兰、挪威、冰岛、加拿大、阿拉斯加……），包括最佳观赏点、逐月气候和实时预报。',
    '{kp}：当前及未来 3 天的地磁活动，以及每个地方需要多少 Kp。',
    '{planner}：哪几周最适合你的行程，需要几晚。',
    '实用{guides}（最佳时间、穿衣、手机拍摄、云层、路线）以及关于神话、历史和科学的{curios}。',
    '{acc}：每晚我们怎么说、实际发生了什么。还有{method}，一步步说明。',
    '免费{widget}，可把某个目的地的预报放到其他网站上。',
  ]],
};

export const SITE_L = {
  es: { home: 'La previsión en directo', kp: 'Índice Kp hoy', planner: 'El planificador de viaje', acc: 'El registro de aciertos', method: 'cómo calculamos la probabilidad', guides: 'Guías', curios: 'curiosidades', widget: 'widget' },
  en: { home: 'The live forecast', kp: 'Kp index today', planner: 'The trip planner', acc: 'The accuracy log', method: 'how we work out the chance', guides: 'guides', curios: 'facts', widget: 'widget' },
  fr: { home: 'La prévision en direct', kp: 'Indice Kp aujourd\'hui', planner: 'Le planificateur de voyage', acc: 'Le registre de fiabilité', method: 'comment nous calculons la probabilité', guides: 'guides', curios: 'curiosités', widget: 'widget' },
  it: { home: 'La previsione in diretta', kp: 'Indice Kp oggi', planner: 'Il pianificatore di viaggio', acc: 'Il registro dell\'affidabilità', method: 'come calcoliamo la probabilità', guides: 'Guide', curios: 'curiosità', widget: 'widget' },
  de: { home: 'Die Live-Vorhersage', kp: 'Kp-Index aktuell', planner: 'Der Reiseplaner', acc: 'Das Trefferprotokoll', method: 'wie wir die Chance berechnen', guides: 'Ratgeber', curios: 'Wissenswertes', widget: 'Widget' },
  zh: { home: '实时预报', kp: '今日 Kp 指数', planner: '旅行规划工具', acc: '准确率记录', method: '我们如何计算概率', guides: '指南', curios: '趣闻', widget: '小组件' },
};
ACC_FAQ.nl = [
  ['Wat telt als "zichtbaar noorderlicht"?', 'Onze live schatting, met echte gegevens over activiteit, bewolking en duisternis, lag die nacht minstens een uur boven 25 %, of iemand meldde een waarneming binnen 75 km bij heldere lucht op de bestemming.'],
  ['Waarom publiceren jullie ook de missers?', 'Omdat een verwachting alleen nuttig is als je weet hoeveel je erop kunt vertrouwen. Hier zie je elke nacht op elke bestemming wat we \'s middags zeiden en wat er gebeurde, zonder iets weg te laten.'],
  ['Hoe vaak wordt dit bijgewerkt?', 'Elke 30 minuten bewaren we de schatting voor elke bestemming. Elke nacht wordt de volgende ochtend afgesloten en telt mee in de cijfers op deze pagina.'],
];
SITE_MAP.nl = ['Wat je op NowAurora vindt', [
  '{home}: de kans op noorderlicht per uur voor elke plek, met wolkenkaart en meldingen op je telefoon.',
  'Pagina\'s voor 25 bestemmingen (Lapland, Noorwegen, IJsland, Canada, Alaska…) met de beste plekken, het klimaat maand voor maand en de live verwachting.',
  '{kp}: de geomagnetische activiteit nu en de komende 3 dagen, en welke Kp op elke plek genoeg is.',
  '{planner}: welke weken het best zijn voor je reis en hoeveel nachten je nodig hebt.',
  '{acc}: elke nacht wat we zeiden en wat er gebeurde. En {method}, stap voor stap.',
  'Een gratis {widget} om de verwachting van een bestemming op een andere website te tonen.',
]];
SITE_L.nl = { home: 'De live verwachting', kp: 'Kp-index nu', planner: 'De reisplanner', acc: 'Het trefferslogboek', method: 'hoe we de kans berekenen', guides: 'Gidsen', curios: 'Weetjes', widget: 'widget' };
