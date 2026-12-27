// Textos de las páginas en italiano, alemán y chino (el español y el inglés están en build.mjs y destinations.mjs).
// Por destino: name (si cambia), country, text (2 párrafos), tips (3). Spots: nombre y descripción.

import { UI_FR, HOME_FR, PRIV_FR, DEST_FR, SPOT_FR } from './i18n-fr.mjs';
import { UI_NL, HOME_NL, PRIV_NL, DEST_NL, SPOT_NL } from './i18n-nl.mjs';
import { UI_SV, HOME_SV, PRIV_SV, DEST_SV, SPOT_SV } from './i18n-sv.mjs';
import { UI_NO, HOME_NO, PRIV_NO, DEST_NO, SPOT_NO } from './i18n-no.mjs';
import { UI_FI, HOME_FI, PRIV_FI, DEST_FI, SPOT_FI } from './i18n-fi.mjs';
import { UI_RU, HOME_RU, PRIV_RU, DEST_RU, SPOT_RU } from './i18n-ru.mjs';

export const LANG_META = {
  es: { label: 'Español', loc: 'es_ES', home: '/', dest: s => `/auroras/${s.slug}/`, privacy: '/privacidad/' },
  en: { label: 'English', loc: 'en_GB', home: '/en/', dest: s => `/en/${s.south ? 'southern-lights' : 'northern-lights'}/${s.en}/`, privacy: '/en/privacy/' },
  fr: { label: 'Français', loc: 'fr_FR', home: '/fr/', dest: s => `/fr/${s.south ? 'aurore-australe' : 'aurores-boreales'}/${s.en}/`, privacy: '/fr/confidentialite/' },
  it: { label: 'Italiano', loc: 'it_IT', home: '/it/', dest: s => `/it/${s.south ? 'aurora-australe' : 'aurora-boreale'}/${s.en}/`, privacy: '/it/privacy/' },
  de: { label: 'Deutsch', loc: 'de_DE', home: '/de/', dest: s => `/de/${s.south ? 'suedlicht' : 'polarlichter'}/${s.en}/`, privacy: '/de/datenschutz/' },
  nl: { label: 'Nederlands', loc: 'nl_NL', home: '/nl/', dest: s => `/nl/${s.south ? 'zuiderlicht' : 'noorderlicht'}/${s.en}/`, privacy: '/nl/privacy/' },
  sv: { label: 'Svenska', loc: 'sv_SE', home: '/sv/', dest: s => `/sv/${s.south ? 'sydsken' : 'norrsken'}/${s.en}/`, privacy: '/sv/integritet/' },
  no: { label: 'Norsk', loc: 'nb_NO', home: '/no/', dest: s => `/no/${s.south ? 'sorlys' : 'nordlys'}/${s.en}/`, privacy: '/no/personvern/' },
  fi: { label: 'Suomi', loc: 'fi_FI', home: '/fi/', dest: s => `/fi/${s.south ? 'etelanvalot' : 'revontulet'}/${s.en}/`, privacy: '/fi/tietosuoja/' },
  ru: { label: 'Русский', loc: 'ru_RU', home: '/ru/', dest: s => `/ru/${s.south ? 'yuzhnoe-siyanie' : 'severnoe-siyanie'}/${s.en}/`, privacy: '/ru/konfidencialnost/' },
  zh: { label: '中文', loc: 'zh_CN', home: '/zh/', dest: s => `/zh/jiguang/${s.en}/`, privacy: '/zh/privacy/' },
};

export const UI_X = {
  fr: UI_FR,
  nl: UI_NL,
  sv: UI_SV,
  no: UI_NO,
  fi: UI_FI,
  ru: UI_RU,
  it: {
    brand: 'NowAurora', placeholder: 'Link di Google Maps, coordinate (68.35, 18.83) o nome del luogo',
    calc: 'Calcola', myloc: 'La mia posizione', mapHint: 'La mappa di calore copre tutta la vista: spostala o fai zoom.', pick: 'Scegli un punto',
    heatLbl: 'mappa di calore per l\'ora scelta', h36: 'Prossime 36 ore · tocca un\'ora', space: 'Meteo spaziale',
    clouds: 'Nuvole per fonte all\'ora scelta', th: ['Fonte', 'Totale', 'Basse', 'Medie', 'Alte'],
    sources: 'Fonti: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>, <a href="https://www.swpc.noaa.gov/products/planetary-k-index">indice Kp</a>, <a href="https://kp.gfz-potsdam.de/">Hp30 di GFZ Potsdam</a> (CC BY 4.0) e vento solare in tempo reale (NOAA RTSW). Nuvole: dati di <a href="https://api.met.no/">MET Norway</a> (CC BY 4.0), previsione MEPS e nuvolosità osservata dell\'<a href="https://en.ilmatieteenlaitos.fi/open-data">Istituto Meteorologico Finlandese</a> (CC BY 4.0). Mappa: <a href="https://openfreemap.org">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">contributori di OpenStreetMap</a>. Ricerca: <a href="https://nominatim.org/">Nominatim</a>.',
    method: 'È una stima: probabilità = attività aurorale visibile dal punto × buio × cielo sereno × effetto della Luna. OVATION copre solo la prossima ora; oltre si usa la previsione del Kp.',
    lProb: 'Probabilità', lCloud: 'Nuvole', lBoth: 'Entrambe',
    destTitle: 'Previsioni dell\'aurora per destinazione', privacy: 'Privacy', when: 'Consigli', more: 'Altre destinazioni',
    spotsH: n => `I migliori posti per vedere l'aurora a ${n}`, spotsIntro: 'Ci sei stato? Vota con 👍 o 👎 i posti che hanno funzionato per te: i più votati salgono in cima.',
    maps: 'Apri in Google Maps', up: 'Mi piace', down: 'Non mi piace', spotsNote: 'Posizioni approssimative: controlla accesso, condizioni delle strade e sicurezza prima di andare.',
    seeH: n => `Vedere l'aurora boreale a ${n}`, faqH: 'Domande frequenti',
    title: n => `Aurora boreale a ${n} stanotte: previsioni in tempo reale`, h1: n => `Previsioni dell'aurora a ${n}`,
    desc: (n, c) => `Probabilità di vedere l'aurora a ${n} (${c}) ora e nelle prossime 36 ore: attività solare, nuvole e mappa di calore. Consigli e posti migliori.`,
  },
  de: {
    brand: 'NowAurora', placeholder: 'Google-Maps-Link, Koordinaten (68.35, 18.83) oder Ortsname',
    calc: 'Berechnen', myloc: 'Mein Standort', mapHint: 'Die Heatmap deckt die ganze Ansicht ab: verschieben oder zoomen.', pick: 'Wähle einen Ort',
    heatLbl: 'Heatmap für die gewählte Stunde', h36: 'Nächste 36 Stunden · tippe auf eine Stunde', space: 'Weltraumwetter',
    clouds: 'Wolken je Quelle zur gewählten Stunde', th: ['Quelle', 'Gesamt', 'Tief', 'Mittel', 'Hoch'],
    sources: 'Quellen: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>, <a href="https://www.swpc.noaa.gov/products/planetary-k-index">Kp-Index</a>, <a href="https://kp.gfz-potsdam.de/">Hp30 des GFZ Potsdam</a> (CC BY 4.0) und Sonnenwind in Echtzeit (NOAA RTSW). Wolken: Daten von <a href="https://api.met.no/">MET Norway</a> (CC BY 4.0), MEPS-Vorhersage und beobachtete Bewölkung des <a href="https://en.ilmatieteenlaitos.fi/open-data">Finnischen Meteorologischen Instituts</a> (CC BY 4.0). Karte: <a href="https://openfreemap.org">OpenFreeMap</a>, © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap-Mitwirkende</a>. Suche: <a href="https://nominatim.org/">Nominatim</a>.',
    method: 'Dies ist eine Schätzung: Wahrscheinlichkeit = vom Ort sichtbare Polarlichtaktivität × Dunkelheit × klarer Himmel × Mondeinfluss. OVATION deckt nur die nächste Stunde ab; danach wird die Kp-Vorhersage verwendet.',
    lProb: 'Wahrscheinlichkeit', lCloud: 'Wolken', lBoth: 'Beides',
    destTitle: 'Polarlicht-Vorhersage nach Reiseziel', privacy: 'Datenschutz', when: 'Tipps', more: 'Weitere Reiseziele',
    spotsH: n => `Die besten Orte für Polarlichter in ${n}`, spotsIntro: 'Warst du schon dort? Stimme mit 👍 oder 👎 für die Orte ab, die für dich funktioniert haben: die besten rücken nach oben.',
    maps: 'In Google Maps öffnen', up: 'Daumen hoch', down: 'Daumen runter', spotsNote: 'Ungefähre Lage: prüfe Zugang, Straßenzustand und Sicherheit, bevor du losfährst.',
    seeH: n => `Polarlichter in ${n} sehen`, faqH: 'Häufige Fragen',
    title: n => `Polarlichter in ${n} heute Nacht: Live-Vorhersage`, h1: n => `Polarlicht-Vorhersage für ${n}`,
    desc: (n, c) => `Chance auf Polarlichter in ${n} (${c}) jetzt und in den nächsten 36 Stunden: Sonnenaktivität, Wolken und Heatmap. Tipps und die besten Orte.`,
  },
  zh: {
    brand: 'NowAurora', placeholder: 'Google 地图链接、坐标 (68.35, 18.83) 或地名',
    calc: '计算', myloc: '我的位置', mapHint: '热力图覆盖整个视图：可拖动或缩放。', pick: '选择一个地点',
    heatLbl: '所选时间的热力图', h36: '未来 36 小时 · 点击某个小时', space: '空间天气',
    clouds: '所选时间各来源的云量', th: ['来源', '总云量', '低云', '中云', '高云'],
    sources: '数据来源：<a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC OVATION</a>、<a href="https://www.swpc.noaa.gov/products/planetary-k-index">Kp 指数</a>、<a href="https://kp.gfz-potsdam.de/">GFZ Potsdam Hp30</a>（CC BY 4.0）以及实时太阳风（NOAA RTSW）。云量：<a href="https://api.met.no/">MET Norway</a>（CC BY 4.0）、<a href="https://en.ilmatieteenlaitos.fi/open-data">芬兰气象研究所</a>的 MEPS 预报和观测云量（CC BY 4.0）。地图：<a href="https://openfreemap.org">OpenFreeMap</a>，© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap 贡献者</a>。搜索：<a href="https://nominatim.org/">Nominatim</a>。',
    method: '这是估算值：概率 = 该地点可见的极光活动 × 黑暗程度 × 晴空比例 × 月光影响。OVATION 只覆盖未来一小时，之后使用 Kp 预报。',
    lProb: '概率', lCloud: '云量', lBoth: '两者',
    destTitle: '各目的地极光预报', privacy: '隐私', when: '建议', more: '其他目的地',
    spotsH: n => `${n}最佳极光观测点`, spotsIntro: '去过吗？用 👍 或 👎 为你觉得好的地点投票：得票最高的会排在前面。',
    maps: '在 Google 地图中打开', up: '赞', down: '踩', spotsNote: '位置仅供参考：出发前请确认交通、路况和安全。',
    seeH: n => `在${n}看极光`, faqH: '常见问题',
    title: n => `今晚${n}极光预报：实时概率与热力图`, h1: n => `${n}极光预报`,
    desc: (n, c) => `${n}（${c}）现在及未来 36 小时看到极光的概率：太阳活动、云量和热力图。实用建议和最佳观测点。`,
  },
};

