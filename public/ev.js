// Contador de uso de NowAurora: sin cookies ni identificadores. Solo manda el nombre del evento; el servidor suma por día.
(function () {
  const q = [], send = () => { if (!q.length) return; const b = q.splice(0).join(','); try { navigator.sendBeacon('/api/ev', b) || fetch('/api/ev', { method: 'POST', body: b, keepalive: true }); } catch (e) {} };
  const ev = window.nowEv = n => { q.push(n); clearTimeout(ev.t); ev.t = setTimeout(send, 400); };
  addEventListener('pagehide', send);
  // primera visita del día en este dispositivo y si vuelve (la fecha se queda solo en el propio navegador)
  try {
    const d = new Date(), today = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), last = localStorage.getItem('aur-v');
    if (last !== today) {
      ev('day1');
      if (last) { const [y, m, dd] = last.split('-').map(Number), diff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(y, m - 1, dd)) / 864e5); ev(diff === 1 ? 'ret1' : 'ret'); }
      if (matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://')) ev('app');
      localStorage.setItem('aur-v', today);
    }
  } catch (e) {}
  // clics en enlaces de afiliado y botones marcados con data-ev
  document.addEventListener('click', e => {
    const a = e.target.closest('a,button'); if (!a) return;
    if (a.dataset.ev) return ev(a.dataset.ev);
    if (a.id === 'share') return ev('share');
    const h = a.href || '';
    if (/getyourguide\./.test(h)) ev('gyg'); else if (/viator\.com/.test(h)) ev('viator'); else if (/booking\.com/.test(h)) ev('booking');
    else if (/[?&]d=[a-z-]+/.test(h) && /planificador|trip-planner|planificateur|pianificatore|reiseplaner|\/planner\//.test(h)) ev('planner_btn');
  }, true);
})();
