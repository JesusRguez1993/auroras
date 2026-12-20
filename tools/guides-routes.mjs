// Rutas de NowAurora (dic 2026): viajes reales de Jesús, día a día. Mismo formato que tools/guides.mjs,
// con `by` (firma) y `route: true`. Textos fr/it/de/zh en tools/guides-routes-x.mjs.
// OJO: nada de datos privados de los viajes (nombres, bote, reservas, códigos, teléfonos, empresa).
import { ROUTES_X } from './guides-routes-x.mjs';

const BY_LAP = { es: 'Ruta de Jesús, tour leader en la Laponia sueca y finlandesa. Precios orientativos de 2026.', en: 'Itinerary by Jesús, tour leader in Swedish and Finnish Lapland. Prices are a 2026 guide.' };
const BY_ISL = { es: 'Viaje que Jesús organizó por su cuenta (febrero de 2019).', en: 'A trip Jesús planned on his own (February 2019).' };

const R_ROV = {
  id: 'ruta-rovaniemi', route: true,
  dests: ['rovaniemi'],
  slug: { es: 'ruta-helsinki-rovaniemi-6-dias', en: 'helsinki-rovaniemi-itinerary-6-days', fr: 'itineraire-helsinki-rovaniemi-6-jours', it: 'itinerario-helsinki-rovaniemi-6-giorni', de: 'reiseroute-helsinki-rovaniemi-6-tage', zh: 'helsinki-rovaniemi-6-days' },
  es: {
    by: BY_LAP.es,
    title: 'Ruta de 6 días por Helsinki y Rovaniemi para ver auroras (tren nocturno y coche)',
    short: 'Ruta: Helsinki y Rovaniemi en 6 días',
    desc: 'Itinerario real de 6 días: Helsinki, tren nocturno a Laponia y 3 noches en Rovaniemi buscando auroras, con motos de nieve, renos, huskies, Papá Noel y sauna.',
    lead: 'Una ruta probada con un grupo de amigos: dos días en Helsinki, tren nocturno hasta el Círculo Polar Ártico y tres noches en Rovaniemi con coche para salir a buscar auroras. Con los sitios donde comimos, lo que pagamos y los trucos que aprendimos.',
    sec: [
      { h: 'Resumen', ul: ['Para quién: primera vez en Laponia, en pareja o con amigos, sin prisas y con coche.', 'Mejor época: de diciembre a marzo.', 'Auroras: 3 noches en {dest:rovaniemi} para buscarlas.', 'Cómo: avión a Helsinki, tren nocturno a Rovaniemi y coche de alquiler allí.'] },
      { h: 'Día 1 · Llegada a Helsinki', ul: ['Del aeropuerto al centro en tren local (líneas I y P): unos 30 minutos y unos 4 €.', 'Cena en el Restaurante Zetor, cocina finlandesa (mejor reservar).', 'Después, a tomar algo al Pub Peräkammari: vino caliente, juegos de mesa, billar y dianas.'] },
      { h: 'Día 2 · Helsinki y tren nocturno a Laponia', ul: ['Mañana: fortaleza de Suomenlinna (2-3 h). El ferry sale de la plaza del Mercado (Kauppatori), tarda 15-20 minutos y vale el billete normal de transporte público (unos 3,5 € por trayecto).', 'Comida: ramen en Fuji Biyori (es pequeñito), el mercado Kauppatori (hay de todo, hasta salami de oso) o cualquier mercado navideño, como el de la plaza del Senado.', 'Tarde: paseo y compras. A las 18:00 la Casa de la Música (Musiikkitalo) suele tener conciertos gratis (mira su web). Cena en el tailandés de al lado, Zaap Isan Thai.', 'Compra la cena y el desayuno para el tren: en el vagón restaurante no se puede comer tu propia comida.', 'Tren nocturno Helsinki → Rovaniemi (unas 12 h). Los compartimentos son dobles y pequeños.'] },
      { h: 'Día 3 · Rovaniemi y primera noche de auroras', ul: ['Recoge el coche en la misma estación de Rovaniemi (desde las 9:00).', 'Si tu alojamiento aún no está listo (muchos dan la llave a las 16:00), a comer a Pure Burger y a dar una vuelta.', '20:00 · motos de nieve de noche (unos 169 € por persona): a mitad de camino paran con fuego, perrito caliente, bebida y nubes de azúcar.', 'Si el cielo está despejado, a buscar auroras: mira la probabilidad de esa noche en la página de {dest:rovaniemi}.'] },
      { h: 'Día 4 · Renos, huskies y caza de auroras', ul: ['Mañana: granja de renos Vaara’s Reindeer Farm (unos 35-40 € por persona), con bebida caliente y galletas.', 'Tarde: safari de huskies, a unos 45 minutos de Rovaniemi (hay que llegar 30 minutos antes). No son huskies siberianos sino perros de trineo de Alaska, para que no te extrañe.', 'Noche: caza de auroras. A unos 20 minutos en coche hay sitios donde es fácil aparcar y caminar por un lago helado para hacer fotos: los tienes en la página de {dest:rovaniemi}, votados por otros viajeros.'] },
      { h: 'Día 5 · Papá Noel y sauna con baño en hielo', ul: ['Mañana: Santa Claus Village, a 8 km (la entrada es gratis). Ve pronto, porque las colas para ver a Papá Noel se hacen enormes. Se puede comer allí.', '18:00 · sauna y baño en el hielo con Roiske (unos 55 € por persona).', 'Noche: atentos otra vez a las auroras.'] },
      { h: 'Día 6 · Vuelta', ul: ['Devolver el coche y, si da tiempo, una ruta corta.', 'Truco: pide un late check-out para ducharte antes del vuelo (a nosotros nos lo dieron hasta las 15:00 por 50 €).'] },
      { h: 'Consejos prácticos', ul: ['En Rovaniemi se va andando a todas partes.', 'Aparcar: hay calles gratis (pregunta en tu alojamiento). Cuidado con aparcar cerca de los cruces: nos cayó una multa de 60 €.', 'Gasolina: unos 50 € por coche en 4 días usándolo a diario.', 'Otro restaurante bueno: Nili (oso, reno y alce), algo caro para las cantidades.', 'Si te sobra tiempo: pesca en hielo, raquetas, trineo de renos o el zoo ártico de Ranua.', 'Para el frío, mira la {guide:ropa}.'] },
    ],
    faq: [
      ['¿Cuántas noches hacen falta en Rovaniemi para ver auroras?', 'Con 3 noches tienes margen razonable si el tiempo acompaña. Las nubes mandan más que la actividad: mira la previsión cada tarde y sal cuando haya claros.'],
      ['¿Merece la pena el tren nocturno de Helsinki a Rovaniemi?', 'Sí: te ahorras una noche de hotel y un vuelo, y llegas por la mañana a Laponia. Los compartimentos son pequeños, así que lleva poco equipaje a mano.'],
    ],
  },
  en: {
    by: BY_LAP.en,
    title: '6-day Helsinki and Rovaniemi itinerary for the northern lights (night train and car)',
    short: 'Itinerary: Helsinki and Rovaniemi in 6 days',
    desc: 'A real 6-day itinerary: Helsinki, the night train to Lapland and 3 nights in Rovaniemi chasing the aurora, with snowmobiles, reindeer, huskies, Santa and a sauna.',
    lead: 'A route tested with a group of friends: two days in Helsinki, the night train to the Arctic Circle and three nights in Rovaniemi with a car to go aurora hunting. With the places we ate, what we paid and the tricks we learned.',
    sec: [
      { h: 'Overview', ul: ['Who it suits: a first trip to Lapland, as a couple or with friends, at an easy pace and with a car.', 'Best time: December to March.', 'Aurora: 3 nights in {dest:rovaniemi} to look for it.', 'How: fly to Helsinki, night train to Rovaniemi and a rental car there.'] },
      { h: 'Day 1 · Arrive in Helsinki', ul: ['Airport to the centre by local train (lines I and P): about 30 minutes and around €4.', 'Dinner at Restaurant Zetor, Finnish food (booking recommended).', 'Then drinks at Pub Peräkammari: mulled wine, board games, pool and darts.'] },
      { h: 'Day 2 · Helsinki and the night train to Lapland', ul: ['Morning: Suomenlinna fortress (2-3 h). The ferry leaves from Market Square (Kauppatori), takes 15-20 minutes and uses a normal public transport ticket (about €3.50 each way).', 'Lunch: ramen at Fuji Biyori (it is tiny), Kauppatori market (everything, even bear salami) or any Christmas market, like the one on Senate Square.', 'Afternoon: walk and shopping. At 18:00 the Helsinki Music Centre (Musiikkitalo) often has free concerts (check its website). Dinner at the Thai place next door, Zaap Isan Thai.', 'Buy dinner and breakfast for the train: you cannot eat your own food in the restaurant car.', 'Night train Helsinki → Rovaniemi (about 12 h). Cabins are doubles and small.'] },
      { h: 'Day 3 · Rovaniemi and the first aurora night', ul: ['Pick up the car at Rovaniemi station itself (from 9:00).', 'If your accommodation is not ready yet (many hand over keys at 16:00), have lunch at Pure Burger and wander around.', '20:00 · night snowmobile tour (about €169 per person): halfway they stop with a fire, hot dogs, drinks and marshmallows.', 'If the sky is clear, go aurora hunting: check that night\'s chance on the {dest:rovaniemi} page.'] },
      { h: 'Day 4 · Reindeer, huskies and an aurora hunt', ul: ['Morning: Vaara’s Reindeer Farm (about €35-40 per person), with a hot drink and biscuits.', 'Afternoon: husky safari about 45 minutes from Rovaniemi (arrive 30 minutes early). They are Alaskan sled dogs, not Siberian huskies, so do not be surprised.', 'Night: aurora hunt. About 20 minutes\' drive away there are spots with easy parking where you can walk on a frozen lake for photos: they are on the {dest:rovaniemi} page, voted by other travellers.'] },
      { h: 'Day 5 · Santa and a sauna with an ice dip', ul: ['Morning: Santa Claus Village, 8 km away (free entry). Go early: the queues to meet Santa get huge. You can have lunch there.', '18:00 · sauna and ice swimming with Roiske (about €55 per person).', 'Night: keep an eye on the aurora again.'] },
      { h: 'Day 6 · Home', ul: ['Return the car and, if there is time, a short drive.', 'Tip: ask for a late check-out so you can shower before the flight (we got one until 15:00 for €50).'] },
      { h: 'Practical tips', ul: ['You can walk everywhere in Rovaniemi.', 'Parking: some streets are free (ask your host). Do not park close to junctions: we got a €60 fine.', 'Fuel: about €50 per car over 4 days of daily use.', 'Another good restaurant: Nili (bear, reindeer and moose), a bit pricey for the portions.', 'Spare time? Ice fishing, snowshoeing, a reindeer sleigh ride or Ranua Arctic zoo.', 'For the cold, see the {guide:ropa}.'] },
    ],
    faq: [
      ['How many nights do I need in Rovaniemi to see the aurora?', 'Three nights give you a reasonable margin if the weather helps. Clouds matter more than activity: check the forecast every afternoon and go out when it clears.'],
      ['Is the Helsinki to Rovaniemi night train worth it?', 'Yes: you save a hotel night and a flight, and arrive in Lapland in the morning. Cabins are small, so keep your hand luggage light.'],
    ],
  },
};

