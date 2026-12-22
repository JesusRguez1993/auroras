// Aplica a una página ya montada el resaltado de títulos y textos (ver marks-<idioma>.mjs).
import { MARKS_ES } from './marks-es.mjs';
import { MARKS_EN } from './marks-en.mjs';
import { MARKS_FR } from './marks-fr.mjs';
import { MARKS_IT } from './marks-it.mjs';
import { MARKS_DE } from './marks-de.mjs';
import { MARKS_ZH } from './marks-zh.mjs';

const escT = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const MARKS = { ...MARKS_ES, ...MARKS_EN, ...MARKS_FR, ...MARKS_IT, ...MARKS_DE, ...MARKS_ZH };
// Destinos y países: el nombre del lugar va en verde. Es lo que queda tras la última preposición
// del título (en chino, lo que va antes de «极光»).
const PLACE = {
  es: [/^\/auroras\/[^/]+\/$/, /^.* en /], en: [/^\/en\/(?:northern|southern)-lights\/[^/]+\/$/, /^.* (?:for|in) /],
  fr: [/^\/fr\/aurores?-(?:boreales|australe)\/[^/]+\/$/, /^.*? (?:à|en) /], it: [/^\/it\/aurora-(?:boreale|australe)\/[^/]+\/$/, /^.*? (?:a|in) /],
  de: [/^\/de\/(?:polarlichter|suedlicht)\/[^/]+\/$/, /^.*? (?:für|in) /], zh: [/^\/zh\/jiguang\/[^/]+\/$/, /极光.*$/],
};

function mark(html, phrase, tag) {
  // Solo texto suelto dentro del bloque: nunca dentro de una etiqueta, un enlace u otra negrita.
  let skip = 0, done = false;
  const out = html.split(/(<[^>]+>)/).map(t => {
    if (t[0] === '<') {
      if (/^<(a|b|strong|em)[\s>]/.test(t)) skip++;
      else if (/^<\/(a|b|strong|em)>/.test(t)) skip--;
      return t;
    }
    if (done || skip || !t.includes(phrase)) return t;
    done = true;
    return t.replace(phrase, () => `${tag}${phrase}</${tag.match(/\w+/)[0]}>`);
  }).join('');
  return done ? out : null;
}

export function applyMarks(p, html) {
  const m = MARKS[p], place = Object.values(PLACE).find(([re]) => re.test(p));
  if (!m && !place) return html;
  const a = html.indexOf('<main'), z = html.indexOf('</main>');
  let main = html.slice(a, z);
  main = main.replace(/<h1>([^<]*)<\/h1>/, (_, t) => {
    const h = m ? escT(m.h) : t.replace(place[1], '');
    if (!h || !t.includes(h)) throw new Error(`marks: «${h}» no está en el título de ${p}`);
    return `<h1>${t.replace(h, () => `<em class="au">${h}</em>`)}</h1>`;
  });
  for (const b of m?.b || []) {
    const s = escT(b);
    let ok = false;
    main = main.replace(/<p(?: class="lead")?>[\s\S]*?<\/p>|<li>[\s\S]*?<\/li>/g, block => {
      if (ok) return block;
      const r = mark(block, s, '<b class="au">');
      if (r) ok = true;
      return r || block;
    });
    if (!ok) console.warn(`marks: «${b}» no aparece en ${p}`), process.exitCode = 1;
  }
  return html.slice(0, a) + main + html.slice(z);
}
