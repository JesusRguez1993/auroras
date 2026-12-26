// Bloque «Planifica tu viaje» de cada destino: lunas nuevas y llenas de los próximos meses (fases medias,
// ±1 día) y cuántas noches conviene quedarse. Se calcula al generar las páginas.
const SYN = 29.530588853, NEW0 = Date.UTC(2000, 0, 6, 18, 14); // luna nueva de referencia
export function moons(from, months = 5) {
  const out = [], end = from + months * 30.44 * 864e5;
  let k = Math.ceil((from - NEW0) / (SYN * 864e5));
  for (; ; k++) {
    const nw = NEW0 + k * SYN * 864e5, fu = nw + SYN / 2 * 864e5;
    if (nw > end) break;
    out.push({ nw, fu });
  }
  return out;
}
export const PLAN = {
  es: { h: n => `Planifica tu viaje a ${n}`, nights: 'Cuántas noches: con 3 noches tienes buenas opciones de pillar un cielo despejado; con 4 o 5, muy buenas. Las nubes deciden más que la actividad solar.',
    moon: 'La luna llena no impide ver la aurora, pero apaga las más débiles. Si puedes elegir fechas, ve en la semana de la luna nueva.',
    th: ['Luna nueva (mejor)', 'Luna llena'], note: 'Fechas aproximadas (±1 día).', more: 'Más en' },
  en: { h: n => `Plan your trip to ${n}`, nights: 'How many nights: 3 nights give you a good chance of a clear sky; 4 or 5, a very good one. Clouds matter more than solar activity.',
    moon: 'A full Moon does not stop you seeing the aurora, but it washes out the faint ones. If you can pick your dates, go in the week of the new Moon.',
    th: ['New Moon (best)', 'Full Moon'], note: 'Approximate dates (±1 day).', more: 'More in' },
  fr: { h: n => `Préparez votre voyage à ${n}`, nights: 'Combien de nuits : avec 3 nuits, vous avez de bonnes chances d\'avoir un ciel dégagé ; avec 4 ou 5, de très bonnes. Les nuages comptent plus que l\'activité solaire.',
    moon: 'La pleine lune n\'empêche pas de voir l\'aurore, mais elle efface les plus faibles. Si vous pouvez choisir, partez la semaine de la nouvelle lune.',
    th: ['Nouvelle lune (idéal)', 'Pleine lune'], note: 'Dates approximatives (±1 jour).', more: 'Plus dans' },
  it: { h: n => `Organizza il viaggio a ${n}`, nights: 'Quante notti: con 3 notti hai buone possibilità di trovare il cielo sereno; con 4 o 5, ottime. Contano più le nuvole dell\'attività solare.',
    moon: 'La luna piena non impedisce di vedere l\'aurora, ma spegne quelle più deboli. Se puoi scegliere, vai nella settimana della luna nuova.',
    th: ['Luna nuova (meglio)', 'Luna piena'], note: 'Date approssimative (±1 giorno).', more: 'Di più in' },
  de: { h: n => `Plane deine Reise nach ${n}`, nights: 'Wie viele Nächte: Mit 3 Nächten hast du gute Chancen auf klaren Himmel, mit 4 oder 5 sehr gute. Wolken entscheiden mehr als die Sonnenaktivität.',
    moon: 'Vollmond verhindert Polarlichter nicht, überstrahlt aber die schwachen. Wenn du die Daten wählen kannst, reise in der Neumondwoche.',
    th: ['Neumond (am besten)', 'Vollmond'], note: 'Ungefähre Daten (±1 Tag).', more: 'Mehr im' },
  zh: { h: n => `规划你的${n}之行`, nights: '住几晚：3 晚就有不错的机会遇到晴天；4 到 5 晚机会很大。云比太阳活动更关键。',
    moon: '满月不会让你看不到极光，但会盖住较弱的极光。如果可以选日期，尽量安排在新月那一周。',
    th: ['新月（最佳）', '满月'], note: '日期为大致时间（±1 天）。', more: '更多内容见' },
};
PLAN.nl = { h: n => `Plan je reis naar ${n}`, nights: 'Hoeveel nachten: met 3 nachten heb je een goede kans op heldere lucht, met 4 of 5 een heel goede. Wolken bepalen meer dan de zonneactiviteit.',
  moon: 'Volle maan houdt noorderlicht niet tegen, maar overstraalt het zwakke. Kun je de data kiezen, ga dan in de week van nieuwe maan.',
  th: ['Nieuwe maan (beste)', 'Volle maan'], note: 'Datums bij benadering (±1 dag).', more: 'Meer in de' };