export const HOME_X = {
  fr: HOME_FR,
  nl: HOME_NL,
  sv: HOME_SV,
  no: HOME_NO,
  fi: HOME_FI,
  ru: HOME_RU,
  it: {
    title: 'Previsioni aurora boreale stanotte: probabilità in tempo reale e mappa di calore',
    desc: 'Calcola la probabilità di vedere l\'aurora boreale ovunque: attività solare in tempo reale (NOAA), nuvole di MET Norway e FMI e mappa di calore delle prossime 36 ore.',
    h1: 'Vedrò l\'aurora boreale qui?',
    lead: 'Scegli un punto e ti diciamo la probabilità di vedere l\'aurora ora e nelle prossime 36 ore, combinando l\'attività solare in tempo reale con la previsione delle nuvole.',
    faq: [
      ['Cos\'è l\'indice Kp?', 'Il Kp misura da 0 a 9 quanto è disturbato il campo magnetico terrestre. Più è alto, più a sud arriva l\'aurora. In Lapponia, Islanda o nel nord della Norvegia basta un Kp 2–3; nell\'Europa centrale serve un Kp 7 o più.'],
      ['Come si calcola la probabilità?', 'Moltiplichiamo quattro fattori: l\'attività aurorale visibile dal punto (modello OVATION della NOAA e previsione del Kp), il buio del cielo, la parte di cielo sereno secondo le previsioni delle nuvole e la luminosità della Luna. Le nuvole basse e medie coprono del tutto; quelle alte e sottili solo in parte.'],
      ['Qual è il periodo e l\'ora migliore?', 'Nell\'emisfero nord, da fine agosto a inizio aprile, quando le notti sono buie. L\'attività è spesso massima tra le 21:00 e l\'1:00 ora locale, ma può comparire in qualsiasi momento della notte.'],
      ['Perché indica 0 % se l\'attività è alta?', 'Perché è nuvoloso o è ancora giorno. Guarda la mappa di calore: a volte guidare 30–50 km ti porta fuori dalle nuvole.'],
      ['Posso installarla sul telefono?', 'Sì. Nel menu del browser scegli "Installa app" o "Aggiungi a schermata Home" e si aprirà come un\'app.'],
    ],
  },
  de: {
    title: 'Polarlicht-Vorhersage heute Nacht: Live-Wahrscheinlichkeit und Heatmap',
    desc: 'Berechne deine Chance auf Polarlichter an jedem Ort: Sonnenaktivität in Echtzeit (NOAA), Wolkenvorhersagen von MET Norway und FMI und eine 36-Stunden-Heatmap.',
    h1: 'Sehe ich hier Polarlichter?',
    lead: 'Wähle einen Ort und wir sagen dir die Chance auf Polarlichter jetzt und in den nächsten 36 Stunden, aus Sonnenaktivität in Echtzeit und Wolkenvorhersage.',
    faq: [
      ['Was ist der Kp-Index?', 'Der Kp misst von 0 bis 9, wie stark das Erdmagnetfeld gestört ist. Je höher, desto weiter südlich reicht das Polarlicht. In Lappland, Island oder Nordnorwegen genügt Kp 2–3; in Mitteleuropa braucht man Kp 7 oder mehr.'],
      ['Wie wird die Wahrscheinlichkeit berechnet?', 'Wir multiplizieren vier Faktoren: die vom Ort sichtbare Polarlichtaktivität (NOAA-Modell OVATION und Kp-Vorhersage), die Dunkelheit, den Anteil klaren Himmels laut Wolkenvorhersagen und die Helligkeit des Mondes. Tiefe und mittelhohe Wolken verdecken komplett, dünne hohe Wolken nur teilweise.'],
      ['Wann ist die beste Zeit?', 'Auf der Nordhalbkugel von Ende August bis Anfang April, wenn die Nächte richtig dunkel sind. Die Aktivität ist meist zwischen 21 und 1 Uhr Ortszeit am höchsten, kann aber jederzeit in der Nacht auftreten.'],
      ['Warum 0 %, obwohl die Aktivität hoch ist?', 'Weil es bewölkt oder noch hell ist. Schau auf die Heatmap: manchmal bringen dich 30–50 km Fahrt unter den Wolken hervor.'],
      ['Kann ich sie auf dem Handy installieren?', 'Ja. Wähle im Browsermenü "App installieren" oder "Zum Startbildschirm hinzufügen", dann öffnet sie sich wie eine App.'],
    ],
  },
  zh: {
    title: '今晚极光预报：实时概率与热力图',
    desc: '计算任何地点看到北极光的概率：实时太阳活动（NOAA）、MET Norway 和 FMI 云量预报，以及未来 36 小时热力图。',
    h1: '我在这里能看到极光吗？',
    lead: '选择一个地点，我们结合实时太阳活动和云量预报，告诉你现在及未来 36 小时看到极光的概率。',
    faq: [
      ['什么是 Kp 指数？', 'Kp 用 0 到 9 表示地球磁场受扰动的程度。数值越高，极光能到达的位置越靠南。在拉普兰、冰岛或挪威北部，Kp 2–3 就足够；在中欧则需要 Kp 7 或更高。'],
      ['概率是怎么计算的？', '我们将四个因素相乘：该地点可见的极光活动（NOAA 的 OVATION 模型和 Kp 预报）、天空的黑暗程度、根据云量预报得出的晴空比例，以及月光亮度。低云和中云会完全遮挡，薄的高云只部分遮挡。'],
      ['什么季节和时间最好？', '在北半球，从八月底到四月初，夜晚足够黑的时候。活动通常在当地时间 21:00 到 1:00 之间最强，但整晚任何时候都可能出现。'],
      ['为什么活动很强却显示 0 %？', '因为多云或天还没黑。看看热力图：有时开车 30–50 公里就能离开云层。'],
      ['可以安装到手机上吗？', '可以。在浏览器菜单中选择"安装应用"或"添加到主屏幕"，就能像应用一样打开。'],
    ],
  },
};

