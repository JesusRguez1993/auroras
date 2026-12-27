// Guías prácticas nuevas (27 dic 2026), ideas a partir de lo que más se busca. De momento es/en.
// Formato de tools/guides.mjs (sec con p/ul/table/after, faq, src opcional).
const NOAA_SRC = ['NOAA SWPC: Aurora 30-minute forecast', 'https://www.swpc.noaa.gov/products/aurora-30-minute-forecast'];

const TONIGHT = {
  id: 'esta-noche', dests: ['rovaniemi', 'tromso', 'abisko', 'reikiavik'],
  slug: { es: 'vere-auroras-esta-noche', en: 'will-i-see-northern-lights-tonight' },
  es: {
    title: '¿Veré auroras esta noche? Cómo decidirlo en 2 minutos',
    short: '¿Veré auroras esta noche?',
    desc: 'Las 4 cosas que deciden si verás auroras esta noche (actividad, nubes, oscuridad y luna), en qué orden mirarlas y a partir de qué % merece la pena salir.',
    lead: 'Esta es la pregunta que nos hacían cada noche en los viajes a Laponia. La respuesta depende de cuatro cosas y se puede decidir en dos minutos. Te contamos cuáles son, en qué orden mirarlas y cuándo merece la pena abrigarse y salir.',
    sec: [
      { h: 'La respuesta corta', p: ['Abre la previsión de tu sitio y mira el % de esta noche y la mejor hora. Ese % ya junta las cuatro cosas: actividad solar, nubes, oscuridad y luna. Como regla práctica:'],
        table: { head: ['% de NowAurora', 'Qué hacer'], rows: [['0-10 %', 'Quédate dentro. Echa un vistazo por la ventana si te despiertas.'], ['10-25 %', 'Merece la pena si estás cerca de un sitio oscuro. Activa un aviso.'], ['25-50 %', 'Sal a la hora marcada con ★ y date una hora.'], ['Más del 50 %', 'Sal ya: alta probabilidad de aurora visible.']] } },
      { h: '1. Las nubes', p: ['Es lo primero que hay que mirar y lo que más noches estropea. Con el cielo tapado no verás nada aunque haya una tormenta enorme. La buena noticia: las nubes cambian rápido y a menudo hay claros a 30-50 km. En el mapa de nuestra previsión puedes activar la capa de nubes y buscar hacia dónde moverte.'] },
      { h: '2. La oscuridad', p: ['Hace falta noche cerrada, con el Sol más de 12° bajo el horizonte. En Laponia eso deja fuera las noches de mayo a mediados de agosto. En pleno invierno puede haber auroras desde media tarde.', 'Lejos de las luces también cuenta: unos pocos kilómetros fuera del pueblo cambian mucho lo que ves.'] },
      { h: '3. La actividad (el Kp)', p: ['El índice Kp mide cuánto se agita el campo magnético de la Tierra. En el norte de Laponia, Tromsø o Islandia basta con Kp 2-3 si el cielo está despejado. En el sur de Escandinavia o Escocia hace falta 5 o más, y en España, 8-9. Lo explicamos en la {guide:kp}.', 'Ojo: el Kp es una media de 3 horas y llega con retraso. Dos datos en directo que avisan antes son el Bz (si es negativo, mejor) y la velocidad del viento solar.'] },
      { h: '4. La luna', p: ['La luna llena apaga las auroras débiles, pero no las fuertes. Si la actividad es justa y hay luna llena, es más difícil. Lo tienes en la guía de {guide:luna}.'] },
      { h: 'A qué hora salir', p: ['La actividad suele ser mayor entre las 21:00 y la 1:00 hora local, cerca de la medianoche magnética. Pero puede aparecer en cualquier momento de la noche. La ★ del reloj de 36 horas marca la mejor hora según la previsión.', 'Consejo de viaje: sal 15-20 minutos antes de la hora buena, deja que los ojos se acostumbren y haz una foto de prueba hacia el norte. El móvil ve la aurora antes que tus ojos.'] },
      { h: 'Si dudas, que te avise el móvil', p: ['Activa un aviso con un umbral bajo (10-20 %): te llega al móvil si la probabilidad sube, sin tener que mirar cada hora. Es gratis y no hace falta registrarse.'] },
    ],
    faq: [['¿Cómo sé si habrá auroras esta noche?', 'Mira cuatro cosas: nubes, oscuridad, actividad (Kp) y luna. Nuestra previsión las junta en un % para tu sitio y te dice la mejor hora.'], ['¿Qué Kp necesito para ver auroras esta noche?', 'Depende de dónde estés: en Laponia o Islandia, 2-3; en el sur de Escandinavia o Escocia, 5; en el centro de Europa, 7; en España, 8-9.'], ['¿A qué hora se ven las auroras?', 'Sobre todo entre las 21:00 y la 1:00 hora local, aunque pueden salir en cualquier momento de la noche.'], ['¿Puedo ver auroras con nubes?', 'No a través de nubes gruesas. Con nubes finas o claros, a veces sí. Busca claros moviéndote unos kilómetros.']],
  },
  en: {
    title: 'Will I see the northern lights tonight? How to decide in 2 minutes',
    short: 'Will I see the aurora tonight?',
    desc: 'The 4 things that decide whether you will see the aurora tonight (activity, clouds, darkness and Moon), the order to check them and at what % it is worth going out.',
    lead: 'This is the question we got every night on trips to Lapland. The answer depends on four things and you can decide in two minutes. Here is what they are, the order to check them and when it is worth wrapping up and going out.',
    sec: [
      { h: 'The short answer', p: ['Open the forecast for your spot and look at tonight\'s % and the best hour. That % already combines the four things: solar activity, clouds, darkness and the Moon. As a rule of thumb:'],
        table: { head: ['NowAurora %', 'What to do'], rows: [['0-10%', 'Stay in. Glance out of the window if you wake up.'], ['10-25%', 'Worth it if you are near a dark spot. Turn on an alert.'], ['25-50%', 'Go out at the ★ hour and give it an hour.'], ['Over 50%', 'Go now: high chance of visible aurora.']] } },
      { h: '1. Clouds', p: ['Check them first: they ruin more nights than anything. Under a cloudy sky you will see nothing, even in a huge storm. The good news: clouds move fast and there is often clear sky 30-50 km away. On our forecast map you can switch on the cloud layer and see where to drive.'] },
      { h: '2. Darkness', p: ['You need proper night, with the Sun more than 12° below the horizon. In Lapland that rules out May to mid-August. In midwinter aurora can appear from mid-afternoon.', 'Getting away from lights matters too: a few kilometres out of town changes what you see.'] },
      { h: '3. Activity (Kp)', p: ['The Kp index measures how disturbed Earth\'s magnetic field is. In northern Lapland, Tromsø or Iceland Kp 2-3 is enough with clear skies. In southern Scandinavia or Scotland you need 5 or more. Details in the {guide:kp}.', 'Note: Kp is a 3-hour average and lags behind. Two live values that warn earlier are Bz (negative is better) and solar wind speed.'] },
      { h: '4. The Moon', p: ['A full moon washes out faint aurora but not strong displays. With borderline activity and a full moon it gets harder. See the {guide:luna} guide.'] },
      { h: 'What time to go out', p: ['Activity tends to peak between 9 pm and 1 am local time, near magnetic midnight. But it can show at any time of night. The ★ on the 36-hour dial marks the best forecast hour.', 'Trip tip: head out 15-20 minutes before the good hour, let your eyes adjust and take a test photo to the north. Your phone sees the aurora before your eyes do.'] },
      { h: 'Not sure? Let your phone tell you', p: ['Turn on an alert with a low threshold (10-20%): your phone gets a notification if the chance rises, so you do not have to check every hour. Free, no sign-up.'] },
    ],
    faq: [['How do I know if there will be aurora tonight?', 'Check four things: clouds, darkness, activity (Kp) and the Moon. Our forecast combines them into one % for your spot and tells you the best hour.'], ['What Kp do I need tonight?', 'It depends where you are: Lapland or Iceland, 2-3; southern Scandinavia or Scotland, 5; northern US states and England, 6-7.'], ['What time are the northern lights visible?', 'Mostly between 9 pm and 1 am local time, though they can appear at any time of night.'], ['Can I see the aurora through clouds?', 'Not through thick cloud. With thin cloud or gaps, sometimes. Look for clear sky by moving a few kilometres.']],
  },
};

