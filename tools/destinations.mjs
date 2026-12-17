// Destinos con página propia. slug = dirección en español; en = dirección en inglés.
// Los textos son generales y estables (no dependen de la fecha); los datos del día los pone la app.
export const DESTINATIONS = [
  {
    slug: 'rovaniemi', en: 'rovaniemi', lat: 66.5039, lon: 25.7294,
    name: { es: 'Rovaniemi', en: 'Rovaniemi' }, country: { es: 'Laponia finlandesa', en: 'Finnish Lapland' },
    text: {
      es: ['Rovaniemi está justo sobre el Círculo Polar Ártico y bajo el borde sur del óvalo auroral, así que con actividad moderada (Kp 2–3) ya se pueden ver auroras si el cielo está despejado.',
        'La ciudad tiene bastante contaminación lumínica: para verlas bien conviene salir unos kilómetros, por ejemplo a la colina de Ounasvaara o a orillas de lagos como Norvajärvi.'],
      en: ['Rovaniemi sits right on the Arctic Circle, under the southern edge of the auroral oval, so moderate activity (Kp 2–3) is often enough to see the northern lights when the sky is clear.',
        'The city itself has quite a lot of light pollution: drive a few kilometres out, for example to Ounasvaara hill or the shores of lakes such as Norvajärvi.'],
    },
    tips: { es: ['Temporada: de finales de agosto a principios de abril.', 'Mira hacia el norte, lejos de las luces de la ciudad.', 'Con -20 °C la batería del móvil dura poco: llévalo en un bolsillo interior.'],
      en: ['Season: late August to early April.', 'Look north, away from the city lights.', 'At -20 °C phone batteries drain fast: keep yours in an inner pocket.'] },
  },
  {
    slug: 'levi', en: 'levi', lat: 67.8040, lon: 24.8090,
    name: { es: 'Levi', en: 'Levi' }, country: { es: 'Laponia finlandesa', en: 'Finnish Lapland' },
    text: {
      es: ['Levi, la estación de esquí más grande de Finlandia, está unos 150 km al norte del Círculo Polar, en plena zona auroral. En noches despejadas las auroras son frecuentes incluso con poca actividad.',
        'La cima de la montaña de Levi y los alrededores del lago Immeljärvi son buenos puntos, con poca luz y horizonte abierto hacia el norte.'],
      en: ['Levi, Finland\'s largest ski resort, lies about 150 km north of the Arctic Circle, well inside the auroral zone. On clear nights the lights are common even with low activity.',
        'The top of Levi fell and the area around lake Immeljärvi are good spots, with little light and an open view to the north.'],
    },
    tips: { es: ['Las pistas iluminadas molestan: aléjate de ellas.', 'Las mejores horas suelen ser entre las 21:00 y la 1:00.', 'Revisa el mapa de calor: a veces a 30 km el cielo está despejado.'],
      en: ['Lit ski slopes spoil the view: move away from them.', 'The best hours are usually between 21:00 and 01:00.', 'Check the heat map: sometimes the sky is clear 30 km away.'] },
  },
  {
    slug: 'inari-saariselka', en: 'inari-saariselka', lat: 68.4180, lon: 27.4140,
    name: { es: 'Inari y Saariselkä', en: 'Inari and Saariselkä' }, country: { es: 'Laponia finlandesa', en: 'Finnish Lapland' },
    text: {
      es: ['Inari y Saariselkä, en el extremo norte de Finlandia, están casi bajo el centro del óvalo auroral. Es una de las zonas de Europa donde más noches con auroras hay a lo largo del invierno.',
        'En Saariselkä la colina de Kaunispää ofrece vistas de 360°, y el gran lago Inari da horizontes muy amplios y oscuros.'],
      en: ['Inari and Saariselkä, in Finland\'s far north, lie almost beneath the centre of the auroral oval. It is one of the places in Europe with the most aurora nights over the winter.',
        'In Saariselkä, Kaunispää hill gives 360° views, and the huge lake Inari offers wide, dark horizons.'],
    },
    tips: { es: ['Aquí la aurora puede aparecer en lo alto del cielo, no solo al norte.', 'Con Kp 1–2 ya merece la pena salir si está despejado.', 'Ropa en capas y botas para nieve: las noches bajan de -25 °C.'],
      en: ['Here the aurora can appear overhead, not only to the north.', 'With Kp 1–2 it is already worth going out if the sky is clear.', 'Layered clothing and snow boots: nights drop below -25 °C.'] },
  },
  {
    slug: 'kilpisjarvi', en: 'kilpisjarvi', lat: 69.0470, lon: 20.7930,
    name: { es: 'Kilpisjärvi', en: 'Kilpisjärvi' }, country: { es: 'Laponia finlandesa', en: 'Finnish Lapland' },
    text: {
      es: ['Kilpisjärvi, en el "brazo" noroeste de Finlandia junto a Noruega y Suecia, está en zona de montaña, con aire seco y muy poca luz artificial. Es de los mejores sitios de Finlandia para auroras.',
        'El fell de Saana y el lago Kilpisjärvi son los puntos clásicos. Al estar cerca de la costa noruega, el tiempo cambia rápido: mira la previsión hora a hora.'],
      en: ['Kilpisjärvi, in Finland\'s north-western "arm" next to Norway and Sweden, is mountain country with dry air and very little artificial light. It is among Finland\'s best aurora spots.',
        'Saana fell and lake Kilpisjärvi are the classic spots. Being close to the Norwegian coast, the weather changes fast: check the forecast hour by hour.'],
    },
    tips: { es: ['Casi no hay contaminación lumínica.', 'Si la costa noruega está cubierta, aquí puede estar despejado (y al revés).', 'Carretera E8: conduce con cuidado por renos y hielo.'],
      en: ['There is almost no light pollution.', 'If the Norwegian coast is cloudy it may be clear here (and the other way round).', 'E8 road: drive carefully, watch for reindeer and ice.'] },
  },
  {
    slug: 'abisko', en: 'abisko', lat: 68.3495, lon: 18.8312,
    name: { es: 'Abisko', en: 'Abisko' }, country: { es: 'Laponia sueca', en: 'Swedish Lapland' },
    text: {
      es: ['Abisko es famoso por su microclima: las montañas que lo rodean crean a menudo un "agujero azul" de cielo despejado aunque alrededor esté nublado. Por eso es uno de los lugares más fiables del mundo para ver auroras.',
        'El Aurora Sky Station, en el monte Nuolja, y la orilla del lago Torneträsk son los puntos más conocidos.'],
      en: ['Abisko is famous for its microclimate: the surrounding mountains often create a "blue hole" of clear sky even when it is cloudy around. That makes it one of the most reliable aurora spots in the world.',
        'The Aurora Sky Station on Mount Nuolja and the shore of lake Torneträsk are the best-known spots.'],
    },
    tips: { es: ['Se llega en tren desde Kiruna o Narvik.', 'La orilla del lago tiene horizonte norte libre.', 'Con Kp 2 ya suele haber aurora visible.'],
      en: ['You can get there by train from Kiruna or Narvik.', 'The lake shore has a clear northern horizon.', 'Kp 2 is usually enough for a visible aurora.'] },
  },
  {
    slug: 'kiruna', en: 'kiruna', lat: 67.8558, lon: 20.2253,
    name: { es: 'Kiruna', en: 'Kiruna' }, country: { es: 'Laponia sueca', en: 'Swedish Lapland' },
    text: {
      es: ['Kiruna, la ciudad más al norte de Suecia, está bajo el óvalo auroral y tiene un clima continental, más seco que la costa noruega. Muchas noches de invierno son frías y despejadas.',
        'Fuera de la ciudad, el río Torne en Jukkasjärvi (junto al Icehotel) y las zonas de bosque hacia el este tienen cielos muy oscuros.'],
      en: ['Kiruna, Sweden\'s northernmost town, lies under the auroral oval and has a continental climate, drier than the Norwegian coast. Many winter nights are cold and clear.',
        'Outside town, the Torne river at Jukkasjärvi (by the Icehotel) and the forests to the east have very dark skies.'],
    },
    tips: { es: ['La mina y la ciudad dan mucha luz: sal al menos 10 km.', 'Abisko está a 1 h 15 min si aquí está nublado.', 'Temporada: septiembre a marzo.'],
      en: ['The mine and the town are bright: go at least 10 km out.', 'Abisko is 1 h 15 min away if it is cloudy here.', 'Season: September to March.'] },
  },
  {
    slug: 'tromso', en: 'tromso', lat: 69.6492, lon: 18.9553,
    name: { es: 'Tromsø', en: 'Tromsø' }, country: { es: 'Norte de Noruega', en: 'Northern Norway' },
    text: {
      es: ['Tromsø está en el centro del óvalo auroral, por lo que con cielo despejado hay auroras casi cualquier noche de invierno. El problema es el tiempo: el clima de costa trae muchas nubes.',
        'Cuando la costa está cubierta, los "cazadores" de auroras conducen hacia el interior (Skibotn, valles hacia Finlandia), donde suele estar más despejado. La isla de Kvaløya es buena opción cuando la costa se abre.'],
      en: ['Tromsø is right under the auroral oval, so with a clear sky there are northern lights almost any winter night. The problem is the weather: the coastal climate brings a lot of cloud.',
        'When the coast is overcast, aurora chasers drive inland (Skibotn, the valleys towards Finland), where it is usually clearer. Kvaløya island is a good option when the coast clears up.'],
    },
    tips: { es: ['Usa el mapa de calor para buscar el hueco despejado más cercano.', 'Las auroras pueden salir desde las 18:00.', 'Fiordos sin luces: mejores fotos con reflejos.'],
      en: ['Use the heat map to find the nearest clear patch.', 'Auroras can start as early as 18:00.', 'Unlit fjords give the best photos with reflections.'] },
  },
  {
    slug: 'alta', en: 'alta', lat: 69.9689, lon: 23.2716,
    name: { es: 'Alta', en: 'Alta' }, country: { es: 'Norte de Noruega', en: 'Northern Norway' },
    text: {
      es: ['Alta se llama a sí misma "la ciudad de las auroras": hace más de un siglo se construyó aquí uno de los primeros observatorios de auroras del mundo, en el monte Haldde.',
        'Está algo protegida del clima de costa y suele tener más noches despejadas que otras ciudades del norte de Noruega. La meseta de Finnmarksvidda, hacia el interior, es muy oscura.'],
      en: ['Alta calls itself "the town of the northern lights": one of the world\'s first aurora observatories was built here more than a century ago, on Mount Haldde.',
        'It is somewhat sheltered from the coastal weather and often has more clear nights than other towns in northern Norway. The Finnmarksvidda plateau inland is very dark.'],
    },
    tips: { es: ['Sal hacia el interior si la costa está nublada.', 'La catedral de la aurora boreal es un buen plan de día.', 'Temporada: septiembre a finales de marzo.'],
      en: ['Head inland if the coast is cloudy.', 'The Northern Lights Cathedral is a good daytime visit.', 'Season: September to late March.'] },
  },
  {
    slug: 'lofoten', en: 'lofoten', lat: 68.2340, lon: 14.5680,
    name: { es: 'Islas Lofoten', en: 'Lofoten Islands' }, country: { es: 'Noruega', en: 'Norway' },
    text: {
      es: ['Las Lofoten combinan auroras con montañas que caen al mar y playas como Uttakleiv o Haukland, lo que las hace un destino muy fotogénico.',
        'Están bajo el óvalo auroral, pero el tiempo de mar es muy cambiante: entre nubes pueden abrirse huecos durante un rato. Mira la previsión hora a hora y el mapa de calor.'],
      en: ['Lofoten combines the aurora with mountains rising straight out of the sea and beaches such as Uttakleiv and Haukland, making it a very photogenic destination.',
        'The islands are under the auroral oval, but the maritime weather changes constantly: gaps in the clouds can open for a while. Check the hourly forecast and the heat map.'],
    },
    tips: { es: ['Las playas orientadas al norte son las mejores.', 'Ten el coche listo para moverte a donde se abra el cielo.', 'Las carreteras pueden helarse: neumáticos de invierno.'],
      en: ['North-facing beaches are best.', 'Be ready to drive to wherever the sky opens up.', 'Roads can ice up: winter tyres are essential.'] },
  },
  {
    slug: 'cabo-norte', en: 'north-cape', lat: 71.1700, lon: 25.7830,
    name: { es: 'Cabo Norte', en: 'North Cape' }, country: { es: 'Noruega', en: 'Norway' },
    text: {
      es: ['Cabo Norte (Nordkapp), en la isla de Magerøya, es uno de los puntos más septentrionales de Europa continental. Al estar tan al norte, a veces la aurora se ve más hacia el sur que en el horizonte norte.',
        'El acantilado y la meseta están abiertos al mar de Barents: no hay luces, pero sí mucho viento. En invierno la carretera solo se abre en convoy.'],
      en: ['North Cape (Nordkapp), on the island of Magerøya, is one of the northernmost points of mainland Europe. It is so far north that the aurora sometimes appears to the south rather than on the northern horizon.',
        'The cliff and plateau face the Barents Sea: no lights, but a lot of wind. In winter the road only opens in convoy.'],
    },
    tips: { es: ['Consulta los horarios del convoy de invierno.', 'Mira también hacia el sur.', 'Honningsvåg es la base más cercana.'],
      en: ['Check the winter convoy times.', 'Look south as well.', 'Honningsvåg is the nearest base.'] },
  },
  {
    slug: 'reikiavik', en: 'reykjavik', lat: 64.1466, lon: -21.9426,
    name: { es: 'Reikiavik', en: 'Reykjavík' }, country: { es: 'Islandia', en: 'Iceland' },
    text: {
      es: ['Islandia entera está bajo el óvalo auroral, y desde Reikiavik se pueden ver auroras con actividad moderada. La ciudad incluso apaga a veces el alumbrado de algunos barrios en noches de gran actividad.',
        'Fuera del centro, el faro de Grótta, a pocos minutos, y el parque nacional de Þingvellir, a unos 45 minutos, son los puntos más populares.'],
      en: ['All of Iceland lies under the auroral oval, and from Reykjavík the lights can be seen with moderate activity. The city sometimes even switches off street lights in some districts on very active nights.',
        'Outside the centre, Grótta lighthouse, a few minutes away, and Þingvellir National Park, about 45 minutes away, are the most popular spots.'],
    },
    tips: { es: ['El suroeste es nuboso: busca huecos con el mapa de calor.', 'Temporada: septiembre a abril.', 'El norte de Islandia suele estar más despejado.'],
      en: ['The south-west is cloudy: look for gaps with the heat map.', 'Season: September to April.', 'North Iceland is often clearer.'] },
  },
  {
    slug: 'akureyri', en: 'akureyri', lat: 65.6885, lon: -18.1262,
    name: { es: 'Akureyri', en: 'Akureyri' }, country: { es: 'Norte de Islandia', en: 'North Iceland' },
    text: {
      es: ['Akureyri, la "capital del norte" de Islandia, está a orillas del fiordo Eyjafjörður y protegida por montañas. Muchas veces tiene cielos más despejados que Reikiavik y el sur del país.',
        'Saliendo de la ciudad por la orilla del fiordo o hacia el lago Mývatn, a una hora, el cielo es muy oscuro.'],
      en: ['Akureyri, Iceland\'s "capital of the north", sits on the Eyjafjörður fjord sheltered by mountains. It often has clearer skies than Reykjavík and the south.',
        'Leaving town along the fjord or towards lake Mývatn, an hour away, you get very dark skies.'],
    },
    tips: { es: ['Mývatn es de los mejores sitios de Islandia para auroras.', 'Comprueba el estado de las carreteras antes de salir.', 'Con Kp 2–3 ya es posible verlas.'],
      en: ['Mývatn is one of Iceland\'s best aurora spots.', 'Check road conditions before setting off.', 'Kp 2–3 is already enough.'] },
  },
  {
    slug: 'fairbanks', en: 'fairbanks', lat: 64.8378, lon: -147.7164,
    name: { es: 'Fairbanks', en: 'Fairbanks' }, country: { es: 'Alaska', en: 'Alaska' },
    text: {
      es: ['Fairbanks, en el interior de Alaska, está bajo el óvalo auroral y tiene un clima continental muy seco: los inviernos son fríos y con muchas noches despejadas. Es de los sitios con más noches de aurora del mundo.',
        'Las colinas cercanas, como Cleary Summit o Murphy Dome, quedan por encima de la niebla helada de la ciudad y tienen el cielo muy oscuro.'],
      en: ['Fairbanks, in interior Alaska, lies under the auroral oval and has a very dry continental climate: winters are cold with many clear nights. It is one of the places with the most aurora nights in the world.',
        'Nearby hills such as Cleary Summit and Murphy Dome rise above the town\'s ice fog and have very dark skies.'],
    },
    tips: { es: ['Temporada: finales de agosto a mediados de abril.', 'Con -30 °C, protege manos y cámara.', 'La actividad suele ser máxima hacia medianoche hora local.'],
      en: ['Season: late August to mid-April.', 'At -30 °C, protect your hands and camera.', 'Activity usually peaks around local midnight.'] },
  },
  {
    slug: 'yellowknife', en: 'yellowknife', lat: 62.4540, lon: -114.3718,
    name: { es: 'Yellowknife', en: 'Yellowknife' }, country: { es: 'Canadá', en: 'Canada' },
    text: {
      es: ['Yellowknife, a orillas del Gran Lago del Esclavo en los Territorios del Noroeste de Canadá, está justo bajo el óvalo auroral y tiene un clima seco y llano, con muchas noches despejadas.',
        'Es uno de los destinos con más probabilidad de ver auroras si te quedas tres noches o más. El lago helado y la zona de la Ingraham Trail son buenos sitios.'],
      en: ['Yellowknife, on Great Slave Lake in Canada\'s Northwest Territories, lies right under the auroral oval and has a dry, flat climate with many clear nights.',
        'It is one of the destinations with the highest chance of seeing the aurora if you stay three nights or more. The frozen lake and the Ingraham Trail area are good spots.'],
    },
    tips: { es: ['Hay dos temporadas: finales de agosto a octubre (lagos sin helar) y diciembre a marzo.', 'Ropa de -40 °C en pleno invierno.', 'Aléjate unos kilómetros de la ciudad.'],
      en: ['There are two seasons: late August to October (unfrozen lakes) and December to March.', 'Pack for -40 °C in midwinter.', 'Drive a few kilometres away from town.'] },
  },
];

