// Guías en francés, italiano, alemán y chino (mismo orden y estructura que tools/guides.mjs).
export const GUIDE_SLUGS_X = {
  epoca: { fr: 'meilleure-periode-aurores-boreales', it: 'periodo-migliore-aurora-boreale', de: 'beste-reisezeit-polarlichter', zh: 'best-time' },
  kp: { fr: 'indice-kp-aurores', it: 'indice-kp-aurora', de: 'kp-index-polarlichter', zh: 'kp-index' },
  foto: { fr: 'photographier-aurores-boreales-smartphone', it: 'fotografare-aurora-boreale-smartphone', de: 'polarlichter-fotografieren-handy', zh: 'phone-photography' },
};

export const GUIDE_INDEX_X = {
  fr: { path: '/fr/guides/', title: 'Guides pour voir les aurores boréales', desc: 'Guides pratiques pour voir les aurores boréales : meilleure période, indice Kp et comment les photographier avec un smartphone.', h1: 'Guides des aurores boréales', lead: 'Ce qu\'il faut savoir avant de partir à leur recherche.', nav: 'Guides', path_: s => `/fr/guides/${s}/` },
  it: { path: '/it/guide/', title: 'Guide per vedere l\'aurora boreale', desc: 'Guide pratiche per vedere l\'aurora boreale: periodo migliore, indice Kp e come fotografarla con lo smartphone.', h1: 'Guide sull\'aurora boreale', lead: 'Quello che devi sapere prima di andare a cercarla.', nav: 'Guide', path_: s => `/it/guide/${s}/` },
  de: { path: '/de/ratgeber/', title: 'Ratgeber: Polarlichter sehen', desc: 'Praktische Ratgeber zu Polarlichtern: beste Reisezeit, Kp-Index und Polarlichter mit dem Handy fotografieren.', h1: 'Polarlicht-Ratgeber', lead: 'Was du wissen solltest, bevor du losziehst.', nav: 'Ratgeber', path_: s => `/de/ratgeber/${s}/` },
  zh: { path: '/zh/guides/', title: '极光观赏指南', desc: '实用极光指南：最佳季节、Kp 指数以及如何用手机拍摄极光。', h1: '极光指南', lead: '出发追极光之前需要知道的事。', nav: '指南', path_: s => `/zh/guides/${s}/` },
};

