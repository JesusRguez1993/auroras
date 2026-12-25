// Contador de uso de NowAurora: sin cookies ni identificadores. Solo manda el nombre del evento; el servidor suma por día.
(function () {
  // los dispositivos de Jesús no cuentan: los marcados por el panel privado (aur-admin) o abriendo cualquier página con ?yo=1 (?yo=0 lo quita)
  try {
    const m = /[?&]yo=([01])\b/.exec(location.search);
    if (m) m[1] === '1' ? localStorage.setItem('aur-me', '1') : localStorage.removeItem('aur-me');
    if (localStorage.getItem('aur-admin') || localStorage.getItem('aur-me')) { window.nowEv = () => {}; return; }
  } catch (e) {}
  const q = [], send = () => { if (!q.length) return; const b = q.splice(0).join(','); try { navigator.sendBeacon('/api/ev', b) || fetch('/api/ev', { method: 'POST', body: b, keepalive: true }); } catch (e) {} };
  const ev = window.nowEv = n => { q.push(n); clearTimeout(ev.t); ev.t = setTimeout(send, 400); };
  addEventListener('pagehide', send);
  // primera visita del día en este dispositivo y si vuelve (la fecha se queda solo en el propio navegador)
  try {
    const d = new Date(), today = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), last = localStorage.getItem('aur-v');
    const fromAlert = /[?&]src=alert\b/.test(location.search);
    if (fromAlert) ev('from_alert');
    if (last !== today) {
      ev('day1');
      if (last) {
        const [y, m, dd] = last.split('-').map(Number), diff = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(y, m - 1, dd)) / 864e5);
        ev(diff === 1 ? 'ret1' : 'ret');
        // ¿vuelve tras una noche buena o mala (lo que vio ayer), y vuelve sola o por un aviso?
        if (diff === 1) { const s = +(localStorage.getItem('aur-seen') || -1); if (s >= 0) ev(s >= 20 ? 'ret1_hi' : 'ret1_lo'); ev(fromAlert ? 'ret1_alert' : 'ret1_self'); }
      }
      // ¿ayer vio una cifra alta en un destino? Hoy le preguntamos si quiere aviso (lo pinta app.js en esa misma página)
      try { const y = JSON.parse(localStorage.getItem('aur-seen-at') || 'null'); localStorage.removeItem('aur-ask');
        if (y && y.p >= 30 && last && Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(...last.split('-').map((v, i) => i === 1 ? v - 1 : +v))) / 864e5) <= 2) localStorage.setItem('aur-ask', JSON.stringify({ ...y, day: today }));
      } catch (e) {}
      localStorage.removeItem('aur-seen'); localStorage.removeItem('aur-seen-at');
      if (matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://')) ev('app');
      localStorage.setItem('aur-v', today);
    }
  } catch (e) {}
  // lo mejor que ha visto hoy en un destino (cifra que escribe el Worker en la primera frase)
  addEventListener('DOMContentLoaded', () => { try { const t = document.querySelector('p.tonight[data-p]'); if (t) { const p = +t.dataset.p, y = JSON.parse(localStorage.getItem('aur-seen-at') || 'null'); localStorage.setItem('aur-seen', Math.max(p, +(localStorage.getItem('aur-seen') || -1))); if (!y || p > y.p) localStorage.setItem('aur-seen-at', JSON.stringify({ p, n: t.dataset.n || '', path: location.pathname })); } } catch (e) {} });
  // clics en enlaces de afiliado y botones marcados con data-ev
  document.addEventListener('click', e => {
    const a = e.target.closest('a,button'); if (!a) return;
    if (a.dataset.ev) return ev(a.dataset.ev);
    if (a.id === 'share') return ev('share');
    const h = a.href || '';
    if (/getyourguide\./.test(h)) ev('gyg'); else if (/viator\.com/.test(h)) ev('viator'); else if (/booking\.com/.test(h)) ev('booking'); else if (/iatiseguros\./.test(h)) ev('ins');
    else if (/[?&]d=[a-z-]+/.test(h) && /planificador|trip-planner|planificateur|pianificatore|reiseplaner|\/planner\//.test(h)) ev('planner_btn');
  }, true);
})();