const CAUSE = {
  id: 'que-es', dests: ['rovaniemi', 'tromso'],
  slug: { es: 'que-son-las-auroras-boreales', en: 'what-causes-the-northern-lights' },
  es: {
    title: '¿Qué son las auroras boreales y por qué se producen? Explicado fácil',
    short: '¿Qué son las auroras y por qué se producen?',
    desc: 'Qué causa las auroras boreales: el viento solar, el campo magnético de la Tierra y los colores del oxígeno y el nitrógeno. Por qué se ven en el norte y qué es el óvalo auroral.',
    lead: 'Una aurora es luz que emite el aire a 100-300 km de altura cuando le llegan partículas del Sol guiadas por el campo magnético de la Tierra. Parece magia, pero se entiende en cuatro pasos.',
    sec: [
      { h: '1. El Sol lanza partículas', p: ['El Sol expulsa sin parar un chorro de partículas cargadas, el viento solar, a 300-800 km por segundo. A veces lanza mucho más de golpe: eyecciones de masa coronal o chorros rápidos desde los agujeros coronales. Esas son las que traen tormentas.'] },
      { h: '2. El campo magnético las desvía', p: ['El campo magnético de la Tierra hace de escudo y desvía casi todo. Pero cuando el campo que trae el viento solar apunta hacia el sur (Bz negativo), los dos se «enganchan» y entra energía. Esa energía se acumula en la cola del campo magnético, en el lado de noche, y se suelta de golpe en las subtormentas: el momento en que la aurora explota y baila.'] },
      { h: '3. Las partículas chocan con el aire', p: ['Las partículas bajan siguiendo las líneas del campo magnético hacia los polos y chocan con el oxígeno y el nitrógeno de la alta atmósfera. Esos átomos se excitan y, al relajarse, emiten luz. Es el mismo principio que un tubo fluorescente.'] },
      { h: '4. Por qué se ven en un anillo alrededor del polo', p: ['Las líneas del campo magnético bajan a la Tierra en un anillo alrededor de cada polo magnético: el óvalo auroral. En Europa pasa por el norte de Noruega, Suecia, Finlandia e Islandia. Por eso esos sitios ven auroras casi todas las noches oscuras y despejadas. Cuando hay tormenta, el óvalo se ensancha hacia el sur y llega a Escocia, Alemania o incluso España.'] },
      { h: 'Los colores', table: { head: ['Color', 'De qué es', 'Altura'], rows: [['Verde', 'Oxígeno', '100-250 km'], ['Rojo', 'Oxígeno (muy arriba, con poca densidad)', '200-400 km'], ['Rosa, morado', 'Nitrógeno (borde inferior)', '80-100 km'], ['Azul', 'Nitrógeno ionizado (zonas iluminadas por el Sol)', '100-200 km']] },
        after: ['Lo contamos con más detalle en la curiosidad sobre los colores de las auroras.'] },
      { h: 'Aurora boreal, austral y «luces del norte»', p: ['Es lo mismo. Boreal en el hemisferio norte, austral en el sur (Tasmania, Nueva Zelanda, Ushuaia). En inglés se dice «northern lights» o «aurora borealis». Las dos auroras pasan a la vez, como reflejo una de la otra. Lo tienes en la guía de la {guide:austral}.'] },
    ],
    faq: [['¿Qué causa las auroras boreales?', 'Partículas del Sol que, guiadas por el campo magnético de la Tierra, chocan con el oxígeno y el nitrógeno a 100-300 km de altura y les hacen emitir luz.'], ['¿Por qué las auroras son verdes?', 'El verde es la luz del oxígeno a unos 100-250 km de altura, la más común. Además, el ojo es muy sensible al verde.'], ['¿A qué altura están las auroras?', 'Entre unos 80 y 400 km, mucho más arriba que los aviones (10-12 km) y que las nubes.'], ['¿Las auroras hacen ruido?', 'Hay relatos y algunas grabaciones de chasquidos durante auroras fuertes, pero es poco común y se estudia todavía. Lo contamos en una de nuestras curiosidades.']],
  },
  en: {
    title: 'What causes the northern lights? The aurora explained simply',
    short: 'What causes the northern lights?',
    desc: 'What causes the aurora borealis: the solar wind, Earth\'s magnetic field and the colours of oxygen and nitrogen. Why you see it in the far north and what the auroral oval is.',
    lead: 'An aurora is light given off by air 100-300 km up when particles from the Sun, guided by Earth\'s magnetic field, reach it. It looks like magic, but it makes sense in four steps.',
    sec: [
      { h: '1. The Sun sends out particles', p: ['The Sun constantly blows out a stream of charged particles, the solar wind, at 300-800 km per second. Sometimes it releases much more at once: coronal mass ejections or fast streams from coronal holes. Those bring storms.'] },
      { h: '2. The magnetic field deflects them', p: ['Earth\'s magnetic field acts as a shield and deflects almost everything. But when the field carried by the solar wind points south (negative Bz), the two «couple» and energy gets in. It builds up in the magnetic tail on the night side and is released in bursts called substorms: the moment the aurora explodes and dances.'] },
      { h: '3. Particles hit the air', p: ['The particles travel down magnetic field lines towards the poles and hit oxygen and nitrogen in the upper atmosphere. Those atoms get excited and give off light as they relax. Same principle as a fluorescent tube.'] },
      { h: '4. Why it forms a ring around the pole', p: ['Magnetic field lines come down to Earth in a ring around each magnetic pole: the auroral oval. In Europe it crosses northern Norway, Sweden, Finland and Iceland. That is why those places see aurora on almost every dark, clear night. During storms the oval widens south and reaches Scotland, Germany or even Spain.'] },
      { h: 'The colours', table: { head: ['Colour', 'What it is', 'Height'], rows: [['Green', 'Oxygen', '100-250 km'], ['Red', 'Oxygen (very high, thin air)', '200-400 km'], ['Pink, purple', 'Nitrogen (lower edge)', '80-100 km'], ['Blue', 'Ionised nitrogen (sunlit areas)', '100-200 km']] },
        after: ['More detail in our aurora colours fact page.'] },
      { h: 'Aurora borealis, australis and «northern lights»', p: ['Same thing. Borealis in the north, australis in the south (Tasmania, New Zealand, Ushuaia). Both happen at the same time, mirroring each other. See the {guide:austral} guide.'] },
    ],
    faq: [['What causes the northern lights?', 'Particles from the Sun that, guided by Earth\'s magnetic field, hit oxygen and nitrogen 100-300 km up and make them glow.'], ['Why are the northern lights green?', 'Green is the light of oxygen at about 100-250 km, the most common emission. The eye is also very sensitive to green.'], ['How high are the northern lights?', 'Roughly 80 to 400 km, far above planes (10-12 km) and clouds.'], ['Do the northern lights make sound?', 'There are reports and some recordings of crackles during strong displays, but it is rare and still studied. One of our fact pages covers it.']],
  },
};

