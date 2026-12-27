// Comparativas (27 dic 2026): páginas «vs» con tabla (NowAurora frente a cada alternativa) y páginas
// «mejor app / mejor app gratis / mejor web» separadas, más persuasivas. Datos de las demás comprobados el
// 27 dic 2026 en sus fichas de App Store / Google Play y sus webs (ver SRC). Si cambian, actualizar aquí y CHECKED.
// Regla: nada inventado. Si algo no consta, se dice «no consta». Decimos también dónde ganan ellas.
export const CHECKED = { es: '27 de diciembre de 2026', en: '27 December 2026' };
export const CMP_LANGS = ['es', 'en'];

// valores: [nota, texto]. nota: 'y' bien, 'n' no, 'p' a medias, 'i' informativo
const T = (es, en) => ({ es, en });
export const ROWS = [
  { k: 'price', h: T('Precio', 'Price') },
  { k: 'ads', h: T('Anuncios', 'Ads') },
  { k: 'noinstall', h: T('Funciona sin instalar nada', 'Works without installing anything') },
  { k: 'local', h: T('% para tu sitio con Kp, nubes, oscuridad y luna', 'Chance for your spot from Kp, clouds, darkness and Moon') },
  { k: 'hourly', h: T('Previsión hora a hora', 'Hour-by-hour forecast') },
  { k: 'long', h: T('Previsión a varias semanas', 'Forecast weeks ahead') },
  { k: 'acc', h: T('Registro público de aciertos', 'Public accuracy log') },
  { k: 'alerts', h: T('Avisos al móvil', 'Phone alerts') },
  { k: 'langs', h: T('Idiomas', 'Languages') },
  { k: 'plat', h: T('Dónde funciona', 'Platforms') },
  { k: 'map', h: T('Mapa', 'Map') },
  { k: 'trip', h: T('Ayuda para planear el viaje', 'Trip planning help') },
  { k: 'space', h: T('Datos técnicos de clima espacial', 'Technical space-weather data') },
  { k: 'extra', h: T('Lo que tiene que no tienen las demás', 'What it has that others lack') },
];

