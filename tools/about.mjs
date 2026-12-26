// Página "Sobre nosotros" + aviso legal. Datos del titular en tools/site.json (owner, contact, nif).
export const ABOUT = {
  es: {
    path: '/sobre-nosotros/', nav: 'Sobre nosotros', title: 'Sobre NowAurora y aviso legal', h1: 'Sobre NowAurora',
    desc: 'Quién está detrás de NowAurora, por qué existe y cómo contactar. Aviso legal del sitio.',
    p: o => [
      `NowAurora la ha creado ${o}. Me dedico a viajar, y en los viajes al norte la pregunta que más se repite cada noche es la misma: «¿veremos auroras?».`,
      'Hice esta web para responderla. Junta en un solo sitio la actividad solar en tiempo real, las previsiones de nubes, la oscuridad y la Luna, y lo convierte en una probabilidad hora a hora para cualquier lugar, con los mejores sitios de cada destino y avisos al móvil.',
      'Es gratuita y no pide registro. Si tienes una sugerencia, un sitio que recomendar o ves algún error, usa el buzón de la web o escríbeme.',
    ],
    legalH: 'Aviso legal', owner: 'Titular', contact: 'Contacto', nif: 'NIF',
    legal: 'Las probabilidades son estimaciones orientativas a partir de datos públicos y no garantizan que se vea una aurora. Comprueba siempre el estado de las carreteras y la seguridad antes de salir. Los datos de cada fuente pertenecen a sus autores y se usan según sus licencias, indicadas en el apartado de fuentes al final de cada página.',
  },
  en: {
    path: '/en/about/', nav: 'About', title: 'About NowAurora and legal notice', h1: 'About NowAurora',
    desc: 'Who is behind NowAurora, why it exists and how to get in touch. Legal notice.',
    p: o => [
      `NowAurora was created by ${o}. I travel for a living, and on trips up north the question everyone asks each night is the same: "will we see the northern lights?".`,
      'I built this site to answer it. It brings together real-time solar activity, cloud forecasts, darkness and the Moon, and turns them into an hour-by-hour chance for any place, with the best spots at each destination and phone alerts.',
      'It is free and needs no sign-up. If you have a suggestion, a spot to recommend or you find a mistake, use the suggestion box or write to me.',
    ],
    legalH: 'Legal notice', owner: 'Owner', contact: 'Contact', nif: 'Tax ID (NIF)',
    legal: 'The percentages are estimates based on public data and do not guarantee that you will see an aurora. Always check road conditions and safety before heading out. Each data source belongs to its authors and is used under its licence, listed in the sources section at the bottom of each page.',
  },
  fr: {
    path: '/fr/a-propos/', nav: 'À propos', title: 'À propos de NowAurora et mentions légales', h1: 'À propos de NowAurora',
    desc: 'Qui est derrière NowAurora, pourquoi ce site existe et comment nous contacter. Mentions légales.',
    p: o => [
      `NowAurora a été créé par ${o}. Je voyage pour mon travail, et lors des voyages dans le Nord, la question qui revient chaque soir est toujours la même : « verra-t-on des aurores ? ».`,
      'J\'ai créé ce site pour y répondre. Il réunit l\'activité solaire en temps réel, les prévisions de nuages, l\'obscurité et la Lune, et en tire une probabilité heure par heure pour n\'importe quel lieu, avec les meilleurs endroits de chaque destination et des alertes sur le téléphone.',
      'Il est gratuit et sans inscription. Pour une suggestion, un endroit à recommander ou une erreur, utilisez la boîte à idées du site ou écrivez-moi.',
    ],
    legalH: 'Mentions légales', owner: 'Responsable', contact: 'Contact', nif: 'NIF',
    legal: 'Les pourcentages sont des estimations à partir de données publiques et ne garantissent pas de voir une aurore. Vérifiez toujours l\'état des routes et la sécurité avant de partir. Les données de chaque source appartiennent à leurs auteurs et sont utilisées selon leurs licences, indiquées dans la section des sources en bas de chaque page.',
  },
  it: {
    path: '/it/chi-siamo/', nav: 'Chi siamo', title: 'Chi siamo e note legali di NowAurora', h1: 'Chi c\'è dietro NowAurora',
    desc: 'Chi c\'è dietro NowAurora, perché esiste e come contattarci. Note legali.',
    p: o => [
      `NowAurora è stato creato da ${o}. Viaggio per lavoro, e nei viaggi al nord la domanda che si ripete ogni sera è sempre la stessa: «vedremo l'aurora?».`,
      'Ho creato questo sito per rispondere. Riunisce l\'attività solare in tempo reale, le previsioni delle nuvole, il buio e la Luna, e li trasforma in una probabilità ora per ora per qualsiasi luogo, con i posti migliori di ogni destinazione e avvisi sul telefono.',
      'È gratuito e non richiede registrazione. Per un suggerimento, un posto da consigliare o un errore, usa la casella dei suggerimenti o scrivimi.',
    ],
    legalH: 'Note legali', owner: 'Titolare', contact: 'Contatti', nif: 'NIF',
    legal: 'Le percentuali sono stime basate su dati pubblici e non garantiscono di vedere l\'aurora. Controlla sempre lo stato delle strade e la sicurezza prima di uscire. I dati di ogni fonte appartengono ai rispettivi autori e sono usati secondo le loro licenze, indicate nella sezione delle fonti in fondo a ogni pagina.',
  },
  de: {
    path: '/de/ueber-uns/', nav: 'Über uns', title: 'Über NowAurora und Impressum', h1: 'Über NowAurora',
    desc: 'Wer hinter NowAurora steht, warum es die Seite gibt und wie du uns erreichst. Impressum.',
    p: o => [
      `NowAurora wurde von ${o} erstellt. Ich reise beruflich, und auf Reisen in den Norden stellt jeden Abend jemand dieselbe Frage: „Sehen wir heute Polarlichter?"`,
      'Ich habe diese Seite gebaut, um sie zu beantworten. Sie bündelt Sonnenaktivität in Echtzeit, Wolkenvorhersagen, Dunkelheit und Mond zu einer stündlichen Wahrscheinlichkeit für jeden Ort, mit den besten Plätzen jedes Reiseziels und Benachrichtigungen aufs Handy.',
      'Sie ist kostenlos und ohne Anmeldung. Für Vorschläge, Tipps zu guten Plätzen oder Fehlermeldungen nutze den Vorschlagskasten oder schreib mir.',
    ],
    legalH: 'Impressum', owner: 'Verantwortlich', contact: 'Kontakt', nif: 'Steuernummer (NIF)',
    legal: 'Die Prozentwerte sind Schätzungen auf Basis öffentlicher Daten und garantieren keine Polarlichter. Prüfe vor dem Losfahren immer Straßenzustand und Sicherheit. Die Daten jeder Quelle gehören ihren Urhebern und werden gemäß ihren Lizenzen genutzt, siehe Quellenangaben am Ende jeder Seite.',
  },
  nl: {
    path: '/nl/over-ons/', nav: 'Over ons', title: 'Over NowAurora en colofon', h1: 'Over NowAurora',
    desc: 'Wie er achter NowAurora zit, waarom de site bestaat en hoe je ons bereikt. Colofon.',
    p: o => [
      `NowAurora is gemaakt door ${o}. Ik reis voor mijn werk, en op reizen naar het noorden stelt elke avond iemand dezelfde vraag: „Zien we vannacht noorderlicht?"`,
      'Ik heb deze site gebouwd om die vraag te beantwoorden. Hij bundelt realtime zonneactiviteit, wolkenverwachtingen, duisternis en de maan tot een kans per uur voor elke plek, met de beste plekken van elke bestemming en meldingen op je telefoon.',
      'Hij is gratis en zonder registratie. Voor suggesties, tips over goede plekken of foutmeldingen gebruik je de ideeënbus of schrijf je me.',
    ],
    legalH: 'Colofon', owner: 'Verantwoordelijke', contact: 'Contact', nif: 'Fiscaal nummer (NIF)',
    legal: 'De percentages zijn schattingen op basis van openbare gegevens en garanderen geen noorderlicht. Controleer altijd de wegen en de veiligheid voordat je vertrekt. De gegevens van elke bron zijn van hun makers en worden gebruikt volgens hun licenties; zie de bronvermelding onderaan elke pagina.',
  },
  zh: {
    path: '/zh/about/', nav: '关于我们', title: '关于 NowAurora 与法律声明', h1: '关于 NowAurora',
    desc: 'NowAurora 的创建者、创建原因和联系方式，以及法律声明。',
    p: o => [
      `NowAurora 由 ${o} 创建。我的工作就是旅行，在去北方的旅途中，每晚大家问得最多的问题都是：“今晚能看到极光吗？”`,
      '我做这个网站就是为了回答这个问题。它把实时太阳活动、云量预报、天黑程度和月亮汇总在一起，换算成任意地点每小时的极光概率，并提供各目的地的最佳观测点和手机提醒。',
      '网站免费，无需注册。如有建议、想推荐观测点或发现错误，请使用网站的建议箱或给我写信。',
    ],
    legalH: '法律声明', owner: '负责人', contact: '联系方式', nif: '税号 (NIF)',
    legal: '概率仅为基于公开数据的估算，不保证一定能看到极光。出发前请务必查看路况并注意安全。各数据来源归其作者所有，并按其许可使用，详见每页底部的数据来源部分。',
  },
};
