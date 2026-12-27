// Resumen semanal de auroras: una página por semana (lunes a domingo) y un índice, en 6 idiomas.
// Los datos los guarda cada lunes el workflow «Resumen semanal» (tools/weekly-fetch.mjs → tools/weekly/AAAA-SS.json):
// Kp cada 3 h (GFZ o NOAA), las noches del registro de aciertos (src/ledger.js) y la previsión de Kp de los 3 días siguientes.
// Todo el texto sale de los datos: no se inventa nada. Si Jesús quiere añadir algo, va en "note": { es: '…' } del JSON.
import fs from 'node:fs';
import path from 'node:path';
import { moons } from './plan.mjs';

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), 'weekly');
export const WEEKS = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter(f => /^\d{4}-\d{2}\.json$/.test(f)).sort().reverse().map(f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'))) : [];

export const WK_LANGS = ['es', 'en', 'fr', 'it', 'de', 'nl', 'sv', 'no', 'fi', 'ru'];
// escala G de la NOAA con los tercios de Kp (5- = 4,67 ya es G1, como en SpaceWeatherLive)
const G = k => (k >= 8.6 ? 5 : k >= 7.6 ? 4 : k >= 6.6 ? 3 : k >= 5.6 ? 2 : k >= 4.6 ? 1 : 0);
const LV = k => (G(k) >= 2 ? 3 : G(k) === 1 ? 2 : k >= 4 ? 1 : 0); // tranquila · algo de actividad · tormenta menor (G1) · tormenta (G2+)
const COL = ['#3ddc97', '#e8d44d', '#f59e3b', '#ef5a8a'];
// Kp en tercios, como la publican NOAA y GFZ: 5,67 → «6-», 5,33 → «5+», 5 → «5»
const f1 = x => { const n = Math.round(x * 3), i = Math.round(n / 3), r = n - i * 3; return `${i}${r > 0 ? '+' : r < 0 ? '-' : ''}`; };

export const WK = {
  es: {
    path: '/resumen-semanal/', nav: 'Resumen semanal',
    title: 'Resumen semanal de auroras: actividad, dónde se vieron y qué viene | NowAurora',
    desc: 'Cada lunes, el resumen de la semana de auroras: la actividad geomagnética día a día, en qué destinos fueron visibles, si acertamos y qué esperar la semana siguiente.',
    h1: 'Resumen semanal de auroras', lead: 'Cada lunes repasamos la semana: cuánta actividad hubo, dónde se vio la aurora, si nuestra previsión acertó y qué viene después. Todo sale de datos medidos, sin adornos.',
    empty: 'El primer resumen sale el lunes.',
    wTitle: (a, b) => `Auroras del ${a} al ${b}: resumen de la semana | NowAurora`, wH1: (a, b) => `Auroras: semana del ${a} al ${b}`,
    wDesc: (a, b, k, n, t) => `Resumen de auroras del ${a} al ${b}: Kp máximo ${k}, aurora visible en ${n} de ${t} destinos y previsión para la semana siguiente.`,
    kind: ['Semana tranquila', 'Semana con algo de actividad', 'Semana con tormenta geomagnética menor', 'Semana de tormenta geomagnética'],
    lead1: (kind, k, day, g) => `${kind}: la Kp llegó como mucho a ${k}${g ? ` (tormenta G${g})` : ''}, el ${day}.`,
    days4: n => n ? ` Hubo ${n} ${n === 1 ? 'día' : 'días'} con Kp 4 o más, suficiente para buenas auroras en Laponia, el norte de Noruega e Islandia.` : ' Ningún día pasó de Kp 4, pero en Laponia, el norte de Noruega e Islandia basta con Kp 2-3 si el cielo está despejado.',
    actH: 'La actividad, día a día', actP: 'Kp máxima de cada día (hora UTC). Con Kp 4 o más la aurora suele verse con fuerza en Laponia; con Kp 6 o más, también en el norte de Europa central.',
    seenH: 'Dónde se vio la aurora', seenP: (n, t) => `La aurora fue visible al menos una noche en ${n} de los ${t} destinos que seguimos. Contamos una noche como «visible» si nuestra estimación en directo pasó del 25 % durante al menos una hora o alguien avisó de un avistamiento cerca con el cielo despejado.`,
    nights: (n, t) => `${n} de ${t} noches`, bestN: (d, n, p) => `La mejor noche fue la del ${n} en ${d}, con un máximo del ${p} %.`, none: 'Esta semana no fue visible en ninguno de los destinos que seguimos: entre las nubes y la poca actividad, tocó esperar.',
    accH: '¿Acertamos?', acc: (y, yt, nn, nt) => [yt ? `Cuando por la tarde dijimos «sí, merece la pena salir», se vio en ${y} de ${yt} noches.` : '', nt ? `Cuando dijimos «hoy mejor duerme», no se vio en ${nn} de ${nt} noches.` : ''].filter(Boolean).join(' '), accMore: 'Todas las noches, una a una, en', accL: 'el registro de aciertos',
    nextH: 'Qué esperar la próxima semana', next: (k, d) => `La previsión de la NOAA para los próximos tres días llega como mucho a Kp ${k} (${d}).`, nextCalm: 'Si no aparece una eyección de masa coronal, lo normal es una actividad parecida: buena en Laponia con cielo despejado, nada más al sur.', nextStorm: 'Con esa actividad, la aurora podría verse más al sur de lo habitual: activa un aviso para tu ciudad.',
    moonNew: d => `La luna nueva es el ${d}: las noches de alrededor serán las más oscuras del mes.`, moonFull: d => `La luna llena es el ${d}: tapa las auroras débiles, pero no las fuertes.`,
    noteH: 'Nota de Jesús', archH: 'Semanas anteriores', more: 'Más', kpL: 'Índice Kp ahora', planL: 'Planificador de viajes', g: g => `G${g}`,
  },
  en: {
    path: '/en/weekly-aurora-report/', nav: 'Weekly report',
    title: 'Weekly aurora report: activity, where it was seen and what is next | NowAurora',
    desc: 'Every Monday, the week in auroras: geomagnetic activity day by day, which destinations saw the northern lights, whether our forecast was right and what to expect next week.',
    h1: 'Weekly aurora report', lead: 'Every Monday we look back at the week: how much activity there was, where the aurora was seen, whether our forecast got it right and what comes next. All from measured data, no hype.',
    empty: 'The first report comes out on Monday.',
    wTitle: (a, b) => `Northern lights ${a} to ${b}: weekly aurora report | NowAurora`, wH1: (a, b) => `Aurora report: ${a} to ${b}`,
    wDesc: (a, b, k, n, t) => `Weekly aurora report for ${a} to ${b}: peak Kp ${k}, aurora visible at ${n} of ${t} destinations, and the outlook for next week.`,
    kind: ['A quiet week', 'A week with some activity', 'A week with a minor geomagnetic storm', 'A geomagnetic storm week'],
    lead1: (kind, k, day, g) => `${kind}: Kp peaked at ${k}${g ? ` (G${g} storm)` : ''} on ${day}.`,
    days4: n => n ? ` There ${n === 1 ? 'was 1 day' : `were ${n} days`} with Kp 4 or more, enough for strong displays in Lapland, northern Norway and Iceland.` : ' No day went above Kp 4, but in Lapland, northern Norway and Iceland Kp 2-3 is enough under clear skies.',
    actH: 'Activity day by day', actP: 'Highest Kp of each day (UTC). With Kp 4 or more the aurora is usually strong in Lapland; with Kp 6 or more it can also reach the UK, Germany and the Netherlands.',
    seenH: 'Where the aurora was seen', seenP: (n, t) => `The aurora was visible on at least one night at ${n} of the ${t} destinations we track. A night counts as "visible" if our live estimate stayed above 25% for at least an hour, or someone reported a nearby sighting under clear skies.`,
    nights: (n, t) => `${n} of ${t} nights`, bestN: (d, n, p) => `The best night was ${n} in ${d}, peaking at ${p}%.`, none: 'This week it was not visible at any of the destinations we track: between clouds and low activity, it was a week of waiting.',
    accH: 'Did we get it right?', acc: (y, yt, nn, nt) => [yt ? `When we said "yes, worth going out" in the afternoon, it was seen on ${y} of ${yt} nights.` : '', nt ? `When we said "better get some sleep", it was not seen on ${nn} of ${nt} nights.` : ''].filter(Boolean).join(' '), accMore: 'Every night, one by one, in', accL: 'our accuracy log',
    nextH: 'What to expect next week', next: (k, d) => `NOAA's forecast for the next three days peaks at Kp ${k} (${d}).`, nextCalm: 'Unless a coronal mass ejection shows up, expect similar activity: good in Lapland under clear skies, nothing further south.', nextStorm: 'With that much activity the aurora could be seen further south than usual: turn on an alert for your town.',
    moonNew: d => `New moon is on ${d}: the nights around it will be the darkest of the month.`, moonFull: d => `Full moon is on ${d}: it hides faint auroras, but not strong ones.`,
    noteH: 'A note from Jesús', archH: 'Previous weeks', more: 'More', kpL: 'Kp index now', planL: 'Trip planner', g: g => `G${g}`,
  },
  fr: {
    path: '/fr/bilan-hebdo-aurores/', nav: 'Bilan de la semaine',
    title: 'Bilan hebdomadaire des aurores : activité, où on les a vues et la suite | NowAurora',
    desc: 'Chaque lundi, la semaine des aurores : l\'activité géomagnétique jour par jour, les destinations où elles étaient visibles, si notre prévision a vu juste et ce qui vient.',
    h1: 'Bilan hebdomadaire des aurores', lead: 'Chaque lundi, nous revenons sur la semaine : l\'activité, où l\'aurore a été vue, si notre prévision a vu juste et ce qui arrive. Uniquement des données mesurées.',
    empty: 'Le premier bilan sort lundi.',
    wTitle: (a, b) => `Aurores du ${a} au ${b} : bilan de la semaine | NowAurora`, wH1: (a, b) => `Aurores : semaine du ${a} au ${b}`,
    wDesc: (a, b, k, n, t) => `Bilan des aurores du ${a} au ${b} : Kp maximal ${k}, aurore visible dans ${n} destinations sur ${t}, et prévision pour la semaine suivante.`,
    kind: ['Semaine calme', 'Semaine avec un peu d\'activité', 'Semaine avec un orage géomagnétique mineur', 'Semaine d\'orage géomagnétique'],
    lead1: (kind, k, day, g) => `${kind} : le Kp a atteint au plus ${k}${g ? ` (orage G${g})` : ''}, le ${day}.`,
    days4: n => n ? ` Il y a eu ${n} jour${n > 1 ? 's' : ''} avec Kp 4 ou plus, assez pour de belles aurores en Laponie, dans le nord de la Norvège et en Islande.` : ' Aucun jour n\'a dépassé Kp 4, mais en Laponie, dans le nord de la Norvège et en Islande, Kp 2-3 suffit par ciel dégagé.',
    actH: 'L\'activité jour par jour', actP: 'Kp maximal de chaque jour (heure UTC). Avec Kp 4 ou plus, l\'aurore est souvent forte en Laponie ; avec Kp 7 ou plus, elle peut atteindre le nord de la France.',
    seenH: 'Où l\'aurore a été vue', seenP: (n, t) => `L'aurore a été visible au moins une nuit dans ${n} des ${t} destinations que nous suivons. Une nuit compte comme « visible » si notre estimation en direct a dépassé 25 % pendant au moins une heure, ou si quelqu'un a signalé une observation proche par ciel dégagé.`,
    nights: (n, t) => `${n} nuits sur ${t}`, bestN: (d, n, p) => `La meilleure nuit a été celle du ${n} à ${d}, avec un maximum de ${p} %.`, none: 'Cette semaine, elle n\'a été visible dans aucune des destinations suivies : entre les nuages et la faible activité, il a fallu patienter.',
    accH: 'Avons-nous vu juste ?', acc: (y, yt, nn, nt) => [yt ? `Quand nous avons dit « oui, ça vaut le coup de sortir », elle a été vue ${y} nuits sur ${yt}.` : '', nt ? `Quand nous avons dit « ce soir, mieux vaut dormir », elle n'a pas été vue ${nn} nuits sur ${nt}.` : ''].filter(Boolean).join(' '), accMore: 'Toutes les nuits, une par une, dans', accL: 'notre registre de fiabilité',
    nextH: 'À quoi s\'attendre la semaine prochaine', next: (k, d) => `La prévision de la NOAA pour les trois prochains jours atteint au plus Kp ${k} (${d}).`, nextCalm: 'Sauf éjection de masse coronale, l\'activité devrait rester semblable : bonne en Laponie par ciel dégagé, rien plus au sud.', nextStorm: 'Avec une telle activité, l\'aurore pourrait se voir plus au sud que d\'habitude : activez une alerte pour votre ville.',
    moonNew: d => `La nouvelle lune tombe le ${d} : les nuits autour seront les plus sombres du mois.`, moonFull: d => `La pleine lune tombe le ${d} : elle cache les aurores faibles, pas les fortes.`,
    noteH: 'Le mot de Jesús', archH: 'Semaines précédentes', more: 'Plus', kpL: 'Indice Kp en direct', planL: 'Planificateur de voyage', g: g => `G${g}`,
  },
  it: {
    path: '/it/resoconto-settimanale-aurore/', nav: 'Resoconto settimanale',
    title: 'Resoconto settimanale delle aurore: attività, dove si sono viste e cosa arriva | NowAurora',
    desc: 'Ogni lunedì, la settimana delle aurore: l\'attività geomagnetica giorno per giorno, in quali destinazioni si sono viste, se la previsione era giusta e cosa aspettarsi.',
    h1: 'Resoconto settimanale delle aurore', lead: 'Ogni lunedì ripercorriamo la settimana: quanta attività c\'è stata, dove si è vista l\'aurora, se la nostra previsione ha indovinato e cosa arriva. Solo dati misurati.',
    empty: 'Il primo resoconto esce lunedì.',
    wTitle: (a, b) => `Aurore dal ${a} al ${b}: resoconto della settimana | NowAurora`, wH1: (a, b) => `Aurore: settimana dal ${a} al ${b}`,
    wDesc: (a, b, k, n, t) => `Resoconto delle aurore dal ${a} al ${b}: Kp massimo ${k}, aurora visibile in ${n} destinazioni su ${t} e previsione per la settimana dopo.`,
    kind: ['Settimana tranquilla', 'Settimana con un po\' di attività', 'Settimana con una tempesta geomagnetica minore', 'Settimana di tempesta geomagnetica'],
    lead1: (kind, k, day, g) => `${kind}: il Kp è arrivato al massimo a ${k}${g ? ` (tempesta G${g})` : ''}, ${day}.`,
    days4: n => n ? ` Ci ${n === 1 ? 'è stato 1 giorno' : `sono stati ${n} giorni`} con Kp 4 o più, abbastanza per belle aurore in Lapponia, nel nord della Norvegia e in Islanda.` : ' Nessun giorno ha superato Kp 4, ma in Lapponia, nel nord della Norvegia e in Islanda basta Kp 2-3 con il cielo sereno.',
    actH: 'L\'attività giorno per giorno', actP: 'Kp massimo di ogni giorno (ora UTC). Con Kp 4 o più l\'aurora è spesso forte in Lapponia; con Kp 8 o più può arrivare anche in Italia.',
    seenH: 'Dove si è vista l\'aurora', seenP: (n, t) => `L'aurora è stata visibile almeno una notte in ${n} delle ${t} destinazioni che seguiamo. Una notte conta come «visibile» se la nostra stima in diretta ha superato il 25% per almeno un'ora, o se qualcuno ha segnalato un avvistamento vicino con il cielo sereno.`,
    nights: (n, t) => `${n} notti su ${t}`, bestN: (d, n, p) => `La notte migliore è stata quella del ${n} a ${d}, con un massimo del ${p}%.`, none: 'Questa settimana non è stata visibile in nessuna delle destinazioni che seguiamo: tra nuvole e poca attività, è toccato aspettare.',
    accH: 'Abbiamo indovinato?', acc: (y, yt, nn, nt) => [yt ? `Quando abbiamo detto «sì, vale la pena uscire», si è vista in ${y} notti su ${yt}.` : '', nt ? `Quando abbiamo detto «stanotte meglio dormire», non si è vista in ${nn} notti su ${nt}.` : ''].filter(Boolean).join(' '), accMore: 'Tutte le notti, una per una, nel', accL: 'registro delle previsioni',
    nextH: 'Cosa aspettarsi la prossima settimana', next: (k, d) => `La previsione NOAA per i prossimi tre giorni arriva al massimo a Kp ${k} (${d}).`, nextCalm: 'Salvo un\'espulsione di massa coronale, l\'attività dovrebbe restare simile: buona in Lapponia con il cielo sereno, niente più a sud.', nextStorm: 'Con questa attività l\'aurora potrebbe vedersi più a sud del solito: attiva un avviso per la tua città.',
    moonNew: d => `La luna nuova è il ${d}: le notti intorno saranno le più buie del mese.`, moonFull: d => `La luna piena è il ${d}: nasconde le aurore deboli, non quelle forti.`,
    noteH: 'La nota di Jesús', archH: 'Settimane precedenti', more: 'Altro', kpL: 'Indice Kp ora', planL: 'Pianificatore di viaggio', g: g => `G${g}`,
  },
  de: {
    path: '/de/polarlicht-wochenrueckblick/', nav: 'Wochenrückblick',
    title: 'Polarlicht-Wochenrückblick: Aktivität, wo sie zu sehen waren und was kommt | NowAurora',
    desc: 'Jeden Montag die Polarlicht-Woche: geomagnetische Aktivität Tag für Tag, an welchen Reisezielen sie zu sehen waren, ob unsere Vorhersage stimmte und was als Nächstes kommt.',
    h1: 'Polarlicht-Wochenrückblick', lead: 'Jeden Montag blicken wir auf die Woche zurück: wie viel Aktivität es gab, wo Polarlichter zu sehen waren, ob unsere Vorhersage stimmte und was kommt. Nur gemessene Daten.',
    empty: 'Der erste Rückblick erscheint am Montag.',
    wTitle: (a, b) => `Polarlichter ${a} bis ${b}: Wochenrückblick | NowAurora`, wH1: (a, b) => `Polarlichter: Woche vom ${a} bis ${b}`,
    wDesc: (a, b, k, n, t) => `Polarlicht-Rückblick vom ${a} bis ${b}: maximaler Kp ${k}, Polarlicht an ${n} von ${t} Reisezielen sichtbar und Ausblick auf die nächste Woche.`,
    kind: ['Eine ruhige Woche', 'Eine Woche mit etwas Aktivität', 'Eine Woche mit kleinem geomagnetischem Sturm', 'Eine Woche mit geomagnetischem Sturm'],
    lead1: (kind, k, day, g) => `${kind}: Der Kp erreichte höchstens ${k}${g ? ` (G${g}-Sturm)` : ''}, am ${day}.`,
    days4: n => n ? ` An ${n} ${n === 1 ? 'Tag' : 'Tagen'} lag der Kp bei 4 oder mehr, genug für starke Polarlichter in Lappland, Nordnorwegen und Island.` : ' An keinem Tag lag der Kp über 4, aber in Lappland, Nordnorwegen und Island reicht Kp 2-3 bei klarem Himmel.',
    actH: 'Die Aktivität Tag für Tag', actP: 'Höchster Kp jedes Tages (UTC). Ab Kp 4 sind Polarlichter in Lappland meist kräftig; ab Kp 6 bis 7 können sie auch in Deutschland zu sehen sein.',
    seenH: 'Wo Polarlichter zu sehen waren', seenP: (n, t) => `Polarlichter waren in mindestens einer Nacht an ${n} der ${t} Reiseziele sichtbar, die wir verfolgen. Eine Nacht zählt als „sichtbar“, wenn unsere Live-Schätzung mindestens eine Stunde über 25 % lag oder jemand eine Sichtung in der Nähe bei klarem Himmel gemeldet hat.`,
    nights: (n, t) => `${n} von ${t} Nächten`, bestN: (d, n, p) => `Die beste Nacht war die vom ${n} in ${d}, mit höchstens ${p} %.`, none: 'Diese Woche waren sie an keinem der verfolgten Reiseziele sichtbar: zwischen Wolken und wenig Aktivität hieß es warten.',
    accH: 'Lagen wir richtig?', acc: (y, yt, nn, nt) => [yt ? `Wenn wir am Nachmittag „Ja, Rausgehen lohnt sich“ sagten, waren sie in ${y} von ${yt} Nächten zu sehen.` : '', nt ? `Wenn wir „Heute lieber schlafen“ sagten, waren sie in ${nn} von ${nt} Nächten nicht zu sehen.` : ''].filter(Boolean).join(' '), accMore: 'Jede Nacht einzeln im', accL: 'Trefferprotokoll',
    nextH: 'Was nächste Woche zu erwarten ist', next: (k, d) => `Die NOAA-Vorhersage für die nächsten drei Tage erreicht höchstens Kp ${k} (${d}).`, nextCalm: 'Ohne koronalen Massenauswurf bleibt die Aktivität wohl ähnlich: gut in Lappland bei klarem Himmel, weiter südlich nichts.', nextStorm: 'Bei dieser Aktivität könnten Polarlichter weiter südlich als sonst zu sehen sein: Aktiviere eine Benachrichtigung für deinen Ort.',
    moonNew: d => `Neumond ist am ${d}: Die Nächte drumherum sind die dunkelsten des Monats.`, moonFull: d => `Vollmond ist am ${d}: Er überstrahlt schwache Polarlichter, aber keine starken.`,
    noteH: 'Eine Notiz von Jesús', archH: 'Frühere Wochen', more: 'Mehr', kpL: 'Kp-Index aktuell', planL: 'Reiseplaner', g: g => `G${g}`,
  },
  nl: {
    path: '/nl/noorderlicht-weekoverzicht/', nav: 'Weekoverzicht',
    title: 'Noorderlicht-weekoverzicht: activiteit, waar het te zien was en wat er komt | NowAurora',
    desc: 'Elke maandag de noorderlichtweek: de geomagnetische activiteit per dag, op welke bestemmingen het te zien was, of onze verwachting klopte en wat er komt.',
    h1: 'Noorderlicht-weekoverzicht', lead: 'Elke maandag kijken we terug op de week: hoeveel activiteit er was, waar het noorderlicht te zien was, of onze verwachting klopte en wat er komt. Alleen gemeten gegevens.',
    empty: 'Het eerste overzicht verschijnt maandag.',
    wTitle: (a, b) => `Noorderlicht ${a} tot ${b}: weekoverzicht | NowAurora`, wH1: (a, b) => `Noorderlicht: week van ${a} tot ${b}`,
    wDesc: (a, b, k, n, t) => `Noorderlicht-weekoverzicht van ${a} tot ${b}: hoogste Kp ${k}, zichtbaar op ${n} van de ${t} bestemmingen en de verwachting voor volgende week.`,
    kind: ['Een rustige week', 'Een week met wat activiteit', 'Een week met een kleine geomagnetische storm', 'Een week met een geomagnetische storm'],
    lead1: (kind, k, day, g) => `${kind}: de Kp kwam hooguit tot ${k}${g ? ` (G${g}-storm)` : ''}, op ${day}.`,
    days4: n => n ? ` Er ${n === 1 ? 'was 1 dag' : `waren ${n} dagen`} met Kp 4 of meer, genoeg voor sterk noorderlicht in Lapland, Noord-Noorwegen en IJsland.` : ' Geen enkele dag kwam boven Kp 4, maar in Lapland, Noord-Noorwegen en IJsland is Kp 2-3 genoeg bij heldere lucht.',
    actH: 'De activiteit per dag', actP: 'Hoogste Kp van elke dag (UTC). Vanaf Kp 4 is het noorderlicht in Lapland meestal sterk; vanaf Kp 6 tot 7 kan het ook in Nederland te zien zijn.',
    seenH: 'Waar het noorderlicht te zien was', seenP: (n, t) => `Het noorderlicht was minstens één nacht zichtbaar op ${n} van de ${t} bestemmingen die we volgen. Een nacht telt als "zichtbaar" als onze live schatting minstens een uur boven 25 % lag, of als iemand een waarneming in de buurt meldde bij heldere lucht.`,
    nights: (n, t) => `${n} van ${t} nachten`, bestN: (d, n, p) => `De beste nacht was die van ${n} in ${d}, met hooguit ${p} %.`, none: 'Deze week was het op geen van de bestemmingen die we volgen te zien: tussen wolken en weinig activiteit was het wachten.',
    accH: 'Klopte het?', acc: (y, yt, nn, nt) => [yt ? `Als we 's middags zeiden "ja, het is de moeite om naar buiten te gaan", was het te zien in ${y} van ${yt} nachten.` : '', nt ? `Als we zeiden "vannacht kun je beter slapen", was het niet te zien in ${nn} van ${nt} nachten.` : ''].filter(Boolean).join(' '), accMore: 'Elke nacht apart in het', accL: 'trefferslogboek',
    nextH: 'Wat je volgende week kunt verwachten', next: (k, d) => `De NOAA-verwachting voor de komende drie dagen komt hooguit tot Kp ${k} (${d}).`, nextCalm: 'Tenzij er een coronale massa-ejectie komt, blijft de activiteit waarschijnlijk vergelijkbaar: goed in Lapland bij heldere lucht, verder naar het zuiden niets.', nextStorm: 'Met zoveel activiteit kan het noorderlicht verder naar het zuiden te zien zijn dan normaal: zet een melding aan voor je woonplaats.',
    moonNew: d => `Nieuwe maan is op ${d}: de nachten eromheen zijn de donkerste van de maand.`, moonFull: d => `Volle maan is op ${d}: die overstraalt zwak noorderlicht, maar geen sterk.`,
    noteH: 'Een notitie van Jesús', archH: 'Eerdere weken', more: 'Meer', kpL: 'Kp-index nu', planL: 'Reisplanner', g: g => `G${g}`,
  },
};

// Cálculos de una semana (independientes del idioma)
export function weekStats(W, logDests) {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(Date.parse(W.from + 'T00:00:00Z') + i * 864e5).toISOString().slice(0, 10);
    const ks = W.kp.filter(([t]) => new Date(t).toISOString().slice(0, 10) === d);
    const top = ks.reduce((a, b) => (b[1] > (a ? a[1] : -1) ? b : a), null);
    days.push({ d, k: top ? top[1] : null, t: top ? top[0] : null });
  }
  const peak = days.reduce((a, b) => (b.k != null && b.k > (a ? a.k : -1) ? b : a), null) || { k: 0, d: W.from, t: null };
  const rows = W.rows.filter(r => r.night >= W.from && r.night <= W.to && logDests.includes(r.slug));
  const by = {};
  for (const r of rows) { const o = by[r.slug] || (by[r.slug] = { slug: r.slug, n: 0, seen: 0, best: null }); o.n++; if (r.seen) o.seen++; if (!o.best || r.maxp > o.best.maxp) o.best = r; }
  const dests = Object.values(by).sort((a, b) => b.seen - a.seen || (b.best?.maxp || 0) - (a.best?.maxp || 0));
  const best = rows.reduce((a, b) => (b.maxp > (a ? a.maxp : -1) ? b : a), null);
  const yes = rows.filter(r => r.fc_lv === 3), no = rows.filter(r => r.fc_lv === 0);
  return { days, peak, dests, best, seenN: dests.filter(x => x.seen).length, tracked: dests.length, days4: days.filter(x => x.k != null && x.k >= 4).length,
    acc: [yes.filter(r => r.seen).length, yes.length, no.filter(r => !r.seen).length, no.length] };
}

