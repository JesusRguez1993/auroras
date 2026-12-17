// Guías nuevas (dic 2026): qué ropa llevar, excursiones de auroras sí o no, Laponia con niños.
// Mismo formato que tools/guides.mjs. Textos de fr/it/de/zh en tools/guides-new-x.mjs.
import { NEW_X } from './guides-new-x.mjs';

const ROPA = {
  id: 'ropa',
  slug: { es: 'que-ropa-llevar-para-ver-auroras', en: 'what-to-wear-northern-lights', fr: 'quoi-porter-aurores-boreales', it: 'come-vestirsi-aurora-boreale', de: 'kleidung-polarlichter', zh: 'what-to-wear' },
  es: {
    title: "Qué ropa llevar para ver auroras: guía de capas para el frío ártico",
    short: "Qué ropa llevar para ver auroras",
    desc: "Qué ropa llevar para ver auroras boreales en Laponia, Noruega o Islandia: sistema de 3 capas, botas, guantes, qué alquilar allí y trucos para aguantar horas a -25 °C.",
    lead: "Ver auroras es, sobre todo, esperar quieto de noche y a varios grados bajo cero. Ir bien vestido marca la diferencia entre disfrutar dos horas mirando al cielo o volver al hotel a los veinte minutos. Esto es lo que recomendamos después de muchas noches guiando grupos en el Ártico.",
    sec: [
      { h: "Cuánto frío vas a pasar", p: ["En pleno invierno, en {dest:rovaniemi}, {dest:kiruna} o {dest:inari-saariselka} lo normal son entre -10 y -25 °C por la noche, y algunas noches bajan de -30 °C. En la costa noruega ({dest:tromso}, {dest:islas-lofoten}) y en {dest:reikiavik} hace menos frío, entre 0 y -10 °C, pero hay más viento y humedad, y eso se nota igual.", "Lo que más enfría no es la temperatura, sino estar quieto. Caminando aguantas mucho; parado mirando al norte el frío entra por los pies y las manos en pocos minutos."] },
      { h: "El sistema de tres capas", ul: ["Capa base, pegada a la piel: camiseta y mallas térmicas de lana merina o sintéticas. Nada de algodón: guarda el sudor y luego enfría.", "Capa intermedia: forro polar grueso o chaqueta de plumón fina. Si hace mucho frío, dos capas intermedias mejor que una muy gorda.", "Capa exterior: chaqueta y pantalón que corten el viento. En Islandia y la costa noruega, mejor que también sean impermeables.", "Si vas con agencia o a una excursión, muchas incluyen mono térmico: pregunta antes para no cargar con ropa que no necesitas."] },
      { h: "Pies, manos y cabeza", ul: ["Botas de invierno con buena suela y una talla más grande de lo normal, para que quepa un calcetín gordo sin apretar. Si el pie va apretado, se enfría.", "Calcetines de lana (uno fino y uno gordo, o solo uno gordo). Lleva un par de repuesto seco.", "Guantes: un guante fino para manejar el móvil y una manopla gruesa encima. Las manoplas abrigan bastante más que los guantes de dedos.", "Gorro que tape las orejas, braga de cuello o pasamontañas. Con viento, protegen la cara más que cualquier crema.", "Calentadores químicos para manos y pies: pesan poco y se venden en cualquier supermercado del norte."] },
      { h: "Qué alquilar o comprar allí", p: ["En {dest:rovaniemi}, {dest:levi}, {dest:tromso} o {dest:abisko} hay tiendas y alojamientos que alquilan monos térmicos, botas y manoplas por días. Si solo vas una vez, suele salir más a cuenta que comprarlo todo. Lo que sí conviene llevar de casa son las capas base y los calcetines, porque van pegados al cuerpo."] },
      { h: "Trucos para aguantar más", ul: ["Vístete por capas antes de salir y no sudes dentro del coche o la cabaña: quítate la chaqueta y póntela justo al salir.", "Lleva un termo con bebida caliente y algo de comer. El cuerpo gasta mucha energía en mantener el calor.", "El móvil se descarga rápido con el frío: guárdalo en un bolsillo interior y lleva una batería externa.", "Muévete cada cierto tiempo, aunque sea dando pequeños paseos. Y si dejas de sentir los dedos, vuelve dentro un rato."] },
    ],
    faq: [
      ["¿Hace falta comprar ropa especial para ver auroras?", "No necesariamente. Con buenas capas térmicas, un forro polar y una chaqueta cortavientos vas bien, y lo más técnico (mono, botas, manoplas) se puede alquilar allí o viene incluido en muchas excursiones."],
      ["¿Qué es lo que más se enfría?", "Los pies y las manos, porque estás mucho rato quieto. Botas holgadas, calcetines de lana, manoplas y calentadores químicos son lo que más ayuda."],
      ["¿Sirve la ropa de esquí?", "Sí, como capa exterior va bien. Añade debajo una capa térmica y un forro, porque esquiando te mueves y para las auroras estás parado."],
    ],
  },
  en: {
    title: "What to wear to see the northern lights: a layering guide for Arctic cold",
    short: "What to wear for the northern lights",
    desc: "What to wear to see the northern lights in Lapland, Norway or Iceland: the 3-layer system, boots, gloves, what to rent there and tricks to last hours at -25 °C.",
    lead: "Watching the aurora mostly means standing still at night, well below zero. Dressing right is the difference between enjoying two hours under the sky and heading back after twenty minutes. This is what we recommend after many nights guiding groups in the Arctic.",
    sec: [
      { h: "How cold it gets", p: ["In midwinter, nights in {dest:rovaniemi}, {dest:kiruna} or {dest:inari-saariselka} are usually between -10 and -25 °C, and some drop below -30 °C. On the Norwegian coast ({dest:tromso}, {dest:islas-lofoten}) and in {dest:reikiavik} it is milder, between 0 and -10 °C, but wind and humidity make it feel just as cold.", "What really chills you is not the temperature but standing still. Walking, you can take a lot; standing and looking north, the cold gets into your feet and hands within minutes."] },
      { h: "The three-layer system", ul: ["Base layer, next to the skin: merino wool or synthetic thermal top and leggings. No cotton: it holds sweat and then chills you.", "Mid layer: a thick fleece or a light down jacket. In real cold, two mid layers work better than one very thick one.", "Outer layer: windproof jacket and trousers. In Iceland and coastal Norway, waterproof too.", "If you book a tour, many include a thermal overall: ask first so you do not carry clothes you will not need."] },
      { h: "Feet, hands and head", ul: ["Winter boots with good soles, one size bigger than usual so a thick sock fits without squeezing. Tight feet get cold.", "Wool socks (one thin and one thick, or just one thick). Bring a dry spare pair.", "Gloves: a thin liner glove to use your phone and thick mittens on top. Mittens are much warmer than fingered gloves.", "A hat that covers your ears, plus a neck gaiter or balaclava. In the wind they protect your face better than any cream.", "Chemical hand and foot warmers: light, cheap and sold in any supermarket up north."] },
      { h: "What to rent or buy there", p: ["In {dest:rovaniemi}, {dest:levi}, {dest:tromso} or {dest:abisko} shops and lodges rent thermal overalls, boots and mittens by the day. If it is a one-off trip, that is usually cheaper than buying everything. What you should bring from home are base layers and socks, since they go next to your skin."] },
      { h: "Tricks to last longer", ul: ["Put your layers on before you go out, but do not sweat in the car or cabin: take your jacket off and put it on just before stepping out.", "Bring a thermos with a hot drink and some food. Your body burns a lot of energy keeping warm.", "Phones drain fast in the cold: keep yours in an inside pocket and carry a power bank.", "Move around every now and then, even just short walks. And if you stop feeling your fingers, go inside for a while."] },
    ],
    faq: [
      ["Do I need special clothes to see the northern lights?", "Not necessarily. Good thermal layers, a fleece and a windproof jacket go a long way, and the technical gear (overall, boots, mittens) can be rented there or is included in many tours."],
      ["What gets cold first?", "Feet and hands, because you stand still for a long time. Roomy boots, wool socks, mittens and chemical warmers help the most."],
      ["Can I use ski clothes?", "Yes, as an outer layer they work well. Add a thermal layer and a fleece underneath, because when skiing you move, and for the aurora you stand still."],
    ],
  },
};

