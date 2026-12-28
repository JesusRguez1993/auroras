// Menos páginas (Jesús, 28 dic 2026): varias guías pasan a ser secciones plegables dentro de otra.
// La guía que se junta deja de tener página propia en ese idioma; su slug pasa a apuntar a «anfitriona/#ancla»
// (o a otra página con «@ruta#ancla»), así todos los enlaces {guide:id} siguen funcionando.
// MOVED: direcciones antiguas → nuevas, para las redirecciones 301 (src/moved.json lo escribe build.mjs).

const T = {
  donde: {
    slug: { es: 'donde-ver-auroras-boreales', en: 'where-to-see-northern-lights', fr: 'ou-voir-aurores-boreales', it: 'dove-vedere-aurora-boreale', de: 'wo-polarlichter-sehen', zh: 'where-to-see-aurora' },
    es: { title: 'Dónde ver auroras boreales: qué destino elegir y rutas día a día', h1: 'Dónde ver auroras boreales', short: 'Dónde ver auroras y rutas', desc: 'Islandia o Laponia, Tromsø o Rovaniemi, cómo moverte entre Noruega y Suecia y rutas de 6 a 8 días para ver auroras, todo en una página.', lead: 'Elegir destino es la decisión que más pesa en un viaje de auroras. Aquí tienes las comparativas entre los sitios más buscados y rutas día a día ya probadas. Pulsa en cada apartado para abrirlo.',
      sec: [{ h: 'Cómo usar esta página', p: ['Primero decide la zona con las comparativas (Islandia o Laponia, Tromsø o Rovaniemi). Después abre la ruta que encaje con tus días. Si quieres ver el % de esta noche en cada sitio, entra en su ficha desde {planner}.'] }],
      faq: [['¿Cuál es el mejor sitio para ver auroras?', 'Para la mayoría, la Laponia sueca (Abisko) o finlandesa (Rovaniemi, Levi) en invierno: cielo más despejado y fácil de organizar. Tromsø e Islandia tienen más nubes pero más cosas que hacer.']] },
    en: { title: 'Where to see the northern lights: choosing a destination and day-by-day routes', h1: 'Where to see the northern lights', short: 'Where to go and routes', desc: 'Iceland or Lapland, Tromsø or Rovaniemi, getting between Norway and Sweden and 6 to 8-day aurora routes, all on one page.', lead: 'Choosing where to go is the decision that matters most on an aurora trip. Here are the comparisons people search for most and tested day-by-day routes. Tap each part to open it.',
      sec: [{ h: 'How to use this page', p: ['Pick the region first with the comparisons (Iceland or Lapland, Tromsø or Rovaniemi). Then open the route that fits your days. To see tonight\'s chance at each place, open it from the {planner}.'] }],
      faq: [['Where is the best place to see the northern lights?', 'For most people, Swedish Lapland (Abisko) or Finnish Lapland (Rovaniemi, Levi) in winter: clearer skies and easy to organise. Tromsø and Iceland are cloudier but have more to do.']] },
    fr: { title: 'Où voir les aurores boréales : choisir sa destination et itinéraires jour par jour', h1: 'Où voir les aurores boréales', short: 'Où aller et itinéraires', desc: 'Islande ou Laponie, Tromsø ou Rovaniemi, aller de Norvège en Suède et itinéraires de 6 à 8 jours, sur une seule page.', lead: 'Le choix de la destination est la décision qui compte le plus. Voici les comparatifs les plus recherchés et des itinéraires jour par jour. Touchez chaque partie pour l\'ouvrir.',
      sec: [{ h: 'Comment utiliser cette page', p: ['Choisissez d\'abord la région avec les comparatifs, puis l\'itinéraire qui correspond à vos jours. Pour la probabilité de ce soir, ouvrez chaque lieu depuis le {planner}.'] }],
      faq: [['Quel est le meilleur endroit pour voir les aurores ?', 'Pour la plupart, la Laponie suédoise (Abisko) ou finlandaise (Rovaniemi, Levi) en hiver : ciel plus dégagé et facile à organiser.']] },
    it: { title: 'Dove vedere l\'aurora boreale: quale meta scegliere e itinerari giorno per giorno', h1: 'Dove vedere l\'aurora boreale', short: 'Dove andare e itinerari', desc: 'Islanda o Lapponia, Tromsø o Rovaniemi, spostarsi tra Norvegia e Svezia e itinerari di 6-8 giorni, in una sola pagina.', lead: 'Scegliere la meta è la decisione che pesa di più. Qui trovi i confronti più cercati e itinerari giorno per giorno. Tocca ogni parte per aprirla.',
      sec: [{ h: 'Come usare questa pagina', p: ['Scegli prima la zona con i confronti, poi l\'itinerario adatto ai tuoi giorni. Per la probabilità di stanotte, apri ogni luogo dal {planner}.'] }],
      faq: [['Qual è il posto migliore per vedere l\'aurora?', 'Per la maggior parte, la Lapponia svedese (Abisko) o finlandese (Rovaniemi, Levi) in inverno: cielo più sereno e facile da organizzare.']] },
    de: { title: 'Wo man Polarlichter sieht: Reiseziel wählen und Routen Tag für Tag', h1: 'Wo man Polarlichter sieht', short: 'Reiseziele und Routen', desc: 'Island oder Lappland, Tromsø oder Rovaniemi, von Norwegen nach Schweden und Routen von 6 bis 8 Tagen, auf einer Seite.', lead: 'Die Wahl des Ziels ist die wichtigste Entscheidung. Hier findest du die meistgesuchten Vergleiche und erprobte Routen Tag für Tag. Tippe auf einen Teil, um ihn zu öffnen.',
      sec: [{ h: 'So nutzt du diese Seite', p: ['Wähle zuerst die Region mit den Vergleichen, dann die Route, die zu deinen Tagen passt. Die Chance für heute Nacht siehst du im {planner}.'] }],
      faq: [['Wo sieht man Polarlichter am besten?', 'Für die meisten in Schwedisch-Lappland (Abisko) oder Finnisch-Lappland (Rovaniemi, Levi) im Winter: klarerer Himmel und leicht zu organisieren.']] },
    zh: { title: '去哪里看北极光：如何选择目的地与每日行程', h1: '去哪里看北极光', short: '目的地与行程', desc: '冰岛还是拉普兰、特罗姆瑟还是罗瓦涅米、挪威与瑞典之间的交通，以及6到8天的极光行程，都在一页。', lead: '选择目的地是极光旅行中最重要的决定。这里有最常被搜索的对比和每日行程。点开每一部分查看。',
      sec: [{ h: '如何使用本页', p: ['先通过对比选定区域，再打开适合你天数的行程。想看今晚各地的概率，请从{planner}进入。'] }],
      faq: [['看北极光最好的地方是哪里？', '对大多数人来说，冬季的瑞典拉普兰（阿比斯库）或芬兰拉普兰（罗瓦涅米、列维）：晴天更多，也容易安排。']] },
  },
  consejos: {
    slug: { es: 'consejos-viaje-auroras', en: 'northern-lights-trip-tips', fr: 'conseils-voyage-aurores', it: 'consigli-viaggio-aurora', de: 'polarlichter-reisetipps', zh: 'aurora-trip-tips' },
    es: { title: 'Consejos para tu viaje de auroras: ropa, qué llevar, fotos con el móvil y niños', h1: 'Consejos para tu viaje de auroras', short: 'Consejos para el viaje', desc: 'Qué ropa llevar al frío ártico, la lista para la noche de auroras, cómo hacer fotos con el móvil y cómo ir a Laponia con niños.', lead: 'Lo práctico, junto: cómo vestirte, qué meter en la mochila, cómo sacar la foto con el móvil y qué cambia si vas con niños. Pulsa en cada apartado para abrirlo.',
      sec: [], faq: [] },
    en: { title: 'Northern lights trip tips: what to wear, what to pack, phone photos and kids', h1: 'Northern lights trip tips', short: 'Trip tips', desc: 'What to wear in the Arctic cold, the checklist for an aurora night, how to take photos with your phone and Lapland with kids.', lead: 'The practical stuff in one place: how to dress, what to pack, how to get the shot with your phone and what changes with kids. Tap each part to open it.',
      sec: [], faq: [] },
    fr: { title: 'Conseils pour votre voyage aurores : vêtements, photos au smartphone et enfants', h1: 'Conseils pour votre voyage aurores', short: 'Conseils de voyage', desc: 'Que porter dans le froid arctique, photographier les aurores au smartphone et la Laponie avec des enfants.', lead: 'Le pratique, réuni : comment s\'habiller, réussir la photo au smartphone et ce qui change avec des enfants. Touchez chaque partie pour l\'ouvrir.',
      sec: [], faq: [] },
    it: { title: 'Consigli per il viaggio dell\'aurora: vestiti, foto con il cellulare e bambini', h1: 'Consigli per il viaggio dell\'aurora', short: 'Consigli di viaggio', desc: 'Cosa indossare nel freddo artico, fotografare l\'aurora con il cellulare e la Lapponia con i bambini.', lead: 'Il lato pratico, tutto insieme: come vestirsi, come fare la foto con il cellulare e cosa cambia con i bambini. Tocca ogni parte per aprirla.',
      sec: [], faq: [] },
    de: { title: 'Tipps für die Polarlicht-Reise: Kleidung, Handyfotos und Kinder', h1: 'Tipps für die Polarlicht-Reise', short: 'Reisetipps', desc: 'Was man in der arktischen Kälte trägt, Polarlichter mit dem Handy fotografieren und Lappland mit Kindern.', lead: 'Das Praktische an einem Ort: richtig anziehen, das Foto mit dem Handy und was sich mit Kindern ändert. Tippe auf einen Teil, um ihn zu öffnen.',
      sec: [], faq: [] },
    zh: { title: '极光旅行建议：穿什么、用手机拍极光、带孩子去拉普兰', h1: '极光旅行建议', short: '旅行建议', desc: '北极严寒穿什么、如何用手机拍极光，以及带孩子去拉普兰。', lead: '实用信息集中在一页：怎么穿、怎么用手机拍、带孩子有什么不同。点开每一部分查看。',
      sec: [], faq: [] },
  },
};
const DEEPER = { es: 'Para profundizar', en: 'Go deeper' };
const MIN = { es: ' min', en: ' min', fr: ' min', it: ' min', de: ' Min.', zh: ' 分钟' };
// anfitriona → partes, en orden
const PLAN = [
  { host: 'master', parts: ['kp', 'escala-g', 'noaa', 'bz', 'esta-noche'], label: DEEPER },
  { host: 'epoca', parts: ['calendario', 'otono', 'equinoccio', 'verano', 'luna', 'nubes'] },
  { host: 'donde', parts: ['islandia-laponia', 'tromso-rovaniemi', 'ruta-rovaniemi', 'ruta-abisko', 'ruta-islandia', 'tromso-abisko', 'crucero'] },
  { host: 'noches', parts: ['excursion', 'avion'] },
  { host: 'consejos', parts: ['ropa', 'checklist', 'foto', 'ninos'] },
];
// guías que pasan a la página de curiosidades (ruta completa por idioma)
const TO_CURIOS = ['tormentas', 'simple-vista'];
export const MOVED = [];
const words = sec => sec.reduce((n, sc) => n + [...(sc.p || []), ...(sc.ul || []), ...(sc.after || []), ...(sc.table ? sc.table.rows.flat() : [])].join(' ').split(/\s+/).length, 0);
const head = t => { const a = t.split(/[:：]/)[0].trim(), q = a.indexOf('?'); return q > 0 && q < a.length - 1 ? a.slice(0, q + 1) : a; };