// Mejores spots de cada destino. q = búsqueda para Google Maps (más fiable que coordenadas a mano).
// id: identificador estable para los votos (no cambiar una vez publicado).
const S = (id, name, q, es, en) => ({ id, name, q, es, en });
export const SPOTS = {
  rovaniemi: [
    S('ounasvaara', 'Ounasvaara', 'Ounasvaara, Rovaniemi', 'Colina junto a la ciudad, con vistas abiertas. Se sube en coche o andando.', 'Hill next to town with open views. Reachable by car or on foot.'),
    S('norvajarvi', 'Norvajärvi', 'Norvajärvi, Rovaniemi', 'Lago a unos 20 km al norte, helado en invierno y muy oscuro.', 'Lake about 20 km north, frozen in winter and very dark.'),
    S('olkkajarvi', 'Área de descanso de Olkkajärvi', 'Olkkajärvi levähdysalue, Rovaniemi', 'Al noreste, aparcamiento junto a un lago. Los tours de auroras de pago también paran aquí.', 'North-east of town, parking by a lake. Paid aurora tours stop here too.'),
    S('vikakongas', 'Vikaköngäs', 'Vikaköngäs, Rovaniemi', 'Al noreste, pequeño aparcamiento junto a un río con puente colgante.', 'North-east of town, small car park by a river with a footbridge.'),
    S('norvatie', 'Área de descanso en Norvatie', 'Norvatie 975, Rovaniemi', 'Al noreste, zona de descanso junto a un lago.', 'North-east of town, rest area by a lake.'),
    S('pellontie', 'Carretera Pellontie (noroeste)', 'Pellontie 756, Rovaniemi', 'Carretera al noroeste: para en paradas de autobús o caminos laterales. Ojo con la nieve profunda y las fincas privadas.', 'Road to the north-west: stop at bus stops or side roads. Watch out for deep snow and private property.'),
    S('arctic-snowhotel', 'Arctic SnowHotel', 'Arctic SnowHotel, Rovaniemi', 'Al noroeste. Si reservas una actividad nocturna allí, te avisan cuando aparece la aurora.', 'North-west of town. If you book a night activity there, they call you when the aurora shows up.'),
    S('multilahti', 'Playa de Multilahti (Ranua)', 'Multilahti uimaranta, Ranua', 'Al sureste, en Ranua. Por el camino hay áreas de descanso y paradas de autobús donde parar.', 'South-east, in Ranua. On the way there are rest areas and bus stops to pull over.'),
    S('kemijoki', 'Orilla del Kemijoki', 'Jätkänkynttilä, Rovaniemi', 'Junto al puente Jätkänkynttilä. Cómodo a pie, pero con luz de la ciudad.', 'By the Jätkänkynttilä bridge. Easy on foot, but with city light.'),
  ],
  levi: [
    S('levitunturi', 'Cima de Levi', 'Levitunturi', 'La cima del fell, por encima de las luces del pueblo.', 'The fell top, above the village lights.'),
    S('immeljarvi', 'Lago Immeljärvi', 'Immeljärvi, Kittilä', 'Lago helado al lado del pueblo, con horizonte norte libre.', 'Frozen lake next to the village with a clear northern horizon.'),
    S('pallas', 'Parque nacional Pallas-Yllästunturi', 'Pallas-Yllästunturi National Park', 'Fells sin luces a menos de una hora en coche.', 'Unlit fells less than an hour\'s drive away.'),
  ],
  'inari-saariselka': [
    S('kaunispaa', 'Kaunispää', 'Kaunispää, Saariselkä', 'Colina con vistas de 360°, se sube en coche desde Saariselkä.', 'Hill with 360° views, drive up from Saariselkä.'),
    S('inarijarvi', 'Lago Inari', 'Inarijärvi, Inari', 'Enorme lago helado junto al pueblo de Inari, horizontes muy amplios.', 'Huge frozen lake by Inari village, very wide horizons.'),
    S('urho-kekkonen', 'Parque nacional Urho Kekkonen', 'Urho Kekkonen National Park', 'Bosque y fells sin ninguna luz artificial.', 'Forest and fells with no artificial light at all.'),
  ],
  kilpisjarvi: [
    S('saana', 'Saana', 'Saana, Kilpisjärvi', 'El fell emblemático sobre el pueblo; la orilla a sus pies ya es muy oscura.', 'The iconic fell above the village; the shore below is already very dark.'),
    S('kilpisjarvi-lago', 'Lago Kilpisjärvi', 'Kilpisjärvi lake', 'Lago helado con vistas a Saana y a las montañas de Suecia.', 'Frozen lake with views of Saana and the Swedish mountains.'),
    S('tres-paises', 'Mojón de los tres países', 'Treriksröset', 'Donde se juntan Finlandia, Suecia y Noruega. Excursión larga: solo con guía en invierno.', 'Where Finland, Sweden and Norway meet. A long trip: only with a guide in winter.'),
  ],
  abisko: [
    S('sky-station', 'Aurora Sky Station', 'Aurora Sky Station, Abisko', 'Mirador en el monte Nuolja, se sube en telesilla (de pago).', 'Viewpoint on Mount Nuolja, reached by chairlift (paid).'),
    S('tornetrask', 'Orilla del Torneträsk', 'Torneträsk, Abisko', 'El gran lago junto al pueblo, con horizonte norte totalmente libre.', 'The large lake by the village, with a completely open northern horizon.'),
    { ...S('parking-viajeros', 'Área de descanso de Vuoskojaure', '', 'Aparcamiento junto a la carretera E10, al lado del lago Vuoskojaure. Recomendado por otros viajeros.', 'Roadside parking on the E10 by lake Vuoskojaure. Recommended by other travellers.'), url: 'https://maps.app.goo.gl/Rz4CeCPRPk6MVo8Q6' },
    S('canon-abisko', 'Cañón de Abisko', 'Abiskojåkka canyon', 'Cañón del río a pocos minutos a pie, bonito para fotos.', 'River canyon a few minutes\' walk away, great for photos.'),
  ],
  kiruna: [
    S('jukkasjarvi', 'Jukkasjärvi y el río Torne', 'Jukkasjärvi', 'Pueblo del Icehotel junto al río, a 17 km de Kiruna.', 'The Icehotel village on the river, 17 km from Kiruna.'),
    S('kurravaara', 'Kurravaara', 'Kurravaara', 'Aldea a orillas del Torne, al norte de la ciudad, muy oscura.', 'Village on the Torne river north of town, very dark.'),
    { ...S('aurora-camp', 'Aurora Camp', 'Aurora Camp, Kiruna', 'Campamento junto al lago. Si te alojas allí, hay zonas geniales al lado del lago para ver auroras sin moverte. Recomendado por un viajero.', 'Lakeside camp. If you stay there, there are great spots right by the lake to watch the aurora without driving. Recommended by a traveller.'), url: 'https://maps.app.goo.gl/nd93cKCbBwENdiLn8' },
    S('irf', 'Instituto Sueco de Física Espacial (IRF)', 'Institutet för rymdfysik, Kiruna', 'Pequeña colina con buenas vistas. Pasa la estación y sigue el camino hasta un edificio pequeño rodeado de árboles; se puede aparcar allí.', 'Small hill with good views. Go past the station and follow the road to a small building among trees; you can park there.'),
    S('luossavaara', 'Luossavaara', 'Luossavaara, Kiruna', 'Colina junto a la ciudad, práctica sin coche, pero con algo de luz.', 'Hill next to town, handy without a car, but with some light.'),
  ],
  tromso: [
    S('telegrafbukta', 'Telegrafbukta', 'Telegrafbukta, Tromsø', 'Playa en la propia isla de Tromsø, a pie desde el centro. Opción rápida.', 'Beach on Tromsø island, walkable from the centre. A quick option.'),
    S('ersfjordbotn', 'Ersfjordbotn', 'Ersfjordbotn', 'Fiordo en la isla de Kvaløya rodeado de montañas, muy oscuro.', 'Fjord on Kvaløya island surrounded by mountains, very dark.'),
    S('skibotn', 'Skibotn', 'Skibotn', 'Valle del interior a unas 2 horas; suele estar despejado cuando la costa no.', 'Inland valley about 2 hours away; often clear when the coast is not.'),
  ],
  alta: [
    S('komsa', 'Monte Komsa', 'Komsa, Alta', 'Colina sobre la ciudad con vistas al fiordo.', 'Hill above town with views over the fjord.'),
    S('gargia', 'Gargia', 'Gargia Fjellstue', 'Valle a unos 25 km, sin luces, muy usado para ver auroras.', 'Valley about 25 km away, unlit, popular for aurora watching.'),
  ],
  lofoten: [
    S('uttakleiv', 'Playa de Uttakleiv', 'Uttakleiv beach', 'Playa orientada al norte con rocas y montañas, clásica para fotos.', 'North-facing beach with rocks and mountains, a photo classic.'),
    S('haukland', 'Playa de Haukland', 'Haukland beach', 'Junto a Uttakleiv, arena blanca y fácil acceso en coche.', 'Next to Uttakleiv, white sand and easy car access.'),
    S('gimsoy', 'Gimsøy', 'Gimsøy church', 'Isla llana con la iglesia junto al mar y horizonte muy abierto.', 'Flat island with the church by the sea and a very open horizon.'),
  ],
  'cabo-norte': [
    S('nordkapp', 'Meseta del Cabo Norte', 'Nordkapp', 'El acantilado del globo; en invierno solo en convoy.', 'The globe cliff; in winter only by convoy.'),
    S('skarsvag', 'Skarsvåg', 'Skarsvåg', 'Pequeño puerto pesquero cerca del cabo, con muy poca luz.', 'Small fishing harbour near the cape, with very little light.'),
  ],
  reikiavik: [
    S('grotta', 'Faro de Grótta', 'Grótta lighthouse', 'Faro en la punta de Seltjarnarnes, a 10 minutos del centro.', 'Lighthouse on the Seltjarnarnes tip, 10 minutes from the centre.'),
    S('thingvellir', 'Þingvellir', 'Þingvellir National Park', 'Parque nacional a unos 45 minutos, sin luces.', 'National park about 45 minutes away, with no lights.'),
    { ...S('landbrot', 'Landbrot Guesthouse', 'Landbrot Guesthouse, Iceland', 'Alojamiento en el sur de Islandia, lejos de Reikiavik, desde el que se pueden ver auroras sin moverte. Recomendado por un viajero que las vio a finales de septiembre.', 'Guesthouse in south Iceland, far from Reykjavík, where you can watch the aurora without driving. Recommended by a traveller who saw it in late September.'), url: 'https://maps.app.goo.gl/gf7mdkcUrwky1AvWA' },
    S('kleifarvatn', 'Lago Kleifarvatn', 'Kleifarvatn', 'Lago volcánico en la península de Reykjanes, oscuro y cerca de la ciudad.', 'Volcanic lake on the Reykjanes peninsula, dark and close to the city.'),
  ],
  akureyri: [
    S('kjarnaskogur', 'Kjarnaskógur', 'Kjarnaskógur, Akureyri', 'Bosque al sur de la ciudad, a pocos minutos en coche.', 'Forest south of town, a few minutes\' drive.'),
    S('godafoss', 'Goðafoss', 'Goðafoss', 'La cascada de los dioses, a 30 minutos; auroras sobre la cascada.', 'The waterfall of the gods, 30 minutes away; aurora over the falls.'),
    S('myvatn', 'Lago Mývatn', 'Mývatn', 'Zona volcánica a una hora, de los cielos más despejados de Islandia.', 'Volcanic area an hour away, with some of Iceland\'s clearest skies.'),
  ],
  fairbanks: [
    S('cleary-summit', 'Cleary Summit', 'Cleary Summit, Alaska', 'Collado a unos 30 minutos, por encima de la niebla helada.', 'Summit about 30 minutes away, above the ice fog.'),
    S('murphy-dome', 'Murphy Dome', 'Murphy Dome, Alaska', 'Cima al oeste con vistas en todas direcciones.', 'Summit to the west with views in every direction.'),
    S('chena-lakes', 'Chena Lakes', 'Chena Lakes Recreation Area', 'Lagos con aparcamiento y horizonte abierto, cerca de North Pole.', 'Lakes with parking and an open horizon, near North Pole.'),
  ],
  yellowknife: [
    S('pilots-monument', 'Pilot\'s Monument', 'Pilot\'s Monument, Yellowknife', 'Mirador sobre Old Town; cómodo, pero con algo de luz.', 'Lookout over Old Town; convenient, but with some light.'),
    S('prelude-lake', 'Prelude Lake', 'Prelude Lake Territorial Park', 'Lago en la Ingraham Trail, a unos 30 minutos y muy oscuro.', 'Lake on the Ingraham Trail, about 30 minutes away and very dark.'),
    S('aurora-village', 'Aurora Village', 'Aurora Village, Yellowknife', 'Campamento con tipis y visitas guiadas (de pago).', 'Camp with tipis and guided tours (paid).'),
  ],
};

// Destinos nuevos (tools/destinations-2.mjs): se pasan al mismo formato. d.t y s.t llevan los 6 idiomas,
// y build.mjs los usa antes que DEST_X / SPOT_X.
import { DEST2 } from './destinations-2.mjs';
for (const x of DEST2) {
  const { t } = x;
  DESTINATIONS.push({
    slug: x.slug, en: x.en, lat: x.lat, lon: x.lon, south: !!x.south, t,
    name: { es: t.es[0], en: t.en[0] }, country: { es: t.es[1], en: t.en[1] },
    text: { es: t.es[2], en: t.en[2] }, tips: { es: t.es[3], en: t.en[3] },
  });
  SPOTS[x.slug] = x.spots.map(([id, q, st]) => ({ id, name: st.es[0], q, es: st.es[1], en: st.en[1], t: st }));
}