const R_ABI = {
  id: 'ruta-abisko', route: true,
  dests: ['kiruna', 'abisko'],
  slug: { es: 'ruta-estocolmo-kiruna-abisko-7-dias', en: 'stockholm-kiruna-abisko-itinerary-7-days', fr: 'itineraire-stockholm-kiruna-abisko-7-jours', it: 'itinerario-stoccolma-kiruna-abisko-7-giorni', de: 'reiseroute-stockholm-kiruna-abisko-7-tage', zh: 'stockholm-kiruna-abisko-7-days' },
  es: {
    by: BY_LAP.es,
    title: 'Ruta de 7 días por Estocolmo, Kiruna y Abisko para ver auroras (tren nocturno y coche)',
    short: 'Ruta: Estocolmo, Kiruna y Abisko en 7 días',
    desc: 'Itinerario real de 7 días: Estocolmo, tren nocturno a Kiruna y 3 noches de auroras entre Kiruna y Abisko, con pueblo sami, Ice Hotel, trineo de perros y escalada en hielo.',
    lead: 'Una ruta para quien quiere el mejor cielo de Europa para ver auroras: Abisko y su famoso «agujero azul» entre montañas. Dos días en Estocolmo, tren nocturno al norte de Suecia y tres noches en Laponia con coche para moverse según las nubes.',
    sec: [
      { h: 'Resumen', ul: ['Para quién: quien busca el cielo más fiable para auroras y no le importa el frío.', 'Mejor época: de noviembre a marzo.', 'Auroras: 3 noches entre {dest:kiruna} y {dest:abisko}.', 'Cómo: avión a Estocolmo, tren nocturno a Kiruna y coche de alquiler allí.'] },
      { h: 'Día 1 · Llegada a Estocolmo', ul: ['Del aeropuerto al centro: Arlanda Express (desde 20 €, cada 20 minutos, unos 20 minutos de viaje) o autobús, más barato y más lento.', 'Cena en Kaffegillet, en Gamla Stan (los camareros hablan castellano).'] },
      { h: 'Día 2 · Estocolmo y tren nocturno al norte', ul: ['Desayuno en Greasy Spoon.', 'Paseo por Gamla Stan (plaza Stortorget, catedral, Palacio Real), Södermalm para el arte urbano o el Museo Vasa.', 'Comida: un ramen cerca del metro (mejor reservar online). Después, ruta de arte por las estaciones de metro.', 'Compra la cena y el desayuno en el Coop de la estación.', 'Tren nocturno Estocolmo → Kiruna (unas 16 h). Compartimentos de hasta 6 con camas estrechas: lleva tapones.'] },
      { h: 'Día 3 · Kiruna y primera noche de auroras', ul: ['Alquila ropa térmica (unos 70 € por persona) y desayuna en alguna cafetería cerca.', 'Comida en un buffet de la zona y compra para los días siguientes. Si quieres, recoge ya el coche.', 'Opcional: dormir en el Aurora Camp, junto a un lago y lejos de las luces (es lo que hicimos; también puedes alojarte en Kiruna o en Abisko). Si vas, el traslado es hacia las 14:00 y los taxis son muy caros: organízalo antes.', 'Noche: primera caza de auroras. Mira la probabilidad en la página de {dest:kiruna}.'] },
      { h: 'Día 4 · Pueblo sami, Ice Hotel y trineo de perros', ul: ['Recoge el coche si no lo hiciste el día anterior.', 'Mañana: pueblo sami Nutti Sámi Siida (unos 25 €) y el Ice Hotel de Jukkasjärvi (unos 30 €). El buffet del Ice Hotel está muy bien para comer.', '17:00 · trineo de perros.', 'Noche: barbacoa propia con un vino y auroras. En el Aurora Camp nos dejaron usar la barbacoa de una cabaña.'] },
      { h: 'Día 5 · Abisko: caminata, escalada en hielo y auroras', ul: ['Sal pronto: hay 1 h 40 min en coche hasta {dest:abisko}.', 'Mañana: caminata de unas 2 h por el parque nacional.', 'Comida en un buffet de la zona (no nos hizo falta reservar).', '14:00 · escalada en hielo (unos 110 € por persona).', 'Tarde: chocolate y vino caliente en un café de Abisko, cena y a buscar auroras. Abisko suele tener el cielo despejado aunque alrededor esté tapado.', 'Para esperar con el coche, el área de descanso junto al lago Vuoskojaure, en mitad de la nada: la tienes entre los sitios de la página de {dest:abisko}.'] },
      { h: 'Día 6 · Motos de nieve, spa y tren de vuelta', ul: ['Devuelve el coche.', 'Excursión en motos de nieve (la nuestra incluía la comida).', '16:00 · Aurora Spa en Camp Ripan (unos 54 € por persona): perfecto antes del tren.', 'Tren nocturno de vuelta a Estocolmo: compra antes la cena.'] },
      { h: 'Día 7 · Estocolmo y vuelta', ul: ['Llegada a Estocolmo y vuelo de regreso.'] },
      { h: 'Otras actividades en Kiruna y Abisko', ul: ['Pesca bajo el hielo con hoguera (unos 99 €), barbacoa sami junto al lago Torne (unos 155 €), raquetas de noche en Abisko (unos 110 €), motos de nieve de noche (unos 180 €), tour de auroras privado (unos 130 €) o en autobús compartido (unos 56 €).', 'Si dudas entre ir por tu cuenta o pagar una excursión, mira la guía {guide:excursion}.'] },
    ],
    faq: [
      ['¿Es mejor dormir en Kiruna o en Abisko para ver auroras?', 'Abisko suele tener más noches despejadas por su microclima, pero Kiruna tiene más servicios. Con coche puedes dormir en uno y moverte al otro según la previsión de nubes.'],
      ['¿Cuánto dura el tren nocturno de Estocolmo a Kiruna?', 'Unas 16 horas. Sale por la tarde y llega a mediodía del día siguiente, así que te ahorras una noche de hotel.'],
    ],
  },
  en: {
    by: BY_LAP.en,
    title: '7-day Stockholm, Kiruna and Abisko itinerary for the northern lights (night train and car)',
    short: 'Itinerary: Stockholm, Kiruna and Abisko in 7 days',
    desc: 'A real 7-day itinerary: Stockholm, the night train to Kiruna and 3 aurora nights between Kiruna and Abisko, with a Sámi village, the Icehotel, dog sledding and ice climbing.',
    lead: 'A route for anyone who wants Europe\'s most reliable aurora sky: Abisko and its famous "blue hole" between the mountains. Two days in Stockholm, the night train to northern Sweden and three nights in Lapland with a car to move around the clouds.',
    sec: [
      { h: 'Overview', ul: ['Who it suits: anyone after the most reliable aurora sky who does not mind the cold.', 'Best time: November to March.', 'Aurora: 3 nights between {dest:kiruna} and {dest:abisko}.', 'How: fly to Stockholm, night train to Kiruna and a rental car there.'] },
      { h: 'Day 1 · Arrive in Stockholm', ul: ['Airport to the centre: Arlanda Express (from €20, every 20 minutes, about 20 minutes) or the bus, cheaper and slower.', 'Dinner at Kaffegillet in Gamla Stan.'] },
      { h: 'Day 2 · Stockholm and the night train north', ul: ['Breakfast at Greasy Spoon.', 'Walk around Gamla Stan (Stortorget square, the cathedral, the Royal Palace), Södermalm for street art, or the Vasa Museum.', 'Lunch: ramen near the metro (book online). Then an art tour of the metro stations.', 'Buy dinner and breakfast at the Coop in the station.', 'Night train Stockholm → Kiruna (about 16 h). Cabins for up to 6 with narrow bunks: bring earplugs.'] },
      { h: 'Day 3 · Kiruna and the first aurora night', ul: ['Rent thermal gear (about €70 per person) and have breakfast at a café nearby.', 'Lunch at a buffet in the area and shop for the next days. You can pick up the car today if you like.', 'Optional: stay at Aurora Camp, by a lake and far from lights (that is what we did; you can also stay in Kiruna or Abisko). If you go, the transfer is around 14:00 and taxis are very expensive: arrange it in advance.', 'Night: first aurora hunt. Check the chance on the {dest:kiruna} page.'] },
      { h: 'Day 4 · Sámi village, Icehotel and dog sledding', ul: ['Pick up the car if you did not the day before.', 'Morning: Nutti Sámi Siida village (about €25) and the Icehotel in Jukkasjärvi (about €30). The Icehotel buffet is great for lunch.', '17:00 · dog sledding.', 'Night: your own barbecue with some wine, and the aurora. At Aurora Camp they let us use a cabin\'s barbecue.'] },
      { h: 'Day 5 · Abisko: hike, ice climbing and aurora', ul: ['Leave early: it is 1 h 40 min by car to {dest:abisko}.', 'Morning: a 2-hour hike in the national park.', 'Lunch at a buffet in the area (we did not need to book).', '14:00 · ice climbing (about €110 per person).', 'Afternoon: hot chocolate and mulled wine at a café in Abisko, dinner and aurora hunting. Abisko is often clear even when it is cloudy all around.', 'To wait with the car: the rest area by lake Vuoskojaure, in the middle of nowhere. It is among the spots on the {dest:abisko} page.'] },
      { h: 'Day 6 · Snowmobiles, spa and the train back', ul: ['Return the car.', 'Snowmobile tour (ours included lunch).', '16:00 · Aurora Spa at Camp Ripan (about €54 per person): perfect before the train.', 'Night train back to Stockholm: buy dinner beforehand.'] },
      { h: 'Day 7 · Stockholm and home', ul: ['Arrive in Stockholm and fly home.'] },
      { h: 'More activities in Kiruna and Abisko', ul: ['Ice fishing with a campfire (about €99), a Sámi barbecue by the Torne river (about €155), night snowshoeing in Abisko (about €110), a night snowmobile tour (about €180), a private aurora tour (about €130) or a shared bus tour (about €56).', 'Not sure whether to go on your own or book a tour? See the guide {guide:excursion}.'] },
    ],
    faq: [
      ['Is it better to stay in Kiruna or Abisko for the aurora?', 'Abisko usually gets more clear nights thanks to its microclimate, but Kiruna has more services. With a car you can stay in one and drive to the other depending on the cloud forecast.'],
      ['How long is the night train from Stockholm to Kiruna?', 'About 16 hours. It leaves in the evening and arrives around midday the next day, so you save a hotel night.'],
    ],
  },
};