const EYE = {
  id: 'simple-vista', dests: ['rovaniemi', 'abisko'],
  slug: { es: 'se-ven-las-auroras-a-simple-vista', en: 'can-you-see-northern-lights-with-naked-eye' },
  es: {
    title: '¿Se ven las auroras a simple vista? Y cuánto duran',
    short: '¿Se ven a simple vista? ¿Cuánto duran?',
    desc: 'Cómo se ven de verdad las auroras a simple vista frente a las fotos, por qué a veces parecen nubes grises y cuánto duran: de minutos a horas, con subtormentas de 10-30 minutos.',
    lead: 'Sí, se ven a simple vista, y cuando son fuertes son mucho más impresionantes que en cualquier foto porque se mueven. Pero las débiles parecen nubes grisáceas y las fotos del móvil las pintan más verdes. Mejor saberlo antes de ir.',
    sec: [
      { h: 'Lo que ve el ojo y lo que ve la cámara', ul: ['Aurora débil: a simple vista, una banda o nube blanquecina o gris verdosa. En la foto, verde claro. Mucha gente la confunde con una nube.', 'Aurora moderada: verde claro a simple vista, con formas (arcos, cortinas) y algo de movimiento.', 'Aurora fuerte: verde intenso, rosas y morados en el borde, cortinas que bailan y cambian en segundos. A simple vista es mejor que la foto.'] },
      { h: 'Por qué el ojo ve menos color', p: ['De noche el ojo usa sobre todo los bastones, que son muy sensibles a la luz pero casi no ven color. La cámara acumula luz durante segundos y su sensor sí distingue el color. Por eso la foto sale más verde.', 'Truco: deja 15-20 minutos que los ojos se acostumbren a la oscuridad y no mires la pantalla del móvil con el brillo alto. Si dudas de si es una nube, haz una foto de 3-5 segundos hacia el norte.'] },
      { h: 'Cuánto dura una aurora', table: { head: ['Fase', 'Duración típica', 'Cómo se ve'], rows: [['Arco tranquilo', 'De 30 minutos a horas', 'Banda quieta de este a oeste'], ['Subtormenta', '10-30 minutos', 'El arco se ilumina, se rompe en cortinas y baila'], ['Aurora difusa o pulsante', '30-90 minutos', 'Manchas que se encienden y apagan cada pocos segundos'], ['Noche de tormenta', 'Toda la noche, a rachas', 'Varias subtormentas seguidas']] },
        after: ['En una noche normal de Laponia lo habitual es un arco que aparece, una o dos explosiones de 10-30 minutos y luego restos más débiles. Por eso conviene quedarse al menos una hora: lo mejor suele durar poco.'] },
      { h: 'Consejos para verla mejor', ul: ['Aléjate de luces: unos kilómetros fuera del pueblo cambian el contraste.', 'Mira hacia el norte (o hacia el sur en el hemisferio sur), pero en Laponia y Tromsø con actividad puede estar encima de ti.', 'Usa una linterna roja o el modo nocturno del móvil.', 'Abrígate para estar quieto: lo explicamos en {guide:ropa}.'] },
    ],
    faq: [['¿Las auroras son tan verdes como en las fotos?', 'Las fuertes sí, o casi. Las débiles se ven grisáceas o blanquecinas a simple vista y verdes en la foto.'], ['¿Cuánto dura una aurora boreal?', 'Un arco tranquilo puede durar horas; las explosiones más bonitas (subtormentas) duran 10-30 minutos. En noches de tormenta hay varias seguidas.'], ['¿Cómo sé si es una aurora o una nube?', 'Haz una foto de unos segundos: si sale verde, es aurora. Además, las auroras se mueven y cambian de forma; las nubes tapan estrellas.']],
  },
  en: {
    title: 'Can you see the northern lights with the naked eye? And how long they last',
    short: 'Naked eye and how long they last',
    desc: 'How the aurora really looks to the naked eye versus photos, why it sometimes looks like grey cloud and how long it lasts: from minutes to hours, with 10-30 minute substorms.',
    lead: 'Yes, you can see it with the naked eye, and strong displays beat any photo because they move. But faint aurora looks like greyish cloud and phone photos make it greener. Better to know before you go.',
    sec: [
      { h: 'What your eye sees vs the camera', ul: ['Faint aurora: to the eye, a whitish or greenish-grey band or cloud. In the photo, light green. Many people mistake it for cloud.', 'Moderate aurora: pale green to the eye, with shapes (arcs, curtains) and some movement.', 'Strong aurora: vivid green, pinks and purples at the edge, curtains dancing and changing in seconds. To the eye it beats the photo.'] },
      { h: 'Why the eye sees less colour', p: ['At night the eye relies on rods, which are very sensitive to light but barely see colour. The camera gathers light for seconds and its sensor does see colour. That is why the photo looks greener.', 'Tip: give your eyes 15-20 minutes to adapt and avoid looking at a bright phone screen. If you are unsure whether it is cloud, take a 3-5 second photo to the north.'] },
      { h: 'How long an aurora lasts', table: { head: ['Phase', 'Typical length', 'What it looks like'], rows: [['Quiet arc', '30 minutes to hours', 'Still band from east to west'], ['Substorm', '10-30 minutes', 'The arc brightens, breaks into curtains and dances'], ['Diffuse or pulsating aurora', '30-90 minutes', 'Patches switching on and off every few seconds'], ['Storm night', 'All night, in bursts', 'Several substorms in a row']] },
        after: ['On a normal Lapland night you typically get an arc, one or two 10-30 minute outbursts and then fainter leftovers. So stay at least an hour: the best part is usually short.'] },
      { h: 'Tips to see it better', ul: ['Get away from lights: a few kilometres out of town changes the contrast.', 'Look north (south in the southern hemisphere), but in Lapland and Tromsø with activity it can be overhead.', 'Use a red torch or your phone\'s night mode.', 'Dress to stand still in the cold: see {guide:ropa}.'] },
    ],
    faq: [['Are the northern lights as green as in photos?', 'Strong ones are, or nearly. Faint ones look greyish or whitish to the eye and green in photos.'], ['How long do the northern lights last?', 'A quiet arc can last hours; the best outbursts (substorms) last 10-30 minutes. On storm nights there are several in a row.'], ['How do I tell aurora from cloud?', 'Take a photo of a few seconds: if it comes out green, it is aurora. Aurora also moves and changes shape; clouds hide stars.']],
  },
};

