/* I numeri scritti in banchi/onset-dalla-mappa.html. Il modello è quello della pagina, letto dal suo <script id="modello">.
   Si lancia con: node docs/studio/verifica.js */
const fs = require('fs'), path = require('path');
module.exports = ({ assert, vicino, M }) => {
  const html = fs.readFileSync(path.join(__dirname, '../banchi/onset-dalla-mappa.html'), 'utf8'), P = new Function(html.match(/<script id="modello">([\s\S]*?)<\/script>/)[1] + '; return Modello;')();
  const base = { r: 3.5, om: 'run', xm: 'run', rmode: 'fix', n: 7, fc: 5, lo: 20, hi: 200, onP: true, onD: true }, giro = o => P.grani({ ...base, ...o });
  const ms = g => g.map(a => Math.round(a.iv * 1000)), media = g => g.length / g.reduce((s, a) => s + a.iv, 0), valori = g => [...new Set(g.map(a => a.m.toFixed(3)))].sort();
  return {
    'Onset dalla mappa: la mappa è quella comune, e ogni onset è il precedente più l’attesa': () => {
      const { g } = giro({ r: 3.9 }), o = M.orbita(M.logistica, 0.3, 3.9, g.length, 300);
      g.forEach((a, i) => { vicino(a.m, o[i], 1e-12); if (i) assert.equal(a.t, g[i - 1].t + g[i - 1].iv); });
    },
    'Onset dalla mappa: attese, fascia usata e densità scritte nel testo': () => {
      const { g } = giro({}), d = g.slice(0, 4).map(a => 1 / a.iv); assert.deepEqual(ms(g.slice(0, 4)), [169, 110, 177, 89]); assert.deepEqual(valori(g), ['0.383', '0.501', '0.827', '0.875']);
      vicino(g.slice(0, 4).reduce((s, a) => s + a.iv, 0), 0.545, 5e-4); vicino(media(g), 7.3, 0.05); vicino(d.reduce((s, v) => s + v, 0) / 4, 8.0, 0.05);
      assert.deepEqual([...new Set(ms(giro({ r: 3.2 }).g))], [112, 164]); const m4 = ms(giro({ r: 4 }).g); assert.deepEqual([Math.min(...m4), Math.max(...m4)], [25, 199]);
      for (const r of [2.8, 3.2, 3.5, 3.9]) { const v = +media(giro({ r }).g).toFixed(1); assert(v >= 7.2 && v <= 7.6, r + ': ' + v); } vicino(media(giro({ hi: 100 }).g), 13.9, 0.05);
    },
    'Onset dalla mappa: con un passo per grano la fascia sposta gli onset e non i valori, a orologio il contrario': () => {
      const a = giro({}).g, b = giro({ hi: 380 }).g; vicino(a[12].t, 1.636, 5e-4); vicino(b[12].t, 3.032, 5e-4); vicino(a[12].m, 0.827, 5e-4); b.forEach((x, i) => assert.equal(x.m, a[i].m));
      vicino(giro({ om: 'clock', fc: 2 }).g[12].m, 0.383, 5e-4); vicino(giro({ om: 'clock', fc: 2, hi: 380 }).g[12].m, 0.875, 5e-4);
      assert.equal(giro({ rmode: 'ramp' }).g.length, 45); assert.equal(giro({ rmode: 'ramp', hi: 400 }).g.length, 23);
    },
    'Onset dalla mappa: a orologio veloce e da capo ogni volta': () => {
      const { g, A } = giro({ om: 'clock', fc: 20 }); assert.equal(new Set(g.map(a => A.quale(a.t))).size, 59); assert.deepEqual(valori(g), ['0.383', '0.501', '0.827']);
      assert.deepEqual([...new Set(ms(giro({ om: 'terr' }).g))], [95]);
      const svolte = n => { const L = P.lettore({ ...base, rmode: 'ramp', n }, 'terr'); let c = 0, p = 0, a = L.at(0); for (let i = 1; i <= 6000; i++) { const b = L.at(i / 1000), s = Math.sign(b - a); if (p && s && s !== p) c++; if (s) p = s; a = b; } return c; };
      assert(svolte(2) <= 1, 'due passi: ' + svolte(2)); assert(svolte(10) > 5, 'dieci passi: ' + svolte(10));
    },
    'Onset dalla mappa: lo YAML mostrato': () => { const y = require('../comune/js-yaml.min.js').load(P.yaml({ ...base, xm: 'clock' })).streams[0]; assert.equal(y.grain.iot, '(0.020 + 0.180*m1)'); assert.equal(y.pointer.position, '(m2)'); assert.equal(y.maps.m2.clock, 5); assert.equal(y.duration, P.T); }
  };
};
