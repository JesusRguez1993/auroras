// Carrusel de webcams cercanas al destino (Windy). Si no hay clave o no hay cámaras, no se ve.
(function () {
  const car = document.getElementById('camCar'); if (!car) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tr = document.getElementById('camTrack');
  async function load() {
    try {
      const r = await fetch('/api/cams?d=' + encodeURIComponent(car.dataset.d), { cache: 'no-store' }); if (!r.ok) return;
      const j = await r.json(); if (!j.list || !j.list.length) return;
      tr.innerHTML = j.list.map(w => `<a href="${esc(w.link)}" target="_blank" rel="noopener"><img src="${esc(w.img)}" alt="${esc(w.t)}" loading="lazy"><small>${esc(w.t)}${w.city && !w.t.includes(w.city) ? ' · ' + esc(w.city) : ''}</small></a>`).join('');
      car.hidden = false; document.getElementById('camCred').hidden = false; document.getElementById('camsC').hidden = false;
    } catch (e) {}
  }
  const step = dir => tr.scrollBy({ left: dir * (tr.firstElementChild ? tr.firstElementChild.offsetWidth + 10 : 300), behavior: 'smooth' });
  car.querySelector('.cprev').onclick = () => step(-1); car.querySelector('.cnext').onclick = () => step(1);
  load(); setInterval(load, 10 * 6e4); // las imágenes del plan gratuito caducan a los 15 min
})();
