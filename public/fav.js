// Destinos favoritos: botón en cada destino; se guardan solo en este navegador (aur-fav) y salen primero en la portada.
(function () {
  const slug = document.body.dataset.dest, t = document.querySelector('p.tonight');
  if (!slug || !t) return;
  const L = { es: ['☆ Guardar en mis destinos', '★ En mis destinos'], en: ['☆ Save to my places', '★ In my places'], fr: ['☆ Ajouter à mes destinations', '★ Dans mes destinations'],
    it: ['☆ Salva tra le mie mete', '★ Tra le mie mete'], de: ['☆ Zu meinen Orten', '★ In meinen Orten'], nl: ['☆ Bewaar bij mijn plekken', '★ In mijn plekken'], sv: ['☆ Spara bland mina platser', '★ Bland mina platser'], no: ['☆ Lagre blant mine steder', '★ Blant mine steder'], fi: ['☆ Tallenna omiin paikkoihin', '★ Omissa paikoissa'], ru: ['☆ Сохранить в мои места', '★ В моих местах'], zh: ['☆ 收藏这个地点', '★ 已收藏'] }[document.documentElement.lang] || ['☆ Save', '★ Saved'];
  const get = () => { try { return JSON.parse(localStorage.getItem('aur-fav') || '[]'); } catch (e) { return []; } };
  const b = document.createElement('button'); b.type = 'button'; b.className = 'fav';
  const paint = () => { const on = get().includes(slug); b.textContent = L[on ? 1 : 0]; b.setAttribute('aria-pressed', on); };
  b.onclick = () => { let f = get(); const on = f.includes(slug); f = on ? f.filter(x => x !== slug) : [slug, ...f].slice(0, 12); localStorage.setItem('aur-fav', JSON.stringify(f)); if (!on && window.nowEv) nowEv('fav'); paint(); };
  paint(); t.after(b);
})();
