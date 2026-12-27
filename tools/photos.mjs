// Fotos propias de Jesús (public/img/fotos/<img>-1200.jpg y -600.jpg, sin metadatos).
// Cabecera de cada destino que tenga foto, fondo de su tarjeta en la portada y "Sobre nosotros".
export const PH_TAG = { es: 'Foto propia', en: 'Our own photo', fr: 'Photo personnelle', it: 'Foto nostra', de: 'Eigenes Foto', zh: '原创照片' };
export const PHOTOS = {
  rovaniemi: { img: 'rovaniemi-1-lago', pos: 'center 62%',
    alt: { es: 'Aurora boreal sobre un lago helado cerca de Rovaniemi', en: 'Northern lights over a frozen lake near Rovaniemi', fr: 'Aurore boréale sur un lac gelé près de Rovaniemi', it: 'Aurora boreale su un lago ghiacciato vicino a Rovaniemi', de: 'Polarlicht über einem zugefrorenen See bei Rovaniemi', zh: '罗瓦涅米附近冰封湖面上的北极光' },
    cap: { es: 'lago helado, Rovaniemi', en: 'frozen lake, Rovaniemi', fr: 'lac gelé, Rovaniemi', it: 'lago ghiacciato, Rovaniemi', de: 'zugefrorener See, Rovaniemi', zh: '罗瓦涅米 · 冰湖' } },
  abisko: { img: 'abisko-1-dos-personas', pos: 'center 74%',
    alt: { es: 'Dos personas sentadas en la nieve mirando la aurora en Abisko', en: 'Two people sitting in the snow watching the aurora in Abisko', fr: 'Deux personnes assises dans la neige regardant l\'aurore à Abisko', it: 'Due persone sedute nella neve guardano l\'aurora ad Abisko', de: 'Zwei Personen sitzen im Schnee und schauen Polarlichter in Abisko', zh: '两人坐在阿比斯库的雪地上看极光' },
    cap: { es: 'Abisko', en: 'Abisko', fr: 'Abisko', it: 'Abisko', de: 'Abisko', zh: '阿比斯库' } },
  siberia: { img: 'yamal-1-chum-arco', pos: 'center 70%',
    alt: { es: 'Aurora boreal sobre un chum nenets en la península de Yamal, Siberia', en: 'Northern lights over a Nenets chum on the Yamal peninsula, Siberia', fr: 'Aurore boréale au-dessus d\'un tchoum nénètse sur la péninsule de Yamal, Sibérie', it: 'Aurora boreale su un chum nenets nella penisola di Yamal, Siberia', de: 'Polarlicht über einem Nenzen-Tschum auf der Jamal-Halbinsel, Sibirien', zh: '西伯利亚亚马尔半岛涅涅茨帐篷上空的北极光' },
    cap: { es: 'campamento nenets, Yamal', en: 'Nenets camp, Yamal', fr: 'campement nénètse, Yamal', it: 'accampamento nenets, Yamal', de: 'Nenzen-Lager, Jamal', zh: '亚马尔 · 涅涅茨营地' } },
};
export const ABOUT_PH = {
  hero: { img: 'yamal-4-brazos', pos: 'center 38%',
    alt: { es: 'Jesús con los brazos abiertos bajo la aurora en un campamento de Siberia', en: 'Jesús with open arms under the aurora at a camp in Siberia', fr: 'Jesús les bras ouverts sous l\'aurore dans un campement en Sibérie', it: 'Jesús a braccia aperte sotto l\'aurora in un accampamento in Siberia', de: 'Jesús mit ausgebreiteten Armen unter Polarlichtern in einem Lager in Sibirien', zh: 'Jesús 在西伯利亚营地的极光下张开双臂' } },
  tag: { es: 'Coordinador de viajes en grupo. Ha llevado grupos a la Laponia finlandesa y sueca.', en: 'Group travel coordinator who has led groups in Finnish and Swedish Lapland.', fr: 'Coordinateur de voyages de groupe, qui a accompagné des groupes en Laponie finlandaise et suédoise.', it: 'Coordinatore di viaggi di gruppo, ha accompagnato gruppi nella Lapponia finlandese e svedese.', de: 'Koordinator von Gruppenreisen, der Gruppen durch das finnische und schwedische Lappland begleitet hat.', zh: '团体旅行领队，曾带团前往芬兰和瑞典的拉普兰。' },
  gallery: [['yamal-1-chum-arco', 'siberia'], ['abisko-1-dos-personas', 'abisko'], ['rovaniemi-3-grupo', 'rovaniemi']],
  galH: { es: 'Algunas noches en el norte', en: 'A few nights up north', fr: 'Quelques nuits dans le Nord', it: 'Alcune notti al nord', de: 'Ein paar Nächte im Norden', zh: '北方的几个夜晚' },
};

