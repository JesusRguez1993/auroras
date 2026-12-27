// Segunda ronda de guías (27 dic 2026, petición de Jesús): que todas lleguen a unas 1000-1500 palabras en es/en,
// con tablas y gráficos con datos propios. Se añaden secciones y preguntas AL FINAL (FIGS usa índices de sección).
// Solo es/en: fr/it/de/zh se traducen cuando Jesús revise el español.
import fs from 'fs';
import { createRequire } from 'module';
import { DESTINATIONS } from './destinations.mjs';
import { DEST2 } from './destinations-2.mjs';
import { bars, hbars, lines, C1, C2, C3, C4 } from './charts.mjs';
import { DEEP2 } from './guides-deep2.mjs';
createRequire(import.meta.url)('../public/model.js');
const AM = globalThis.AuroraModel;
const K = JSON.parse(fs.readFileSync(new URL('./data/kpstats.json', import.meta.url), 'utf8'));
const CL = JSON.parse(fs.readFileSync(new URL('./climate.json', import.meta.url), 'utf8'));
const ALL = [...DESTINATIONS, ...(DEST2 || [])].filter((d, i, a) => a.findIndex(x => x.slug === d.slug) === i);
export const H = {
  K, CL, ALL, bars, hbars, lines, C1, C2, C3, C4,
  MS: { es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
  n1: (l, x) => (Math.round(x * 10) / 10).toLocaleString(l === 'es' ? 'es-ES' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  pc: (l, x) => `${Math.round(x)}${l === 'es' ? ' %' : '%'}`,
  dl: s => `{dest:${s}}`,
  name: s => (ALL.find(d => d.slug === s) || {}).name || s,
  need: s => { const d = ALL.find(x => x.slug === s); return Math.min(9, Math.max(1, Math.ceil((62.5 - Math.abs(AM.magLat(d.lat, d.lon))) / 2))); },
  clearGood: (s, m) => K.cal[s] && CL[s] ? K.cal[s].nights[1][m] * (1 - CL[s].c[m] / 100) : null,
  avgY: f => { let s = 0, n = 0; for (let y = 1996; y <= 2025; y++) { s += f(K.years[y]); n++; } return s / n; },
  SRC_KP: { es: ['GFZ Potsdam: índice Kp desde 1932 (CC BY 4.0)', 'https://kp.gfz.de/en/data'], en: ['GFZ Potsdam: Kp index since 1932 (CC BY 4.0)', 'https://kp.gfz.de/en/data'] },
  SRC_NASA: { es: ['NASA POWER: nubosidad y temperatura medias', 'https://power.larc.nasa.gov/'], en: ['NASA POWER: mean cloud cover and temperature', 'https://power.larc.nasa.gov/'] },
};
const { MS, n1, pc, dl, clearGood, avgY, SRC_KP, SRC_NASA } = H;
const nm = (l, s) => { const d = ALL.find(x => x.slug === s); if (!d) return s; if (d.t && d.t[l]) return d.t[l][0]; return typeof d.name === 'string' ? d.name : (d.name[l] || d.name.en); };
H.nm = nm;

export const DEEP = {
  verano: l => {
    const D = ['tromso', 'rovaniemi', 'reikiavik', 'escocia'], M = [4, 5, 6, 7, 8];
    const es = l === 'es';
    return {
      sec: [
        { h: es ? 'Horas de noche cerrada de mayo a septiembre' : 'Hours of true darkness from May to September',
          p: [es ? 'El gráfico muestra cuántas horas al día el Sol está más de 12° bajo el horizonte, que es cuando el cielo está lo bastante oscuro para la aurora. En Tromsø y Rovaniemi la cuenta es cero de mayo a julio: aunque haya una tormenta enorme, el cielo nunca llega a oscurecer. Reikiavik y Escocia recuperan la noche antes, a mediados o finales de agosto, porque están más al sur.' : 'The chart shows how many hours a day the Sun is more than 12° below the horizon, which is when the sky is dark enough for aurora. In Tromsø and Rovaniemi the count is zero from May to July: even during a huge storm the sky never gets dark. Reykjavik and Scotland get their nights back earlier, in mid to late August, because they are further south.'],
          html: bars({ labels: M.map(m => MS[l][m]), series: D.map(s => M.map(m => K.cal[s].darkH[m])), colors: [C1, C2, C3, C4], unit: ' h', legend: D.map(s => nm(l, s)), title: es ? 'Horas de noche cerrada el día 15 de cada mes (Sol a más de 12° bajo el horizonte)' : 'Hours of true darkness on the 15th of each month (Sun more than 12° below the horizon)' }) },
        { h: es ? 'Qué ver en el Ártico en verano si no hay auroras' : 'What to see in the Arctic in summer when there is no aurora',
          p: [es ? 'El verano ártico tiene su propio espectáculo: el sol de medianoche. Por encima del círculo polar, durante semanas el Sol no se pone, y a las dos de la madrugada la luz es dorada y baja, como un atardecer que no termina. Es la mejor época para hacer rutas a pie en Lofoten, Abisko o Senja, ver ballenas en Andenes o navegar por los fiordos sin hielo en las carreteras.' : 'The Arctic summer has its own show: the midnight sun. Above the Arctic Circle the Sun does not set for weeks, and at two in the morning the light is low and golden, like a sunset that never ends. It is the best season for hiking in Lofoten, Abisko or Senja, whale watching from Andenes or driving the fjords with no ice on the roads.',
            es ? 'Si tu sueño es la aurora, no intentes forzarla en junio o julio. Lo honesto es decírtelo claro: en esas semanas la probabilidad en el norte de Europa es cero, y cualquier excursión que te la prometa te está vendiendo humo. Guarda la aurora para otro viaje y disfruta de lo que el verano sí da.' : 'If your dream is the aurora, do not try to force it in June or July. The honest answer is simple: during those weeks the chance in northern Europe is zero, and any tour that promises otherwise is selling you smoke. Save the aurora for another trip and enjoy what summer does offer.'] },
        { h: es ? 'Fechas clave del año en el norte' : 'Key dates of the year in the north',
          table: { head: [es ? 'Periodo' : 'Period', es ? 'Qué pasa' : 'What happens', es ? '¿Auroras?' : 'Aurora?'], rows: es
            ? [['Mediados de mayo – finales de julio', 'Sol de medianoche por encima del círculo polar', 'No: nunca oscurece'], ['Mediados de agosto', 'Vuelven unas pocas horas de noche cerrada en Islandia y Escocia', 'Sí, con suerte y actividad'], ['Finales de agosto', 'La noche vuelve a Tromsø, Abisko y Rovaniemi', 'Sí, sobre la medianoche'], ['Septiembre', 'Noches largas, lagos sin hielo y equinoccio', 'Muy buena época'], ['Diciembre – enero', 'Noche polar: el Sol apenas sale', 'Sí, muchas horas de oscuridad']]
            : [['Mid-May to late July', 'Midnight sun above the Arctic Circle', 'No: it never gets dark'], ['Mid-August', 'A few hours of true darkness return to Iceland and Scotland', 'Yes, with luck and activity'], ['Late August', 'Night returns to Tromsø, Abisko and Rovaniemi', 'Yes, around midnight'], ['September', 'Long nights, ice-free lakes and the equinox', 'A very good time'], ['December – January', 'Polar night: the Sun barely rises', 'Yes, many hours of darkness']] },
          after: [es ? 'Si solo puedes viajar en verano y quieres aurora, mira la segunda mitad de agosto en Islandia o el norte de Escocia, o cruza al hemisferio sur (Tasmania, Nueva Zelanda) entre mayo y agosto. Lo explicamos en la {guide:austral}.' : 'If you can only travel in summer and you want aurora, look at the second half of August in Iceland or northern Scotland, or cross to the southern hemisphere (Tasmania, New Zealand) between May and August. More in our {guide:austral}.'] },
      ],
      faq: es
        ? [['¿Se ve la aurora en Islandia en agosto?', 'A partir de mediados de agosto vuelven unas horas de noche cerrada, sobre todo pasada la medianoche. Hace falta cielo despejado y algo de actividad, pero es posible, y cada semana la noche crece unos 40 minutos.'], ['¿Y en Escocia en verano?', 'De mayo a julio no oscurece del todo en el norte de Escocia. Desde finales de agosto ya hay noche cerrada y, con Kp 4-5, se puede ver baja hacia el norte.']]
        : [['Can you see the aurora in Iceland in August?', 'From mid-August a few hours of true darkness return, mostly after midnight. You need clear sky and some activity, but it is possible, and each week the night grows by about 40 minutes.'], ['What about Scotland in summer?', 'From May to July it never gets fully dark in northern Scotland. From late August there is true darkness again and, with Kp 4-5, the aurora can show low in the north.']],
      src: [],
    };
  },

  otono: l => {
    const es = l === 'es', D = ['tromso', 'abisko', 'rovaniemi', 'reikiavik'];
    return {
      sec: [
        { h: es ? 'Días de tormenta por mes: el efecto equinoccio en un gráfico' : 'Storm days per month: the equinox effect in one chart',
          p: [es ? 'Media de días al año con Kp 5 o más en cada mes, con todos los datos desde 1932. Septiembre, octubre, marzo y abril salen por encima de diciembre y enero. No es casualidad: cerca de los equinoccios el campo magnético de la Tierra queda mejor orientado respecto al viento solar y le cuesta menos «engancharse». Lo contamos en detalle en la {guide:equinoccio}.' : 'Average days per year with Kp 5 or more in each month, using all data since 1932. September, October, March and April come out above December and January. It is no accident: near the equinoxes the Earth\'s magnetic field sits at a better angle to the solar wind and couples to it more easily. Full story in our {guide:equinoccio}.'],
          html: bars({ labels: MS[l], series: [K.eq.all.daysPerYear], colors: [C1], title: es ? 'Días con Kp 5 o más por mes, media 1932-2025 (GFZ Potsdam)' : 'Days with Kp 5 or more per month, 1932-2025 average (GFZ Potsdam)' }) },
        { h: es ? 'Otoño frente a pleno invierno, con números' : 'Autumn versus deep winter, in numbers',
          table: { head: [es ? 'Destino' : 'Destination', es ? 'Noche cerrada sep' : 'Dark hours Sep', es ? 'Noche cerrada ene' : 'Dark hours Jan', es ? 'Temp. media oct' : 'Mean temp Oct', es ? 'Temp. media ene' : 'Mean temp Jan', es ? 'Nubes oct' : 'Cloud Oct', es ? 'Nubes feb' : 'Cloud Feb'],
            rows: D.map(s => [dl(s), `${n1(l, K.cal[s].darkH[8])} h`, `${n1(l, K.cal[s].darkH[0])} h`, `${CL[s].t[9]} °C`, `${CL[s].t[0]} °C`, pc(l, CL[s].c[9]), pc(l, CL[s].c[1])]) },
          after: [es ? 'En septiembre tienes menos horas de noche, pero de sobra para el pico de actividad, que suele llegar entre las 22 y la 1. A cambio, el frío es mucho más llevadero: entre 15 y 20 grados menos de diferencia en el interior de Laponia. Lo que no mejora en otoño es la nubosidad, sobre todo en octubre en la costa: reserva varias noches.' : 'In September you get fewer hours of night, but plenty for the activity peak, which usually comes between 10 pm and 1 am. In exchange the cold is far easier: 15-20 degrees milder inland in Lapland. What autumn does not improve is cloud, especially in October on the coast: book several nights.'] },
        { h: es ? 'Septiembre u octubre: cuál elegir' : 'September or October: which to pick',
          p: [es ? 'Septiembre es el mes de los reflejos. Los lagos y fiordos siguen sin hielo, los bosques de abedul se ponen amarillos y rojos (la «ruska» en Laponia) y una aurora sobre el agua quieta es una de las fotos más bonitas que se pueden hacer. Las noches todavía son cortas al principio del mes, así que la segunda quincena es más segura.' : 'September is the month of reflections. Lakes and fjords are still ice-free, the birch forests turn yellow and red ("ruska" in Lapland) and aurora over still water is one of the most beautiful photos you can take. Nights are still short at the start of the month, so the second half is safer.',
            es ? 'Octubre trae noches más largas y las primeras nieves, sobre todo en la segunda mitad. Es más frío y algo más nublado, pero sigue siendo temporada baja: alojamientos más baratos, carreteras sin hielo casi siempre y menos gente en los miradores. Si dudas, la última semana de septiembre y la primera de octubre combinan lo mejor de los dos.' : 'October brings longer nights and the first snow, mostly in the second half. It is colder and a little cloudier, but still low season: cheaper places to stay, roads mostly ice-free and fewer people at the viewpoints. If in doubt, the last week of September and the first of October combine the best of both.'] },
      ],
      faq: es
        ? [['¿Hay nieve en septiembre en Laponia?', 'Normalmente no. Las primeras nevadas suelen llegar en octubre y la nieve que se queda, en noviembre. Si quieres auroras con paisaje nevado, ve a partir de noviembre.'], ['¿Las excursiones funcionan en otoño?', 'Sí. Las excursiones de auroras empiezan a finales de agosto o en septiembre. Lo que no hay todavía son actividades de nieve como huskies o motos de nieve, que dependen de que haya nieve suficiente.']]
        : [['Is there snow in Lapland in September?', 'Usually not. The first snowfalls tend to come in October and the snow that stays in November. If you want aurora over a snowy landscape, go from November on.'], ['Do aurora tours run in autumn?', 'Yes. Aurora tours start in late August or September. What is not running yet are snow activities such as husky or snowmobile safaris, which need enough snow.']],
      src: [SRC_KP[l], SRC_NASA[l]],
    };
  },

  crucero: l => {
    const es = l === 'es', P = ['lofoten', 'tromso', 'alta', 'cabo-norte'], M = [9, 10, 11, 0, 1, 2];
    return {
      sec: [
        { h: es ? 'Los puertos del norte, con datos' : 'The northern ports, in numbers',
          p: [es ? 'Un crucero por la costa noruega pasa casi siempre por estos cuatro puntos. Todos están bajo el óvalo auroral, así que la actividad casi nunca es el problema: lo que decide es la nubosidad del mar de Noruega, que es alta todo el invierno. La ventaja del barco es que se mueve: si un tramo está cubierto, unas horas después puedes estar bajo otro cielo.' : 'A cruise along the Norwegian coast almost always passes these four points. All of them sit under the auroral oval, so activity is rarely the problem: what decides is the cloud over the Norwegian Sea, which is high all winter. The advantage of the ship is that it moves: if one stretch is overcast, a few hours later you can be under a different sky.'],
          table: { head: [es ? 'Puerto' : 'Port', es ? 'Kp mínimo' : 'Minimum Kp', es ? 'Noche cerrada (dic)' : 'Dark hours (Dec)', es ? 'Nubes medias oct-mar' : 'Mean cloud Oct-Mar', es ? 'Temp. media ene' : 'Mean temp Jan'], rows: P.map(s => [dl(s), String(H.need(s)), `${n1(l, K.cal[s] ? K.cal[s].darkH[11] : K.cal.alta.darkH[11])} h`, pc(l, M.reduce((a, m) => a + CL[s].c[m], 0) / M.length), `${CL[s].t[0]} °C`]) } },
        { h: es ? 'Nubes en la costa frente al interior' : 'Cloud on the coast versus inland',
          p: [es ? 'El gráfico compara la nubosidad media de la costa (Lofoten y Cabo Norte) con la del interior de Laponia (Abisko y Kiruna). La diferencia parece pequeña en una media mensual, pero en la práctica significa que en el interior hay bastantes más noches con huecos claros. Por eso, si el crucero tiene excursiones a tierra hacia el interior, como las de Alta o Tromsø, suelen ser una buena apuesta.' : 'The chart compares the mean cloud cover on the coast (Lofoten and North Cape) with inland Lapland (Abisko and Kiruna). The gap looks small as a monthly average, but in practice it means quite a few more nights with clear gaps inland. That is why, if your cruise offers shore trips heading inland, such as from Alta or Tromsø, they are usually a good bet.'],
          html: bars({ labels: M.map(m => MS[l][m]), series: [M.map(m => Math.round((CL.lofoten.c[m] + CL['cabo-norte'].c[m]) / 2)), M.map(m => Math.round((CL.abisko.c[m] + CL.kiruna.c[m]) / 2))], colors: [C2, C1], unit: '%', max: 100, legend: es ? ['Costa (Lofoten, Cabo Norte)', 'Interior (Abisko, Kiruna)'] : ['Coast (Lofoten, North Cape)', 'Inland (Abisko, Kiruna)'], title: es ? 'Nubosidad media mensual, octubre a marzo (NASA POWER)' : 'Mean monthly cloud cover, October to March (NASA POWER)' }) },
        { h: es ? 'Las «garantías de auroras»: qué mirar en la letra pequeña' : '"Aurora guarantees": what to check in the small print',
          p: [es ? 'Algunas navieras ofrecen una promesa: si no ves auroras durante el viaje, te regalan otro crucero o un descuento. Suena muy bien, y es una buena señal de que confían en la ruta, pero conviene leer las condiciones antes de decidir por eso.' : 'Some cruise lines offer a promise: if you do not see aurora during the voyage, they give you another cruise or a discount. It sounds great, and it is a good sign that they trust the route, but read the conditions before deciding on that basis.'],
          ul: es
            ? ['Qué cuenta como aurora: a menudo basta con que la tripulación la vea y la anuncie, aunque sea débil o tú estés dormido.', 'Fechas: suele valer solo en viajes largos (de una semana o más) y en pleno invierno.', 'Lo que regalan: normalmente el crucero, no los vuelos ni las excursiones.', 'Cómo te avisan: pide que activen el aviso en el camarote; las auroras a bordo duran a veces solo unos minutos.']
            : ['What counts as aurora: often it is enough that the crew sees and announces it, even if it is faint or you are asleep.', 'Dates: it usually applies only to long voyages (a week or more) in deep winter.', 'What you get: usually the cruise itself, not flights or excursions.', 'How you are told: ask them to switch on the cabin alert; aurora at sea sometimes lasts only a few minutes.'] },
      ],
      faq: es
        ? [['¿Se mueve mucho el barco en invierno?', 'En los tramos abiertos, como el paso de Stad o cerca de Cabo Norte, puede haber mar de fondo en invierno. Si te mareas, elige un camarote en el centro del barco y en una cubierta baja, y lleva pastillas.'], ['¿Es mejor ver auroras desde el barco o desde tierra?', 'En tierra puedes elegir el sitio y esperar todo lo que quieras; en el barco dependes de la ruta, pero no hay contaminación lumínica en alta mar y el horizonte es enorme. Lo ideal es combinar ambos: crucero y una o dos noches en Tromsø o Alta.']]
        : [['Does the ship roll much in winter?', 'On open stretches, such as the Stad peninsula or near North Cape, there can be swell in winter. If you get seasick, pick a cabin mid-ship on a low deck and bring tablets.'], ['Is it better to see aurora from the ship or from land?', 'On land you choose the spot and wait as long as you like; on board you depend on the route, but there is no light pollution at sea and the horizon is huge. Ideally combine both: a cruise plus one or two nights in Tromsø or Alta.']],
      src: [SRC_NASA[l]],
    };
  },

  'ruta-islandia': l => {
    const es = l === 'es', M = [9, 10, 11, 0, 1, 2];
    return {
      sec: [
        { h: es ? 'La ruta en una tabla' : 'The route at a glance',
          table: { wide: true, head: [es ? 'Día' : 'Day', es ? 'Tramo' : 'Stretch', es ? 'Coche' : 'Driving', es ? 'Dónde buscar auroras esa noche' : 'Where to look for aurora that night'], rows: es
            ? [['1', 'Keflavík → Rauðaberg', 'unas 6 h', 'Alrededores del alojamiento, sin luces en kilómetros'], ['2', 'Jökulsárlón, Skaftafell, Hörgsland', 'unas 3 h', 'Playa de los diamantes o la laguna glaciar, si está despejado'], ['3', 'Cascadas del sur → Reikiavik', 'unas 4 h', 'Faro de Grótta, a 10 minutos del centro'], ['4', 'Snæfellsnes', 'unas 5 h', 'Kirkjufell o la costa norte de la península'], ['5', 'Vuelta a Reikiavik', 'unas 2,5 h', 'Lago Kleifarvatn, a 30 minutos'], ['6', 'Círculo Dorado', 'unas 4 h', 'Þingvellir, totalmente oscuro'], ['7', 'Blue Lagoon y despedida', 'unas 1,5 h', 'Península de Reykjanes, cerca del aeropuerto'], ['8', 'Vuelta', '45 min', '–']]
            : [['1', 'Keflavík → Rauðaberg', 'about 6 h', 'Around the guesthouse, no lights for miles'], ['2', 'Jökulsárlón, Skaftafell, Hörgsland', 'about 3 h', 'Diamond Beach or the glacier lagoon, if clear'], ['3', 'South coast waterfalls → Reykjavik', 'about 4 h', 'Grótta lighthouse, 10 minutes from the centre'], ['4', 'Snæfellsnes', 'about 5 h', 'Kirkjufell or the north coast of the peninsula'], ['5', 'Back to Reykjavik', 'about 2.5 h', 'Lake Kleifarvatn, 30 minutes away'], ['6', 'Golden Circle', 'about 4 h', 'Þingvellir, completely dark'], ['7', 'Blue Lagoon and goodbye', 'about 1.5 h', 'Reykjanes peninsula, near the airport'], ['8', 'Home', '45 min', '–']] },
          after: [es ? 'Los tiempos son de conducción sin paradas en condiciones normales; en invierno, con nieve o viento fuerte, añade un tercio más y no planifiques llegar de noche a un sitio nuevo si puedes evitarlo.' : 'Times are non-stop driving in normal conditions; in winter, with snow or strong wind, add a third and avoid arriving somewhere new after dark if you can.'] },
        { h: es ? 'Sur o norte de Islandia: las nubes' : 'South or north Iceland: the clouds',
          p: [es ? 'La ruta va por el suroeste porque concentra lo más visitado y las carreteras más fáciles en invierno, pero conviene saber que es también la zona más nublada. Akureyri y el lago Mývatn, en el norte, tienen a menudo cielos más secos. Si tu ruta tiene días libres, mira la previsión de nubes de la oficina meteorológica islandesa (vedur.is) y, si el norte se despeja y el sur no, plantéate el vuelo interno a Akureyri.' : 'The route runs through the southwest because it has the main sights and the easiest winter roads, but it is also the cloudiest area. Akureyri and Lake Mývatn in the north often have drier skies. If your route has free days, check the Icelandic Met Office cloud forecast (vedur.is) and, if the north clears and the south does not, consider the domestic flight to Akureyri.'],
          html: bars({ labels: M.map(m => MS[l][m]), series: [M.map(m => CL.reikiavik.c[m]), M.map(m => CL.akureyri.c[m])], colors: [C2, C1], unit: '%', max: 100, legend: es ? ['Reikiavik (suroeste)', 'Akureyri (norte)'] : ['Reykjavik (southwest)', 'Akureyri (north)'], title: es ? 'Nubosidad media mensual, octubre a marzo (NASA POWER)' : 'Mean monthly cloud cover, October to March (NASA POWER)' }) },
        { h: es ? 'Si llevas varias noches nubladas' : 'If you have had several cloudy nights',
          ul: es
            ? ['Mira el mapa de nubes cada tarde: en Islandia los claros se mueven rápido y a veces basta con conducir 40-60 km.', 'Prioriza la noche, no el plan: si el claro está en otro punto de la ruta, cambia el orden de los días si puedes.', 'No te obsesiones con el Kp: con Kp 2-3 y cielo limpio se ven auroras en toda la isla.', 'Las zonas con montañas al sur, como la costa norte de Snæfellsnes, a veces quedan a sotavento y despejan antes.', 'Usa nuestra previsión por horas para el punto exacto donde duermes y activa el aviso del móvil.']
            : ['Check the cloud map every afternoon: in Iceland clear gaps move fast and sometimes 40-60 km of driving is enough.', 'Put the night first, not the plan: if the gap is elsewhere on your route, swap the order of the days if you can.', 'Do not obsess over Kp: with Kp 2-3 and a clean sky, aurora shows all over the island.', 'Places with mountains to the south, such as the north coast of Snæfellsnes, are sometimes in the lee and clear first.', 'Use our hourly forecast for the exact spot where you sleep and turn on the phone alert.'] },
      ],
      faq: es
        ? [['¿Hace falta un 4x4?', 'Para esta ruta por la carretera 1 y Snæfellsnes no es imprescindible, pero sí neumáticos de invierno, y un 4x4 da tranquilidad con nieve. Las carreteras de montaña (F-roads) están cerradas en invierno.'], ['¿Dónde miro el estado de las carreteras?', 'En road.is (la web oficial de carreteras de Islandia) y el tiempo en vedur.is. Consulta los dos cada mañana.']]
        : [['Do I need a 4x4?', 'For this route on Road 1 and Snæfellsnes it is not essential, but winter tyres are, and a 4x4 gives peace of mind in snow. Mountain roads (F-roads) are closed in winter.'], ['Where do I check road conditions?', 'On road.is (Iceland\'s official road site) and the weather on vedur.is. Check both every morning.']],
      src: [SRC_NASA[l], ['road.is', 'https://www.road.is/'], ['vedur.is', 'https://en.vedur.is/']],
    };
  },

  austral: l => {
    const es = l === 'es', S = ['tasmania', 'nueva-zelanda', 'ushuaia'];
    return {
      sec: [
        { h: es ? 'Los tres destinos comparados' : 'The three destinations compared',
          table: { head: [es ? 'Destino' : 'Destination', es ? 'Kp mínimo' : 'Minimum Kp', es ? 'Noche cerrada (jun)' : 'Dark hours (Jun)', es ? 'Nubes medias may-ago' : 'Mean cloud May-Aug', es ? 'Temp. media jul' : 'Mean temp Jul'], rows: S.map(s => [dl(s), String(K.cal[s].k), `${n1(l, K.cal[s].darkH[5])} h`, pc(l, [4, 5, 6, 7].reduce((a, m) => a + CL[s].c[m], 0) / 4), `${CL[s].t[6]} °C`]) },
          after: [es ? 'El Kp mínimo sale de la latitud magnética de cada sitio, con la misma regla que usa nuestra previsión. Aunque Ushuaia está más al sur que Hobart, el polo magnético sur está desplazado hacia Australia, y por eso Tasmania y Nueva Zelanda necesitan menos actividad. Es el dato que más sorprende a quien planea su primer viaje de aurora austral.' : 'Minimum Kp comes from each place\'s magnetic latitude, with the same rule our forecast uses. Even though Ushuaia is further south than Hobart, the south magnetic pole is shifted towards Australia, which is why Tasmania and New Zealand need less activity. It is the fact that most surprises people planning their first southern lights trip.'] },
        { h: es ? 'Horas de noche cerrada a lo largo del año' : 'Hours of true darkness through the year',
          p: [es ? 'En el hemisferio sur la temporada es la inversa de la nuestra. De mayo a agosto hay más de 11 horas de noche cerrada en los tres destinos; en diciembre y enero, muy pocas (y en Ushuaia, ninguna). Marzo y septiembre combinan noches ya largas con el empujón del equinoccio.' : 'In the southern hemisphere the season is the reverse of ours. From May to August there are more than 11 hours of true darkness at all three; in December and January very few (and in Ushuaia, none). March and September combine long-enough nights with the equinox boost.'],
          html: lines({ labels: MS[l], series: S.map(s => K.cal[s].darkH), colors: [C1, C2, C3], unit: ' h', legend: S.map(s => nm(l, s)), title: es ? 'Horas de noche cerrada el día 15 de cada mes' : 'Hours of true darkness on the 15th of each month' }) },
        { h: es ? 'Por qué la cámara ve una aurora austral rosa' : 'Why the camera sees a pink southern aurora',
          p: [es ? 'Desde Tasmania o Nueva Zelanda casi siempre se ve la parte alta de la aurora, a 200-300 km de altura, porque el óvalo queda lejos, hacia la Antártida. Ahí domina el rojo del oxígeno y, mezclado con el verde de más abajo y el azul-violeta del nitrógeno, la cámara lo registra como rosa y magenta. A simple vista suele parecer un resplandor blanquecino en el horizonte sur; por eso los cazadores de auroras locales siempre hacen una foto de prueba antes de decidir si «hay algo».' : 'From Tasmania or New Zealand you almost always see the top of the aurora, 200-300 km up, because the oval sits far away towards Antarctica. Oxygen red dominates there and, mixed with green lower down and nitrogen blue-violet, the camera records it as pink and magenta. To the eye it usually looks like a whitish glow on the southern horizon; that is why local aurora hunters always take a test shot before deciding whether "there is something".'] },
      ],
      faq: es
        ? [['¿Se puede ver la aurora austral desde Australia continental?', 'Solo en tormentas fuertes, desde el sur de Victoria o el sur de Australia Occidental, y muy baja. En mayo de 2024 se vio incluso desde Sídney, pero eso pasa pocas veces por década.'], ['¿Cuál es el mejor mes para ver la aurora austral?', 'Marzo-abril y agosto-septiembre suelen ser los mejores: noches largas y el efecto equinoccio. Junio y julio tienen más horas de noche, pero el tiempo es más frío y a veces más nublado.']]
        : [['Can you see the southern lights from mainland Australia?', 'Only during strong storms, from southern Victoria or southern Western Australia, and very low. In May 2024 it was even seen from Sydney, but that happens a few times a decade.'], ['What is the best month for the southern lights?', 'March-April and August-September are usually best: long nights plus the equinox effect. June and July have more hours of night, but it is colder and sometimes cloudier.']],
      src: [SRC_NASA[l]],
    };
  },

  ...DEEP2,
};

export function applyDeep(GUIDES) {
  for (const g of GUIDES) { const f = DEEP[g.id]; if (!f) continue; for (const l of ['es', 'en']) { if (!g[l]) continue; const b = f(l); g[l].sec = [...g[l].sec, ...(b.sec || [])]; g[l].faq = [...(g[l].faq || []), ...(b.faq || [])]; g[l].src = [...(g[l].src || []), ...(b.src || [])]; } }
}