export const APPS = {
  nowaurora: {
    name: 'NowAurora', url: 'https://nowaurora.com/',
    v: {
      price: ['y', T('Gratis, todo', 'Free, everything')],
      ads: ['y', T('No', 'No')],
      noinstall: ['y', T('Sí, es una web; se instala como app en 2 toques', 'Yes, it is a website; installs as an app in two taps')],
      local: ['y', T('Sí, en un solo % por hora', 'Yes, one % per hour')],
      hourly: ['y', T('36 horas, gratis, con la mejor hora marcada', '36 hours, free, best hour marked')],
      long: ['y', T('3 semanas por destino, gratis', '3 weeks per destination, free')],
      acc: ['y', T('Sí, cada noche desde el 22 dic 2026, sin borrar fallos', 'Yes, every night since 22 Dec 2026, misses included')],
      alerts: ['y', T('Gratis, sin registro, con el % que elijas', 'Free, no sign-up, at the % you choose')],
      langs: ['y', T('11', '11')],
      plat: ['p', T('Web (iPhone, Android, ordenador); app de Android en camino', 'Web (iPhone, Android, desktop); Android app on the way')],
      map: ['y', T('Mapa de probabilidad con capa de nubes', 'Probability map with a cloud layer')],
      trip: ['y', T('Planificador por fechas, guías locales, rutas', 'Date planner, local guides, itineraries')],
      space: ['y', T('Kp, Bz, viento solar, avisos oficiales de NOAA traducidos, fulguraciones y el Sol en directo (NASA SDO)', 'Kp, Bz, solar wind, translated official NOAA alerts, flares and the live Sun (NASA SDO)')],
      extra: ['i', T('Registro de aciertos, sitios votados por viajeros, cámaras del cielo por destino, pasaporte de auroras, widget para tu web', 'Accuracy log, traveller-voted spots, sky cameras per destination, aurora passport, widget for your site')],
    },
  },
  'my-aurora-forecast': {
    name: 'My Aurora Forecast', url: 'https://apps.apple.com/app/id1073082439', by: 'JRustonApps B.V.',
    slug: T('nowaurora-vs-my-aurora-forecast', 'nowaurora-vs-my-aurora-forecast'),
    v: {
      price: ['y', T('Gratis; versión Pro sin anuncios por 3,99 $', 'Free; ad-free Pro for $3.99')],
      ads: ['n', T('Sí, en la versión gratis', 'Yes, in the free version')],
      noinstall: ['n', T('No, hay que instalar la app', 'No, you need the app')],
      local: ['p', T('Probabilidad según Kp y tu latitud; las nubes no entran en el cálculo según su ficha', 'Likelihood from Kp and latitude; its listing does not mention clouds in the calculation')],
      hourly: ['p', T('Próxima hora y próximas horas', 'Next hour and next few hours')],
      long: ['y', T('Varias semanas (Kp)', 'Several weeks (Kp)')],
      acc: ['n', T('No', 'No')],
      alerts: ['y', T('Gratis, cuando se espera mucha actividad', 'Free, when high activity is expected')],
      langs: ['y', T('12', '12')],
      plat: ['p', T('iPhone y Android', 'iPhone and Android')],
      map: ['y', T('Mapa OVATION de la NOAA', 'NOAA OVATION map')],
      trip: ['p', T('Información de tours', 'Tour information')],
      space: ['y', T('Viento solar, imágenes del Sol', 'Solar wind, Sun imagery')],
      extra: ['i', T('Webcams en directo, Apple Watch (Pro), más de 70.000 valoraciones', 'Live webcams, Apple Watch (Pro), over 70,000 ratings')],
    },
  },
  spaceweatherlive: {
    name: 'SpaceWeatherLive', url: 'https://www.spaceweatherlive.com/', slug: T('nowaurora-vs-spaceweatherlive', 'nowaurora-vs-spaceweatherlive'),
    v: {
      price: ['y', T('Gratis; Pro de pago', 'Free; paid Pro')],
      ads: ['n', T('Sí (se quitan con Pro)', 'Yes (removed with Pro)')],
      noinstall: ['y', T('Sí, tiene web', 'Yes, it has a website')],
      local: ['n', T('No: se centra en el clima espacial, no en tu cielo', 'No: it focuses on space weather, not your sky')],
      hourly: ['n', T('No por sitio', 'Not per place')],
      long: ['y', T('27 días (Kp)', '27 days (Kp)')],
      acc: ['n', T('No', 'No')],
      alerts: ['y', T('Gratis: llamaradas, tormentas, agujeros coronales', 'Free: flares, storms, coronal holes')],
      langs: ['y', T('23', '23')],
      plat: ['y', T('Web, iPhone y Android', 'Web, iPhone and Android')],
      map: ['p', T('Óvalo auroral', 'Auroral oval')],
      trip: ['n', T('No', 'No')],
      space: ['y', T('Lo más completo: llamaradas, CME, archivo desde 1996', 'The most complete: flares, CMEs, archive since 1996')],
      extra: ['i', T('Noticias escritas a mano, magnetómetros, observaciones de usuarios', 'Hand-written news, magnetometers, user observations')],
    },
  },
  'hello-aurora': {
    name: 'Hello Aurora', url: 'https://apps.apple.com/app/id1457810302', by: 'Jeremy Barbet', slug: T('nowaurora-vs-hello-aurora', 'nowaurora-vs-hello-aurora'),
    v: {
      price: ['p', T('Gratis; funciones Pro de pago', 'Free; paid Pro features')],
      ads: ['y', T('No', 'No')],
      noinstall: ['n', T('No, hay que instalar la app', 'No, you need the app')],
      local: ['p', T('Previsión para tu sitio; los «hotspots» con probabilidad son Pro', 'Forecast for your location; hotspots with odds are Pro')],
      hourly: ['p', T('En directo', 'Live')],
      long: ['p', T('27 días (Pro) y 12 meses', '27 days (Pro) and 12 months')],
      acc: ['n', T('No', 'No')],
      alerts: ['y', T('Avistamientos cercanos, tormentas, subtormentas', 'Nearby sightings, storms, substorms')],
      langs: ['y', T('10', '10')],
      plat: ['p', T('iPhone y Android', 'iPhone and Android')],
      map: ['y', T('Óvalo, nubes y fotos de la comunidad', 'Oval, clouds and community photos')],
      trip: ['p', T('Resumen de la noche anterior (Pro)', 'Last night summary (Pro)')],
      space: ['y', T('Bz, viento solar, fuerza de la aurora', 'Bz, solar wind, aurora strength')],
      extra: ['i', T('Comunidad con fotos de avistamientos, «pasaporte» de auroras', 'Community sighting photos, aurora passport')],
    },
  },
  aurorame: {
    name: 'AuroraMe', url: 'https://auroraforecast.me/', slug: T('nowaurora-vs-aurorame', 'nowaurora-vs-aurorame'),
    v: {
      price: ['n', T('Gratis con límites; Premium de 6,99 $/semana a 54,99 $/año', 'Free with limits; Premium from $6.99/week to $54.99/year')],
      ads: ['p', T('No consta en su ficha', 'Not stated in its listing')],
      noinstall: ['y', T('Sí, tiene web', 'Yes, it has a website')],
      local: ['y', T('Sí, «Aurora Score» de 0 a 100', 'Yes, an «Aurora Score» from 0 to 100')],
      hourly: ['p', T('24 horas gratis; 72 horas con Premium', '24 hours free; 72 hours with Premium')],
      long: ['y', T('27 días', '27 days')],
      acc: ['n', T('No', 'No')],
      alerts: ['y', T('Sí, para sitios guardados', 'Yes, for saved places')],
      langs: ['y', T('17 en la app, 11 en la web', '17 in the app, 11 on the web')],
      plat: ['y', T('Web, iPhone y Android', 'Web, iPhone and Android')],
      map: ['y', T('Globo 3D', '3D globe')],
      trip: ['p', T('Guías y calendario de 27 días', 'Guides and 27-day calendar')],
      space: ['y', T('Kp, viento solar, Bz, historial de 11 años', 'Kp, solar wind, Bz, 11-year history')],
      extra: ['i', T('Buscador de la aurora más cercana, búsqueda sin conexión', 'Nearest-aurora finder, offline search')],
    },
  },
  noaa: {
    name: 'NOAA SWPC', url: 'https://www.swpc.noaa.gov/', slug: T('nowaurora-vs-noaa', 'nowaurora-vs-noaa'),
    v: {
      price: ['y', T('Gratis (servicio público de EE. UU.)', 'Free (US public service)')],
      ads: ['y', T('No', 'No')],
      noinstall: ['y', T('Sí, es una web', 'Yes, it is a website')],
      local: ['n', T('No: da el óvalo y el Kp, no tu cielo', 'No: it gives the oval and Kp, not your sky')],
      hourly: ['p', T('Óvalo a 30-90 minutos', 'Oval 30-90 minutes ahead')],
      long: ['y', T('3 días y 27 días (texto)', '3 days and 27 days (text)')],
      acc: ['n', T('No en formato sencillo', 'Not in a simple format')],
      alerts: ['p', T('Por correo, técnicos', 'By email, technical')],
      langs: ['n', T('Solo inglés', 'English only')],
      plat: ['p', T('Web', 'Web')],
      map: ['y', T('Óvalo OVATION oficial', 'Official OVATION oval')],
      trip: ['n', T('No', 'No')],
      space: ['y', T('La fuente oficial: casi todas las apps usan sus datos', 'The official source: most apps use its data')],
      extra: ['i', T('Datos oficiales y alertas del servicio de EE. UU.', 'Official US data and warnings')],
    },
  },
};
export const RIVALS = ['my-aurora-forecast', 'spaceweatherlive', 'hello-aurora', 'aurorame', 'noaa'];

export const SRC = [
  ['My Aurora Forecast & Alerts (App Store)', 'https://apps.apple.com/app/id1073082439'],
  ['My Aurora Forecast Pro (App Store)', 'https://apps.apple.com/app/id1075462280'],
  ['SpaceWeatherLive app', 'https://www.spaceweatherlive.com/en/app.html'],
  ['Hello Aurora (App Store)', 'https://apps.apple.com/app/id1457810302'],
  ['AuroraMe (App Store)', 'https://apps.apple.com/app/6749782053'],
  ['AuroraMe (web)', 'https://auroraforecast.me/'],
  ['NOAA Space Weather Prediction Center', 'https://www.swpc.noaa.gov/'],
];

