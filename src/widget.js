// Widget para webs y blogs: /w/<destino>?l=es&t=dark|light → una tarjeta pequeña (para un <iframe>) con el % de
// auroras ahora y lo mejor de esta noche en ese destino. Las cifras salen de /api/summary (caché 15 min), igual que
// la frase «¿esta noche?» de las páginas de destino. Toda la tarjeta enlaza a la página del destino en NowAurora.
// Opciones: s=card|bar|square (tamaño), c=RRGGBB (color de acento). /w/spot/?lat=&lon=&n=Nombre → un punto concreto
// (alojamientos: «mis spots»), redondeado a 0,05° y en caché 15 min; enlaza a la portada con esas coordenadas.
import { DESTINATIONS } from '../tools/destinations.mjs';
import { getData, summary, SUMMARY_PART, spaceModel, point, outlook, num } from './data.js';
import { WD } from './widget-dests.js';
import { countEvent } from './admin.js';

const TX = {
  es: { obs: 'medidas', disc: 'estimación, no garantía', h: 'Auroras esta noche', now: 'ahora', best: 'lo mejor de la noche', inH: h => `en ~${h} h`, cl: 'nubes', more: 'Ver previsión hora a hora', lv: ['Casi nulas', 'Bajas', 'Posibles', 'Buenas', 'Muy buenas'], err: 'Previsión no disponible ahora mismo' },
  en: { obs: 'measured', disc: 'estimate, not a promise', h: 'Northern lights tonight', now: 'now', best: 'best of the night', inH: h => `in ~${h} h`, cl: 'clouds', more: 'See the hour-by-hour forecast', lv: ['Almost none', 'Low', 'Possible', 'Good', 'Very good'], err: 'Forecast not available right now' },
  fr: { obs: 'mesurés', disc: 'estimation, pas une garantie', h: 'Aurores ce soir', now: 'maintenant', best: 'le meilleur de la nuit', inH: h => `dans ~${h} h`, cl: 'nuages', more: 'Voir la prévision heure par heure', lv: ['Quasi nulles', 'Faibles', 'Possibles', 'Bonnes', 'Très bonnes'], err: 'Prévision indisponible pour le moment' },
  it: { obs: 'misurate', disc: 'stima, non garanzia', h: 'Aurora stanotte', now: 'adesso', best: 'il meglio della notte', inH: h => `tra ~${h} h`, cl: 'nuvole', more: 'Vedi la previsione ora per ora', lv: ['Quasi nulle', 'Basse', 'Possibili', 'Buone', 'Ottime'], err: 'Previsione non disponibile al momento' },
  de: { obs: 'gemessen', disc: 'Schätzung, keine Garantie', h: 'Polarlichter heute Nacht', now: 'jetzt', best: 'bester Moment der Nacht', inH: h => `in ~${h} Std.`, cl: 'Wolken', more: 'Stündliche Vorhersage ansehen', lv: ['Kaum', 'Gering', 'Möglich', 'Gut', 'Sehr gut'], err: 'Vorhersage gerade nicht verfügbar' },
  nl: { obs: 'gemeten', disc: 'Schatting, geen garantie', h: 'Noorderlicht vannacht', now: 'nu', best: 'beste moment van de nacht', inH: h => `over ~${h} u`, cl: 'wolken', more: 'Bekijk de verwachting per uur', lv: ['Nauwelijks', 'Laag', 'Mogelijk', 'Goed', 'Heel goed'], err: 'Verwachting nu niet beschikbaar' },
  sv: { obs: 'uppmätt', disc: 'uppskattning, inget löfte', h: 'Norrsken i natt', now: 'nu', best: 'nattens bästa tid', inH: h => `om ~${h} h`, cl: 'moln', more: 'Se prognosen timme för timme', lv: ['Nästan ingen', 'Låg', 'Möjlig', 'Bra', 'Mycket bra'], err: 'Prognosen inte tillgänglig just nu' },
  no: { obs: 'målt', disc: 'anslag, ikke et løfte', h: 'Nordlys i natt', now: 'nå', best: 'nattens beste tid', inH: h => `om ~${h} t`, cl: 'skyer', more: 'Se varselet time for time', lv: ['Nesten ingen', 'Lav', 'Mulig', 'Bra', 'Svært bra'], err: 'Varselet er ikke tilgjengelig akkurat nå' },
  fi: { obs: 'mitattu', disc: 'arvio, ei lupaus', h: 'Revontulet tänä yönä', now: 'nyt', best: 'yön paras hetki', inH: h => `~${h} h päästä`, cl: 'pilvet', more: 'Katso tuntiennuste', lv: ['Lähes ei', 'Pieni', 'Mahdollinen', 'Hyvä', 'Erittäin hyvä'], err: 'Ennuste ei juuri nyt saatavilla' },
  ru: { obs: 'измерено', disc: 'оценка, не обещание', h: 'Северное сияние сегодня', now: 'сейчас', best: 'лучший момент ночи', inH: h => `через ~${h} ч`, cl: 'облака', more: 'Почасовой прогноз', lv: ['Почти нет', 'Малый', 'Возможен', 'Хороший', 'Очень хороший'], err: 'Прогноз сейчас недоступен' },
  zh: { obs: '实测', disc: '仅为估计，不作保证', h: '今晚极光', now: '现在', best: '今晚最佳', inH: h => `约 ${h} 小时后`, cl: '云量', more: '查看逐小时预报', lv: ['几乎没有', '较低', '有可能', '不错', '很好'], err: '暂时无法获取预报' },
};
const lvl = p => (p < 3 ? 0 : p < 10 ? 1 : p < 25 ? 2 : p < 50 ? 3 : 4);
const COL = ['#7d8aa3', '#c8ff3c', '#ffe628', '#2bd68c', '#3cf0c8'], COL_L = ['#6b7891', '#5f8a00', '#b07d00', '#0a8a5a', '#007f8a'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const HOME = { es: '/', en: '/en/', fr: '/fr/', it: '/it/', de: '/de/', nl: '/nl/', sv: '/sv/', no: '/no/', fi: '/fi/', ru: '/ru/', zh: '/zh/' };
const r05 = x => Math.round(x * 20) / 20;

export async function widgetRoute(req, env, ctx, url) {
  const q = url.searchParams, slug = url.pathname.split('/')[2] || '';
  const l = TX[q.get('l')] ? q.get('l') : 'en', light = q.get('t') === 'light', T = TX[l];
  const size = ['bar', 'square'].includes(q.get('s')) ? q.get('s') : 'card';
  const acc = /^[0-9a-f]{6}$/i.test(q.get('c') || '') ? '#' + q.get('c') : (light ? '#0a7f5a' : '#3cf0c8');
  let name, path, o = null, key;
  if (slug === 'spot') {
    let la, lo;
    try { la = r05(num(q.get('lat'), -89, 89)); lo = r05(num(q.get('lon'), -180, 180)); } catch (e) { return new Response('Bad request', { status: 400 }); }
    name = (q.get('n') || '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 40) || `${la.toFixed(2)}, ${lo.toFixed(2)}`;
    path = HOME[l] + `?lat=${la}&lon=${lo}&src=widget#hero`; key = 'spot';
    try { o = await getData(ctx, `/wspot/${la}/${lo}`, 900, async () => { const S = await spaceModel(ctx); return outlook(S, la, lo, await point(la, lo, true), 18, true); }); } catch (e) { /* tarjeta sin cifras */ }
  } else {
    const i = DESTINATIONS.findIndex(d => d.slug === slug), w = WD[slug];
    if (i < 0 || !w) return new Response('Not found', { status: 404 });
    [name, path] = w[l] || w.en; key = slug;
    try {
      const S = await getData(ctx, '/api/summary?p=' + Math.floor(i / SUMMARY_PART), 900, () => summary(ctx, Math.floor(i / SUMMARY_PART)));
      o = S && S.d && S.d[slug];
    } catch (e) { /* tarjeta sin cifras */ }
  }
  // visto en otra web: solo si el navegador dice desde qué web (abrir el enlace a mano o una captura no cuenta)
  let host = '';
  try { host = new URL(req.headers.get('referer') || '').hostname.replace(/^www\./, ''); } catch (e) { /* sin referer */ }
  if (host && !/(^|\.)(nowaurora\.com|workers\.dev|localhost)$/.test(host)) { countEvent(env, ctx, 'wg_view'); ctx.waitUntil(env.INBOX.get(env.INBOX.idFromName('global')).wgHost(host.slice(0, 80), key).catch(() => {})); }
  const ok = o && o.now != null, best = ok ? (o.best ?? o.now) : 0, v = ok ? lvl(Math.max(o.now, best)) : 0;
  const h = ok && o.bestT ? Math.max(1, Math.round((o.bestT - Date.now()) / 36e5)) : 0;
  const href = 'https://nowaurora.com' + path + (path.includes('?') ? '' : '?src=widget');
  const C = light ? COL_L : COL, cv = C[v];
  const when = best > o?.now && h ? ` ${T.inH(h)}` : '';
  const pc = `<b class="pc" style="color:${cv}">${best}<small>%</small></b>`, lv = `<span class="lv" style="color:${cv}">${esc(T.lv[v])}</span>`;
  const sub = `<span>${esc(T.best + when)}</span>`, nowS = ok ? `<span>${esc(T.now)} ${o.now} %${o.cl != null ? ` · ${esc(T.cl)} ${o.cl} %${o.oc ? ` (${esc(T.obs || 'measured')})` : ''}` : ''}</span>` : '';
  const bar = `<div class="bar"><i style="width:${Math.max(3, Math.min(100, best))}%;background:${cv}"></i></div>`;
  const err = `<p class="err">${esc(T.err)}</p>`;
  const inner = size === 'bar'
    ? `<div class="nm"><b>${esc(name)}</b><small>${esc(T.h)}</small></div>${ok ? `${pc}<div class="side">${lv}${sub}</div>` : err}<em>NowAurora →</em>`
    : size === 'square'
      ? `<div class="top"><b>${esc(name)}</b><small>${esc(T.h)}</small></div>${ok ? `<div class="mid">${pc}${lv}${sub}</div>${bar}` : err}<div class="ft"><span>${esc(T.disc)}</span><em>NowAurora</em></div>`
      : `<div class="top"><b>${esc(name)}</b><small>${esc(T.h)}</small></div>${ok ? `<div class="row">${pc}<div class="side">${lv}${sub}${nowS}</div></div>${bar}` : err}<div class="ft"><span>${esc(T.disc)}</span><em>NowAurora →</em></div>`;
  const ink = light ? '#13203a' : '#e8eefc', line = light ? '#d8deea' : '#1d2c4a';
  const html = `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(T.h)} · ${esc(name)} · NowAurora</title>
<style>@font-face{font-family:Inter;src:url(/fonts/inter.woff2) format('woff2');font-weight:100 900;font-display:swap}
*{box-sizing:border-box;margin:0}html,body{height:100%;background:transparent}
a.w{display:flex;flex-direction:column;justify-content:space-between;gap:8px;height:100%;padding:14px 16px;border-radius:14px;text-decoration:none;font:14px/1.35 Inter,system-ui,sans-serif;color:${ink};background:${light ? '#fff' : 'linear-gradient(160deg,#0b1830,#071021 70%)'};border:1px solid ${line};border-top:3px solid ${acc};overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.top b{font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.top small{font-size:12px;opacity:.65;white-space:nowrap}
.row{display:flex;align-items:center;gap:14px}.pc{font-size:46px;font-weight:800;letter-spacing:-.02em;line-height:1}.pc small{font-size:22px;font-weight:700}
.side{display:flex;flex-direction:column;gap:1px;font-size:13px;opacity:.9}.lv{font-weight:700;font-size:15px}
.bar{height:6px;border-radius:3px;background:${light ? '#e9edf5' : '#1a2742'};overflow:hidden}.bar i{display:block;height:100%;border-radius:3px}
.ft{display:flex;justify-content:space-between;align-items:center;font-size:12px;gap:8px}.ft span{opacity:.75}em{font-style:normal;font-weight:700;color:${acc};white-space:nowrap}
.err{opacity:.7;font-size:13px}a.w:hover .ft span{opacity:1;text-decoration:underline}
a.s-card{min-height:150px}
a.s-bar{flex-direction:row;align-items:center;gap:14px;padding:8px 14px;border-top-width:1px;border-left:4px solid ${acc}}.s-bar .nm{display:flex;flex-direction:column;min-width:0;flex:1}.s-bar .nm b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s-bar .nm small{font-size:12px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s-bar .pc{font-size:30px}.s-bar .pc small{font-size:16px}.s-bar .side{font-size:12px;white-space:nowrap}.s-bar .lv{font-size:13px}.s-bar em{font-size:12px}
@media(max-width:420px){.s-bar .side span+span,.s-bar em{display:none}}
a.s-square{text-align:center}.s-square .top{flex-direction:column;align-items:center;gap:0}.s-square .top b{max-width:100%}.s-square .mid{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:13px}.s-square .pc{font-size:64px}.s-square .pc small{font-size:28px}.s-square .lv{font-size:17px}.s-square .ft span{font-size:11px}</style></head>
<body><a class="w s-${size}" href="${esc(href)}" target="_blank" rel="noopener" title="Data: NOAA SWPC, GFZ, MET Norway, FMI">${inner}</a></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=600', 'content-security-policy': "frame-ancestors *; default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'", 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin' } });
}
