// Textos para los destinos de aurora austral (south: true) y guía "Aurora austral" en 6 idiomas.
export const SOUTH_MONTHS = [2, 3, 4, 5, 6, 7, 8]; // marzo → septiembre (invierno austral)

// Sustituyen a los de UI / DEST_DATA en las páginas de destinos del hemisferio sur.
export const SOUTH_UI = {
  es: {
    title: n => `Aurora austral en ${n} hoy: probabilidad y previsión en directo`,
    seeH: n => `Ver la aurora austral en ${n}`, spotsH: n => `Mejores sitios para ver la aurora austral en ${n}`,
    q1: n => `¿Cuál es la mejor época para ver la aurora austral en ${n}?`,
    homeH: 'Aurora austral (hemisferio sur)', homeP: 'De marzo a septiembre, mirando al sur.',
  },
  en: {
    title: n => `Southern lights in ${n} tonight: live aurora australis forecast`,
    seeH: n => `Seeing the southern lights in ${n}`, spotsH: n => `Best southern lights spots in ${n}`,
    q1: n => `When is the best time to see the southern lights in ${n}?`,
    homeH: 'Southern lights (aurora australis)', homeP: 'From March to September, looking south.',
  },
  fr: {
    title: n => `Aurore australe à ${n} ce soir : prévisions en direct`,
    seeH: n => `Voir l'aurore australe à ${n}`, spotsH: n => `Meilleurs endroits pour voir l'aurore australe à ${n}`,
    q1: n => `Quelle est la meilleure période pour voir l'aurore australe à ${n} ?`,
    homeH: 'Aurore australe (hémisphère sud)', homeP: 'De mars à septembre, en regardant vers le sud.',
  },
  it: {
    title: n => `Aurora australe a ${n} stanotte: previsioni in tempo reale`,
    seeH: n => `Vedere l'aurora australe a ${n}`, spotsH: n => `I migliori posti per vedere l'aurora australe a ${n}`,
    q1: n => `Qual è il periodo migliore per vedere l'aurora australe a ${n}?`,
    homeH: 'Aurora australe (emisfero sud)', homeP: 'Da marzo a settembre, guardando a sud.',
  },
  de: {
    title: n => `Südlicht in ${n} heute Nacht: Live-Vorhersage der Aurora australis`,
    seeH: n => `Südlichter in ${n} sehen`, spotsH: n => `Die besten Orte für Südlichter in ${n}`,
    q1: n => `Wann ist die beste Zeit für Südlichter in ${n}?`,
    homeH: 'Südlicht (Aurora australis)', homeP: 'Von März bis September, mit Blick nach Süden.',
  },
  nl: {
    title: n => `Zuiderlicht in ${n} vannacht: live verwachting van de aurora australis`,
    seeH: n => `Zuiderlicht zien in ${n}`, spotsH: n => `De beste plekken voor zuiderlicht in ${n}`,
    q1: n => `Wanneer is de beste tijd voor zuiderlicht in ${n}?`,
    homeH: 'Zuiderlicht (aurora australis)', homeP: 'Van maart tot september, kijkend naar het zuiden.',
  },
  zh: {
    title: n => `今晚${n}南极光预报：实时概率与热力图`,
    seeH: n => `在${n}看南极光`, spotsH: n => `${n}最佳南极光观测点`,
    q1: n => `在${n}看南极光的最佳季节是什么时候？`,
    homeH: '南极光（南半球）', homeP: '3 月至 9 月，朝南看。',
  },
};