const BZ = {
  id: 'bz', dests: ['tromso', 'reikiavik'],
  slug: { es: 'bz-y-viento-solar-auroras', en: 'bz-solar-wind-aurora' },
  es: {
    title: 'Bz y viento solar: los dos datos que avisan de una aurora antes que el Kp',
    short: 'Bz y viento solar explicados',
    desc: 'Qué es el Bz, qué velocidad y densidad de viento solar son buenas para ver auroras y por qué avisan 30-60 minutos antes que el Kp. Con tabla de valores.',
    lead: 'El Kp dice lo que ya ha pasado en las últimas 3 horas. El Bz y el viento solar se miden en un satélite a 1,5 millones de km, entre el Sol y la Tierra, y llegan aquí 30-60 minutos después. Por eso avisan antes.',
    sec: [
      { h: 'De dónde salen', p: ['Satélites como DSCOVR y ACE están en el punto L1, a 1,5 millones de km de la Tierra en dirección al Sol. Miden el viento solar antes de que nos llegue. A la velocidad típica tarda entre 30 y 60 minutos en llegar.'] },
      { h: 'El Bz: la llave', p: ['El Bz es la componente norte-sur del campo magnético que trae el viento solar. Si es negativo (apunta al sur), se engancha con el campo de la Tierra y entra energía. Si es positivo, casi no entra nada aunque el viento sea rápido.', 'Lo importante no es un valor suelto sino que se mantenga negativo durante un rato: 20-30 minutos de Bz negativo suelen anunciar una subtormenta.'] },
      { h: 'Valores orientativos', table: { head: ['Dato', 'Flojo', 'Bueno', 'Muy bueno'], rows: [['Bz (nT)', 'Positivo', '-5 a -10', 'Por debajo de -10'], ['Velocidad (km/s)', 'Menos de 400', '400-600', 'Más de 600'], ['Densidad (p/cm³)', 'Menos de 5', '5-15', 'Más de 15'], ['Bt, intensidad total (nT)', 'Menos de 5', '5-15', 'Más de 15']] },
        after: ['Son orientativos: un Bz de -5 sostenido con viento rápido puede dar más aurora que un -15 de pocos minutos.'] },
      { h: 'Cómo usarlo esa noche', ul: ['Si ves Bz negativo sostenido y velocidad alta, sal: es probable una subtormenta en la próxima hora.', 'Si el Bz salta a positivo, la aurora suele calmarse en 30-60 minutos.', 'En nuestra previsión tienes el Bz y la velocidad en directo arriba, junto al Kp.', 'Recuerda: sin cielo despejado y oscuridad no sirve de nada. El % de cada hora lo junta todo.'] },
    ],
    faq: [['¿Qué Bz es bueno para ver auroras?', 'Negativo, y cuanto más y más tiempo, mejor. Por debajo de -5 nT sostenido ya es buena señal; por debajo de -10, muy buena.'], ['¿Qué velocidad de viento solar es buena?', 'Por encima de 400-500 km/s ayuda; por encima de 600, muy bien, sobre todo con Bz negativo.'], ['¿Con cuánta antelación avisa el Bz?', 'De 30 a 60 minutos, lo que tarda el viento solar en llegar del punto L1 a la Tierra.']],
    src: [['NOAA SWPC: Real-time solar wind', 'https://www.swpc.noaa.gov/products/real-time-solar-wind']],
  },
  en: {
    title: 'Bz and solar wind: the two values that warn of aurora before Kp',
    short: 'Bz and solar wind explained',
    desc: 'What Bz is, which solar wind speed and density are good for aurora and why they warn 30-60 minutes before Kp. With a table of values.',
    lead: 'Kp tells you what already happened over the last 3 hours. Bz and the solar wind are measured by a satellite 1.5 million km away, between the Sun and Earth, and arrive here 30-60 minutes later. That is why they warn earlier.',
    sec: [
      { h: 'Where they come from', p: ['Satellites such as DSCOVR and ACE sit at the L1 point, 1.5 million km from Earth towards the Sun. They measure the solar wind before it reaches us. At typical speed it takes 30 to 60 minutes to arrive.'] },
      { h: 'Bz: the key', p: ['Bz is the north-south component of the magnetic field carried by the solar wind. If it is negative (pointing south) it couples with Earth\'s field and energy gets in. If it is positive, almost nothing gets in even with fast wind.', 'What matters is not a single value but that it stays negative for a while: 20-30 minutes of negative Bz often announce a substorm.'] },
      { h: 'Rough values', table: { head: ['Value', 'Weak', 'Good', 'Very good'], rows: [['Bz (nT)', 'Positive', '-5 to -10', 'Below -10'], ['Speed (km/s)', 'Under 400', '400-600', 'Over 600'], ['Density (p/cm³)', 'Under 5', '5-15', 'Over 15'], ['Bt, total strength (nT)', 'Under 5', '5-15', 'Over 15']] },
        after: ['These are guides: a sustained -5 with fast wind can give more aurora than a -15 lasting a few minutes.'] },
      { h: 'How to use it on the night', ul: ['If you see sustained negative Bz and high speed, go out: a substorm is likely within the hour.', 'If Bz flips positive, the aurora usually calms within 30-60 minutes.', 'Our forecast shows live Bz and speed at the top, next to Kp.', 'Remember: without clear, dark sky it is no use. The hourly % combines everything.'] },
    ],
    faq: [['What Bz is good for aurora?', 'Negative, and the more and longer, the better. Sustained below -5 nT is a good sign; below -10, very good.'], ['What solar wind speed is good?', 'Above 400-500 km/s helps; above 600 is great, especially with negative Bz.'], ['How much warning does Bz give?', '30 to 60 minutes, the time the solar wind takes to travel from L1 to Earth.']],
    src: [['NOAA SWPC: Real-time solar wind', 'https://www.swpc.noaa.gov/products/real-time-solar-wind']],
  },
};

