// Planificador de viaje de auroras. Datos en #plData (destinos + clima NASA POWER por mes), textos con funciones en window.PLFN.
(function () {
  const $ = id => document.getElementById(id), DAY = 864e5;
  const DATA = JSON.parse($('plData').textContent), U = Object.assign({}, DATA.U, window.PLFN || {}), M = window.AuroraModel;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const byS = Object.fromEntries(DATA.D.map(d => [d.s, d]));
  const fmt = (t, o) => new Date(t).toLocaleDateString(DATA.loc, Object.assign({ timeZone: 'UTC' }, o || { day: 'numeric', month: 'short' }));
  const dayUTC = t => Math.floor(t / DAY) * DAY;

  // ---------- modelo climatológico ----------
  // probabilidad de que la noche tenga Kp máximo >= k (aprox. ciclo solar actual)
  const KPS = [1, .97, .86, .62, .36, .16, .07, .03, .012, .005];
  const kpSurv = k => { if (k <= 0) return 1; if (k >= 9) return KPS[9]; const i = Math.floor(k), f = k - i; return KPS[i] * (1 - f) + KPS[i + 1] * f; };
  const SEASON = [1, 1.05, 1.15, 1.1, 1, 1, 1, 1, 1.12, 1.15, 1, .95]; // equinoccios algo más activos
  const cache = {};
  // datos de una noche (la que empieza el día t, mediodía local aprox.): horas oscuras, luz de día, luna a medianoche
  function night(d, t) {
    const key = d.s + t; if (cache[key]) return cache[key];
    const noon = t + (12 - d.lo / 15) * 36e5; let dark = 0, day = 0;
    for (let i = 0; i < 96; i++) { const el = M.sunEl(noon + i * 9e5, d.la, d.lo); dark += M.dark(el) / 4; if (el > 0) day += .25; }
    const mid = noon + 12 * 36e5;
    return (cache[key] = { dark, day, moon: M.moonIllum(mid), mid });
  }
  function pNight(d, t) {
    const n = night(d, t), mo = new Date(t).getUTCMonth(), ml = Math.abs(M.magLat(d.la, d.lo));
    const act = Math.min(.85, .72 * kpSurv((62 - ml) / 2) * SEASON[d.so ? (mo + 6) % 12 : mo]) * (ml > 73 ? .7 : 1);
    const clear = Math.max(.04, Math.min(.8, (100 - d.c[mo]) / 100 * 1.15));
    const darkF = Math.min(1, n.dark / 5), moonF = 1 - .3 * n.moon * (n.dark > 0 ? 1 : 0);
    return { p: act * clear * darkF * moonF, clear, ...n };
  }
  // al menos una aurora en N noches; las nubes de noches seguidas se parecen, así que no cuentan como independientes del todo
  function trip(d, t0, N) {
    const nights = []; let q = 1;
    for (let i = 0; i < N; i++) { const x = pNight(d, t0 + i * DAY); nights.push({ t: t0 + i * DAY, ...x }); q *= Math.pow(1 - x.p, .8); }
    return { P: 1 - q, nights };
  }
  // temporada: norte de mediados de agosto a finales de abril; sur de marzo a septiembre
  function season(d, ref) {
    const y = new Date(ref).getUTCFullYear(), m = new Date(ref).getUTCMonth();
    if (d.so) { const yy = m > 9 ? y + 1 : y; return [Date.UTC(yy, 2, 1), Date.UTC(yy, 9, 1)]; }
    const yy = m >= 4 ? y : y - 1; return [Date.UTC(yy, 7, 15), Date.UTC(yy + 1, 4, 1)];
  }
  function bestStart(d, a, b, N) { let best = null; for (let t = a; t + N * DAY <= b; t += DAY) { const r = trip(d, t, N).P; if (!best || r > best.P) best = { t, P: r }; } return best; }
  const pct = x => Math.round(x * 100), of10 = x => Math.max(0, Math.min(10, Math.round(x * 10)));
  const level = P => U.lvl[P < .2 ? 0 : P < .45 ? 1 : P < .7 ? 2 : 3];
  const moonIcon = m => m < .015 ? "🌑" : m > .985 ? "🌕" : "";

  // ---------- formulario ----------
  const today = dayUTC(Date.now()), q = new URLSearchParams(location.search);
  let mode = 'd';
  const selD = $('plD'), inF = $('plF'), selN = $('plN'), selM = $('plM');
  if (q.get('d') && byS[q.get('d')]) selD.value = q.get('d');
  else if (byS.rovaniemi) selD.value = 'rovaniemi';
  const iso = t => new Date(t).toISOString().slice(0, 10);
  inF.min = iso(today); inF.value = q.get('f') && /^\d{4}-\d\d-\d\d$/.test(q.get('f')) ? q.get('f') : iso(today + 14 * DAY);
  if (q.get('n') && [...selN.options].some(o => o.value === q.get('n'))) selN.value = q.get('n');
  for (let i = 0; i < 12; i++) { const dt = new Date(today); dt.setUTCDate(1); dt.setUTCMonth(dt.getUTCMonth() + i); const o = document.createElement('option'); o.value = dt.getTime(); o.textContent = fmt(dt.getTime(), { month: 'long', year: 'numeric' }); selM.appendChild(o); }
  function setMode(m) {
    mode = m; document.querySelectorAll('#plW button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    $('plFL').hidden = m !== 'd'; $('plML').hidden = m !== 'm';
  }
  document.querySelectorAll('#plW button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
  if (q.get('m') === 'u') setMode('u');

  // ---------- resultado ----------
  let counted = false;
  function run(push) {
    if (push && !counted && window.nowEv) { counted = true; nowEv('plan'); }
    const d = byS[selD.value], N = +selN.value; let t0;
    const [sa, sb] = season(d, mode === 'm' ? +selM.value : today < season(d, today)[1] ? today : today + 120 * DAY);
    const a0 = Math.max(sa, today);
    if (mode === 'd') t0 = dayUTC(Date.parse(inF.value) || today + 14 * DAY);
    else if (mode === 'm') { const m0 = +selM.value, m1 = Date.UTC(new Date(m0).getUTCFullYear(), new Date(m0).getUTCMonth() + 1, 1); t0 = (bestStart(d, Math.max(m0, today), m1 + (N - 1) * DAY, N) || { t: m0 }).t; }
    else t0 = (bestStart(d, a0, sb, N) || { t: a0 }).t;
    const R = trip(d, t0, N), end = t0 + N * DAY;
    if (push) { const u = new URL(location.href); u.search = new URLSearchParams({ d: d.s, f: iso(t0), n: N }).toString(); history.replaceState(null, '', u); }
    // semanas de la temporada
    const weeks = []; for (let t = sa; t < sb; t += 7 * DAY) { const r = trip(d, t, N).P; let mi = ''; for (let k = 0; k < 7; k++) { const ic = moonIcon(night(d, t + k * DAY).moon); if (ic) { mi = ic; break; } } weeks.push({ t, r, mi }); }
    const mx = Math.max(...weeks.map(w => w.r)), thr = [...weeks].map(w => w.r).sort((x, y) => y - x)[Math.max(0, Math.floor(weeks.length * .2) - 1)];
    const months = []; for (let t = sa; t < sb; t += DAY) if (new Date(t).getUTCDate() === 1) months.push([(t - sa) / (sb - sa), fmt(t, { month: 'short' })]);
    const chart = `<div class="plc">${weeks.map(w => `<div class="w${w.r >= thr ? ' best' : ''}${t0 >= w.t && t0 < w.t + 7 * DAY ? ' sel' : ''}" style="height:${Math.max(4, w.r / mx * 100)}%" title="${esc(fmt(w.t))}: ${pct(w.r)} %">${w.mi ? `<i>${w.mi}</i>` : ''}</div>`).join('')}</div><div class="plm">${months.map(([x, s]) => `<span style="left:${x * 100}%">${esc(s)}</span>`).join('')}</div>`;
    // ¿mejor moviendo fechas?
    const bs = bestStart(d, a0, sb, N), move = bs && bs.P - R.P >= .08 ? U.move(fmt(bs.t), fmt(bs.t + N * DAY), pct(bs.P)) : R.P >= (bs ? bs.P - .03 : 0) ? U.best : '';
    // noches
    const mo = new Date(t0 + Math.floor(N / 2) * DAY).getUTCMonth(), tN = d.t[mo], tTxt = (tN > 0 ? '+' : '') + tN + ' °C';
    const altN = N <= 2 ? [N + 2, N + 4] : [Math.max(1, N - 2), N + 2];
    const nightsHtml = R.nights.slice(0, 14).map(x => `<div class="n"><b>${esc(fmt(x.t, { weekday: 'short', day: 'numeric' }))}</b>${x.moon < .03 ? '🌑 ' + esc(U.noMoon) : (x.moon > .9 ? "🌕" : x.moon > .5 ? "🌔" : "🌒") + ' ' + esc(U.moonPct(pct(x.moon)))}<br><span class="mute">${x.dark < .25 ? esc(U.polar) : esc(U.darkH(Math.round(x.dark)))}</span><div class="bar"><span style="width:${Math.min(100, x.p / .5 * 100)}%"></span></div></div>`).join('');
    const ring = `<div class="ring" style="--p:${pct(R.P)}"><div>${pct(R.P)}%</div></div>`;
    const day = Math.round(R.nights[0].day * 2) / 2;
    const tripCard = `<div class="card"><h2>${esc(U.tripH(fmt(t0), fmt(end), N))}</h2><div class="big">${ring}<div><b class="lv">${esc(level(R.P))}</b><p class="mute s">${esc(U.of10(d.n, of10(R.P)))} ${esc(U.alt(altN[0], of10(trip(d, t0, altN[0]).P), altN[1], of10(trip(d, t0, altN[1]).P)))}</p></div></div><div class="nights">${nightsHtml}</div>
<div class="facts"><div><span class="mute s">${esc(U.clearT)}</span><b>${esc(U.clearV(of10(R.nights[0].clear)))}</b></div><div><span class="mute s">${esc(U.tempT)}</span><b>${esc(tTxt)}</b></div><div><span class="mute s">${esc(U.hoursT)}</span><b>${esc(U.hoursV)}</b></div><div><span class="mute s">${esc(U.dayT)}</span><b>${esc(U.dayV(day))}</b></div></div>${move ? `<p class="mute s tip">💡 ${esc(move)}</p>` : ''}</div>`;
    // comparar
    const rows = DATA.D.filter(x => x.so === d.so).map(x => ({ x, P: trip(x, t0, N).P })).sort((a, b) => b.P - a.P);
    let top = rows.slice(0, 6); if (!top.some(r => r.x === d)) top = [...top.slice(0, 5), rows.find(r => r.x === d)];
    const th = (PLTH[DATA.l] || PLTH.en);
    const cmpHtml = `<div class="card"><h2>${esc(U.cmpH)}</h2><p class="mute s">${esc(U.cmpP(N, fmt(t0), fmt(end)))}</p><table class="plt"><thead><tr><th>${esc(th[0])}</th><th>${esc(th[1])}</th><th class="hm">${esc(th[2])}</th><th class="hm">${esc(th[3])}</th></tr></thead><tbody>${top.map(({ x, P }) => `<tr${x === d ? ' class="me"' : ''}><td><a href="${esc(x.p)}">${esc(x.n)}</a></td><td><span class="sb"><span style="width:${pct(P)}%"></span></span>${pct(P)} %</td><td class="hm">${of10(pNight(x, t0).clear)}/10</td><td class="hm">${x.t[mo] > 0 ? '+' : ''}${x.t[mo]} °C</td></tr>`).join('')}</tbody></table>${d.cg.length ? `<p class="mute s">${d.cg.map(([s, p]) => `<a href="${esc(p)}">${esc(s)}</a>`).join(' · ')}</p>` : ''}</div>`;
    // prepáralo
    const bk = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(d.en)}&checkin=${iso(t0)}&checkout=${iso(end)}&group_adults=2`;
    const card = (ic, h, p, links) => `<div class="p"><b>${ic} ${esc(h)}</b><span class="mute">${esc(p)}</span>${links.map(([u, a, ext]) => `<a href="${esc(u)}"${ext ? ` rel="${ext}" target="_blank"` : ''}>${esc(a)}${ext ? ' ↗' : ' →'}</a>`).join('')}</div>`;
    const prep = [
      card('🔔', U.alertH, U.alertP, [[d.p + '#alerts', U.alertA]]),
      DATA.G.ropa && card('🧥', U.clothesH(tTxt), U.clothesP, [[DATA.G.ropa, U.guideA]]),
      DATA.G.foto && card('📷', U.photoH, U.photoP, [[DATA.G.foto, U.guideA]]),
      card('🚐', U.toursH, U.toursP, [[d.g, U.toursA, 'sponsored noopener'], [d.v, U.viaA, 'sponsored noopener']]),
      card('🛏️', U.sleepH, U.sleepP, [[bk, U.sleepA, 'noopener']]),
      d.r && d.r.length && `<div class="p"><b>🗺️ ${esc(U.routesH)}</b>${d.r.map(([t, u]) => `<a href="${esc(u)}">${esc(t)} →</a>`).join('')}</div>`,
      card('🛟', U.insH, U.insP, DATA.ins ? [[DATA.ins.url, DATA.ins.name, 'sponsored noopener']] : []),
    ].filter(Boolean).join('');
    $('plOut').innerHTML = `<div class="card"><h2>${esc(U.weeksH(d.n))}</h2><p class="mute s">${esc(U.weeksP)}</p>${chart}<div class="legend"><span>🌑 ${esc(U.newM)}</span><span>🌕 ${esc(U.fullM)}</span><span><b>${esc(U.taller)}</b></span><span class="selk">${esc(U.yours)}</span></div></div>
<div class="pair">${tripCard}${cmpHtml}</div>
<div class="card"><h2>${esc(U.prepH)}</h2><div class="prep">${prep}</div><p class="mute s pl-x"><a href="#" id="plCal">📅 ${esc(U.calA)}</a> · <a href="#" id="plShare">🔗 ${esc(U.shareA)}</a> · ${esc(U.liveP(d.n))} <a href="${esc(d.p)}">${esc(d.n)} →</a></p><p class="disc">${esc(U.aff)}</p></div>`;
    $('plCal').onclick = e => { e.preventDefault(); window.nowEv && nowEv('plan_cal'); ics(d, t0, end); };
    $('plShare').onclick = async e => { e.preventDefault(); window.nowEv && nowEv('plan_share'); const u = location.href; try { if (navigator.share) await navigator.share({ title: U.calT(d.n), url: u }); else { await navigator.clipboard.writeText(u); e.target.textContent = '✓ ' + U.copied; } } catch (_) {} };
  }
  const PLTH = { es: ['Destino', 'Opciones', 'Despejado', 'Noche'], en: ['Destination', 'Chance', 'Clear', 'Night'], fr: ['Destination', 'Chances', 'Dégagé', 'Nuit'], it: ['Destinazione', 'Possibilità', 'Sereno', 'Notte'], de: ['Reiseziel', 'Chance', 'Klar', 'Nacht'], nl: ['Bestemming', 'Kans', 'Helder', 'Nacht'], sv: ['Resmål', 'Chans', 'Klart', 'Natt'], no: ['Reisemål', 'Sjanse', 'Klart', 'Natt'], fi: ['Kohde', 'Mahdollisuus', 'Selkeää', 'Yö'], ru: ['Направление', 'Шанс', 'Ясно', 'Ночь'], zh: ['目的地', '机会', '晴夜', '夜间'] };
  function ics(d, a, b) {
    const f = t => new Date(t).toISOString().slice(0, 10).replace(/-/g, '');
    const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NowAurora//Planner//EN', 'BEGIN:VEVENT', 'UID:' + d.s + f(a) + '@nowaurora.com', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', 'DTSTART;VALUE=DATE:' + f(a), 'DTEND;VALUE=DATE:' + f(b), 'SUMMARY:' + U.calT(d.n), 'URL:' + location.origin + d.p, 'DESCRIPTION:' + location.href, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const x = document.createElement('a'); x.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); x.download = 'nowaurora-' + d.s + '.ics'; x.click();
  }
  $('plGo').addEventListener('click', () => run(true));
  [selD, selN, inF, selM].forEach(el => el.addEventListener('change', () => run(true)));
  document.querySelectorAll('#plW button').forEach(b => b.addEventListener('click', () => run(true)));
  $('plPick').addEventListener('click', e => {
    e.preventDefault(); window.nowEv && nowEv('plan_pick'); const N = +selN.value, t0 = mode === 'd' ? dayUTC(Date.parse(inF.value) || today) : today + 14 * DAY;
    const best = DATA.D.filter(x => x.so === 0).map(x => ({ x, P: trip(x, t0, N).P })).sort((a, b) => b.P - a.P)[0];
    if (best) { selD.value = best.x.s; run(true); }
  });
  run(false);
})();