// Miniaturas (fondo de las tarjetas de destino): [imagen -600.jpg, encuadre]
export const THUMBS = {
  rovaniemi: ['rovaniemi-1-lago', 'center 60%'],
  abisko: ['abisko-1-dos-personas', 'center 70%'],
  kiruna: ['kiruna-1-aurora-camp', 'center 40%'],
  siberia: ['yamal-1-chum-arco', 'center 70%'],
};

// Galería de cada destino: fotos propias (además de la de cabecera) y las que manda la gente (/api/photos).
export const OWN = {
  rovaniemi: ['rovaniemi-3-grupo', 'rovaniemi-2-brazos'],
  abisko: ['abisko-2-bosque'],
  kiruna: ['kiruna-1-aurora-camp'],
  siberia: ['yamal-2-arco-horizontal', 'yamal-3-verde-rosa', 'yamal-4-brazos', 'yamal-5-reno'],
};
export const PHC = {
  es: { h: n => `Fotos de la comunidad en ${n}`, p: 'Auroras vistas aquí por viajeros y por nosotros. Manda la tuya: la revisamos antes de publicarla y sale con tu nombre.', btn: n => `📷 Envía tu foto de ${n}`, own: 'NowAurora',
    t: 'Envía tu foto de auroras', intro: 'Solo fotos hechas por ti. Elegimos las mejores para la web.', pick: 'Elegir foto', change: 'Cambiar', dest: 'Destino', name: 'Nombre para el crédito', date: 'Fecha', dateAuto: 'la leemos de la foto si se puede',
    ok: 'La foto es mía y autorizo a NowAurora a publicarla en la web con mi nombre. Puedo pedir que la quiten en hola@nowaurora.com.', send: 'Enviar foto', close: 'Cerrar', sending: 'Enviando…',
    done: '¡Gracias! La revisaremos pronto.', err: 'No se ha podido enviar. Prueba otra vez.', limit: 'Has enviado muchas fotos hoy. Prueba mañana.', need: 'Elige una foto, escribe tu nombre y marca la casilla.', bad: 'No podemos leer esa foto. Prueba con otra (JPG o PNG).' },
  en: { h: n => `Community photos from ${n}`, p: 'Auroras seen here by travellers and by us. Send yours: we review it before publishing and credit you by name.', btn: n => `📷 Send your photo from ${n}`, own: 'NowAurora',
    t: 'Send your aurora photo', intro: 'Only photos you took yourself. We pick the best ones for the site.', pick: 'Choose photo', change: 'Change', dest: 'Destination', name: 'Name for the credit', date: 'Date', dateAuto: 'we read it from the photo when possible',
    ok: 'This photo is mine and I allow NowAurora to publish it on the website with my name. I can ask for removal at hola@nowaurora.com.', send: 'Send photo', close: 'Close', sending: 'Sending…',
    done: 'Thank you! We will review it soon.', err: 'Could not send it. Please try again.', limit: 'You have sent a lot of photos today. Try again tomorrow.', need: 'Choose a photo, type your name and tick the box.', bad: 'We cannot read that photo. Try another one (JPG or PNG).' },
  fr: { h: n => `Photos de la communauté à ${n}`, p: 'Des aurores vues ici par des voyageurs et par nous. Envoyez la vôtre : nous la vérifions avant de la publier, avec votre nom.', btn: n => `📷 Envoyez votre photo de ${n}`, own: 'NowAurora',
    t: 'Envoyez votre photo d\'aurore', intro: 'Uniquement des photos prises par vous. Nous choisissons les meilleures pour le site.', pick: 'Choisir une photo', change: 'Changer', dest: 'Destination', name: 'Nom pour le crédit', date: 'Date', dateAuto: 'lue dans la photo si possible',
    ok: 'Cette photo est à moi et j\'autorise NowAurora à la publier sur le site avec mon nom. Je peux demander son retrait à hola@nowaurora.com.', send: 'Envoyer la photo', close: 'Fermer', sending: 'Envoi…',
    done: 'Merci ! Nous la vérifierons bientôt.', err: 'Envoi impossible. Réessayez.', limit: 'Vous avez envoyé beaucoup de photos aujourd\'hui. Réessayez demain.', need: 'Choisissez une photo, écrivez votre nom et cochez la case.', bad: 'Impossible de lire cette photo. Essayez-en une autre (JPG ou PNG).' },
  it: { h: n => `Foto della community a ${n}`, p: 'Aurore viste qui da viaggiatori e da noi. Manda la tua: la controlliamo prima di pubblicarla, con il tuo nome.', btn: n => `📷 Invia la tua foto di ${n}`, own: 'NowAurora',
    t: 'Invia la tua foto dell\'aurora', intro: 'Solo foto scattate da te. Scegliamo le migliori per il sito.', pick: 'Scegli foto', change: 'Cambia', dest: 'Destinazione', name: 'Nome per il credito', date: 'Data', dateAuto: 'la leggiamo dalla foto se possibile',
    ok: 'La foto è mia e autorizzo NowAurora a pubblicarla sul sito con il mio nome. Posso chiederne la rimozione a hola@nowaurora.com.', send: 'Invia foto', close: 'Chiudi', sending: 'Invio…',
    done: 'Grazie! La controlleremo presto.', err: 'Invio non riuscito. Riprova.', limit: 'Hai inviato molte foto oggi. Riprova domani.', need: 'Scegli una foto, scrivi il tuo nome e spunta la casella.', bad: 'Non riusciamo a leggere questa foto. Provane un\'altra (JPG o PNG).' },
  de: { h: n => `Community-Fotos aus ${n}`, p: 'Polarlichter, die Reisende und wir hier gesehen haben. Schick deins: Wir prüfen es vor der Veröffentlichung und nennen deinen Namen.', btn: n => `📷 Dein Foto aus ${n} senden`, own: 'NowAurora',
    t: 'Polarlicht-Foto senden', intro: 'Nur Fotos, die du selbst gemacht hast. Wir wählen die besten für die Website aus.', pick: 'Foto auswählen', change: 'Ändern', dest: 'Reiseziel', name: 'Name für den Bildnachweis', date: 'Datum', dateAuto: 'lesen wir wenn möglich aus dem Foto',
    ok: 'Das Foto ist von mir und ich erlaube NowAurora, es mit meinem Namen auf der Website zu veröffentlichen. Entfernen lassen kann ich es über hola@nowaurora.com.', send: 'Foto senden', close: 'Schließen', sending: 'Wird gesendet…',
    done: 'Danke! Wir prüfen es bald.', err: 'Senden fehlgeschlagen. Bitte erneut versuchen.', limit: 'Du hast heute viele Fotos gesendet. Versuch es morgen wieder.', need: 'Wähle ein Foto, gib deinen Namen ein und setze das Häkchen.', bad: 'Dieses Foto können wir nicht lesen. Versuch ein anderes (JPG oder PNG).' },
  zh: { h: n => `${n}的社区照片`, p: '旅行者和我们在这里拍到的极光。发送你的照片：我们审核后发布，并署上你的名字。', btn: n => `📷 发送你在${n}拍的照片`, own: 'NowAurora',
    t: '发送你的极光照片', intro: '仅限你本人拍摄的照片。我们会挑选最好的放到网站上。', pick: '选择照片', change: '更换', dest: '目的地', name: '署名', date: '日期', dateAuto: '尽量从照片中读取',
    ok: '这张照片是我拍的，我同意 NowAurora 以我的名字在网站上发布。我可以通过 hola@nowaurora.com 要求删除。', send: '发送照片', close: '关闭', sending: '发送中…',
    done: '谢谢！我们会尽快审核。', err: '发送失败，请重试。', limit: '你今天发送的照片太多了，请明天再试。', need: '请选择照片、填写名字并勾选同意。', bad: '无法读取这张照片，请换一张（JPG 或 PNG）。' },
};
export const PRIV_PHOTO = {
  es: 'Si nos mandas una foto, guardamos la imagen reducida (sin GPS ni otros datos ocultos), el nombre y la fecha que escribas, y un código cifrado derivado de tu IP solo para limitar el spam (5 al día). Solo se publica si la aprobamos, y la quitamos cuando lo pidas.',
  en: 'If you send us a photo, we store the resized image (without GPS or other hidden data), the name and date you enter, and an encrypted code derived from your IP only to limit spam (5 per day). It is only published if we approve it, and we remove it whenever you ask.',
  fr: 'Si vous nous envoyez une photo, nous enregistrons l\'image réduite (sans GPS ni autres données cachées), le nom et la date saisis, et un code chiffré dérivé de votre IP uniquement pour limiter le spam (5 par jour). Elle n\'est publiée qu\'après validation, et nous la retirons sur simple demande.',
  it: 'Se ci invii una foto, salviamo l\'immagine ridotta (senza GPS né altri dati nascosti), il nome e la data inseriti e un codice cifrato derivato dal tuo IP solo per limitare lo spam (5 al giorno). Viene pubblicata solo se la approviamo e la rimuoviamo quando vuoi.',
  de: 'Wenn du uns ein Foto schickst, speichern wir das verkleinerte Bild (ohne GPS und andere versteckte Daten), den eingegebenen Namen und das Datum sowie einen verschlüsselten Code aus deiner IP nur zur Spam-Begrenzung (5 pro Tag). Es wird nur nach unserer Freigabe veröffentlicht und auf Wunsch entfernt.',
  zh: '如果你给我们发送照片，我们会保存缩小后的图片（不含 GPS 等隐藏数据）、你填写的名字和日期，以及由你的 IP 生成的加密代码（仅用于限制垃圾信息，每天 5 张）。只有经我们审核后才会发布，你随时可以要求删除。',
};

