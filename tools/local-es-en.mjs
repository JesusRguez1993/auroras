// Guía local de los 10 destinos principales (es, en). Sale en la página de cada destino tras «Ver auroras en X».
// Formato: { slug: { es: { sec: [{ h, p: [] }], faq: [[q, a]] }, en: {...} } }. Solo hechos comprobables, sin precios.
// Rovaniemi, Kiruna y Abisko: Jesús añadirá sus notas de coordinador (campo `me`, aún vacío).
export const LOCAL_ES_EN = {
  tromso: {
    es: {
      sec: [
        { h: 'Dónde mirar sin salir de la ciudad', p: [
          'Tromsø está en una isla y el centro tiene mucha luz, pero hay rincones a los que se llega andando o en autobús urbano: la playa de Telegrafbukta, en el sur de la isla, y el lago Prestvannet, en lo alto, son los más usados. Con una aurora fuerte se ve bien desde ahí; con una débil, la luz de la ciudad se la come.',
          'El teleférico Fjellheisen sube al mirador de Storsteinen. Las vistas son preciosas, pero miras por encima de las luces de la ciudad: sirve para fotos con Tromsø de fondo, no para auroras débiles.',
        ] },
        { h: 'Con coche: Kvaløya y los fiordos', p: [
          'La isla de Kvaløya, al oeste, tiene fiordos sin luces a menos de media hora: Ersfjordbotn y Grøtfjord son los clásicos, y Sommarøy queda algo más lejos. Para con el coche solo en aparcamientos o apartaderos amplios, nunca en el arcén: las carreteras son estrechas y están heladas.',
          'Si no tienes experiencia conduciendo con nieve y hielo, una excursión de «caza» de auroras con conductor local suele compensar: saben qué carretera tiene el cielo abierto esa noche.',
        ] },
        { h: 'Cuando la costa está cubierta', p: [
          'El clima de costa trae muchas nubes, como muestra la tabla de abajo: la nubosidad media apenas baja del 80 % en todo el invierno. La solución habitual es ir hacia el interior, a Skibotn y los valles que suben hacia Finlandia, que quedan a la sombra de las montañas y suelen estar más despejados. Algunas excursiones llegan hasta la frontera finlandesa.',
          'Usa el mapa de calor de esta web para ver dónde está el hueco despejado más cercano antes de salir, y mira el porcentaje otra vez justo antes de irte: aquí el cielo cambia en una hora.',
        ] },
      ],
      faq: [['¿Se pueden ver auroras desde el centro de Tromsø?', 'Sí, cuando la aurora es fuerte se ve incluso con las luces de la ciudad. Para auroras normales es mejor ir a Telegrafbukta o Prestvannet, o salir unos 20-30 minutos en coche hacia Kvaløya.']],
    },
    en: {
      sec: [
        { h: 'Where to look without leaving town', p: [
          'Tromsø sits on an island and the centre is bright, but there are spots you can reach on foot or by city bus: Telegrafbukta beach in the south of the island and Prestvannet lake on the top are the usual ones. A strong aurora shows well from there; a faint one gets washed out by the city glow.',
          'The Fjellheisen cable car goes up to the Storsteinen viewpoint. The view is lovely, but you look over the city lights: great for photos with Tromsø below, not for faint auroras.',
        ] },
        { h: 'By car: Kvaløya and the fjords', p: [
          'Kvaløya island, to the west, has unlit fjords less than half an hour away: Ersfjordbotn and Grøtfjord are the classics, and Sommarøy is a bit further. Only stop in car parks or wide lay-bys, never on the shoulder: the roads are narrow and icy.',
          'If you have no experience driving on snow and ice, an aurora chase tour with a local driver is usually worth it: they know which road has an open sky that night.',
        ] },
        { h: 'When the coast is overcast', p: [
          'The coastal climate brings a lot of cloud, as the table below shows: average cloud cover barely drops below 80% all winter. The usual fix is to head inland, to Skibotn and the valleys that climb towards Finland, which sit in the mountains\' rain shadow and are often clearer. Some tours go as far as the Finnish border.',
          'Use this site\'s heat map to find the nearest clear patch before you go, and check the percentage again just before leaving: here the sky can change within an hour.',
        ] },
      ],
      faq: [['Can you see the northern lights from central Tromsø?', 'Yes, a strong aurora shows even with the city lights. For ordinary displays it is better to walk to Telegrafbukta or Prestvannet, or drive 20 to 30 minutes out to Kvaløya.']],
    },
  },
  rovaniemi: {
    es: {
      sec: [
        { h: 'Dónde mirar cerca del centro', p: [
          'Rovaniemi es una ciudad pequeña junto a dos ríos, el Kemijoki y el Ounasjoki, que en invierno están helados. Las orillas, lejos de las farolas del centro, ya dan un cielo bastante oscuro hacia el norte. La colina de Ounasvaara, justo al este del centro, es la escapada más fácil: hay sendas y miradores, aunque las pistas de esquí están iluminadas hasta media tarde-noche.',
          'El Pueblo de Papá Noel, en el Círculo Polar, a unos 8 km al norte, está muy iluminado: es mejor visitarlo de día y buscar auroras en otro sitio.',
        ] },
        { h: 'Un poco más lejos: lagos y bosque', p: [
          'Los lagos helados de los alrededores, como Norvajärvi, a unos 20 km, ofrecen horizonte abierto y nada de luces. Muchas excursiones van a lagos así en motonieve, con raquetas o en trineo de renos. Si conduces, ten en cuenta que de noche puede haber renos en la carretera.',
          'Rovaniemi está en el interior: su clima es menos nuboso que el de la costa noruega, sobre todo a final de invierno, como se ve en la tabla de abajo. A cambio, el frío es más seco y más intenso.',
        ] },
        { h: 'Frío, ropa y niños', p: [
          'Por la noche son normales los -10 a -25 °C, y alguna vez bastante menos. Con niños, mejor salidas cortas a un sitio cercano y con un sitio cálido al lado (una cabaña o una kota con fuego, que muchas excursiones incluyen) que esperar horas a la intemperie. Tienes más detalles en nuestras guías de ropa y de Laponia con niños.',
        ] },
      ],
      faq: [['¿Hace falta excursión para ver auroras en Rovaniemi?', 'No siempre. Con el cielo despejado y algo de actividad se ven desde las orillas de los ríos o la colina de Ounasvaara. Una excursión ayuda si no tienes coche, para ir a lagos sin luces o si quieres un sitio caliente mientras esperas.']],
    },
    en: {
      sec: [
        { h: 'Where to look near the centre', p: [
          'Rovaniemi is a small town on two rivers, the Kemijoki and the Ounasjoki, which freeze in winter. The riverbanks, away from the street lights, already give a fairly dark sky to the north. Ounasvaara hill, just east of the centre, is the easiest escape: there are trails and viewpoints, although the ski slopes stay lit into the evening.',
          'Santa Claus Village, on the Arctic Circle about 8 km north, is brightly lit: visit it by day and look for auroras somewhere else.',
        ] },
        { h: 'A bit further: lakes and forest', p: [
          'The frozen lakes around town, such as Norvajärvi about 20 km away, give an open horizon and no lights. Many tours go to lakes like these by snowmobile, on snowshoes or by reindeer sleigh. If you drive, watch out for reindeer on the road at night.',
          'Rovaniemi is inland: its climate is less cloudy than the Norwegian coast, especially in late winter, as the table below shows. In return the cold is drier and harsher.',
        ] },
        { h: 'Cold, clothing and kids', p: [
          'At night -10 to -25 °C is normal, and sometimes much lower. With children, short outings to a nearby spot with somewhere warm close by (a cabin or a kota hut with a fire, which many tours include) work better than waiting for hours in the open. Our clothing and Lapland-with-kids guides have more detail.',
        ] },
      ],
      faq: [['Do you need a tour to see the northern lights in Rovaniemi?', 'Not always. With a clear sky and some activity you can see them from the riverbanks or Ounasvaara hill. A tour helps if you have no car, to reach unlit lakes, or if you want somewhere warm while you wait.']],
    },
  },
  abisko: {
    es: {
      sec: [
        { h: 'Por qué Abisko tiene fama de cielo despejado', p: [
          'Abisko está a la orilla del gran lago Torneträsk, rodeado de montañas que frenan las nubes que llegan del Atlántico por Noruega. Por eso a menudo queda un hueco despejado sobre el pueblo aunque alrededor esté nublado, el famoso «agujero azul». No es magia: algunas noches también se cubre, y la tabla de abajo muestra que la nubosidad media sigue siendo alta. Pero cuando la costa noruega está tapada, Abisko suele ser la mejor apuesta de la zona.',
        ] },
        { h: 'Dónde mirar', p: [
          'Casi no hay luces: desde la propia estación turística (Abisko Turiststation) y la orilla del lago ya se ve bien. El telesilla sube al monte Nuolja, donde está la Aurora Sky Station, a unos 900 m, con vistas sobre el lago; las plazas son limitadas y conviene reservar. La vista hacia Lapporten, el valle en forma de U al oeste, es la foto clásica.',
          'Desde el pueblo de Abisko Östra también se sale a pie hacia el lago en pocos minutos. No te alejes por el hielo del Torneträsk sin saber si es seguro.',
        ] },
        { h: 'Cómo llegar y moverte', p: [
          'El tren de Kiruna a Narvik para en Abisko Turiststation y Abisko Östra, y la carretera E10 va por la orilla del lago. Desde Kiruna se tarda alrededor de hora y media. Si vas a dormir varias noches, Abisko combina bien con Kiruna: si en una está nublado, a veces la otra está abierta.',
        ] },
      ],
      faq: [['¿Es verdad que en Abisko casi siempre está despejado?', 'Tiene un microclima más seco que la costa por las montañas que lo rodean, así que se despeja más a menudo que Tromsø o Narvik. Pero no siempre: mira la previsión de nubes de cada noche.']],
    },
    en: {
      sec: [
        { h: 'Why Abisko is known for clear skies', p: [
          'Abisko sits on the shore of the large Torneträsk lake, surrounded by mountains that block the clouds coming from the Atlantic through Norway. That is why there is often a clear patch over the village while it is cloudy all around, the famous "blue hole". It is not magic: some nights it clouds over too, and the table below shows average cloud cover is still high. But when the Norwegian coast is overcast, Abisko is often the best bet in the area.',
        ] },
        { h: 'Where to look', p: [
          'There are hardly any lights: from the tourist station itself (Abisko Turiststation) and the lake shore you already get a good view. The chairlift goes up Mount Nuolja to the Aurora Sky Station, at about 900 m, overlooking the lake; places are limited and booking is wise. The view towards Lapporten, the U-shaped valley to the west, is the classic photo.',
          'From Abisko Östra village you can also walk to the lake in a few minutes. Do not wander out on the Torneträsk ice unless you know it is safe.',
        ] },
        { h: 'Getting there and around', p: [
          'The Kiruna-Narvik train stops at Abisko Turiststation and Abisko Östra, and the E10 road runs along the lake. From Kiruna it takes about an hour and a half. If you stay several nights, Abisko pairs well with Kiruna: when one is cloudy, the other is sometimes clear.',
        ] },
      ],
      faq: [['Is it true that Abisko is almost always clear?', 'It has a drier microclimate than the coast thanks to the surrounding mountains, so it clears more often than Tromsø or Narvik. But not always: check each night\'s cloud forecast.']],
    },
  },
  kiruna: {
    es: {
      sec: [
        { h: 'Una ciudad con luces: sal unos kilómetros', p: [
          'Kiruna es la ciudad más al norte de Suecia y vive de la gran mina de hierro, que de noche está iluminada. Desde el centro solo se ven bien las auroras fuertes. Basta con alejarse unos 10-20 minutos para tener cielo oscuro: hacia Kurravaara, al norte, o hacia Jukkasjärvi, al este, junto al río Torne, donde está el famoso hotel de hielo.',
          'La carretera hacia Nikkaluokta, al oeste, va hacia las montañas del Kebnekaise y no tiene casi luces; es buena opción si tienes coche y experiencia con nieve.',
        ] },
        { h: 'Ciudad de ciencia espacial', p: [
          'No es casualidad que en Kiruna estén el Instituto Sueco de Física Espacial y, a unos 40 km, la base de lanzamiento de cohetes Esrange: está bajo el óvalo auroral y lleva más de un siglo siendo un sitio clave para estudiar las auroras.',
        ] },
        { h: 'Kiruna y Abisko, mejor juntos', p: [
          'Kiruna tiene aeropuerto y tren, y Abisko está a hora y media hacia las montañas. Si te quedas varias noches, combinar los dos te da dos cielos distintos: Kiruna queda más al interior y Abisko tiene su microclima junto al lago. Mira la previsión de ambos la misma tarde y elige.',
        ] },
      ],
      faq: [['¿Dónde ver auroras cerca de Kiruna sin coche?', 'Muchos alojamientos y excursiones salen hacia Jukkasjärvi o lagos cercanos. A pie, aléjate de la mina y del centro hacia las afueras con vista al norte; con aurora fuerte se ve incluso desde la ciudad.']],
    },
    en: {
      sec: [
        { h: 'A town with lights: drive a few kilometres', p: [
          'Kiruna is Sweden\'s northernmost town and lives off the huge iron ore mine, which is lit at night. From the centre only strong auroras show well. A 10-20 minute drive is enough for a dark sky: towards Kurravaara to the north, or Jukkasjärvi to the east on the Torne river, home of the famous ice hotel.',
          'The road to Nikkaluokta, to the west, heads towards the Kebnekaise mountains with almost no lights; a good option if you have a car and experience on snow.',
        ] },
        { h: 'A space science town', p: [
          'It is no coincidence that Kiruna is home to the Swedish Institute of Space Physics and, about 40 km away, the Esrange rocket range: it sits under the auroral oval and has been a key place to study the aurora for over a century.',
        ] },
        { h: 'Kiruna and Abisko, better together', p: [
          'Kiruna has an airport and a train station, and Abisko is an hour and a half towards the mountains. If you stay several nights, combining both gives you two different skies: Kiruna is further inland and Abisko has its lakeside microclimate. Check both forecasts the same afternoon and choose.',
        ] },
      ],
      faq: [['Where can I see the northern lights near Kiruna without a car?', 'Many places to stay and tours head out to Jukkasjärvi or nearby lakes. On foot, get away from the mine and the centre to the outskirts with a view north; a strong aurora shows even from town.']],
    },
  },
  levi: {
    es: {
      sec: [
        { h: 'Una estación de esquí bajo el óvalo', p: [
          'Levi es una de las mayores estaciones de esquí de Finlandia, en el municipio de Kittilä, con el aeropuerto a unos 15 km. Las pistas están iluminadas por la tarde y parte de la noche, así que el pueblo tiene más luz de lo que parece. En cuanto sales unos minutos hacia los lagos o el bosque, el cielo se oscurece mucho.',
          'El lago Immeljärvi, junto al pueblo, es un sitio fácil para mirar al norte con el horizonte abierto. La cima del Levitunturi da vistas amplias cuando las pistas ya han cerrado y sus luces se han apagado.',
        ] },
        { h: 'Qué hacer mientras esperas', p: [
          'Levi tiene mucha oferta de actividades nocturnas: motonieve, perros, raquetas o cabañas de cristal. Si el cielo está cubierto, no tiene sentido pagar una salida «de auroras»; mejor guarda la excursión para la noche con mejor porcentaje y haz otra actividad cuando esté nublado.',
          'Como Rovaniemi, Levi está en el interior de Laponia: su cielo se despeja más que la costa noruega, sobre todo de febrero a marzo.',
        ] },
      ],
      faq: [['¿Se ven auroras desde el pueblo de Levi?', 'Con aurora fuerte, sí. Para las normales, aléjate de las pistas iluminadas hacia un lago, como Immeljärvi, o a las afueras con vista al norte.']],
    },
    en: {
      sec: [
        { h: 'A ski resort under the oval', p: [
          'Levi is one of Finland\'s largest ski resorts, in Kittilä municipality, with the airport about 15 km away. The slopes are lit in the afternoon and part of the evening, so the village is brighter than you might expect. As soon as you go a few minutes out towards the lakes or the forest, the sky gets much darker.',
          'Lake Immeljärvi, next to the village, is an easy place to look north over an open horizon. The top of Levitunturi fell gives wide views once the slopes have closed and their lights are off.',
        ] },
        { h: 'What to do while you wait', p: [
          'Levi offers lots of night activities: snowmobiles, huskies, snowshoes or glass cabins. If the sky is overcast there is no point paying for an "aurora" outing; keep the tour for the night with the best percentage and do something else when it is cloudy.',
          'Like Rovaniemi, Levi is inland in Lapland: its sky clears more often than the Norwegian coast, especially from February to March.',
        ] },
      ],
      faq: [['Can you see the northern lights from Levi village?', 'With a strong aurora, yes. For ordinary displays, get away from the lit slopes to a lake such as Immeljärvi, or to the outskirts with a view north.']],
    },
  },
  reikiavik: {
    es: {
      sec: [
        { h: 'Desde la ciudad', p: [
          'Reikiavik tiene mucha luz, pero en una noche despejada con buena actividad las auroras se ven desde la propia ciudad. El faro de Grótta, en la punta de Seltjarnarnes, al oeste, es el sitio más conocido: está a pocos kilómetros del centro y mira al mar sin luces.',
        ] },
        { h: 'En coche desde Reikiavik', p: [
          'En menos de una hora tienes cielos muy oscuros: el Parque Nacional de Þingvellir, al noreste, el lago Kleifarvatn en la península de Reykjanes, al sur, o cualquier carretera secundaria lejos de la capital. Antes de salir, mira el estado de las carreteras en la web oficial (umferdin.is) y no pares en el arcén: hay muy poco sitio y la gente se distrae mirando al cielo.',
        ] },
        { h: 'Las nubes mandan', p: [
          'Islandia está bajo el óvalo, así que lo que decide casi siempre son las nubes. La oficina meteorológica islandesa (vedur.is) publica un mapa de nubes muy usado por los cazadores de auroras; en esta web el porcentaje ya junta varias fuentes. Muchas veces el norte (Akureyri) está despejado cuando el sur no, y al revés: si tienes varios días, mira los dos.',
        ] },
      ],
      faq: [['¿Se ven auroras desde Reikiavik?', 'Sí, con cielo despejado y algo de actividad. Para verlas mejor, ve al faro de Grótta o sal unos 30-60 minutos en coche hacia Þingvellir o Reykjanes.']],
    },
    en: {
      sec: [
        { h: 'From the city', p: [
          'Reykjavík is bright, but on a clear night with good activity the aurora shows from the city itself. Grótta lighthouse, at the tip of Seltjarnarnes to the west, is the best-known spot: a few kilometres from the centre, looking out over an unlit sea.',
        ] },
        { h: 'By car from Reykjavík', p: [
          'Within an hour you get very dark skies: Þingvellir National Park to the northeast, Lake Kleifarvatn on the Reykjanes peninsula to the south, or any side road away from the capital. Check road conditions on the official site (umferdin.is) before you go and do not stop on the shoulder: there is little room and people get distracted looking up.',
        ] },
        { h: 'Clouds rule', p: [
          'Iceland lies under the oval, so clouds are almost always what decides. The Icelandic Met Office (vedur.is) publishes a cloud map widely used by aurora chasers; on this site the percentage already combines several sources. The north (Akureyri) is often clear when the south is not, and vice versa: with several days, check both.',
        ] },
      ],
      faq: [['Can you see the northern lights from Reykjavík?', 'Yes, with a clear sky and some activity. For a better view, go to Grótta lighthouse or drive 30 to 60 minutes out to Þingvellir or Reykjanes.']],
    },
  },
  fairbanks: {
    es: {
      sec: [
        { h: 'Interior de Alaska: frío seco y cielos abiertos', p: [
          'Fairbanks está en el interior de Alaska, lejos de la costa, bajo el óvalo auroral. Su clima continental da inviernos muy fríos pero con bastantes noches despejadas. La Universidad de Alaska Fairbanks tiene un instituto de geofísica con una larga tradición en el estudio de las auroras.',
        ] },
        { h: 'Dónde mirar', p: [
          'Los sitios clásicos están a menos de una hora: Cleary Summit, al norte por la Steese Highway, y Murphy Dome, al oeste, son colinas con horizonte amplio. Chena Hot Springs, a unos 95 km al este, combina aguas termales y cielo oscuro. En la propia ciudad, con aurora fuerte, basta con alejarse de las luces principales.',
        ] },
        { h: 'Frío extremo', p: [
          'Son normales noches a -30 °C y a veces a -40 °C. Con ese frío se forma niebla helada sobre la ciudad, que tapa el cielo aunque el resto esté despejado: otra razón para subir a las colinas. Prepara el coche (calentador de motor) y ropa para quedarte quieto mucho rato.',
        ] },
      ],
      faq: [['¿Cuál es la mejor zona para ver auroras cerca de Fairbanks?', 'Las colinas de Cleary Summit y Murphy Dome, a menos de una hora, o Chena Hot Springs. Quedan por encima de la niebla helada que a veces cubre la ciudad.']],
    },
    en: {
      sec: [
        { h: 'Interior Alaska: dry cold and open skies', p: [
          'Fairbanks lies in interior Alaska, far from the coast, under the auroral oval. Its continental climate brings very cold winters but plenty of clear nights. The University of Alaska Fairbanks has a geophysical institute with a long tradition of aurora research.',
        ] },
        { h: 'Where to look', p: [
          'The classic spots are less than an hour away: Cleary Summit, north along the Steese Highway, and Murphy Dome, to the west, are hills with a wide horizon. Chena Hot Springs, about 95 km east, combines hot springs with dark skies. In town, a strong aurora shows once you get away from the main lights.',
        ] },
        { h: 'Extreme cold', p: [
          'Nights at -30 °C are normal and -40 °C happens. In that cold, ice fog forms over the city and hides the sky even when everywhere else is clear: another reason to head up into the hills. Prepare the car (engine block heater) and dress to stand still for a long time.',
        ] },
      ],
      faq: [['What is the best area to see the northern lights near Fairbanks?', 'The hills of Cleary Summit and Murphy Dome, less than an hour away, or Chena Hot Springs. They sit above the ice fog that sometimes covers the city.']],
    },
  },
  yellowknife: {
    es: {
      sec: [
        { h: 'Llano, seco y bajo el óvalo', p: [
          'Yellowknife, capital de los Territorios del Noroeste de Canadá, está a orillas del Gran Lago del Esclavo, en un terreno llano de lagos y bosque. Queda justo bajo el óvalo auroral y su clima continental da muchas noches despejadas, por eso se vende como una de las capitales mundiales de las auroras.',
        ] },
        { h: 'Dónde mirar', p: [
          'La Ingraham Trail (carretera 4) sale hacia el este entre lagos: Prosperous Lake, Madeline Lake o Prelude Lake son paradas habituales, con horizonte abierto y sin luces. Hay campamentos con tipis o cabañas calientes donde esperar. La propia ciudad es pequeña y a pocos minutos ya está oscuro.',
        ] },
        { h: 'Dos temporadas', p: [
          'En invierno (diciembre a marzo) hay noches largas, nieve y frío de -30 °C. A finales de verano y otoño (de mediados de agosto a septiembre) las noches ya son oscuras, el frío es suave y las auroras se reflejan en los lagos sin helar. Mira la tabla de abajo para comparar meses.',
        ] },
      ],
      faq: [['¿Cuándo ir a Yellowknife a ver auroras?', 'De mediados de agosto a septiembre, con lagos sin helar y temperaturas suaves, o de diciembre a marzo, con noches más largas y mucho frío. Ambas temporadas tienen muchas noches despejadas.']],
    },
    en: {
      sec: [
        { h: 'Flat, dry and under the oval', p: [
          'Yellowknife, capital of Canada\'s Northwest Territories, sits on the shore of Great Slave Lake in flat country of lakes and forest. It lies right under the auroral oval and its continental climate brings many clear nights, which is why it markets itself as one of the aurora capitals of the world.',
        ] },
        { h: 'Where to look', p: [
          'The Ingraham Trail (Highway 4) heads east between lakes: Prosperous Lake, Madeline Lake and Prelude Lake are common stops, with an open horizon and no lights. There are camps with teepees or heated cabins to wait in. The town itself is small and it is dark a few minutes out.',
        ] },
        { h: 'Two seasons', p: [
          'In winter (December to March) nights are long, with snow and -30 °C cold. In late summer and autumn (mid-August to September) nights are already dark, the cold is mild and the aurora reflects on unfrozen lakes. Compare months in the table below.',
        ] },
      ],
      faq: [['When should I go to Yellowknife for the northern lights?', 'Mid-August to September, with unfrozen lakes and mild temperatures, or December to March, with longer nights and serious cold. Both seasons have many clear nights.']],
    },
  },
  alta: {
    es: {
      sec: [
        { h: 'La «ciudad de las auroras»', p: [
          'Alta, en Finnmark, se presenta como la ciudad de las auroras boreales, y tiene historia para ello: en 1899 Kristian Birkeland montó en el monte Haldde, cerca de Alta, uno de los primeros observatorios permanentes de auroras. La catedral de las Auroras Boreales, un edificio moderno en espiral, recuerda esa tradición en el centro.',
        ] },
        { h: 'Más seco que la costa', p: [
          'Alta está al fondo de un fiordo, más protegida que la costa abierta, y su tiempo suele ser algo más estable que el de Tromsø. Cuando está nublado, la carretera hacia el interior sube a la meseta de Finnmarksvidda, donde el clima es más continental y a menudo se despeja.',
        ] },
        { h: 'Dónde mirar', p: [
          'Basta con alejarse unos minutos del centro hacia el río Alta o los valles cercanos para tener cielo oscuro. El cañón del río y el hotel de hielo de Sorrisniva son excursiones conocidas. En marzo se corre la Finnmarksløpet, la gran carrera de trineos de perros, y el ambiente en la ciudad cambia.',
        ] },
      ],
      faq: [['¿Por qué Alta se llama ciudad de las auroras?', 'Porque está bajo el óvalo auroral y porque allí, en el monte Haldde, se instaló en 1899 uno de los primeros observatorios permanentes de auroras, de la mano del científico noruego Kristian Birkeland.']],
    },
    en: {
      sec: [
        { h: 'The "town of the northern lights"', p: [
          'Alta, in Finnmark, calls itself the town of the northern lights, and history backs it up: in 1899 Kristian Birkeland set up one of the first permanent aurora observatories on Mount Haldde, near Alta. The Northern Lights Cathedral, a modern spiral building in the centre, recalls that tradition.',
        ] },
        { h: 'Drier than the coast', p: [
          'Alta sits at the head of a fjord, more sheltered than the open coast, and its weather is often a bit more stable than Tromsø\'s. When it is cloudy, the road inland climbs onto the Finnmarksvidda plateau, where the climate is more continental and it often clears.',
        ] },
        { h: 'Where to look', p: [
          'A few minutes out of the centre towards the Alta river or nearby valleys is enough for a dark sky. The river canyon and the Sorrisniva ice hotel are well-known outings. In March the Finnmarksløpet, the big sled dog race, takes place and the town comes alive.',
        ] },
      ],
      faq: [['Why is Alta called the town of the northern lights?', 'Because it lies under the auroral oval and because one of the first permanent aurora observatories was set up there, on Mount Haldde, in 1899 by Norwegian scientist Kristian Birkeland.']],
    },
  },
  lofoten: {
    es: {
      sec: [
        { h: 'Montañas sobre el mar', p: [
          'Las Lofoten son una cadena de islas con montañas que caen directas al mar, y eso las hace uno de los sitios más fotogénicos para auroras. Las playas del lado norte, como Haukland, Uttakleiv, Skagsanden o Gimsøy, miran a mar abierto y no tienen luces. Pueblos como Reine o Henningsvær dan primeros planos con casas de pescadores.',
        ] },
        { h: 'Clima suave y cambiante', p: [
          'Por la corriente del Golfo, el invierno es suave para su latitud, a menudo alrededor de 0 °C, pero muy cambiante: nubes, viento y claros se suceden en poco tiempo. La carretera E10 recorre todas las islas, así que la estrategia habitual es moverse: si un lado está tapado, el otro o la isla de al lado puede estar abierta. Mira el mapa de calor antes de salir.',
        ] },
        { h: 'Llegar y conducir', p: [
          'Hay aeropuertos pequeños en Svolvær y Leknes, y el de Evenes (Harstad/Narvik) queda a unas horas en coche; también hay ferri desde Bodø. Las carreteras son estrechas, con puentes y túneles: para solo en aparcamientos y respeta las propiedades privadas en las playas.',
        ] },
      ],
      faq: [['¿Cuál es la mejor playa de Lofoten para ver auroras?', 'Las del lado norte, que miran a mar abierto: Haukland, Uttakleiv, Skagsanden o Gimsøy. La mejor de cada noche es la que tenga el cielo despejado; muévete por la E10 según las nubes.']],
    },
    en: {
      sec: [
        { h: 'Mountains above the sea', p: [
          'Lofoten is a chain of islands with mountains dropping straight into the sea, which makes it one of the most photogenic places for the aurora. North-facing beaches such as Haukland, Uttakleiv, Skagsanden or Gimsøy look out to open sea with no lights. Villages like Reine or Henningsvær add fishing cabins to the foreground.',
        ] },
        { h: 'Mild, changeable weather', p: [
          'Thanks to the Gulf Stream, winter is mild for the latitude, often around 0 °C, but very changeable: clouds, wind and clear spells follow each other quickly. The E10 road runs through all the islands, so the usual strategy is to move: if one side is overcast, the other side or the next island may be open. Check the heat map before you go.',
        ] },
        { h: 'Getting there and driving', p: [
          'There are small airports at Svolvær and Leknes, and Evenes (Harstad/Narvik) is a few hours\' drive away; there is also a ferry from Bodø. Roads are narrow, with bridges and tunnels: only stop in car parks and respect private land at the beaches.',
        ] },
      ],
      faq: [['What is the best beach in Lofoten for the northern lights?', 'The north-facing ones that look out to open sea: Haukland, Uttakleiv, Skagsanden or Gimsøy. The best on any night is the one with a clear sky; move along the E10 with the clouds.']],
    },
  },
};
