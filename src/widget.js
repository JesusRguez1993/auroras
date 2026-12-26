// Widget para webs y blogs: /w/<destino>?l=es&t=dark|light → una tarjeta pequeña (para un <iframe>) con el % de
// auroras ahora y lo mejor de esta noche en ese destino. Las cifras salen de /api/summary (caché 15 min), igual que
// la frase «¿esta noche?» de las páginas de destino. Toda la tarjeta enlaza a la página del destino en NowAurora.
import { DESTINATIONS } from '../tools/destinations.mjs';
import { getData, summary, SUMMARY_PART } from './data.js';
import { WD } from './widget-dests.js';
import { countEvent } from './admin.js';

const TX = {
  es: { disc: 'estimación, no garantía', h: 'Auroras esta noche', now: 'ahora', best: 'lo mejor de la noche', inH: h => `en ~${h} h`, cl: 'nubes', more: 'Ver previsión hora a hora', lv: ['Casi nulas', 'Bajas', 'Posibles', 'Buenas', 'Muy buenas'], err: 'Previsión no disponible ahora mismo' },
  en: { disc: 'estimate, not a promise', h: 'Northern lights tonight', now: 'now', best: 'best of the night', inH: h => `in ~${h} h`, cl: 'clouds', more: 'See the hour-by-hour forecast', lv: ['Almost none', 'Low', 'Possible', 'Good', 'Very good'], err: 'Forecast not available right now' },
  fr: { disc: 'estimation, pas une garantie', h: 'Aurores ce soir', now: 'maintenant', best: 'le meilleur de la nuit', inH: h => `dans ~${h} h`, cl: 'nuages', more: 'Voir la prévision heure par heure', lv: ['Quasi nulles', 'Faibles', 'Possibles', 'Bonnes', 'Très bonnes'], err: 'Prévision indisponible pour le moment' },
  it: { disc: 'stima, non garanzia', h: 'Aurora stanotte', now: 'adesso', best: 'il meglio della notte', inH: h => `tra ~${h} h`, cl: 'nuvole', more: 'Vedi la previsione ora per ora', lv: ['Quasi nulle', 'Basse', 'Possibili', 'Buone', 'Ottime'], err: 'Previsione non disponibile al momento' },
  de: { disc: 'Schätzung, keine Garantie', h: 'Polarlichter heute Nacht', now: 'jetzt', best: 'bester Moment der Nacht', inH: h => `in ~${h} Std.`, cl: 'Wolken', more: 'Stündliche Vorhersage ansehen', lv: ['Kaum', 'Gering', 'Möglich', 'Gut', 'Sehr gut'], err: 'Vorhersage gerade nicht verfügbar' },
  nl: { disc: 'Schatting, geen garantie', h: 'Noorderlicht vannacht', now: 'nu', best: 'beste moment van de nacht', inH: h => `over ~${h} u`, cl: 'wolken', more: 'Bekijk de verwachting per uur', lv: ['Nauwelijks', 'Laag', 'Mogelijk', 'Goed', 'Heel goed'], err: 'Verwachting nu niet beschikbaar' },
  zh: { disc: '仅为估计，不作保证', h: '今晚极光', now: '现在', best: '今晚最佳', inH: h => `约 ${h} 小时后`, cl: '云量', more: '查看逐小时预报', lv: ['几乎没有', '较低', '有可能', '不错', '很好'], err: '暂时无法获取预报' },
};
const lvl = p => (p < 3 ? 0 : p < 10 ? 1 : p < 25 ? 2 : p < 50 ? 3 : 4);
const COL = ['#7d8aa3', '#c8ff3c', '#ffe628', '#2bd68c', '#3cf0c8'], COL_L = ['#6b7891', '#5f8a00', '#b07d00', '#0a8a5a', '#007f8a'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export async function widgetRoute(req, env, ctx, url) {
  const slug = url.pathname.split('/')[2] || '';
  const l = TX[url.searchParams.get('l')] ? url.searchParams.get('l') : 'en', light = url.searchParams.get('t') === 'light';
  const i = DESTINATIONS.findIndex(d => d.slug === slug), w = WD[slug];
  if (i < 0 || !w) return new Response('Not found', { status: 404 });
  // visto en otra web: solo si el navegador dice desde qué web (abrir el enlace a mano o una captura no cuenta)
  let host = '';
  try { host = new URL(req.headers.get('referer') || '').hostname.replace(/^www\./, ''); } catch (e) { /* sin referer */ }
  if (host && !/(^|\.)(nowaurora\.com|workers\.dev|localhost)$/.test(host)) { countEvent(env, ctx, 'wg_view'); ctx.waitUntil(env.INBOX.get(env.INBOX.idFromName('global')).wgHost(host.slice(0, 80), slug).catch(() => {})); }
  const [name, path] = w[l] || w.en, T = TX[l];
  let o = null;
  try {
    const S = await getData(ctx, '/api/summary?p=' + Math.floor(i / SUMMARY_PART), 900, () => summary(ctx, Math.floor(i / SUMMARY_PART)));
    o = S && S.d && S.d[slug];
  } catch (e) { /* tarjeta sin cifras */ }
  const ok = o && o.now != null, best = ok ? (o.best ?? o.now) : 0, v = ok ? lvl(Math.max(o.now, best)) : 0;
  const h = ok && o.bestT ? Math.max(1, Math.round((o.bestT - Date.now()) / 36e5)) : 0;
  const href = 'https://nowaurora.com' + path + '?src=widget';
  const C = light ? COL_L : COL, cv = C[v];
  const when = best > o?.now && h ? ` ${T.inH(h)}` : '';
  const body = ok
    ? `<div class="row"><b class="pc" style="color:${cv}">${best}<small>%</small></b><div class="side"><span class="lv" style="color:${cv}">${esc(T.lv[v])}</span><span>${esc(T.best + when)}</span><span>${esc(T.now)} ${o.now} %${o.cl != null ? ` · ${esc(T.cl)} ${o.cl} %` : ''}</span></div></div><div class="bar"><i style="width:${Math.max(3, Math.min(100, best))}%;background:${cv}"></i></div>`
    : `<p class="err">${esc(T.err)}</p>`;
  const html = `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(T.h)} · ${esc(name)} · NowAurora</title>
<style>@font-face{font-family:Inter;src:url(/fonts/inter.woff2) format('woff2');font-weight:100 900;font-display:swap}
*{box-sizing:border-box;margin:0}html,body{height:100%;background:transparent}
a.w{display:flex;flex-direction:column;justify-content:space-between;gap:8px;height:100%;min-height:150px;padding:14px 16px;border-radius:14px;text-decoration:none;font:14px/1.35 Inter,system-ui,sans-serif;color:${light ? '#13203a' : '#e8eefc'};background:${light ? '#fff' : 'linear-gradient(160deg,#0b1830,#071021 70%)'};border:1px solid ${light ? '#d8deea' : '#1d2c4a'};overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.top b{font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.top small{font-size:12px;opacity:.65;white-space:nowrap}
.row{display:flex;align-items:center;gap:14px}.pc{font-size:46px;font-weight:800;letter-spacing:-.02em;line-height:1}.pc small{font-size:22px;font-weight:700}
.side{display:flex;flex-direction:column;gap:1px;font-size:13px;opacity:.9}.lv{font-weight:700;font-size:15px}
.bar{height:6px;border-radius:3px;background:${light ? '#e9edf5' : '#1a2742'};overflow:hidden}.bar i{display:block;height:100%;border-radius:3px}
.ft{display:flex;justify-content:space-between;align-items:center;font-size:12px;gap:8px}.ft span{opacity:.75}.ft em{font-style:normal;font-weight:700;color:${light ? '#0a7f5a' : '#3cf0c8'};white-space:nowrap}
.err{opacity:.7;font-size:13px}a.w:hover .ft span{opacity:1;text-decoration:underline}</style></head>
<body><a class="w" href="${href}" target="_blank" rel="noopener" title="Data: NOAA SWPC, GFZ, MET Norway, FMI"><div class="top"><b>${esc(T.h)} · ${esc(name)}</b><small>${esc(T.disc)}</small></div>${body}<div class="ft"><span>${esc(T.more)} →</span><em>NowAurora</em></div></a></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=600', 'content-security-policy': "frame-ancestors *; default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'", 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin' } });
}