export const PRIV_X = {
  fr: PRIV_FR,
  nl: PRIV_NL,
  sv: PRIV_SV,
  no: PRIV_NO,
  fi: PRIV_FI,
  ru: PRIV_RU,
  it: ['Questo sito non richiede registrazione e non conserva dati personali su alcun server.', 'L\'ultimo punto consultato e alcuni dati di previsione sono salvati solo nel tuo browser (memoria locale) per caricare più in fretta. Puoi cancellarli dalle impostazioni del browser.', 'Se usi "La mia posizione", la posizione viene usata sul tuo dispositivo e inviata, arrotondata a circa 1 km, al nostro server per richiedere il meteo. Non viene collegata a te né usata per altro.', 'Il sito è ospitato su Cloudflare, che può registrare dati tecnici delle visite (come l\'indirizzo IP) per sicurezza. La mappa è caricata da OpenFreeMap. I voti sui posti si salvano con un codice cifrato derivato dall\'IP, mai con l\'IP stesso.', 'Se in futuro verranno mostrati annunci (Google AdSense), ti verrà chiesto il consenso prima di usare cookie pubblicitari e questa pagina sarà aggiornata.'],
  de: ['Diese Website verlangt keine Registrierung und speichert keine personenbezogenen Daten auf einem Server.', 'Der zuletzt abgefragte Ort und einige Vorhersagedaten werden nur in deinem Browser (lokaler Speicher) abgelegt, damit die Seite schneller lädt. Du kannst sie in den Browsereinstellungen löschen.', 'Wenn du "Mein Standort" nutzt, wird die Position auf deinem Gerät verwendet und, auf etwa 1 km gerundet, an unseren Server geschickt, um das Wetter abzufragen. Sie wird nicht mit dir verknüpft und für nichts anderes verwendet.', 'Die Website wird bei Cloudflare gehostet, das aus Sicherheitsgründen technische Zugriffsdaten (z. B. die IP-Adresse) protokollieren kann. Die Karte wird von OpenFreeMap geladen. Abstimmungen über Orte werden mit einem verschlüsselten, aus der IP abgeleiteten Code gespeichert, nie mit der IP selbst.', 'Falls künftig Werbung (Google AdSense) angezeigt wird, wird vor der Nutzung von Werbe-Cookies deine Einwilligung eingeholt und diese Seite aktualisiert.'],
  zh: ['本网站无需注册，也不会在任何服务器上保存个人数据。', '你最后查询的地点和部分预报数据仅保存在你的浏览器中（本地存储），以便页面更快加载。你可以在浏览器设置中清除它们。', '如果你使用"我的位置"，位置会在你的设备上使用，并以约 1 公里的精度发送到我们的服务器以获取天气数据。它不会与你关联，也不会用于其他用途。', '本网站托管在 Cloudflare 上，出于安全原因，Cloudflare 可能记录访问的技术数据（例如 IP 地址）。地图由 OpenFreeMap 加载。地点投票使用由 IP 派生的加密代码保存，从不保存 IP 本身。', '如果将来显示广告（Google AdSense），在使用广告 Cookie 之前会征求你的同意，并更新本页面。'],
};

