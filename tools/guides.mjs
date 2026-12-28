import { GUIDE_SLUGS_X, GUIDE_INDEX_X, GUIDE_TEXT_X } from './guides-x.mjs';
import { GUIDE_AUSTRAL } from './south.mjs';
import { GUIDES_NEW } from './guides-new.mjs';
import { GUIDES_CMP } from './guides-cmp.mjs';
import { GUIDES_ROUTES } from './guides-routes.mjs';
import { GUIDES_NOCHES } from './guides-noches.mjs';
import { GUIDES_NUBES } from './guides-nubes.mjs';
import { GUIDES_DATA } from './guides-data.mjs';
import { GUIDES_PRACTICAL } from './guides-practical.mjs';
import { GUIDES_MASTER } from './guides-master.mjs';
import { applyBoost } from './guides-boost.mjs';
import { applyDeep } from './guides-deep.mjs';
import { applyMerge } from './guides-merge.mjs';
import { CURIO_INDEX } from './curios.mjs';
// Guías para Google: contenido que la gente busca meses antes de viajar.
// Cada guía: slug por idioma, título, descripción, introducción, secciones y preguntas frecuentes.
// Las secciones admiten párrafos (p) y listas (ul). {dest:slug} en el texto se convierte en enlace al destino.
export const GUIDES = [
  {
    id: 'epoca',
    slug: { es: 'mejor-epoca-para-ver-auroras', en: 'best-time-to-see-northern-lights' },
    es: {
      title: 'Mejor época para ver auroras boreales: meses, horas y lugares',
      short: 'Mejor época para ver auroras',
      desc: 'Cuándo ver auroras boreales: los mejores meses, la mejor hora de la noche, cuántos días ir y por qué el equinoccio ayuda. Guía práctica con destinos.',
      lead: 'La aurora está ahí casi todas las noches en el óvalo auroral. Lo que decide si la ves es la oscuridad, las nubes y un poco de actividad solar. Esta guía te ayuda a elegir bien el mes, la hora y el sitio.',
      sec: [
        { h: 'Los mejores meses', p: ['En el hemisferio norte la temporada va de finales de agosto a principios de abril. Fuera de ese periodo, en Laponia, Islandia o el norte de Noruega casi no hay noche cerrada y el cielo nunca está lo bastante oscuro.', 'Septiembre-octubre y febrero-marzo suelen ser los mejores: las noches ya son largas, hace menos frío que en pleno invierno y, alrededor de los equinoccios, la geometría entre el Sol y la Tierra favorece las tormentas geomagnéticas. Diciembre y enero tienen las noches más largas, pero también más nubes en muchas zonas costeras y mucho frío en el interior.'] },
        { h: 'La mejor hora de la noche', p: ['La actividad suele concentrarse entre las 21:00 y la 1:00, hora local, con un máximo cerca de la medianoche magnética. Aun así, una subida puede aparecer en cualquier momento: si la previsión es buena, sal pronto y quédate al menos un par de horas.', 'En el reloj de 36 horas de nuestra previsión, los colores te dicen qué horas tienen más probabilidad y la ★ marca la mejor. Las horas grises son de día o crepúsculo. Gíralo para ver cada hora.'] },
        { h: 'Cuántas noches hacen falta', p: ['Las nubes son el gran enemigo. Con 3 o 4 noches en un buen destino las posibilidades de tener al menos una noche despejada y con actividad son altas. Con una sola noche dependes mucho de la suerte.', 'Elige un sitio desde el que puedas moverte: a veces conducir 30-50 km te saca de debajo de las nubes. El mapa de calor con la capa de nubes sirve justo para eso.'] },
        { h: 'Dónde ir', ul: ['Laponia finlandesa: {dest:rovaniemi}, {dest:levi} o {dest:inari-saariselka}. Interior, frío y cielos a menudo despejados.', 'Norte de Suecia: {dest:abisko} tiene fama de microclima seco; {dest:kiruna} es buena base.', 'Noruega: {dest:tromso} combina ciudad y fiordos; las Lofoten son espectaculares pero más nubosas.', 'Islandia: {dest:reikiavik} sirve de base, pero conviene alejarse de las luces de la ciudad.'] },
        { h: 'La Luna y la contaminación lumínica', p: ['Una luna llena no impide ver una aurora fuerte, pero apaga las débiles. Si puedes elegir, busca fechas cercanas a la luna nueva. Y aléjate de farolas y pueblos: unos pocos kilómetros cambian mucho el contraste.'] },
      ],
      faq: [
        ['¿Se ven auroras en verano?', 'En las zonas típicas (Laponia, Islandia, norte de Noruega) prácticamente no, porque entre mayo y principios de agosto no llega a oscurecer del todo.'],
        ['¿Hay años mejores que otros?', 'Sí. El Sol sigue un ciclo de unos 11 años. Cerca del máximo y en los años siguientes hay más tormentas fuertes, aunque en latitudes altas se ven auroras todos los años.'],
        ['¿Qué índice Kp necesito?', 'En el norte de Escandinavia o Islandia basta con Kp 2-3 si el cielo está despejado. Más al sur hace falta mucho más. Lo explicamos en la guía del índice Kp.'],
      ],
    },
    en: {
      title: 'Best time to see the northern lights: months, hours and places',
      short: 'Best time to see the northern lights',
      desc: 'When to see the northern lights: the best months, the best time of night, how many nights to plan and why the equinox helps. A practical guide with destinations.',
      lead: 'The aurora is there almost every night in the auroral oval. Whether you see it depends on darkness, clouds and a bit of solar activity. This guide helps you pick the right month, hour and place.',
      sec: [
        { h: 'The best months', p: ['In the northern hemisphere the season runs from late August to early April. Outside that window, Lapland, Iceland and northern Norway hardly get a properly dark night.', 'September-October and February-March are often the best: nights are already long, it is less cold than in midwinter and, around the equinoxes, the geometry between the Sun and the Earth favours geomagnetic storms. December and January have the longest nights, but also more clouds in many coastal areas and very cold inland.'] },
        { h: 'The best time of night', p: ['Activity tends to peak between 21:00 and 01:00 local time, close to magnetic midnight. Still, a burst can appear at any time: if the forecast looks good, go out early and stay at least a couple of hours.', 'On the 36-hour dial of our forecast, the colours show which hours have the best chance and the ★ marks the best one. Grey hours are daylight or twilight. Turn it to see each hour.'] },
        { h: 'How many nights you need', p: ['Clouds are the main enemy. With 3 or 4 nights in a good destination the odds of at least one clear, active night are high. With a single night you rely a lot on luck.', 'Choose a base from which you can move: sometimes driving 30-50 km gets you out from under the clouds. The heat map with the cloud layer is made for exactly that.'] },
        { h: 'Where to go', ul: ['Finnish Lapland: {dest:rovaniemi}, {dest:levi} or {dest:inari-saariselka}. Inland, cold and often clear.', 'Northern Sweden: {dest:abisko} is known for its dry microclimate; {dest:kiruna} is a good base.', 'Norway: {dest:tromso} mixes city and fjords; Lofoten is spectacular but cloudier.', 'Iceland: {dest:reikiavik} works as a base, but drive away from the city lights.'] },
        { h: 'The Moon and light pollution', p: ['A full moon will not hide a strong aurora, but it washes out faint ones. If you can choose, go close to the new moon. And get away from street lights and towns: a few kilometres make a big difference.'] },
      ],
      faq: [
        ['Can you see the northern lights in summer?', 'In the usual places (Lapland, Iceland, northern Norway) practically not, because from May to early August it never gets fully dark.'],
        ['Are some years better than others?', 'Yes. The Sun follows a cycle of about 11 years. Around the maximum and the years after it there are more strong storms, although at high latitudes you can see auroras every year.'],
        ['What Kp index do I need?', 'In northern Scandinavia or Iceland Kp 2-3 is enough if the sky is clear. Further south you need much more. Our Kp index guide explains it.'],
      ],
    },
  },
  {
    id: 'kp',
    slug: { es: 'indice-kp-auroras', en: 'kp-index-explained' },
    es: {
      title: 'Índice Kp: qué es y qué Kp necesitas para ver auroras',
      short: 'Índice Kp explicado',
      desc: 'Qué es el índice Kp, cómo leerlo y qué valor necesitas para ver auroras en Laponia, Islandia, Noruega o más al sur. Con Bz, viento solar y Hp30.',
      lead: 'El índice Kp es el número que más se mira al buscar auroras, pero no es lo único. Aquí tienes cómo interpretarlo sin complicarte y qué otros datos ayudan.',
      sec: [
        { h: 'Qué mide el Kp', p: ['El Kp resume de 0 a 9 cuánto se altera el campo magnético de la Tierra en periodos de 3 horas. Cuanto más alto, más grande y brillante es el óvalo auroral y más al sur llega la aurora.', 'Es un índice planetario y se calcula con retraso. Por eso usamos también el Kp estimado minuto a minuto de NOAA y el Hp30 del GFZ de Potsdam, que se actualiza cada media hora.'] },
        { h: 'Qué Kp necesitas según dónde estés', ul: ['Kp 1-3: suficiente en el norte de Laponia, Tromsø, Abisko o Islandia con el cielo despejado.', 'Kp 4-5: la aurora se ve en el sur de Finlandia y Suecia, en Escocia y a veces en el norte de Alemania en el horizonte norte.', 'Kp 6-7: tormenta fuerte, puede verse en buena parte del centro de Europa.', 'Kp 8-9: tormenta extrema; es rara y puede verse muy al sur, incluso en España.'] },
        { h: 'Más allá del Kp: Bz y viento solar', p: ['El Bz es la dirección del campo magnético que trae el viento solar. Cuando es negativo (hacia el sur) durante un rato, la energía entra mejor en la magnetosfera y las auroras se activan. Un viento solar rápido (más de 500 km/s) y denso también ayuda.', 'En el panel de clima espacial de cada destino ves el Bz de los últimos 30 minutos, la velocidad y la densidad.'] },
        { h: 'Por qué un Kp alto no basta', p: ['Con nubes bajas no verás nada aunque haya una tormenta. Y con luz diurna tampoco. Nuestra probabilidad combina actividad, oscuridad, nubes y Luna para que no tengas que hacer la cuenta tú.'] },
      ],
      faq: [
        ['¿Qué es OVATION?', 'Es un modelo de NOAA que estima, para la próxima media hora, la probabilidad de aurora en cada punto del planeta a partir del viento solar medido en tiempo real.'],
        ['¿Con qué antelación se puede prever el Kp?', 'Las previsiones a 1-3 días dependen de lo que el Sol ya ha expulsado. Son orientativas; la fiabilidad buena es para las próximas horas.'],
      ],
    },
    en: {
      title: 'Kp index explained: what Kp you need to see the northern lights',
      short: 'Kp index explained',
      desc: 'What the Kp index is, how to read it and what value you need to see the aurora in Lapland, Iceland, Norway or further south. With Bz, solar wind and Hp30.',
      lead: 'The Kp index is the number everyone checks when chasing auroras, but it is not the only one. Here is how to read it without overthinking and which other data help.',
      sec: [
        { h: 'What Kp measures', p: ['Kp sums up, from 0 to 9, how disturbed the Earth\'s magnetic field is over 3-hour periods. The higher it is, the bigger and brighter the auroral oval and the further south the aurora reaches.', 'It is a planetary index and it is calculated with a delay. That is why we also use NOAA\'s minute-by-minute estimated Kp and GFZ Potsdam\'s Hp30, which updates every half hour.'] },
        { h: 'What Kp you need depending on where you are', ul: ['Kp 1-3: enough in northern Lapland, Tromsø, Abisko or Iceland under clear skies.', 'Kp 4-5: the aurora shows in southern Finland and Sweden, Scotland and sometimes low on the northern horizon in northern Germany.', 'Kp 6-7: strong storm, can be seen across much of central Europe.', 'Kp 8-9: extreme storm; rare, and visible very far south.'] },
        { h: 'Beyond Kp: Bz and solar wind', p: ['Bz is the direction of the magnetic field carried by the solar wind. When it stays negative (southward) for a while, energy enters the magnetosphere more easily and the aurora becomes active. A fast (over 500 km/s) and dense solar wind also helps.', 'The space weather panel on each destination page shows the last 30 minutes of Bz, speed and density.'] },
        { h: 'Why a high Kp is not enough', p: ['Under low clouds you will see nothing even during a storm, and nothing in daylight either. Our probability combines activity, darkness, clouds and the Moon so you do not have to do the maths yourself.'] },
      ],
      faq: [
        ['What is OVATION?', 'It is a NOAA model that estimates, for the next half hour, the chance of aurora at every point on the planet from the solar wind measured in real time.'],
        ['How far ahead can Kp be forecast?', 'Forecasts 1-3 days ahead depend on what the Sun has already ejected. They are a guide; the reliable part is the next few hours.'],
      ],
    },
  },
  {
    id: 'foto',
    slug: { es: 'fotografiar-auroras-con-el-movil', en: 'photograph-northern-lights-with-phone' },
    es: {
      title: 'Cómo fotografiar auroras con el móvil: ajustes que funcionan',
      short: 'Fotografiar auroras con el móvil',
      desc: 'Ajustes para fotografiar auroras boreales con el móvil: iPhone y Android (Samsung, Pixel, Xiaomi) paso a paso, con ISO, exposición, enfoque y trípode.',
      lead: 'Los móviles actuales sacan auroras muy dignas, a veces más visibles en la foto que a simple vista. La clave es la estabilidad y dejar que el sensor capte luz durante varios segundos.',
      sec: [
        { h: 'Lo básico', ul: ['Usa un trípode pequeño o apoya el móvil en algo firme. Cualquier movimiento estropea la foto.', 'Apaga el flash y limpia la lente: el frío y los dedos la empañan.', 'Usa el temporizador de 3 segundos para no mover el móvil al pulsar.', 'Baja el brillo de la pantalla y, si puedes, usa la luz roja de una linterna frontal para no deslumbrarte.'] },
        { h: 'iPhone', p: ['El modo Noche se activa solo cuando hay poca luz. Toca el icono de la luna y sube el tiempo al máximo (con trípode puede llegar a 10-30 segundos). Desactiva el Live Photo si quieres más nitidez.'] },
        { h: 'Android', p: ['Busca el modo Noche o el modo Pro/Manual. En Pro, prueba como punto de partida: ISO 800-1600, exposición de 5 a 10 segundos y enfoque manual al infinito. Si la aurora se mueve rápido, baja a 2-4 segundos y sube el ISO.'] },
        { h: 'Ajustes de Android paso a paso: Samsung, Pixel y Xiaomi', ul: ['Samsung Galaxy: abre Cámara, toca Más y elige Pro. Pon ISO 800-1600, velocidad 10" (o 4" si la aurora se mueve rápido), enfoque manual (MF) llevado al icono de la montaña y balance de blancos en 3500-4000 K. En los ajustes de la cámara puedes activar las copias RAW para editarlas después.', 'Google Pixel: usa Visión Nocturna con el móvil en un trípode. Al detectar que está quieto pasa al modo astrofotografía y expone hasta varios minutos: perfecto con auroras tranquilas. Si se mueven mucho, baja el tiempo con el control deslizante.', 'Xiaomi, Redmi y POCO: modo Pro (en Más). ISO 800-1600, obturador de 8 a 10 segundos, enfoque manual al infinito y balance de blancos en 3500-4000 K. Si no tienes trípode, el modo Noche también funciona.', 'OnePlus, Oppo, Motorola y otros: busca el modo Pro, Manual o Experto y usa los mismos valores.', 'En cualquier Android: desactiva la IA de escena u optimizador, el HDR y el flash, y usa el temporizador de 2-3 segundos.'] },
        { h: 'Composición', p: ['Incluye algo en primer plano: un árbol, una cabaña, una montaña o una persona quieta. Da escala y hace la foto mucho más bonita. Mira la sección de mejores sitios de cada destino para encontrar lugares con buen horizonte al norte.'] },
        { h: 'Si no sale nada', p: ['Puede que la aurora sea muy débil o que haya nubes finas. Haz una foto de prueba al norte: el sensor ve el verde antes que tus ojos. Si hay nubes, consulta el mapa de calor con la capa de nubes y muévete hacia las zonas despejadas.'] },
      ],
      faq: [
        ['¿Por qué en la foto sale más verde que en la realidad?', 'El sensor acumula luz durante segundos y es más sensible al color que el ojo de noche. Con auroras débiles, a simple vista se ven grisáceas.'],
        ['¿Se puede grabar vídeo?', 'Solo si la aurora es muy brillante. Para auroras normales es mejor el modo time-lapse con trípode.'],
      ],
    },
    en: {
      title: 'How to photograph the northern lights with your phone: settings that work',
      short: 'Photograph the aurora with your phone',
      desc: 'Settings to photograph the northern lights with your phone: iPhone and Android (Samsung, Pixel, Xiaomi) step by step, with ISO, exposure, focus and tripod.',
      lead: 'Modern phones take very decent aurora photos, sometimes showing more than your eyes can. The key is stability and letting the sensor gather light for several seconds.',
      sec: [
        { h: 'The basics', ul: ['Use a small tripod or rest the phone on something solid. Any movement ruins the shot.', 'Turn off the flash and clean the lens: cold and fingers fog it up.', 'Use the 3-second timer so you do not shake the phone when tapping.', 'Turn the screen brightness down and, if you can, use a red head torch to keep your night vision.'] },
        { h: 'iPhone', p: ['Night mode turns on by itself in low light. Tap the moon icon and push the time to the maximum (on a tripod it can reach 10-30 seconds). Turn off Live Photo for sharper results.'] },
        { h: 'Android', p: ['Look for Night mode or Pro/Manual mode. In Pro, try as a starting point: ISO 800-1600, a 5 to 10 second exposure and manual focus at infinity. If the aurora moves fast, drop to 2-4 seconds and raise the ISO.'] },
        { h: 'Android settings step by step: Samsung, Pixel and Xiaomi', ul: ['Samsung Galaxy: open Camera, tap More and choose Pro. Set ISO 800-1600, shutter speed 10" (or 4" if the aurora moves fast), manual focus (MF) pushed to the mountain icon and white balance at 3500-4000 K. In the camera settings you can turn on RAW copies to edit later.', 'Google Pixel: use Night Sight with the phone on a tripod. When it detects it is still, it switches to astrophotography mode and exposes for up to several minutes: ideal for calm auroras. If they move a lot, shorten the time with the slider.', 'Xiaomi, Redmi and POCO: Pro mode (under More). ISO 800-1600, shutter 8 to 10 seconds, manual focus at infinity and white balance at 3500-4000 K. Without a tripod, Night mode works too.', 'OnePlus, Oppo, Motorola and others: look for Pro, Manual or Expert mode and use the same values.', 'On any Android: turn off scene AI or the scene optimiser, HDR and the flash, and use a 2-3 second timer.'] },
        { h: 'Composition', p: ['Include something in the foreground: a tree, a cabin, a mountain or a person standing still. It gives scale and makes the photo far more striking. Check the best spots section of each destination for places with a good northern horizon.'] },
        { h: 'If nothing shows up', p: ['The aurora may be very faint or there may be thin clouds. Take a test shot towards the north: the sensor sees green before your eyes do. If it is cloudy, check the heat map with the cloud layer and move towards clear areas.'] },
      ],
      faq: [
        ['Why is the photo greener than real life?', 'The sensor gathers light for seconds and is more sensitive to colour than the eye at night. Faint auroras look greyish to the naked eye.'],
        ['Can I film it?', 'Only if the aurora is very bright. For normal displays a tripod time-lapse works better.'],
      ],
    },
  },
];
export const GUIDE_LANGS = ['es', 'en', 'fr', 'it', 'de', 'zh'];
export const GUIDE_INDEX = {
  es: { path: '/guias/', title: 'Guías para ver auroras boreales', desc: 'Guías prácticas para ver auroras: mejor época, índice Kp, fotos con el móvil, qué ropa llevar, excursiones, Laponia con niños y qué destino elegir.', h1: 'Guías para ver auroras', lead: 'Lo que necesitas saber antes de salir a buscarlas.', nav: 'Guías', path_: s => `/guias/${s}/` },
  en: { path: '/en/guides/', title: 'Northern lights guides', desc: 'Practical guides to see the northern lights: best time, the Kp index, phone photography, what to wear, tours, Lapland with kids and which destination to choose.', h1: 'Northern lights guides', lead: 'What you need to know before you head out.', nav: 'Guides', path_: s => `/en/guides/${s}/` },
};
// resto de idiomas (tools/guides-x.mjs)
for (const g of GUIDES) { Object.assign(g.slug, GUIDE_SLUGS_X[g.id]); Object.assign(g, GUIDE_TEXT_X[g.id]); }
Object.assign(GUIDE_INDEX, GUIDE_INDEX_X);
GUIDES.push(...GUIDES_NEW, ...GUIDES_CMP, GUIDE_AUSTRAL, ...GUIDES_ROUTES, ...GUIDES_NOCHES, ...GUIDES_NUBES, ...GUIDES_DATA, ...GUIDES_PRACTICAL, ...GUIDES_MASTER);
applyBoost(GUIDES);
applyDeep(GUIDES);
// menos páginas (28 dic): guías que se juntan como plegables en otra
applyMerge(GUIDES, GUIDE_INDEX, GUIDE_LANGS, Object.fromEntries(Object.entries(CURIO_INDEX).map(([l, c]) => [l, c.path])));
export { MOVED } from './guides-merge.mjs';