// Foto de cada guía (cabecera de la guía y miniatura en las listas de guías): [imagen, encuadre]
export const GUIDE_PH = {
  epoca: ['yamal-3-verde-rosa', 'center 55%'],
  kp: ['yamal-2-arco-horizontal', 'center 55%'],
  foto: ['abisko-2-bosque', 'center 55%'],
  ropa: ['rovaniemi-2-brazos', 'center 60%'],
  excursion: ['rovaniemi-3-grupo', 'center 60%'],
  ninos: ['yamal-5-reno', 'center 60%'],
  'tromso-rovaniemi': ['rovaniemi-1-lago', 'center 60%'],
  'tromso-abisko': ['abisko-1-dos-personas', 'center 70%'],
  'islandia-laponia': ['kiruna-1-aurora-camp', 'center 45%'],
};
// Grupos de guías (índice de guías y portada)
export const GUIDE_GROUPS = [
  { id: 'master', ids: ['master', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'], h: { es: 'Máster en auroras: aprende a leer los datos', en: 'Aurora masterclass: learn to read the data' } },
  { id: 'entender', ids: ['esta-noche', 'que-es', 'epoca', 'kp', 'bz', 'noaa', 'simple-vista', 'foto', 'austral'], h: { es: 'Entender las auroras', en: 'Understanding the aurora', fr: 'Comprendre les aurores', it: 'Capire l\'aurora', de: 'Polarlichter verstehen', zh: '了解极光' } },
  { id: 'datos', ids: ['calendario', 'equinoccio', 'tormentas', 'escala-g', 'luna'], h: { es: 'Con datos: 30 años de auroras', en: 'By the numbers: 30 years of aurora', fr: 'En chiffres', it: 'In cifre', de: 'In Zahlen', zh: '数据' } },
  { id: 'preparar', ids: ['noches', 'ropa', 'checklist', 'otono', 'verano', 'avion', 'crucero', 'excursion', 'ninos'], h: { es: 'Preparar el viaje', en: 'Planning your trip', fr: 'Préparer le voyage', it: 'Preparare il viaggio', de: 'Die Reise planen', zh: '准备旅行' } },
  { id: 'elegir', ids: ['tromso-rovaniemi', 'tromso-abisko', 'islandia-laponia'], h: { es: 'Elegir destino', en: 'Choosing where to go', fr: 'Choisir sa destination', it: 'Scegliere la meta', de: 'Das Ziel wählen', zh: '选择目的地' } },
  { id: 'rutas', ids: ['ruta-rovaniemi', 'ruta-abisko', 'ruta-islandia'], h: { es: 'Rutas día a día', en: 'Day-by-day itineraries', fr: 'Itinéraires jour par jour', it: 'Itinerari giorno per giorno', de: 'Reiserouten Tag für Tag', zh: '每日行程' } },
];
PH_TAG.nl = 'Eigen foto';
PHC.nl = { h: n => `Foto's van de community uit ${n}`, p: 'Noorderlicht dat reizigers en wij hier hebben gezien. Stuur de jouwe: we bekijken hem voor publicatie en vermelden je naam.', btn: n => `📷 Stuur je foto uit ${n}`, own: 'NowAurora',
  t: 'Stuur je noorderlichtfoto', intro: 'Alleen foto\'s die je zelf hebt gemaakt. We kiezen de beste voor de website.', pick: 'Kies een foto', change: 'Wijzigen', dest: 'Bestemming', name: 'Naam voor de vermelding', date: 'Datum', dateAuto: 'lezen we zo mogelijk uit de foto',
  ok: 'De foto is van mij en ik geef NowAurora toestemming om hem met mijn naam op de website te publiceren. Verwijderen kan via hola@nowaurora.com.', send: 'Foto versturen', close: 'Sluiten', sending: 'Bezig met versturen…',
  done: 'Bedankt! We bekijken hem snel.', err: 'Versturen mislukt. Probeer het opnieuw.', limit: 'Je hebt vandaag veel foto\'s gestuurd. Probeer het morgen opnieuw.', need: 'Kies een foto, vul je naam in en vink het vakje aan.', bad: 'Deze foto kunnen we niet lezen. Probeer een andere (JPG of PNG).' };
PRIV_PHOTO.nl = 'Als je ons een foto stuurt, bewaren we de verkleinde afbeelding (zonder gps of andere verborgen gegevens), de naam en datum die je invult, en een versleutelde code van je IP-adres alleen om spam te beperken (5 per dag). Hij wordt alleen gepubliceerd als we hem goedkeuren, en we halen hem weg wanneer je dat vraagt.';
PHOTOS.rovaniemi.alt.nl = 'Noorderlicht boven een bevroren meer bij Rovaniemi'; PHOTOS.rovaniemi.cap.nl = 'bevroren meer, Rovaniemi';
PHOTOS.abisko.alt.nl = 'Twee mensen zitten in de sneeuw en kijken naar het noorderlicht in Abisko'; PHOTOS.abisko.cap.nl = 'Abisko';
PHOTOS.siberia.alt.nl = 'Noorderlicht boven een Nenetsen-tsjoem op het schiereiland Jamal, Siberië'; PHOTOS.siberia.cap.nl = 'Nenetsenkamp, Jamal';
ABOUT_PH.hero.alt.nl = 'Jesús met gespreide armen onder het noorderlicht in een kamp in Siberië';
ABOUT_PH.tag.nl = 'Coördinator van groepsreizen, die groepen heeft begeleid in Fins en Zweeds Lapland.';
ABOUT_PH.galH.nl = 'Een paar nachten in het noorden';