const TOUR = {
  id: 'excursion',
  slug: { es: 'excursion-auroras-merece-la-pena', en: 'northern-lights-tour-worth-it', fr: 'excursion-aurores-boreales-ca-vaut-le-coup', it: 'escursione-aurora-boreale-ne-vale-la-pena', de: 'polarlichter-tour-lohnt-sich', zh: 'aurora-tour' },
  es: {
    title: "¿Merece la pena una excursión de auroras? Cuándo sí y cuándo ir por libre",
    short: "Excursión de auroras: ¿sí o no?",
    desc: "¿Excursión de auroras o ir por tu cuenta? Qué incluyen los tours (persecución en minibús, campamento, fotos), cuándo compensan y cómo buscarlas por libre con seguridad.",
    lead: "En casi todos los destinos de auroras te van a ofrecer una excursión nocturna. A veces es la mejor decisión del viaje y a veces es pagar por algo que podrías hacer saliendo a pie del hotel. Te contamos cómo decidir, desde la experiencia de llevar grupos.",
    sec: [
      { h: "Qué tipos de excursión hay", ul: ["Persecución en minibús («aurora chase»): un guía mira la previsión y las nubes y conduce hasta donde el cielo está despejado, a veces 100 km o más. Es la más útil cuando el tiempo es cambiante.", "Campamento o cabaña fija: vas a un sitio oscuro con fuego, bebida caliente y a veces cena, y esperáis allí. Más cómodo, pero si ese sitio está nublado no hay plan B.", "Actividades con auroras de fondo: motos de nieve, trineo de perros o de renos, raquetas. Son una experiencia en sí; la aurora es un extra.", "Excursiones de fotografía: grupos pequeños con un fotógrafo que te ayuda con la cámara y te hace fotos con la aurora."] },
      { h: "Cuándo sí compensa", ul: ["Si no tienes coche o no te ves conduciendo de noche sobre nieve y hielo.", "Si vas a la costa noruega o a Islandia, donde las nubes cambian mucho y moverse 50-150 km decide la noche.", "Si solo tienes una o dos noches y quieres aprovechar la mejor.", "Si quieres fotos buenas sin saber usar la cámara o sin trípode.", "Si viajas con niños o personas mayores y quieres ropa térmica, transporte y un sitio caliente incluidos."] },
      { h: "Cuándo puedes ir por libre", ul: ["Si te alojas fuera de la ciudad o en un pueblo pequeño: en {dest:abisko}, {dest:kilpisjarvi}, {dest:inari-saariselka} o las afueras de {dest:rovaniemi} basta con caminar unos minutos lejos de las luces.", "Si tienes coche, experiencia conduciendo en invierno y un buen mapa de nubes. Nuestro mapa de calor con la capa de nubes y los spots de cada destino sirven justo para eso.", "Si tienes varias noches: puedes esperar a la noche buena y salir solo cuando la previsión lo diga."] },
      { h: "Cómo elegir una buena excursión", ul: ["Que el grupo sea pequeño: con 8-15 personas es más fácil moverse rápido y hacer fotos.", "Que expliquen qué pasa si no hay auroras: algunas ofrecen repetir otra noche gratis o con descuento.", "Que incluyan ropa térmica si no la llevas, y que digan cuántas horas dura de verdad (las buenas suelen ser de 4 a 7 horas).", "Desconfía de quien garantiza auroras: nadie puede prometer cielo despejado y actividad."] },
      { h: "Si vas por tu cuenta, con seguridad", p: ["No pares en el arcén de carreteras principales: busca aparcamientos o caminos. Lleva el depósito lleno, ropa de sobra y el móvil cargado. No te alejes de la carretera por terreno helado o lagos si no conoces el sitio. Y avisa a alguien de adónde vas."] },
    ],
    faq: [
      ["¿Las excursiones garantizan ver auroras?", "No. Dependen de las nubes y de la actividad solar. Algunas empresas ofrecen repetir otra noche si no se ven, y eso es un buen motivo para elegirlas."],
      ["¿Es mejor reservar con antelación?", "Mejor reservar con flexibilidad: si puedes, decide el mismo día o el anterior mirando la previsión de nubes y el índice Kp. Muchas excursiones se llenan en temporada alta, pero también cancelan si el tiempo es muy malo."],
      ["¿Se pueden ver auroras desde el hotel?", "En pueblos pequeños y alojamientos fuera de la ciudad, sí, muchas noches. En ciudades como Tromsø, Reikiavik o el centro de Rovaniemi la luz molesta y conviene alejarse unos kilómetros."],
    ],
  },
  en: {
    title: "Is a northern lights tour worth it? When to book one and when to go on your own",
    short: "Northern lights tour: yes or no?",
    desc: "Northern lights tour or on your own? What tours include (minibus chase, camp, photos), when they are worth the money and how to hunt the aurora safely by yourself.",
    lead: "In almost every aurora destination you will be offered a night tour. Sometimes it is the best decision of the trip, and sometimes you pay for something you could do by walking out of your hotel. Here is how to decide, from our experience leading groups.",
    sec: [
      { h: "Types of tour", ul: ["Minibus chase: a guide checks the forecast and the clouds and drives to wherever the sky is clear, sometimes 100 km or more. The most useful option when the weather keeps changing.", "Fixed camp or cabin: you go to a dark spot with a fire, hot drinks and sometimes dinner, and wait there. More comfortable, but if that place is cloudy there is no plan B.", "Activities with the aurora as a backdrop: snowmobiles, husky or reindeer sleds, snowshoes. They are an experience in themselves; the aurora is a bonus.", "Photography tours: small groups with a photographer who helps with your camera and takes pictures of you under the aurora."] },
      { h: "When it is worth it", ul: ["If you have no car or do not feel like driving at night on snow and ice.", "On the Norwegian coast or in Iceland, where clouds change fast and moving 50-150 km decides the night.", "If you only have one or two nights and want to make the most of the best one.", "If you want good photos without knowing your camera or without a tripod.", "If you travel with children or older people and want thermal clothing, transport and a warm place included."] },
      { h: "When you can go on your own", ul: ["If you stay outside town or in a small village: in {dest:abisko}, {dest:kilpisjarvi}, {dest:inari-saariselka} or the outskirts of {dest:rovaniemi}, a few minutes' walk away from the lights is enough.", "If you have a car, winter driving experience and a good cloud map. Our heat map with the cloud layer and each destination's spots are made for exactly that.", "If you have several nights: you can wait for the good one and go out only when the forecast says so."] },
      { h: "How to choose a good tour", ul: ["Small groups: with 8-15 people it is easier to move fast and take photos.", "Ask what happens if there is no aurora: some offer a free or discounted second night.", "Check that thermal clothing is included if you do not have your own, and how long it really lasts (good ones are usually 4 to 7 hours).", "Be wary of anyone who guarantees auroras: nobody can promise clear skies and activity."] },
      { h: "If you go on your own, stay safe", p: ["Do not stop on the shoulder of main roads: look for parking areas or side tracks. Keep a full tank, spare clothes and a charged phone. Do not walk away from the road onto icy ground or frozen lakes you do not know. And tell someone where you are going."] },
    ],
    faq: [
      ["Do tours guarantee seeing the aurora?", "No. It depends on clouds and solar activity. Some companies offer another night if you see nothing, which is a good reason to choose them."],
      ["Should I book in advance?", "Book with flexibility: if you can, decide on the day or the day before after checking the cloud forecast and the Kp index. Many tours fill up in high season, but they also cancel when the weather is very bad."],
      ["Can I see the aurora from my hotel?", "In small villages and lodges outside town, yes, on many nights. In cities such as Tromsø, Reykjavík or central Rovaniemi the lights get in the way and it is better to drive a few kilometres out."],
    ],
  },
};

