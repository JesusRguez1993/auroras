// Página «Cómo calculamos la probabilidad» (metodología), 6 idiomas. {acc} {kp} {about} se sustituyen en build.mjs.
export const METHOD = {
  es: {
    path: '/como-calculamos/', nav: 'Cómo calculamos', title: 'Cómo calculamos la probabilidad de ver auroras · NowAurora', h1: 'Cómo calculamos la probabilidad',
    desc: 'Qué datos usa NowAurora (NOAA, GFZ, MET Norway, FMI), cómo combina actividad solar, nubes, oscuridad y Luna en un porcentaje, y cuáles son sus límites.',
    lead: 'El porcentaje que ves en cada destino no sale de una sola fuente. Junta cuatro cosas que tienen que darse a la vez: que haya aurora, que sea de noche, que no haya nubes y que la Luna no moleste.',
    sec: [
      { h: 'La fórmula, en una línea', p: ['Probabilidad = aurora visible desde ese punto × oscuridad × cielo despejado × efecto de la Luna. Si cualquiera de las cuatro es cero, el resultado es cero: con una tormenta enorme pero el cielo cubierto, no vas a ver nada, y la web te lo dice así.'] },
      { h: '1. ¿Habrá aurora? La actividad solar', p: [
        'Para la próxima hora usamos el modelo OVATION de la NOAA, que estima dónde está el óvalo de la aurora en este momento a partir del viento solar medido por satélites. Como la aurora brilla a 100-300 km de altura, se puede ver desde lejos: buscamos la actividad en unos 1.000 km alrededor del punto y le damos menos peso cuanto más lejos está.',
        'Más allá de la próxima hora usamos la previsión del índice Kp a 3 días de la NOAA, y para el momento actual el Kp en tiempo real de la NOAA y el índice Hp30 del GFZ de Potsdam. Con el Kp y la latitud magnética del lugar (no la geográfica: el polo magnético está desplazado hacia Canadá) calculamos si el óvalo llega hasta allí. En las tres horas siguientes también tenemos en cuenta el campo magnético del viento solar (Bz): cuando apunta al sur, las auroras se encienden con más facilidad.',
        'Como referencia, el Kp que suele hacer falta en cada sitio aparece en cada destino, y el valor actual y la previsión están en la página del {kp}.'] },
      { h: '2. ¿Será de noche? La oscuridad', p: ['Calculamos la altura del Sol bajo el horizonte para ese lugar y esa hora. Con el Sol a menos de 6° bajo el horizonte todavía hay demasiada luz; a partir de 12° el cielo está oscuro del todo, y entre medias la probabilidad sube poco a poco. Por eso en pleno verano ártico, con sol de medianoche, el porcentaje es cero aunque haya tormenta.'] },
      { h: '3. ¿Habrá nubes? Varios modelos y una observación', p: [
        'Las nubes son lo que más falla en cualquier previsión de auroras, así que no nos fiamos de un solo modelo. Pedimos la nubosidad de varios modelos meteorológicos (MET Norway, la previsión MEPS de alta resolución y datos del Instituto Meteorológico de Finlandia) y los combinamos.',
        'Las nubes bajas y medias cuentan enteras, porque tapan la aurora; las altas y finas solo cuentan en parte. Al combinar, nos quedamos más cerca del modelo más nuboso que del más optimista: preferimos decirte que es difícil y que te sorprenda, a lo contrario. Si para la hora actual hay una estación a menos de 60 km con nubosidad observada, esa observación pesa más que los modelos. Y si alguna fuente no responde, suponemos algo más de nubes de lo que dicen las demás.'] },
      { h: '4. La Luna', p: ['La Luna llena ilumina el cielo y apaga las auroras débiles, aunque las fuertes se siguen viendo bien. Restamos hasta un 25 % con Luna llena y nada con Luna nueva, según la fase de esa noche.'] },
      { h: 'Qué significa cada porcentaje', id: 'pct', p: ['Un 30 % quiere decir que, en noches con condiciones parecidas, la aurora se ve más o menos 3 de cada 10 veces. No indica qué parte del cielo se iluminará ni lo intensa que será: solo la probabilidad de que la veas a simple vista o con el móvil desde ese punto. En el registro de aciertos puedes comprobar si se cumple.'], ul: ['Menos del 10 %: muy difícil. Solo merece la pena si ya estás fuera.', 'Del 10 % al 25 %: posible con suerte, sobre todo en las horas centrales de la noche.', 'Del 25 % al 50 %: buena noche. Sal a un sitio oscuro con vista al norte.', 'Más del 50 %: muy buena. Se dan pocas noches así.'] },
      { h: 'Cómo comprobamos si acierta', p: ['Cada noche guardamos lo que dijo la previsión en 22 destinos de referencia y lo comparamos después con lo que pasó de verdad: el modelo de la próxima hora y los avistamientos que manda la gente a menos de 75 km, solo si el cielo está despejado allí. Lo publicamos tal cual, aciertos y fallos, en el {acc}.'] },
      { h: 'Límites que conviene saber', ul: ['Es una estimación con datos públicos, no una garantía. Ninguna web puede prometerte una aurora.', 'Las subtormentas, los estallidos de unos minutos, no se pueden prever con horas de antelación.', 'La previsión de Kp a más de un día vista falla a menudo: las eyecciones solares llegan antes, después o no llegan.', 'No sabemos lo oscuro que es tu sitio exacto: una farola o una ciudad cerca restan mucho.', 'Las nubes pueden cambiar en una hora. Mira el porcentaje de nuevo antes de salir.'] },
    ],
    faq: [
      ['¿Por qué ponía 30 % y no vi nada?', 'Un 30 % significa que, en noches parecidas, la aurora se ve en torno a una de cada tres. Las más de las veces el fallo viene de nubes que los modelos no vieron o de una aurora que se quedó más al norte de lo previsto.'],
      ['¿Por qué otras webs dan números distintos?', 'Muchas solo muestran el Kp o el óvalo de la NOAA y no tienen en cuenta las nubes, la oscuridad ni la Luna en tu sitio. Nosotros lo combinamos todo para ese punto y esa hora, y por eso los porcentajes suelen ser más bajos y más realistas.'],
      ['¿Cada cuánto se actualiza?', 'La actividad solar en tiempo real, cada pocos minutos; las nubes, cada vez que los modelos publican una pasada nueva, normalmente cada hora.'],
    ],
    by: 'Lo ha creado y lo mantiene Jesús, ingeniero informático y coordinador de viajes que ha llevado grupos a la Laponia finlandesa y sueca. Más sobre él en {about}.',
    accL: 'registro de aciertos', kpL: 'índice Kp', aboutL: 'Sobre NowAurora',
  },
  en: {
    path: '/en/how-it-works/', nav: 'How it works', title: 'How we calculate the chance of seeing the northern lights · NowAurora', h1: 'How we calculate the chance',
    desc: 'What data NowAurora uses (NOAA, GFZ, MET Norway, FMI), how it combines solar activity, clouds, darkness and the Moon into one percentage, and its limits.',
    lead: 'The percentage you see for each place does not come from a single source. It combines four things that have to happen at once: there is an aurora, it is dark, there are no clouds and the Moon is not in the way.',
    sec: [
      { h: 'The formula in one line', p: ['Chance = aurora visible from that spot × darkness × clear sky × Moon effect. If any of the four is zero, the result is zero: a huge storm under a cloudy sky means you will not see anything, and the site tells you so.'] },
      { h: '1. Will there be an aurora? Solar activity', p: [
        'For the next hour we use NOAA\'s OVATION model, which estimates where the auroral oval is right now from the solar wind measured by satellites. Because the aurora glows 100-300 km up, it can be seen from far away: we look for activity within about 1,000 km of the spot and give it less weight the further away it is.',
        'Beyond the next hour we use NOAA\'s 3-day Kp forecast, and for right now NOAA\'s real-time Kp and the Hp30 index from GFZ Potsdam. With Kp and the place\'s magnetic latitude (not its geographic one: the magnetic pole sits towards Canada) we work out whether the oval reaches it. For the next three hours we also factor in the solar wind\'s magnetic field (Bz): when it points south, auroras switch on more easily.',
        'The Kp usually needed is shown on each destination page, and the current value and forecast are on the {kp} page.'] },
      { h: '2. Will it be dark? Darkness', p: ['We calculate how far the Sun is below the horizon for that place and time. With the Sun less than 6° below the horizon there is still too much light; from 12° the sky is fully dark, and in between the chance rises gradually. That is why during the Arctic summer, with the midnight sun, the percentage is zero even during a storm.'] },
      { h: '3. Will there be clouds? Several models and an observation', p: [
        'Clouds are what goes wrong most in any aurora forecast, so we do not trust a single model. We take cloud cover from several weather models (MET Norway, the high-resolution MEPS forecast and data from the Finnish Meteorological Institute) and combine them.',
        'Low and mid clouds count in full, because they block the aurora; thin high clouds only count in part. When combining, we stay closer to the cloudiest model than to the most optimistic one: we would rather say it is hard and have you surprised than the other way round. If there is a station within 60 km with observed cloud cover for the current hour, that observation outweighs the models. And if a source does not respond, we assume a bit more cloud than the others say.'] },
      { h: '4. The Moon', p: ['A full Moon lights up the sky and drowns out faint auroras, although strong ones still show well. We subtract up to 25% at full Moon and nothing at new Moon, depending on that night\'s phase.'] },
      { h: 'What each percentage means', id: 'pct', p: ['30% means that on nights with similar conditions the aurora is seen roughly 3 times out of 10. It does not say how much of the sky will light up or how bright it will be, only how likely you are to see it with your eyes or your phone from that spot. You can check whether it holds up in the accuracy log.'], ul: ['Below 10%: very unlikely. Only worth it if you are already outside.', '10% to 25%: possible with luck, especially in the middle of the night.', '25% to 50%: a good night. Head to a dark spot with a view north.', 'Above 50%: very good. There are few nights like this.'] },
      { h: 'How we check whether it is right', p: ['Every night we save what the forecast said for 22 reference destinations and later compare it with what actually happened: the next-hour model and sightings people send from within 75 km, only when the sky there is clear. We publish it as it is, hits and misses, in the {acc}.'] },
      { h: 'Limits worth knowing', ul: ['It is an estimate from public data, not a guarantee. No website can promise you an aurora.', 'Substorms, the bursts that last a few minutes, cannot be predicted hours ahead.', 'Kp forecasts more than a day ahead are often wrong: solar ejections arrive earlier, later or not at all.', 'We do not know how dark your exact spot is: a street light or a nearby town takes a lot away.', 'Clouds can change within an hour. Check the percentage again before heading out.'] },
    ],
    faq: [
      ['Why did it say 30% and I saw nothing?', '30% means that on similar nights the aurora shows about one time in three. Most misses come from clouds the models did not see or an aurora that stayed further north than expected.'],
      ['Why do other sites give different numbers?', 'Many only show Kp or NOAA\'s oval and ignore clouds, darkness and the Moon where you are. We combine everything for that spot and that hour, which is why our percentages tend to be lower and more realistic.'],
      ['How often is it updated?', 'Real-time solar activity every few minutes; clouds whenever the models publish a new run, usually every hour.'],
    ],
    by: 'Built and maintained by Jesús, a computer engineer and group trip coordinator who has led groups in Finnish and Swedish Lapland. More about him on {about}.',
    accL: 'accuracy log', kpL: 'live Kp index', aboutL: 'About NowAurora',
  },
  fr: {
    path: '/fr/methode/', nav: 'Notre méthode', title: 'Comment nous calculons la probabilité de voir des aurores · NowAurora', h1: 'Comment nous calculons la probabilité',
    desc: 'Les données utilisées par NowAurora (NOAA, GFZ, MET Norway, FMI), comment elles combinent activité solaire, nuages, obscurité et Lune en un pourcentage, et leurs limites.',
    lead: 'Le pourcentage affiché pour chaque lieu ne vient pas d\'une seule source. Il combine quatre conditions qui doivent être réunies en même temps : qu\'il y ait une aurore, qu\'il fasse nuit, qu\'il n\'y ait pas de nuages et que la Lune ne gêne pas.',
    sec: [
      { h: 'La formule en une ligne', p: ['Probabilité = aurore visible depuis ce point × obscurité × ciel dégagé × effet de la Lune. Si l\'un des quatre vaut zéro, le résultat est zéro : une énorme tempête sous un ciel couvert, et vous ne verrez rien, ce que le site vous dit clairement.'] },
      { h: '1. Y aura-t-il une aurore ? L\'activité solaire', p: [
        'Pour l\'heure qui vient, nous utilisons le modèle OVATION de la NOAA, qui estime où se trouve l\'ovale auroral en ce moment à partir du vent solaire mesuré par satellite. Comme l\'aurore brille à 100-300 km d\'altitude, on la voit de loin : nous cherchons l\'activité dans un rayon d\'environ 1 000 km et lui donnons moins de poids à mesure qu\'elle s\'éloigne.',
        'Au-delà de l\'heure qui vient, nous utilisons la prévision Kp à 3 jours de la NOAA, et pour l\'instant présent le Kp en temps réel de la NOAA et l\'indice Hp30 du GFZ de Potsdam. Avec le Kp et la latitude magnétique du lieu (et non géographique : le pôle magnétique est décalé vers le Canada), nous calculons si l\'ovale l\'atteint. Pour les trois heures suivantes, nous tenons aussi compte du champ magnétique du vent solaire (Bz) : quand il est orienté vers le sud, les aurores s\'allument plus facilement.',
        'Le Kp généralement nécessaire figure sur chaque page de destination, et la valeur actuelle et la prévision sur la page de l\'{kp}.'] },
      { h: '2. Fera-t-il nuit ? L\'obscurité', p: ['Nous calculons la hauteur du Soleil sous l\'horizon pour ce lieu et cette heure. À moins de 6° sous l\'horizon, il y a encore trop de lumière ; à partir de 12°, le ciel est complètement noir, et entre les deux la probabilité augmente progressivement. C\'est pourquoi en plein été arctique, avec le soleil de minuit, le pourcentage est nul même pendant une tempête.'] },
      { h: '3. Y aura-t-il des nuages ? Plusieurs modèles et une observation', p: [
        'Les nuages sont ce qui fait le plus échouer une prévision d\'aurores, c\'est pourquoi nous ne nous fions pas à un seul modèle. Nous récupérons la couverture nuageuse de plusieurs modèles météo (MET Norway, la prévision MEPS à haute résolution et les données de l\'Institut météorologique finlandais) et les combinons.',
        'Les nuages bas et moyens comptent entièrement, car ils cachent l\'aurore ; les nuages hauts et fins ne comptent qu\'en partie. En combinant, nous restons plus près du modèle le plus nuageux que du plus optimiste : nous préférons vous dire que c\'est difficile et être agréablement surpris, plutôt que l\'inverse. Si une station à moins de 60 km a observé la nébulosité pour l\'heure en cours, cette observation pèse plus que les modèles. Et si une source ne répond pas, nous supposons un peu plus de nuages que ce que disent les autres.'] },
      { h: '4. La Lune', p: ['La pleine Lune éclaire le ciel et noie les aurores faibles, même si les fortes restent bien visibles. Nous retirons jusqu\'à 25 % à la pleine Lune et rien à la nouvelle Lune, selon la phase de la nuit.'] },
      { h: 'Ce que signifie chaque pourcentage', id: 'pct', p: ['30 % veut dire que, par des nuits aux conditions semblables, l’aurore se voit environ 3 fois sur 10. Cela n’indique pas quelle part du ciel s’allumera ni son intensité, seulement la probabilité de la voir à l’œil nu ou au téléphone depuis ce lieu. Le registre des résultats permet de vérifier si c’est le cas.'], ul: ['Moins de 10 % : très difficile. Ne vaut la peine que si vous êtes déjà dehors.', 'De 10 % à 25 % : possible avec de la chance, surtout au milieu de la nuit.', 'De 25 % à 50 % : bonne nuit. Allez dans un endroit sombre avec vue vers le nord.', 'Plus de 50 % : très bonne. Ces nuits sont rares.'] },
      { h: 'Comment nous vérifions la fiabilité', p: ['Chaque nuit, nous enregistrons ce que disait la prévision pour 22 destinations de référence, puis nous la comparons à ce qui s\'est réellement passé : le modèle de l\'heure suivante et les observations envoyées par le public à moins de 75 km, seulement si le ciel y est dégagé. Nous publions le résultat tel quel, réussites et échecs, dans le {acc}.'] },
      { h: 'Les limites à connaître', ul: ['C\'est une estimation à partir de données publiques, pas une garantie. Aucun site ne peut vous promettre une aurore.', 'Les sous-orages, ces explosions de quelques minutes, ne se prévoient pas des heures à l\'avance.', 'La prévision de Kp à plus d\'un jour se trompe souvent : les éjections solaires arrivent plus tôt, plus tard ou pas du tout.', 'Nous ne savons pas à quel point votre endroit exact est sombre : un lampadaire ou une ville proche enlèvent beaucoup.', 'Les nuages peuvent changer en une heure. Vérifiez à nouveau le pourcentage avant de sortir.'] },
    ],
    faq: [
      ['Pourquoi le site indiquait 30 % et je n\'ai rien vu ?', '30 % signifie que, lors de nuits semblables, l\'aurore se montre environ une fois sur trois. La plupart des échecs viennent de nuages que les modèles n\'ont pas vus ou d\'une aurore restée plus au nord que prévu.'],
      ['Pourquoi d\'autres sites donnent-ils d\'autres chiffres ?', 'Beaucoup n\'affichent que le Kp ou l\'ovale de la NOAA, sans tenir compte des nuages, de l\'obscurité ni de la Lune chez vous. Nous combinons tout pour ce point et cette heure, d\'où des pourcentages souvent plus bas et plus réalistes.'],
      ['À quelle fréquence est-ce mis à jour ?', 'L\'activité solaire en temps réel toutes les quelques minutes ; les nuages à chaque nouvelle sortie des modèles, en général toutes les heures.'],
    ],
    by: 'Créé et maintenu par Jesús, ingénieur informaticien et coordinateur de voyages qui a accompagné des groupes en Laponie finlandaise et suédoise. Plus d\'infos sur {about}.',
    accL: 'registre de fiabilité', kpL: 'indice Kp', aboutL: 'À propos de NowAurora',
  },
  it: {
    path: '/it/come-calcoliamo/', nav: 'Come calcoliamo', title: 'Come calcoliamo la probabilità di vedere l\'aurora · NowAurora', h1: 'Come calcoliamo la probabilità',
    desc: 'Quali dati usa NowAurora (NOAA, GFZ, MET Norway, FMI), come combina attività solare, nuvole, buio e Luna in una percentuale, e quali sono i suoi limiti.',
    lead: 'La percentuale che vedi per ogni luogo non viene da una sola fonte. Mette insieme quattro cose che devono succedere tutte insieme: che ci sia l\'aurora, che sia buio, che non ci siano nuvole e che la Luna non disturbi.',
    sec: [
      { h: 'La formula in una riga', p: ['Probabilità = aurora visibile da quel punto × buio × cielo sereno × effetto della Luna. Se una delle quattro è zero, il risultato è zero: con una tempesta enorme ma il cielo coperto non vedrai nulla, e il sito te lo dice così.'] },
      { h: '1. Ci sarà l\'aurora? L\'attività solare', p: [
        'Per la prossima ora usiamo il modello OVATION della NOAA, che stima dove si trova l\'ovale aurorale in questo momento a partire dal vento solare misurato dai satelliti. Dato che l\'aurora brilla a 100-300 km di altezza, si vede da lontano: cerchiamo l\'attività entro circa 1.000 km dal punto e le diamo meno peso quanto più è lontana.',
        'Oltre la prossima ora usiamo la previsione del Kp a 3 giorni della NOAA, e per il momento attuale il Kp in tempo reale della NOAA e l\'indice Hp30 del GFZ di Potsdam. Con il Kp e la latitudine magnetica del luogo (non quella geografica: il polo magnetico è spostato verso il Canada) calcoliamo se l\'ovale arriva fin lì. Nelle tre ore successive teniamo conto anche del campo magnetico del vento solare (Bz): quando punta a sud, le aurore si accendono più facilmente.',
        'Il Kp che serve di solito è indicato in ogni destinazione, e il valore attuale e la previsione sono nella pagina dell\'{kp}.'] },
      { h: '2. Sarà buio? L\'oscurità', p: ['Calcoliamo l\'altezza del Sole sotto l\'orizzonte per quel luogo e quell\'ora. Con il Sole a meno di 6° sotto l\'orizzonte c\'è ancora troppa luce; da 12° il cielo è completamente buio, e nel mezzo la probabilità sale poco a poco. Per questo in piena estate artica, con il sole di mezzanotte, la percentuale è zero anche durante una tempesta.'] },
      { h: '3. Ci saranno nuvole? Più modelli e un\'osservazione', p: [
        'Le nuvole sono ciò che sbaglia di più in qualsiasi previsione di aurore, quindi non ci fidiamo di un solo modello. Prendiamo la nuvolosità da diversi modelli meteo (MET Norway, la previsione MEPS ad alta risoluzione e i dati dell\'Istituto Meteorologico Finlandese) e li combiniamo.',
        'Le nuvole basse e medie contano per intero, perché coprono l\'aurora; quelle alte e sottili contano solo in parte. Nel combinarle restiamo più vicini al modello più nuvoloso che a quello più ottimista: preferiamo dirti che è difficile e che tu resti sorpreso, piuttosto che il contrario. Se per l\'ora attuale c\'è una stazione a meno di 60 km con nuvolosità osservata, quell\'osservazione pesa più dei modelli. E se una fonte non risponde, supponiamo un po\' più di nuvole di quante ne indichino le altre.'] },
      { h: '4. La Luna', p: ['La Luna piena illumina il cielo e spegne le aurore deboli, anche se quelle forti si vedono ancora bene. Togliamo fino al 25 % con la Luna piena e niente con la Luna nuova, secondo la fase di quella notte.'] },
      { h: 'Cosa significa ogni percentuale', id: 'pct', p: ['Il 30 % significa che, in notti con condizioni simili, l’aurora si vede più o meno 3 volte su 10. Non dice quanta parte del cielo si illuminerà né quanto sarà intensa, solo quanto è probabile vederla a occhio nudo o con il telefono da quel punto. Nel registro dei risultati puoi verificare se torna.'], ul: ['Meno del 10 %: molto difficile. Vale la pena solo se sei già fuori.', 'Dal 10 % al 25 %: possibile con un po\' di fortuna, soprattutto nelle ore centrali della notte.', 'Dal 25 % al 50 %: buona notte. Vai in un posto buio con vista a nord.', 'Oltre il 50 %: ottima. Ci sono poche notti così.'] },
      { h: 'Come verifichiamo se ci azzecca', p: ['Ogni notte salviamo cosa diceva la previsione in 22 destinazioni di riferimento e poi la confrontiamo con ciò che è successo davvero: il modello della prossima ora e gli avvistamenti inviati dalle persone entro 75 km, solo se lì il cielo è sereno. Lo pubblichiamo così com\'è, successi ed errori, nel {acc}.'] },
      { h: 'Limiti da conoscere', ul: ['È una stima basata su dati pubblici, non una garanzia. Nessun sito può prometterti un\'aurora.', 'Le sottotempeste, le esplosioni di pochi minuti, non si possono prevedere con ore di anticipo.', 'La previsione del Kp oltre un giorno sbaglia spesso: le espulsioni solari arrivano prima, dopo o non arrivano.', 'Non sappiamo quanto sia buio il tuo punto esatto: un lampione o una città vicina tolgono molto.', 'Le nuvole possono cambiare in un\'ora. Ricontrolla la percentuale prima di uscire.'] },
    ],
    faq: [
      ['Perché diceva 30 % e non ho visto niente?', 'Un 30 % significa che in notti simili l\'aurora si vede circa una volta su tre. Il più delle volte l\'errore viene da nuvole che i modelli non hanno visto o da un\'aurora rimasta più a nord del previsto.'],
      ['Perché altri siti danno numeri diversi?', 'Molti mostrano solo il Kp o l\'ovale della NOAA e non considerano nuvole, buio e Luna nel tuo luogo. Noi combiniamo tutto per quel punto e quell\'ora, per questo le nostre percentuali sono di solito più basse e più realistiche.'],
      ['Ogni quanto si aggiorna?', 'L\'attività solare in tempo reale ogni pochi minuti; le nuvole ogni volta che i modelli pubblicano una nuova corsa, di solito ogni ora.'],
    ],
    by: 'Creato e curato da Jesús, ingegnere informatico e coordinatore di viaggi che ha accompagnato gruppi nella Lapponia finlandese e svedese. Di più su {about}.',
    accL: 'registro dei risultati', kpL: 'indice Kp', aboutL: 'Chi siamo',
  },
  de: {
    path: '/de/berechnung/', nav: 'So rechnen wir', title: 'So berechnen wir die Polarlicht-Wahrscheinlichkeit · NowAurora', h1: 'So berechnen wir die Wahrscheinlichkeit',
    desc: 'Welche Daten NowAurora nutzt (NOAA, GFZ, MET Norway, FMI), wie Sonnenaktivität, Wolken, Dunkelheit und Mond zu einem Prozentwert werden und wo die Grenzen liegen.',
    lead: 'Der Prozentwert für jeden Ort stammt nicht aus einer einzigen Quelle. Er verbindet vier Dinge, die gleichzeitig zutreffen müssen: Es gibt Polarlicht, es ist dunkel, es ist wolkenlos und der Mond stört nicht.',
    sec: [
      { h: 'Die Formel in einer Zeile', p: ['Wahrscheinlichkeit = von dort sichtbares Polarlicht × Dunkelheit × klarer Himmel × Mondeinfluss. Ist einer der vier Werte null, ist das Ergebnis null: Ein riesiger Sturm unter geschlossener Wolkendecke bringt nichts, und genau das zeigt die Seite an.'] },
      { h: '1. Gibt es Polarlicht? Die Sonnenaktivität', p: [
        'Für die nächste Stunde nutzen wir das OVATION-Modell der NOAA, das aus dem von Satelliten gemessenen Sonnenwind schätzt, wo das Polarlichtoval gerade liegt. Da Polarlicht in 100 bis 300 km Höhe leuchtet, ist es von weit her zu sehen: Wir suchen Aktivität im Umkreis von etwa 1.000 km und gewichten sie umso schwächer, je weiter sie entfernt ist.',
        'Über die nächste Stunde hinaus verwenden wir die 3-Tage-Kp-Vorhersage der NOAA, für den aktuellen Moment den Echtzeit-Kp der NOAA und den Hp30-Index des GFZ Potsdam. Aus dem Kp und der magnetischen Breite des Ortes (nicht der geografischen: Der magnetische Pol liegt Richtung Kanada verschoben) berechnen wir, ob das Oval bis dorthin reicht. Für die nächsten drei Stunden berücksichtigen wir zusätzlich das Magnetfeld des Sonnenwinds (Bz): Zeigt es nach Süden, entstehen Polarlichter leichter.',
        'Der meist nötige Kp steht auf jeder Zielseite, der aktuelle Wert und die Vorhersage auf der Seite zum {kp}.'] },
      { h: '2. Ist es dunkel? Die Dunkelheit', p: ['Wir berechnen, wie tief die Sonne an diesem Ort und zu dieser Zeit unter dem Horizont steht. Weniger als 6° darunter ist es noch zu hell; ab 12° ist der Himmel ganz dunkel, dazwischen steigt die Wahrscheinlichkeit allmählich. Deshalb liegt der Wert im arktischen Sommer mit Mitternachtssonne bei null, selbst bei einem Sturm.'] },
      { h: '3. Gibt es Wolken? Mehrere Modelle und eine Beobachtung', p: [
        'Wolken sind bei jeder Polarlichtvorhersage die größte Fehlerquelle, deshalb verlassen wir uns nicht auf ein einziges Modell. Wir holen die Bewölkung aus mehreren Wettermodellen (MET Norway, die hochaufgelöste MEPS-Vorhersage und Daten des Finnischen Meteorologischen Instituts) und kombinieren sie.',
        'Tiefe und mittlere Wolken zählen voll, weil sie das Polarlicht verdecken; dünne hohe Wolken zählen nur teilweise. Beim Kombinieren bleiben wir näher am wolkigsten als am optimistischsten Modell: Lieber sagen wir, dass es schwierig wird, und du wirst positiv überrascht, als umgekehrt. Gibt es für die aktuelle Stunde eine Station im Umkreis von 60 km mit beobachteter Bewölkung, zählt diese Beobachtung mehr als die Modelle. Und antwortet eine Quelle nicht, nehmen wir etwas mehr Wolken an, als die übrigen angeben.'] },
      { h: '4. Der Mond', p: ['Der Vollmond erhellt den Himmel und überstrahlt schwache Polarlichter, starke bleiben aber gut sichtbar. Wir ziehen bei Vollmond bis zu 25 % ab und bei Neumond nichts, je nach Mondphase der Nacht.'] },
      { h: 'Was die Prozentwerte bedeuten', id: 'pct', p: ['30 % heißt: In Nächten mit ähnlichen Bedingungen sieht man das Polarlicht ungefähr 3 von 10 Mal. Der Wert sagt nicht, wie viel vom Himmel leuchtet oder wie hell es wird, sondern nur, wie wahrscheinlich du es von diesem Ort mit bloßem Auge oder dem Handy siehst. Ob das stimmt, kannst du im Trefferprotokoll prüfen.'], ul: ['Unter 10 %: sehr unwahrscheinlich. Lohnt sich nur, wenn du ohnehin draußen bist.', '10 % bis 25 %: mit Glück möglich, vor allem mitten in der Nacht.', '25 % bis 50 %: eine gute Nacht. Fahr an einen dunklen Ort mit Blick nach Norden.', 'Über 50 %: sehr gut. Solche Nächte gibt es selten.'] },
      { h: 'Wie wir prüfen, ob es stimmt', p: ['Jede Nacht speichern wir, was die Vorhersage für 22 Referenzziele gesagt hat, und vergleichen es später mit dem, was wirklich passiert ist: dem Modell der nächsten Stunde und Sichtungen, die Leute aus bis zu 75 km Entfernung melden, nur bei klarem Himmel dort. Wir veröffentlichen das ungeschönt, Treffer und Fehler, in der {acc}.'] },
      { h: 'Grenzen, die man kennen sollte', ul: ['Es ist eine Schätzung auf Basis öffentlicher Daten, keine Garantie. Keine Website kann dir Polarlicht versprechen.', 'Teilstürme, die Ausbrüche von wenigen Minuten, lassen sich nicht Stunden im Voraus vorhersagen.', 'Kp-Vorhersagen für mehr als einen Tag liegen oft daneben: Sonnenauswürfe kommen früher, später oder gar nicht.', 'Wir wissen nicht, wie dunkel dein genauer Standort ist: Eine Laterne oder eine nahe Stadt kosten viel.', 'Wolken können sich innerhalb einer Stunde ändern. Prüf den Wert noch einmal, bevor du losgehst.'] },
    ],
    faq: [
      ['Warum standen da 30 % und ich habe nichts gesehen?', '30 % bedeutet, dass in ähnlichen Nächten etwa jedes dritte Mal Polarlicht zu sehen ist. Meist liegt es an Wolken, die die Modelle nicht erkannt haben, oder an einem Polarlicht, das weiter nördlich blieb als erwartet.'],
      ['Warum zeigen andere Seiten andere Zahlen?', 'Viele zeigen nur den Kp oder das NOAA-Oval und berücksichtigen Wolken, Dunkelheit und Mond an deinem Ort nicht. Wir kombinieren alles für diesen Punkt und diese Stunde, deshalb sind unsere Werte meist niedriger und realistischer.'],
      ['Wie oft wird aktualisiert?', 'Die Sonnenaktivität in Echtzeit alle paar Minuten; die Wolken, sobald die Modelle einen neuen Lauf veröffentlichen, meist stündlich.'],
    ],
    by: 'Entwickelt und gepflegt von Jesús, Informatikingenieur und Reisekoordinator, der Gruppen durch das finnische und schwedische Lappland begleitet hat. Mehr über ihn unter {about}.',
    accL: 'Trefferquote', kpL: 'Kp-Index', aboutL: 'Über NowAurora',
  },
  zh: {
    path: '/zh/how-it-works/', nav: '计算方法', title: '我们如何计算看到极光的概率 · NowAurora', h1: '我们如何计算概率',
    desc: 'NowAurora使用哪些数据（NOAA、GFZ、MET Norway、FMI），如何把太阳活动、云量、黑暗程度和月亮合成一个百分比，以及它的局限。',
    lead: '每个地点显示的百分比并非来自单一数据源。它综合了必须同时满足的四个条件：有极光、天够黑、没有云、月亮不碍事。',
    sec: [
      { h: '一句话说明公式', p: ['概率 = 该地点可见的极光 × 黑暗程度 × 晴空 × 月亮影响。四项中任何一项为零，结果就是零：即使有超强风暴，天空被云遮住也什么都看不到，网站会如实告诉你。'] },
      { h: '1. 会有极光吗？太阳活动', p: [
        '对于未来一小时，我们使用NOAA的OVATION模型，它根据卫星测得的太阳风估算极光椭圆带此刻的位置。极光位于100至300公里高空，所以从很远也能看到：我们在约1000公里范围内寻找极光活动，距离越远权重越低。',
        '一小时以后，我们使用NOAA的3天Kp预报；当前时刻则使用NOAA的实时Kp和德国波茨坦GFZ的Hp30指数。结合Kp和当地的磁纬度（不是地理纬度：磁极偏向加拿大），我们计算极光椭圆带能否到达那里。未来三小时内还会考虑太阳风的磁场（Bz）：朝南时极光更容易爆发。',
        '每个目的地页面都标有通常需要的Kp，当前数值和预报见{kp}页面。'] },
      { h: '2. 天够黑吗？黑暗程度', p: ['我们计算该地点该时刻太阳在地平线下的高度。太阳在地平线下不足6°时天还太亮；超过12°时天完全黑下来，介于两者之间概率逐渐上升。所以在北极的夏季，有午夜阳光时，即使有风暴概率也是零。'] },
      { h: '3. 会有云吗？多个模型加实测', p: [
        '云是所有极光预报中最容易出错的部分，所以我们不只依赖一个模型。我们获取多个气象模型的云量（MET Norway、高分辨率MEPS预报和芬兰气象研究所的数据）并加以综合。',
        '低云和中云全额计入，因为它们会挡住极光；高而薄的云只部分计入。综合时，我们更接近最多云的模型，而不是最乐观的那个：宁可告诉你很难、让你惊喜，也不要反过来。如果当前时段60公里内有气象站的实测云量，实测数据比模型更重要。如果某个数据源没有响应，我们会假设云比其他来源说的更多一些。'] },
      { h: '4. 月亮', p: ['满月会照亮天空，掩盖较弱的极光，不过强极光仍然清晰可见。我们根据当晚的月相，满月时最多减去25%，新月时不减。'] },
      { h: '各个百分比的含义', id: 'pct', p: ['30%的意思是：在条件相似的夜晚，大约每10次能看到3次极光。它不代表天空会有多大面积发亮，也不代表极光有多强，只表示你在这个地点用肉眼或手机看到极光的可能性。你可以在命中记录中核对它是否准确。'], ul: ['低于10%：非常困难。只有已经在外面时才值得一看。', '10%至25%：运气好可能看到，尤其是在午夜前后。', '25%至50%：不错的夜晚。去一个朝北视野开阔的暗处。', '高于50%：非常好。这样的夜晚很少。'] },
      { h: '我们如何检验准确性', p: ['每晚我们记录22 个参考目的地的预报，事后与实际情况对比：下一小时的模型数据以及75 公里内、当地天空晴朗时用户发来的目击报告。无论准确与否，我们都如实公布在{acc}中。'] },
      { h: '需要了解的局限', ul: ['这是基于公开数据的估算，不是保证。没有任何网站能保证你看到极光。', '亚暴，即持续几分钟的爆发，无法提前数小时预测。', '超过一天的Kp预报经常出错：太阳抛射可能提前、推迟或根本不来。', '我们不知道你所在的具体地点有多暗：一盏路灯或附近的城镇都会有很大影响。', '云可能在一小时内变化。出门前请再看一次百分比。'] },
    ],
    faq: [
      ['为什么显示30%我却什么都没看到？', '30%意味着在类似的夜晚，大约三次中有一次能看到极光。大多数情况是因为模型没有预测到的云，或者极光停留在比预期更北的地方。'],
      ['为什么其他网站的数字不一样？', '很多网站只显示Kp或NOAA的椭圆带，不考虑你所在地的云、黑暗程度和月亮。我们针对该地点和该时刻综合所有因素，所以百分比通常更低也更真实。'],
      ['多久更新一次？', '实时太阳活动每几分钟更新一次；云量在模型发布新一轮数据时更新，通常每小时一次。'],
    ],
    by: '由Jesús创建和维护，他是计算机工程师，也是曾带团前往芬兰和瑞典拉普兰的旅行领队。更多信息见{about}。',
    accL: '准确率记录', kpL: 'Kp指数', aboutL: '关于NowAurora',
  },
};