const NOAA = {
  id: 'noaa', dests: ['fairbanks', 'yellowknife'],
  slug: { es: 'como-leer-la-prevision-de-auroras-noaa', en: 'how-to-read-noaa-aurora-forecast' },
  es: {
    title: 'Cómo leer la previsión de auroras de la NOAA (y qué no te dice)',
    short: 'Cómo leer la previsión de la NOAA',
    desc: 'Guía para entender el óvalo de 30 minutos, la previsión de 3 días y el pronóstico de 27 días de la NOAA, qué significan sus colores y por qué no incluyen las nubes.',
    lead: 'Casi todas las apps de auroras usan datos del Centro de Predicción del Clima Espacial de la NOAA (SWPC). Sus productos son buenos, pero están pensados para técnicos. Así se leen los tres que más se usan, y lo que les falta.',
    sec: [
      { h: '1. El óvalo de 30 minutos (OVATION)', p: ['Es el mapa del globo con una mancha verde, amarilla y roja alrededor del polo. Muestra la probabilidad de aurora en cada punto para dentro de 30-90 minutos, según el viento solar medido en L1.', 'El color es la probabilidad de que haya aurora sobre ese punto, no de que tú la veas: no sabe si hay nubes, si es de día o si la luna molesta. La línea roja que a veces dibujan otras webs marca hasta dónde se vería en el horizonte.'] },
      { h: '2. La previsión de 3 días', p: ['Es un boletín de texto con el Kp previsto en tramos de 3 horas para los próximos 3 días, en hora UTC. Lo útil: busca valores de 5 o más (tormenta G1). Ojo con la hora: UTC va 1 hora por detrás de la España peninsular en invierno y 2 en verano.'] },
      { h: '3. El pronóstico de 27 días', p: ['Sale los lunes y da un Kp máximo previsto para cada día de las próximas 4 semanas. Se basa en que el Sol gira cada 27 días y los agujeros coronales tienden a repetirse. Sirve para planear, pero falla bastante: medimos que, por ejemplo, daba Kp 2 para el 23-24 de diciembre de 2026 y hubo Kp 5,7. Por eso en nuestras «próximas 3 semanas» lo decimos claro: fiable a 3 días, orientativo a 3 semanas.'] },
      { h: 'Lo que la NOAA no te dice', ul: ['Si habrá nubes en tu sitio.', 'Si a esa hora es de noche cerrada donde estás.', 'Cuánto molestará la luna.', 'Qué hora concreta es la mejor para ti.'], after: ['Eso es lo que añade NowAurora: cogemos el óvalo, el Kp y el viento solar de la NOAA y les sumamos las nubes de MET Norway y FMI, la oscuridad y la luna para darte un % por hora en tu sitio. Lo explicamos en «cómo calculamos».'] },
    ],
    faq: [['¿Qué significa el mapa verde de la NOAA?', 'Es la probabilidad de aurora sobre cada punto en los próximos 30-90 minutos según el viento solar. No incluye nubes ni luz del día.'], ['¿La previsión de 27 días de la NOAA es fiable?', 'Es orientativa. Acierta la tendencia algunas veces, pero puede fallar mucho en días concretos.'], ['¿En qué hora está la previsión de 3 días?', 'En UTC. En España peninsular suma 1 hora en invierno y 2 en verano.']],
    src: [NOAA_SRC, ['NOAA SWPC: 3-Day Forecast', 'https://www.swpc.noaa.gov/products/3-day-forecast'], ['NOAA SWPC: 27-Day Outlook', 'https://www.swpc.noaa.gov/products/27-day-outlook-107-cm-radio-flux-and-geomagnetic-indices']],
  },
  en: {
    title: 'How to read the NOAA aurora forecast (and what it does not tell you)',
    short: 'How to read the NOAA forecast',
    desc: 'A guide to NOAA\'s 30-minute oval, 3-day forecast and 27-day outlook, what their colours mean and why they leave out clouds.',
    lead: 'Almost every aurora app uses data from NOAA\'s Space Weather Prediction Center (SWPC). Its products are good, but built for specialists. Here is how to read the three most used, and what they lack.',
    sec: [
      { h: '1. The 30-minute oval (OVATION)', p: ['The globe map with a green, yellow and red patch around the pole. It shows the chance of aurora over each point 30-90 minutes ahead, from solar wind measured at L1.', 'The colour is the chance of aurora over that point, not of you seeing it: it does not know about clouds, daylight or the Moon. The red line some sites draw marks how far south it could be seen on the horizon.'] },
      { h: '2. The 3-day forecast', p: ['A text bulletin with forecast Kp in 3-hour blocks for the next 3 days, in UTC. What matters: look for 5 or more (G1 storm). Mind the time: convert UTC to your local time.'] },
      { h: '3. The 27-day outlook', p: ['Issued on Mondays, it gives a forecast max Kp for each day of the next 4 weeks. It relies on the Sun rotating every 27 days and coronal holes tending to repeat. Useful for planning, but often wrong: for example, it gave Kp 2 for 23-24 December 2026 and we got Kp 5.7. That is why our «next 3 weeks» says it plainly: reliable at 3 days, a rough guide at 3 weeks.'] },
      { h: 'What NOAA does not tell you', ul: ['Whether there will be clouds where you are.', 'Whether it is properly dark there at that time.', 'How much the Moon will interfere.', 'Which exact hour is best for you.'], after: ['That is what NowAurora adds: we take NOAA\'s oval, Kp and solar wind and add clouds from MET Norway and FMI, darkness and the Moon to give you an hourly % for your spot. Explained in «how it works».'] },
    ],
    faq: [['What does NOAA\'s green map mean?', 'It is the chance of aurora over each point in the next 30-90 minutes from the solar wind. It does not include clouds or daylight.'], ['Is NOAA\'s 27-day outlook reliable?', 'It is a rough guide. It sometimes gets the trend right, but can be far off on specific days.'], ['What time zone is the 3-day forecast in?', 'UTC. Convert to your local time.']],
    src: [NOAA_SRC, ['NOAA SWPC: 3-Day Forecast', 'https://www.swpc.noaa.gov/products/3-day-forecast'], ['NOAA SWPC: 27-Day Outlook', 'https://www.swpc.noaa.gov/products/27-day-outlook-107-cm-radio-flux-and-geomagnetic-indices']],
  },
};

