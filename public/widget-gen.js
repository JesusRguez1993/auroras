// Generador del widget: vista previa en vivo + código para copiar.
(function () {
  const $ = id => document.getElementById(id), T = JSON.parse($('wgT').textContent);
  const code = () => { const d = $('wgD').value, l = $('wgL').value, t = document.querySelector('input[name=wgT]:checked').value;
    const src = location.origin.replace(/\/\/auroras-dev[^/]*/, '//nowaurora.com') + '/w/' + d + '/?l=' + l + (t === 'light' ? '&t=light' : '');
    return { src, html: `<iframe src="${src}" title="NowAurora" width="340" height="175" style="border:0;border-radius:14px;max-width:100%" loading="lazy"></iframe>` }; };
  const upd = () => { const c = code(); $('wgPrev').src = c.src.replace('https://nowaurora.com', location.origin); $('wgCode').value = c.html; };
  ['wgD', 'wgL'].forEach(id => $(id).addEventListener('change', upd));
  document.querySelectorAll('input[name=wgT]').forEach(r => r.addEventListener('change', upd));
  $('wgCopy').onclick = async () => { window.nowEv && nowEv('wg_copy'); try { await navigator.clipboard.writeText($('wgCode').value); } catch (e) { $('wgCode').select(); document.execCommand('copy'); } $('wgCopy').textContent = T.copied; setTimeout(() => { $('wgCopy').textContent = T.copy; }, 2000); };
  // ?d=rovaniemi&l=es&t=light: llega con el destino ya elegido (enlace para mandar por correo)
  const q = new URLSearchParams(location.search), pick = (id, v) => { if (v && [...$(id).options].some(o => o.value === v)) $(id).value = v; };
  pick('wgD', q.get('d')); pick('wgL', q.get('l'));
  if (q.get('t') === 'light') document.querySelector('input[name=wgT][value=light]').checked = true;
  upd();
})();
