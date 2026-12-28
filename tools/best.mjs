// Páginas «mejor app / mejor app gratis / mejor web» (rehechas el 28 dic 2026 a petición de Jesús:
// «NO REPLICAR PAGINAS SIN SENTIDO»). Cada una tiene su propio enfoque, estructura y preguntas:
//   app  → qué debe hacer una buena app de auroras y cómo lo resuelve NowAurora (capturas)
//   free → qué es gratis de verdad, qué cobran otras y cómo nos financiamos
//   web  → usarla en el navegador sin instalar nada, paso a paso, e idiomas
// Sin elogiar a la competencia: competimos con lo que hacemos. Cifras de destinos/idiomas: se calculan al generar (n.d, n.l).
// Bloques: ['list', h, p, [[título, texto]]] · ['shots', h, p, [[img, pie]]] · ['table', h, p, cabecera, filas] · ['steps', h, p, [pasos]] · ['text', h, [párrafos]]

export const BEST2 = {
  app: {
    es: n => ({
      intro: 'Una app de auroras tiene que contestar a una sola pregunta: ¿salgo esta noche o no? NowAurora te da la respuesta en un número, para tu sitio y hora a hora.',
      blocks: [
        ['list', 'Lo que debe hacer una buena app de auroras', 'Antes que el diseño o las fotos, fíjate en si cumple esto. Es lo que buscamos nosotros cuando llevamos grupos a ver auroras.', [
          ['Contar las nubes', 'Con el cielo cubierto no se ve nada aunque haya tormenta solar. El % de NowAurora mete las nubes de cada hora de varios modelos meteorológicos.'],
          ['Saber si es de noche', 'En Laponia en marzo o en Islandia en septiembre hay pocas horas de oscuridad. Las horas de crepúsculo y la luna llena bajan la probabilidad.'],
          ['Darte un % para tu sitio', 'El índice Kp dice cuánta actividad hay en el planeta, no si la verás tú. Cada destino tiene su propio %, y también cualquier punto del mapa.'],
          ['Marcar la mejor hora', 'Un reloj de 36 horas por colores con una ★ en el mejor momento de la noche. Así no sales a las nueve si lo bueno es a las dos.'],
          ['Avisarte sin agobiar', 'Tú eliges el % a partir del cual te avisa el móvil. Si no pasa, no te escribe.'],
          ['Demostrar que acierta', 'Publicamos cada noche qué dijimos y qué pasó, también los fallos.'],
        ]],
        ['shots', 'Así se ve en el móvil', 'Tres pantallas que usarás cada noche de viaje.', [
          ['home', 'La respuesta de esta noche y los mejores sitios ahora'], ['dial', 'El reloj de 36 horas con la mejor hora marcada'], ['olk', 'Las próximas 3 semanas para elegir fechas'],
        ]],
        ['text', 'En iPhone y en Android', [
          'En iPhone se abre en Safari y se añade a la pantalla de inicio: funciona como una app, con su icono y con avisos. En Android se instala desde Chrome con «Instalar app», y muy pronto también desde Google Play.',
          `Sirve para ${n.d} destinos de auroras, de Laponia y Noruega a Islandia, Canadá, Alaska, Nueva Zelanda o Ushuaia, y para saber si se verá desde España cuando hay una tormenta fuerte. Está en ${n.l} idiomas.`,
        ]],
      ],
      faq: [
        ['¿Cuál es la mejor app para ver auroras boreales?', 'La que te dice si las verás tú, esta noche y en tu sitio. Para eso tiene que juntar la actividad solar con las nubes, la oscuridad y la luna. NowAurora lo hace y lo resume en un %, hora a hora, gratis y sin registro.'],
        ['¿Cuál es la mejor app de auroras para iPhone?', 'NowAurora funciona en iPhone desde Safari: «Compartir» y «Añadir a pantalla de inicio». Desde ese icono recibes los avisos como en cualquier app.'],
        ['¿Y para Android?', 'En Android se instala desde Chrome con «Instalar app». La versión de Google Play llega muy pronto, con lo mismo: el %, la mejor hora y los avisos.'],
        ['¿Qué app usar en Islandia o en Laponia?', 'Una que cuente las nubes, porque allí la actividad casi siempre llega y lo que decide es el cielo. NowAurora tiene página propia para Reikiavik, Akureyri, Rovaniemi, Levi, Abisko, Kiruna, Tromsø y el resto, con los mejores sitios votados.'],
      ],
    }),
    en: n => ({
      intro: 'An aurora app has to answer one question: do I go out tonight or not? NowAurora gives you the answer as a number, for your spot and hour by hour.',
      blocks: [
        ['list', 'What a good aurora app should do', 'Before design or photos, check this. It is what we look for when we take groups to see the aurora.', [
          ['Count the clouds', 'Under cloud you see nothing, storm or no storm. NowAurora\'s % includes each hour\'s clouds from several weather models.'],
          ['Know whether it is dark', 'Lapland in March or Iceland in September have few dark hours. Twilight and a full Moon lower the chance.'],
          ['Give a % for your spot', 'Kp tells you how active the planet is, not whether you will see it. Every destination has its own %, and so does any point on the map.'],
          ['Mark the best hour', 'A 36-hour colour dial with a ★ on the best moment of the night, so you do not go out at 9 pm when the good part is at 2 am.'],
          ['Alert you without nagging', 'You pick the % at which your phone alerts you. If it does not happen, it stays quiet.'],
          ['Prove it is right', 'Every night we publish what we said and what happened, misses included.'],
        ]],
        ['shots', 'What it looks like on your phone', 'Three screens you will use every night of your trip.', [
          ['home', 'Tonight\'s answer and the best spots right now'], ['dial', 'The 36-hour dial with the best hour marked'], ['olk', 'The next 3 weeks, to pick your dates'],
        ]],
        ['text', 'On iPhone and Android', [
          'On iPhone, open it in Safari and add it to your home screen: it works like an app, with its icon and alerts. On Android, install it from Chrome with «Install app», and very soon from Google Play too.',
          `It covers ${n.d} aurora destinations, from Lapland and Norway to Iceland, Canada, Alaska, New Zealand and Ushuaia, and tells you whether it will reach the UK when a strong storm hits. It is available in ${n.l} languages.`,
        ]],
      ],
      faq: [
        ['What is the best app to see the northern lights?', 'The one that tells you whether you will see them, tonight, at your spot. That means combining solar activity with clouds, darkness and the Moon. NowAurora does it and sums it up as a %, hour by hour, free and with no sign-up.'],
        ['What is the best aurora app for iPhone?', 'NowAurora works on iPhone from Safari: «Share» then «Add to Home Screen». From that icon you get alerts like any other app.'],
        ['And for Android?', 'On Android, install it from Chrome with «Install app». The Google Play version is coming very soon, with the same %, best hour and alerts.'],
        ['Which app should I use in Iceland or Lapland?', 'One that counts clouds, because there activity is almost always enough and the sky decides. NowAurora has its own page for Reykjavik, Akureyri, Rovaniemi, Levi, Abisko, Kiruna, Tromsø and the rest, with the best spots voted by travellers.'],
      ],
    }),
  },
  free: {
    es: n => ({
      intro: 'En NowAurora no hay versión Premium. La previsión hora a hora, las 3 semanas, los avisos y los mejores sitios son gratis para todos, sin registro y sin anuncios.',
      blocks: [
        ['table', 'Lo que en otras apps se paga', 'Es lo que suele quedar detrás de una suscripción o de una prueba de 7 días. Precios comprobados en sus tiendas en diciembre de 2026.', ['Función', 'NowAurora', 'Lo habitual en otras apps'], [
          ['Previsión de 72 horas o más', 'Gratis', 'De pago en AuroraMe (Premium)'],
          ['Previsión a largo plazo (3-4 semanas)', 'Gratis, 21 noches por destino', 'De pago en Hello Aurora (Pro)'],
          ['Mejores sitios cerca de ti', 'Gratis, votados por viajeros', 'De pago en Hello Aurora (hotspots)'],
          ['Usarla sin anuncios', 'Siempre', 'Pagando en My Aurora Forecast o SpaceWeatherLive'],
        ]],
        ['list', 'Gratis, ¿y cómo se mantiene?', 'Preferimos contarlo claro.', [
          ['Enlaces de afiliado', 'Si reservas una excursión o un seguro de viaje desde nuestros enlaces, la agencia nos paga una pequeña comisión. A ti te cuesta lo mismo.'],
          ['Sin vender datos', 'No pedimos registro ni correo. Los avisos funcionan con el permiso de notificaciones del navegador y puedes quitarlos cuando quieras.'],
          ['Sin trampas', 'No hay prueba gratis que se convierta en suscripción ni funciones bloqueadas. Si algún día cambia algo, lo explicaremos antes en la página de privacidad.'],
        ]],
        ['steps', 'Empieza en 10 segundos', '', ['Abre nowaurora.com en el móvil.', 'Toca «Mi ubicación» o elige tu destino.', 'Si quieres que te avise, pulsa «Avisarme» y elige el %.']],
      ],
      faq: [
        ['¿Hay alguna app de auroras gratis y sin anuncios?', 'Sí, NowAurora: no tiene anuncios ni versión de pago, y no pide registro.'],
        ['¿Los avisos de auroras son gratis?', 'En NowAurora sí, sin límite: eliges el destino y el % a partir del cual quieres que te avise el móvil.'],
        ['¿Por qué es gratis?', 'Porque se financia con enlaces de afiliado a excursiones y seguros de viaje, que no cambian el precio para ti.'],
        ['¿Tengo que dar mi correo?', 'No. No hay cuentas ni registro.'],
      ],
    }),
    en: n => ({
      intro: 'NowAurora has no Premium tier. The hour-by-hour forecast, the 3-week outlook, alerts and the best spots are free for everyone, with no sign-up and no ads.',
      blocks: [
        ['table', 'What other apps charge for', 'This is what usually sits behind a subscription or a 7-day trial. Prices checked in their stores in December 2026.', ['Feature', 'NowAurora', 'Usual in other apps'], [
          ['72-hour forecast or longer', 'Free', 'Paid in AuroraMe (Premium)'],
          ['Long-range outlook (3-4 weeks)', 'Free, 21 nights per destination', 'Paid in Hello Aurora (Pro)'],
          ['Best spots near you', 'Free, voted by travellers', 'Paid in Hello Aurora (hotspots)'],
          ['Using it without ads', 'Always', 'Paid in My Aurora Forecast or SpaceWeatherLive'],
        ]],
        ['list', 'Free, so how is it funded?', 'We would rather say it plainly.', [
          ['Affiliate links', 'If you book a tour or travel insurance through our links, the company pays us a small commission. You pay the same.'],
          ['No selling data', 'No sign-up, no email. Alerts use your browser\'s notification permission and you can turn them off any time.'],
          ['No catches', 'No free trial that turns into a subscription and no locked features. If anything ever changes, we will explain it on the privacy page first.'],
        ]],
        ['steps', 'Start in 10 seconds', '', ['Open nowaurora.com on your phone.', 'Tap «My location» or pick your destination.', 'For alerts, tap «Alert me» and choose the %.']],
      ],
      faq: [
        ['Is there a free aurora app with no ads?', 'Yes, NowAurora: no ads, no paid version and no sign-up.'],
        ['Are aurora alerts free?', 'On NowAurora, yes, unlimited: choose the destination and the % at which your phone should alert you.'],
        ['Why is it free?', 'It is funded by affiliate links to tours and travel insurance, which do not change the price for you.'],
        ['Do I have to give my email?', 'No. There are no accounts and no sign-up.'],
      ],
    }),
  },
  web: {
    es: n => ({
      intro: 'No hace falta descargar nada para saber si esta noche habrá auroras. Abres nowaurora.com y en dos segundos tienes el % para tu sitio, la mejor hora y las nubes.',
      blocks: [
        ['steps', 'Cómo se usa', 'Desde el móvil, la tablet o el ordenador.', ['Entra en nowaurora.com.', 'Pulsa «Mi ubicación», pega un enlace de Google Maps o elige un destino.', 'Mira el % de esta noche y la ★ de la mejor hora.', 'Si te gusta, añádela a la pantalla de inicio: se queda como una app y te puede avisar.']],
        ['list', 'Qué encuentras en la web', 'Todo en abierto, sin cuentas.', [
          ['Previsión para cualquier punto', 'Toca el mapa o pega un enlace y calcula el % para ese sitio exacto.'],
          ['Índice Kp en directo', 'Para los que quieren el dato técnico: Kp, viento solar, Bz, avisos de la NOAA y magnetómetros.'],
          ['Planificador de viaje', 'Pones fechas y destino y te dice qué noches pintan mejor.'],
          ['Guías', 'Cuándo ir, dónde, cuántas noches y qué llevar, explicado para quien va por primera vez.'],
          ['Registro de aciertos', 'Lo que dijimos cada tarde y lo que pasó cada noche.'],
          ['Widget para tu web', 'Si tienes un alojamiento o un blog, puedes poner la previsión en tu página.'],
        ]],
        ['text', `En ${n.l} idiomas`, ['La web está en español, inglés, francés, italiano, alemán, neerlandés, sueco, noruego, finés, ruso y chino. Cambia el idioma desde el menú y la página se queda en el tuyo.']],
      ],
      faq: [
        ['¿Cuál es la mejor web para ver la previsión de auroras?', 'Para saber si verás auroras en un sitio concreto, una que combine la actividad solar con las nubes, la oscuridad y la luna, como NowAurora. Funciona en el navegador, sin instalar nada.'],
        ['¿Hay previsión de auroras en tiempo real?', 'Sí. NowAurora actualiza la actividad solar cada pocos minutos y las nubes cada hora, y recalcula el % para tu sitio.'],
        ['¿Funciona en el ordenador?', 'Sí, en cualquier navegador. En el móvil además se puede añadir a la pantalla de inicio.'],
      ],
    }),
    en: n => ({
      intro: 'You do not need to download anything to know whether there will be aurora tonight. Open nowaurora.com and in two seconds you have the % for your spot, the best hour and the clouds.',
      blocks: [
        ['steps', 'How it works', 'On your phone, tablet or computer.', ['Go to nowaurora.com.', 'Tap «My location», paste a Google Maps link or pick a destination.', 'Check tonight\'s % and the ★ on the best hour.', 'If you like it, add it to your home screen: it stays like an app and can alert you.']],
        ['list', 'What you will find on the site', 'All open, no accounts.', [
          ['A forecast for any spot', 'Tap the map or paste a link and get the % for that exact place.'],
          ['Live Kp index', 'For those who want the technical data: Kp, solar wind, Bz, NOAA alerts and magnetometers.'],
          ['Trip planner', 'Enter dates and destination and see which nights look best.'],
          ['Guides', 'When to go, where, how many nights and what to pack, explained for first-timers.'],
          ['Accuracy log', 'What we said each afternoon and what happened each night.'],
          ['Widget for your site', 'If you run a lodge or a blog, you can put the forecast on your page.'],
        ]],
        ['text', `In ${n.l} languages`, ['The site is in English, Spanish, French, Italian, German, Dutch, Swedish, Norwegian, Finnish, Russian and Chinese. Switch language from the menu and the site stays in yours.']],
      ],
      faq: [
        ['What is the best website for the aurora forecast?', 'To know whether you will see aurora at a specific place, one that combines solar activity with clouds, darkness and the Moon, like NowAurora. It works in the browser, nothing to install.'],
        ['Is there a real-time aurora forecast?', 'Yes. NowAurora updates solar activity every few minutes and clouds every hour, and recalculates the % for your spot.'],
        ['Does it work on a computer?', 'Yes, in any browser. On a phone you can also add it to your home screen.'],
      ],
    }),
  },
};
export const BEST_UI = {
  es: { others: 'También te puede interesar', cmp: 'Comparativa completa de apps y webs de auroras', acc: 'Registro público de aciertos', cta1: 'Ver la previsión de esta noche' },
  en: { others: 'You may also like', cmp: 'Full comparison of aurora apps and websites', acc: 'Public accuracy log', cta1: 'See tonight\'s forecast' },
};