// Por destino: [nombre (o null si es igual), país, [párrafo1, párrafo2], [consejo1, consejo2, consejo3]]
export const DEST_X = {
  fr: DEST_FR,
  nl: DEST_NL,
  sv: DEST_SV,
  no: DEST_NO,
  fi: DEST_FI,
  ru: DEST_RU,
  it: {
    rovaniemi: [null, 'Lapponia finlandese', ['Rovaniemi si trova proprio sul Circolo Polare Artico, sotto il bordo sud dell\'ovale aurorale: con un\'attività moderata (Kp 2–3) l\'aurora è spesso visibile se il cielo è sereno.', 'La città ha parecchio inquinamento luminoso: conviene allontanarsi qualche chilometro, per esempio sulla collina di Ounasvaara o sulle rive di laghi come il Norvajärvi.'], ['Stagione: da fine agosto a inizio aprile.', 'Guarda verso nord, lontano dalle luci della città.', 'A -20 °C la batteria del telefono dura poco: tienilo in una tasca interna.']],
    levi: [null, 'Lapponia finlandese', ['Levi, la più grande stazione sciistica della Finlandia, si trova circa 150 km a nord del Circolo Polare, in piena zona aurorale. Nelle notti serene l\'aurora è frequente anche con poca attività.', 'La cima del monte Levi e i dintorni del lago Immeljärvi sono buoni punti, con poca luce e orizzonte libero verso nord.'], ['Le piste illuminate disturbano: allontanati.', 'Le ore migliori sono di solito tra le 21:00 e l\'1:00.', 'Controlla la mappa di calore: a volte a 30 km il cielo è sereno.']],
    'inari-saariselka': ['Inari e Saariselkä', 'Lapponia finlandese', ['Inari e Saariselkä, nell\'estremo nord della Finlandia, sono quasi sotto il centro dell\'ovale aurorale. È una delle zone d\'Europa con più notti di aurora durante l\'inverno.', 'A Saariselkä la collina di Kaunispää offre una vista a 360°, e il grande lago Inari regala orizzonti ampi e bui.'], ['Qui l\'aurora può comparire sopra la testa, non solo a nord.', 'Con Kp 1–2 vale già la pena uscire se è sereno.', 'Vestiti a strati e scarponi da neve: di notte si scende sotto i -25 °C.']],
    kilpisjarvi: [null, 'Lapponia finlandese', ['Kilpisjärvi, nel "braccio" nord-occidentale della Finlandia vicino a Norvegia e Svezia, è zona di montagna con aria secca e pochissima luce artificiale. È tra i posti migliori della Finlandia per l\'aurora.', 'Il monte Saana e il lago Kilpisjärvi sono i punti classici. Vicino alla costa norvegese il tempo cambia in fretta: controlla la previsione ora per ora.'], ['Quasi nessun inquinamento luminoso.', 'Se la costa norvegese è coperta, qui può essere sereno (e viceversa).', 'Strada E8: guida con prudenza, attenzione a renne e ghiaccio.']],
    abisko: [null, 'Lapponia svedese', ['Abisko è famosa per il suo microclima: le montagne intorno creano spesso un "buco blu" di cielo sereno anche quando attorno è nuvoloso. Per questo è uno dei posti più affidabili al mondo per l\'aurora.', 'La Aurora Sky Station sul monte Nuolja e la riva del lago Torneträsk sono i punti più conosciuti.'], ['Si arriva in treno da Kiruna o Narvik.', 'La riva del lago ha l\'orizzonte nord libero.', 'Con Kp 2 di solito l\'aurora è già visibile.']],
    kiruna: [null, 'Lapponia svedese', ['Kiruna, la città più a nord della Svezia, è sotto l\'ovale aurorale e ha un clima continentale, più secco della costa norvegese. Molte notti d\'inverno sono fredde e serene.', 'Fuori città, il fiume Torne a Jukkasjärvi (vicino all\'Icehotel) e i boschi verso est hanno cieli molto bui.'], ['La miniera e la città fanno molta luce: allontanati almeno 10 km.', 'Abisko è a 1 h 15 min se qui è nuvoloso.', 'Stagione: da settembre a marzo.']],
    tromso: [null, 'Norvegia settentrionale', ['Tromsø è sotto il centro dell\'ovale aurorale: con il cielo sereno l\'aurora c\'è quasi ogni notte d\'inverno. Il problema è il meteo: il clima costiero porta molte nuvole.', 'Quando la costa è coperta, i "cacciatori" di aurore guidano verso l\'interno (Skibotn, le valli verso la Finlandia), dove di solito è più sereno. L\'isola di Kvaløya è una buona opzione quando la costa si apre.'], ['Usa la mappa di calore per trovare lo squarcio sereno più vicino.', 'L\'aurora può comparire già dalle 18:00.', 'I fiordi senza luci regalano le foto migliori con i riflessi.']],
    alta: [null, 'Norvegia settentrionale', ['Alta si definisce "la città dell\'aurora boreale": più di un secolo fa qui fu costruito uno dei primi osservatori dell\'aurora al mondo, sul monte Haldde.', 'È un po\' riparata dal clima costiero e ha spesso più notti serene di altre città del nord della Norvegia. L\'altopiano del Finnmarksvidda, verso l\'interno, è molto buio.'], ['Spostati verso l\'interno se la costa è nuvolosa.', 'La Cattedrale dell\'aurora boreale merita una visita di giorno.', 'Stagione: da settembre a fine marzo.']],
    lofoten: ['Isole Lofoten', 'Norvegia', ['Le Lofoten uniscono l\'aurora a montagne che scendono nel mare e spiagge come Uttakleiv o Haukland: una destinazione molto fotogenica.', 'Sono sotto l\'ovale aurorale, ma il meteo marittimo cambia di continuo: tra le nuvole possono aprirsi squarci per un po\'. Controlla la previsione ora per ora e la mappa di calore.'], ['Le spiagge rivolte a nord sono le migliori.', 'Tieni l\'auto pronta per spostarti dove il cielo si apre.', 'Le strade possono ghiacciare: gomme invernali indispensabili.']],
    'cabo-norte': ['Capo Nord', 'Norvegia', ['Capo Nord (Nordkapp), sull\'isola di Magerøya, è uno dei punti più settentrionali dell\'Europa continentale. È così a nord che a volte l\'aurora si vede verso sud più che sull\'orizzonte nord.', 'La scogliera e l\'altopiano si affacciano sul mare di Barents: nessuna luce, ma molto vento. D\'inverno la strada si apre solo in convoglio.'], ['Controlla gli orari del convoglio invernale.', 'Guarda anche verso sud.', 'Honningsvåg è la base più vicina.']],
    reikiavik: ['Reykjavík', 'Islanda', ['Tutta l\'Islanda è sotto l\'ovale aurorale, e da Reykjavík l\'aurora si vede con un\'attività moderata. A volte la città spegne persino l\'illuminazione di alcuni quartieri nelle notti più attive.', 'Fuori dal centro, il faro di Grótta, a pochi minuti, e il parco nazionale di Þingvellir, a circa 45 minuti, sono i punti più popolari.'], ['Il sud-ovest è nuvoloso: cerca squarci con la mappa di calore.', 'Stagione: da settembre ad aprile.', 'Il nord dell\'Islanda è spesso più sereno.']],
    akureyri: [null, 'Islanda settentrionale', ['Akureyri, la "capitale del nord" islandese, è sul fiordo Eyjafjörður, riparata dalle montagne. Spesso ha cieli più sereni di Reykjavík e del sud.', 'Uscendo dalla città lungo il fiordo o verso il lago Mývatn, a un\'ora, il cielo è molto buio.'], ['Mývatn è uno dei posti migliori d\'Islanda per l\'aurora.', 'Controlla le condizioni delle strade prima di partire.', 'Con Kp 2–3 è già possibile vederla.']],
    fairbanks: [null, 'Alaska', ['Fairbanks, nell\'Alaska interna, è sotto l\'ovale aurorale e ha un clima continentale molto secco: inverni freddi con molte notti serene. È uno dei posti con più notti di aurora al mondo.', 'Le colline vicine, come Cleary Summit o Murphy Dome, stanno sopra la nebbia ghiacciata della città e hanno cieli molto bui.'], ['Stagione: da fine agosto a metà aprile.', 'A -30 °C proteggi mani e macchina fotografica.', 'L\'attività è spesso massima verso la mezzanotte locale.']],
    yellowknife: [null, 'Canada', ['Yellowknife, sul Grande Lago degli Schiavi nei Territori del Nord-Ovest del Canada, è proprio sotto l\'ovale aurorale e ha un clima secco e pianeggiante, con molte notti serene.', 'È una delle mete con più probabilità di vedere l\'aurora se resti tre notti o più. Il lago ghiacciato e la zona della Ingraham Trail sono ottimi punti.'], ['Ci sono due stagioni: fine agosto–ottobre (laghi non ghiacciati) e dicembre–marzo.', 'In pieno inverno preparati per -40 °C.', 'Allontanati qualche chilometro dalla città.']],
  },
  de: {
    rovaniemi: [null, 'Finnisch-Lappland', ['Rovaniemi liegt direkt am Polarkreis, unter dem Südrand des Polarlichtovals: bei mäßiger Aktivität (Kp 2–3) sind Polarlichter oft schon zu sehen, wenn der Himmel klar ist.', 'Die Stadt selbst hat viel Lichtverschmutzung: fahre ein paar Kilometer hinaus, etwa auf den Hügel Ounasvaara oder an Seen wie den Norvajärvi.'], ['Saison: Ende August bis Anfang April.', 'Schau nach Norden, weg von den Lichtern der Stadt.', 'Bei -20 °C leert sich der Handyakku schnell: trag es in einer Innentasche.']],
    levi: [null, 'Finnisch-Lappland', ['Levi, Finnlands größtes Skigebiet, liegt etwa 150 km nördlich des Polarkreises mitten in der Polarlichtzone. In klaren Nächten sind Polarlichter auch bei geringer Aktivität häufig.', 'Der Gipfel des Levi-Fjells und die Umgebung des Sees Immeljärvi sind gute Orte, mit wenig Licht und freiem Blick nach Norden.'], ['Beleuchtete Pisten stören: halte Abstand.', 'Die besten Stunden liegen meist zwischen 21 und 1 Uhr.', 'Schau auf die Heatmap: manchmal ist es 30 km weiter klar.']],
    'inari-saariselka': ['Inari und Saariselkä', 'Finnisch-Lappland', ['Inari und Saariselkä im äußersten Norden Finnlands liegen fast unter der Mitte des Polarlichtovals. Es ist eine der Gegenden Europas mit den meisten Polarlichtnächten im Winter.', 'In Saariselkä bietet der Hügel Kaunispää einen 360°-Blick, und der riesige Inarisee hat weite, dunkle Horizonte.'], ['Hier kann das Polarlicht direkt über dir erscheinen, nicht nur im Norden.', 'Schon bei Kp 1–2 lohnt es sich, bei klarem Himmel rauszugehen.', 'Zwiebellook und Schneestiefel: nachts wird es kälter als -25 °C.']],
    kilpisjarvi: [null, 'Finnisch-Lappland', ['Kilpisjärvi im nordwestlichen "Arm" Finnlands an der Grenze zu Norwegen und Schweden ist Bergland mit trockener Luft und kaum künstlichem Licht. Es zählt zu Finnlands besten Polarlichtorten.', 'Der Saana-Fjell und der See Kilpisjärvi sind die klassischen Orte. Nahe der norwegischen Küste ändert sich das Wetter schnell: prüfe die stündliche Vorhersage.'], ['Fast keine Lichtverschmutzung.', 'Ist die norwegische Küste bewölkt, kann es hier klar sein (und umgekehrt).', 'Straße E8: vorsichtig fahren, Rentiere und Eis.']],
    abisko: [null, 'Schwedisch-Lappland', ['Abisko ist für sein Mikroklima bekannt: die umliegenden Berge schaffen oft ein "blaues Loch" mit klarem Himmel, auch wenn es ringsum bewölkt ist. Deshalb ist es einer der zuverlässigsten Polarlichtorte der Welt.', 'Die Aurora Sky Station auf dem Berg Nuolja und das Ufer des Sees Torneträsk sind die bekanntesten Orte.'], ['Mit dem Zug ab Kiruna oder Narvik erreichbar.', 'Das Seeufer hat einen freien Nordhorizont.', 'Kp 2 reicht meist für sichtbares Polarlicht.']],
    kiruna: [null, 'Schwedisch-Lappland', ['Kiruna, Schwedens nördlichste Stadt, liegt unter dem Polarlichtoval und hat ein kontinentales Klima, trockener als die norwegische Küste. Viele Winternächte sind kalt und klar.', 'Außerhalb der Stadt haben der Fluss Torne bei Jukkasjärvi (beim Icehotel) und die Wälder im Osten sehr dunkle Himmel.'], ['Mine und Stadt sind hell: fahre mindestens 10 km hinaus.', 'Abisko ist 1 h 15 min entfernt, falls es hier bewölkt ist.', 'Saison: September bis März.']],
    tromso: [null, 'Nordnorwegen', ['Tromsø liegt mitten unter dem Polarlichtoval: bei klarem Himmel gibt es fast jede Winternacht Polarlichter. Das Problem ist das Wetter: das Küstenklima bringt viele Wolken.', 'Ist die Küste bedeckt, fahren Polarlichtjäger ins Landesinnere (Skibotn, Täler Richtung Finnland), wo es meist klarer ist. Die Insel Kvaløya ist gut, wenn es an der Küste aufklart.'], ['Nutze die Heatmap, um die nächste Wolkenlücke zu finden.', 'Polarlichter können schon ab 18 Uhr erscheinen.', 'Unbeleuchtete Fjorde liefern die besten Fotos mit Spiegelungen.']],
    alta: [null, 'Nordnorwegen', ['Alta nennt sich "Stadt der Nordlichter": vor mehr als einem Jahrhundert wurde hier auf dem Berg Haldde eines der ersten Polarlichtobservatorien der Welt gebaut.', 'Die Stadt ist etwas vor dem Küstenwetter geschützt und hat oft mehr klare Nächte als andere Orte in Nordnorwegen. Die Hochebene Finnmarksvidda im Landesinneren ist sehr dunkel.'], ['Fahr ins Landesinnere, wenn die Küste bewölkt ist.', 'Die Nordlichtkathedrale ist tagsüber einen Besuch wert.', 'Saison: September bis Ende März.']],
    lofoten: ['Lofoten', 'Norwegen', ['Die Lofoten verbinden Polarlichter mit Bergen, die direkt aus dem Meer ragen, und Stränden wie Uttakleiv oder Haukland: ein sehr fotogenes Reiseziel.', 'Die Inseln liegen unter dem Polarlichtoval, aber das Meereswetter wechselt ständig: zwischen den Wolken können sich zeitweise Lücken öffnen. Prüfe die stündliche Vorhersage und die Heatmap.'], ['Nach Norden ausgerichtete Strände sind am besten.', 'Sei bereit, dorthin zu fahren, wo es aufklart.', 'Straßen können vereisen: Winterreifen sind Pflicht.']],
    'cabo-norte': ['Nordkap', 'Norwegen', ['Das Nordkap auf der Insel Magerøya ist einer der nördlichsten Punkte des europäischen Festlands. Es liegt so weit nördlich, dass das Polarlicht manchmal eher im Süden als am Nordhorizont erscheint.', 'Klippe und Hochebene blicken auf die Barentssee: kein Licht, aber viel Wind. Im Winter ist die Straße nur im Konvoi befahrbar.'], ['Prüfe die Zeiten des Winterkonvois.', 'Schau auch nach Süden.', 'Honningsvåg ist der nächste Stützpunkt.']],
    reikiavik: ['Reykjavík', 'Island', ['Ganz Island liegt unter dem Polarlichtoval, und von Reykjavík aus sieht man Polarlichter schon bei mäßiger Aktivität. In sehr aktiven Nächten schaltet die Stadt manchmal sogar die Straßenbeleuchtung in einigen Vierteln ab.', 'Außerhalb des Zentrums sind der Leuchtturm Grótta, wenige Minuten entfernt, und der Nationalpark Þingvellir, etwa 45 Minuten entfernt, die beliebtesten Orte.'], ['Der Südwesten ist wolkig: suche Lücken mit der Heatmap.', 'Saison: September bis April.', 'Nordisland ist oft klarer.']],
    akureyri: [null, 'Nordisland', ['Akureyri, Islands "Hauptstadt des Nordens", liegt am Fjord Eyjafjörður, geschützt von Bergen. Oft ist der Himmel klarer als in Reykjavík und im Süden.', 'Verlässt man die Stadt entlang des Fjords oder Richtung Mývatn-See, eine Stunde entfernt, wird der Himmel sehr dunkel.'], ['Mývatn ist einer der besten Polarlichtorte Islands.', 'Prüfe vor der Fahrt den Straßenzustand.', 'Kp 2–3 reicht schon.']],
    fairbanks: [null, 'Alaska', ['Fairbanks im Inneren Alaskas liegt unter dem Polarlichtoval und hat ein sehr trockenes Kontinentalklima: kalte Winter mit vielen klaren Nächten. Es ist einer der Orte mit den meisten Polarlichtnächten der Welt.', 'Hügel in der Nähe wie Cleary Summit oder Murphy Dome liegen über dem Eisnebel der Stadt und haben sehr dunkle Himmel.'], ['Saison: Ende August bis Mitte April.', 'Bei -30 °C Hände und Kamera schützen.', 'Die Aktivität ist meist um Mitternacht Ortszeit am höchsten.']],
    yellowknife: [null, 'Kanada', ['Yellowknife am Großen Sklavensee in Kanadas Nordwest-Territorien liegt direkt unter dem Polarlichtoval und hat ein trockenes, flaches Klima mit vielen klaren Nächten.', 'Wer drei Nächte oder länger bleibt, hat hier eine der höchsten Chancen auf Polarlichter. Der zugefrorene See und die Ingraham Trail sind gute Orte.'], ['Es gibt zwei Saisons: Ende August bis Oktober (Seen offen) und Dezember bis März.', 'Im Hochwinter für -40 °C packen.', 'Fahr ein paar Kilometer aus der Stadt.']],
  },
  zh: {
    rovaniemi: ['罗瓦涅米', '芬兰拉普兰', ['罗瓦涅米正好位于北极圈上，在极光椭圆带南缘之下：天空晴朗时，中等活动（Kp 2–3）往往就能看到极光。', '城市本身光污染较多：最好开出几公里，比如去 Ounasvaara 山丘或 Norvajärvi 等湖边。'], ['季节：八月底到四月初。', '朝北看，远离城市灯光。', '零下 20 度时手机电池耗得很快：放在内侧口袋里。']],
    levi: ['列维', '芬兰拉普兰', ['列维是芬兰最大的滑雪胜地，位于北极圈以北约 150 公里，正处极光带内。晴朗的夜晚即使活动较弱也常能看到极光。', '列维山顶和 Immeljärvi 湖周边都是好地点，灯光少，北方视野开阔。'], ['有灯光的雪道会影响观测：请远离。', '最佳时间通常在 21:00 到 1:00 之间。', '看看热力图：有时 30 公里外就是晴天。']],
    'inari-saariselka': ['伊纳里和萨里色尔卡', '芬兰拉普兰', ['伊纳里和萨里色尔卡位于芬兰最北部，几乎在极光椭圆带的正下方，是欧洲冬季极光之夜最多的地区之一。', '在萨里色尔卡，Kaunispää 山丘可 360° 观景；巨大的伊纳里湖则有开阔而黑暗的地平线。'], ['在这里极光可能出现在头顶，不只是北方。', 'Kp 1–2 时只要天晴就值得出门。', '分层穿衣并穿雪地靴：夜间气温低于零下 25 度。']],
    kilpisjarvi: ['基尔皮斯耶尔维', '芬兰拉普兰', ['基尔皮斯耶尔维位于芬兰西北部与挪威、瑞典交界的"手臂"处，是山区，空气干燥，几乎没有人造光，是芬兰最好的极光观测地之一。', 'Saana 山和基尔皮斯耶尔维湖是经典地点。靠近挪威海岸，天气变化快：请查看逐小时预报。'], ['几乎没有光污染。', '挪威海岸多云时，这里可能是晴天（反之亦然）。', 'E8 公路：小心驾驶，注意驯鹿和结冰。']],
    abisko: ['阿比斯库', '瑞典拉普兰', ['阿比斯库以其小气候闻名：周围的山常形成一个晴朗的"蓝洞"，即使周边多云也是如此。因此它是世界上看极光最可靠的地方之一。', 'Nuolja 山上的极光天空站和 Torneträsk 湖岸是最有名的地点。'], ['可从基律纳或纳尔维克乘火车到达。', '湖岸北方地平线开阔。', '通常 Kp 2 就能看到极光。']],
    kiruna: ['基律纳', '瑞典拉普兰', ['基律纳是瑞典最北的城市，位于极光椭圆带下方，属大陆性气候，比挪威海岸干燥，许多冬夜寒冷而晴朗。', '城外，Jukkasjärvi（冰酒店旁）的托尔讷河以及东边的森林天空非常黑暗。'], ['矿区和城市很亮：至少开出 10 公里。', '如果这里多云，阿比斯库只有 1 小时 15 分车程。', '季节：九月到三月。']],
    tromso: ['特罗姆瑟', '挪威北部', ['特罗姆瑟位于极光椭圆带正下方，只要天晴，冬季几乎每晚都有极光。问题在于天气：海洋性气候带来很多云。', '海岸多云时，追光者会开车去内陆（Skibotn、通往芬兰的山谷），那里通常更晴朗。海岸放晴时，Kvaløya 岛是好选择。'], ['用热力图寻找最近的晴空。', '极光最早 18:00 就可能出现。', '没有灯光的峡湾最适合拍倒影。']],
    alta: ['阿尔塔', '挪威北部', ['阿尔塔自称"北极光之城"：一百多年前，世界上最早的极光观测站之一就建在这里的 Haldde 山上。', '这里较少受海岸天气影响，晴夜往往比挪威北部其他城镇多。内陆的 Finnmarksvidda 高原非常黑暗。'], ['海岸多云时往内陆走。', '北极光大教堂值得白天参观。', '季节：九月到三月底。']],
    lofoten: ['罗弗敦群岛', '挪威', ['罗弗敦群岛把极光与直插大海的群山以及 Uttakleiv、Haukland 等海滩结合在一起，非常适合拍照。', '群岛位于极光椭圆带下方，但海洋天气多变：云层间可能短暂出现空隙。请查看逐小时预报和热力图。'], ['朝北的海滩最好。', '随时准备开车去天空放晴的地方。', '道路可能结冰：必须使用冬季轮胎。']],
    'cabo-norte': ['北角', '挪威', ['北角位于 Magerøya 岛，是欧洲大陆最北端之一。这里太靠北，有时极光反而出现在南方，而不是北方地平线。', '悬崖和高原面向巴伦支海：没有灯光，但风很大。冬季道路只能跟随车队通行。'], ['查看冬季车队时间。', '也要朝南看。', '最近的落脚点是 Honningsvåg。']],
    reikiavik: ['雷克雅未克', '冰岛', ['整个冰岛都在极光椭圆带下方，在雷克雅未克中等活动时就能看到极光。在活动很强的夜晚，城市有时甚至会关闭部分街区的路灯。', '市中心以外，几分钟车程的 Grótta 灯塔和约 45 分钟车程的辛格维利尔国家公园是最受欢迎的地点。'], ['西南部多云：用热力图寻找晴空。', '季节：九月到四月。', '冰岛北部通常更晴朗。']],
    akureyri: ['阿克雷里', '冰岛北部', ['阿克雷里是冰岛的"北方首都"，位于 Eyjafjörður 峡湾边，有群山庇护，天空常比雷克雅未克和南部更晴朗。', '沿峡湾出城或前往一小时车程外的米湖，天空非常黑暗。'], ['米湖是冰岛最好的极光地点之一。', '出发前查看路况。', 'Kp 2–3 就有机会看到。']],
    fairbanks: ['费尔班克斯', '阿拉斯加', ['费尔班克斯位于阿拉斯加内陆，在极光椭圆带下方，属非常干燥的大陆性气候：冬季寒冷且晴夜多，是全球极光之夜最多的地方之一。', '附近的 Cleary Summit、Murphy Dome 等山丘高于城市的冰雾，天空非常黑暗。'], ['季节：八月底到四月中旬。', '零下 30 度时保护好双手和相机。', '活动通常在当地午夜前后最强。']],
    yellowknife: ['黄刀镇', '加拿大', ['黄刀镇位于加拿大西北地区大奴湖畔，正处极光椭圆带下方，气候干燥、地势平坦，晴夜很多。', '如果停留三晚或以上，这里是看到极光概率最高的目的地之一。结冰的湖面和 Ingraham Trail 一带都是好地点。'], ['有两个季节：八月底到十月（湖未结冰）和十二月到三月。', '隆冬要准备应对零下 40 度。', '开车离开城镇几公里。']],
  },
};