export function applyMerge(GUIDES, GUIDE_INDEX, LANGS, CURIO_PATH) {
  // rutas con ancla: «slug/#ancla» dentro de guías, «@/ruta/#ancla» fuera
  for (const l of Object.keys(GUIDE_INDEX)) {
    const o = GUIDE_INDEX[l].path_;
    GUIDE_INDEX[l].path_ = s => s.startsWith('@') ? s.slice(1) : s.includes('/#') ? o(s.split('/#')[0]) + '#' + s.split('/#')[1] : o(s);
  }
  for (const [id, t] of Object.entries(T)) {
    if (GUIDES.some(g => g.id === id)) continue;
    const g = { id, dests: [], slug: t.slug };
    for (const l of LANGS) if (t[l]) g[l] = JSON.parse(JSON.stringify(t[l]));
    GUIDES.push(g);
  }
  const byId = id => GUIDES.find(g => g.id === id);
  // la guía del máster cambia de dirección (Jesús: «hablar de máster es demasiado prepotente»)
  const M = byId('master');
  const OLD_M = { es: '/guias/master-auroras/', en: '/en/guides/aurora-masterclass/' };
  M.slug = { es: 'entender-las-auroras', en: 'understand-the-northern-lights' };
  for (const l of Object.keys(OLD_M)) MOVED.push([OLD_M[l], GUIDE_INDEX[l].path_(M.slug[l])]);
  for (const { host, parts, label } of PLAN) {
    const H = byId(host);
    for (const l of LANGS) {
      const x = H[l];
      if (!x) continue;
      x.lessons = x.lessons || [];
      const seen = new Set(x.faq.map(f => f[0]));
      for (const pid of parts) {
        const P = byId(pid), y = P && P[l];
        if (!y || (P.movedTo && P.movedTo[l])) continue;
        const old = GUIDE_INDEX[l].path_(P.slug[l]), anchor = P.slug[l];
        x.lessons.push({ id: anchor, key: pid, figId: pid, n: x.lessons.length + 1, label: (label ? label[l] || label.en + ' · ' : '') + Math.max(2, Math.round(words(y.sec) / 180)) + MIN[l], h: head(y.title), short: y.short, lead: y.lead, sec: y.sec });
        for (const f of y.faq) if (!seen.has(f[0])) { seen.add(f[0]); x.faq.push(f); }
        if (y.src) x.src = [...(x.src || []), ...y.src.filter(s => !(x.src || []).some(z => z[0] === s[0]))];
        H.dests = [...new Set([...(H.dests || []), ...(P.dests || [])])];
        P.movedTo = { ...(P.movedTo || {}), [l]: host };
        P.slug = { ...P.slug, [l]: `${H.slug[l]}/#${anchor}` };
        MOVED.push([old, GUIDE_INDEX[l].path_(P.slug[l])]);
      }
    }
  }
  for (const pid of TO_CURIOS) {
    const P = byId(pid);
    for (const l of LANGS) {
      if (!P[l] || !CURIO_PATH[l]) continue;
      const old = GUIDE_INDEX[l].path_(P.slug[l]), anchor = P.slug[l];
      P.movedTo = { ...(P.movedTo || {}), [l]: 'curios' };
      P.slug = { ...P.slug, [l]: `@${CURIO_PATH[l]}#${anchor}` };
      MOVED.push([old, CURIO_PATH[l] + '#' + anchor]);
    }
  }
}
