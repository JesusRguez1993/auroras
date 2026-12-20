// Guía «¿Cuántas noches necesito para ver auroras?» (dic 2026), con las cifras del modelo del planificador.
const N = {
  id: 'noches', dests: [],
  slug: { es: 'cuantas-noches-para-ver-auroras', en: 'how-many-nights-to-see-northern-lights', fr: 'combien-de-nuits-pour-voir-aurores', it: 'quante-notti-per-vedere-aurora', de: 'wie-viele-naechte-fuer-polarlichter', zh: 'how-many-nights' },
  es: {
    title: '¿Cuántas noches necesito para ver auroras boreales? Cálculo por destino y época',
    short: '¿Cuántas noches necesito?',
    desc: 'Cuántas noches hacen falta para ver auroras boreales: probabilidad según el número de noches, por qué una sola noche es poco y cómo repartirlas en Laponia, Noruega o Islandia.',
    lead: 'La pregunta que más nos hacen al preparar un viaje. Una noche suelta es una lotería: lo que de verdad decide son las nubes, y cambian de un día para otro. Con nuestro modelo climatológico te contamos cuántas noches dan margen de verdad.',
    sec: [
      { h: 'En pocas palabras', ul: ['Mínimo 3 noches en un buen destino de invierno: te dan alrededor de un 50 % de ver al menos una aurora.', 'Con 4-5 noches subes al 60-80 %. Con una semana, en los mejores sitios, rozas el 90 %.', 'Una sola noche: entre un 10 y un 30 %, según el destino y el mes.'] },
      { h: 'Por qué una noche no basta', p: ['La actividad solar suele bastar en Laponia, el norte de Noruega o Islandia: casi cualquier noche de invierno hay algo de aurora sobre tu cabeza. El problema son las nubes. En la costa noruega o en Islandia puede haber varias noches tapadas seguidas, y en el interior de Laponia también llegan rachas grises. Cuantas más noches, más oportunidades de pillar un claro.'] },
      { h: 'Probabilidad según el número de noches', p: ['Así sale con el modelo de nuestro {planner} (probabilidad de ver al menos una aurora; las noches seguidas se parecen entre sí, por eso no se suman sin más):'], ul: ['Destino difícil o mes con muchas nubes (un 15 % por noche): 1 noche 12 %, 3 noches 32 %, 5 noches 48 %, 7 noches 60 %.', 'Buen destino en invierno (un 25 % por noche): 1 noche 21 %, 3 noches 50 %, 5 noches 68 %, 7 noches 80 %.', 'Lo mejor: Abisko o Laponia interior en una buena racha (un 35 % por noche): 1 noche 29 %, 3 noches 64 %, 5 noches 82 %, 7 noches 91 %.'] },
      { h: 'Cuántas noches según el destino', ul: ['{dest:abisko} y {dest:kiruna}: con 3 noches ya tienes buen margen; el microclima de Abisko ayuda mucho.', '{dest:rovaniemi}, {dest:levi} e {dest:inari-saariselka}: 3-4 noches. En diciembre hay más nubes que en febrero o marzo.', '{dest:tromso} y {dest:lofoten}: 4-5 noches, o 3 si tienes coche para buscar claros hacia el interior.', '{dest:reikiavik}: 5 o más noches. El tiempo cambia muchísimo.'] },
      { h: 'Cómo repartir las noches', ul: ['Mejor seguidas en un mismo sitio que saltando cada noche: pierdes horas de carretera y de sueño.', 'Si puedes, combina dos zonas con climas distintos (por ejemplo, costa noruega e interior de Suecia): si una está tapada, la otra puede estar despejada.', 'No llenes todas las noches de actividades cerradas: deja libres las que la previsión marque mejor.', 'Evita, si puedes, la semana de luna llena: no impide verlas, pero las débiles se pierden.'] },
      { h: 'Calcula tu viaje', p: ['En el {planner} eliges destino, fechas y noches, y te sale la probabilidad de tu viaje, las mejores semanas del año y la comparación con otros destinos, con datos de nubes de la NASA de los últimos 20 años.'] },
    ],
    faq: [
      ['¿Con 2 noches puedo ver auroras?', 'Sí, puedes tener suerte, pero en un buen destino de invierno la probabilidad de ver al menos una ronda el 35-50 %. Con 3 o 4 noches el margen es mucho mejor.'],
      ['¿Cuál es la mejor época para ir con pocas noches?', 'Febrero y marzo suelen tener más noches despejadas en Laponia, y siguen siendo largas y oscuras. Septiembre y octubre también funcionan bien, sin tanto frío.'],
    ],
  },
  en: {
    title: 'How many nights do you need to see the northern lights? Odds by destination and season',
    short: 'How many nights do I need?',
    desc: 'How many nights you need to see the northern lights: odds by number of nights, why one night is not enough and how to plan them in Lapland, Norway or Iceland.',
    lead: 'The question we get most when people plan a trip. A single night is a lottery: what really decides is cloud cover, and it changes from one day to the next. Using our climate model, here is how many nights give you a real margin.',
    sec: [
      { h: 'In short', ul: ['At least 3 nights in a good winter destination: about a 50% chance of seeing at least one aurora.', 'With 4-5 nights you go up to 60-80%. With a week in the best places you get close to 90%.', 'A single night: somewhere between 10 and 30%, depending on the place and month.'] },
      { h: 'Why one night is not enough', p: ['Solar activity is usually enough in Lapland, northern Norway or Iceland: on almost any winter night there is some aurora overhead. The problem is clouds. The Norwegian coast and Iceland can have several overcast nights in a row, and inland Lapland gets grey spells too. More nights means more chances to catch a clear sky.'] },
      { h: 'Odds by number of nights', p: ['This is what our {planner} model gives (chance of seeing at least one aurora; nights in a row tend to be alike, so the odds do not simply add up):'], ul: ['Tricky place or cloudy month (15% per night): 1 night 12%, 3 nights 32%, 5 nights 48%, 7 nights 60%.', 'Good winter destination (25% per night): 1 night 21%, 3 nights 50%, 5 nights 68%, 7 nights 80%.', 'The best: Abisko or inland Lapland in a good spell (35% per night): 1 night 29%, 3 nights 64%, 5 nights 82%, 7 nights 91%.'] },
      { h: 'How many nights by destination', ul: ['{dest:abisko} and {dest:kiruna}: 3 nights already give a good margin; Abisko\'s microclimate helps a lot.', '{dest:rovaniemi}, {dest:levi} and {dest:inari-saariselka}: 3-4 nights. December is cloudier than February or March.', '{dest:tromso} and {dest:lofoten}: 4-5 nights, or 3 if you have a car to chase clear skies inland.', '{dest:reikiavik}: 5 nights or more. The weather changes a lot.'] },
      { h: 'How to plan the nights', ul: ['Stay put rather than moving every night: you lose hours on the road and sleep.', 'If you can, combine two areas with different weather (say, the Norwegian coast and inland Sweden): if one is cloudy, the other may be clear.', 'Do not fill every night with fixed activities: keep free the ones the forecast likes best.', 'Avoid the full-moon week if you can: you can still see the aurora, but faint displays get washed out.'] },
      { h: 'Work out your trip', p: ['In the {planner} you pick a destination, dates and nights, and get the odds for your trip, the best weeks of the year and a comparison with other places, using 20 years of NASA cloud data.'] },
    ],
    faq: [
      ['Can I see the northern lights in 2 nights?', 'Yes, you can be lucky, but in a good winter destination the chance of seeing at least one is around 35-50%. With 3 or 4 nights the margin is much better.'],
      ['What is the best time to go if I only have a few nights?', 'February and March usually have more clear nights in Lapland and are still long and dark. September and October work well too, without the deep cold.'],
    ],
  },
  fr: {
    title: 'Combien de nuits faut-il pour voir des aurores boréales ? Chances par destination et saison',
    short: 'Combien de nuits faut-il ?',
    desc: 'Combien de nuits faut-il pour voir des aurores boréales : chances selon le nombre de nuits, pourquoi une nuit ne suffit pas et comment les répartir en Laponie, Norvège ou Islande.',
    lead: 'La question qu\'on nous pose le plus en préparant un voyage. Une seule nuit, c\'est une loterie : ce qui décide vraiment, ce sont les nuages, et ils changent d\'un jour à l\'autre. Avec notre modèle climatologique, voici combien de nuits donnent une vraie marge.',
    sec: [
      { h: 'En bref', ul: ['Au moins 3 nuits dans une bonne destination d\'hiver : environ 50 % de chances de voir au moins une aurore.', 'Avec 4-5 nuits, on monte à 60-80 %. Avec une semaine dans les meilleurs endroits, on frôle les 90 %.', 'Une seule nuit : entre 10 et 30 %, selon l\'endroit et le mois.'] },
      { h: 'Pourquoi une nuit ne suffit pas', p: ['L\'activité solaire suffit en général en Laponie, dans le nord de la Norvège ou en Islande : presque chaque nuit d\'hiver, il y a un peu d\'aurore au-dessus de vous. Le problème, ce sont les nuages. La côte norvégienne et l\'Islande peuvent avoir plusieurs nuits couvertes d\'affilée, et la Laponie intérieure connaît aussi des périodes grises. Plus de nuits, c\'est plus de chances d\'attraper une éclaircie.'] },
      { h: 'Chances selon le nombre de nuits', p: ['Voici ce que donne le modèle de notre {planner} (chance de voir au moins une aurore ; des nuits consécutives se ressemblent, donc les chances ne s\'additionnent pas simplement) :'], ul: ['Endroit difficile ou mois nuageux (15 % par nuit) : 1 nuit 12 %, 3 nuits 32 %, 5 nuits 48 %, 7 nuits 60 %.', 'Bonne destination d\'hiver (25 % par nuit) : 1 nuit 21 %, 3 nuits 50 %, 5 nuits 68 %, 7 nuits 80 %.', 'Le meilleur : Abisko ou la Laponie intérieure lors d\'une bonne période (35 % par nuit) : 1 nuit 29 %, 3 nuits 64 %, 5 nuits 82 %, 7 nuits 91 %.'] },
      { h: 'Combien de nuits selon la destination', ul: ['{dest:abisko} et {dest:kiruna} : 3 nuits donnent déjà une bonne marge ; le microclimat d\'Abisko aide beaucoup.', '{dest:rovaniemi}, {dest:levi} et {dest:inari-saariselka} : 3-4 nuits. Décembre est plus nuageux que février ou mars.', '{dest:tromso} et {dest:lofoten} : 4-5 nuits, ou 3 avec une voiture pour chercher les éclaircies vers l\'intérieur.', '{dest:reikiavik} : 5 nuits ou plus. La météo change énormément.'] },
      { h: 'Comment répartir les nuits', ul: ['Mieux vaut rester au même endroit que bouger chaque nuit : on perd des heures de route et de sommeil.', 'Si possible, combinez deux zones au climat différent (par exemple la côte norvégienne et l\'intérieur de la Suède) : si l\'une est couverte, l\'autre peut être dégagée.', 'Ne remplissez pas toutes les nuits d\'activités fixes : gardez libres celles que la prévision préfère.', 'Évitez si possible la semaine de pleine lune : on voit encore les aurores, mais les faibles disparaissent.'] },
      { h: 'Calculez votre voyage', p: ['Dans le {planner}, vous choisissez destination, dates et nuits, et obtenez les chances de votre voyage, les meilleures semaines de l\'année et la comparaison avec d\'autres destinations, avec 20 ans de données de nuages de la NASA.'] },
    ],
    faq: [
      ['Peut-on voir des aurores en 2 nuits ?', 'Oui, avec de la chance, mais dans une bonne destination d\'hiver la probabilité d\'en voir au moins une tourne autour de 35-50 %. Avec 3 ou 4 nuits, la marge est bien meilleure.'],
      ['Quelle est la meilleure période avec peu de nuits ?', 'Février et mars ont en général plus de nuits dégagées en Laponie et restent longs et sombres. Septembre et octobre fonctionnent bien aussi, sans le grand froid.'],
    ],
  },
  it: {
    title: 'Quante notti servono per vedere l\'aurora boreale? Probabilità per meta e stagione',
    short: 'Quante notti servono?',
    desc: 'Quante notti servono per vedere l\'aurora boreale: probabilità per numero di notti, perché una notte non basta e come distribuirle in Lapponia, Norvegia o Islanda.',
    lead: 'La domanda che ci fanno di più quando si prepara un viaggio. Una notte sola è una lotteria: a decidere davvero sono le nuvole, che cambiano da un giorno all\'altro. Con il nostro modello climatologico ti diciamo quante notti danno un margine vero.',
    sec: [
      { h: 'In breve', ul: ['Almeno 3 notti in una buona meta invernale: circa il 50 % di probabilità di vedere almeno un\'aurora.', 'Con 4-5 notti sali al 60-80 %. Con una settimana nei posti migliori sfiori il 90 %.', 'Una notte sola: tra il 10 e il 30 %, secondo il posto e il mese.'] },
      { h: 'Perché una notte non basta', p: ['L\'attività solare di solito basta in Lapponia, nel nord della Norvegia o in Islanda: quasi ogni notte d\'inverno c\'è un po\' di aurora sopra di te. Il problema sono le nuvole. La costa norvegese e l\'Islanda possono avere più notti coperte di fila, e anche la Lapponia interna ha periodi grigi. Più notti significano più occasioni di trovare il cielo sereno.'] },
      { h: 'Probabilità per numero di notti', p: ['Ecco cosa dà il modello del nostro {planner} (probabilità di vedere almeno un\'aurora; notti di fila si somigliano, quindi le probabilità non si sommano e basta):'], ul: ['Posto difficile o mese nuvoloso (15 % a notte): 1 notte 12 %, 3 notti 32 %, 5 notti 48 %, 7 notti 60 %.', 'Buona meta invernale (25 % a notte): 1 notte 21 %, 3 notti 50 %, 5 notti 68 %, 7 notti 80 %.', 'Il meglio: Abisko o la Lapponia interna in un buon periodo (35 % a notte): 1 notte 29 %, 3 notti 64 %, 5 notti 82 %, 7 notti 91 %.'] },
      { h: 'Quante notti per meta', ul: ['{dest:abisko} e {dest:kiruna}: 3 notti danno già un buon margine; il microclima di Abisko aiuta molto.', '{dest:rovaniemi}, {dest:levi} e {dest:inari-saariselka}: 3-4 notti. Dicembre è più nuvoloso di febbraio o marzo.', '{dest:tromso} e {dest:lofoten}: 4-5 notti, o 3 se hai l\'auto per cercare il sereno verso l\'interno.', '{dest:reikiavik}: 5 notti o più. Il meteo cambia moltissimo.'] },
      { h: 'Come distribuire le notti', ul: ['Meglio restare nello stesso posto che spostarsi ogni notte: perdi ore di strada e di sonno.', 'Se puoi, combina due zone con climi diversi (per esempio la costa norvegese e la Svezia interna): se una è coperta, l\'altra può essere serena.', 'Non riempire tutte le notti di attività fisse: lascia libere quelle che la previsione indica migliori.', 'Evita se puoi la settimana di luna piena: l\'aurora si vede lo stesso, ma quelle deboli si perdono.'] },
      { h: 'Calcola il tuo viaggio', p: ['Nel {planner} scegli meta, date e notti e ottieni la probabilità del tuo viaggio, le settimane migliori dell\'anno e il confronto con altre mete, con 20 anni di dati sulle nuvole della NASA.'] },
    ],
    faq: [
      ['Posso vedere l\'aurora in 2 notti?', 'Sì, con un po\' di fortuna, ma in una buona meta invernale la probabilità di vederne almeno una è intorno al 35-50 %. Con 3 o 4 notti il margine è molto migliore.'],
      ['Qual è il periodo migliore con poche notti?', 'Febbraio e marzo di solito hanno più notti serene in Lapponia e sono ancora lunghi e bui. Anche settembre e ottobre vanno bene, senza il grande freddo.'],
    ],
  },
  de: {
    title: 'Wie viele Nächte braucht man für Polarlichter? Chancen nach Ziel und Jahreszeit',
    short: 'Wie viele Nächte brauche ich?',
    desc: 'Wie viele Nächte man für Polarlichter braucht: Chancen nach Anzahl der Nächte, warum eine Nacht nicht reicht und wie man sie in Lappland, Norwegen oder Island plant.',
    lead: 'Die Frage, die wir bei der Reiseplanung am häufigsten hören. Eine einzelne Nacht ist Lotterie: Entscheidend sind die Wolken, und die ändern sich von Tag zu Tag. Mit unserem Klimamodell zeigen wir, wie viele Nächte echten Spielraum geben.',
    sec: [
      { h: 'Kurz gesagt', ul: ['Mindestens 3 Nächte an einem guten Winterziel: etwa 50 % Chance, mindestens ein Polarlicht zu sehen.', 'Mit 4-5 Nächten steigst du auf 60-80 %. Mit einer Woche an den besten Orten fast 90 %.', 'Eine einzelne Nacht: zwischen 10 und 30 %, je nach Ort und Monat.'] },
      { h: 'Warum eine Nacht nicht reicht', p: ['Die Sonnenaktivität reicht in Lappland, Nordnorwegen oder Island meist aus: In fast jeder Winternacht gibt es etwas Polarlicht über dir. Das Problem sind Wolken. Die norwegische Küste und Island haben oft mehrere bewölkte Nächte hintereinander, und auch das Inland Lapplands kennt graue Phasen. Mehr Nächte heißt mehr Chancen auf klaren Himmel.'] },
      { h: 'Chancen nach Anzahl der Nächte', p: ['Das ergibt das Modell unseres {planner} (Chance, mindestens ein Polarlicht zu sehen; aufeinanderfolgende Nächte ähneln sich, daher addieren sich die Chancen nicht einfach):'], ul: ['Schwieriger Ort oder wolkiger Monat (15 % pro Nacht): 1 Nacht 12 %, 3 Nächte 32 %, 5 Nächte 48 %, 7 Nächte 60 %.', 'Gutes Winterziel (25 % pro Nacht): 1 Nacht 21 %, 3 Nächte 50 %, 5 Nächte 68 %, 7 Nächte 80 %.', 'Am besten: Abisko oder das Inland Lapplands in einer guten Phase (35 % pro Nacht): 1 Nacht 29 %, 3 Nächte 64 %, 5 Nächte 82 %, 7 Nächte 91 %.'] },
      { h: 'Wie viele Nächte je Ziel', ul: ['{dest:abisko} und {dest:kiruna}: 3 Nächte geben schon guten Spielraum; das Mikroklima von Abisko hilft sehr.', '{dest:rovaniemi}, {dest:levi} und {dest:inari-saariselka}: 3-4 Nächte. Der Dezember ist wolkiger als Februar oder März.', '{dest:tromso} und {dest:lofoten}: 4-5 Nächte, oder 3 mit Auto, um ins Inland zu klaren Stellen zu fahren.', '{dest:reikiavik}: 5 Nächte oder mehr. Das Wetter wechselt sehr stark.'] },
      { h: 'Wie man die Nächte verteilt', ul: ['Lieber an einem Ort bleiben als jede Nacht weiterziehen: Sonst verlierst du Stunden auf der Straße und Schlaf.', 'Wenn möglich, zwei Gebiete mit unterschiedlichem Wetter kombinieren (etwa norwegische Küste und schwedisches Inland): Ist eines bewölkt, kann das andere klar sein.', 'Nicht jede Nacht mit festen Aktivitäten füllen: die Nächte freihalten, die die Vorhersage am besten findet.', 'Wenn möglich, die Vollmondwoche meiden: Polarlichter sieht man trotzdem, aber schwache gehen unter.'] },
      { h: 'Berechne deine Reise', p: ['Im {planner} wählst du Ziel, Daten und Nächte und bekommst die Chance deiner Reise, die besten Wochen des Jahres und den Vergleich mit anderen Zielen, mit 20 Jahren Wolkendaten der NASA.'] },
    ],
    faq: [
      ['Kann ich in 2 Nächten Polarlichter sehen?', 'Ja, mit etwas Glück, aber an einem guten Winterziel liegt die Chance, mindestens eines zu sehen, bei etwa 35-50 %. Mit 3 oder 4 Nächten ist der Spielraum viel besser.'],
      ['Welche Reisezeit ist mit wenigen Nächten am besten?', 'Februar und März haben in Lappland meist mehr klare Nächte und sind noch lang und dunkel. September und Oktober funktionieren auch gut, ohne die große Kälte.'],
    ],
  },
  zh: {
    title: '看极光需要几晚？按目的地和季节计算概率',
    short: '需要几晚？',
    desc: '看北极光需要几晚：不同晚数的概率、为什么一晚不够，以及在拉普兰、挪威或冰岛怎么安排。',
    lead: '准备旅行时大家问得最多的问题。只住一晚就像买彩票：真正起决定作用的是云，而云每天都在变。用我们的气候模型，告诉你几晚才真正有把握。',
    sec: [
      { h: '简单说', ul: ['在好的冬季目的地至少住 3 晚：看到至少一次极光的概率约 50%。', '4-5 晚可以提高到 60-80%。在最好的地方住一周，接近 90%。', '只住一晚：视地点和月份，在 10% 到 30% 之间。'] },
      { h: '为什么一晚不够', p: ['在拉普兰、挪威北部或冰岛，太阳活动通常足够：几乎每个冬夜头顶都有一些极光。问题在于云。挪威沿海和冰岛常常连续几晚阴天，拉普兰内陆也会有阴沉的日子。晚数越多，遇到晴天的机会越大。'] },
      { h: '不同晚数的概率', p: ['这是我们{planner}模型的结果（看到至少一次极光的概率；相邻几晚天气相似，所以概率不是简单相加）：'], ul: ['较难的地点或多云月份（每晚 15%）：1 晚 12%，3 晚 32%，5 晚 48%，7 晚 60%。', '好的冬季目的地（每晚 25%）：1 晚 21%，3 晚 50%，5 晚 68%，7 晚 80%。', '最好的情况：阿比斯库或拉普兰内陆的好时段（每晚 35%）：1 晚 29%，3 晚 64%，5 晚 82%，7 晚 91%。'] },
      { h: '各目的地需要几晚', ul: ['{dest:abisko}和{dest:kiruna}：3 晚就有不错的把握；阿比斯库的小气候很有帮助。', '{dest:rovaniemi}、{dest:levi}和{dest:inari-saariselka}：3-4 晚。12 月比 2、3 月云多。', '{dest:tromso}和{dest:lofoten}：4-5 晚；如果有车往内陆找晴天，3 晚也可以。', '{dest:reikiavik}：5 晚或更多。天气变化非常大。'] },
      { h: '怎么安排这几晚', ul: ['最好住在同一个地方，不要每晚换：会浪费开车和睡觉的时间。', '可以的话，组合两个天气不同的地区（比如挪威沿海和瑞典内陆）：一边阴天，另一边可能是晴的。', '不要每晚都排满固定活动：把预报最好的几晚空出来。', '尽量避开满月那一周：仍然能看到极光，但较弱的会被月光冲淡。'] },
      { h: '计算你的行程', p: ['在{planner}里选择目的地、日期和晚数，就能看到你这趟旅行的概率、全年最佳的几周，以及和其他目的地的比较，使用 NASA 过去 20 年的云量数据。'] },
    ],
    faq: [
      ['住 2 晚能看到极光吗？', '能，运气好的话可以，但在好的冬季目的地，看到至少一次的概率大约在 35-50%。住 3 或 4 晚把握大得多。'],
      ['只有几晚的话，什么时候去最好？', '拉普兰的 2 月和 3 月通常晴夜更多，夜晚依然长而黑。9 月和 10 月也不错，而且没那么冷。'],
    ],
  },
};
export const GUIDES_NOCHES = [N];
