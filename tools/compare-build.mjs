// Monta las páginas de tools/compare.mjs. Se llama desde build.mjs dentro del bucle de idiomas.
import { BEST2, BEST_UI } from './best.mjs';
import { CHECKED, CMP_LANGS, ROWS, APPS, RIVALS, SRC, VS, CU, BEST, SELL, BEST_X, SHOTS, BEST_KW } from './compare.mjs';

export const cmpPaths = l => CMP_LANGS.includes(l) ? { hub: CU[l].hub.path, vs: id => CU[l].hub.path + '#' + APPS[id].slug[l], best: k => BEST[k][l].path } : null;

// las páginas «vs» pasan a ser plegables dentro de la comparativa (Jesús, 28 dic): direcciones antiguas → ancla
export const CMP_MOVED = CMP_LANGS.flatMap(l => RIVALS.map(id => [CU[l].hub.path + APPS[id].slug[l] + '/', CU[l].hub.path + '#' + APPS[id].slug[l]]));
export function buildCompare(l, { page, write, pages, esc, url, SITE, faqHtml, faqLD, UI2, ACC, N }) {
  if (!CMP_LANGS.includes(l)) return;
  const C = CU[l], P = cmpPaths(l), alt = f => Object.fromEntries(CMP_LANGS.map(k => [k, f(k)]));
  const mark = { y: '✅', n: '❌', p: '🟡', i: '' };
  const cell = ([m, t]) => `<td class="c-${m}">${mark[m] ? `<span aria-hidden="true">${mark[m]}</span> ` : ''}${esc(t[l])}</td>`;
  const table = ids => `<div class="cmpt${ids.length > 2 ? ' wide' : ''}"><table><thead><tr><th>${esc(C.feat)}</th>${ids.map(id => `<th>${esc(APPS[id].name)}</th>`).join('')}</tr></thead><tbody>${ROWS.map(r => `<tr><th scope="row">${esc(r.h[l])}</th>${ids.map(id => cell(APPS[id].v[r.k])).join('')}</tr>`).join('')}</tbody></table></div>`;
  const src = `<div class="card prose"><h2>${esc(C.h.src)}</h2><ul>${SRC.map(([n, u]) => `<li><a href="${u}" rel="nofollow noopener" target="_blank">${esc(n)}</a></li>`).join('')}<li><a href="${ACC[l].path}">${esc(ACC[l].short)}</a></li></ul><p class="mute s">${esc(C.checked(CHECKED[l]))}</p></div>`;
  const bestLinks = `<ul class="guides">${Object.keys(BEST).map(k => `<li><a href="${P.best(k)}">${esc(BEST[k][l].short)}</a></li>`).join('')}</ul>`;
  const vsLinks = skip => `<ul class="guides">${RIVALS.filter(x => x !== skip).map(id => `<li><a href="${P.vs(id)}">${esc(C.vsShort(APPS[id].name))}</a></li>`).join('')}</ul>`;
  const crumbsHub = [[UI2[l].home, url.home(l)], [C.hub.short, P.hub]];

  // índice con cada «NowAurora vs X» plegable
  const OPEN = { es: 'Abrir todo', en: 'Open all' }, CLOSE = { es: 'Cerrar todo', en: 'Close all' }, CL = { es: 'Cerrar ↑', en: 'Close ↑' };
  const vsBlock = id => { const A = APPS[id], X = VS[id][l]; return `<details class="lesson" id="${A.slug[l]}"><summary><span class="lnum">${esc(A.name)}</span><h3>${esc(C.vsShort(A.name))}</h3></summary><div class="lbody"><p class="lead2">${esc(X.lead)}</p><div class="cmp2"><div><h4>${esc(C.h.wins)}</h4><ul>${X.wins.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h4>${esc(C.h.lose)} ${esc(A.name)}</h4><ul>${X.lose.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div><h4>${esc(C.h.who)}</h4><ul>${X.who.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join('')}</ul>${X.faq.map(([q, a]) => `<p><b>${esc(q)}</b> ${esc(a)}</p>`).join('')}<p class="lnav"><a class="cta" href="${url.home(l)}">${esc(C.open)}</a><button type="button" class="lclose">${CL[l] || CL.en}</button></p></div></details>`; };
  const FQ = RIVALS.flatMap(id => VS[id][l].faq);
  write(P.hub, page({ l, path: P.hub, alts: alt(k => CU[k].hub.path), title: C.hub.title, desc: C.hub.desc, h1: C.hub.h1, lead: C.hub.lead, app: false,
    crumbs: [[UI2[l].home, url.home(l)], [C.hub.short]],
    body: `<div class="card prose"><h2>${esc(C.h.table)}</h2>${table(['nowaurora', ...RIVALS])}</div><div class="card prose"><h2>NowAurora vs …</h2><div class="lbar"><button type="button" class="lall" data-o="${OPEN[l] || OPEN.en}" data-c="${CLOSE[l] || CLOSE.en}">${OPEN[l] || OPEN.en}</button></div>${RIVALS.map(vsBlock).join('')}</div><div class="card prose"><h2>${esc(C.h.best)}</h2>${bestLinks}</div>${src}<script defer src="/master.js"></script>`,
    jsonld: [{ '@type': 'CollectionPage', name: C.hub.title, url: SITE + P.hub, inLanguage: l }, faqLD(FQ)] }));
  pages.push([P.hub, alt(k => CU[k].hub.path)]);

  // mejor app / gratis / web: cada una con su enfoque (tools/best.mjs)
  const sh = SHOTS(l), U = BEST_UI[l] || BEST_UI.en, NN = { d: N.d, l: N.l };
  const blockH = ([type, h, a, b, c]) => type === 'list' ? `<div class="card prose"><h2>${esc(h)}</h2>${a ? `<p>${esc(a)}</p>` : ''}<div class="sell-grid">${b.map(([t, x]) => `<div><b>✓ ${esc(t)}</b><p>${esc(x)}</p></div>`).join('')}</div></div>`
    : type === 'shots' ? `<div class="card prose"><h2>${esc(h)}</h2>${a ? `<p>${esc(a)}</p>` : ''}<div class="shots">${b.map(([im, cap]) => `<figure><img src="${sh[im]}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div></div>`
    : type === 'table' ? `<div class="card prose"><h2>${esc(h)}</h2>${a ? `<p>${esc(a)}</p>` : ''}<div class="vrows">${c.map(r => `<div class="vrow"><b>${esc(r[0])}</b><span class="me">✓ ${esc(b[1])}: ${esc(r[1])}</span><span class="ot">${esc(b[2])}: ${esc(r[2])}</span></div>`).join('')}</div></div>`
    : type === 'steps' ? `<div class="card prose"><h2>${esc(h)}</h2>${a ? `<p>${esc(a)}</p>` : ''}<ol class="steps">${b.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p><a class="cta" href="${url.home(l)}">${esc(U.cta1)}</a></p></div>`
    : `<div class="card prose"><h2>${esc(h)}</h2>${a.map(x => `<p>${esc(x)}</p>`).join('')}</div>`;
  for (const k of Object.keys(BEST)) {
    const B = BEST[k][l], p = B.path, alts = alt(x => BEST[k][x].path), X = BEST2[k][l](NN), FQ = X.faq;
    const others = Object.keys(BEST).filter(o => o !== k);
    const body = `<p class="sell-ctas"><a class="cta" href="${url.home(l)}">${esc(U.cta1)}</a></p>${X.blocks.map(blockH).join('')}
${faqHtml(l, FQ)}<div class="card prose"><h2>${esc(U.others)}</h2><ul class="guides">${others.map(o => `<li><a href="${BEST[o][l].path}">${esc(BEST[o][l].short)}</a></li>`).join('')}<li><a href="${P.hub}">${esc(U.cmp)}</a></li><li><a href="${ACC[l].path}">${esc(U.acc)}</a></li></ul></div>`;
    write(p, page({ l, path: p, alts, title: B.title, desc: B.desc, h1: B.h1, lead: X.intro, app: false,
      crumbs: [...crumbsHub, [B.short]], body,
      jsonld: [{ '@type': 'SoftwareApplication', name: 'NowAurora', applicationCategory: 'WeatherApplication', operatingSystem: 'Web, iOS, Android', url: SITE + url.home(l), inLanguage: l, offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' } }, faqLD(FQ)] }));
    pages.push([p, alts]);
  }
}
