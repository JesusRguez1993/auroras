// Generador del widget: vista previa en vivo + código para copiar. Tamaño, tema, color de acento y punto concreto («mis spots»).
(function () {
  const $ = id => document.getElementById(id), T = JSON.parse($('wgT').textContent);
  const SZ = { card: ['340', '175'], bar: ['100%', '64'], square: ['250', '250'] };
  let custom = false; // color elegido a mano
  const theme = () => document.querySelector('input[name=wgT]:checked').value;
  const defC = () => (theme() === 'light' ? '#0a7f5a' : '#3cf0c8');
  const coords = () => { const m = ($('wgSC').value || '').match(/(-?\d{1,2}(?:\.\d+)?)\s*[,; ]\s*(-?\d{1,3}(?:\.\d+)?)/); if (!m) return null; const la = +m[1], lo = +m[2]; return Math.abs(la) <= 89 && Math.abs(lo) <= 180 ? [la.toFixed(3), lo.toFixed(3)] : null; };
  const code = () => {
    const d = $('wgD').value, l = $('wgL').value, s = $('wgS').value, t = theme(), base = location.origin.replace(/\/\/auroras-dev[^/]*/, '//nowaurora.com');
    let path = '/w/' + d + '/?l=' + l;
    if (d === 'spot') { const c = coords() || ['68.350', '18.830']; path = '/w/spot/?lat=' + c[0] + '&lon=' + c[1] + '&n=' + encodeURIComponent(($('wgSN').value || '').trim().slice(0, 40)) + '&l=' + l; }
    const src = base + path + (t === 'light' ? '&t=light' : '') + (s !== 'card' ? '&s=' + s : '') + (custom ? '&c=' + $('wgC').value.slice(1) : '');
    const [w, h] = SZ[s];
    return { src, w, h, html: `<iframe src="${src.replace(/&/g, '&amp;')}" title="NowAurora" width="${w}" height="${h}" style="border:0;border-radius:14px;max-width:100%" loading="lazy"></iframe>` };
  };
  const upd = () => {
    $('wgSp').hidden = $('wgD').value !== 'spot';
    if (!custom) $('wgC').value = defC();
    const c = code(), f = $('wgPrev'); f.src = c.src.replace('https://nowaurora.com', location.origin); f.width = c.w; f.height = c.h; f.style.width = c.w === '100%' ? '100%' : '';
    $('wgCode').value = c.html;
  };
  let tm; const later = () => { clearTimeout(tm); tm = setTimeout(upd, 500); };
  ['wgD', 'wgL', 'wgS'].forEach(id => $(id).addEventListener('change', upd));
  ['wgSN', 'wgSC'].forEach(id => $(id).addEventListener('input', later));
  $('wgC').addEventListener('input', () => { custom = true; later(); });
  $('wgCR').onclick = () => { custom = false; upd(); };
  document.querySelectorAll('input[name=wgT]').forEach(r => r.addEventListener('change', upd));
  $('wgCopy').onclick = async () => { window.nowEv && nowEv('wg_copy'); try { await navigator.clipboard.writeText($('wgCode').value); } catch (e) { $('wgCode').select(); document.execCommand('copy'); } $('wgCopy').textContent = T.copied; setTimeout(() => { $('wgCopy').textContent = T.copy; }, 2000); };
  // ?d=rovaniemi&l=es&t=light&s=bar · ?lat=68.35&lon=18.83&n=Nombre: llega ya configurado (enlace para mandar por correo)
  const q = new URLSearchParams(location.search), pick = (id, v) => { if (v && [...$(id).options].some(o => o.value === v)) $(id).value = v; };
  $('wgD').value = T.def; pick('wgD', q.get('d')); pick('wgL', q.get('l')); pick('wgS', q.get('s'));
  if (q.get('lat') && q.get('lon')) { $('wgD').value = 'spot'; $('wgSC').value = q.get('lat') + ', ' + q.get('lon'); $('wgSN').value = (q.get('n') || '').slice(0, 40); }
  if (q.get('t') === 'light') document.querySelector('input[name=wgT][value=light]').checked = true;
  if (/^[0-9a-f]{6}$/i.test(q.get('c') || '')) { custom = true; $('wgC').value = '#' + q.get('c'); }
  upd();
})();