// Gráfico de barras de la Kp máxima diaria (SVG en línea, sin JavaScript)
export function kpBars(S, l, loc) {
  const W = 420, H = 170, bw = 40, gap = (W - 7 * bw) / 8;
  const bars = S.days.map((x, i) => {
    const k = x.k ?? 0, h = Math.max(2, (k / 9) * (H - 50)), X = gap + i * (bw + gap), Y = H - 28 - h;
    const wd = new Date(x.d + 'T12:00:00Z').toLocaleDateString(loc, { weekday: 'short', timeZone: 'UTC' });
    return `<rect x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="5" fill="${COL[LV(k)]}"/><text x="${(X + bw / 2).toFixed(1)}" y="${(Y - 6).toFixed(1)}" text-anchor="middle" class="kb">${x.k == null ? '–' : f1(k, l)}</text><text x="${(X + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="kd">${wd}</text>`;
  }).join('');
  const y4 = H - 28 - (4 / 9) * (H - 50);
  return `<svg class="kpbars" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kp"><line x1="0" x2="${W}" y1="${y4.toFixed(1)}" y2="${y4.toFixed(1)}" class="k4"/><text x="2" y="${(y4 - 4).toFixed(1)}" class="kd">Kp 4</text>${bars}</svg>`;
}

export { G, LV, f1, moons };
