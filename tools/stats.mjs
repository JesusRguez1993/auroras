// Informe de tráfico y errores de nowaurora.com. Uso: node tools/stats.mjs <horas>
// La salida va cifrada con tools/stats_pub.pem (el repo es público): solo la puede leer quien tiene la clave privada.
import crypto from 'crypto';
import fs from 'fs';
const H = Number(process.argv[2] || 3), T = process.env.CF_TOKEN, A = process.env.CF_ACCOUNT, ADMIN = process.env.ADMIN_KEY, SITE = 'https://nowaurora.com';
const to = new Date(), from = new Date(to - H * 36e5), iso = d => d.toISOString().replace(/\.\d+Z$/, 'Z');
const F = `datetime_geq:"${iso(from)}", datetime_leq:"${iso(to)}"`;
async function gql(inner, zone) {
  try {
    const r = await fetch('https://api.cloudflare.com/client/v4/graphql', { method: 'POST', headers: { Authorization: 'Bearer ' + T, 'content-type': 'application/json' }, body: JSON.stringify({ query: `{ viewer { ${zone ? `zones(filter:{zoneTag:"${zone}"})` : `accounts(filter:{accountTag:"${A}"})`} { ${inner} } } }` }) });
    const j = await r.json();
    if (j.errors) return { error: j.errors.map(e => e.message).join(' | ').slice(0, 400) };
    return (zone ? j.data.viewer.zones : j.data.viewer.accounts)[0];
  } catch (e) { return { error: String(e) }; }
}
const rum = (n, dim, lim = 20, extra = '') => `${n}: rumPageloadEventsAdaptiveGroups(limit:${lim}, filter:{${F}${extra}}, orderBy:[count_DESC]) { count sum { visits } dimensions { ${dim} } }`;
const out = { horas: H, desde: iso(from), hasta: iso(to) };
out.web = await gql([rum('total', 'date', 5), rum('paths', 'requestPath', 40), rum('countries', 'countryName'), rum('refs', 'refererHost'), rum('devices', 'deviceType'), rum('browsers', 'userAgentBrowser'), rum('os', 'userAgentOS'),
  `hourly: rumPageloadEventsAdaptiveGroups(limit:72, filter:{${F}}, orderBy:[datetimeHour_ASC]) { count sum { visits } dimensions { datetimeHour } }`].join('\n'));
