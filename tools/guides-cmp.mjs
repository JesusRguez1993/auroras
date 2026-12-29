// Guías de comparación y rutas (dic 2026): Tromsø o Rovaniemi, de Tromsø a Abisko, Islandia o Laponia.
// Salen de las dudas que más se repiten en los foros de viajes. Mismo formato que tools/guides.mjs.
// dests: destinos en los que la guía sale primero en «Guías relacionadas». Textos fr/it/de/zh en tools/guides-cmp-x.mjs.
import { CMP_X } from './guides-cmp-x.mjs';

const TRO_ROV = {
  id: 'tromso-rovaniemi',
  dests: ['tromso', 'rovaniemi'],
  slug: { es: 'tromso-o-rovaniemi-auroras', en: 'tromso-or-rovaniemi-northern-lights', fr: 'tromso-ou-rovaniemi-aurores-boreales', it: 'tromso-o-rovaniemi-aurora-boreale', de: 'tromso-oder-rovaniemi-polarlichter', zh: 'tromso-or-rovaniemi' },
  es: {
    title: "¿Tromsø o Rovaniemi para ver auroras? Diferencias, clima y cuál elegir",
    short: "Tromsø o Rovaniemi: ¿cuál elegir?",
    desc: "Tromsø o Rovaniemi para ver auroras boreales: frío, nubes, paisaje, actividades y precios comparados, y para qué tipo de viaje encaja mejor cada uno.",
    lead: "Son los dos destinos de auroras más populares de Europa y la duda más repetida en los foros de viajes. Los dos funcionan muy bien, pero son viajes distintos: uno es costa, fiordos y montaña; el otro, bosque nevado, lagos helados y mucho frío seco. Te contamos las diferencias desde lo que hemos visto llevando grupos a Laponia y viajando por libre al norte de Noruega.",
    sec: [
      { h: "En pocas palabras", ul: ["{dest:tromso}: más al norte, en plena costa noruega, con fiordos y montañas. Menos frío, pero más nubes y tiempo cambiante. Ideal si te gusta el paisaje y no te importa moverte para buscar cielo despejado.", "{dest:rovaniemi}: en el Círculo Polar Ártico, tierra adentro en la Laponia finlandesa. Mucho más frío y seco, con más noches despejadas seguidas y nieve casi asegurada. Ideal para familias y para quien quiere actividades de invierno."] },
      { h: "Probabilidad de ver auroras", p: ["Tromsø está a unos 69,6° N, justo bajo el óvalo auroral: con actividad baja (Kp 1-2) ya puede haber auroras sobre la ciudad. Rovaniemi está a 66,5° N y suele necesitar algo más de actividad (Kp 2-3), aunque en una noche normal de invierno también se ven.", "La gran diferencia son las nubes. La costa noruega recibe el aire húmedo del Atlántico y las noches tapadas son frecuentes; por eso en Tromsø las excursiones conducen a veces 100-150 km hacia el interior, incluso hasta Finlandia, buscando claros. En Rovaniemi el clima es continental: cuando entra una racha de frío seco, puede haber varias noches despejadas seguidas."] },
      { h: "Frío y luz", ul: ["Tromsø: en invierno, entre -2 y -8 °C de media, con viento y a veces lluvia o aguanieve. Entre finales de noviembre y mediados de enero el sol no llega a salir (noche polar), pero hay unas horas de luz azulada a mediodía.", "Rovaniemi: entre -10 y -20 °C de media en pleno invierno, y algunas noches por debajo de -30 °C. En diciembre hay unas pocas horas de luz; el sol apenas asoma sobre el horizonte.", "Con buena ropa los dos se aguantan bien. Mira nuestra guía de qué ropa llevar."] },
      { h: "Qué más hacer", ul: ["Tromsø: avistamiento de ballenas en los fiordos (aproximadamente de noviembre a enero), excursiones en barco, teleférico con vistas a la ciudad, raquetas y trineo de perros en los valles cercanos.", "Rovaniemi: la Aldea de Papá Noel en el Círculo Polar, granjas de renos y huskies, motos de nieve por ríos y lagos helados, iglús de cristal y el museo Arktikum.", "Si viajas con niños pequeños o en Navidad, Rovaniemi suele encajar mejor. Si te mueve más el paisaje, Tromsø."] },
      { h: "Precio y cómo llegar", p: ["Noruega suele ser más cara que Finlandia en alojamiento, comida y excursiones. A las dos ciudades hay vuelos directos desde muchas ciudades europeas en temporada, y a Rovaniemi también se llega en tren nocturno desde Helsinki.", "¿Y si quieres las dos? Se pueden combinar en un mismo viaje cruzando por {dest:kilpisjarvi} y la Laponia finlandesa: son unos 600 km por carretera, así que hace falta al menos un día de viaje."] },
      { h: "Nuestra recomendación", p: ["Si tienes pocas noches y quieres maximizar las opciones, elige según el tiempo de esos días: la previsión de nubes manda más que el destino. Para un viaje tranquilo, con nieve y actividades, Rovaniemi. Para fiordos, ballenas y una caza de auroras más aventurera, Tromsø. En las páginas de cada destino tienes la probabilidad hora a hora y los mejores sitios para mirar."] },
    ],
    faq: [
      ["¿Dónde hay más probabilidad de ver auroras, en Tromsø o en Rovaniemi?", "Tromsø está más al norte y ve auroras con menos actividad, pero tiene más nubes. Rovaniemi necesita algo más de actividad pero suele tener más noches despejadas. Al final, lo que más pesa son las nubes de cada noche."],
      ["¿Cuál es más frío?", "Rovaniemi, con diferencia: en pleno invierno suele estar entre -10 y -20 °C, mientras que en Tromsø lo normal es entre -2 y -8 °C, aunque con más viento y humedad."],
      ["¿Se pueden visitar los dos en el mismo viaje?", "Sí, pero hay unos 600 km entre ellos. Lo más práctico es ir en coche o en excursión por Kilpisjärvi, o hacer un vuelo con escala."],
    ],
  },
  en: {
    title: "Tromsø or Rovaniemi for the northern lights? Differences, weather and which to choose",
    short: "Tromsø or Rovaniemi: which to choose?",
    desc: "Tromsø or Rovaniemi for the northern lights: cold, clouds, scenery, activities and prices compared, and which kind of trip suits each one best.",
    lead: "They are Europe's two most popular aurora destinations and the question that comes up most in travel forums. Both work very well, but they are different trips: one is coast, fjords and mountains; the other is snowy forest, frozen lakes and dry, deep cold. Here are the differences, from leading groups in Lapland and travelling independently in northern Norway.",
    sec: [
      { h: "In short", ul: ["{dest:tromso}: further north, right on the Norwegian coast, with fjords and mountains. Milder, but cloudier and more changeable. Ideal if you love scenery and do not mind driving to find clear skies.", "{dest:rovaniemi}: on the Arctic Circle, inland in Finnish Lapland. Much colder and drier, with more runs of clear nights and almost guaranteed snow. Ideal for families and for anyone who wants winter activities."] },
      { h: "Chance of seeing the aurora", p: ["Tromsø sits at about 69.6° N, right under the auroral oval: even with low activity (Kp 1-2) there can be auroras over the city. Rovaniemi is at 66.5° N and usually needs a bit more activity (Kp 2-3), although on a normal winter night you can see them there too.", "The big difference is clouds. The Norwegian coast gets moist Atlantic air and overcast nights are common, which is why Tromsø tours sometimes drive 100-150 km inland, even into Finland, chasing clear skies. Rovaniemi has a continental climate: when a dry cold spell sets in, you can get several clear nights in a row."] },
      { h: "Cold and daylight", ul: ["Tromsø: in winter, around -2 to -8 °C on average, with wind and sometimes rain or sleet. From late November to mid-January the sun does not rise (polar night), but there are a few hours of bluish light around midday.", "Rovaniemi: around -10 to -20 °C on average in midwinter, and some nights below -30 °C. In December there are only a few hours of daylight; the sun barely clears the horizon.", "With the right clothes both are perfectly manageable. See our guide on what to wear."] },
      { h: "What else to do", ul: ["Tromsø: whale watching in the fjords (roughly November to January), boat trips, the cable car with views over the city, snowshoeing and dog sledding in nearby valleys.", "Rovaniemi: Santa Claus Village on the Arctic Circle, reindeer and husky farms, snowmobiling on frozen rivers and lakes, glass igloos and the Arktikum museum.", "If you are travelling with small children or at Christmas, Rovaniemi usually fits better. If scenery is what moves you, Tromsø."] },
      { h: "Prices and getting there", p: ["Norway is usually more expensive than Finland for accommodation, food and tours. Both cities have direct flights from many European cities in season, and you can also reach Rovaniemi by night train from Helsinki.", "Want both? You can combine them in one trip by crossing through {dest:kilpisjarvi} and Finnish Lapland: it is about 600 km by road, so allow at least one travel day."] },
      { h: "Our recommendation", p: ["If you only have a few nights and want the best odds, let the weather decide: the cloud forecast matters more than the destination. For a relaxed trip with snow and activities, Rovaniemi. For fjords, whales and a more adventurous aurora chase, Tromsø. Each destination page has the hour-by-hour chance and the best viewing spots."] },
    ],
    faq: [
      ["Where is the aurora more likely, Tromsø or Rovaniemi?", "Tromsø is further north and sees auroras with less activity, but it is cloudier. Rovaniemi needs a little more activity but usually has more clear nights. In the end, each night's clouds matter most."],
      ["Which one is colder?", "Rovaniemi, by far: in midwinter it is usually -10 to -20 °C, while Tromsø is typically -2 to -8 °C, though windier and more humid."],
      ["Can I visit both on the same trip?", "Yes, but they are about 600 km apart. The most practical options are driving or a tour through Kilpisjärvi, or a flight with a connection."],
    ],
  },
};