const CHECK = {
  id: 'checklist', dests: ['rovaniemi', 'abisko', 'tromso'],
  slug: { es: 'lista-para-ver-auroras', en: 'northern-lights-checklist' },
  es: {
    title: 'Lista para la noche de auroras: todo lo que necesitas llevar y comprobar',
    short: 'Lista para la noche de auroras',
    desc: 'Lista práctica para salir a ver auroras: qué comprobar por la tarde, qué llevar (ropa, batería, trípode, linterna roja) y qué hacer al llegar al sitio. Imprimible.',
    lead: 'La lista que usábamos antes de salir con el grupo. La mitad de las noches que se pierden es por algo tonto: el móvil sin batería por el frío, las manos heladas o salir a la hora equivocada.',
    sec: [
      { h: 'Por la tarde', ul: ['Mira el % de esta noche y la mejor hora (★) en la previsión de tu destino.', 'Mira la capa de nubes del mapa: ¿hay claros cerca si tu sitio está tapado?', 'Activa un aviso con un umbral bajo (10-20 %).', 'Elige sitio: oscuro, con vista al norte y donde se pueda aparcar fuera de la carretera. En cada destino tienes los sitios votados por viajeros.', 'Carga el móvil y la batería externa.'] },
      { h: 'Ropa', ul: ['Tres capas: térmica, polar o plumón y una exterior que corte el viento.', 'Gorro que tape las orejas, braga de cuello y guantes finos debajo de manoplas.', 'Botas de nieve con calcetines de lana (mejor uno gordo que dos que aprieten).', 'Calentadores químicos de manos y pies. Todo detallado en {guide:ropa}.'] },
      { h: 'Equipo', ul: ['Batería externa (el frío vacía la del móvil en minutos). Lleva el móvil en un bolsillo interior.', 'Trípode pequeño o algo para apoyar el móvil.', 'Linterna frontal con luz roja, para no deslumbrar a nadie ni perder la visión nocturna.', 'Termo con algo caliente.', 'Esterilla o algo para sentarte en la nieve.'] },
      { h: 'Al llegar', ul: ['Apaga las luces del coche y espera 15-20 minutos a que se acostumbren los ojos.', 'Haz una foto de prueba hacia el norte: el sensor ve la aurora antes que tú. Ajustes en {guide:foto}.', 'Quédate al menos una hora: las explosiones de la aurora duran 10-30 minutos y llegan sin avisar.', 'Si se nubla, mira el mapa y muévete hacia los claros.'] },
      { h: 'Seguridad', ul: ['Nunca pares en el arcén de una carretera para mirar: busca un aparcamiento o un camino.', 'Avisa a alguien de a dónde vas si sales solo.', 'Ojo con los lagos helados si no sabes si el hielo aguanta.', 'Con -25 °C o viento fuerte, mejor salidas cortas cerca del alojamiento.'] },
    ],
    faq: [['¿Qué necesito para ver auroras?', 'Cielo despejado y oscuro, algo de actividad y ropa para estar quieto en el frío. En la práctica: la previsión, ropa por capas, batería externa y un trípode pequeño.'], ['¿Por qué se apaga el móvil con el frío?', 'Las baterías de litio pierden capacidad con el frío. Llévalo en un bolsillo interior y con una batería externa.'], ['¿Cuánto tiempo hay que esperar?', 'Al menos una hora en el sitio si la previsión es buena. Las mejores explosiones duran poco y no avisan.']],
  },
  en: {
    title: 'Northern lights checklist: everything to bring and check',
    short: 'Northern lights checklist',
    desc: 'A practical checklist for an aurora night: what to check in the afternoon, what to bring (clothes, power bank, tripod, red torch) and what to do on arrival.',
    lead: 'The list we used before heading out with the group. Half the nights lost are down to something silly: a phone dead from the cold, frozen hands or going out at the wrong time.',
    sec: [
      { h: 'In the afternoon', ul: ['Check tonight\'s % and best hour (★) in your destination\'s forecast.', 'Check the map\'s cloud layer: is there clear sky nearby if yours is cloudy?', 'Turn on an alert with a low threshold (10-20%).', 'Pick a spot: dark, facing north and with parking off the road. Each destination has traveller-voted spots.', 'Charge your phone and power bank.'] },
      { h: 'Clothes', ul: ['Three layers: thermal base, fleece or down, and a windproof shell.', 'Hat covering your ears, neck gaiter and thin gloves under mittens.', 'Snow boots with wool socks (one thick pair beats two tight ones).', 'Chemical hand and foot warmers. Full detail in {guide:ropa}.'] },
      { h: 'Gear', ul: ['Power bank (cold drains a phone battery in minutes). Keep your phone in an inside pocket.', 'Small tripod or something to rest your phone on.', 'Head torch with red light, so you do not dazzle anyone or lose night vision.', 'Flask with something hot.', 'A mat or something to sit on in the snow.'] },
      { h: 'On arrival', ul: ['Switch off car lights and wait 15-20 minutes for your eyes to adjust.', 'Take a test photo to the north: the sensor sees aurora before you do. Settings in {guide:foto}.', 'Stay at least an hour: outbursts last 10-30 minutes and come without warning.', 'If it clouds over, check the map and move towards clear sky.'] },
      { h: 'Safety', ul: ['Never stop on a road shoulder to watch: find a car park or track.', 'Tell someone where you are going if alone.', 'Beware frozen lakes unless you know the ice holds.', 'At -25 °C or in strong wind, keep outings short and close to your lodging.'] },
    ],
    faq: [['What do I need to see the northern lights?', 'Clear, dark sky, some activity and clothes to stand still in the cold. In practice: the forecast, layers, a power bank and a small tripod.'], ['Why does my phone die in the cold?', 'Lithium batteries lose capacity in the cold. Keep it in an inside pocket and bring a power bank.'], ['How long should I wait?', 'At least an hour on site if the forecast is good. The best outbursts are short and unannounced.']],
  },
};

export const GUIDES_PRACTICAL = [TONIGHT, CAUSE, EYE, BZ, NOAA, CHECK];
