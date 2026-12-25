// Límite de peticiones exacto (ventana fija de 60 s) en un Durable Object, sin guardar nada en disco.
// Se usa solo para lo que cuesta caro (fuentes externas por coordenadas o por nombre, escrituras y panel):
// el binding "ratelimits" de Cloudflare es aproximado y en pruebas (26 dic 2026) no llegó a cortar.
import { DurableObject } from 'cloudflare:workers';

export class Limiter extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.win = 0; this.n = new Map(); }
  // true si la clave puede seguir; cuenta la petición
  hit(key, max) {
    const w = Math.floor(Date.now() / 60000);
    if (w !== this.win) { this.win = w; this.n.clear(); }
    const c = (this.n.get(key) || 0) + 1;
    this.n.set(key, c);
    return c <= max;
  }
}
