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
const key = crypto.randomBytes(32), ivb = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key, ivb);
const body = Buffer.concat([c.update(JSON.stringify(out)), c.final()]), tag = c.getAuthTag();
const ek = crypto.publicEncrypt({ key: fs.readFileSync(new URL('./stats_pub.pem', import.meta.url)), oaepHash: 'sha256' }, key);
console.log('STATS_ENC ' + [ek, ivb, tag, body].map(b => b.toString('base64')).join('.'));
