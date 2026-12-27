// «Máster en auroras» (27 dic 2026): curso paso a paso para entender todos los datos de la página del Kp.
// Una portada (master) y 9 lecciones (m1..m9). Solo es/en de momento. Textos en inglés en guides-master-en.mjs.
// {kp} enlaza a la página del índice Kp en directo; {guide:id} a otra guía.
import { bars, C1, C2, C3 } from './charts.mjs';
import { MASTER_EN } from './guides-master-en.mjs';

export const MASTER_IDS = ['master', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'];
const NEXT = { es: 'Siguiente lección', en: 'Next lesson' }, PREV = { es: 'Lección anterior', en: 'Previous lesson' }, HUB = { es: 'Volver al índice del máster', en: 'Back to the course index' };

// llegada de una eyección según su velocidad (150 millones de km, sin frenar)
const cmeChart = (l, title) => { const v = [500, 800, 1000, 1500, 2000, 3000]; return bars({ labels: v.map(x => x + ''), series: [v.map(x => Math.round(1.5e8 / x / 3600))], colors: [C3], unit: ' h', title }); };
// aviso que da un satélite en L1 (1,5 millones de km) según la velocidad del viento solar
const l1Chart = (l, title) => { const v = [300, 400, 500, 600, 800, 1000]; return bars({ labels: v.map(x => x + ''), series: [v.map(x => Math.round(1.5e6 / x / 60))], colors: [C2], unit: ' min', title }); };
const syllabus = l => {
  const rows = (l === 'es' ? ES : MASTER_EN).lessons;
  return { head: l === 'es' ? ['Lección', 'Qué aprendes'] : ['Lesson', 'What you learn'], rows: rows.map(r => [`{lesson:${r[0]}}`, r[1]]) };
};

const ES = {
  lessons: [
    ['m1', 'Cómo viaja una aurora del Sol a tu cielo y qué dato mide cada paso', 'Todos'],
    ['m2', 'Leer el Kp, el Hp30, la escala G y los avisos oficiales de NOAA', 'Kp ahora, gráfica de 3 días, avisos NOAA'],
    ['m3', 'Velocidad, densidad y Bz: el dato que más manda en la próxima hora', 'Bz y viento solar'],
    ['m4', 'Qué es una llamarada, las clases A a X y por qué no basta', 'Gráfica de rayos X'],
    ['m5', 'Eyecciones de masa coronal: cuándo llegan y cuánto fiarse', 'Coronógrafo y lista de eyecciones'],
    ['m6', 'Agujeros coronales y la regla de los 27 días', 'Imagen del Sol, viento rápido, próximas 3 semanas'],
    ['m7', 'Magnetómetros: ver la aurora en directo desde el suelo', 'Magnetómetros de Laponia y aviso en directo'],
    ['m8', 'El óvalo de auroras: el mapa, el globo y hasta dónde llega', 'Mapa de probabilidad y globo 3D'],
    ['m9', 'Caso práctico: de los datos a salir (o no) esta noche', 'Todo junto'],
  ],
};

const MASTER = {
  id: 'master', dests: [], slug: { es: 'master-auroras', en: 'aurora-masterclass' },
  es: {
    title: 'Máster en auroras: curso gratis para entender las auroras y su previsión',
    h1: 'Máster en auroras: aprende a entender las auroras',
    short: 'Máster en auroras (curso gratis)',
    desc: 'Curso gratis para entender las auroras boreales y aprender a interpretar su previsión: índice Kp, viento solar, Bz, llamaradas, eyecciones, agujeros coronales y magnetómetros.',
    lead: '¿Quieres entender las auroras boreales y saber leer su previsión? Este curso gratuito lo tiene todo en esta página: nueve lecciones cortas, de lo más básico a lo que miran los expertos. Pulsa en cada una para abrirla. Sin fórmulas y con ejemplos: al terminar sabrás por qué una noche con Kp 3 puede ser espectacular y otra con Kp 5 un fracaso, y decidirás tú si merece la pena salir.',
    sec: [
      { h: 'Qué vas a aprender', p: ['Cómo entender las auroras boreales de verdad: por qué se forman, cómo interpretar el índice Kp, cómo leer el viento solar y el Bz, qué significa una llamarada o una eyección de masa coronal, para qué sirve un magnetómetro y cómo leer el mapa del óvalo. En resumen: cómo leer una previsión de auroras y decidir si salir esta noche.'] },
      { h: 'Para quién es este máster', p: ['Para cualquiera que haya abierto una web de auroras y se haya quedado mirando números sin saber qué significan. No hace falta saber física. Si sabes leer un parte del tiempo, puedes con esto.', 'También sirve si ya sabes lo básico (que el Kp alto es bueno) y quieres dar el salto: entender por qué la aurora explota a las 23:10 y no a las 21:00, o por qué una llamarada enorme a veces no trae nada.', 'En los viajes en grupo que coordinamos a Laponia, esta era la conversación de cada noche. Aquí la hemos ordenado para que la puedas aprender en una tarde.'] },
      { h: 'El temario', p: ['Las nueve lecciones están aquí debajo, en esta misma página. Cada una se lee en unos 5 minutos y termina con el dato concreto que puedes mirar en directo en nuestra web. Te recomendamos seguirlas en orden: cada una se apoya en la anterior. Pulsa en una lección de la tabla para ir directo a ella.'], table: syllabus('es') },
      { h: 'Cómo sacarle partido', p: ['Abre el {kp} en otra pestaña mientras lees. Cuando una lección hable de un dato, búscalo allí y mira qué marca ahora mismo. Así lo que lees se convierte en algo que reconoces.', 'Si tienes poco tiempo, lee la lección 1 (la cadena completa), la 3 (el Bz) y la 9 (el caso práctico). Con esas tres ya decides mejor que la mayoría.', 'Y recuerda: el dato más importante para ver una aurora no viene del espacio. Son las nubes. Ningún Kp sirve con el cielo tapado.'] },
      { h: 'Los tres niveles', p: ['Lo hemos dividido en tres bloques para que sepas dónde estás:'], ul: ['Nivel 1, entender: lecciones 1 y 2. Qué es una aurora, qué mide el Kp y qué significan los avisos oficiales.', 'Nivel 2, anticipar: lecciones 3 a 6. Lo que pasa en el Sol y en el viento solar horas o días antes de la aurora.', 'Nivel 3, cazar: lecciones 7 a 9. Cómo saber que la aurora está pasando ahora y cómo juntarlo todo en una decisión.'] },
    ],
    faq: [['¿Cómo se entienden las auroras boreales?', 'Siguiendo la cadena del Sol a tu cielo: lo que sale del Sol, el viento solar que lo trae, el campo magnético de la Tierra que lo deja entrar y el óvalo donde brilla. La lección 1 lo explica en 5 minutos.'], ['¿Cómo se interpreta una previsión de auroras?', 'Mirando en orden nubes, oscuridad y luna, después el Kp previsto y los avisos, luego el Bz y el viento solar, y por último los magnetómetros. Es la rutina de la lección 9.'], ['¿Dónde aprender sobre auroras gratis?', 'Este máster es gratuito: nueve lecciones cortas, con tablas y ejemplos, para entender cada dato de la previsión.'], ['¿El máster en auroras es gratis?', 'Sí. Son nueve lecciones gratuitas en una sola página, sin registro.'], ['¿Necesito saber física para entenderlo?', 'No. Está escrito para viajeros. Hay alguna cifra, pero siempre explicada con ejemplos.'], ['¿Por dónde empiezo si tengo poco tiempo?', 'Lee la lección 1, la 3 (el Bz) y la 9 (el caso práctico).'], ['¿Dónde veo los datos de los que habla?', 'En nuestra página del índice Kp en directo: avisos de NOAA, viento solar, rayos X, eyecciones, magnetómetros y el óvalo en 3D.']],
  },
};

const M1 = {
  id: 'm1', dests: [], slug: { es: 'master-auroras-1-del-sol-a-tu-cielo', en: 'aurora-masterclass-1-sun-to-sky' },
  es: {
    title: 'Lección 1: cómo se forma una aurora boreal, del Sol a tu cielo',
    short: 'Lección 1: del Sol a tu cielo',
    desc: 'Primera lección del máster en auroras: la cadena completa desde el Sol hasta tu cielo y qué dato de la previsión mide cada paso.',
    lead: 'Lección 1 de 9. Antes de mirar ningún número conviene tener el mapa completo. Una aurora es el último paso de una cadena que empieza en el Sol y termina sobre tu cabeza. Cada dato de la previsión mide un eslabón de esa cadena. Si entiendes la cadena, entiendes la previsión.',
    sec: [
      { h: 'La cadena en una frase', p: ['El Sol suelta partículas cargadas, el viento solar las trae hasta la Tierra, el campo magnético terrestre las deja entrar si el viento viene «bien orientado», y al chocar con el aire a 100-300 km de altura lo hacen brillar. Eso es la aurora.', 'Parece simple, pero cada paso puede fallar. Por eso hay tantos datos: cada uno vigila una parte distinta.'] },
      { h: 'Los cinco eslabones y su dato', p: ['Esta tabla es la columna vertebral del máster. Vuelve a ella cuando te pierdas:'],
        table: { head: ['Eslabón', 'Qué pasa', 'Qué dato lo mide', 'Antelación'], rows: [['1. El Sol', 'Llamaradas, eyecciones y agujeros coronales', 'Rayos X, coronógrafo, imagen del Sol', 'De 1 a 27 días'], ['2. El viaje', 'El viento solar cruza 150 millones de km', 'Previsión de llegada de eyecciones', 'De 1 a 4 días'], ['3. La puerta', 'El viento llega a 1,5 millones de km y se mide', 'Velocidad, densidad y Bz', 'De 15 a 60 minutos'], ['4. La Tierra responde', 'El campo magnético se agita', 'Kp, Hp30, magnetómetros', 'Ahora mismo'], ['5. Tu cielo', 'El aire brilla dentro del óvalo', 'Óvalo OVATION, nubes, oscuridad, luna', 'Ahora y próxima media hora']], wide: true },
        after: ['Fíjate en la última columna. Cuanto más cerca de la Tierra está el dato, más fiable es pero menos tiempo te da para reaccionar. Lo que pasa en el Sol te avisa con días, pero con mucha duda. Lo que miden los magnetómetros es casi seguro, pero ya está pasando.'] },
      { h: 'Eslabón 1: el Sol', p: ['Todo empieza aquí. El Sol tiene tres maneras de mandarnos auroras: las llamaradas (destellos de luz y rayos X que llegan en 8 minutos pero no traen auroras por sí solas), las eyecciones de masa coronal (nubes enormes de partículas que tardan de 1 a 4 días) y los agujeros coronales (zonas por donde se escapa viento rápido, que vuelven cada 27 días).', 'Lo veremos en las lecciones 4, 5 y 6. Por ahora quédate con esto: una llamarada es un aviso, una eyección es el paquete y un agujero coronal es un grifo abierto.'] },
      { h: 'Eslabón 2: el viaje', p: ['Entre el Sol y la Tierra hay 150 millones de kilómetros. El viento solar normal los recorre en 4 o 5 días; una eyección rápida, en menos de 24 horas. Durante el viaje no podemos medirlo bien: solo modelos que calculan cuándo llegará. Por eso las previsiones a 2 o 3 días fallan por horas.'] },
      { h: 'Eslabón 3: la puerta (el punto L1)', p: ['A 1,5 millones de kilómetros de la Tierra, en dirección al Sol, hay satélites que miden el viento solar justo antes de que nos llegue. Es como tener un vigía en la montaña: ves la tormenta antes de que llegue al valle.', 'Desde ahí sabemos la velocidad, la densidad y, sobre todo, la orientación del campo magnético (el Bz). Es el dato que más manda en la próxima hora. Lección 3.'] },
      { h: 'Eslabón 4: la Tierra responde', p: ['Cuando el viento solar «engancha» con el campo magnético de la Tierra, este se agita. El índice Kp resume esa agitación en un número de 0 a 9. Los magnetómetros la miden en el suelo, minuto a minuto. Lecciones 2 y 7.'] },
      { h: 'Eslabón 5: tu cielo', p: ['La energía acaba en un anillo alrededor del polo magnético: el óvalo de auroras. Si estás debajo, o cerca del borde, y el cielo está oscuro y despejado, la ves. Cuanto más se agita la Tierra, más se ensancha el óvalo hacia el sur. Lección 8.', 'Y aquí entran las tres cosas que no tienen nada que ver con el Sol: nubes, oscuridad y luna. Son las que más noches estropean.'] },
      { h: 'Lo que tienes que llevarte', ul: ['La aurora es una cadena de cinco pasos; cada dato vigila uno.', 'Cuanto más cerca de la Tierra, más fiable el dato y menos antelación.', 'Ningún dato del espacio sirve si tu cielo está nublado.'], p: ['En la próxima lección empezamos por el dato más famoso y más malinterpretado: el Kp.'] },
    ],
    faq: [['¿Qué causa una aurora?', 'Partículas del viento solar que entran por el campo magnético de la Tierra y hacen brillar el aire a 100-300 km de altura.'], ['¿Cuánto tarda en llegar lo que sale del Sol?', 'La luz de una llamarada, 8 minutos. Una eyección de masa coronal, de 1 a 4 días. El viento solar normal, unos 4 o 5 días.'], ['¿Qué dato es el más fiable para saber si hay aurora ahora?', 'Los magnetómetros y el Bz del viento solar, porque miden lo que ya está llegando.']],
  },
};

const M2 = {
  id: 'm2', dests: [], slug: { es: 'master-auroras-2-kp-y-avisos', en: 'aurora-masterclass-2-kp-and-alerts' },
  es: {
    title: 'Lección 2: cómo interpretar el índice Kp, la escala G y los avisos de NOAA',
    short: 'Lección 2: Kp, escala G y avisos',
    desc: 'Segunda lección del máster en auroras: qué mide el Kp, en qué se diferencia del Hp30, qué es la escala G y cómo leer los avisos, vigilancias y alertas de NOAA.',
    lead: 'Lección 2 de 9. El Kp es el número que todo el mundo mira y casi nadie entiende del todo. Aquí verás qué mide de verdad, por qué siempre va un poco tarde y cómo encajan con él la escala G y los avisos oficiales de NOAA que ponemos traducidos en nuestra página.',
    sec: [
      { h: 'Qué mide el Kp', p: ['El Kp mide cuánto se ha agitado el campo magnético de la Tierra en un bloque de 3 horas, en una escala de 0 a 9. Se calcula con magnetómetros repartidos por el mundo. El definitivo lo publica el centro GFZ de Potsdam; NOAA da una estimación casi en directo.', 'Va en tercios: 4-, 4o, 4+. Un 4+ está más cerca de 5 que de 4. En nuestra página lo ves con decimales (4,7, por ejemplo), que es lo mismo.'] },
      { h: 'El problema del Kp: siempre llega tarde', p: ['Al ser un resumen de 3 horas, el Kp describe lo que ya pasó. Una aurora puede explotar a las 22:15 y el Kp de 21:00 a 24:00 no lo reflejará del todo hasta que termine el bloque.', 'Por eso existe el Hp30: el mismo concepto, pero en bloques de 30 minutos, también del GFZ. Si quieres saber cómo está ahora, mira el Hp30. Si quieres comparar noches, mira el Kp.', 'Y para la próxima hora, ni uno ni otro: mira el Bz y el viento solar (lección 3).'] },
      { h: 'Qué Kp necesitas según dónde estés', p: ['El Kp te dice hasta dónde baja el óvalo. Esta es la regla aproximada, con el cielo despejado y oscuro:'],
        table: { head: ['Kp', 'Dónde suele verse', 'En la escala G'], rows: [['1-2', 'Norte de Laponia, Tromsø, Islandia, Alaska, norte de Canadá', '-'], ['3', 'Laponia entera, norte de Noruega, Islandia de lado a lado', '-'], ['4', 'Sur de Laponia, centro de Suecia y Finlandia', '-'], ['5', 'Norte de Escocia, sur de Escandinavia', 'G1 (menor)'], ['6', 'Escocia entera, Dinamarca, norte de Alemania', 'G2 (moderada)'], ['7', 'Inglaterra, Países Bajos, Alemania, Polonia', 'G3 (fuerte)'], ['8', 'Francia, norte de Italia, a veces norte de España', 'G4 (severa)'], ['9', 'España y el Mediterráneo, en el horizonte norte', 'G5 (extrema)']], wide: true },
        after: ['En el norte de Laponia no necesitas un Kp alto. Muchas de las mejores noches que hemos visto allí fueron con Kp 2 o 3 y el cielo limpio. Un Kp alto es imprescindible solo si estás lejos del óvalo.'] },
      { h: 'La escala G: el Kp con nombre de tormenta', p: ['NOAA traduce el Kp a una escala de tormentas geomagnéticas, de G1 a G5, pensada para los efectos en satélites y redes eléctricas. Para auroras basta con saber que G1 equivale a Kp 5 y que cada escalón sube uno: G2 es Kp 6, G3 es Kp 7, G4 es Kp 8 y G5 es Kp 9.', 'Si oyes en las noticias «tormenta G3», tradúcelo: hay opciones serias en Inglaterra o Alemania. Tienes más en la guía de la {guide:escala-g}.'] },
      { h: 'Los avisos oficiales de NOAA, uno a uno', p: ['El centro de predicción espacial de NOAA emite boletines que nosotros mostramos traducidos. Hay cuatro tipos, y es importante distinguirlos porque no significan lo mismo:'],
        table: { head: ['Tipo', 'Qué significa', 'Antelación', 'Qué hacer'], rows: [['Vigilancia (Watch)', 'Se prevé una tormenta G1 o más en los próximos días, casi siempre por una eyección', '1 a 3 días', 'Mirar el pronóstico del tiempo y preparar la salida'], ['Aviso (Warning)', 'Se espera alcanzar un Kp concreto en las próximas horas', 'Minutos a horas', 'Estar listo y mirar el Bz'], ['Alerta (Alert)', 'Ese Kp ya se ha alcanzado', 'Ahora', 'Si está despejado y oscuro, salir'], ['Resumen (Summary)', 'Cuenta un suceso que ya terminó, por ejemplo una llamarada', 'Después', 'Solo informativo']], wide: true },
        after: ['Una vigilancia incluye una tabla con el nivel G previsto para cada día. En nuestra página la ves como fichas por día. Ojo: es la estimación de los predictores, con la incertidumbre de llegada que veremos en la lección 5.'] },
      { h: 'Cómo leer la gráfica de 3 días de nuestra página', p: ['En el {kp} tienes una gráfica de barras: las rellenas son el Kp ya medido y las huecas, la previsión de NOAA. Toca una barra para ver la hora. Cuando una barra hueca sube de 5, suele coincidir con una vigilancia de NOAA.', 'La previsión a 3 días es fiable para saber si viene «algo», pero no para la hora exacta. La hora la afinan el viento solar y los magnetómetros.'] },
      { h: 'Lo que tienes que llevarte', ul: ['El Kp resume 3 horas y va tarde; el Hp30, media hora.', 'G1 = Kp 5, y cada G sube uno.', 'Vigilancia = días antes; aviso = horas; alerta = ya está pasando.', 'En el norte de Laponia, un Kp bajo con cielo limpio puede dar una gran noche.'] },
    ],
    faq: [['¿Qué Kp necesito para ver auroras?', 'En el norte de Laponia o Islandia, 2-3. En Escocia o el sur de Escandinavia, 5. En Inglaterra o Alemania, 7. En España, 8 o 9.'], ['¿Qué diferencia hay entre Kp y Hp30?', 'Los dos miden la agitación magnética, pero el Kp en bloques de 3 horas y el Hp30 en bloques de 30 minutos, así que el Hp30 reacciona antes.'], ['¿Qué es una alerta de NOAA?', 'Un boletín que dice que ya se ha alcanzado cierto Kp. La vigilancia avisa días antes y el aviso, horas antes.']],
  },
};

const M3 = {
  id: 'm3', dests: [], slug: { es: 'master-auroras-3-viento-solar-y-bz', en: 'aurora-masterclass-3-solar-wind-bz' },
  es: {
    title: 'Lección 3: cómo leer el viento solar y el Bz para ver auroras',
    short: 'Lección 3: viento solar y Bz',
    desc: 'Tercera lección del máster en auroras: qué son la velocidad, la densidad y el Bz del viento solar, qué valores son buenos y cuánto margen te dan.',
    lead: 'Lección 3 de 9. Si solo pudieras mirar un dato del espacio para saber si habrá aurora en la próxima hora, sería este: el Bz. Aquí aprenderás qué es, por qué un número negativo es una buena noticia y cómo combinarlo con la velocidad y la densidad del viento solar.',
    sec: [
      { h: 'El vigía en L1', p: ['Recuerda la lección 1: a 1,5 millones de kilómetros hay satélites que miden el viento solar antes de que llegue. Lo que miden tarda en llegarnos entre 15 y 60 minutos, según lo rápido que venga. Ese es tu margen.'], html: l1Chart('es', 'Minutos de aviso desde L1 según la velocidad del viento solar (km/s)'), after: ['Con viento lento (300-400 km/s) tienes cerca de una hora. Con una eyección rápida, apenas un cuarto de hora. Por eso en las noches de tormenta conviene estar ya cerca del sitio oscuro.'] },
      { h: 'El Bz: la llave de la puerta', p: ['El viento solar lleva su propio campo magnético. El Bz es su componente norte-sur, medida en nanoteslas (nT). Cuando apunta al sur (Bz negativo), engancha con el campo de la Tierra, que apunta al norte, y la puerta se abre: la energía entra y se acumula. Cuando apunta al norte (Bz positivo), la puerta queda casi cerrada.', 'Por eso puedes tener un viento rapidísimo y ninguna aurora: si el Bz está en positivo, gran parte de esa energía resbala. Y al revés: con viento normal y un Bz negativo sostenido, la aurora se enciende.'] },
      { h: 'Qué valores son buenos', p: ['Esta tabla es una guía práctica. Lo que importa no es un valor suelto, sino que se mantenga:'],
        table: { head: ['Bz', 'Qué suele pasar'], rows: [['Positivo (+)', 'Poca energía entra. Aurora débil o ninguna fuera del norte'], ['De 0 a -5 nT', 'Algo de actividad en latitudes altas'], ['De -5 a -10 nT durante 30 min o más', 'Buena actividad en Laponia, Islandia, Tromsø'], ['Menos de -10 nT sostenido', 'Activo: el óvalo se ensancha hacia el sur'], ['Menos de -20 nT sostenido', 'Típico de las grandes tormentas']] },
        after: ['La palabra clave es «sostenido». Un Bz que baja a -10 durante dos minutos y vuelve a +5 no sirve de mucho. Uno que se queda en -7 durante una hora, sí.'] },
      { h: 'Velocidad y densidad: cuánta energía viene', p: ['La velocidad dice lo rápido que llega el viento solar. Lo normal es 300-450 km/s; el viento de un agujero coronal, 550-750 km/s; una eyección fuerte puede pasar de 1.000 km/s.', 'La densidad dice cuántas partículas trae por centímetro cúbico. Lo normal es de 1 a 10. Un salto brusco de densidad y velocidad a la vez es la firma de una onda de choque: la eyección acaba de llegar. NOAA lo avisa como «impulso súbito» y nosotros lo traducimos en la página.'],
        table: { head: ['Velocidad (km/s)', 'Qué indica'], rows: [['300-450', 'Viento normal'], ['450-600', 'Algo más de energía, bueno si el Bz acompaña'], ['600-800', 'Viento rápido, típico de agujero coronal'], ['Más de 800', 'Eyección o tormenta en curso']] } },
      { h: 'Cómo juntarlo: la regla práctica', p: ['Piensa en el viento solar como un río y en el Bz como una compuerta. La velocidad y la densidad dicen cuánta agua trae el río; el Bz dice si la compuerta está abierta. Necesitas las dos cosas, pero la compuerta manda.', 'En nuestra página verás el Bz con una etiqueta que dice si va hacia el sur o hacia el norte. Si lleva un rato en sur y la velocidad está por encima de 450, prepárate: lo más probable es que en los próximos 30-60 minutos el Hp30 y los magnetómetros empiecen a moverse.', 'Profundizamos en la guía del {guide:bz}.'] },
      { h: 'Una advertencia', p: ['El Bz cambia rápido y es difícil de prever con más de una hora. Nadie sabe con días de antelación cómo vendrá orientada una eyección: es la gran incógnita de las previsiones de tormenta. Por eso una eyección anunciada como fuerte puede quedarse en nada si llega con el Bz hacia el norte.'] },
      { h: 'Lo que tienes que llevarte', ul: ['Bz negativo (hacia el sur) abre la puerta; positivo la cierra.', 'Lo que cuenta es que se mantenga negativo al menos media hora.', 'La velocidad y la densidad dicen cuánta energía viene; el Bz decide si entra.', 'Desde L1 tienes de 15 a 60 minutos de margen.'] },
    ],
    faq: [['¿Qué es el Bz en auroras?', 'La componente norte-sur del campo magnético del viento solar. Si es negativa (hacia el sur), la energía entra en la Tierra y hay más auroras.'], ['¿Qué Bz es bueno para ver auroras?', 'Por debajo de -5 nT durante media hora o más ya da buena actividad en Laponia. Por debajo de -10 nT sostenido, el óvalo baja hacia el sur.'], ['¿Cuánto margen da el viento solar medido en L1?', 'Entre 15 y 60 minutos, según la velocidad del viento.']],
  },
};

const M4 = {
  id: 'm4', dests: [], slug: { es: 'master-auroras-4-llamaradas', en: 'aurora-masterclass-4-solar-flares' },
  es: {
    title: 'Lección 4: qué es una llamarada solar y cómo leer los rayos X (clases A a X)',
    short: 'Lección 4: llamaradas y rayos X',
    desc: 'Cuarta lección del máster en auroras: qué es una llamarada solar, las clases A, B, C, M y X, cómo leer la gráfica de rayos X y por qué una llamarada sola no trae auroras.',
    lead: 'Lección 4 de 9. Cada vez que hay una llamarada grande, aparecen titulares sobre auroras. Muchas veces no llega nada. Aquí verás qué es una llamarada, cómo se mide y qué tiene que pasar después para que acabe en aurora.',
    sec: [
      { h: 'Qué es una llamarada', p: ['Es un destello en la superficie del Sol: una región con el campo magnético muy retorcido libera de golpe su energía en forma de luz, sobre todo rayos X. Esa luz viaja a la velocidad de la luz y llega en unos 8 minutos.', 'La luz no hace auroras. Lo que puede hacerlas es lo que a veces sale disparado a la vez: una eyección de masa coronal (lección 5). La llamarada es el fogonazo; la eyección, la bala.'] },
      { h: 'Las clases: de A a X', p: ['Las llamaradas se clasifican por la potencia de rayos X que mide el satélite GOES. Cada letra es diez veces más fuerte que la anterior, y el número afina dentro de la letra: una M5 es cinco veces una M1, y una X1 es diez veces una M1.'],
        table: { head: ['Clase', 'Potencia (W/m²)', 'Qué supone'], rows: [['A', 'Menos de 10⁻⁷', 'Fondo tranquilo'], ['B', 'Desde 10⁻⁷', 'Tranquilo'], ['C', 'Desde 10⁻⁶', 'Pequeña, muy frecuente'], ['M', 'Desde 10⁻⁵', 'Media. Puede cortar la radio de onda corta en el lado de día'], ['X', 'Desde 10⁻⁴', 'Fuerte. Las X10 o más son raras']] },
        after: ['NOAA tiene además una escala de apagones de radio, de R1 a R5, que va ligada a estas clases: R1 desde M1, R3 desde X1. Es para radioaficionados y aviación, no para auroras.'] },
      { h: 'Cómo leer nuestra gráfica de rayos X', p: ['En la zona experta del {kp} tienes la gráfica de las últimas 24 horas. El eje va de A a X y es logarítmico: cada raya es diez veces la anterior. La línea plana es el fondo; cada pico es una llamarada. Debajo te decimos la clase de ahora mismo.', 'Si ves un pico que sube a M o X, no corras a por el abrigo. Apúntalo y espera a la siguiente pista: si en las horas siguientes NASA registra una eyección hacia la Tierra, entonces sí, la cosa se pone interesante.'] },
      { h: 'Por qué muchas llamaradas no traen nada', ul: ['No todas sueltan una eyección. Bastantes llamaradas, incluso fuertes, se quedan en el destello.', 'Si la eyección sale, tiene que venir hacia nosotros. Las que salen del borde del Sol van hacia otro lado.', 'Si llega, tiene que traer el Bz hacia el sur (lección 3).', 'Y aunque todo salga bien, en tu sitio tiene que estar despejado y de noche.'], p: ['Por eso la llamarada es la pista más temprana, pero también la más floja. Dicho de otra forma: una llamarada X en el centro del disco solar es un motivo para estar atento los dos o tres días siguientes, no una promesa.'] },
      { h: 'Dónde está la región importa', p: ['Las llamaradas que salen cerca del centro del disco, mirando hacia la Tierra, son las que más opciones tienen de mandarnos una eyección de frente. Las del borde pueden ser espectaculares en las imágenes pero suelen pasar de largo.', 'En la imagen del Sol de nuestra página, las regiones activas son los puntos muy brillantes. Si ves uno grande y brillante en el centro, es el sitio a vigilar.'] },
      { h: 'Lo que tienes que llevarte', ul: ['La llamarada es luz: llega en 8 minutos y no hace auroras por sí sola.', 'Clases A, B, C, M y X; cada letra es diez veces la anterior.', 'Lo que importa es si después sale una eyección hacia la Tierra.', 'Mejor si sale del centro del disco solar.'] },
    ],
    faq: [['¿Una llamarada solar provoca auroras?', 'No directamente. Lo que puede provocarlas es la eyección de masa coronal que a veces sale con ella, si viene hacia la Tierra.'], ['¿Qué significa una llamarada clase X?', 'Que es de las más fuertes: diez veces más potente que una M1 en rayos X. Puede ir acompañada de una eyección, pero no siempre.'], ['¿Cuánto tarda en llegar una llamarada?', 'Su luz, unos 8 minutos. Una eyección asociada, de 1 a 4 días.']],
  },
};

const M5 = {
  id: 'm5', dests: [], slug: { es: 'master-auroras-5-eyecciones-de-masa-coronal', en: 'aurora-masterclass-5-cme' },
  es: {
    title: 'Lección 5: qué es una eyección de masa coronal y cuándo llega a la Tierra',
    short: 'Lección 5: eyecciones de masa coronal',
    desc: 'Quinta lección del máster en auroras: qué es una eyección de masa coronal, cómo se ve en el coronógrafo, cuánto tarda en llegar según su velocidad y por qué la hora de llegada falla.',
    lead: 'Lección 5 de 9. Las grandes tormentas de auroras, las que se ven desde España o Italia, casi siempre vienen de una eyección de masa coronal. Aquí aprenderás a reconocerlas, a calcular cuándo llegan y a no fiarte demasiado de la hora exacta.',
    sec: [
      { h: 'Qué es una eyección', p: ['Es una nube gigantesca de partículas y campo magnético que el Sol lanza al espacio. Puede tener miles de millones de toneladas y viajar a cientos o miles de kilómetros por segundo. Si viene hacia la Tierra y llega con el Bz hacia el sur, provoca una tormenta geomagnética.', 'En inglés se llaman CME (coronal mass ejection), y así las verás en muchas webs.'] },
      { h: 'Cómo se ven: el coronógrafo', p: ['El coronógrafo es una cámara que tapa el disco del Sol con un círculo para poder ver lo que sale a su alrededor, como cuando te tapas el sol con la mano. El que mostramos es el LASCO C3 del satélite SOHO, de la ESA y la NASA.', 'Cómo leerlo: una nube que sale hacia un lado se aleja de nosotros. Una nube que se abre en anillo alrededor de todo el disco, lo que se llama un «halo», viene hacia la Tierra o justo en dirección contraria. Las de halo completo son las que más nos interesan.'] },
      { h: 'Cuánto tarda en llegar', p: ['Es una cuenta sencilla: 150 millones de kilómetros divididos por la velocidad. En la realidad las eyecciones rápidas frenan por el camino y las lentas aceleran un poco, pero sirve como orden de magnitud:'], html: cmeChart('es', 'Horas hasta la Tierra según la velocidad de la eyección (km/s)'), after: ['Una eyección normal, a 500-800 km/s, tarda de dos a tres días y medio. Las extremas, como la de 1859 (el evento Carrington), llegaron en menos de un día. En nuestra lista verás la velocidad que estimó NASA para cada una.'] },
      { h: 'Nuestra lista de eyecciones', p: ['En la zona experta del {kp} mostramos las eyecciones que la base de datos DONKI de NASA ha registrado en los últimos 10 días. Si NASA ha calculado que una viene hacia la Tierra, la ponemos arriba con la fecha y hora de llegada prevista y, si la hay, el Kp que espera. Las que no vienen las resumimos en una línea.', 'Detrás de esa llegada prevista hay un modelo (WSA-Enlil) que simula cómo se propaga la nube. Es la misma herramienta que usan NOAA y las agencias espaciales.'] },
      { h: 'Cuánto fiarse de la hora de llegada', p: ['Aquí está la parte que casi nadie cuenta: la hora de llegada de una eyección suele fallar por varias horas, a veces por medio día o más. Y lo que no se sabe hasta que llega a L1 es su Bz (lección 3), que es lo que decide si será una gran noche o un fiasco.', 'La manera sensata de usarlo:'],
        ul: ['Una eyección con llegada prevista es motivo para mirar el tiempo y preparar la salida en una ventana amplia: desde medio día antes hasta medio día después.', 'Cuando llega, lo verás en el viento solar: salto brusco de velocidad y densidad, y NOAA emitirá un aviso de impulso súbito.', 'A partir de ahí, manda el Bz. Si se va al sur y se queda, sal.'] },
      { h: 'Un ejemplo de cómo se encadenan las pistas', p: ['Así suele ir una tormenta de verdad, paso a paso: una región activa en el centro del disco suelta una llamarada fuerte (lección 4); el coronógrafo muestra un halo; NASA estima la velocidad y la llegada; NOAA emite una vigilancia con el nivel G por día (lección 2); uno o dos días después, el viento solar salta en L1; el Bz se va al sur; el Hp30 y los magnetómetros se disparan, y el óvalo baja.', 'Cuando lo hayas visto una vez en nuestra página, lo reconocerás siempre.'] },
      { h: 'Lo que tienes que llevarte', ul: ['Las grandes tormentas vienen de eyecciones.', 'En el coronógrafo, un halo completo puede venir hacia nosotros.', 'Tardan de menos de un día a cuatro días, según su velocidad.', 'La hora de llegada falla por horas y el Bz no se conoce hasta que llega: prepara una ventana amplia.'] },
    ],
    faq: [['¿Qué es una eyección de masa coronal?', 'Una nube enorme de partículas y campo magnético que lanza el Sol. Si viene hacia la Tierra con el campo hacia el sur, provoca tormentas y auroras fuertes.'], ['¿Cuánto tarda una eyección en llegar a la Tierra?', 'Depende de su velocidad: a 500 km/s unos 3 días y medio; a 1.000 km/s, menos de 2 días; las más rápidas, menos de un día.'], ['¿Es fiable la hora de llegada prevista?', 'Solo aproximada: suele fallar por varias horas. Lo que confirma la llegada es el salto en el viento solar.']],
  },
};

const M6 = {
  id: 'm6', dests: [], slug: { es: 'master-auroras-6-agujeros-coronales', en: 'aurora-masterclass-6-coronal-holes' },
  es: {
    title: 'Lección 6: qué es un agujero coronal y por qué las auroras vuelven cada 27 días',
    short: 'Lección 6: agujeros coronales',
    desc: 'Sexta lección del máster en auroras: qué es un agujero coronal, cómo se ve en la imagen del Sol, qué auroras trae su viento rápido y por qué se repiten cada 27 días.',
    lead: 'Lección 6 de 9. No todas las auroras vienen de explosiones. Muchas de las noches buenas en Laponia las traen los agujeros coronales: zonas del Sol por donde se escapa viento rápido de forma continua. Lo mejor es que son bastante previsibles.',
    sec: [
      { h: 'Qué es un agujero coronal', p: ['Es una zona de la corona del Sol donde el campo magnético no se cierra sobre sí mismo, sino que se abre al espacio. Por ahí el viento solar sale mucho más rápido de lo normal: 550-750 km/s en lugar de 300-450.', 'En la imagen ultravioleta del Sol que mostramos en nuestra página (NASA SDO, 193 Å) se ven como manchas oscuras, a veces enormes. Oscuras porque allí hay menos material caliente brillando.'] },
      { h: 'Qué auroras traen', p: ['Cuando ese chorro rápido llega a la Tierra suele dar Kp 4 o 5 durante uno o dos días. A veces, sobre todo cerca de los equinoccios, llega a G1 o G2. No son las tormentas de los titulares, pero para Laponia, Tromsø o Islandia son oro: noches activas, largas y bastante previsibles.', 'Antes del chorro rápido suele llegar una zona de choque, donde el viento rápido alcanza al lento que iba delante y lo comprime. Ahí la densidad y el campo magnético suben, y suele ser el momento más activo.'] },
      { h: 'La regla de los 27 días', p: ['El Sol gira sobre sí mismo y, visto desde la Tierra, da una vuelta cada 27 días aproximadamente. Un agujero coronal grande puede durar varios meses. Así que si hoy te llega su viento, es bastante probable que vuelva a llegar dentro de 27 días.', 'En eso se basa la previsión de NOAA a 27 días, que usamos en el bloque «Próximas 3 semanas» de cada destino. Por eso esa previsión es útil para planear un viaje, aunque baje de fiabilidad cuanto más lejos mira.'],
        table: { head: ['Si hoy hay actividad por un agujero coronal', 'Fecha a vigilar'], rows: [['Hoy', 'Dentro de 27 días'], ['Hoy + 1 rotación', 'Dentro de 54 días (si el agujero sigue vivo)'], ['Hoy + 2 rotaciones', 'Dentro de 81 días (cada vez menos seguro)']] } },
      { h: 'Nuestra lista de viento rápido', p: ['En la zona experta del {kp} mostramos las llegadas de viento rápido (en inglés HSS, high speed stream) que NASA ha registrado en los últimos 10 días. Si ves una, apunta la fecha y súmale 27 días: es tu siguiente candidata.', 'También puedes reconocerlas tú en el viento solar: una subida de velocidad que se mantiene por encima de 550 km/s durante uno o más días, sin el salto brusco de una eyección.'] },
      { h: 'Agujeros coronales y equinoccios', p: ['Cerca de los equinoccios de marzo y septiembre, la orientación de la Tierra hace que el Bz del viento solar «enganche» mejor. Por eso un mismo agujero coronal suele dar más en esas fechas. Lo explicamos con datos de 30 años en la guía del {guide:equinoccio}.'] },
      { h: 'Lo que tienes que llevarte', ul: ['Un agujero coronal es una mancha oscura en la imagen ultravioleta del Sol.', 'Su viento rápido suele dar Kp 4-5 durante uno o dos días.', 'Se repiten cada 27 días: suma 27 a la fecha de una buena noche.', 'Son la base de nuestra previsión a 3 semanas.'] },
    ],
    faq: [['¿Qué es un agujero coronal?', 'Una zona del Sol con el campo magnético abierto, por donde sale viento solar rápido. Se ve oscura en las imágenes ultravioleta.'], ['¿Los agujeros coronales traen auroras?', 'Sí. Su viento rápido suele dar Kp 4 o 5 durante uno o dos días, ideal para Laponia, Tromsø o Islandia.'], ['¿Por qué se repiten las auroras cada 27 días?', 'Porque el Sol da una vuelta cada 27 días vista desde la Tierra y los agujeros coronales grandes duran meses.']],
  },
};

const M7 = {
  id: 'm7', dests: [], slug: { es: 'master-auroras-7-magnetometros', en: 'aurora-masterclass-7-magnetometers' },
  es: {
    title: 'Lección 7: cómo leer un magnetómetro para saber si hay aurora ahora',
    short: 'Lección 7: magnetómetros',
    desc: 'Séptima lección del máster en auroras: qué mide un magnetómetro, cómo leer sus gráficas, qué es una subtormenta y cómo usar nuestro aviso en directo de Laponia.',
    lead: 'Lección 7 de 9. Todo lo anterior es previsión. Los magnetómetros no prevén: miden. Cuando una aurora fuerte pasa por encima de una estación, su gráfica se desploma. Es lo más parecido a ver el cielo de Laponia desde casa.',
    sec: [
      { h: 'Qué mide un magnetómetro', p: ['Un magnetómetro mide el campo magnético de la Tierra en un punto, minuto a minuto, en nanoteslas (nT). Las auroras van acompañadas de corrientes eléctricas enormes a unos 100 km de altura. Esas corrientes alteran el campo magnético en el suelo, y el magnetómetro lo nota.', 'Los que mostramos son de la red IMAGE del Instituto Meteorológico de Finlandia: estaciones como Kevo, Kilpisjärvi, Ivalo, Pello o Ranua, justo bajo el óvalo de auroras. Usamos la componente norte-sur (X), que es la que más reacciona.'] },
      { h: 'Cómo leer las gráficas', p: ['En nuestra página cada estación tiene una gráfica de las últimas 24 horas. Hemos restado el valor normal del día, así que el cero es «tranquilo». Lo que importa es cuánto se separa la línea del cero:'],
        table: { head: ['Variación', 'Qué suele significar'], rows: [['Menos de 100 nT', 'Tranquilo. Puede haber aurora débil en el norte'], ['De 100 a 300 nT', 'Actividad. Aurora probable sobre esa zona si está despejado'], ['De 300 a 1.000 nT', 'Aurora fuerte encima, con movimiento'], ['Más de 1.000 nT', 'Tormenta: aurora muy intensa y extensa']] },
        after: ['La forma típica de una buena noche es una caída brusca hacia abajo de cientos de nT en pocos minutos, que luego se recupera poco a poco. Esa caída es el momento en que el cielo «explota».'] },
      { h: 'La subtormenta: por qué la aurora explota de golpe', p: ['Si has estado bajo una aurora, sabrás que muchas veces hay un arco tranquilo durante un buen rato y de repente se rompe en cortinas que bailan por todo el cielo. Eso es una subtormenta, y tiene tres fases:'],
        ul: ['Crecimiento (30-60 minutos): con el Bz al sur, la energía se acumula. En el cielo, un arco tranquilo que baja poco a poco. En el magnetómetro, poca cosa.', 'Expansión (10-30 minutos): la energía se libera de golpe. El arco se ilumina y se rompe en cortinas que se mueven rápido. En el magnetómetro, la caída brusca.', 'Recuperación (1-2 horas): manchas que laten y se encienden y apagan. La línea vuelve poco a poco al cero.'],
        after: ['Con el Bz al sur se puede repetir varias veces en una noche. Si te pierdes una, puede venir otra en una o dos horas.'] },
      { h: 'Nuestro aviso en directo', p: ['Para que no tengas que mirar las gráficas, hemos montado un aviso. Si una estación de Laponia se separa más de 150 nT en los últimos 40 minutos y es de noche allí, verás un recuadro arriba en la portada y en los destinos del norte (Rovaniemi, Levi, Inari, Kilpisjärvi, Abisko, Kiruna, Tromsø y otros): «Ahora mismo hay actividad sobre…». Si pasa de 400 nT, el recuadro dice que la aurora es fuerte.', 'Cada destino mira la estación más cercana: Abisko y Tromsø, Kilpisjärvi; Rovaniemi, Pello y Ranua; Inari, Ivalo y Kevo.'] },
      { h: 'Sus límites', ul: ['Mide lo que pasa encima de la estación, no a 300 km. Si la actividad está más al norte o más al sur, puede que la estación no lo note del todo.', 'No sabe si hay nubes. Puede marcar una tormenta preciosa con el cielo tapado.', 'Las estaciones que mostramos están en Finlandia y el norte de Escandinavia. Para Islandia o Canadá no tenemos estación propia todavía.'], p: ['Aun así, si estás en Laponia y ves la gráfica caer en picado, no lo pienses: sal.'] },
      { h: 'Lo que tienes que llevarte', ul: ['El magnetómetro no prevé, mide lo que está pasando.', 'Una caída brusca de cientos de nT es la aurora estallando encima.', 'Las subtormentas se repiten: si te pierdes una, puede venir otra.', 'Nuestro aviso en directo te lo dice sin mirar gráficas.'] },
    ],
    faq: [['¿Qué es un magnetómetro de auroras?', 'Un aparato que mide el campo magnético en el suelo. Cuando pasa una aurora fuerte por encima, su gráfica cae cientos de nanoteslas.'], ['¿Qué es una subtormenta?', 'El momento en que la energía acumulada se libera de golpe y la aurora pasa de un arco tranquilo a cortinas que bailan. Dura de 10 a 30 minutos y puede repetirse.'], ['¿Cuántos nT indican aurora?', 'Más de 100 nT suele indicar actividad sobre la estación; más de 300, aurora fuerte encima.']],
  },
};

const M8 = {
  id: 'm8', dests: [], slug: { es: 'master-auroras-8-ovalo-de-auroras', en: 'aurora-masterclass-8-auroral-oval' },
  es: {
    title: 'Lección 8: qué es el óvalo de auroras y cómo leer el mapa de previsión',
    short: 'Lección 8: el óvalo de auroras',
    desc: 'Octava lección del máster en auroras: qué es el óvalo de auroras, cómo leer el mapa de probabilidad OVATION y el globo 3D, y desde dónde se ve una aurora que no tienes encima.',
    lead: 'Lección 8 de 9. La aurora no aparece en cualquier sitio: lo hace en un anillo alrededor del polo magnético. Saber dónde está ese anillo esta noche, y desde dónde se ve, es la diferencia entre conducir 30 minutos hacia el lugar correcto o quedarte mirando un cielo vacío.',
    sec: [
      { h: 'Qué es el óvalo', p: ['Las partículas que entran en la Tierra bajan por las líneas del campo magnético hacia los polos y acaban en un anillo de unos 3.000 a 4.000 km de diámetro alrededor de cada polo magnético. Ese anillo es el óvalo de auroras.', 'No está centrado en el polo geográfico, sino en el magnético, que está desplazado hacia Canadá. Por eso en Alaska o el norte de Canadá se ven auroras a latitudes más bajas que en Siberia.'] },
      { h: 'Cómo cambia con la actividad', p: ['Con poca actividad, el óvalo es estrecho y pasa por el norte de Escandinavia, Islandia y el norte de Canadá. Cuando la Tierra se agita (Kp alto), se ensancha y se desplaza hacia el ecuador. En las grandes tormentas llega a pasar por encima de Inglaterra o Alemania.', 'También cambia a lo largo de la noche: el lado nocturno del óvalo, el que está bajo la medianoche magnética, es el más ancho y activo. Por eso la mejor hora suele estar cerca de la medianoche local.'] },
      { h: 'El modelo OVATION: el mapa de probabilidad', p: ['NOAA calcula cada pocos minutos dónde está el óvalo con un modelo llamado OVATION, a partir del viento solar medido en L1. Da una probabilidad de ver aurora en cada punto para los próximos 30-90 minutos. Es lo que pintamos en el mapa de nuestra portada y en el globo 3D.', 'Cómo leer los colores del globo: verde, aurora probable pero débil; amarillo, más intensa; rojo, muy intensa. Si tu sitio está dentro de la zona coloreada o muy cerca de su borde sur, tienes opciones.'] },
      { h: 'Desde dónde se ve una aurora que no tienes encima', p: ['Una aurora brilla a 100-300 km de altura, así que se ve desde lejos, baja sobre el horizonte norte. Como regla práctica, una aurora intensa se puede ver hasta unos 500-1.000 km al sur del borde del óvalo, más cuanto más alta e intensa sea.', 'Por eso, si estás al sur del óvalo, busca un sitio con el horizonte norte despejado, sin montañas ni luces en esa dirección. Y usa el móvil: la cámara capta colores que el ojo no ve cuando la aurora está baja. Tienes más en la guía de {guide:simple-vista}.'] },
      { h: 'Mapa plano o globo 3D', p: ['Los dos muestran lo mismo. El mapa de la portada es más práctico: tiene la capa de nubes, tu ubicación y el % de tu sitio. El globo 3D de la página del Kp sirve para ver el óvalo entero de un vistazo, cómo se ensancha o se estrecha y hacia qué lado del planeta está la actividad. Para decidir adónde ir, usa el mapa plano; para entender lo que pasa, el globo.'] },
      { h: 'Los límites del modelo', ul: ['Mira solo de 30 a 90 minutos adelante: no sirve para mañana.', 'Depende del viento solar medido en L1; si el Bz cambia de golpe, el óvalo real cambia antes que el modelo.', 'A veces se queda corto en las tormentas fuertes: la aurora llega más al sur de lo que pinta.'], p: ['Por eso nuestro % no usa solo OVATION: lo combina con el Kp previsto, las nubes, la oscuridad y la luna de tu sitio.'] },
      { h: 'Lo que tienes que llevarte', ul: ['La aurora sale en un anillo alrededor del polo magnético.', 'Con más actividad, el anillo se ensancha hacia el sur.', 'OVATION da la probabilidad para la próxima hora; no para mañana.', 'Desde el sur del óvalo se puede ver baja en el horizonte norte.'] },
    ],
    faq: [['¿Qué es el óvalo de auroras?', 'El anillo alrededor del polo magnético donde aparecen las auroras. Se ensancha hacia el sur cuando hay más actividad.'], ['¿Qué es OVATION?', 'El modelo de NOAA que calcula, con el viento solar medido en el espacio, la probabilidad de aurora en cada punto para la próxima hora.'], ['¿Puedo ver una aurora si no la tengo encima?', 'Sí. Una aurora intensa se ve baja sobre el horizonte norte hasta varios cientos de kilómetros al sur del óvalo.']],
  },
};

const M9 = {
  id: 'm9', dests: [], slug: { es: 'master-auroras-9-caso-practico', en: 'aurora-masterclass-9-case-study' },
  es: {
    title: 'Lección 9: cómo saber si habrá auroras esta noche, caso práctico',
    short: 'Lección 9: caso práctico',
    desc: 'Última lección del máster en auroras: el orden para mirar los datos, una tabla de decisiones según lo que veas y un repaso final con preguntas para comprobar lo aprendido.',
    lead: 'Lección 9 de 9. Ya conoces cada dato por separado. Ahora toca juntarlos. Esta es la rutina que seguimos nosotros, en el orden en que la seguimos, y lo que hacemos según lo que veamos. Al final tienes un repaso con preguntas para comprobar que lo tienes.',
    sec: [
      { h: 'La rutina en 6 pasos', p: ['Este es el orden. Va de lo que más noches estropea a lo más fino:'],
        table: { head: ['Paso', 'Qué miras', 'Dónde', 'Si falla…'], rows: [['1', 'Nubes esta noche', 'Mapa con capa de nubes, % del destino', 'Busca claros a 30-50 km o déjalo'], ['2', 'Oscuridad y luna', 'Reloj de 36 h del destino', 'Sin noche cerrada, no hay nada que hacer'], ['3', 'Kp previsto y avisos NOAA', 'Página del Kp', 'Si estás en el norte, sigue igualmente'], ['4', 'Bz y viento solar', 'Página del Kp', 'Bz al norte: espera, puede girar'], ['5', 'Magnetómetros', 'Zona experta y aviso en directo', 'Si caen, sal ya'], ['6', 'Óvalo', 'Mapa o globo', 'Mira hacia dónde está el borde']], wide: true },
        after: ['Fíjate en que los pasos 1 y 2 no tienen nada que ver con el Sol. Son los que más deciden. Por eso nuestro % por destino los pone en el centro.'] },
      { h: 'Tabla de decisiones', p: ['Con la rutina hecha, esta tabla resume qué hacer. Piensa en una noche oscura y despejada en el norte de Laponia:'],
        table: { head: ['Lo que ves', 'Qué hacer'], rows: [['Kp previsto 2-3, Bz positivo, magnetómetros planos', 'Probable aurora débil. Sal un rato a la mejor hora o activa un aviso'], ['Kp 3, Bz que lleva 30 min al sur', 'Prepárate: en los próximos 30-60 min puede activarse'], ['Magnetómetro de tu zona cae más de 300 nT', 'Sal ya: la aurora está encima'], ['Vigilancia G1-G2 para hoy y viento solar todavía tranquilo', 'La eyección aún no ha llegado. Estate listo toda la noche'], ['Salto brusco de velocidad y densidad (impulso súbito)', 'La eyección acaba de llegar. Mira el Bz: si va al sur, es la noche'], ['Llamarada X, sin eyección hacia la Tierra', 'Nada que hacer de momento']], wide: true },
        after: ['Si estás al sur (Escocia, Alemania, España), sube el listón: necesitas Kp alto de verdad y Bz muy negativo, y mirar hacia el horizonte norte.'] },
      { h: 'Un consejo de quien lo ha vivido', p: ['En los viajes en grupo a Laponia aprendimos que la mejor estrategia casi nunca es esperar al dato perfecto. Es estar cerca de un sitio oscuro, abrigado, con la rutina hecha, y salir a mirar cada media hora entre las 21:00 y la 1:00. Las mejores noches a menudo empezaron con datos normales.', 'Y la peor decisión suele ser quedarse en el hotel porque «el Kp es solo 2». En el norte de Laponia, con el cielo limpio, Kp 2 puede dar una gran noche.'] },
      { h: 'Repaso final: ¿lo tienes?', p: ['Intenta responder antes de leer la solución:'],
        ul: ['1. Hay una llamarada X1 en el centro del Sol. ¿Salgo esta noche? No por eso: espera a ver si sale una eyección hacia la Tierra y cuándo llega (lecciones 4 y 5).', '2. El Kp previsto es 5, pero el Bz lleva una hora en +8. ¿Qué pasa? La puerta está casi cerrada: la actividad será menor de lo previsto hasta que el Bz gire al sur (lección 3).', '3. Una buena noche fue el 10 de un mes por un agujero coronal. ¿Cuándo vigilo? Hacia el 6 o 7 del mes siguiente, 27 días después (lección 6).', '4. El magnetómetro de Kilpisjärvi cae 500 nT y estoy en Abisko con el cielo despejado. ¿Qué hago? Salir ya: la aurora está encima (lección 7).', '5. Estoy en el sur de Suecia y el globo pinta el óvalo justo al norte. ¿Merece la pena? Sí, mirando bajo hacia el norte, con el horizonte despejado y la cámara del móvil (lección 8).'] },
      { h: 'Has terminado el máster', p: ['Ya sabes más que la mayoría de quienes miran una web de auroras. Ahora lo importante es practicar: abre el {kp} unos días, sigue la cadena del Sol a la Tierra y compara lo que veías con lo que pasó. En dos o tres semanas lo leerás de un vistazo.', 'Si quieres volver a algún tema, tienes el temario arriba: {lesson:top}.'] },
    ],
    faq: [['¿En qué orden miro los datos de auroras?', 'Nubes, oscuridad y luna primero; luego el Kp previsto y los avisos; después el Bz y el viento solar; y por último los magnetómetros y el óvalo.'], ['¿Merece la pena salir con Kp 2?', 'En el norte de Laponia, Tromsø o Islandia, sí, si está despejado y oscuro. Más al sur, no suele bastar.'], ['¿Cuál es el mejor momento para salir?', 'Entre las 21:00 y la 1:00 hora local suele haber más actividad, y en cualquier momento si los magnetómetros caen o el Bz lleva un rato al sur.']],
  },
};

const LESSONS = [M1, M2, M3, M4, M5, M6, M7, M8, M9];
const END = { es: [{ h: 'Lo que NO te va a enseñar', p: ['No te prometemos acertar siempre. Nadie puede: la previsión de auroras a más de unas horas tiene mucha incertidumbre, y lo decimos en cada lección. Lo que sí conseguirás es entender esa incertidumbre, saber cuándo una previsión es fiable y cuándo es una moneda al aire, y no perderte una noche buena por no saber leer las señales.', 'Tampoco necesitas mirar todos los datos cada noche. Para salir o no, nuestro % por destino ya junta lo esencial. Este máster es para entender lo que hay detrás y para las noches en que quieres afinar.'] }], en: null };
// inglés
for (const g of [MASTER, ...LESSONS]) if (MASTER_EN[g.id]) g.en = MASTER_EN[g.id](syllabus, l1Chart, cmeChart);
// Una sola página (27 dic, Jesús): las 9 lecciones van dentro del máster, plegables (<details>), sin páginas aparte.
// Ids de ancla: leccion-N / lesson-N. Las direcciones antiguas redirigen (src/worker.js).
export const LESSON_ANCHOR = { es: n => 'leccion-' + n, en: n => 'lesson-' + n };
const LBL = { es: n => `Lección ${n} de 9`, en: n => `Lesson ${n} of 9` };
for (const l of ['es', 'en']) {
  const x = MASTER[l];
  if (!x) continue;
  if (l === 'en') { const k = x.sec.findIndex(sc => /^What it will NOT/.test(sc.h)); END.en = k >= 0 ? x.sec.splice(k, 1) : []; }
  x.secEnd = END[l];
  x.lessons = LESSONS.map((m, i) => {
    const y = m[l], n = i + 1;
    const h = y.title.replace(/^(Lección|Lesson) \d+:\s*/, '');
    return { id: LESSON_ANCHOR[l](n), key: m.id, n, label: LBL[l](n), h: h[0].toUpperCase() + h.slice(1), short: y.short.replace(/^(Lección|Lesson) \d+:\s*/, ''), lead: y.lead.replace(/^(Lección|Lesson) \d+ (de|of) 9\.\s*/, ''), sec: y.sec };
  });
  const seen = new Set(x.faq.map(f => f[0]));
  for (const m of LESSONS) for (const f of m[l].faq) if (!seen.has(f[0])) { seen.add(f[0]); x.faq.push(f); }
}
export const GUIDES_MASTER = [MASTER];
