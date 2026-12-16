// Estadísticas para el panel privado (/admin/): visitas de los últimos 14 días en bloques de 24 h.
// Lo lanza .github/workflows/dash.yml dos veces al día y lo envía a /api/admin/stats con ADMIN_KEY.
// El token de Cloudflare se queda en GitHub: la web solo recibe los números ya calculados.
const T = process.env.CF_TOKEN, A = process.env.CF_ACCOUNT, ADMIN = process.env.ADMIN_KEY, SITE = 'https://nowaurora.com';
const iso = d => new Date(d).toISOString().replace(/\.\d+Z$/, 'Z'), now = Date.now(), DAYS = 14;
async function gql(inner) {
  const r = await fetch('https://api.cloudflare.com/client/v4/graphql', { method: 'POST', headers: { Authorization: 'Bearer ' + T, 'content-type': 'application/json' }, body: JSON.stringify({ query: `{ viewer { accounts(filter:{accountTag:"${A}"}) { ${inner} } } }` }) });
  const j = await r.json();
  if (j.errors) throw new Error(j.errors.map(e => e.message).join(' | ').slice(0, 300));
  return j.data.viewer.accounts[0];
}
const add = (m, k, c, v) => { if (k == null || k === '') k = '(directo)'; const x = m[k] || (m[k] = { n: 0, v: 0 }); x.n += c; x.v += v; };
const days = [], errors = [];
for (let i = 0; i < DAYS; i++) {
  const to = now - i * 864e5, from = to - 864e5, F = `datetime_geq:"${iso(from)}", datetime_lt:"${iso(to)}"`;
  const rum = (n, dim, lim) => `${n}: rumPageloadEventsAdaptiveGroups(limit:${lim}, filter:{${F}}, orderBy:[count_DESC]) { count sum { visits } dimensions { ${dim} } }`;
  const d = { from, to, views: 0, visits: 0, paths: {}, countries: {}, refs: {}, devices: {}, hours: Array(24).fill(0) };
  try {
    const g = await gql([rum('paths', 'requestPath', 200), rum('countries', 'countryName', 60), rum('refs', 'refererHost', 60), rum('devices', 'deviceType', 10),
      `hourly: rumPageloadEventsAdaptiveGroups(limit:30, filter:{${F}}) { count sum { visits } dimensions { datetimeHour } }`,
      `worker: workersInvocationsAdaptive(limit:10, filter:{scriptName:"auroras", ${F}}) { sum { requests errors } }`,
      ...(i < 7 ? [`perf: rumPerformanceEventsAdaptiveGroups(limit:1, filter:{${F}}) { count quantiles { pageLoadTimeP50 pageLoadTimeP90 } }`,
        `vit: rumWebVitalsEventsAdaptiveGroups(limit:1, filter:{${F}}) { quantiles { largestContentfulPaintP75 cumulativeLayoutShiftP75 interactionToNextPaintP75 } }`] : [])].join('\n'));
    for (const r of g.paths) { add(d.paths, r.dimensions.requestPath, r.count, r.sum.visits); d.views += r.count; d.visits += r.sum.visits; }
    for (const r of g.countries) add(d.countries, r.dimensions.countryName, r.count, r.sum.visits);
    for (const r of g.refs) add(d.refs, r.dimensions.refererHost, r.count, r.sum.visits);
    for (const r of g.devices) add(d.devices, r.dimensions.deviceType, r.count, r.sum.visits);
    for (const r of g.hourly) d.hours[new Date(r.dimensions.datetimeHour).getUTCHours()] += r.sum.visits;
    d.worker = g.worker.reduce((a, r) => ({ requests: a.requests + r.sum.requests, errors: a.errors + r.sum.errors }), { requests: 0, errors: 0 });
    if (g.perf && g.perf[0]) d.perf = { ...g.perf[0].quantiles, n: g.perf[0].count };
    if (g.vit && g.vit[0]) d.vitals = g.vit[0].quantiles;
  } catch (e) { d.error = String(e.message || e); errors.push('día ' + i + ': ' + d.error); }
  days.push(d);
}
const out = { ts: now, days };
const body = JSON.stringify(out);
console.log('Bytes:', body.length, '· errores:', errors.length ? errors.join(' / ') : 'ninguno');
const r = await fetch(SITE + '/api/admin/stats', { method: 'POST', headers: { 'x-admin-key': ADMIN || '', 'content-type': 'application/json' }, body });
console.log('Envío al panel:', r.status, (await r.text()).slice(0, 200));
if (!r.ok) process.exit(1);