// ---------- textos de las páginas «vs» ----------
export const VS = {
  'my-aurora-forecast': {
    es: { lead: 'My Aurora Forecast es una de las apps de auroras más usadas del mundo, con más de 70.000 valoraciones en la App Store. NowAurora es más nueva y más pequeña. La diferencia de fondo: My Aurora Forecast te dice cuánta actividad hay; NowAurora te dice si merece la pena salir en tu sitio, con las nubes y la luna dentro del cálculo.',
      wins: ['Te da un % para tu sitio que ya incluye nubes, oscuridad y luna, no solo el Kp.', 'Sin anuncios y gratis entero, sin versión de pago.', 'Funciona en la web: no hace falta instalar nada para mirar esta noche.', 'Previsión a 3 semanas por destino y planificador de viaje por fechas.', 'Registro público de aciertos: puedes ver cuántas veces acertamos.'],
      lose: ['Mucha más gente la usa y lleva años funcionando.', 'Está en 12 idiomas; NowAurora en 11.', 'Muestra webcams dentro de la app; NowAurora enlaza las cámaras de los observatorios.', 'Tiene app para iPhone y Apple Watch; NowAurora en iPhone se instala desde la web.'],
      who: [['Si estás de viaje y quieres saber si salir esta noche', 'NowAurora: el % ya cuenta las nubes de tu sitio.'], ['Si te gusta seguir la actividad solar y ver webcams', 'My Aurora Forecast.'], ['Si no quieres anuncios ni pagar', 'NowAurora.']],
      faq: [['¿NowAurora es mejor que My Aurora Forecast?', 'Para decidir si salir esta noche en un sitio concreto, sí: combina Kp, nubes, oscuridad y luna en un solo %, sin anuncios. Para seguir la actividad solar con webcams e imágenes del Sol, My Aurora Forecast tiene más cosas.'], ['¿My Aurora Forecast es gratis?', 'Sí, con anuncios. La versión Pro sin anuncios cuesta 3,99 $ en la App Store (precio de EE. UU.).'], ['¿Cuál tiene en cuenta las nubes?', 'NowAurora mete las nubes de cada hora en el %. La ficha de My Aurora Forecast no menciona las nubes en su cálculo.']] },
    en: { lead: 'My Aurora Forecast is one of the most used aurora apps in the world, with over 70,000 App Store ratings. NowAurora is newer and smaller. The core difference: My Aurora Forecast tells you how much activity there is; NowAurora tells you whether it is worth going out where you are, with clouds and the Moon in the calculation.',
      wins: ['Gives one % for your spot that already includes clouds, darkness and the Moon, not just Kp.', 'No ads and completely free, no paid tier.', 'Works on the web: nothing to install to check tonight.', '3-week outlook per destination and a date-based trip planner.', 'Public accuracy log: you can see how often we get it right.'],
      lose: ['Far more people use it and it has been around for years.', 'It is in 12 languages; NowAurora in 11.', 'It shows webcams inside the app; NowAurora links to observatory cameras.', 'It has an iPhone app and Apple Watch support; on iPhone NowAurora installs from the web.'],
      who: [['On a trip and want to know whether to go out tonight', 'NowAurora: the % already counts your local clouds.'], ['Love following solar activity and webcams', 'My Aurora Forecast.'], ['No ads and no paying', 'NowAurora.']],
      faq: [['Is NowAurora better than My Aurora Forecast?', 'For deciding whether to go out tonight at a specific place, yes: it combines Kp, clouds, darkness and the Moon in one %, with no ads. For following solar activity with webcams and Sun imagery, My Aurora Forecast has more.'], ['Is My Aurora Forecast free?', 'Yes, with ads. The ad-free Pro version costs $3.99 on the App Store (US price).'], ['Which one accounts for clouds?', 'NowAurora puts each hour\'s cloud cover into the %. My Aurora Forecast\'s listing does not mention clouds in its calculation.']] },
  },
  spaceweatherlive: {
    es: { lead: 'SpaceWeatherLive es la referencia para seguir el clima espacial: llamaradas, eyecciones de masa coronal, manchas solares y un archivo desde 1996. NowAurora no compite en eso. Compite en otra pregunta: ¿veré auroras esta noche donde estoy?',
      wins: ['Responde directamente: un % para tu sitio con nubes, oscuridad y luna.', 'Previsión hora a hora y mejor hora marcada.', 'Sin anuncios y sin versión de pago.', 'Planificador de viaje, guías por destino y sitios votados por viajeros.', 'Registro público de aciertos.'],
      lose: ['Datos de clima espacial mucho más completos.', 'Está en 23 idiomas.', 'Noticias escritas por personas cuando hay tormentas.', 'Archivo histórico desde 1996.'],
      who: [['Si quieres entender qué pasa en el Sol', 'SpaceWeatherLive.'], ['Si quieres saber si salir esta noche', 'NowAurora.'], ['Si eres fotógrafo y vas en serio', 'Las dos: SpaceWeatherLive para el aviso de tormenta y NowAurora para elegir sitio y hora.']],
      faq: [['¿SpaceWeatherLive da probabilidad de ver auroras en mi ciudad?', 'Da el Kp, el óvalo y muchos datos del Sol, pero no un % para tu sitio con las nubes. Eso es lo que hace NowAurora.'], ['¿SpaceWeatherLive tiene anuncios?', 'Sí, en la web y en la app; se quitan con la suscripción Pro.'], ['¿Puedo usar las dos?', 'Sí, se complementan bien.']] },
    en: { lead: 'SpaceWeatherLive is the go-to site for space weather: flares, coronal mass ejections, sunspots and an archive back to 1996. NowAurora does not compete on that. It answers a different question: will I see the aurora tonight where I am?',
      wins: ['Answers directly: one % for your spot with clouds, darkness and the Moon.', 'Hour-by-hour forecast with the best hour marked.', 'No ads and no paid tier.', 'Trip planner, destination guides and traveller-voted spots.', 'Public accuracy log.'],
      lose: ['Far more complete space-weather data.', 'Available in 23 languages.', 'Human-written news during storms.', 'Historical archive back to 1996.'],
      who: [['You want to understand what the Sun is doing', 'SpaceWeatherLive.'], ['You want to know whether to go out tonight', 'NowAurora.'], ['Serious photographer', 'Both: SpaceWeatherLive for the storm heads-up, NowAurora to pick spot and hour.']],
      faq: [['Does SpaceWeatherLive give the chance of aurora in my town?', 'It gives Kp, the oval and lots of solar data, but not a % for your spot that includes clouds. That is what NowAurora does.'], ['Does SpaceWeatherLive have ads?', 'Yes, on the site and in the app; Pro removes them.'], ['Can I use both?', 'Yes, they complement each other well.']] },
  },
  'hello-aurora': {
    es: { lead: 'Hello Aurora es una app bonita, sin anuncios y con una comunidad que comparte fotos de avistamientos. NowAurora hace algo parecido en la web, gratis entero, y añade el registro público de aciertos y la previsión a 3 semanas sin pagar.',
      wins: ['Todo gratis: la previsión a 3 semanas y la probabilidad por sitio no son de pago.', 'Funciona en la web, sin instalar nada.', 'Las nubes y la luna entran en un solo % por hora.', 'Planificador de viaje por fechas y guías por destino.', 'Registro público de aciertos.'],
      lose: ['Su comunidad de fotos es más grande y activa.', 'Avisos de subtormentas y de avistamientos cercanos.', 'Está en 10 idiomas, con finés, noruego y sueco.', 'App nativa en iPhone.'],
      who: [['Si quieres ver fotos de otros en directo', 'Hello Aurora.'], ['Si no quieres pagar por la previsión a semanas', 'NowAurora.'], ['Si preparas un viaje', 'NowAurora: planificador y guías.']],
      faq: [['¿Hello Aurora es gratis?', 'Sí, con funciones Pro de pago (por ejemplo, los «hotspots» y la previsión de 27 días).'], ['¿Cuál tiene comunidad?', 'Las dos: Hello Aurora con fotos de avistamientos y NowAurora con avistamientos y sitios votados por viajeros. La de Hello Aurora hoy es más grande.'], ['¿Hello Aurora tiene anuncios?', 'No, ni en la versión gratis ni en la Pro. NowAurora tampoco.']] },
    en: { lead: 'Hello Aurora is a good-looking app with no ads and a community that shares sighting photos. NowAurora does something similar on the web, completely free, and adds a public accuracy log and a 3-week outlook at no cost.',
      wins: ['Everything free: the 3-week outlook and per-spot odds are not paywalled.', 'Works on the web, nothing to install.', 'Clouds and the Moon go into one % per hour.', 'Date-based trip planner and destination guides.', 'Public accuracy log.'],
      lose: ['Its photo community is bigger and more active.', 'Substorm and nearby-sighting alerts.', 'Available in 10 languages, including Finnish, Norwegian and Swedish.', 'Native iPhone app.'],
      who: [['You want to see other people\'s photos live', 'Hello Aurora.'], ['You do not want to pay for a weeks-ahead outlook', 'NowAurora.'], ['You are planning a trip', 'NowAurora: planner and guides.']],
      faq: [['Is Hello Aurora free?', 'Yes, with paid Pro features (for example hotspots and the 27-day outlook).'], ['Which one has a community?', 'Both: Hello Aurora with sighting photos and NowAurora with sightings and traveller-voted spots. Hello Aurora\'s is bigger today.'], ['Does Hello Aurora have ads?', 'No, neither free nor Pro. Nor does NowAurora.']] },
  },
  aurorame: {
    es: { lead: 'AuroraMe y NowAurora hacen lo mismo: juntar Kp, nubes, oscuridad y luna en una sola cifra para tu sitio. La gran diferencia es el precio: en NowAurora todo es gratis; en AuroraMe la previsión de 72 horas y otras funciones son Premium, con suscripciones desde 6,99 $ a la semana.',
      wins: ['Todo gratis: 36 horas hora a hora y 3 semanas por destino sin pagar.', 'Registro público de aciertos: puedes comprobar cuántas veces acertamos.', 'Sin rastreo publicitario.', 'Planificador de viaje por fechas y sitios votados por viajeros.', 'Widget gratis para poner la previsión en tu web.'],
      lose: ['Más idiomas (17 en la app).', 'Globo 3D y buscador de la aurora más cercana.', 'Más guías en inglés.', 'App nativa en iPhone y Android.'],
      who: [['Si no quieres pagar suscripción', 'NowAurora.'], ['Si quieres un globo 3D vistoso', 'AuroraMe.'], ['Si quieres saber si la previsión acierta', 'NowAurora: lo publicamos cada noche.']],
      faq: [['¿AuroraMe es gratis?', 'Tiene versión gratis con límites (por ejemplo, 24 horas de previsión). Premium va de 6,99 $ a la semana a 54,99 $ al año según su ficha de la App Store.'], ['¿Cuál es más precisa?', 'Las dos usan datos parecidos. NowAurora publica cada noche lo que dijo y lo que pasó, así que puedes juzgarlo tú.'], ['¿Tienen web las dos?', 'Sí: auroraforecast.me y nowaurora.com.']] },
    en: { lead: 'AuroraMe and NowAurora do the same thing: combine Kp, clouds, darkness and the Moon into one number for your spot. The big difference is price: in NowAurora everything is free; in AuroraMe the 72-hour forecast and other features are Premium, with subscriptions from $6.99 a week.',
      wins: ['Everything free: 36 hours hour by hour and 3 weeks per destination at no cost.', 'Public accuracy log: you can check how often we get it right.', 'No ad tracking.', 'Date-based trip planner and traveller-voted spots.', 'Free widget to put the forecast on your site.'],
      lose: ['More languages (17 in the app).', '3D globe and nearest-aurora finder.', 'More English guides.', 'Native iPhone and Android apps.'],
      who: [['You do not want a subscription', 'NowAurora.'], ['You want a flashy 3D globe', 'AuroraMe.'], ['You want to know if the forecast is right', 'NowAurora: we publish it every night.']],
      faq: [['Is AuroraMe free?', 'There is a limited free version (for example 24 hours of forecast). Premium ranges from $6.99 a week to $54.99 a year according to its App Store listing.'], ['Which one is more accurate?', 'Both use similar data. NowAurora publishes every night what it said and what happened, so you can judge for yourself.'], ['Do both have a website?', 'Yes: auroraforecast.me and nowaurora.com.']] },
  },
  noaa: {
    es: { lead: 'El Centro de Predicción del Clima Espacial de la NOAA (SWPC) es la fuente oficial de EE. UU. y de él salen los datos que usan casi todas las apps, NowAurora incluida. Pero sus mapas y boletines están pensados para técnicos, en inglés, y no dicen si en tu sitio habrá nubes.',
      wins: ['Traduce los datos de la NOAA a una respuesta: un % para tu sitio y la mejor hora.', 'Añade las nubes, la oscuridad y la luna, que la NOAA no mete en su óvalo.', 'En 11 idiomas, con explicaciones sencillas.', 'Avisos al móvil con el % que elijas.', 'Registro público de aciertos.'],
      lose: ['Es la fuente oficial: sus datos van primero.', 'Alertas y avisos oficiales de tormenta.', 'Muchísimos más productos técnicos.'],
      who: [['Si quieres el dato oficial y sabes leerlo', 'NOAA SWPC.'], ['Si quieres saber si salir esta noche', 'NowAurora.']],
      faq: [['¿NowAurora usa datos de la NOAA?', 'Sí: el óvalo OVATION, el Kp y el viento solar. Encima añadimos nubes (MET Norway y FMI), oscuridad y luna. Lo contamos en «cómo calculamos».'], ['¿Por qué la NOAA dice que hay aurora y yo no la veo?', 'Porque su óvalo no cuenta las nubes ni la luz del Sol o la Luna en tu sitio. Por eso nuestro % puede ser bajo aunque el óvalo esté encima.'], ['¿La NOAA tiene app?', 'No tiene una app oficial de auroras; su web es la referencia.']] },
    en: { lead: 'NOAA\'s Space Weather Prediction Center (SWPC) is the official US source, and most apps, NowAurora included, use its data. But its maps and bulletins are built for specialists and do not tell you whether there will be clouds where you are.',
      wins: ['Turns NOAA data into an answer: one % for your spot and the best hour.', 'Adds clouds, darkness and the Moon, which NOAA\'s oval leaves out.', 'In 11 languages, with plain explanations.', 'Phone alerts at the % you choose.', 'Public accuracy log.'],
      lose: ['It is the official source: its data comes first.', 'Official storm watches and warnings.', 'Far more technical products.'],
      who: [['You want the official data and can read it', 'NOAA SWPC.'], ['You want to know whether to go out tonight', 'NowAurora.']],
      faq: [['Does NowAurora use NOAA data?', 'Yes: the OVATION oval, Kp and solar wind. On top we add clouds (MET Norway and FMI), darkness and the Moon. It is explained in «how it works».'], ['Why does NOAA show aurora but I cannot see it?', 'Because its oval does not account for clouds or sunlight and moonlight where you are. That is why our % can be low even with the oval overhead.'], ['Does NOAA have an app?', 'It has no official aurora app; its website is the reference.']] },
  },
};