const D = '{dest:tasmania}', N = '{dest:nueva-zelanda}', U = '{dest:ushuaia}';
export const GUIDE_AUSTRAL = {
  id: 'austral',
  slug: { es: 'aurora-austral', en: 'southern-lights', fr: 'aurore-australe', it: 'aurora-australe', de: 'suedlicht', zh: 'southern-lights' },
  es: {
    title: 'Aurora austral: dónde y cuándo ver las auroras del hemisferio sur',
    short: 'Aurora austral: dónde y cuándo',
    desc: 'Guía de la aurora austral: mejores lugares (Tasmania, Nueva Zelanda, Ushuaia), meses, índice Kp necesario y cómo verla mirando al sur.',
    lead: 'La aurora austral es la hermana del sur de la aurora boreal: el mismo fenómeno, al mismo tiempo, alrededor del polo sur magnético. Casi todo su óvalo cae sobre el océano y la Antártida, así que hay pocos sitios habitados desde donde verla, pero los que hay son espectaculares.',
    sec: [
      { h: 'Dónde verla', ul: [`${D}: el mejor sitio de Australia, mirando al sur desde Hobart o la isla Bruny.`, `${N}: el sur de la Isla Sur, con la reserva de cielo oscuro de Tekapo y la isla Stewart.`, `${U}: la ciudad más austral, pero solo con tormentas fuertes por la forma del campo magnético.`, 'La Antártida: está bajo el óvalo, pero en invierno casi solo llegan las bases científicas.'] },
      { h: 'Cuándo ir', p: ['La temporada es el invierno austral, de marzo a septiembre, cuando las noches son largas. Alrededor de los equinoccios de marzo y septiembre hay más tormentas geomagnéticas. En verano (diciembre y enero) casi no oscurece en el extremo sur.'] },
      { h: 'Qué actividad hace falta', p: ['Como estos lugares quedan más lejos del óvalo que Laponia o Islandia, hace falta más actividad: con Kp 5 o más la cámara suele captarla sobre el horizonte sur, y con Kp 7 o más se ve bien a simple vista. Por eso conviene activar un aviso y estar listo para salir cuando suba.'] },
      { h: 'Cómo verla', p: ['Mira hacia el sur, con el horizonte despejado y lejos de las luces. Haz una foto de prueba aunque no veas nada: el sensor capta los tonos rosas y verdes antes que el ojo. Nuestro porcentaje funciona igual que en el norte: actividad, nubes, oscuridad y Luna.'] },
    ],
    faq: [
      ['¿La aurora austral es igual que la boreal?', 'Sí. Las dos las causa el viento solar y suelen aparecer a la vez, casi como un reflejo una de otra alrededor de cada polo magnético.'],
      ['¿Se puede ver desde Sudamérica?', 'Desde el extremo sur, como Ushuaia, solo en tormentas fuertes. En Sudamérica el polo magnético queda lejos y hace falta mucha más actividad que en Tasmania o Nueva Zelanda.'],
      ['¿Hacia dónde tengo que mirar?', 'Hacia el sur. En el hemisferio sur el óvalo auroral está al sur, así que la aurora aparece primero sobre el horizonte sur.'],
    ],
  },
  en: {
    title: 'Southern lights: where and when to see the aurora australis',
    short: 'Southern lights: where and when',
    desc: 'A guide to the aurora australis: best places (Tasmania, New Zealand, Ushuaia), months, the Kp index you need and how to spot it by looking south.',
    lead: 'The aurora australis is the southern twin of the northern lights: the same phenomenon, at the same time, around the south magnetic pole. Most of its oval lies over the ocean and Antarctica, so there are few inhabited places to see it from, but those few are spectacular.',
    sec: [
      { h: 'Where to see it', ul: [`${D}: the best place in Australia, looking south from Hobart or Bruny Island.`, `${N}: the south of the South Island, with the Tekapo dark sky reserve and Stewart Island.`, `${U}: the southernmost city, but only during strong storms because of the shape of the magnetic field.`, 'Antarctica: it lies under the oval, but in winter almost only research stations are there.'] },
      { h: 'When to go', p: ['The season is the southern winter, from March to September, when nights are long. Around the March and September equinoxes geomagnetic storms are more frequent. In summer (December and January) it barely gets dark in the far south.'] },
      { h: 'How much activity you need', p: ['These places are further from the oval than Lapland or Iceland, so you need more activity: from Kp 5 a camera usually picks it up over the southern horizon, and from Kp 7 it is clearly visible to the naked eye. Turn on an alert and be ready to go out when it rises.'] },
      { h: 'How to spot it', p: ['Look south, with a clear horizon and away from lights. Take a test photo even if you see nothing: the sensor catches the pink and green tones before your eyes do. Our percentage works the same as in the north: activity, clouds, darkness and the Moon.'] },
    ],
    faq: [
      ['Is the aurora australis the same as the aurora borealis?', 'Yes. Both are caused by the solar wind and usually appear at the same time, almost mirroring each other around each magnetic pole.'],
      ['Can you see it from South America?', 'From the far south, such as Ushuaia, only during strong storms. In South America the magnetic pole is far away and you need much more activity than in Tasmania or New Zealand.'],
      ['Which way should I look?', 'South. In the southern hemisphere the auroral oval is to the south, so the aurora first appears over the southern horizon.'],
    ],
  },
  fr: {
    title: 'Aurore australe : où et quand voir les aurores de l\'hémisphère sud',
    short: 'Aurore australe : où et quand',
    desc: 'Guide de l\'aurore australe : meilleurs lieux (Tasmanie, Nouvelle-Zélande, Ushuaïa), mois, indice Kp nécessaire et comment la voir en regardant vers le sud.',
    lead: 'L\'aurore australe est la jumelle de l\'aurore boréale : le même phénomène, au même moment, autour du pôle sud magnétique. Son ovale passe surtout au-dessus de l\'océan et de l\'Antarctique, il y a donc peu de lieux habités pour la voir, mais ils sont spectaculaires.',
    sec: [
      { h: 'Où la voir', ul: [`${D} : le meilleur endroit d'Australie, en regardant vers le sud depuis Hobart ou l'île Bruny.`, `${N} : le sud de l'île du Sud, avec la réserve de ciel étoilé de Tekapo et l'île Stewart.`, `${U} : la ville la plus australe, mais seulement lors de fortes tempêtes à cause de la forme du champ magnétique.`, 'L\'Antarctique : sous l\'ovale, mais en hiver presque seules les bases scientifiques y sont.'] },
      { h: 'Quand partir', p: ['La saison est l\'hiver austral, de mars à septembre, quand les nuits sont longues. Autour des équinoxes de mars et de septembre, les tempêtes géomagnétiques sont plus fréquentes. En été (décembre et janvier), il fait à peine nuit dans l\'extrême sud.'] },
      { h: 'Quelle activité faut-il', p: ['Ces lieux sont plus loin de l\'ovale que la Laponie ou l\'Islande : à partir de Kp 5, un appareil photo la capte souvent sur l\'horizon sud, et à partir de Kp 7 elle est bien visible à l\'œil nu. Activez une alerte et soyez prêt à sortir quand le pourcentage monte.'] },
      { h: 'Comment la repérer', p: ['Regardez vers le sud, horizon dégagé et loin des lumières. Faites une photo test même si vous ne voyez rien : le capteur voit les tons roses et verts avant l\'œil. Notre pourcentage fonctionne comme au nord : activité, nuages, obscurité et Lune.'] },
    ],
    faq: [
      ['L\'aurore australe est-elle comme l\'aurore boréale ?', 'Oui. Les deux sont causées par le vent solaire et apparaissent en général en même temps, presque en miroir autour de chaque pôle magnétique.'],
      ['Peut-on la voir depuis l\'Amérique du Sud ?', 'Depuis l\'extrême sud, comme Ushuaïa, seulement lors de fortes tempêtes. En Amérique du Sud, le pôle magnétique est loin et il faut bien plus d\'activité qu\'en Tasmanie ou en Nouvelle-Zélande.'],
      ['Dans quelle direction regarder ?', 'Vers le sud. Dans l\'hémisphère sud, l\'ovale auroral est au sud, donc l\'aurore apparaît d\'abord sur l\'horizon sud.'],
    ],
  },
  it: {
    title: 'Aurora australe: dove e quando vedere l\'aurora dell\'emisfero sud',
    short: 'Aurora australe: dove e quando',
    desc: 'Guida all\'aurora australe: posti migliori (Tasmania, Nuova Zelanda, Ushuaia), mesi, indice Kp necessario e come vederla guardando a sud.',
    lead: 'L\'aurora australe è la gemella dell\'aurora boreale: lo stesso fenomeno, nello stesso momento, attorno al polo sud magnetico. Il suo ovale passa quasi tutto sopra l\'oceano e l\'Antartide, quindi i luoghi abitati da cui vederla sono pochi, ma spettacolari.',
    sec: [
      { h: 'Dove vederla', ul: [`${D}: il posto migliore dell'Australia, guardando a sud da Hobart o dall'isola Bruny.`, `${N}: il sud dell'Isola del Sud, con la riserva di cielo buio di Tekapo e l'isola Stewart.`, `${U}: la città più a sud del mondo, ma solo con tempeste forti per la forma del campo magnetico.`, 'L\'Antartide: è sotto l\'ovale, ma d\'inverno ci sono quasi solo le basi scientifiche.'] },
      { h: 'Quando andare', p: ['La stagione è l\'inverno australe, da marzo a settembre, quando le notti sono lunghe. Intorno agli equinozi di marzo e settembre le tempeste geomagnetiche sono più frequenti. In estate (dicembre e gennaio) nell\'estremo sud quasi non fa buio.'] },
      { h: 'Quanta attività serve', p: ['Questi luoghi sono più lontani dall\'ovale della Lapponia o dell\'Islanda: da Kp 5 la fotocamera di solito la cattura sull\'orizzonte sud, e da Kp 7 si vede bene a occhio nudo. Attiva un avviso e tieniti pronto a uscire quando sale.'] },
      { h: 'Come individuarla', p: ['Guarda a sud, con l\'orizzonte libero e lontano dalle luci. Scatta una foto di prova anche se non vedi niente: il sensore coglie i toni rosa e verdi prima dell\'occhio. La nostra percentuale funziona come al nord: attività, nuvole, buio e Luna.'] },
    ],
    faq: [
      ['L\'aurora australe è uguale a quella boreale?', 'Sì. Entrambe sono causate dal vento solare e di solito compaiono nello stesso momento, quasi a specchio attorno a ciascun polo magnetico.'],
      ['Si può vedere dal Sud America?', 'Dall\'estremo sud, come Ushuaia, solo durante tempeste forti. In Sud America il polo magnetico è lontano e serve molta più attività che in Tasmania o in Nuova Zelanda.'],
      ['Da che parte devo guardare?', 'A sud. Nell\'emisfero sud l\'ovale aurorale è a sud, quindi l\'aurora compare prima sull\'orizzonte sud.'],
    ],
  },
  de: {
    title: 'Südlicht: wo und wann man die Aurora australis sieht',
    short: 'Südlicht: wo und wann',
    desc: 'Ratgeber zur Aurora australis: die besten Orte (Tasmanien, Neuseeland, Ushuaia), Monate, nötiger Kp-Index und wie man sie mit Blick nach Süden entdeckt.',
    lead: 'Das Südlicht ist der Zwilling des Nordlichts: dasselbe Phänomen, zur selben Zeit, rund um den magnetischen Südpol. Sein Oval liegt fast ganz über dem Ozean und der Antarktis, daher gibt es nur wenige bewohnte Orte, von denen man es sieht, aber die sind spektakulär.',
    sec: [
      { h: 'Wo man es sieht', ul: [`${D}: der beste Ort Australiens, mit Blick nach Süden von Hobart oder Bruny Island.`, `${N}: der Süden der Südinsel mit dem Sternenschutzgebiet am Tekapo und Stewart Island.`, `${U}: die südlichste Stadt, aber wegen der Form des Magnetfelds nur bei starken Stürmen.`, 'Die Antarktis: Sie liegt unter dem Oval, aber im Winter sind fast nur Forschungsstationen dort.'] },
      { h: 'Wann man hinfährt', p: ['Die Saison ist der Südwinter von März bis September mit langen Nächten. Um die Tagundnachtgleichen im März und September gibt es mehr geomagnetische Stürme. Im Sommer (Dezember und Januar) wird es im äußersten Süden kaum dunkel.'] },
      { h: 'Wie viel Aktivität nötig ist', p: ['Diese Orte liegen weiter vom Oval entfernt als Lappland oder Island: Ab Kp 5 erfasst eine Kamera es meist über dem Südhorizont, ab Kp 7 ist es mit bloßem Auge gut zu sehen. Aktiviere eine Benachrichtigung und sei bereit, rauszugehen, wenn die Prozentzahl steigt.'] },
      { h: 'Wie man es entdeckt', p: ['Schau nach Süden, mit freiem Horizont und weg von Lichtern. Mach ein Testfoto, auch wenn du nichts siehst: Der Sensor erfasst rosa und grüne Töne früher als das Auge. Unsere Prozentzahl funktioniert wie im Norden: Aktivität, Wolken, Dunkelheit und Mond.'] },
    ],
    faq: [
      ['Ist das Südlicht dasselbe wie das Nordlicht?', 'Ja. Beide entstehen durch den Sonnenwind und erscheinen meist gleichzeitig, fast spiegelbildlich um die beiden Magnetpole.'],
      ['Kann man es von Südamerika aus sehen?', 'Vom äußersten Süden, etwa Ushuaia, nur bei starken Stürmen. In Südamerika ist der Magnetpol weit entfernt, man braucht viel mehr Aktivität als in Tasmanien oder Neuseeland.'],
      ['In welche Richtung muss ich schauen?', 'Nach Süden. Auf der Südhalbkugel liegt das Polarlichtoval im Süden, daher erscheint das Polarlicht zuerst über dem Südhorizont.'],
    ],
  },
  zh: {
    title: '南极光：在哪里、什么时候能看到南半球的极光',
    short: '南极光：地点与季节',
    desc: '南极光指南：最佳地点（塔斯马尼亚、新西兰、乌斯怀亚）、月份、所需 Kp 指数，以及如何朝南观看。',
    lead: '南极光是北极光的"孪生兄弟"：同一种现象，同时出现在南磁极周围。它的极光椭圆带大部分位于海洋和南极洲上空，所以能看到的有人居住的地方不多，但这些地方都非常壮观。',
    sec: [
      { h: '在哪里看', ul: [`${D}：澳大利亚最佳地点，可从霍巴特或布鲁尼岛朝南看。`, `${N}：南岛南部，有蒂卡波暗夜保护区和斯图尔特岛。`, `${U}：世界最南端的城市，但由于地磁场形状，只有强磁暴时才能看到。`, '南极洲：位于极光椭圆带下方，但冬季几乎只有科考站。'] },
      { h: '什么时候去', p: ['季节是南半球冬季，3 月至 9 月，夜晚很长。3 月和 9 月的春秋分前后地磁暴更频繁。夏季（12 月和 1 月）在最南端几乎不会天黑。'] },
      { h: '需要多强的活动', p: ['这些地方比拉普兰或冰岛离极光椭圆带更远，需要更强的活动：Kp 5 起相机通常能在南方地平线上拍到，Kp 7 以上肉眼可以清楚看到。开启提醒，概率上升时随时准备出门。'] },
      { h: '如何发现它', p: ['朝南看，地平线开阔，远离灯光。即使什么都看不到也先拍一张试试：相机比肉眼更早捕捉到粉色和绿色。我们的概率与北半球算法相同：活动、云量、天黑程度和月亮。'] },
    ],
    faq: [
      ['南极光和北极光一样吗？', '是的。两者都由太阳风引起，通常同时出现，围绕各自的磁极几乎互为镜像。'],
      ['在南美洲能看到吗？', '在最南端（如乌斯怀亚）只有强磁暴时才能看到。南美洲离磁极较远，需要比塔斯马尼亚或新西兰强得多的活动。'],
      ['应该朝哪个方向看？', '朝南。在南半球，极光椭圆带位于南方，所以极光会先出现在南方地平线上。'],
    ],
  },
};
