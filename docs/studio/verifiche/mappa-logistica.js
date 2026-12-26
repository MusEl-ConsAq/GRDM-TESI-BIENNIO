/* I numeri scritti in banchi/mappa-logistica.html. Si lancia con: node docs/studio/verifica.js
   I valori del motore vengono da docs/reference/yaml.md e docs/explanation/mappe-caotiche.md di PythonGranularEngine. */
module.exports = ({ assert, vicino, M }) => ({
  'Mappa logistica: i passi, le durate e i tre modi di avanzare': () => {
    const L = M.logistica, fila = (r, n) => M.orbita(L, 0.3, r, n, 300), ms = v => Math.round(20 + 80 * v), tondi = (v, d) => v.map(x => +x.toFixed(d));
    /* r = 3,5: gli stessi quattro valori e le stesse durate della documentazione di PGE */
    assert.deepEqual(tondi(fila(3.5, 5), 3), [0.827, 0.501, 0.875, 0.383, 0.827]); assert.deepEqual(fila(3.5, 4).map(ms), [86, 60, 90, 51]);
    /* un passo a orologio, 20 al secondo: con 5 grani al secondo se ne legge uno ogni 4, con 10 uno ogni 2 */
    const st = tondi(fila(3.5, 120), 6), letti = D => new Set(Array.from({ length: 6 * D }, (_, k) => st[Math.floor(k / D * 20 + 1e-9)])).size;
    assert.equal(letti(5), 1); assert.equal(letti(10), 2);
    /* da capo: un passo da 0,1 dà 0,09 r; con r da 3 a 4 la curva cambia direzione 4, 18 e 116 volte */
    vicino(M.itera(L, 0.1, 3.7, 1), 0.09 * 3.7, 1e-12);
    for (const [n, att] of [[1, 0], [7, 4], [10, 18], [14, 116]]) { let c = 0, a = M.itera(L, 0.1, 3, n), d = 0; for (let i = 1; i <= 100000; i++) { const v = M.itera(L, 0.1, 3 + i / 100000, n), e = Math.sign(v - a); if (e && d && e !== d) c++; if (e) d = e; a = v; } assert.equal(c, att, 'n = ' + n); }
  },
  'Mappa logistica: quanta fascia si usa': () => {
    const L = M.logistica, estremi = r => { const o = M.orbita(L, 0.3, r, 20000, 4000).map(v => 20 + 180 * v); return [Math.round(Math.min(...o)), Math.round(Math.max(...o))]; };
    assert.deepEqual(estremi(3.2), [112, 164]); assert.deepEqual(estremi(3.8), [52, 191]); assert.deepEqual(estremi(4), [20, 200]); vicino(M.orbita(L, 0.3, 3.5, 4, 4000)[2], 0.875, 5e-4);
    /* 1,5 volte: 119 e 125 ms oltre i 100; clip li rende uguali, fold li tiene lunghi, wrap li fa corti */
    const e = M.orbita(L, 0.3, 3.5, 4, 300).map(v => 1.5 * v), su = e.filter(v => v > 1), ms = v => +(20 + 80 * v).toFixed(1);
    assert.deepEqual(su.map(ms), [119.2, 125]); assert.deepEqual(su.map(v => ms(2 - v)), [80.8, 75]); assert.deepEqual(su.map(v => ms(v - 1)), [39.2, 45]);
  }
});