const TRO_ABI = {
  id: 'tromso-abisko',
  dests: ['abisko', 'tromso', 'kiruna'],
  slug: { es: 'como-ir-de-tromso-a-abisko', en: 'tromso-to-abisko', fr: 'aller-de-tromso-a-abisko', it: 'come-andare-da-tromso-ad-abisko', de: 'von-tromso-nach-abisko', zh: 'tromso-to-abisko' },
  es: {
    title: "Cómo ir de Tromsø a Abisko (y Kiruna): coche, bus y tren en invierno",
    short: "Cómo ir de Tromsø a Abisko",
    desc: "Cómo ir de Tromsø a Abisko y Kiruna en invierno: en coche por Narvik, en bus y tren, cuánto se tarda, qué puede cortar la ruta y consejos para combinar los dos destinos.",
    lead: "Tromsø y Abisko son una de las combinaciones más bonitas para un viaje de auroras: la costa noruega con sus fiordos y, a pocas horas, el valle sueco famoso por sus cielos despejados. Te explicamos cómo hacer el trayecto en invierno y qué tener en cuenta.",
    sec: [
      { h: "Por qué combinar los dos", p: ["{dest:tromso} tiene paisaje de costa y mucha oferta de excursiones, pero también más nubes. {dest:abisko}, al otro lado de las montañas, está en una zona más seca protegida por las montañas, el famoso «agujero azul», donde muchas noches sigue despejado aunque en la costa llueva. Juntar los dos en un viaje te da dos climas distintos y más opciones de ver auroras."] },
      { h: "En coche: unas 4 horas", ul: ["Son unos 300 km: de Tromsø hacia el sur por la E8 y la E6 hasta la zona de Narvik, y desde allí la E10 cruza las montañas hasta Abisko.", "En invierno cuenta con 4 a 5 horas, más si nieva. La subida de la E10 por Bjørnfjell es de alta montaña y a veces se cierra por temporal o se pasa en convoy detrás de una quitanieves.", "Antes de salir, mira el estado de las carreteras en la web de tráfico de Noruega (Statens vegvesen) y de Suecia (Trafikverket).", "Si alquilas el coche en Noruega y lo dejas en Suecia, pregunta por el recargo de devolución en otro país: suele ser alto. Muchas veces compensa volver al punto de partida."] },
      { h: "En transporte público: bus + tren", ul: ["Hay autobuses exprés entre Tromsø y Narvik, de unas 4 horas.", "En Narvik se coge el tren que cruza a Suecia por la línea del mineral (Ofotbanen y Malmbanan). Hasta Abisko hay alrededor de 1 h 20 min, con un paisaje espectacular sobre el fiordo.", "En Abisko hay dos paradas: Abisko Östra, en el pueblo, y Abisko Turiststation, junto al albergue y el telesilla de la Aurora Sky Station. Baja en la que te quede más cerca del alojamiento.", "Mira siempre los horarios del día: hay pocas conexiones y no siempre encajan bien entre sí. Si te sale ajustado, duerme una noche en Narvik."] },
      { h: "Seguir hasta Kiruna", p: ["Desde Abisko, el mismo tren continúa hasta {dest:kiruna} en algo más de una hora. Kiruna tiene aeropuerto con vuelos a Estocolmo, así que una ruta muy práctica es entrar por Tromsø y salir por Kiruna (o al revés), sin tener que volver sobre tus pasos."] },
      { h: "Qué puede fallar en invierno", ul: ["La carretera E10 puede cerrarse unas horas por viento o nieve.", "La línea de tren a veces se interrumpe por aludes o incidencias. Si pasa, suele haber autobuses de sustitución, pero con retraso.", "Deja margen: no pongas el trayecto el mismo día que un vuelo de vuelta. Y lleva agua, algo de comer y ropa de abrigo a mano, aunque vayas en tren."] },
      { h: "Cuántas noches en cada sitio", p: ["Con 6-7 noches, un reparto que funciona bien es 3 en Tromsø y 3 en Abisko (o 2 en Abisko y 1 en Kiruna). Así tienes varias oportunidades en cada clima. Usa la previsión hora a hora para decidir qué noches salir y dónde."] },
    ],
    faq: [
      ["¿Cuánto se tarda de Tromsø a Abisko?", "En coche, unas 4 horas (más en invierno si nieva). En transporte público, unas 6 horas o más sumando el bus a Narvik y el tren a Abisko, según cómo encajen los horarios."],
      ["¿Hay tren directo de Tromsø a Abisko?", "No. Tromsø no tiene tren. Hay que ir en bus hasta Narvik y allí coger el tren que va a Abisko y Kiruna."],
      ["¿Merece la pena ir a Abisko si ya estoy en Tromsø?", "Si tienes varios días, sí: Abisko suele tener cielos más despejados que la costa y es uno de los mejores sitios de Europa para ver auroras."],
    ],
  },
  en: {
    title: "How to get from Tromsø to Abisko (and Kiruna): car, bus and train in winter",
    short: "How to get from Tromsø to Abisko",
    desc: "How to get from Tromsø to Abisko and Kiruna in winter: driving via Narvik, bus and train, travel times, what can close the route and tips for combining both destinations.",
    lead: "Tromsø and Abisko are one of the best combinations for an aurora trip: the Norwegian coast with its fjords and, a few hours away, the Swedish valley famous for its clear skies. Here is how to make the trip in winter and what to keep in mind.",
    sec: [
      { h: "Why combine them", p: ["{dest:tromso} has coastal scenery and plenty of tours, but also more clouds. {dest:abisko}, on the other side of the mountains, sits in a drier area sheltered by the peaks, the famous \"blue hole\", where many nights stay clear even when it rains on the coast. Doing both in one trip gives you two different climates and better odds of seeing the aurora."] },
      { h: "By car: about 4 hours", ul: ["It is about 300 km: south from Tromsø on the E8 and E6 towards Narvik, then the E10 crosses the mountains to Abisko.", "In winter allow 4 to 5 hours, more if it snows. The E10 climb over Bjørnfjell is high mountain road and sometimes closes in storms or runs in convoy behind a snowplough.", "Before you leave, check road conditions on the Norwegian (Statens vegvesen) and Swedish (Trafikverket) traffic websites.", "If you rent the car in Norway and drop it in Sweden, ask about the one-way cross-border fee: it is usually high. Returning to where you started often works out cheaper."] },
      { h: "By public transport: bus + train", ul: ["Express buses run between Tromsø and Narvik in about 4 hours.", "In Narvik you take the train that crosses into Sweden on the iron ore line (Ofotbanen and Malmbanan). It takes about 1 h 20 min to Abisko, with spectacular views over the fjord.", "Abisko has two stops: Abisko Östra, in the village, and Abisko Turiststation, next to the mountain lodge and the Aurora Sky Station chairlift. Get off at the one closest to where you stay.", "Always check that day's timetables: connections are few and do not always line up. If it is tight, spend a night in Narvik."] },
      { h: "On to Kiruna", p: ["From Abisko the same train continues to {dest:kiruna} in just over an hour. Kiruna has an airport with flights to Stockholm, so a very practical route is to fly into Tromsø and out of Kiruna (or the other way round) without backtracking."] },
      { h: "What can go wrong in winter", ul: ["The E10 can close for a few hours because of wind or snow.", "The railway is sometimes interrupted by avalanches or incidents. Replacement buses usually run, but with delays.", "Leave a buffer: do not plan the transfer on the same day as your flight home. And keep water, some food and warm clothes at hand, even on the train."] },
      { h: "How many nights in each place", p: ["With 6-7 nights, a split that works well is 3 in Tromsø and 3 in Abisko (or 2 in Abisko and 1 in Kiruna). That gives you several chances in each climate. Use the hour-by-hour forecast to decide which nights to go out and where."] },
    ],
    faq: [
      ["How long does it take from Tromsø to Abisko?", "About 4 hours by car (more in winter if it snows). By public transport, around 6 hours or more with the bus to Narvik and the train to Abisko, depending on how the timetables connect."],
      ["Is there a direct train from Tromsø to Abisko?", "No. Tromsø has no railway. Take a bus to Narvik and the train from there to Abisko and Kiruna."],
      ["Is Abisko worth it if I am already in Tromsø?", "If you have several days, yes: Abisko usually has clearer skies than the coast and is one of the best places in Europe to see the aurora."],
    ],
  },
};