// Spots: nombre por idioma (en/it/de/zh) y descripción (it/de/zh). Si falta el nombre se usa el original.
export const SPOT_X = {
  'ounasvaara': { it: ['Ounasvaara', 'Collina vicino alla città con vista aperta. Si sale in auto o a piedi.'], de: ['Ounasvaara', 'Hügel neben der Stadt mit freiem Blick. Mit dem Auto oder zu Fuß erreichbar.'], zh: ['Ounasvaara 山丘', '城边的山丘，视野开阔，可开车或步行上去。'] },
  'norvajarvi': { en: 'Lake Norvajärvi', it: ['Lago Norvajärvi', 'Lago a circa 20 km a nord, ghiacciato d\'inverno e molto buio.'], de: ['Norvajärvi-See', 'See etwa 20 km nördlich, im Winter zugefroren und sehr dunkel.'], zh: ['Norvajärvi 湖', '向北约 20 公里的湖，冬季结冰，非常黑暗。'] },
  'kemijoki': { en: 'Kemijoki riverside', it: ['Riva del Kemijoki', 'Vicino al ponte Jätkänkynttilä. Comodo a piedi, ma con la luce della città.'], de: ['Ufer des Kemijoki', 'An der Jätkänkynttilä-Brücke. Zu Fuß bequem, aber mit Stadtlicht.'], zh: ['Kemijoki 河畔', '在 Jätkänkynttilä 桥边，步行方便，但有城市灯光。'] },
  'levitunturi': { en: 'Levi summit', it: ['Cima del Levi', 'La cima del monte, sopra le luci del paese.'], de: ['Levi-Gipfel', 'Der Gipfel des Fjells, über den Lichtern des Ortes.'], zh: ['列维山顶', '山顶，高于村镇灯光。'] },
  'immeljarvi': { en: 'Lake Immeljärvi', it: ['Lago Immeljärvi', 'Lago ghiacciato accanto al paese, con orizzonte nord libero.'], de: ['Immeljärvi-See', 'Zugefrorener See neben dem Ort mit freiem Nordhorizont.'], zh: ['Immeljärvi 湖', '村旁的冰湖，北方地平线开阔。'] },
  'pallas': { en: 'Pallas-Yllästunturi National Park', it: ['Parco nazionale Pallas-Yllästunturi', 'Monti senza luci a meno di un\'ora d\'auto.'], de: ['Nationalpark Pallas-Yllästunturi', 'Unbeleuchtete Fjells, weniger als eine Autostunde entfernt.'], zh: ['Pallas-Yllästunturi 国家公园', '不到一小时车程，没有灯光的山地。'] },
  'kaunispaa': { it: ['Kaunispää', 'Collina con vista a 360°, si sale in auto da Saariselkä.'], de: ['Kaunispää', 'Hügel mit 360°-Blick, mit dem Auto von Saariselkä aus.'], zh: ['Kaunispää 山丘', '360° 视野的山丘，可从萨里色尔卡开车上去。'] },
  'inarijarvi': { en: 'Lake Inari', it: ['Lago Inari', 'Enorme lago ghiacciato vicino al paese di Inari, orizzonti molto ampi.'], de: ['Inarisee', 'Riesiger zugefrorener See am Ort Inari, sehr weite Horizonte.'], zh: ['伊纳里湖', '伊纳里村旁的巨大冰湖，地平线非常开阔。'] },
  'urho-kekkonen': { en: 'Urho Kekkonen National Park', it: ['Parco nazionale Urho Kekkonen', 'Boschi e monti senza alcuna luce artificiale.'], de: ['Nationalpark Urho Kekkonen', 'Wald und Fjells ganz ohne künstliches Licht.'], zh: ['Urho Kekkonen 国家公园', '完全没有人造光的森林和山地。'] },
  'saana': { it: ['Saana', 'Il monte simbolo sopra il paese; la riva ai suoi piedi è già molto buia.'], de: ['Saana', 'Der markante Fjell über dem Ort; das Ufer darunter ist schon sehr dunkel.'], zh: ['Saana 山', '村子上方的标志性山峰，山脚湖岸已经非常黑暗。'] },
  'kilpisjarvi-lago': { en: 'Lake Kilpisjärvi', it: ['Lago Kilpisjärvi', 'Lago ghiacciato con vista sul Saana e sulle montagne svedesi.'], de: ['Kilpisjärvi-See', 'Zugefrorener See mit Blick auf Saana und die schwedischen Berge.'], zh: ['基尔皮斯耶尔维湖', '冰湖，可看到 Saana 山和瑞典群山。'] },
  'tres-paises': { en: 'Three-Country Cairn', it: ['Cippo dei tre confini', 'Dove si incontrano Finlandia, Svezia e Norvegia. Escursione lunga: d\'inverno solo con guida.'], de: ['Dreiländerpunkt', 'Wo Finnland, Schweden und Norwegen aufeinandertreffen. Lange Tour: im Winter nur mit Guide.'], zh: ['三国界碑', '芬兰、瑞典和挪威交界处。路程较远：冬季只能跟随向导前往。'] },
  'sky-station': { it: ['Aurora Sky Station', 'Belvedere sul monte Nuolja, si sale in seggiovia (a pagamento).'], de: ['Aurora Sky Station', 'Aussichtspunkt auf dem Nuolja, per Sessellift erreichbar (kostenpflichtig).'], zh: ['极光天空站', 'Nuolja 山上的观景台，乘缆椅上山（收费）。'] },
  'tornetrask': { en: 'Torneträsk lakeshore', it: ['Riva del Torneträsk', 'Il grande lago accanto al paese, con orizzonte nord completamente libero.'], de: ['Ufer des Torneträsk', 'Der große See am Ort mit völlig freiem Nordhorizont.'], zh: ['Torneträsk 湖岸', '村旁的大湖，北方地平线完全开阔。'] },
  'canon-abisko': { en: 'Abisko canyon', it: ['Canyon di Abisko', 'Canyon del fiume a pochi minuti a piedi, bello per le foto.'], de: ['Abisko-Schlucht', 'Flussschlucht wenige Gehminuten entfernt, toll für Fotos.'], zh: ['阿比斯库峡谷', '步行几分钟可达的河谷，适合拍照。'] },
  'jukkasjarvi': { en: 'Jukkasjärvi and the Torne river', it: ['Jukkasjärvi e il fiume Torne', 'Il paese dell\'Icehotel sul fiume, a 17 km da Kiruna.'], de: ['Jukkasjärvi und der Torne', 'Das Icehotel-Dorf am Fluss, 17 km von Kiruna.'], zh: ['Jukkasjärvi 和托尔讷河', '河边的冰酒店村庄，距基律纳 17 公里。'] },
  'kurravaara': { it: ['Kurravaara', 'Villaggio sul fiume Torne a nord della città, molto buio.'], de: ['Kurravaara', 'Dorf am Torne nördlich der Stadt, sehr dunkel.'], zh: ['Kurravaara', '城北托尔讷河畔的村庄，非常黑暗。'] },
  'luossavaara': { it: ['Luossavaara', 'Collina vicino alla città, comoda senza auto, ma con un po\' di luce.'], de: ['Luossavaara', 'Hügel neben der Stadt, ohne Auto erreichbar, aber etwas Licht.'], zh: ['Luossavaara 山', '城边的山丘，不开车也方便，但有一些灯光。'] },
  'telegrafbukta': { it: ['Telegrafbukta', 'Spiaggia sull\'isola di Tromsø, a piedi dal centro. Opzione rapida.'], de: ['Telegrafbukta', 'Strand auf der Insel Tromsø, zu Fuß vom Zentrum. Die schnelle Option.'], zh: ['Telegrafbukta 海滩', '特罗姆瑟岛上的海滩，从市中心步行可达，最快捷的选择。'] },
  'ersfjordbotn': { it: ['Ersfjordbotn', 'Fiordo sull\'isola di Kvaløya circondato da montagne, molto buio.'], de: ['Ersfjordbotn', 'Fjord auf Kvaløya, von Bergen umgeben, sehr dunkel.'], zh: ['Ersfjordbotn', 'Kvaløya 岛上群山环绕的峡湾，非常黑暗。'] },
  'skibotn': { it: ['Skibotn', 'Valle interna a circa 2 ore; spesso sereno quando la costa non lo è.'], de: ['Skibotn', 'Tal im Landesinneren, etwa 2 Stunden entfernt; oft klar, wenn die Küste es nicht ist.'], zh: ['Skibotn', '约 2 小时车程的内陆山谷，海岸多云时这里常常晴朗。'] },
  'komsa': { en: 'Mount Komsa', it: ['Monte Komsa', 'Collina sopra la città con vista sul fiordo.'], de: ['Berg Komsa', 'Hügel über der Stadt mit Blick auf den Fjord.'], zh: ['Komsa 山', '城市上方的山丘，可俯瞰峡湾。'] },
  'gargia': { it: ['Gargia', 'Valle a circa 25 km, senza luci, molto frequentata per l\'aurora.'], de: ['Gargia', 'Tal etwa 25 km entfernt, unbeleuchtet, beliebt für Polarlichter.'], zh: ['Gargia', '约 25 公里外没有灯光的山谷，是热门极光地点。'] },
  'uttakleiv': { en: 'Uttakleiv beach', it: ['Spiaggia di Uttakleiv', 'Spiaggia rivolta a nord con rocce e montagne, un classico per le foto.'], de: ['Strand Uttakleiv', 'Nach Norden ausgerichteter Strand mit Felsen und Bergen, ein Fotoklassiker.'], zh: ['Uttakleiv 海滩', '朝北的海滩，有岩石和群山，经典拍摄地。'] },
  'haukland': { en: 'Haukland beach', it: ['Spiaggia di Haukland', 'Accanto a Uttakleiv, sabbia bianca e facile accesso in auto.'], de: ['Strand Haukland', 'Neben Uttakleiv, weißer Sand und leicht mit dem Auto erreichbar.'], zh: ['Haukland 海滩', '紧邻 Uttakleiv，白色沙滩，开车方便。'] },
  'gimsoy': { it: ['Gimsøy', 'Isola piatta con la chiesa sul mare e un orizzonte molto aperto.'], de: ['Gimsøy', 'Flache Insel mit Kirche am Meer und sehr weitem Horizont.'], zh: ['Gimsøy 岛', '地势平坦的小岛，海边有教堂，地平线非常开阔。'] },
  'nordkapp': { en: 'North Cape plateau', it: ['Altopiano di Capo Nord', 'La scogliera del mappamondo; d\'inverno solo in convoglio.'], de: ['Nordkap-Plateau', 'Die Klippe mit dem Globus; im Winter nur im Konvoi.'], zh: ['北角高原', '有地球仪雕塑的悬崖，冬季只能跟随车队前往。'] },
  'skarsvag': { it: ['Skarsvåg', 'Piccolo porto di pescatori vicino al capo, con pochissima luce.'], de: ['Skarsvåg', 'Kleiner Fischerhafen nahe dem Kap, mit sehr wenig Licht.'], zh: ['Skarsvåg', '靠近北角的小渔港，灯光极少。'] },
  'grotta': { en: 'Grótta lighthouse', it: ['Faro di Grótta', 'Faro sulla punta di Seltjarnarnes, a 10 minuti dal centro.'], de: ['Leuchtturm Grótta', 'Leuchtturm an der Spitze von Seltjarnarnes, 10 Minuten vom Zentrum.'], zh: ['Grótta 灯塔', 'Seltjarnarnes 半岛尖端的灯塔，距市中心 10 分钟。'] },
  'thingvellir': { it: ['Þingvellir', 'Parco nazionale a circa 45 minuti, senza luci.'], de: ['Þingvellir', 'Nationalpark etwa 45 Minuten entfernt, ohne Licht.'], zh: ['辛格维利尔', '约 45 分钟车程的国家公园，没有灯光。'] },
  'kleifarvatn': { en: 'Lake Kleifarvatn', it: ['Lago Kleifarvatn', 'Lago vulcanico sulla penisola di Reykjanes, buio e vicino alla città.'], de: ['See Kleifarvatn', 'Vulkansee auf der Halbinsel Reykjanes, dunkel und stadtnah.'], zh: ['Kleifarvatn 湖', '雷克雅内斯半岛上的火山湖，黑暗且离城市近。'] },
  'kjarnaskogur': { it: ['Kjarnaskógur', 'Bosco a sud della città, a pochi minuti d\'auto.'], de: ['Kjarnaskógur', 'Wald südlich der Stadt, wenige Autominuten entfernt.'], zh: ['Kjarnaskógur 森林', '城南的森林，开车几分钟即到。'] },
  'godafoss': { it: ['Goðafoss', 'La cascata degli dei, a 30 minuti; aurora sopra la cascata.'], de: ['Goðafoss', 'Der Wasserfall der Götter, 30 Minuten entfernt; Polarlicht über dem Wasserfall.'], zh: ['众神瀑布', '30 分钟车程，可拍瀑布上空的极光。'] },
  'myvatn': { en: 'Lake Mývatn', it: ['Lago Mývatn', 'Zona vulcanica a un\'ora, con alcuni dei cieli più sereni d\'Islanda.'], de: ['Mývatn-See', 'Vulkangebiet eine Stunde entfernt, mit einigen der klarsten Himmel Islands.'], zh: ['米湖', '一小时车程的火山区，拥有冰岛最晴朗的天空之一。'] },
  'cleary-summit': { it: ['Cleary Summit', 'Passo a circa 30 minuti, sopra la nebbia ghiacciata.'], de: ['Cleary Summit', 'Pass etwa 30 Minuten entfernt, über dem Eisnebel.'], zh: ['Cleary Summit', '约 30 分钟车程的山口，高于冰雾。'] },
  'murphy-dome': { it: ['Murphy Dome', 'Cima a ovest con vista in ogni direzione.'], de: ['Murphy Dome', 'Gipfel im Westen mit Rundumblick.'], zh: ['Murphy Dome', '西边的山顶，四面视野开阔。'] },
  'chena-lakes': { it: ['Chena Lakes', 'Laghi con parcheggio e orizzonte aperto, vicino a North Pole.'], de: ['Chena Lakes', 'Seen mit Parkplatz und freiem Horizont, nahe North Pole.'], zh: ['Chena 湖区', '有停车场、地平线开阔的湖区，靠近 North Pole 镇。'] },
  'pilots-monument': { it: ['Pilot\'s Monument', 'Belvedere su Old Town; comodo, ma con un po\' di luce.'], de: ['Pilot\'s Monument', 'Aussichtspunkt über der Old Town; bequem, aber etwas Licht.'], zh: ['飞行员纪念碑', '俯瞰老城的观景点，方便但有些灯光。'] },
  'prelude-lake': { it: ['Prelude Lake', 'Lago sulla Ingraham Trail, a circa 30 minuti e molto buio.'], de: ['Prelude Lake', 'See an der Ingraham Trail, etwa 30 Minuten entfernt und sehr dunkel.'], zh: ['Prelude 湖', 'Ingraham Trail 沿线的湖，约 30 分钟车程，非常黑暗。'] },
  'aurora-village': { it: ['Aurora Village', 'Campo con tende tipi e visite guidate (a pagamento).'], de: ['Aurora Village', 'Camp mit Tipis und geführten Touren (kostenpflichtig).'], zh: ['极光村', '有印第安帐篷和导览的营地（收费）。'] },
};

