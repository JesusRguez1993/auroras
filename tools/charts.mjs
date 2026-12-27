// Gráficos SVG sencillos para las guías (sin librerías): columnas (bars) y barras horizontales (hbars).
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const C1 = '#a5e8cd', C2 = '#6aa8ff', C3 = '#f7b267', C4 = '#e58fb6';
const lgd = (legend, colors) => legend.length ? `<p class="lgd">${legend.map((t, i) => `<span><i style="background:${colors[i]}"></i>${esc(t)}</span>`).join('')}</p>` : '';
const nice = top => top > 400 ? 100 : top > 150 ? 50 : top > 40 ? 20 : top > 12 ? 5 : top > 6 ? 2 : 1;

export function bars({ labels, series, colors = [C1, C2, C3, C4], max, min = 0, unit = '', w = 520, h = 300, legend = [], title, every }) {
  const pl = 52, pb = 30, pt = 14, iw = w - pl - 8, ih = h - pb - pt, n = labels.length, gw = iw / n, bw = Math.max(2, (gw - 4) / series.length);
  const flat = series.flat(), top = max ?? Math.max(...flat) * 1.12, bot = Math.min(min, ...flat), rng = top - bot, y = v => pt + ih - (v - bot) / rng * ih, step = nice(rng);
  let g = '';
  for (let v = Math.ceil(bot / step) * step; v <= top; v += step) g += `<line x1="${pl}" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity="${v === 0 ? .35 : .12}"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end" font-size="15" fill="currentColor" fill-opacity=".6">${v}${unit}</text>`;
  series.forEach((s, si) => s.forEach((v, i) => { const a = y(Math.max(0, v)), b = y(Math.min(0, v)); g += `<rect x="${pl + i * gw + 2 + si * bw}" y="${a}" width="${bw - 1}" height="${Math.max(0.5, b - a)}" rx="2" fill="${colors[si]}"><title>${esc(labels[i])}: ${v}${unit}</title></rect>`; }));
  const ev = every || (n > 40 ? Math.ceil(n / 12) : 1);
  labels.forEach((t, i) => { if (i % ev === 0) g += `<text x="${pl + i * gw + gw / 2}" y="${h - 8}" text-anchor="middle" font-size="15" fill="currentColor" fill-opacity=".7">${esc(t)}</text>`; });
  return `<figure class="chart"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">${g}</svg>${lgd(legend, colors)}<figcaption>${esc(title)}</figcaption></figure>`;
}

// barras horizontales: una fila por etiqueta, valor al final
export function hbars({ labels, values, color = C1, max, unit = '', w = 520, title, fmt = v => v }) {
  const rh = 34, lw = 170, pr = 92, h = labels.length * rh + 10, top = max ?? Math.max(...values), iw = w - lw - pr;
  let g = '';
  labels.forEach((t, i) => { const v = values[i], y = 6 + i * rh, bw = Math.max(2, v / top * iw);
    g += `<text x="${lw - 10}" y="${y + 21}" text-anchor="end" font-size="16" fill="currentColor" fill-opacity=".85">${esc(t)}</text><rect x="${lw}" y="${y + 5}" width="${bw}" height="22" rx="4" fill="${Array.isArray(color) ? color[i] : color}"><title>${esc(t)}: ${esc(fmt(v))}${unit}</title></rect><text x="${lw + bw + 8}" y="${y + 21}" font-size="16" fill="currentColor">${esc(fmt(v))}${unit}</text>`; });
  return `<figure class="chart"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">${g}</svg><figcaption>${esc(title)}</figcaption></figure>`;
}

// líneas: varias series sobre el mismo eje x
export function lines({ labels, series, colors = [C1, C2, C3, C4], max, min = 0, unit = '', w = 520, h = 300, legend = [], title, every }) {
  const pl = 52, pb = 30, pt = 14, iw = w - pl - 12, ih = h - pb - pt, n = labels.length;
  const flat = series.flat(), top = max ?? Math.max(...flat) * 1.1, bot = Math.min(min, ...flat), rng = top - bot, y = v => pt + ih - (v - bot) / rng * ih, x = i => pl + (n === 1 ? iw / 2 : i / (n - 1) * iw), step = nice(rng);
  let g = '';
  for (let v = Math.ceil(bot / step) * step; v <= top; v += step) g += `<line x1="${pl}" x2="${w - 8}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity="${v === 0 ? .35 : .12}"/><text x="${pl - 4}" y="${y(v) + 4}" text-anchor="end" font-size="15" fill="currentColor" fill-opacity=".6">${v}${unit}</text>`;
  series.forEach((s, si) => { g += `<polyline fill="none" stroke="${colors[si]}" stroke-width="2.5" stroke-linejoin="round" points="${s.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}"/>`; if (n <= 24) s.forEach((v, i) => { g += `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${colors[si]}"><title>${esc(labels[i])}: ${v}${unit}</title></circle>`; }); });
  const ev = every || (n > 40 ? Math.ceil(n / 12) : 1);
  labels.forEach((t, i) => { if (i % ev === 0) g += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="15" fill="currentColor" fill-opacity=".7">${esc(t)}</text>`; });
  return `<figure class="chart"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">${g}</svg>${lgd(legend, colors)}<figcaption>${esc(title)}</figcaption></figure>`;
}