const ISL_LAP = {
  id: 'islandia-laponia',
  dests: ['reikiavik', 'akureyri', 'rovaniemi', 'levi', 'abisko'],
  slug: { es: 'islandia-o-laponia-auroras', en: 'iceland-or-lapland-northern-lights', fr: 'islande-ou-laponie-aurores-boreales', it: 'islanda-o-lapponia-aurora-boreale', de: 'island-oder-lappland-polarlichter', zh: 'iceland-or-lapland' },
  es: {
    title: "¿Islandia o Laponia para ver auroras? Comparativa para elegir tu viaje",
    short: "Islandia o Laponia: ¿cuál elegir?",
    desc: "Islandia o Laponia para ver auroras boreales: clima, nubes, paisajes, actividades, precio y mejor época, comparados para que elijas el viaje que te encaja.",
    lead: "Las dos son apuestas seguras para ver auroras, pero el viaje no se parece en nada. Islandia es un viaje de paisajes, carretera y tiempo cambiante; Laponia, un invierno de manual con nieve, bosque y actividades. Te ayudamos a elegir.",
    sec: [
      { h: "En pocas palabras", ul: ["Islandia ({dest:reikiavik}, {dest:akureyri}): cascadas, glaciares, playas negras y aguas termales. Clima suave para la latitud pero muy cambiante, con mucho viento y nubes. Lo mejor es moverse en coche o en excursiones.", "Laponia (Finlandia, Suecia y el interior de Noruega: {dest:rovaniemi}, {dest:levi}, {dest:abisko}…): frío intenso, nieve asegurada de diciembre a marzo y cielos más estables. Perfecta para actividades de invierno y para familias."] },
      { h: "Probabilidad de ver auroras", p: ["Las dos están bajo el óvalo auroral, así que la actividad casi nunca es el problema: lo que decide son las nubes. En Islandia el tiempo cambia en horas y puede haber varias noches tapadas seguidas, aunque moviéndote unos kilómetros a veces encuentras claros. En la Laponia interior, cuando entra el frío seco, es habitual tener varias noches despejadas seguidas. Si tu única prioridad son las auroras y tienes pocas noches, Laponia suele dar algo más de margen."] },
      { h: "Clima y luz", ul: ["Islandia: en invierno, entre -5 y 3 °C en la costa, con viento fuerte y temporales. En diciembre hay unas 4-5 horas de luz en Reikiavik.", "Laponia: entre -10 y -25 °C, con frío seco y poco viento en el interior. En diciembre la luz es muy escasa; en febrero y marzo los días ya se alargan mucho.", "Para Islandia importa más una buena capa impermeable y cortavientos; para Laponia, abrigo de verdad en pies y manos."] },
      { h: "Qué más hacer", ul: ["Islandia: Círculo Dorado, costa sur con cascadas y la playa de diamantes, cuevas de hielo en invierno con guía, ballenas en el norte y baños termales.", "Laponia: huskies y renos, motos de nieve, pesca en el hielo, saunas junto a lagos helados, iglús de cristal y, en diciembre, todo el ambiente navideño.", "Islandia encaja mejor si quieres un viaje de paisajes con las auroras como guinda. Laponia, si buscas un viaje de invierno completo."] },
      { h: "Conducir, precio y mejor época", p: ["En Islandia mucha gente alquila coche, pero en invierno la carretera puede ser complicada: consulta cada día el estado de las carreteras (road.is) y los avisos de safetravel.is, y si no tienes experiencia con hielo y viento, mejor excursiones. En Laponia muchas actividades incluyen recogida en el hotel. Islandia suele ser más cara en casi todo.", "Mejor época: en Islandia, de septiembre a abril, con los meses cercanos a los equinoccios (septiembre-octubre y marzo) como muy buenos. En Laponia, de diciembre a marzo para tener nieve, y finales de agosto y septiembre para ver auroras reflejadas en los lagos."] },
      { h: "Nuestra recomendación", p: ["Primera vez y viaje con niños o actividades: Laponia. Viaje de fotografía y paisajes, con flexibilidad para moverte: Islandia. Sea cual sea, reserva varias noches (3-4 como mínimo) y mira la previsión de nubes de cada día para decidir cuándo salir."] },
    ],
    faq: [
      ["¿Dónde se ven más auroras, en Islandia o en Laponia?", "La actividad es parecida en las dos. La diferencia son las nubes: la Laponia interior suele tener más noches despejadas seguidas, y en Islandia el tiempo cambia más."],
      ["¿Qué es más barato?", "En general, Laponia (sobre todo la finlandesa y la sueca). Islandia es de los destinos más caros de Europa en alojamiento, comida y excursiones."],
      ["¿Se puede conducir en invierno en Islandia?", "Sí, con precaución y experiencia. Hay que revisar cada día road.is y safetravel.is, porque el viento y el hielo pueden cerrar carreteras."],
    ],
  },
  en: {
    title: "Iceland or Lapland for the northern lights? A comparison to choose your trip",
    short: "Iceland or Lapland: which to choose?",
    desc: "Iceland or Lapland for the northern lights: weather, clouds, scenery, activities, prices and best time compared, so you can pick the trip that suits you.",
    lead: "Both are safe bets for seeing the aurora, but the trips are nothing alike. Iceland is a trip of landscapes, road and changeable weather; Lapland is a textbook winter with snow, forest and activities. We help you choose.",
    sec: [
      { h: "In short", ul: ["Iceland ({dest:reikiavik}, {dest:akureyri}): waterfalls, glaciers, black beaches and hot springs. Mild for its latitude but very changeable, with lots of wind and cloud. Best explored by car or on tours.", "Lapland (Finland, Sweden and inland Norway: {dest:rovaniemi}, {dest:levi}, {dest:abisko}…): deep cold, guaranteed snow from December to March and steadier skies. Perfect for winter activities and families."] },
      { h: "Chance of seeing the aurora", p: ["Both sit under the auroral oval, so activity is rarely the problem: clouds decide. In Iceland the weather changes within hours and you can get several overcast nights in a row, though driving a few kilometres sometimes finds clear patches. In inland Lapland, when dry cold sets in, several clear nights in a row are common. If the aurora is your only priority and you have few nights, Lapland usually gives a bit more margin."] },
      { h: "Weather and daylight", ul: ["Iceland: in winter, -5 to 3 °C on the coast, with strong winds and storms. In December Reykjavík gets about 4-5 hours of daylight.", "Lapland: -10 to -25 °C, with dry cold and little wind inland. Daylight is very short in December; by February and March the days are much longer.", "For Iceland a good waterproof, windproof shell matters most; for Lapland, real insulation for your feet and hands."] },
      { h: "What else to do", ul: ["Iceland: the Golden Circle, the south coast waterfalls and Diamond Beach, guided ice caves in winter, whales in the north and geothermal baths.", "Lapland: huskies and reindeer, snowmobiles, ice fishing, saunas by frozen lakes, glass igloos and, in December, the full Christmas atmosphere.", "Iceland suits a landscape trip with the aurora as the cherry on top. Lapland suits a complete winter holiday."] },
      { h: "Driving, prices and best time", p: ["Many people rent a car in Iceland, but winter roads can be tricky: check road conditions (road.is) and safetravel.is alerts every day, and if you have no experience with ice and wind, book tours instead. In Lapland many activities include hotel pick-up. Iceland is usually more expensive across the board.", "Best time: in Iceland, September to April, with the months around the equinoxes (September-October and March) especially good. In Lapland, December to March for snow, and late August to September for auroras reflected in the lakes."] },
      { h: "Our recommendation", p: ["First trip, travelling with kids or after activities: Lapland. Photography and landscapes, with flexibility to move around: Iceland. Either way, book several nights (at least 3-4) and check each day's cloud forecast to decide when to go out."] },
    ],
    faq: [
      ["Where will I see more auroras, Iceland or Lapland?", "Activity is similar in both. The difference is clouds: inland Lapland usually has more runs of clear nights, while Iceland's weather is more changeable."],
      ["Which is cheaper?", "Generally Lapland (especially the Finnish and Swedish side). Iceland is one of Europe's most expensive destinations for accommodation, food and tours."],
      ["Can I drive in Iceland in winter?", "Yes, carefully and with experience. Check road.is and safetravel.is every day, because wind and ice can close roads."],
    ],
  },
};

export const GUIDES_CMP = [TRO_ROV, TRO_ABI, ISL_LAP];
for (const g of GUIDES_CMP) Object.assign(g, CMP_X[g.id]);