SPOT_X["olkkajarvi"] = {"en": "Olkkajärvi rest area", "it": ["Area di sosta di Olkkajärvi", "A nord-est, parcheggio vicino a un lago. Anche i tour a pagamento si fermano qui."], "de": ["Rastplatz Olkkajärvi", "Nordöstlich, Parkplatz an einem See. Auch bezahlte Polarlichttouren halten hier."], "zh": ["Olkkajärvi 休息区", "城东北，湖边停车场，付费极光团也会在这里停。"], "fr": ["Aire de repos d'Olkkajärvi", "Au nord-est, parking au bord d'un lac. Les tours payants s'y arrêtent aussi."]};
SPOT_X["vikakongas"] = {"en": "Vikaköngäs", "it": ["Vikaköngäs", "A nord-est, piccolo parcheggio vicino a un fiume con ponte sospeso."], "de": ["Vikaköngäs", "Nordöstlich, kleiner Parkplatz an einem Fluss mit Hängebrücke."], "zh": ["Vikaköngäs", "城东北，河边的小停车场，有吊桥。"], "fr": ["Vikaköngäs", "Au nord-est, petit parking au bord d'une rivière avec passerelle."]};
SPOT_X["norvatie"] = {"en": "Norvatie rest area", "it": ["Area di sosta su Norvatie", "A nord-est, area di sosta vicino a un lago."], "de": ["Rastplatz an der Norvatie", "Nordöstlich, Rastplatz an einem See."], "zh": ["Norvatie 路休息区", "城东北，湖边的休息区。"], "fr": ["Aire de repos sur la Norvatie", "Au nord-est, aire de repos près d'un lac."]};
SPOT_X["pellontie"] = {"en": "Pellontie road (north-west)", "it": ["Strada Pellontie (nord-ovest)", "Strada a nord-ovest: fermati alle fermate del bus o su strade laterali. Attenzione a neve alta e proprietà private."], "de": ["Straße Pellontie (Nordwesten)", "Straße im Nordwesten: an Bushaltestellen oder Nebenwegen halten. Vorsicht vor Tiefschnee und Privatgrund."], "zh": ["Pellontie 公路（西北）", "西北方向公路：可在公交站或小路停车，注意深雪和私人土地。"], "fr": ["Route Pellontie (nord-ouest)", "Route au nord-ouest : arrête-toi aux arrêts de bus ou sur des chemins. Attention à la neige profonde et aux propriétés privées."]};
SPOT_X["arctic-snowhotel"] = {"en": "Arctic SnowHotel", "it": ["Arctic SnowHotel", "A nord-ovest. Se prenoti un'attività serale lì, ti avvisano quando compare l'aurora."], "de": ["Arctic SnowHotel", "Nordwestlich. Wer dort eine Abendaktivität bucht, wird bei Polarlicht gerufen."], "zh": ["Arctic SnowHotel", "城西北。在那里预订夜间活动的话，极光出现时会通知你。"], "fr": ["Arctic SnowHotel", "Au nord-ouest. Si tu réserves une activité de nuit, on te prévient quand l'aurore apparaît."]};
SPOT_X["multilahti"] = {"en": "Multilahti beach (Ranua)", "it": ["Spiaggia di Multilahti (Ranua)", "A sud-est, a Ranua. Lungo la strada ci sono aree di sosta e fermate del bus."], "de": ["Badestrand Multilahti (Ranua)", "Südöstlich in Ranua. Unterwegs gibt es Rastplätze und Bushaltestellen zum Anhalten."], "zh": ["Multilahti 湖滩（Ranua）", "东南方向的 Ranua，沿途有休息区和公交站可停车。"], "fr": ["Plage de Multilahti (Ranua)", "Au sud-est, à Ranua. En route, il y a des aires de repos et des arrêts de bus."]};
SPOT_X["irf"] = {"en": "Swedish Institute of Space Physics (IRF)", "it": ["Istituto svedese di fisica spaziale (IRF)", "Piccola collina con buona vista. Supera la stazione e segui la strada fino a un piccolo edificio tra gli alberi; si può parcheggiare lì."], "de": ["Schwedisches Institut für Weltraumphysik (IRF)", "Kleiner Hügel mit guter Sicht. Am Bahnhof vorbei und dem Weg bis zu einem kleinen Gebäude zwischen Bäumen folgen; dort parken."], "zh": ["瑞典空间物理研究所（IRF）", "视野好的小山丘。经过车站后沿路走到树林中的小建筑，可在那里停车。"], "fr": ["Institut suédois de physique spatiale (IRF)", "Petite colline avec une belle vue. Passe la gare et suis la route jusqu'à un petit bâtiment entouré d'arbres ; on peut s'y garer."]};
SPOT_X['parking-viajeros'] = {"en": "Vuoskojaure rest area", "it": ["Area di sosta di Vuoskojaure", "Parcheggio lungo la strada E10, accanto al lago Vuoskojaure. Consigliato da altri viaggiatori."], "de": ["Rastplatz Vuoskojaure", "Parkplatz an der E10 am See Vuoskojaure. Von anderen Reisenden empfohlen."], "zh": ["Vuoskojaure 休息区", "E10 公路旁、Vuoskojaure 湖边的停车场，其他旅行者推荐。"], "fr": ["Aire de repos de Vuoskojaure", "Parking au bord de la route E10, près du lac Vuoskojaure. Recommandé par d'autres voyageurs."]};
for (const [id, v] of Object.entries(SPOT_FR)) if (SPOT_X[id]) SPOT_X[id].fr = v;
SPOT_X['landbrot'] = {"en": "Landbrot Guesthouse", "it": ["Landbrot Guesthouse", "Alloggio nel sud dell'Islanda, lontano da Reykjavík, da cui si vede l'aurora senza spostarsi. Consigliato da un viaggiatore che l'ha vista a fine settembre."], "de": ["Landbrot Guesthouse", "Unterkunft im Süden Islands, weit weg von Reykjavík, von der aus man Polarlichter ohne Autofahrt sieht. Empfohlen von einem Reisenden, der sie Ende September gesehen hat."], "zh": ["Landbrot Guesthouse", "冰岛南部的住宿，远离雷克雅未克，不用开车就能看极光。一位旅行者推荐，他在九月底看到了极光。"], "fr": ["Landbrot Guesthouse", "Hébergement dans le sud de l'Islande, loin de Reykjavik, d'où l'on voit les aurores sans bouger. Recommandé par un voyageur qui les a vues fin septembre."]};
SPOT_X['aurora-camp'] = {"en": "Aurora Camp", "it": ["Aurora Camp", "Campo sul lago. Se alloggi lì, ci sono ottimi punti proprio accanto al lago per vedere l'aurora senza spostarti. Consigliato da un viaggiatore."], "de": ["Aurora Camp", "Camp am See. Wenn du dort übernachtest, gibt es direkt am See tolle Stellen, um Polarlichter ohne Autofahrt zu sehen. Von einem Reisenden empfohlen."], "zh": ["Aurora Camp", "湖边营地。住在那里的话，湖边就有很棒的地点，不用开车就能看极光。旅行者推荐。"], "fr": ["Aurora Camp", "Camp au bord du lac. Si vous y logez, il y a de superbes coins juste au bord du lac pour voir les aurores sans prendre la voiture. Recommandé par un voyageur."]};
for (const [id, v] of Object.entries(SPOT_NL)) if (SPOT_X[id]) SPOT_X[id].nl = v;
for (const [id, v] of Object.entries(SPOT_SV)) if (SPOT_X[id]) SPOT_X[id].sv = v;
for (const [id, v] of Object.entries(SPOT_NO)) if (SPOT_X[id]) SPOT_X[id].no = v;
for (const [id, v] of Object.entries(SPOT_FI)) if (SPOT_X[id]) SPOT_X[id].fi = v;
for (const [id, v] of Object.entries(SPOT_RU)) if (SPOT_X[id]) SPOT_X[id].ru = v;
