/* I numeri scritti in pagine/may1976.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M }) => ({
  'May: i numeri scritti nella pagina': () => {
    const L = M.logistica, F2 = (x, a) => M.itera(L, x, a, 2), pend = (g, x, a) => (g(x + 1e-6, a) - g(x - 1e-6, a)) / 2e-6, lontane = (a, e) => { const A = M.orbita(L, 0.1, a, 100), B = M.orbita(L, 0.1 + e, a, 100); return A.findIndex((v, i) => Math.abs(v - B[i]) > 0.1) + 1; };
    for (const [a, l, l2] of [[2.8, -0.8, 0.64], [3.2, -1.2, 1.44]]) { vicino(pend(L, 1 - 1 / a, a), l, 1e-6); vicino(pend(F2, 1 - 1 / a, a), l2, 1e-6); }
    const c = M.orbita(L, 0.1, 3.2, 2, 6000).sort(); vicino(c[0], 0.513, 5e-4); vicino(c[1], 0.7995, 5e-4);
    assert.equal(lontane(4, 1e-4), 11); assert.equal(lontane(4, 1e-8), 24); assert.equal(lontane(3.5, 1e-2), 5); vicino(M.orbita(L, 0.1, 3.5, 100)[99], M.orbita(L, 0.11, 3.5, 100)[99], 1e-12);
    const incroci = a => { let k = 0, p = 0; for (let i = 1; i <= 100000; i++) { const x = 1e-4 + (1 - 1e-4) * i / 100000, g = M.itera(L, x, a, 3) - x; if (p * g < 0) k++; p = g; } return k; }; assert.equal(incroci(3.82), 1); assert.equal(incroci(3.835), 7);
  }
});
