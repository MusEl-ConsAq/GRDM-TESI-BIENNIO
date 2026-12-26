/* I numeri scritti in banchi/clock-e-r-nel-tempo.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M }) => {
  const T = 12, L = M.logistica, seno = (x, r) => r / 4 * Math.sin(Math.PI * x);
  const passo = (k, a, b) => { const c = (b - a) / (2 * T); return Math.abs(c) < 1e-12 ? k / a : (-a + Math.sqrt(a * a + 4 * c * k)) / (2 * c); };
  function corsa(r0, r1, c0, c1) { const r = t => r0 + (r1 - r0) * t / T, o = []; let x = M.itera(L, 0.3, r0, 300); for (let k = 0; ; k++) { const t = passo(k, c0, c1); if (!(t < T - 1e-9)) return o; x = L(x, r(t)); o.push({ t, r: r(t), x }); } }
  const zig = (v, d) => v.map((a, k) => k >= d && k < v.length - d ? Math.abs(a.x - (v[k - d].x + v[k + d].x) / 2) : 0), apre = (v, d) => v[zig(v, d || 1).findIndex(z => z > 0.05)];
  /* attese da 20 a 200 ms, grani da 50 ms: restano solo quelli che finiscono entro i 12 s, come in PGE */
  function grani(s) { const g = []; let t = 0, k = 0; while (t < T) { while (k + 1 < s.length && s[k + 1].t <= t + 1e-9) k++; if (t + 0.05 <= T) g.push(k); t += 0.02 + 0.18 * s[k].x; } return g; }
  return {
    'Clock: il passo k cade quando l’area sotto il clock vale k': () => {
      vicino(passo(20, 2, 20), 4, 1e-9); vicino(passo(20, 4, 4), 5, 1e-12); vicino(passo(39, 2, 20), 6, 1e-9); vicino(passo(132, 2, 20), 12, 1e-9);
      const area = (t, n) => { let s = 0; for (let i = 0; i < n; i++) s += (2 + 18 * (t * (i + 0.5) / n) / T) * t / n; return s; }; for (const k of [1, 7, 20, 100]) vicino(area(passo(k, 2, 20), 1000), k, 1e-6);
      const s = corsa(3, 4, 2, 20); assert.equal(s.length, 132); assert.equal(s.filter(a => a.t < 6 - 1e-9).length, 39); vicino(s[1].t - s[0].t, 0.43, 0.005); vicino(s[131].t - s[130].t, 0.05, 0.005);
      const f = corsa(3, 4, 10, 10); assert.equal(f.length, 120); assert.equal(f.filter(a => a.t < 6 - 1e-9).length, 60);
    },
    'Clock: i quattro valori a r = 3,5': () => { [0.827, 0.501, 0.875, 0.383].forEach((v, k) => vicino(corsa(3.5, 3.5, 4, 4)[k].x, v, 5e-4)); },
    'Clock: il primo raddoppio in ritardo, r da 2,8 a 3,4': () => {
      for (const [c, r] of [[5, 3.370], [10, 3.310], [20, 3.275]]) vicino(apre(corsa(2.8, 3.4, c, c)).r, r, 6e-4, 'clock ' + c);
      const v = r => { const o = M.orbita(L, 0.3, r, 2, 20000); return Math.abs(o[0] - o[1]); }; assert(v(3.0054) < 0.05 && v(3.0062) > 0.05);
      assert.equal(apre(corsa(2.6, 3.4, 20, 20)), undefined); const c = M.orbita(L, 0.3, 3.4, 2, 5000).sort(); vicino(c[0], 0.452, 5e-4); vicino(c[1], 0.842, 5e-4);
      const g = corsa(3.4, 2.8, 10, 10), z = zig(g, 1); let k = z.length - 1; while (!(z[k] > 0.05)) k--; vicino(g[k].r, 2.925, 6e-4);
      const q = apre(corsa(3, 4, 2, 20), 2); vicino(q.r, 3.65, 0.01); vicino(q.t, 7.9, 0.1); vicino((3.4495 - 3) * T, 5.4, 0.01);
    },
    'Clock: l’equilibrio che attira e che respinge': () => {
      const p = r => { const x = 1 - 1 / r; return (L(x + 1e-6, r) - L(x - 1e-6, r)) / 2e-6; }; vicino(p(2.8), -0.8, 1e-6); vicino(p(3.1), -1.1, 1e-6);
      const e = 1 - 1 / 3.1; let x = e + 1e-4, k = 0; while (Math.abs(x - e) <= 0.05) { x = L(x, 3.1); k++; } assert.equal(k, 67);
      const x0 = M.itera(seno, 0.3, 2.87, 60000); vicino(seno(x0, 2.87), x0, 1e-6); const x1 = M.itera(seno, 0.3, 2.89, 20000); assert(Math.abs(seno(x1, 2.89) - x1) > 0.05);
    },
    'Clock: gruppi di grani a clock 1 e passi non letti a clock 30': () => {
      const g = grani(corsa(3.5, 3.5, 1, 1)); assert.deepEqual([0, 1, 2, 3].map(k => g.filter(v => v === k).length), [6, 9, 6, 11]); assert.equal(g.length, 94);
      const s = corsa(3.5, 3.5, 30, 30), h = grani(s); assert.equal(h.length, 90); assert.equal(new Set(h).size, 90); assert.equal(s.length, 360);
      const v = h.map(k => s[k].x.toFixed(3)); assert.deepEqual([...new Set(v.slice(0, 20))].sort(), ['0.501', '0.827']); assert.deepEqual([...new Set(v.slice(30, 40))].sort(), ['0.383', '0.875']);
      const c = grani(corsa(3.5, 3.5, 4, 4)), n = {}; c.forEach(k => { n[k] = (n[k] || 0) + 1; }); assert.deepEqual([...new Set(Object.values(n))].sort(), [1, 2, 3]);
      assert.equal(grani(corsa(3, 4, 2, 20)).length, 94);
    }
  };
};