const KIDS = {
  id: 'ninos',
  slug: { es: 'laponia-con-ninos', en: 'lapland-with-kids', fr: 'laponie-avec-enfants', it: 'lapponia-con-bambini', de: 'lappland-mit-kindern', zh: 'lapland-with-kids' },
  es: {
    title: "Laponia con niños: auroras, frío y planes para toda la familia",
    short: "Laponia con niños",
    desc: "Guía para viajar a Laponia con niños: mejor época, qué destino elegir, ropa, cómo ver auroras con peques sin trasnochar y actividades (huskies, renos, Papá Noel).",
    lead: "Laponia es uno de los mejores destinos de invierno para ir en familia: nieve de verdad, animales, Papá Noel y, con suerte, auroras. Con niños hay que planificar un poco más, sobre todo el frío y las horas de sueño. Estos son nuestros consejos.",
    sec: [
      { h: "Qué destino elegir", ul: ["{dest:rovaniemi}: lo más fácil con niños. Aeropuerto a pocos minutos, la Aldea de Papá Noel, granjas de renos y huskies, y alojamientos a las afueras desde los que ver auroras sin coger el coche.", "{dest:levi}: estación de esquí con pistas para principiantes, actividades organizadas y todo a mano en el centro.", "{dest:inari-saariselka}: más tranquilo y oscuro, ideal si os gusta la naturaleza y buscáis cabañas.", "En Suecia, {dest:kiruna} y {dest:abisko} también funcionan, aunque {dest:abisko} es más de montaña y tiene menos servicios."] },
      { h: "Mejor época", p: ["Diciembre es mágico por Papá Noel, pero es caro, hay pocas horas de luz y es cuando más gente hay. Febrero y marzo suelen ser mejores para familias: más horas de día para actividades, frío algo más suave, mucha nieve y noches todavía largas para las auroras.", "En marzo, además, coinciden el equinoccio y unas noches que ya no empiezan tan tarde, algo que agradecen los peques."] },
      { h: "Ver auroras sin trasnochar", ul: ["Elige un alojamiento a las afueras con el cielo oscuro cerca: si aparece la aurora, sales a la puerta cinco minutos.", "Activa los avisos de NowAurora para tu destino: te llega una notificación cuando sube la probabilidad y no tenéis que estar esperando fuera.", "La actividad suele ser mayor entre las 21:00 y la 1:00. Una buena opción es dormir a los niños pronto vestidos con la capa térmica y despertarlos solo si merece la pena.", "Los iglús de cristal y las cabañas con techo de cristal permiten verlas desde la cama, aunque son caros y no siempre hay noche despejada."] },
      { h: "Ropa para niños", p: ["Lo mismo que para adultos, en versión pequeña y con más cuidado: capa térmica de lana, forro, mono de nieve impermeable, botas holgadas, manoplas (mejor que guantes) y braga de cuello. Muchos alojamientos y agencias alquilan monos y botas infantiles. Los niños pequeños se enfrían antes y no siempre avisan: tócales las manos y la cara a menudo y entrad a calentaros cada rato."] },
      { h: "Actividades que les encantan", ul: ["Granjas de renos y paseos en trineo tirado por renos, muy tranquilos para los más pequeños.", "Safaris con huskies: los niños suelen ir sentados en el trineo y un adulto conduce. Mira la edad mínima de cada empresa.", "Motos de nieve: para conducir hace falta carné y edad mínima; los niños van en un trineo remolcado o de pasajeros.", "Aldea de Papá Noel en {dest:rovaniemi}, toboganes de nieve, raquetas y museos como Arktikum para los días de mucho frío."] },
    ],
    faq: [
      ["¿Desde qué edad se puede ir a Laponia con niños?", "Se puede ir con niños de cualquier edad, pero el frío es exigente. Muchas familias esperan a que tengan unos 3-4 años para que aguanten las actividades al aire libre y las disfruten más."],
      ["¿Qué hacemos si hace -30 °C?", "Reducir el tiempo fuera a ratos cortos, elegir actividades bajo techo (museos, piscinas, talleres) y salir a mirar el cielo solo cuando la previsión de auroras sea buena."],
      ["¿Se ven auroras desde Rovaniemi?", "Sí, pero no desde el centro iluminado. A pocos kilómetros, o desde alojamientos en las afueras, se ven muchas noches despejadas. En nuestra página de Rovaniemi tienes la previsión y los mejores spots."],
    ],
  },
  en: {
    title: "Lapland with kids: auroras, cold and plans for the whole family",
    short: "Lapland with kids",
    desc: "A guide to Lapland with kids: best time, which destination to choose, clothing, how to see the aurora with children without staying up all night, and activities (huskies, reindeer, Santa).",
    lead: "Lapland is one of the best winter destinations for families: real snow, animals, Santa Claus and, with luck, the aurora. With children you need a bit more planning, especially around the cold and bedtimes. Here are our tips.",
    sec: [
      { h: "Which destination", ul: ["{dest:rovaniemi}: the easiest with kids. The airport is minutes away, there is Santa Claus Village, reindeer and husky farms, and lodges on the outskirts where you can see the aurora without driving.", "{dest:levi}: a ski resort with beginner slopes, organised activities and everything within walking distance.", "{dest:inari-saariselka}: quieter and darker, ideal if you love nature and want a cabin.", "In Sweden, {dest:kiruna} and {dest:abisko} also work, although {dest:abisko} is more mountainous and has fewer services."] },
      { h: "Best time", p: ["December is magical because of Santa, but it is expensive, days are very short and it is the busiest month. February and March are often better for families: more daylight for activities, slightly milder cold, plenty of snow and nights still long enough for the aurora.", "March also brings the equinox and nights that start a little less late, which children appreciate."] },
      { h: "Seeing the aurora without late nights", ul: ["Choose a place on the outskirts with dark skies nearby: if the aurora appears, you step outside for five minutes.", "Turn on NowAurora alerts for your destination: you get a notification when the probability rises, so nobody has to wait outside.", "Activity often peaks between 21:00 and 01:00. A good trick is to put the kids to bed early in their thermal layer and wake them only if it is worth it.", "Glass igloos and cabins with glass roofs let you watch from bed, although they are expensive and the sky is not always clear."] },
      { h: "Clothes for kids", p: ["The same as for adults, in a smaller size and with more care: wool base layer, fleece, waterproof snowsuit, roomy boots, mittens (better than gloves) and a neck gaiter. Many lodges and agencies rent children's snowsuits and boots. Small children get cold sooner and do not always say so: check their hands and face often and go inside to warm up regularly."] },
      { h: "Activities they love", ul: ["Reindeer farms and reindeer sleigh rides, very calm for little ones.", "Husky safaris: children usually sit in the sled while an adult drives. Check each company's minimum age.", "Snowmobiles: driving requires a licence and a minimum age; children ride in a towed sled or as passengers.", "Santa Claus Village in {dest:rovaniemi}, snow slides, snowshoeing and museums such as Arktikum for the coldest days."] },
    ],
    faq: [
      ["From what age can you take kids to Lapland?", "You can go with children of any age, but the cold is demanding. Many families wait until they are about 3-4 so they can handle and enjoy outdoor activities."],
      ["What if it is -30 °C?", "Keep time outdoors to short spells, choose indoor activities (museums, pools, workshops) and go out to watch the sky only when the aurora forecast is good."],
      ["Can you see the aurora from Rovaniemi?", "Yes, but not from the lit-up centre. A few kilometres out, or from lodges on the outskirts, you can see it on many clear nights. Our Rovaniemi page has the forecast and the best spots."],
    ],
  },
};

export const GUIDES_NEW = [ROPA, TOUR, KIDS];
for (const g of GUIDES_NEW) Object.assign(g, NEW_X[g.id]);