// ---------- textos comunes ----------
export const CU = {
  es: { hub: { path: '/comparativa/', short: 'Comparativas', title: 'Comparativa de apps y webs de auroras: NowAurora frente a las demás', desc: 'Tablas comparativas de NowAurora con My Aurora Forecast, SpaceWeatherLive, Hello Aurora, AuroraMe y la NOAA: precio, anuncios, nubes, avisos e idiomas.', h1: 'Comparativa de apps y webs de auroras', lead: 'Tablas lado a lado, con datos comprobados en sus fichas y webs. Decimos también en qué nos ganan.' },
    vsTitle: n => `NowAurora vs ${n}: comparativa (2026)`, vsShort: n => `NowAurora vs ${n}`, vsDesc: n => `NowAurora frente a ${n}: precio, anuncios, nubes, previsión hora a hora y a semanas, avisos e idiomas. Tabla comparativa y para quién es cada una.`,
    h: { verdict: 'En resumen', wins: 'Dónde gana NowAurora', lose: 'Dónde gana', table: 'Tabla comparativa', who: '¿Cuál te conviene?', faq: 'Preguntas frecuentes', src: 'Fuentes', more: 'Otras comparativas', best: 'Las mejores apps de auroras' },
    feat: 'Función', checked: d => `Datos de las demás comprobados el ${d} en sus fichas de App Store y sus webs. Los precios son los de EE. UU. y pueden cambiar.`, open: 'Ver la previsión de esta noche', yes: 'Sí', no: 'No' },
  en: { hub: { path: '/en/compare/', short: 'Comparisons', title: 'Aurora app and website comparison: NowAurora vs the rest', desc: 'Side-by-side tables of NowAurora vs My Aurora Forecast, SpaceWeatherLive, Hello Aurora, AuroraMe and NOAA: price, ads, clouds, alerts and languages.', h1: 'Aurora app and website comparison', lead: 'Side-by-side tables, with data checked on their listings and websites. We also say where they beat us.' },
    vsTitle: n => `NowAurora vs ${n}: comparison (2026)`, vsShort: n => `NowAurora vs ${n}`, vsDesc: n => `NowAurora vs ${n}: price, ads, clouds, hourly and weeks-ahead forecasts, alerts and languages. Comparison table and who each one suits.`,
    h: { verdict: 'In short', wins: 'Where NowAurora wins', lose: 'Where it wins', table: 'Comparison table', who: 'Which one suits you?', faq: 'Frequently asked questions', src: 'Sources', more: 'Other comparisons', best: 'Best aurora apps' },
    feat: 'Feature', checked: d => `Other apps\' data checked on ${d} on their App Store listings and websites. Prices are US prices and may change.`, open: 'See tonight\'s forecast', yes: 'Yes', no: 'No' },
};

