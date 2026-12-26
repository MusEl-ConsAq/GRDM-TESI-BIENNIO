/* I numeri scritti in pagine/dabby1996.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M }) => {
  const B = [[60, 64, 67, 72, 76], [60, 62, 69, 74, 77], [59, 62, 67, 74, 77], [60, 64, 67, 72, 76], [60, 64, 69, 76, 81], [60, 62, 66, 69, 74], [59, 62, 67, 74, 79], [59, 60, 64, 67, 72], [57, 60, 64, 67, 72], [50, 57, 62, 66, 72], [55, 59, 62, 67, 71]], BR = B.flatMap(m => [0, 1, 2, 3, 4, 2, 3, 4, 0, 1, 2, 3, 4, 2, 3, 4].map(i => m[i]));
  const due = (x0, { h = 0.01, dec = 2, sis = 'lorenz', n = 176, ogni = 5 } = {}) => { const t = a => M.traiettoria(M.DABBY[sis], [a, 1, 1], n, h, ogni, dec), x = t(1), y = t(x0), g = M.mappaDabby(x, y); return { x, y, g }; };
  const uguale = (g, j) => g[j] < 0 || BR[g[j]] === BR[j], conta = r => r.g.filter((_, j) => uguale(r.g, j)).length, posto = r => r.g.filter((a, j) => a === j).length;
  return {
    'Dabby: i casi nota per nota scritti nella pagina': () => {
      const { x, y, g } = due(0.999), v2 = due(1.01);
      assert.equal(BR.length, 176); assert.deepEqual([x[3], y[3], g[3]], [3.74, 3.73, 3]); assert.deepEqual([x[9], y[9], g[9], x[g[9]], BR[9], BR[5]], [7.55, 7.56, 5, 11.04, 64, 67]);
      assert.deepEqual([x[19], y[19], g[19]], [-9.73, -9.73, 67]); assert.equal(x[67], -9.73); assert(v2.y[13] < v2.x[13] && v2.g[13] !== 13 && !uguale(v2.g, 13));
      assert.equal(g.findIndex((_, j) => !uguale(g, j)), 9); assert.deepEqual([x[0], x[8]], [1, 15.37]);
      const d = x.slice(0, 12); assert.equal(new Set(d).size, 12); assert.deepEqual(M.mappaDabby(d, [7.54, 7.55, 7.56, 11.1, 15.3, 20]), [9, 9, 5, 8, 8, -1]);
      assert(x.slice(11).every(v => v < 0)); assert.deepEqual([x[92], x[3]], [-9.91, 3.74]);
    },
    'Dabby: quante note restano, per partenza, passo e decimali': () => {
      const v1 = due(0.999), v2 = due(1.01); assert.deepEqual([conta(v1), conta(v2)], [160, 100]); assert.deepEqual([posto(v1), posto(v2)], [159, 93]);
      assert.equal(conta(due(0.999, { h: 0.1 })), 32); assert.equal(conta(due(1)), 163);
      for (const [a, dec, n] of [[1 - 1e-6, 2, 163], [1 - 1e-6, 4, 175], [1 - 1e-6, 6, 126], [0.999, 1, 74], [0.999, 3, 129], [0.99, 2, 114], [0.9, 2, 39], [0.999, 0, 30]]) assert.equal(conta(due(a, { dec })), n, a + ' ' + dec);
      assert.equal(new Set(due(0.999, { dec: 0 }).x).size, 17);
    },
    'Dabby: i tre casi della differenza nella variazione 1': () => {
      const { x, y, g } = due(0.999), c = f => x.map((_, j) => j).filter(f), diverse = l => l.filter(j => !uguale(g, j)).length, z = c(j => y[j] === x[j]), o = c(j => y[j] > x[j]), p = c(j => y[j] < x[j]);
      assert.deepEqual([z.length, diverse(z), o.length, diverse(o), p.length, diverse(p)], [166, 13, 3, 3, 7, 0]);
    },
    'Dabby: alternanze di segno nei tre sistemi': () => {
      for (const [sis, n] of [['lorenz', 30], ['lorenz84', 4], ['rossler', 3]]) { const { x, y } = due(0.999, { sis, n: 1000, ogni: 1, dec: 6 }), d = x.map((v, i) => v - y[i]); let k = 0, u = 0; for (const v of d) { const s = Math.sign(v); if (s && u && s !== u) k++; if (s) u = s; } assert.equal(k, n, sis); if (sis === 'lorenz') assert(Math.max(...d.map(Math.abs)) < 0.008); }
    },
    'Dabby: frammenti al loro posto': () => { for (const [e, n] of [[1e-4, 94], [1e-2, 65], [0.1, 24]]) assert.equal(due(1 - e, { n: 100 }).g.map((v, j) => v < 0 ? j : v).filter((v, j) => v === j).length, n, String(e)); }
  };
};
