// Resumen de tráfico de nowaurora.com (Cloudflare GraphQL). Uso: node tools/stats.mjs <horas>
const H = Number(process.argv[2] || 3), T = process.env.CF_TOKEN, A = process.env.CF_ACCOUNT, SITE = '8bde5e8ec6a54d0b845d0b23dfe1173f';
const to = new Date(), from = new Date(to - H * 36e5), iso = d => d.toISOString().replace(/\.\d+Z$/, 'Z');
async function q(query) {
  const r = await fetch('https://api.cloudflare.com/client/v4/graphql', { method: 'POST', headers: { Authorization: 'Bearer ' + T, 'content-type': 'application/json' }, body: JSON.stringify({ query }) });
  const j = await r.json();
  if (j.errors) return { err: j.errors.map(e => e.message).join(' | ') };
  return j.data.viewer.accounts[0];
}
const F = `datetime_geq:"${iso(from)}", datetime_leq:"${iso(to)}"`;
const rum = dim => `rumPageloadEventsAdaptiveGroups(limit:15, filter:{siteTag:"${SITE}", ${F}}, orderBy:[count_DESC]) { count sum { visits } dimensions { ${dim} } }`;
const out = { horas: H, desde: iso(from), hasta: iso(to) };
const a = await q(`{ viewer { accounts(filter:{accountTag:"${A}"}) {
  total: ${rum('date')}
  paths: ${rum('requestPath')}
  countries: ${rum('countryName')}
  refs: ${rum('refererHost')}
  devices: ${rum('deviceType')}
  hourly: rumPageloadEventsAdaptiveGroups(limit:48, filter:{siteTag:"${SITE}", ${F}}, orderBy:[datetimeHour_ASC]) { count sum { visits } dimensions { datetimeHour } }
} } }`);
out.web = a.err ? { error: a.err } : a;
const w = await q(`{ viewer { accounts(filter:{accountTag:"${A}"}) {
  workersInvocationsAdaptive(limit:20, filter:{scriptName:"auroras", ${F}}) { sum { requests errors subrequests } quantiles { cpuTimeP50 cpuTimeP99 wallTimeP50 wallTimeP99 } dimensions { status } }
} } }`);
out.worker = w.err ? { error: w.err } : w;
console.log('STATS_JSON ' + JSON.stringify(out));