out.perf = await gql(`p: rumPerformanceEventsAdaptiveGroups(limit:1, filter:{${F}}) { count quantiles { pageLoadTimeP50 pageLoadTimeP75 pageLoadTimeP90 firstContentfulPaintP75 } }`);
out.vitals = await gql(`v: rumWebVitalsEventsAdaptiveGroups(limit:1, filter:{${F}}) { count quantiles { largestContentfulPaintP75 cumulativeLayoutShiftP75 interactionToNextPaintP75 } }`);
out.worker = await gql(`byStatus: workersInvocationsAdaptive(limit:20, filter:{scriptName:"auroras", ${F}}) { sum { requests errors subrequests } quantiles { cpuTimeP50 cpuTimeP99 wallTimeP50 wallTimeP99 } dimensions { status } }
hourly: workersInvocationsAdaptive(limit:72, filter:{scriptName:"auroras", ${F}}, orderBy:[datetimeHour_ASC]) { sum { requests errors } dimensions { datetimeHour } }`);
// tráfico HTTP de la zona (códigos de estado, rutas que dan 404, bots)
try {
  const z = await (await fetch('https://api.cloudflare.com/client/v4/zones?name=nowaurora.com', { headers: { Authorization: 'Bearer ' + T } })).json();
  const zid = z.result && z.result[0] && z.result[0].id;
  if (!zid) out.zone = { error: 'sin permiso para leer la zona: ' + JSON.stringify(z.errors || '').slice(0, 200) };
  else {
    const hr = (n, dim, lim, extra = '') => `${n}: httpRequestsAdaptiveGroups(limit:${lim}, filter:{${F}${extra}}, orderBy:[count_DESC]) { count dimensions { ${dim} } }`;
    out.zone = await gql([hr('status', 'edgeResponseStatus', 20), hr('notFound', 'clientRequestPath', 25, ', edgeResponseStatus:404'), hr('errors5xx', 'clientRequestPath edgeResponseStatus', 25, ', edgeResponseStatus_geq:500'), hr('countries', 'clientCountryName', 15), hr('e5xxHour', 'datetimeHour edgeResponseStatus', 48, ', edgeResponseStatus_geq:500'), hr('e5xxUA', 'userAgent clientCountryName', 15, ', edgeResponseStatus_geq:500'), hr('tileHour', 'datetimeHour edgeResponseStatus', 60, ', clientRequestPath:"/api/tile"'), hr('subHour', 'datetimeHour edgeResponseStatus', 60, ', clientRequestPath:"/weatherapi/locationforecast/2.0/complete"'), hr('paths', 'clientRequestPath', 40), hr('ua', 'userAgent', 25)].join('\n'), zid);
    out.zone2 = await gql(`t: httpRequestsAdaptiveGroups(limit:1, filter:{${F}}) { count sum { edgeResponseBytes visits } }`, zid);
  }
} catch (e) { out.zone = { error: String(e) }; }
// panel privado: errores de la API, estado de las fuentes, avisos, votos y sugerencias
try {
  const r = await fetch(SITE + '/api/admin/data', { headers: { 'x-admin-key': ADMIN || '' } });
  out.admin = r.ok ? await r.json() : { error: 'HTTP ' + r.status };
} catch (e) { out.admin = { error: String(e) }; }
// cifrado: AES-256-GCM con clave aleatoria, y la clave cifrada con RSA-OAEP
// Search Console: con la cuenta de Jesús (GSC_CLIENT_ID + GSC_CLIENT_SECRET + GSC_REFRESH_TOKEN, OAuth) o,
// si no, con una cuenta de servicio (GSC_KEY: JSON con permiso de lectura en la propiedad)
const GO = process.env.GSC_REFRESH_TOKEN && process.env.GSC_CLIENT_ID && process.env.GSC_CLIENT_SECRET;
if (GO || process.env.GSC_KEY) try {
  let tk;
  if (GO) {
    tk = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: process.env.GSC_REFRESH_TOKEN, client_id: process.env.GSC_CLIENT_ID, client_secret: process.env.GSC_CLIENT_SECRET }) })).json();
  } else {
    const k = JSON.parse(process.env.GSC_KEY), b64 = x => Buffer.from(typeof x === 'string' ? x : JSON.stringify(x)).toString('base64url'), now = Math.floor(Date.now() / 1000);
    const un = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
    const jwt = un + '.' + crypto.sign('RSA-SHA256', Buffer.from(un), k.private_key).toString('base64url');
    tk = await (await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + jwt })).json();
  }
  if (!tk.access_token) throw new Error('token: ' + (tk.error || 'sin token'));
  const day = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
  let site = null;
  const q = async (body, s = site) => { const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(s)}/searchAnalytics/query`, { method: 'POST', headers: { authorization: 'Bearer ' + tk.access_token, 'content-type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + ((await r.text()).match(/"message": *"([^"]{0,200})/) || [])[1]); return (await r.json()).rows || []; };
  const errs = [];
  for (const s of ['sc-domain:nowaurora.com', 'https://nowaurora.com/']) { try { await q({ startDate: day(3), endDate: day(1), rowLimit: 1 }, s); site = s; break; } catch (e) { errs.push(s + ': ' + e.message); } }
  if (!site) throw new Error('sin acceso a la propiedad: ' + errs.join(' | '));
  const r = x => x.map(o => ({ k: o.keys, c: o.clicks, i: o.impressions, ctr: Math.round(o.ctr * 1000) / 10, pos: Math.round(o.position * 10) / 10 }));
  out.gsc = { site,
    dias: r(await q({ startDate: day(30), endDate: day(1), dimensions: ['date'], rowLimit: 40 })),
    paginas7: r(await q({ startDate: day(8), endDate: day(1), dimensions: ['page'], rowLimit: 100 })),
    paginasAntes7: r(await q({ startDate: day(15), endDate: day(8), dimensions: ['page'], rowLimit: 100 })),
    busquedas7: r(await q({ startDate: day(8), endDate: day(1), dimensions: ['query'], rowLimit: 100 })),
    paises7: r(await q({ startDate: day(8), endDate: day(1), dimensions: ['country'], rowLimit: 30 })),
    paginaDia14: r(await q({ startDate: day(15), endDate: day(1), dimensions: ['page', 'date'], rowLimit: 2000 })) };
} catch (e) { out.gsc = { error: String(e.message || e) }; }

const key = crypto.randomBytes(32), ivb = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, ivb);
const body = Buffer.concat([c.update(JSON.stringify(out)), c.final()]), tag = c.getAuthTag();
const ek = crypto.publicEncrypt({ key: fs.readFileSync(new URL('./stats_pub.pem', import.meta.url)), oaepHash: 'sha256' }, key);
console.log('STATS_ENC ' + [ek, ivb, tag, body].map(b => b.toString('base64')).join('.'));
