// Aviso en directo con los magnetómetros de Laponia (FMI): estaciones que miran por cada destino y textos.
// Lo pinta el Worker (src/magnow.js) en <div class="magnow" data-mg="slug|home">, solo de noche y si hay actividad.
export const MG_ST = {
  home: ['Kevo', 'Kilpisjärvi', 'Ivalo', 'Muonio', 'Sodankylä', 'Pello'],
  rovaniemi: ['Pello', 'Ranua', 'Sodankylä'], levi: ['Muonio', 'Pello', 'Sodankylä'], 'inari-saariselka': ['Ivalo', 'Kevo'], kilpisjarvi: ['Kilpisjärvi'],
  abisko: ['Kilpisjärvi'], kiruna: ['Kilpisjärvi', 'Muonio'], lulea: ['Pello'], tromso: ['Kilpisjärvi'], senja: ['Kilpisjärvi'], alta: ['Kevo', 'Kilpisjärvi'], 'cabo-norte': ['Kevo'],
};
export const MG_T = {
  es: { lap: 'Laponia', a: (p, s, n) => `Ahora mismo hay actividad sobre ${p}: el magnetómetro de ${s} marca ${n} nT. Si está despejado, sal a mirar.`, s: (p, s, n) => `Aurora fuerte ahora sobre ${p}: el magnetómetro de ${s} marca ${n} nT. Si está despejado, sal ya.` },
  en: { lap: 'Lapland', a: (p, s, n) => `Activity right now over ${p}: the ${s} magnetometer reads ${n} nT. If it is clear, go out and look.`, s: (p, s, n) => `Strong aurora now over ${p}: the ${s} magnetometer reads ${n} nT. If it is clear, go out now.` },
  fr: { lap: 'la Laponie', a: (p, s, n) => `Activité en ce moment au-dessus de ${p} : le magnétomètre de ${s} indique ${n} nT. Si le ciel est dégagé, sortez regarder.`, s: (p, s, n) => `Forte aurore en ce moment au-dessus de ${p} : le magnétomètre de ${s} indique ${n} nT. Si le ciel est dégagé, sortez tout de suite.` },
  it: { lap: 'la Lapponia', a: (p, s, n) => `Attività adesso sopra ${p}: il magnetometro di ${s} segna ${n} nT. Se è sereno, esci a guardare.`, s: (p, s, n) => `Aurora forte adesso sopra ${p}: il magnetometro di ${s} segna ${n} nT. Se è sereno, esci subito.` },
  de: { lap: 'Lappland', a: (p, s, n) => `Gerade Aktivität über ${p}: Das Magnetometer in ${s} zeigt ${n} nT. Wenn es klar ist, geh raus und schau.`, s: (p, s, n) => `Starkes Polarlicht gerade über ${p}: Das Magnetometer in ${s} zeigt ${n} nT. Wenn es klar ist, geh sofort raus.` },
  nl: { lap: 'Lapland', a: (p, s, n) => `Nu activiteit boven ${p}: de magnetometer van ${s} meet ${n} nT. Is het helder, ga dan kijken.`, s: (p, s, n) => `Nu sterk noorderlicht boven ${p}: de magnetometer van ${s} meet ${n} nT. Is het helder, ga meteen naar buiten.` },
  zh: { lap: '拉普兰', a: (p, s, n) => `此刻${p}上空有活动：${s}磁力计读数 ${n} nT。如果天晴，出去看看。`, s: (p, s, n) => `此刻${p}上空有强极光：${s}磁力计读数 ${n} nT。如果天晴，马上出门。` },
  sv: { lap: 'Lappland', a: (p, s, n) => `Aktivitet just nu över ${p}: magnetometern i ${s} visar ${n} nT. Är det klart, gå ut och titta.`, s: (p, s, n) => `Kraftigt norrsken just nu över ${p}: magnetometern i ${s} visar ${n} nT. Är det klart, gå ut nu.` },
  no: { lap: 'Lappland', a: (p, s, n) => `Aktivitet akkurat nå over ${p}: magnetometeret i ${s} viser ${n} nT. Er det klart, gå ut og se.`, s: (p, s, n) => `Kraftig nordlys akkurat nå over ${p}: magnetometeret i ${s} viser ${n} nT. Er det klart, gå ut nå.` },
  fi: { lap: 'Lappi', a: (p, s, n) => `Aktiivisuutta juuri nyt (${p}): ${s}n magnetometri näyttää ${n} nT. Jos on selkeää, mene katsomaan.`, s: (p, s, n) => `Voimakkaat revontulet juuri nyt (${p}): ${s}n magnetometri näyttää ${n} nT. Jos on selkeää, mene ulos heti.` },
  ru: { lap: 'Лапландия', a: (p, s, n) => `Прямо сейчас активность (${p}): магнитометр в ${s} показывает ${n} нТл. Если ясно, выходите смотреть.`, s: (p, s, n) => `Сейчас сильное сияние (${p}): магнитометр в ${s} показывает ${n} нТл. Если ясно, выходите сразу.` },
};
