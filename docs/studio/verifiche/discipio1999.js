/* I numeri scritti in pagine/discipio1999.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M, S }) => {
  const iter = (x, r, n) => M.itera(M.seno, x, r, n);
  const pieghe = (f, N) => { let k = 0, a = f(0), d = 0; for (let i = 1; i <= N; i++) { const b = f(i / N), e = Math.sign(b - a); if (d && e && e !== d) k++; if (e) d = e; a = b; } return k; };
  /* percorso in linea retta da A a B (r, x0), come nella pagina; seme 1999 per «a caso» */
  const suono = (n, dur, punto) => { const N = dur * S.SR, o = new Float32Array(N); for (let i = 0; i < N; i++) { const [r, x] = punto(i, N); o[i] = iter(x, r, n); } return S.rifinisci([S.senzaContinua(o)])[0]; };
  const retta = (ra, xa, rb, xb) => (i, N) => { const u = i / (N - 1); return [ra + (rb - ra) * u, xa + (xb - xa) * u]; };
  const giro = vel => i => { const f = (i / S.SR * vel) % 1, u = f < 0.5 ? 2 * f : 2 - 2 * f; return [3 + u, 0.1]; };
  const caso = vel => { const rn = S.caso(1999); let seg = -1, a = [0, 0], b = [rn(), rn()]; return i => { const p = i / S.SR * vel, k = Math.floor(p), f = p - k; while (seg < k) { a = b; b = [rn(), rn()]; seg++; } return [3 + a[0] + (b[0] - a[0]) * f, 0.1 + 0.5 * (a[1] + (b[1] - a[1]) * f)]; }; };
  /* 24 baricentri lungo il suono, in ordine crescente: la pagina scarta i due estremi per parte */
  const bari = b => { const c = []; for (let k = 0; k < 24; k++) c.push(S.centroide(b, Math.floor(k / 24 * (b.length - 4096)), 4096)); return c.sort((x, y) => x - y); };
  return {
    'Di Scipio 1999: le pieghe della tabella e la crescita di 2,4 volte': () => {
      const P = {}; for (const [n, att] of [[5, 5], [7, 29], [9, 169], [10, 409], [11, 981], [13, 5779]]) { P[n] = pieghe(u => iter(0.1, 3 + u, n), 1e6); assert.equal(P[n], att, 'n = ' + n); }
      vicino(Math.sqrt(P[13] / P[11]), 2.4, 0.05); vicino(Math.sqrt(P[9] / P[7]), 2.4, 0.05);
      /* un tratto da −1 a 1 diventa tre tratti: due cambi di direzione, per ogni r fra π/2 e 4 */
      for (const r of [2, 3, 3.5, 4]) assert.equal(pieghe(u => Math.sin(r * (2 * u - 1)), 10000), 2);
    },
    'Di Scipio 1999: simmetria in x0, colonne uguali con r fermo, x0 vicini uguali fino a r = 2,8': () => {
      vicino(iter(-0.37, 3.6, 9), -iter(0.37, 3.6, 9), 1e-12);
      for (const n of [5, 9]) { let m = 0; for (let r = 2; r <= 2.8; r += 1e-3) m = Math.max(m, Math.abs(iter(0.1, r, n) - iter(0.11, r, n))); assert(m < 0.1, n + ': ' + m); let d = 0; for (let r = 2.8; r <= 3; r += 1e-3) d = Math.max(d, Math.abs(iter(0.1, r, n) - iter(0.11, r, n))); assert(d > 0.3, n + ': ' + d); }
      const o = M.orbita(M.seno, 0.1, 3.7, 32); assert(new Set(o.map(v => v.toFixed(2))).size > 15);   /* i punti grigi continuano a saltare */
    },
    'Di Scipio 1999: i baricentri degli esercizi': () => {
      const r = suono(13, 6, retta(3, 0.1, 4, 0.1)), N = r.length; assert(S.centroide(r, 0, 8192) < 20); vicino(S.centroide(r, Math.floor(7 / 8 * (N - 8192)), 8192), 800, 40);
      assert(bari(suono(9, 6, retta(3, 0.1, 4, 0.1)))[20] < 40);
      assert(bari(suono(12, 6, retta(4, 0.1, 4, 1.5)))[2] > 1400); assert(bari(suono(12, 6, retta(3.7, 0.1, 3.7, 1.5)))[2] < 100);
      assert(bari(suono(5, 6, caso(4)))[21] < 40, 'con n = 5 è tutto troppo grave');
      assert(bari(suono(5, 6, giro(2)))[21] < 40); const g = suono(5, 2, giro(110)), T = Math.round(S.SR * 10 / 110); let m = 0; for (let i = 20000; i < 60000; i++) m = Math.max(m, Math.abs(g[i] - g[i + T])); assert(m < 0.02, 'dieci giri dopo torna la stessa onda: ' + m);
    },
    'Di Scipio 1999: iterate in PGE': () => {
      /* valori di MapSet (PythonGranularEngine, main b12a30b): sine, r da 3 a 4 in 30 s, iterate 7, x0 0,1 */
      const f = (t, n) => iter(0.1, 3 + t / 30, n); for (const [t, v] of [[0, 0.31473755046535656], [7.3, 0.8916145026775167], [18.4, 0.9996143868392745], [29.9, 0.5568182843787538]]) vicino(f(t, 7), v, 1e-9);
      /* quanti grani: quelli contati nello stream del motore, per ogni densità del cursore (da 2 a 50, grani di 0,12 s) */
      const src = require('fs').readFileSync(require('path').join(__dirname, '../pagine/discipio1999.html'), 'utf8').match(/function nascite\(den\) \{.*\}\n/)[0], nascite = new Function('TP', 'DG', src + 'return nascite;')(30, 0.12);
      assert.deepEqual(Array.from({ length: 49 }, (_, i) => nascite(i + 2).length), [60, 90, 120, 150, 180, 210, 240, 269, 299, 329, 359, 389, 419, 449, 479, 508, 538, 568, 598, 628, 658, 688, 718, 748, 777, 807, 837, 867, 897, 927, 957, 987, 1016, 1046, 1076, 1106, 1136, 1166, 1196, 1226, 1255, 1285, 1315, 1345, 1375, 1405, 1435, 1465, 1495]); assert.equal(nascite(10).length, 299);
      const T = nascite(10);
      for (const [n, att] of [[5, 1.2], [7, 6.7], [11, 33.2]]) { let s = 0; for (let k = 1; k < T.length; k++) s += Math.abs(f(T[k], n) - f(T[k - 1], n)) / 2; vicino(100 * s / (T.length - 1), att, 0.06, 'n = ' + n); }
    }
  };
};