const R_ISL = {
  id: 'ruta-islandia', route: true,
  dests: ['reikiavik'],
  slug: { es: 'ruta-islandia-8-dias-invierno', en: 'iceland-winter-itinerary-8-days', fr: 'itineraire-islande-8-jours-hiver', it: 'itinerario-islanda-8-giorni-inverno', de: 'island-reiseroute-8-tage-winter', zh: 'iceland-8-days-winter' },
  es: {
    by: BY_ISL.es,
    title: 'Ruta de 8 días por Islandia en invierno para ver auroras: costa sur y Snæfellsnes en coche',
    short: 'Ruta: Islandia en 8 días en invierno',
    desc: 'Itinerario de 8 días en coche por Islandia en febrero: costa sur, Jökulsárlón, cascadas, Snæfellsnes, Círculo Dorado y Reikiavik, con 6 noches para buscar auroras.',
    lead: 'Un viaje en coche de alquiler propio, a tu ritmo: paisaje de día y auroras de noche. Primero hacia el este por la costa sur hasta la laguna glaciar, luego la península de Snæfellsnes, el Círculo Dorado y Reikiavik. En febrero, con nieve y pocas horas de luz.',
    sec: [
      { h: 'Resumen', ul: ['Para quién: quien quiere paisaje de día y auroras de noche, conduciendo.', 'Cómo: todo en coche de alquiler propio. Mira cada día el estado de las carreteras (road.is) y los avisos de safetravel.is.', 'Mejor época: de octubre a marzo.', 'Auroras: 6 noches para buscarlas. Yo, en febrero, las vi una: en Islandia mandan las nubes, así que cuantas más noches, mejor. Mira la probabilidad en la página de {dest:reikiavik}.'] },
      { h: 'Día 1 · Keflavík → Rauðaberg (6 h)', ul: ['Llegada hacia las 10:45 y directos hacia el este por la costa sur.', 'Noche en Rauðaberg, ya lejos de las luces.'] },
      { h: 'Día 2 · Jökulsárlón, Skaftafell y Hörgsland', ul: ['Laguna glaciar de Jökulsárlón (50 min), parque de Skaftafell (50 min) y Hörgsland (45 min).', 'Parada posible: el cañón Fjaðrárgljúfur.'] },
      { h: 'Día 3 · Cascadas del sur y Reikiavik', ul: ['Skógafoss (1 h 20 min), Seljalandsfoss (25 min) y Reikiavik (1 h 40 min).', 'Paradas posibles: los volcanes Eyjafjallajökull y Katla.'] },
      { h: 'Día 4 · Península de Snæfellsnes', ul: ['Snæfellsnes (2 h), glaciar Snæfellsjökull (50 min) y Ólafsvík (30 min).', 'Noche lejos de luces: buena para auroras.'] },
      { h: 'Día 5 · Vuelta a Reikiavik', ul: ['Hallgrímskirkja, Harpa, el Viajero del Sol (Sólfar) y, para los curiosos, el Museo Falológico.'] },
      { h: 'Día 6 · Círculo Dorado', ul: ['Gullfoss y Geysir, con Þingvellir de camino.'] },
      { h: 'Día 7 · Blue Lagoon y despedida', ul: ['Blue Lagoon y última noche en Reikiavik (Kiki Bar, Kaffibarinn, Café Solon).'] },
      { h: 'Día 8 · Vuelta', ul: ['Vuelo hacia las 11:30 desde Keflavík.'] },
    ],
    faq: [
      ['¿Se puede conducir por Islandia en invierno?', 'Sí, con cuidado y algo de experiencia. Mira cada día road.is y safetravel.is, porque el viento y el hielo pueden cerrar carreteras.'],
      ['¿Cuántas noches hacen falta para ver auroras en Islandia?', 'Cuantas más mejor: el tiempo cambia mucho. Con 6 noches yo las vi una. Moverte unos kilómetros buscando claros ayuda.'],
    ],
  },
  en: {
    by: BY_ISL.en,
    title: '8-day Iceland winter itinerary for the northern lights: south coast and Snæfellsnes by car',
    short: 'Itinerary: Iceland in 8 days in winter',
    desc: 'An 8-day self-drive Iceland itinerary in February: south coast, Jökulsárlón, waterfalls, Snæfellsnes, the Golden Circle and Reykjavík, with 6 nights to look for the aurora.',
    lead: 'A trip in your own rental car, at your own pace: landscapes by day and auroras by night. First east along the south coast to the glacier lagoon, then the Snæfellsnes peninsula, the Golden Circle and Reykjavík. In February, with snow and short days.',
    sec: [
      { h: 'Overview', ul: ['Who it suits: anyone who wants landscapes by day and auroras by night, driving.', 'How: all in your own rental car. Check road conditions (road.is) and safetravel.is alerts every day.', 'Best time: October to March.', 'Aurora: 6 nights to look for it. In February I saw it on one: in Iceland clouds decide, so the more nights the better. Check the chance on the {dest:reikiavik} page.'] },
      { h: 'Day 1 · Keflavík → Rauðaberg (6 h)', ul: ['Arrive around 10:45 and head straight east along the south coast.', 'Night in Rauðaberg, already far from lights.'] },
      { h: 'Day 2 · Jökulsárlón, Skaftafell and Hörgsland', ul: ['Jökulsárlón glacier lagoon (50 min), Skaftafell park (50 min) and Hörgsland (45 min).', 'Possible stop: Fjaðrárgljúfur canyon.'] },
      { h: 'Day 3 · South coast waterfalls and Reykjavík', ul: ['Skógafoss (1 h 20 min), Seljalandsfoss (25 min) and Reykjavík (1 h 40 min).', 'Possible stops: the Eyjafjallajökull and Katla volcanoes.'] },
      { h: 'Day 4 · Snæfellsnes peninsula', ul: ['Snæfellsnes (2 h), Snæfellsjökull glacier (50 min) and Ólafsvík (30 min).', 'A night far from lights: good for the aurora.'] },
      { h: 'Day 5 · Back to Reykjavík', ul: ['Hallgrímskirkja, Harpa, the Sun Voyager (Sólfar) and, for the curious, the Phallological Museum.'] },
      { h: 'Day 6 · Golden Circle', ul: ['Gullfoss and Geysir, with Þingvellir on the way.'] },
      { h: 'Day 7 · Blue Lagoon and farewell', ul: ['Blue Lagoon and a last night out in Reykjavík (Kiki Bar, Kaffibarinn, Café Solon).'] },
      { h: 'Day 8 · Home', ul: ['Flight around 11:30 from Keflavík.'] },
    ],
    faq: [
      ['Can I drive in Iceland in winter?', 'Yes, carefully and with some experience. Check road.is and safetravel.is every day, because wind and ice can close roads.'],
      ['How many nights do I need to see the aurora in Iceland?', 'The more the better: the weather changes a lot. With 6 nights I saw it once. Driving a few kilometres to find clear patches helps.'],
    ],
  },
};

export const GUIDES_ROUTES = [R_ROV, R_ABI, R_ISL];
for (const g of GUIDES_ROUTES) Object.assign(g, ROUTES_X[g.id]);