export const GUIDE_TEXT_X = {
  epoca: {
    fr: {
      title: 'Meilleure période pour voir les aurores boréales : mois, heures et lieux',
      short: 'Meilleure période pour voir les aurores',
      desc: 'Quand voir les aurores boréales : les meilleurs mois, la meilleure heure de la nuit, combien de nuits prévoir et pourquoi l\'équinoxe aide. Guide pratique avec destinations.',
      lead: 'L\'aurore est présente presque chaque nuit dans l\'ovale auroral. La voir dépend de l\'obscurité, des nuages et d\'un peu d\'activité solaire. Ce guide vous aide à choisir le mois, l\'heure et le lieu.',
      sec: [
        { h: 'Les meilleurs mois', p: ['Dans l\'hémisphère nord, la saison va de fin août à début avril. En dehors de cette période, la Laponie, l\'Islande ou le nord de la Norvège n\'ont presque pas de vraie nuit noire.', 'Septembre-octobre et février-mars sont souvent les meilleurs : les nuits sont déjà longues, il fait moins froid qu\'en plein hiver et, autour des équinoxes, la géométrie entre le Soleil et la Terre favorise les orages géomagnétiques. Décembre et janvier ont les nuits les plus longues, mais aussi plus de nuages sur les côtes et un grand froid à l\'intérieur des terres.'] },
        { h: 'La meilleure heure de la nuit', p: ['L\'activité se concentre souvent entre 21 h et 1 h, heure locale, près du minuit magnétique. Mais un pic peut arriver à tout moment : si la prévision est bonne, sortez tôt et restez au moins deux heures.', 'Sur le cadran de 36 heures de notre prévision, les couleurs indiquent les heures les plus favorables et l\'étoile ★ marque la meilleure. Les heures grises correspondent au jour ou au crépuscule. Tournez-le pour voir chaque heure.'] },
        { h: 'Combien de nuits prévoir', p: ['Les nuages sont le principal ennemi. Avec 3 ou 4 nuits dans une bonne destination, les chances d\'avoir au moins une nuit dégagée et active sont élevées. Avec une seule nuit, tout dépend de la chance.', 'Choisissez une base d\'où vous pouvez bouger : parfois 30 à 50 km de route suffisent pour sortir des nuages. La carte de chaleur avec la couche nuages sert exactement à cela.'] },
        { h: 'Où aller', ul: ['Laponie finlandaise : {dest:rovaniemi}, {dest:levi} ou {dest:inari-saariselka}. Intérieur des terres, froid et souvent dégagé.', 'Nord de la Suède : {dest:abisko} est réputé pour son microclimat sec ; {dest:kiruna} est une bonne base.', 'Norvège : {dest:tromso} mêle ville et fjords ; les Lofoten sont spectaculaires mais plus nuageuses.', 'Islande : {dest:reikiavik} sert de base, mais éloignez-vous des lumières de la ville.'] },
        { h: 'La Lune et la pollution lumineuse', p: ['La pleine lune ne cache pas une aurore forte, mais elle efface les plus faibles. Si possible, partez près de la nouvelle lune, et éloignez-vous des lampadaires et des villages : quelques kilomètres changent tout.'] },
      ],
      faq: [
        ['Peut-on voir des aurores en été ?', 'Dans les lieux habituels (Laponie, Islande, nord de la Norvège), pratiquement pas : de mai à début août, il ne fait jamais complètement nuit.'],
        ['Certaines années sont-elles meilleures ?', 'Oui. Le Soleil suit un cycle d\'environ 11 ans. Autour du maximum et dans les années suivantes, les orages forts sont plus fréquents, même si l\'on voit des aurores chaque année aux hautes latitudes.'],
        ['Quel indice Kp faut-il ?', 'Dans le nord de la Scandinavie ou en Islande, un Kp de 2-3 suffit par ciel dégagé. Plus au sud, il en faut beaucoup plus. Notre guide sur l\'indice Kp l\'explique.'],
      ],
    },
    it: {
      title: 'Periodo migliore per vedere l\'aurora boreale: mesi, ore e luoghi',
      short: 'Periodo migliore per l\'aurora',
      desc: 'Quando vedere l\'aurora boreale: i mesi migliori, l\'ora migliore della notte, quante notti servono e perché l\'equinozio aiuta. Guida pratica con destinazioni.',
      lead: 'L\'aurora c\'è quasi ogni notte nell\'ovale aurorale. Vederla dipende dal buio, dalle nuvole e da un po\' di attività solare. Questa guida ti aiuta a scegliere mese, ora e luogo.',
      sec: [
        { h: 'I mesi migliori', p: ['Nell\'emisfero nord la stagione va da fine agosto a inizio aprile. Fuori da questo periodo, in Lapponia, Islanda o nel nord della Norvegia non fa quasi mai buio pesto.', 'Settembre-ottobre e febbraio-marzo sono spesso i migliori: le notti sono già lunghe, fa meno freddo che in pieno inverno e, intorno agli equinozi, la geometria tra Sole e Terra favorisce le tempeste geomagnetiche. Dicembre e gennaio hanno le notti più lunghe, ma anche più nuvole sulle coste e molto freddo nell\'entroterra.'] },
        { h: 'L\'ora migliore della notte', p: ['L\'attività si concentra di solito tra le 21:00 e l\'1:00, ora locale, vicino alla mezzanotte magnetica. Però un\'esplosione può arrivare in qualsiasi momento: se la previsione è buona, esci presto e resta almeno un paio d\'ore.', 'Nel quadrante di 36 ore della nostra previsione i colori indicano le ore migliori e la ★ segna la migliore. Le ore grigie sono giorno o crepuscolo. Ruotalo per vedere ogni ora.'] },
        { h: 'Quante notti servono', p: ['Le nuvole sono il nemico principale. Con 3 o 4 notti in una buona destinazione le probabilità di avere almeno una notte limpida e attiva sono alte. Con una sola notte dipendi molto dalla fortuna.', 'Scegli una base da cui poterti spostare: a volte bastano 30-50 km in auto per uscire dalle nuvole. La mappa di calore con il livello nuvole serve proprio a questo.'] },
        { h: 'Dove andare', ul: ['Lapponia finlandese: {dest:rovaniemi}, {dest:levi} o {dest:inari-saariselka}. Entroterra, freddo e spesso sereno.', 'Nord della Svezia: {dest:abisko} è famosa per il suo microclima secco; {dest:kiruna} è una buona base.', 'Norvegia: {dest:tromso} unisce città e fiordi; le Lofoten sono spettacolari ma più nuvolose.', 'Islanda: {dest:reikiavik} va bene come base, ma allontanati dalle luci della città.'] },
        { h: 'La Luna e l\'inquinamento luminoso', p: ['La luna piena non nasconde un\'aurora forte, ma spegne quelle deboli. Se puoi, scegli date vicine alla luna nuova e allontanati da lampioni e paesi: pochi chilometri fanno una grande differenza.'] },
      ],
      faq: [
        ['Si vede l\'aurora in estate?', 'Nei luoghi classici (Lapponia, Islanda, nord della Norvegia) praticamente no, perché da maggio a inizio agosto non fa mai completamente buio.'],
        ['Ci sono anni migliori di altri?', 'Sì. Il Sole segue un ciclo di circa 11 anni. Intorno al massimo e negli anni successivi ci sono più tempeste forti, anche se alle alte latitudini l\'aurora si vede ogni anno.'],
        ['Che indice Kp serve?', 'Nel nord della Scandinavia o in Islanda basta un Kp 2-3 con cielo sereno. Più a sud serve molto di più. Lo spieghiamo nella guida sull\'indice Kp.'],
      ],
    },
    de: {
      title: 'Beste Reisezeit für Polarlichter: Monate, Uhrzeiten und Orte',
      short: 'Beste Reisezeit für Polarlichter',
      desc: 'Wann man Polarlichter sieht: die besten Monate, die beste Uhrzeit, wie viele Nächte man einplanen sollte und warum die Tagundnachtgleiche hilft. Praxis-Ratgeber mit Reisezielen.',
      lead: 'Polarlichter gibt es im Polarlichtoval fast jede Nacht. Ob du sie siehst, hängt von Dunkelheit, Wolken und etwas Sonnenaktivität ab. Dieser Ratgeber hilft dir, Monat, Uhrzeit und Ort gut zu wählen.',
      sec: [
        { h: 'Die besten Monate', p: ['Auf der Nordhalbkugel dauert die Saison von Ende August bis Anfang April. Außerhalb dieser Zeit wird es in Lappland, Island oder Nordnorwegen kaum richtig dunkel.', 'September-Oktober und Februar-März sind oft am besten: Die Nächte sind schon lang, es ist weniger kalt als im Hochwinter, und rund um die Tagundnachtgleichen begünstigt die Stellung von Sonne und Erde geomagnetische Stürme. Dezember und Januar haben die längsten Nächte, an vielen Küsten aber auch mehr Wolken und im Landesinneren große Kälte.'] },
        { h: 'Die beste Uhrzeit', p: ['Die Aktivität ist meist zwischen 21 und 1 Uhr Ortszeit am stärksten, nahe der magnetischen Mitternacht. Ein Ausbruch kann aber jederzeit kommen: Wenn die Vorhersage gut ist, geh früh raus und bleib mindestens ein paar Stunden.', 'Auf der 36-Stunden-Uhr unserer Vorhersage zeigen die Farben, welche Stunden die besten Chancen haben, und der ★ markiert die beste. Graue Stunden sind Tag oder Dämmerung. Dreh sie, um jede Stunde zu sehen.'] },
        { h: 'Wie viele Nächte du brauchst', p: ['Wolken sind der Hauptgegner. Mit 3 oder 4 Nächten an einem guten Ort ist die Chance auf mindestens eine klare, aktive Nacht hoch. Mit nur einer Nacht brauchst du viel Glück.', 'Wähle eine Unterkunft, von der aus du mobil bist: Manchmal reichen 30-50 km Fahrt, um unter den Wolken herauszukommen. Genau dafür ist die Heatmap mit der Wolkenebene da.'] },
        { h: 'Wohin', ul: ['Finnisch-Lappland: {dest:rovaniemi}, {dest:levi} oder {dest:inari-saariselka}. Binnenland, kalt und oft klar.', 'Nordschweden: {dest:abisko} ist für sein trockenes Mikroklima bekannt; {dest:kiruna} ist ein guter Ausgangspunkt.', 'Norwegen: {dest:tromso} verbindet Stadt und Fjorde; die Lofoten sind spektakulär, aber wolkiger.', 'Island: {dest:reikiavik} eignet sich als Ausgangspunkt, aber fahr weg von den Lichtern der Stadt.'] },
        { h: 'Mond und Lichtverschmutzung', p: ['Ein Vollmond verdeckt kein starkes Polarlicht, lässt schwache aber verblassen. Wenn du wählen kannst, reise um Neumond und entferne dich von Straßenlaternen und Orten: Schon wenige Kilometer machen viel aus.'] },
      ],
      faq: [
        ['Kann man im Sommer Polarlichter sehen?', 'An den üblichen Orten (Lappland, Island, Nordnorwegen) praktisch nicht, weil es von Mai bis Anfang August nie ganz dunkel wird.'],
        ['Gibt es bessere Jahre?', 'Ja. Die Sonne folgt einem etwa 11-jährigen Zyklus. Um das Maximum und in den Jahren danach gibt es mehr starke Stürme, in hohen Breiten sieht man Polarlichter aber jedes Jahr.'],
        ['Welchen Kp-Index brauche ich?', 'In Nordskandinavien oder Island reicht bei klarem Himmel Kp 2-3. Weiter südlich braucht es deutlich mehr. Das erklärt unser Kp-Ratgeber.'],
      ],
    },
    zh: {
      title: '看极光的最佳时间：月份、时段和地点',
      short: '看极光的最佳时间',
      desc: '什么时候看北极光：最佳月份、夜里最佳时段、需要安排几晚，以及为什么春分秋分前后更容易看到。附目的地的实用指南。',
      lead: '极光几乎每晚都出现在极光椭圆带里。能不能看到，取决于天黑程度、云量和一点太阳活动。本指南帮你选好月份、时间和地点。',
      sec: [
        { h: '最佳月份', p: ['在北半球，极光季从 8 月底持续到 4 月初。在这段时间之外，拉普兰、冰岛或挪威北部几乎没有真正的黑夜。', '9-10 月和 2-3 月往往最好：夜晚已经够长，没有隆冬那么冷，而且在春分、秋分前后，太阳与地球的几何关系更有利于地磁暴。12 月和 1 月夜最长，但很多沿海地区云更多，内陆则非常寒冷。'] },
        { h: '夜里的最佳时段', p: ['活动通常集中在当地时间 21:00 到次日 1:00 之间，接近磁午夜。不过爆发可能随时出现：如果预报不错，早点出门，至少待上两个小时。', '在我们预报的 36 小时圆盘上，颜色显示哪些小时机会最大，★ 标出最佳时刻。灰色表示白天或暮光。转动圆盘即可查看每个小时。'] },
        { h: '需要安排几晚', p: ['云是最大的敌人。在好的目的地待 3 到 4 晚，至少遇到一个晴朗且有活动的夜晚的机会很高。只待一晚则很看运气。', '选一个方便移动的住处：有时开车 30-50 公里就能离开云层。带云层图层的热力图正是为此设计的。'] },
        { h: '去哪里', ul: ['芬兰拉普兰：{dest:rovaniemi}、{dest:levi} 或 {dest:inari-saariselka}。内陆、寒冷，常常晴朗。', '瑞典北部：{dest:abisko} 以干燥的小气候闻名；{dest:kiruna} 是不错的落脚点。', '挪威：{dest:tromso} 兼有城市和峡湾；罗弗敦群岛风景壮观但云较多。', '冰岛：{dest:reikiavik} 可作为落脚点，但要开车远离城市灯光。'] },
        { h: '月亮和光污染', p: ['满月不会遮住强极光，但会冲淡较弱的极光。如果可以选择，尽量安排在新月前后，并远离路灯和城镇：几公里的差别就很大。'] },
      ],
      faq: [
        ['夏天能看到极光吗？', '在常见地点（拉普兰、冰岛、挪威北部）基本不能，因为 5 月到 8 月初天不会完全黑。'],
        ['有些年份更好吗？', '是的。太阳大约有 11 年的周期。在极大期前后几年强磁暴更多，不过在高纬度地区每年都能看到极光。'],
        ['需要多少 Kp 指数？', '在斯堪的纳维亚北部或冰岛，天空晴朗时 Kp 2-3 就够了。更南的地方需要高得多。我们的 Kp 指数指南有详细说明。'],
      ],
    },
  },
  kp: {
    fr: {
      title: 'Indice Kp : ce que c\'est et quel Kp il faut pour voir les aurores',
      short: 'L\'indice Kp expliqué',
      desc: 'Ce qu\'est l\'indice Kp, comment le lire et quelle valeur il faut pour voir les aurores en Laponie, en Islande, en Norvège ou plus au sud. Avec Bz, vent solaire et Hp30.',
      lead: 'L\'indice Kp est le chiffre que tout le monde regarde pour chasser les aurores, mais ce n\'est pas le seul. Voici comment le lire simplement et quelles autres données aident.',
      sec: [
        { h: 'Ce que mesure le Kp', p: ['Le Kp résume, de 0 à 9, à quel point le champ magnétique terrestre est perturbé sur des périodes de 3 heures. Plus il est élevé, plus l\'ovale auroral est grand et brillant, et plus l\'aurore descend vers le sud.', 'C\'est un indice planétaire, calculé avec un retard. C\'est pourquoi nous utilisons aussi le Kp estimé minute par minute de la NOAA et le Hp30 du GFZ de Potsdam, mis à jour toutes les demi-heures.'] },
        { h: 'Quel Kp selon l\'endroit', ul: ['Kp 1-3 : suffisant dans le nord de la Laponie, à Tromsø, Abisko ou en Islande par ciel dégagé.', 'Kp 4-5 : l\'aurore est visible dans le sud de la Finlande et de la Suède, en Écosse et parfois au ras de l\'horizon nord dans le nord de l\'Allemagne.', 'Kp 6-7 : orage fort, visible dans une bonne partie de l\'Europe centrale.', 'Kp 8-9 : orage extrême, rare, visible très au sud, parfois jusqu\'en France.'] },
        { h: 'Au-delà du Kp : Bz et vent solaire', p: ['Le Bz est l\'orientation du champ magnétique transporté par le vent solaire. Quand il reste négatif (vers le sud) un moment, l\'énergie entre mieux dans la magnétosphère et l\'aurore s\'active. Un vent solaire rapide (plus de 500 km/s) et dense aide aussi.', 'Le panneau météo spatiale de chaque destination affiche le Bz des 30 dernières minutes, la vitesse et la densité.'] },
        { h: 'Pourquoi un Kp élevé ne suffit pas', p: ['Sous des nuages bas, vous ne verrez rien même pendant un orage, ni en plein jour. Notre probabilité combine activité, obscurité, nuages et Lune pour que vous n\'ayez pas à faire le calcul.'] },
      ],
      faq: [
        ['Qu\'est-ce qu\'OVATION ?', 'C\'est un modèle de la NOAA qui estime, pour la demi-heure suivante, la probabilité d\'aurore en chaque point du globe à partir du vent solaire mesuré en temps réel.'],
        ['Avec quelle avance peut-on prévoir le Kp ?', 'Les prévisions à 1-3 jours dépendent de ce que le Soleil a déjà éjecté. Elles donnent une tendance ; la partie fiable concerne les prochaines heures.'],
      ],
    },
    it: {
      title: 'Indice Kp: cos\'è e che Kp serve per vedere l\'aurora',
      short: 'L\'indice Kp spiegato',
      desc: 'Cos\'è l\'indice Kp, come leggerlo e che valore serve per vedere l\'aurora in Lapponia, Islanda, Norvegia o più a sud. Con Bz, vento solare e Hp30.',
      lead: 'L\'indice Kp è il numero che tutti guardano a caccia di aurore, ma non è l\'unico. Ecco come leggerlo senza complicarsi la vita e quali altri dati aiutano.',
      sec: [
        { h: 'Cosa misura il Kp', p: ['Il Kp riassume da 0 a 9 quanto è disturbato il campo magnetico terrestre in periodi di 3 ore. Più è alto, più l\'ovale aurorale è grande e luminoso e più a sud arriva l\'aurora.', 'È un indice planetario e si calcola in ritardo. Per questo usiamo anche il Kp stimato minuto per minuto della NOAA e l\'Hp30 del GFZ di Potsdam, aggiornato ogni mezz\'ora.'] },
        { h: 'Che Kp serve in base a dove sei', ul: ['Kp 1-3: basta nel nord della Lapponia, a Tromsø, Abisko o in Islanda con cielo sereno.', 'Kp 4-5: l\'aurora si vede nel sud di Finlandia e Svezia, in Scozia e a volte bassa sull\'orizzonte nord nella Germania settentrionale.', 'Kp 6-7: tempesta forte, visibile in buona parte dell\'Europa centrale.', 'Kp 8-9: tempesta estrema, rara, visibile molto a sud, a volte anche in Italia.'] },
        { h: 'Oltre il Kp: Bz e vento solare', p: ['Il Bz è la direzione del campo magnetico portato dal vento solare. Quando resta negativo (verso sud) per un po\', l\'energia entra meglio nella magnetosfera e l\'aurora si attiva. Aiuta anche un vento solare veloce (oltre 500 km/s) e denso.', 'Il pannello meteo spaziale di ogni destinazione mostra il Bz degli ultimi 30 minuti, la velocità e la densità.'] },
        { h: 'Perché un Kp alto non basta', p: ['Con nuvole basse non vedrai nulla anche durante una tempesta, e nemmeno di giorno. La nostra probabilità combina attività, buio, nuvole e Luna, così non devi fare il calcolo tu.'] },
      ],
      faq: [
        ['Cos\'è OVATION?', 'È un modello della NOAA che stima, per la mezz\'ora successiva, la probabilità di aurora in ogni punto del pianeta partendo dal vento solare misurato in tempo reale.'],
        ['Con quanto anticipo si può prevedere il Kp?', 'Le previsioni a 1-3 giorni dipendono da ciò che il Sole ha già espulso. Sono indicative; la parte affidabile riguarda le prossime ore.'],
      ],
    },
    de: {
      title: 'Kp-Index erklärt: Welchen Kp brauchst du für Polarlichter?',
      short: 'Der Kp-Index erklärt',
      desc: 'Was der Kp-Index ist, wie man ihn liest und welchen Wert man für Polarlichter in Lappland, Island, Norwegen oder weiter südlich braucht. Mit Bz, Sonnenwind und Hp30.',
      lead: 'Der Kp-Index ist die Zahl, auf die alle bei der Polarlichtjagd schauen, aber nicht die einzige. So liest du ihn ohne Kopfzerbrechen, und diese Daten helfen außerdem.',
      sec: [
        { h: 'Was der Kp misst', p: ['Der Kp fasst von 0 bis 9 zusammen, wie stark das Erdmagnetfeld in 3-Stunden-Zeiträumen gestört ist. Je höher er ist, desto größer und heller ist das Polarlichtoval und desto weiter südlich reicht das Polarlicht.', 'Er ist ein planetarer Index und wird mit Verzögerung berechnet. Deshalb nutzen wir auch den minütlich geschätzten Kp der NOAA und den Hp30 des GFZ Potsdam, der alle halbe Stunde aktualisiert wird.'] },
        { h: 'Welcher Kp je nach Ort', ul: ['Kp 1-3: reicht im Norden Lapplands, in Tromsø, Abisko oder Island bei klarem Himmel.', 'Kp 4-5: Polarlichter in Südfinnland und Südschweden, in Schottland und manchmal tief am Nordhorizont in Norddeutschland.', 'Kp 6-7: starker Sturm, in weiten Teilen Mitteleuropas sichtbar, auch in Deutschland.', 'Kp 8-9: extremer Sturm; selten und sehr weit südlich sichtbar.'] },
        { h: 'Mehr als Kp: Bz und Sonnenwind', p: ['Bz ist die Richtung des Magnetfelds im Sonnenwind. Bleibt er eine Weile negativ (nach Süden), gelangt mehr Energie in die Magnetosphäre und das Polarlicht wird aktiv. Ein schneller (über 500 km/s) und dichter Sonnenwind hilft ebenfalls.', 'Das Weltraumwetter-Panel jedes Reiseziels zeigt Bz der letzten 30 Minuten, Geschwindigkeit und Dichte.'] },
        { h: 'Warum ein hoher Kp nicht reicht', p: ['Unter tiefen Wolken siehst du selbst bei einem Sturm nichts, und tagsüber auch nicht. Unsere Wahrscheinlichkeit kombiniert Aktivität, Dunkelheit, Wolken und Mond, damit du nicht selbst rechnen musst.'] },
      ],
      faq: [
        ['Was ist OVATION?', 'Ein Modell der NOAA, das für die nächste halbe Stunde die Polarlichtwahrscheinlichkeit an jedem Punkt der Erde aus dem in Echtzeit gemessenen Sonnenwind schätzt.'],
        ['Wie weit im Voraus lässt sich der Kp vorhersagen?', 'Vorhersagen für 1-3 Tage hängen davon ab, was die Sonne bereits ausgestoßen hat. Sie sind eine Orientierung; verlässlich sind die nächsten Stunden.'],
      ],
    },
    zh: {
      title: 'Kp 指数详解：看极光需要多少 Kp',
      short: 'Kp 指数详解',
      desc: 'Kp 指数是什么、怎么看，以及在拉普兰、冰岛、挪威或更南的地方看极光需要多少 Kp。附 Bz、太阳风和 Hp30 说明。',
      lead: 'Kp 指数是追极光时大家最常看的数字，但不是唯一的。这里教你简单读懂它，以及还有哪些数据有帮助。',
      sec: [
        { h: 'Kp 衡量什么', p: ['Kp 用 0 到 9 概括每 3 小时内地球磁场的扰动程度。数值越高，极光椭圆带越大越亮，极光也会出现在越南的地方。', '它是全球性指数，计算会有延迟。因此我们还使用 NOAA 每分钟估算的 Kp 和德国波茨坦 GFZ 每半小时更新的 Hp30。'] },
        { h: '不同地点需要的 Kp', ul: ['Kp 1-3：在拉普兰北部、特罗姆瑟、阿比斯库或冰岛，天空晴朗就够了。', 'Kp 4-5：芬兰和瑞典南部、苏格兰可见，德国北部有时在北方地平线附近可见。', 'Kp 6-7：强磁暴，中欧大部分地区可能看到。', 'Kp 8-9：极端磁暴，很少见，可在很南的地方看到。'] },
        { h: 'Kp 之外：Bz 和太阳风', p: ['Bz 是太阳风携带的磁场方向。当它持续为负值（朝南）一段时间，能量更容易进入磁层，极光就会活跃。速度快（超过 500 km/s）且密度高的太阳风也有帮助。', '每个目的地的空间天气面板都会显示最近 30 分钟的 Bz、速度和密度。'] },
        { h: '为什么 Kp 高还不够', p: ['低云之下即使有磁暴也什么都看不到，白天也看不到。我们的概率综合了活动、天黑程度、云量和月亮，省得你自己计算。'] },
      ],
      faq: [
        ['OVATION 是什么？', '这是 NOAA 的一个模型，根据实时测量的太阳风，估算未来半小时内全球每个地点出现极光的概率。'],
        ['Kp 能提前多久预报？', '1-3 天的预报取决于太阳已经喷发了什么，仅供参考；可靠的是接下来几个小时。'],
      ],
    },
  },
  foto: {
    fr: {
      title: 'Photographier les aurores boréales avec un smartphone : les réglages qui marchent',
      short: 'Photographier les aurores au smartphone',
      desc: 'Réglages pour photographier les aurores boréales avec un smartphone (iPhone et Android) : mode nuit, pose, ISO, mise au point et trépied. Astuces pour des photos nettes.',
      lead: 'Les smartphones récents prennent de très belles photos d\'aurores, parfois plus visibles qu\'à l\'œil nu. La clé : la stabilité et laisser le capteur recueillir la lumière pendant plusieurs secondes.',
      sec: [
        { h: 'Les bases', ul: ['Utilisez un petit trépied ou posez le téléphone sur un support stable. Le moindre mouvement gâche la photo.', 'Coupez le flash et nettoyez l\'objectif : le froid et les doigts l\'embuent.', 'Utilisez le retardateur de 3 secondes pour ne pas bouger en appuyant.', 'Baissez la luminosité de l\'écran et, si possible, utilisez une frontale à lumière rouge pour garder votre vision nocturne.'] },
        { h: 'iPhone', p: ['Le mode Nuit s\'active tout seul quand il fait sombre. Touchez l\'icône de la lune et poussez la durée au maximum (sur trépied, jusqu\'à 10-30 secondes). Désactivez Live Photo pour plus de netteté.'] },
        { h: 'Android', p: ['Cherchez le mode Nuit ou le mode Pro/Manuel. En Pro, essayez pour commencer : ISO 800-1600, pose de 5 à 10 secondes et mise au point manuelle sur l\'infini. Si l\'aurore bouge vite, descendez à 2-4 secondes et montez l\'ISO.'] },
        { h: 'Réglages Android pas à pas : Samsung, Pixel et Xiaomi', ul: ['Samsung Galaxy : ouvrez Appareil photo, touchez Plus puis Pro. Réglez ISO 800-1600, vitesse 10" (ou 4" si l\'aurore bouge vite), mise au point manuelle (MF) poussée vers l\'icône montagne et balance des blancs à 3500-4000 K. Dans les réglages, vous pouvez activer les copies RAW pour les retoucher ensuite.', 'Google Pixel : utilisez Vision de nuit avec le téléphone sur trépied. S\'il est immobile, il passe en mode astrophotographie et pose jusqu\'à plusieurs minutes : idéal pour les aurores calmes. Si elles bougent beaucoup, réduisez le temps avec le curseur.', 'Xiaomi, Redmi et POCO : mode Pro (dans Plus). ISO 800-1600, obturateur de 8 à 10 secondes, mise au point manuelle sur l\'infini et balance des blancs à 3500-4000 K. Sans trépied, le mode Nuit fonctionne aussi.', 'OnePlus, Oppo, Motorola et autres : cherchez le mode Pro, Manuel ou Expert et utilisez les mêmes valeurs.', 'Sur tout Android : désactivez l\'IA de scène ou l\'optimiseur, le HDR et le flash, et utilisez le retardateur de 2-3 secondes.'] },
        { h: 'Composition', p: ['Ajoutez un premier plan : un arbre, une cabane, une montagne ou une personne immobile. Cela donne l\'échelle et rend la photo bien plus belle. Consultez la section des meilleurs spots de chaque destination pour trouver un bon horizon nord.'] },
        { h: 'Si rien n\'apparaît', p: ['L\'aurore est peut-être très faible ou il y a des nuages fins. Faites une photo test vers le nord : le capteur voit le vert avant vos yeux. S\'il y a des nuages, regardez la carte de chaleur avec la couche nuages et déplacez-vous vers les zones dégagées.'] },
      ],
      faq: [
        ['Pourquoi la photo est-elle plus verte que la réalité ?', 'Le capteur accumule la lumière pendant des secondes et il est plus sensible aux couleurs que l\'œil la nuit. À l\'œil nu, les aurores faibles paraissent grisâtres.'],
        ['Peut-on filmer ?', 'Seulement si l\'aurore est très brillante. Pour une aurore normale, un time-lapse sur trépied fonctionne mieux.'],
      ],
    },
    it: {
      title: 'Come fotografare l\'aurora boreale con lo smartphone: impostazioni che funzionano',
      short: 'Fotografare l\'aurora con lo smartphone',
      desc: 'Impostazioni per fotografare l\'aurora boreale con lo smartphone (iPhone e Android): modalità notte, esposizione, ISO, messa a fuoco e treppiede. Trucchi per foto nitide.',
      lead: 'Gli smartphone di oggi fanno foto all\'aurora molto belle, a volte più visibili che a occhio nudo. La chiave è la stabilità e lasciare che il sensore raccolga luce per diversi secondi.',
      sec: [
        { h: 'Le basi', ul: ['Usa un piccolo treppiede o appoggia il telefono su qualcosa di stabile. Qualsiasi movimento rovina la foto.', 'Spegni il flash e pulisci l\'obiettivo: freddo e dita lo appannano.', 'Usa l\'autoscatto di 3 secondi per non muovere il telefono quando tocchi.', 'Abbassa la luminosità dello schermo e, se puoi, usa una frontale a luce rossa per non perdere la visione notturna.'] },
        { h: 'iPhone', p: ['La modalità Notte si attiva da sola con poca luce. Tocca l\'icona della luna e porta il tempo al massimo (su treppiede arriva a 10-30 secondi). Disattiva Live Photo per più nitidezza.'] },
        { h: 'Android', p: ['Cerca la modalità Notte o Pro/Manuale. In Pro prova come punto di partenza: ISO 800-1600, esposizione da 5 a 10 secondi e messa a fuoco manuale all\'infinito. Se l\'aurora si muove veloce, scendi a 2-4 secondi e alza gli ISO.'] },
        { h: 'Impostazioni Android passo per passo: Samsung, Pixel e Xiaomi', ul: ['Samsung Galaxy: apri Fotocamera, tocca Altro e scegli Pro. Imposta ISO 800-1600, tempo 10" (o 4" se l\'aurora si muove veloce), messa a fuoco manuale (MF) verso l\'icona della montagna e bilanciamento del bianco a 3500-4000 K. Nelle impostazioni puoi attivare le copie RAW per modificarle dopo.', 'Google Pixel: usa Visione notturna con il telefono sul treppiede. Quando è fermo passa alla modalità astrofotografia ed espone fino a diversi minuti: perfetto con aurore tranquille. Se si muovono molto, riduci il tempo con il cursore.', 'Xiaomi, Redmi e POCO: modalità Pro (in Altro). ISO 800-1600, otturatore da 8 a 10 secondi, messa a fuoco manuale all\'infinito e bilanciamento del bianco a 3500-4000 K. Senza treppiede va bene anche la modalità Notte.', 'OnePlus, Oppo, Motorola e altri: cerca la modalità Pro, Manuale o Esperto e usa gli stessi valori.', 'Su qualsiasi Android: disattiva l\'IA di scena o l\'ottimizzatore, l\'HDR e il flash, e usa l\'autoscatto di 2-3 secondi.'] },
        { h: 'Composizione', p: ['Inserisci qualcosa in primo piano: un albero, una baita, una montagna o una persona ferma. Dà la scala e rende la foto molto più bella. Guarda la sezione dei migliori posti di ogni destinazione per trovare un buon orizzonte a nord.'] },
        { h: 'Se non si vede niente', p: ['Forse l\'aurora è molto debole o ci sono nuvole sottili. Scatta una foto di prova verso nord: il sensore vede il verde prima dei tuoi occhi. Se è nuvoloso, guarda la mappa di calore con il livello nuvole e spostati verso le zone serene.'] },
      ],
      faq: [
        ['Perché in foto è più verde che dal vivo?', 'Il sensore accumula luce per secondi ed è più sensibile ai colori dell\'occhio di notte. A occhio nudo le aurore deboli sembrano grigiastre.'],
        ['Si può fare un video?', 'Solo se l\'aurora è molto luminosa. Per un\'aurora normale funziona meglio un time-lapse con treppiede.'],
      ],
    },
    de: {
      title: 'Polarlichter mit dem Handy fotografieren: Einstellungen, die funktionieren',
      short: 'Polarlichter mit dem Handy fotografieren',
      desc: 'Einstellungen, um Polarlichter mit dem Handy (iPhone und Android) zu fotografieren: Nachtmodus, Belichtung, ISO, Fokus und Stativ. Tipps für scharfe Bilder.',
      lead: 'Aktuelle Handys machen sehr ordentliche Polarlichtfotos, oft sieht man auf dem Bild mehr als mit bloßem Auge. Entscheidend sind Stabilität und ein paar Sekunden Belichtung.',
      sec: [
        { h: 'Die Grundlagen', ul: ['Nutze ein kleines Stativ oder lege das Handy auf etwas Festes. Jede Bewegung ruiniert das Bild.', 'Blitz aus und Linse sauber machen: Kälte und Finger lassen sie beschlagen.', 'Verwende den 3-Sekunden-Selbstauslöser, damit nichts wackelt.', 'Dreh die Bildschirmhelligkeit herunter und nutze, wenn möglich, eine Stirnlampe mit Rotlicht, um deine Nachtsicht zu behalten.'] },
        { h: 'iPhone', p: ['Der Nachtmodus schaltet sich bei wenig Licht selbst ein. Tippe auf das Mondsymbol und stell die Zeit auf das Maximum (auf dem Stativ bis zu 10-30 Sekunden). Live Photo ausschalten bringt mehr Schärfe.'] },
        { h: 'Android', p: ['Suche den Nachtmodus oder den Pro-/Manuell-Modus. Im Pro-Modus als Startpunkt: ISO 800-1600, 5 bis 10 Sekunden Belichtung und manueller Fokus auf unendlich. Bewegt sich das Polarlicht schnell, geh auf 2-4 Sekunden und erhöhe die ISO.'] },
        { h: 'Android-Einstellungen Schritt für Schritt: Samsung, Pixel und Xiaomi', ul: ['Samsung Galaxy: Kamera öffnen, auf Mehr tippen und Pro wählen. ISO 800-1600, Verschlusszeit 10" (oder 4", wenn sich das Polarlicht schnell bewegt), manueller Fokus (MF) bis zum Bergsymbol und Weißabgleich 3500-4000 K. In den Kameraeinstellungen kannst du RAW-Kopien zum späteren Bearbeiten aktivieren.', 'Google Pixel: Nachtsicht mit dem Handy auf einem Stativ nutzen. Erkennt es, dass es stillsteht, wechselt es in den Astrofotografie-Modus und belichtet bis zu mehrere Minuten: ideal bei ruhigen Polarlichtern. Bewegen sie sich stark, verkürze die Zeit mit dem Regler.', 'Xiaomi, Redmi und POCO: Pro-Modus (unter Mehr). ISO 800-1600, Verschluss 8 bis 10 Sekunden, manueller Fokus auf unendlich und Weißabgleich 3500-4000 K. Ohne Stativ funktioniert auch der Nachtmodus.', 'OnePlus, Oppo, Motorola und andere: Such den Pro-, Manuell- oder Experten-Modus und nimm dieselben Werte.', 'Bei jedem Android: Szenen-KI bzw. Szenenoptimierer, HDR und Blitz ausschalten und den 2-3-Sekunden-Timer nutzen.'] },
        { h: 'Bildgestaltung', p: ['Nimm etwas in den Vordergrund: einen Baum, eine Hütte, einen Berg oder eine still stehende Person. Das gibt Größenverhältnis und macht das Foto viel eindrucksvoller. In der Liste der besten Spots jedes Reiseziels findest du Orte mit freiem Blick nach Norden.'] },
        { h: 'Wenn nichts zu sehen ist', p: ['Vielleicht ist das Polarlicht sehr schwach oder es gibt dünne Wolken. Mach ein Testfoto nach Norden: Der Sensor sieht Grün früher als deine Augen. Ist es bewölkt, schau auf die Heatmap mit der Wolkenebene und fahr in klarere Gebiete.'] },
      ],
      faq: [
        ['Warum ist das Foto grüner als in echt?', 'Der Sensor sammelt sekundenlang Licht und ist nachts farbempfindlicher als das Auge. Schwache Polarlichter wirken mit bloßem Auge gräulich.'],
        ['Kann ich filmen?', 'Nur wenn das Polarlicht sehr hell ist. Für normale Polarlichter ist ein Zeitraffer mit Stativ besser.'],
      ],
    },
    zh: {
      title: '如何用手机拍极光：真正有用的设置',
      short: '用手机拍极光',
      desc: '用手机（iPhone 和安卓）拍摄北极光的设置：夜景模式、曝光时间、ISO、对焦和三脚架。拍出清晰照片的技巧。',
      lead: '现在的手机能拍出相当不错的极光照片，有时照片里的极光比肉眼看到的更明显。关键是保持稳定，让传感器收集几秒钟的光。',
      sec: [
        { h: '基础要点', ul: ['使用小三脚架，或把手机放在稳固的地方。任何晃动都会毁掉照片。', '关闭闪光灯并擦干净镜头：寒冷和手指会让它起雾。', '使用 3 秒定时，避免按快门时手机晃动。', '调低屏幕亮度，如果可以，使用红光头灯以保持夜视能力。'] },
        { h: 'iPhone', p: ['光线不足时夜间模式会自动开启。点击月亮图标，把时间拉到最长（用三脚架可达 10-30 秒）。关闭实况照片可以更清晰。'] },
        { h: '安卓', p: ['找到夜景模式或专业/手动模式。在专业模式中可以先试：ISO 800-1600，曝光 5 到 10 秒，手动对焦到无穷远。如果极光移动很快，降到 2-4 秒并提高 ISO。'] },
        { h: '安卓分步设置：三星、Pixel 和小米', ul: ['三星 Galaxy：打开相机，点“更多”，选择“专业”。设置 ISO 800-1600，快门 10 秒（极光移动快时用 4 秒），手动对焦（MF）推到山的图标，白平衡 3500-4000 K。可在相机设置中开启 RAW 副本，方便之后修图。', 'Google Pixel：把手机放在三脚架上使用“夜视”。检测到手机静止时会切换到天文摄影模式，曝光可达数分钟，适合平稳的极光。极光变化快时，用滑块缩短时间。', '小米、红米和 POCO：“更多”里的专业模式。ISO 800-1600，快门 8 到 10 秒，手动对焦到无穷远，白平衡 3500-4000 K。没有三脚架时，夜景模式也可以。', '一加、OPPO、摩托罗拉等：找到专业、手动或大师模式，用同样的数值。', '所有安卓手机：关闭场景 AI/场景优化、HDR 和闪光灯，并使用 2-3 秒定时。'] },
        { h: '构图', p: ['在前景加入一些东西：一棵树、一座小屋、一座山或一个静止的人。这样有尺度感，照片会好看很多。可以查看每个目的地的最佳观测点，找北方视野开阔的地方。'] },
        { h: '如果什么都拍不到', p: ['可能极光很弱，或者有薄云。朝北拍一张测试照：传感器会比你的眼睛更早看到绿色。如果有云，查看带云层图层的热力图，往晴朗的区域移动。'] },
      ],
      faq: [
        ['为什么照片比现实更绿？', '传感器会累积几秒钟的光，而且夜里比人眼对颜色更敏感。弱极光用肉眼看是灰白色的。'],
        ['可以拍视频吗？', '只有极光很亮时才行。普通极光用三脚架拍延时摄影效果更好。'],
      ],
    },
  },
};