// ---------- páginas «mejor …» (las que venden) ----------
const SHOTS = l => ({ dial: `/img/app/dial-${l}.webp`, olk: `/img/app/olk-${l}.webp`, acc: `/img/app/acc-${l}.webp`, home: `/img/app/home-${l}.webp` });
export const BEST = {
  app: {
    es: { path: '/mejor-app-auroras/', short: 'Mejor app de auroras', title: 'Mejor app de auroras boreales (2026): la que te dice si salir esta noche', desc: 'La mejor app para ver auroras boreales en 2026: probabilidad para tu sitio con nubes y luna, hora a hora, avisos gratis y registro público de aciertos. Comparada con las demás.',
      kicker: 'Mejor app de auroras 2026', h1: 'Mejor app de auroras boreales: la que te dice si merece la pena salir', lead: 'Las demás te dan el Kp. NowAurora te da la respuesta: el % de verlas esta noche en tu sitio, con las nubes, la oscuridad y la luna ya contadas. Gratis, sin anuncios y sin registro.' },
    en: { path: '/en/best-aurora-app/', short: 'Best aurora app', title: 'Best aurora app (2026): the northern lights app that tells you whether to go out tonight', desc: 'The best app to see the northern lights in 2026: a chance for your spot with clouds and Moon, hour by hour, free alerts and a public accuracy log. Compared with the rest.',
      kicker: 'Best aurora app 2026', h1: 'Best aurora app: the one that tells you whether it is worth going out', lead: 'Other apps give you Kp. NowAurora gives you the answer: tonight\'s chance of seeing it at your spot, with clouds, darkness and the Moon already counted. Free, no ads, no sign-up.' },
  },
  free: {
    es: { path: '/mejor-app-auroras-gratis/', short: 'Mejor app de auroras gratis', title: 'Mejor app de auroras gratis (2026): todo incluido, sin anuncios ni suscripción', desc: 'La mejor app de auroras gratis: en NowAurora no hay versión de pago. Previsión hora a hora, 3 semanas por destino y avisos al móvil sin pagar ni registrarte. Qué limita la versión gratis de las demás.',
      kicker: 'Gratis de verdad', h1: 'Mejor app de auroras gratis: nada escondido tras un pago', lead: 'En la mayoría de apps de auroras lo útil es de pago: la previsión de 72 horas, los mejores sitios, los avisos sin anuncios. En NowAurora no hay versión Premium. Todo lo que ves es todo lo que hay, y es gratis.' },
    en: { path: '/en/best-free-aurora-app/', short: 'Best free aurora app', title: 'Best free aurora app (2026): everything included, no ads, no subscription', desc: 'The best free aurora app: NowAurora has no paid tier. Hour-by-hour forecast, 3 weeks per destination and phone alerts without paying or signing up. What other apps\' free versions hold back.',
      kicker: 'Actually free', h1: 'Best free aurora app: nothing hidden behind a paywall', lead: 'In most aurora apps the useful parts are paid: the 72-hour forecast, the best spots, ad-free alerts. NowAurora has no Premium tier. What you see is all there is, and it is free.' },
  },
  web: {
    es: { path: '/mejor-web-auroras/', short: 'Mejor web de previsión de auroras', title: 'Mejor web para ver la previsión de auroras (2026): sin descargar nada', desc: 'La mejor web de previsión de auroras boreales: abre nowaurora.com y ves el % de esta noche para tu sitio, la mejor hora y las nubes. Sin descargar, sin registro y en 11 idiomas.',
      kicker: 'Sin descargar nada', h1: 'Mejor web de previsión de auroras: funciona como una app, sin descargar', lead: 'No hace falta instalar nada para saber si esta noche habrá auroras. Abre NowAurora en el navegador del móvil y en dos segundos tienes el % para tu sitio. Si te gusta, la añades a la pantalla de inicio y funciona como una app, con avisos.' },
    en: { path: '/en/best-aurora-forecast-website/', short: 'Best aurora forecast website', title: 'Best aurora forecast website (2026): no download needed', desc: 'The best northern lights forecast website: open nowaurora.com and see tonight\'s chance for your spot, the best hour and clouds. No download, no sign-up, in 11 languages.',
      kicker: 'No download needed', h1: 'Best aurora forecast website: works like an app, no download', lead: 'You do not need to install anything to know whether there will be aurora tonight. Open NowAurora in your phone\'s browser and in two seconds you have the % for your spot. If you like it, add it to your home screen and it works like an app, with alerts.' },
  },
};

