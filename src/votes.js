// Votos 👍/👎 de los spots. Un Durable Object (con su pequeña base de datos SQLite) por destino.
// Cada persona cuenta una vez por spot: se guarda un resumen cifrado de su IP, nunca la IP.
import { DurableObject } from 'cloudflare:workers';

export class Votes extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS v (spot TEXT NOT NULL, voter TEXT NOT NULL, val INTEGER NOT NULL, ts INTEGER NOT NULL, PRIMARY KEY (spot, voter))');
  }
  tally(voter) {
    const counts = {}, mine = {};
    for (const r of this.sql.exec('SELECT spot, SUM(CASE WHEN val = 1 THEN 1 ELSE 0 END) AS up, SUM(CASE WHEN val = -1 THEN 1 ELSE 0 END) AS down FROM v GROUP BY spot')) counts[r.spot] = { up: r.up, down: r.down };
    for (const r of this.sql.exec('SELECT spot, val FROM v WHERE voter = ?', voter)) mine[r.spot] = r.val;
    return { counts, mine };
  }
  total() { return [...this.sql.exec('SELECT COUNT(*) AS n FROM v')][0].n; }
  vote(spot, voter, val) {
    if (val === 0) this.sql.exec('DELETE FROM v WHERE spot = ? AND voter = ?', spot, voter);
    else this.sql.exec('INSERT OR REPLACE INTO v (spot, voter, val, ts) VALUES (?, ?, ?, ?)', spot, voter, val, Date.now());
    return this.tally(voter);
  }
}
