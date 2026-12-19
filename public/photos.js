// Fotos de la comunidad en cada destino: muestra las aprobadas, cambia la cabecera si hay una "de portada"
// y envía fotos nuevas (se reducen en el móvil: así no viajan el GPS ni otros datos ocultos).
(() => {
  const card = document.getElementById('cphotos');
  if (!card) return;
  const S = JSON.parse(document.getElementById('phData').textContent), d = card.dataset.d, cg = document.getElementById('cg');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtDate = s => { try { return new Date(s + 'T12:00:00Z').toLocaleDateString(S.l === 'zh' ? 'zh-CN' : S.l, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); } catch (e) { return s; } };
  const src = (id, f) => `/api/photo?id=${id}&s=${f ? 'f' : 't'}`;

  function setHero(p) {
    let ph = document.querySelector('main > .phero');
    if (!ph) {
      const h1 = document.querySelector('main > h1');
      if (!h1) return;
      const cr = document.querySelector('main > nav.crumbs');
      ph = document.createElement('div'); ph.className = 'phero';
      (cr || h1).before(ph); if (cr) ph.append(cr); ph.append(h1);
    }
    let img = ph.querySelector(':scope > img');
    if (!img) { img = document.createElement('img'); img.alt = ''; ph.prepend(img); }
    img.removeAttribute('srcset'); img.style.objectPosition = 'center'; img.src = src(p.id, true);
    let cap = ph.querySelector(':scope > .phero-cr');
    if (!cap) { cap = document.createElement('span'); cap.className = 'phero-cr'; img.after(cap); }
    cap.textContent = '📷 ' + p.name;
  }
  fetch('/api/photos?d=' + encodeURIComponent(d)).then(r => r.json()).then(j => {
    const list = j.list || [];
    cg.insertAdjacentHTML('afterbegin', list.map(p => `<figure><a href="${src(p.id, true)}" target="_blank" rel="noopener"><img src="${src(p.id)}" alt="" loading="lazy"></a><figcaption><b>📷 ${esc(p.name)}</b>${p.date ? esc(fmtDate(p.date)) : ''}</figcaption></figure>`).join(''));
    const h = list.find(p => p.st === 2);
    if (h) setHero(h);
  }).catch(() => {});

  // ---------- enviar ----------
  const dlg = document.getElementById('phDlg'), f = document.getElementById('phF'), file = document.getElementById('phFile');
  const prev = document.getElementById('phPrev'), pick = document.getElementById('phPick'), msg = document.getElementById('phMsg'), send = document.getElementById('phSend');
  let bmp = null;
  document.addEventListener('click', e => {
    if (e.target.closest('[data-ph]')) { msg.textContent = ''; send.disabled = false; send.textContent = S.send; f.elements.d.value = d; dlg.showModal(); }
  });
  document.getElementById('phClose').onclick = () => dlg.close();
  async function load(fl) {
    try { return await createImageBitmap(fl, { imageOrientation: 'from-image' }); } catch (e) {}
    const u = URL.createObjectURL(fl), im = new Image();
    await new Promise((ok, ko) => { im.onload = ok; im.onerror = ko; im.src = u; });
    return im;
  }
  async function exifDate(fl) {
    try {
      const b = new Uint8Array(await fl.slice(0, 131072).arrayBuffer());
      const m = String.fromCharCode.apply(null, Array.from(b)).match(/(20\d\d|19\d\d):(\d\d):(\d\d) \d\d:\d\d:\d\d/);
      return m ? `${m[1]}-${m[2]}-${m[3]}` : '';
    } catch (e) { return ''; }
  }
  file.onchange = async () => {
    const fl = file.files[0]; if (!fl) return;
    msg.textContent = '';
    try { bmp = await load(fl); } catch (e) { bmp = null; msg.textContent = S.bad; return; }
    prev.src = URL.createObjectURL(fl); prev.hidden = false; pick.classList.add('has'); pick.querySelector('span').textContent = S.change;
    const dt = await exifDate(fl); if (dt && !f.elements.date.value) f.elements.date.value = dt;
  };
  const jpeg = (max, q) => new Promise(ok => {
    const w = bmp.width, h = bmp.height, k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    c.toBlob(b => ok({ b, w: c.width, h: c.height }), 'image/jpeg', q);
  });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!bmp || f.elements.name.value.trim().length < 2 || !f.elements.ok.checked) { msg.textContent = S.need; return; }
    send.disabled = true; send.textContent = S.sending; msg.textContent = '';
    try {
      let big = await jpeg(1600, .86);
      if (big.b.size > 1500000) big = await jpeg(1400, .78);
      const th = await jpeg(800, .8), fd = new FormData();
      for (const k of ['d', 'name', 'date', 'web']) fd.append(k, f.elements[k].value);
      fd.append('ok', '1'); fd.append('lang', S.l); fd.append('w', big.w); fd.append('h', big.h);
      fd.append('img', big.b, 'photo.jpg'); fd.append('thumb', th.b, 'thumb.jpg');
      window.nowEv && nowEv('photo_send'); const r = await fetch('/api/photo', { method: 'POST', body: fd });
      if (r.status === 429) throw new Error(S.limit);
      if (!r.ok) throw new Error(S.err);
      msg.textContent = S.done; send.textContent = '✓';
      f.reset(); bmp = null; prev.hidden = true; pick.classList.remove('has');
      setTimeout(() => dlg.open && dlg.close(), 2500);
    } catch (err) { msg.textContent = err.message && err.message !== 'Failed to fetch' ? err.message : S.err; send.disabled = false; send.textContent = S.send; }
  });
})();
