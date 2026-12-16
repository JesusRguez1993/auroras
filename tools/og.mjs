// Genera las imágenes de vista previa (1200×630) que salen al compartir en WhatsApp, redes o Google.
// Uso (en local, necesita Playwright):  node tools/build.mjs && node tools/og.mjs && node tools/build.mjs
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
const DIR = path.dirname(new URL(import.meta.url).pathname), PUB = path.resolve(DIR, '../public');
const list = JSON.parse(fs.readFileSync(path.join(DIR, 'og-list.json'), 'utf8'));
const host = (process.env.SITE_URL || JSON.parse(fs.readFileSync(path.join(DIR, 'site.json'), 'utf8')).siteUrl).replace(/^https?:\/\//, '').replace(/\/$/, '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const font = f => `url(data:font/woff2;base64,${fs.readFileSync(path.join(PUB, 'fonts', f)).toString('base64')})`;
const html = it => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:SG;src:${font('space-grotesk.woff2')};font-weight:400 700}
@font-face{font-family:IN;src:${font('inter.woff2')};font-weight:400 700}
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:IN,'Noto Sans CJK SC',sans-serif;color:#eaf4ff;
background:radial-gradient(55% 70% at 18% 20%,rgba(43,245,160,.42),transparent 70%),radial-gradient(45% 60% at 85% 10%,rgba(143,107,255,.40),transparent 70%),radial-gradient(40% 50% at 60% 80%,rgba(50,200,255,.16),transparent 70%),linear-gradient(160deg,#0a1d36,#040a14)}
.w{position:absolute;inset:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.k{font:600 34px SG,'Noto Sans CJK SC',sans-serif;display:flex;align-items:center;gap:14px}.k i{width:34px;height:34px;border-radius:50%;background:conic-gradient(from 200deg,#2bf5a0,#8f6bff,#32c8ff,#2bf5a0);box-shadow:0 0 30px rgba(43,245,160,.6)}
h1{font:700 84px/1.02 SG,'Noto Sans CJK SC',sans-serif;letter-spacing:-.02em;margin:0;max-width:1000px}
.f{display:flex;justify-content:space-between;align-items:flex-end;font-size:28px;color:#a9c4dc}
.bars{display:flex;gap:8px;align-items:flex-end;height:90px}.bars b{width:22px;border-radius:6px}
</style></head><body><div class="w"><div class="k"><i></i>${esc(it.kicker)}</div><h1>${esc(it.title)}</h1>
<div class="f"><span>${esc(host)}</span><div class="bars">${[18, 30, 46, 64, 80, 90, 74, 52, 36, 22].map((h, i) => `<b style="height:${h}px;background:${['#1ee68c', '#1ee68c', '#7dff4a', '#c8ff3c', '#ffe628', '#ffb01e', '#ffe628', '#c8ff3c', '#7dff4a', '#1ee68c'][i]}"></b>`).join('')}</div></div></div></body></html>`;
fs.mkdirSync(path.join(PUB, 'og'), { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
for (const it of list) {
  await p.setContent(html(it), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(PUB, 'og', it.key + '.jpg'), type: 'jpeg', quality: 80 });
}
await b.close();
console.log(list.length + ' imágenes en public/og/');
