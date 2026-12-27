// «Mi pasaporte de auroras» en varios dispositivos, sin registro: un Durable Object por pasaporte.
// La llave es un número aleatorio de 128 bits que crea el navegador; quien tiene el enlace ve y añade sellos.
// Solo se guardan los sellos (fecha, intensidad 0-3, lugar redondeado a 0,1° y su nombre). Nada de correo, nombre ni IP.
import { DurableObject } from 'cloudflare:workers';

const MAX = 500;
const clean = a => (Array.isArray(a) ? a : []).slice(0, MAX).map(s => ({
  ts: Math.round(+s.ts), lvl: Math.max(0, Math.min(3, Math.round(+s.lvl) || 0)),
  lat: Math.round(+s.lat * 10) / 10, lon: Math.round(+s.lon * 10) / 10, place: String(s.place || '').slice(0, 60),
})).filter(s => s.ts > Date.UTC(2026, 0, 1) && s.ts < Date.now() + 864e5 && Math.abs(s.lat) <= 90 && Math.abs(s.lon) <= 180);

export class Pass extends DurableObject {
  async get() { return (await this.ctx.storage.get('s')) || []; }
  async merge(add) {
    const m = new Map((await this.get()).map(s => [s.ts, s]));
    for (const s of clean(add)) if (!m.has(s.ts)) m.set(s.ts, s);
    const all = [...m.values()].sort((a, b) => b.ts - a.ts).slice(0, MAX);
    await this.ctx.storage.put('s', all);
    return all;
  }
}

export async function passRoute(req, env, url) {
  const j = h => new Response(JSON.stringify(h), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  if (req.method === 'POST') {
    const b = await req.json().catch(() => null);
    if (!b || !/^[a-f0-9]{32}$/.test(b.id || '')) return new Response('{"error":"id"}', { status: 400 });
    if (JSON.stringify(b.stamps || []).length > 80000) return new Response('{"error":"size"}', { status: 413 });
    return j({ stamps: await env.PASS.get(env.PASS.idFromName(b.id)).merge(b.stamps) });
  }
  const id = url.searchParams.get('id') || '';
  if (!/^[a-f0-9]{32}$/.test(id)) return new Response('{"error":"id"}', { status: 400 });
  return j({ stamps: await env.PASS.get(env.PASS.idFromName(id)).get() });
}