// bloques comunes de las páginas que venden (por idioma)
export const SELL = {
  es: {
    cta1: 'Ver la previsión de esta noche', cta2: 'Cómo instalarla en el móvil', live: 'En directo ahora mismo (Abisko):',
    pillars: [
      ['La respuesta, no el dato', 'Juntamos el Kp, el viento solar, las nubes de cada hora, la oscuridad y la luna en un solo %. Si dice 5 %, quédate en el hotel. Si dice 60 %, abrígate.', 'home'],
      ['Hora a hora, con la mejor marcada', 'Un reloj de 36 horas por colores y una ★ en la mejor hora de la noche, para que no salgas a las 21:00 si lo bueno es a las 2:00.', 'dial'],
      ['Las próximas 3 semanas', 'Cada destino tiene un calendario de 21 noches con la actividad prevista, la luna y las horas de oscuridad. Útil para elegir fechas antes de comprar el vuelo.', 'olk'],
      ['Comprobamos si acertamos', 'Cada tarde guardamos lo que dice la previsión y por la noche medimos lo que pasa. Lo publicamos todo, también los fallos. No conocemos otra app de auroras que lo haga.', 'acc'],
    ],
    more: [['🔔 Avisos gratis', 'Elige el % a partir del cual quieres que te avise el móvil. Sin registro.'], ['📍 Sitios votados', 'Los mejores sitios de cada destino, votados por viajeros que han estado allí.'], ['🗺 Mapa con nubes', 'Mueve el mapa y toca cualquier punto para ver su %.'], ['🧭 Planificador', 'Pon fechas y destino y te dice qué noches pintan mejor.'], ['🌍 11 idiomas', 'Español, inglés, francés, italiano, alemán, chino y neerlandés.'], ['🚫 Sin anuncios', 'Ni versión de pago, ni registro, ni datos personales.']],
    proofH: 'No te pedimos que te fíes: compruébalo', proof: 'En el registro público de aciertos ves, noche a noche y destino a destino, qué dijimos por la tarde y qué pasó. Si un día fallamos, ahí sale.', proofLink: 'Ver el registro de aciertos',
    vsH: 'Comparada con las demás', vsLead: 'Resumen honesto. En cada comparativa tienes la tabla completa y también lo que hacen mejor que nosotros.',
    vsLine: { 'my-aurora-forecast': 'Muy popular, con webcams. Gratis con anuncios; no mete las nubes en su probabilidad.', spaceweatherlive: 'La mejor para el clima espacial. Con anuncios; no da un % para tu sitio.', 'hello-aurora': 'Bonita y con comunidad de fotos. Lo mejor (hotspots, 27 días) es Pro.', aurorame: 'Muy parecida en la idea. Premium de 6,99 $/semana a 54,99 $/año.', noaa: 'La fuente oficial. Pensada para técnicos y sin nubes.' },
    installH: 'Instálala en 30 segundos', install: [['iPhone', 'Abre nowaurora.com en Safari, toca Compartir y luego «Añadir a pantalla de inicio». Para los avisos, ábrela desde ese icono.'], ['Android', 'Abre nowaurora.com en Chrome y toca «Instalar app» o, en el menú ⋮, «Añadir a pantalla de inicio». La app de Google Play llega a principios de 2027.'], ['Ordenador', 'Úsala en el navegador, sin más.']],
    honestH: 'Cuándo te conviene otra', honest: ['Si quieres datos técnicos del Sol (llamaradas, CME): SpaceWeatherLive.', 'Si quieres webcams en directo: My Aurora Forecast.', 'Si quieres una comunidad grande de fotos: Hello Aurora.', 'Si necesitas tu idioma y no está entre nuestros 7: casi todas las demás tienen más idiomas.'],
    by: 'Hecha por Jesús, ingeniero informático y coordinador de viajes en grupo, que ha llevado grupos a ver auroras a la Laponia finlandesa y sueca. La hizo porque ninguna app respondía a la pregunta que le hacían cada noche: «¿salimos o no?».',
    faq: [['¿Cuál es la mejor app para ver auroras boreales?', 'Depende de lo que busques. Para saber si salir esta noche en un sitio concreto, NowAurora: da un % que ya incluye nubes, oscuridad y luna, gratis y sin anuncios. Para datos técnicos del Sol, SpaceWeatherLive.'], ['¿NowAurora es gratis?', 'Sí, todo. No hay versión de pago ni anuncios. Nos financiamos con enlaces de afiliado a excursiones y seguros, que no cambian el precio para ti.'], ['¿Funciona en iPhone?', 'Sí. Se usa en Safari o se añade a la pantalla de inicio y funciona como una app, con avisos.'], ['¿Qué tan fiable es?', 'En el registro de aciertos lo puedes ver tú: cada noche publicamos qué dijimos y qué pasó en 22 destinos.'], ['¿Sirve para España?', 'Sí. Hay una página de auroras en España con el Kp que hace falta en cada zona; allí solo se ven con tormentas fuertes.']],
  },
  en: {
    cta1: 'See tonight\'s forecast', cta2: 'How to install it on your phone', live: 'Live right now (Abisko):',
    pillars: [
      ['The answer, not the data', 'We combine Kp, solar wind, each hour\'s clouds, darkness and the Moon into one %. If it says 5%, stay in. If it says 60%, wrap up warm.', 'home'],
      ['Hour by hour, best hour marked', 'A 36-hour colour dial with a ★ on the best hour of the night, so you do not go out at 9 pm when the good part is at 2 am.', 'dial'],
      ['The next 3 weeks', 'Every destination has a 21-night calendar with expected activity, the Moon and hours of darkness. Handy for picking dates before you book flights.', 'olk'],
      ['We check if we were right', 'Every afternoon we save what the forecast says and at night we measure what happens. We publish everything, misses included. We know of no other aurora app that does.', 'acc'],
    ],
    more: [['🔔 Free alerts', 'Pick the % at which your phone should alert you. No sign-up.'], ['📍 Voted spots', 'The best spots at each destination, voted by travellers who have been there.'], ['🗺 Map with clouds', 'Move the map and tap anywhere to see its %.'], ['🧭 Trip planner', 'Enter dates and destination and see which nights look best.'], ['🌍 11 languages', 'English, Spanish, French, Italian, German, Chinese and Dutch.'], ['🚫 No ads', 'No paid tier, no sign-up, no personal data.']],
    proofH: 'Don\'t take our word for it: check', proof: 'In the public accuracy log you can see, night by night and destination by destination, what we said in the afternoon and what happened. If we get it wrong, it shows.', proofLink: 'See the accuracy log',
    vsH: 'Compared with the rest', vsLead: 'An honest summary. Each comparison has the full table and also what they do better than us.',
    vsLine: { 'my-aurora-forecast': 'Very popular, with webcams. Free with ads; its odds do not include clouds.', spaceweatherlive: 'The best for space weather. Has ads; no % for your spot.', 'hello-aurora': 'Good-looking with a photo community. The best bits (hotspots, 27 days) are Pro.', aurorame: 'Very similar idea. Premium from $6.99/week to $54.99/year.', noaa: 'The official source. Built for specialists, no clouds.' },
    installH: 'Install it in 30 seconds', install: [['iPhone', 'Open nowaurora.com in Safari, tap Share, then «Add to Home Screen». For alerts, open it from that icon.'], ['Android', 'Open nowaurora.com in Chrome and tap «Install app» or, in the ⋮ menu, «Add to Home screen». The Google Play app arrives in early 2027.'], ['Desktop', 'Just use it in your browser.']],
    honestH: 'When another one suits you better', honest: ['If you want technical solar data (flares, CMEs): SpaceWeatherLive.', 'If you want live webcams: My Aurora Forecast.', 'If you want a big photo community: Hello Aurora.', 'If you need your language and it is not among our 7: most others have more languages.'],
    by: 'Made by Jesús, a software engineer and group-trip coordinator who has taken groups to see the aurora in Finnish and Swedish Lapland. He built it because no app answered the question he got every night: «do we go out or not?».',
    faq: [['What is the best app to see the northern lights?', 'It depends on what you want. To know whether to go out tonight at a specific place, NowAurora: it gives a % that already includes clouds, darkness and the Moon, free and with no ads. For technical solar data, SpaceWeatherLive.'], ['Is NowAurora free?', 'Yes, everything. No paid tier and no ads. We are funded by affiliate links to tours and insurance, which do not change the price for you.'], ['Does it work on iPhone?', 'Yes. Use it in Safari or add it to your home screen and it works like an app, with alerts.'], ['How reliable is it?', 'You can see it yourself in the accuracy log: every night we publish what we said and what happened at 22 destinations.'], ['Does it work in the UK or the US?', 'Yes. There are pages for the UK and every northern US state with the Kp each area needs.']],
  },
};
// matices por página (lo que cambia entre app, gratis y web)
// palabras clave por página: un bloque de texto y preguntas propias (van antes de las comunes)
export const BEST_KW = {
  app: {
    es: { h: 'Qué buscar en una app de auroras boreales', p: ['Si buscas la mejor app para ver auroras boreales, fíjate en una cosa antes que en el diseño: ¿te dice si vas a verlas tú, en tu sitio, esta noche? Muchas aplicaciones de auroras muestran el índice Kp o el óvalo de la NOAA, que dicen cuánta actividad hay, pero no si el cielo estará despejado ni si será de noche cerrada. Una buena app de previsión de auroras tiene que juntar las nubes de cada hora, la oscuridad, la luna y la actividad solar en una respuesta clara.', 'NowAurora funciona igual en iPhone y Android, porque se instala desde el navegador como una app (sin pasar por la tienda) y manda avisos al móvil. Sirve para Laponia, Noruega, Islandia, Escocia, Canadá o Alaska, y también para saber si la aurora se verá desde España u otros países del sur cuando hay tormenta.'],
      faq: [['¿Cuál es la mejor app de auroras para iPhone?', 'NowAurora funciona en iPhone desde Safari: «Compartir» → «Añadir a pantalla de inicio» y ya tienes la app con avisos. Si prefieres una app de la App Store, My Aurora Forecast y Hello Aurora son las más conocidas; mira nuestras comparativas para ver en qué se diferencian.'], ['¿Y la mejor app de auroras para Android?', 'En Android, NowAurora se instala desde Chrome con «Instalar app» y está también en Google Play. Da el mismo % con nubes, la previsión hora a hora y avisos gratis.'], ['¿Qué app de auroras usar en Islandia o Laponia?', 'Una que tenga en cuenta las nubes, porque allí la actividad casi siempre basta y lo que decide es el cielo. NowAurora tiene páginas propias para Reikiavik, Akureyri, Rovaniemi, Levi, Abisko, Kiruna, Tromsø y más, con los mejores sitios votados.']] },
    en: { h: 'What to look for in a northern lights app', p: ['If you are looking for the best aurora app, check one thing before the design: does it tell you whether you will see it, at your spot, tonight? Many aurora apps show the Kp index or NOAA\'s oval, which tell you how much activity there is, but not whether the sky will be clear or fully dark. A good aurora forecast app has to combine each hour\'s clouds, darkness, the Moon and solar activity into one clear answer.', 'NowAurora works the same on iPhone and Android, because it installs from the browser like an app (no app store needed) and sends phone alerts. It covers Lapland, Norway, Iceland, Scotland, Canada and Alaska, and also tells you whether the aurora will reach the UK, the Netherlands or the northern US during a storm.'],
      faq: [['What is the best aurora app for iPhone?', 'NowAurora works on iPhone from Safari: «Share» → «Add to Home Screen» and you have the app with alerts. If you prefer an App Store app, My Aurora Forecast and Hello Aurora are the best known; see our comparisons for how they differ.'], ['And the best aurora app for Android?', 'On Android, NowAurora installs from Chrome with «Install app» and is also on Google Play. It gives the same cloud-aware %, the hour-by-hour forecast and free alerts.'], ['Which aurora app should I use in Iceland or Lapland?', 'One that accounts for clouds, because there activity is almost always enough and the sky decides. NowAurora has its own pages for Reykjavik, Akureyri, Rovaniemi, Levi, Abisko, Kiruna, Tromsø and more, with the best spots voted by travellers.']] },
  },
  free: {
    es: { h: 'Una app de auroras gratis de verdad', p: ['Casi todas las apps de auroras gratis tienen trampa: anuncios a pantalla completa, previsión limitada a 24 horas o los avisos y los mejores sitios reservados a la versión Pro. Buscar «app auroras gratis» suele acabar en una prueba de 7 días que se convierte en suscripción.', 'NowAurora es gratis sin versión de pago: la previsión hora a hora, las 3 semanas por destino, el mapa con nubes, los avisos al móvil y los sitios votados están para todos, sin registro y sin anuncios. Si algún día ponemos publicidad, será discreta y lo explicaremos en la página de privacidad antes de hacerlo.'],
      faq: [['¿Hay alguna app de auroras gratis sin anuncios?', 'Sí: NowAurora no tiene anuncios ni versión de pago. Otras apps son gratis pero con publicidad, o cobran por quitarla o por funciones como la previsión de 72 horas.'], ['¿Los avisos de auroras son gratis?', 'En NowAurora sí, sin límite y sin registrarte: eliges el destino y el % a partir del cual quieres que te avise el móvil.']] },
    en: { h: 'A genuinely free aurora app', p: ['Almost every free aurora app has a catch: full-screen ads, forecasts limited to 24 hours, or alerts and the best spots kept for the Pro version. Searching for a "free aurora app" often ends in a 7-day trial that turns into a subscription.', 'NowAurora is free with no paid tier: the hour-by-hour forecast, the 3-week outlook per destination, the cloud map, phone alerts and voted spots are for everyone, with no sign-up and no ads. If we ever add advertising, it will be discreet and we will explain it on the privacy page first.'],
      faq: [['Is there a free aurora app with no ads?', 'Yes: NowAurora has no ads and no paid version. Other apps are free but with ads, or charge to remove them or for features such as the 72-hour forecast.'], ['Are aurora alerts free?', 'On NowAurora, yes, unlimited and with no sign-up: choose the destination and the % at which your phone should alert you.']] },
  },
  web: {
    es: { h: 'Previsión de auroras online, sin instalar nada', p: ['Si buscas una web de previsión de auroras boreales, lo normal es acabar en páginas con muchos gráficos técnicos (Kp, Bz, viento solar) que hay que saber interpretar. NowAurora hace esa interpretación por ti: abres la web, eliges tu sitio o tu destino y ves el % de esta noche, la mejor hora y si habrá nubes.', 'La web funciona en el móvil, la tablet o el ordenador, en 11 idiomas, y la puedes añadir a la pantalla de inicio para usarla como una app con avisos. Para los que quieren ir más allá, la página del índice Kp en directo tiene los datos técnicos y la previsión de 3 días.'],
      faq: [['¿Cuál es la mejor web para ver la previsión de auroras?', 'Para saber si verás auroras en un sitio concreto, una que combine actividad, nubes, oscuridad y luna, como NowAurora. Para datos técnicos del Sol, SpaceWeatherLive o la NOAA.'], ['¿Hay previsión de auroras en tiempo real?', 'Sí: NowAurora actualiza la actividad solar cada pocos minutos y las nubes cada hora, y lo convierte en un % para tu sitio en tiempo real.']] },
    en: { h: 'Online aurora forecast, nothing to install', p: ['If you look for an aurora forecast website, you usually end up on pages full of technical charts (Kp, Bz, solar wind) that you have to know how to read. NowAurora does that reading for you: open the site, pick your spot or destination and see tonight\'s chance, the best hour and whether it will be cloudy.', 'The site works on phone, tablet or computer, in 11 languages, and you can add it to your home screen to use it as an app with alerts. For those who want more, the live Kp index page has the technical data and the 3-day forecast.'],
      faq: [['What is the best website for the aurora forecast?', 'To know whether you will see aurora at a specific place, one that combines activity, clouds, darkness and the Moon, like NowAurora. For technical solar data, SpaceWeatherLive or NOAA.'], ['Is there a real-time aurora forecast?', 'Yes: NowAurora updates solar activity every few minutes and clouds every hour, and turns it into a real-time % for your spot.']] },
  },
};
export const BEST_X = {
  free: {
    es: { tH: 'Qué es de pago en las demás', t: [['My Aurora Forecast', 'Quitar anuncios (Pro, 3,99 $)'], ['Hello Aurora', 'Hotspots, previsión de 27 días, resumen de la noche (Pro)'], ['AuroraMe', 'Previsión de 72 horas y más (Premium, de 6,99 $/semana a 54,99 $/año)'], ['SpaceWeatherLive', 'Quitar anuncios, archivo completo (Pro)'], ['NowAurora', 'Nada']] },
    en: { tH: 'What is paid in the others', t: [['My Aurora Forecast', 'Removing ads (Pro, $3.99)'], ['Hello Aurora', 'Hotspots, 27-day outlook, last night summary (Pro)'], ['AuroraMe', '72-hour forecast and more (Premium, $6.99/week to $54.99/year)'], ['SpaceWeatherLive', 'Removing ads, full archive (Pro)'], ['NowAurora', 'Nothing']] },
  },
  web: {
    es: { tH: 'Webs de previsión de auroras', t: [['NowAurora', '% para tu sitio con nubes y luna, hora a hora, 3 semanas, 11 idiomas'], ['SpaceWeatherLive', 'Clima espacial completo, con anuncios'], ['NOAA SWPC', 'Datos oficiales, para técnicos, en inglés'], ['AuroraMe', 'Previsión por ciudad; lo completo, en la app de pago']] },
    en: { tH: 'Aurora forecast websites', t: [['NowAurora', '% for your spot with clouds and Moon, hourly, 3 weeks, 11 languages'], ['SpaceWeatherLive', 'Full space weather, with ads'], ['NOAA SWPC', 'Official data, for specialists'], ['AuroraMe', 'City forecasts; the full thing in the paid app']] },
  },
};
export { SHOTS };
