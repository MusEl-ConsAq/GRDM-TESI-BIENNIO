/* I numeri scritti in pagine/bidlack1992.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M }) => {
  const D = 2 * Math.PI, BL = 64, NB = 40, passo = { henon: (s, A) => M.henon(s, A, 0.3), standard: M.standard, lorenz: (s, R) => M.lorenz(s, R, 0.01) };
  const eventi = (sys, p, s, n) => { if (sys === 'hh') return M.hhSezione(p, s[0], s[1], n); const o = [s]; while (o.length < n) { for (let j = 0; j < (sys === 'lorenz' ? 10 : 1); j++) s = passo[sys](s, p); o.push(s); } return o; };
  /* determinante delle derivate: di quanto un passo moltiplica l'area (o il volume) */
  const det = (f, s) => { const h = 1e-6, c = s.map((_, j) => { const a = s.slice(), b = s.slice(); a[j] += h; b[j] -= h; const x = f(a), y = f(b); return x.map((v, i) => (v - y[i]) / (2 * h)); }); return c.length === 2 ? c[0][0] * c[1][1] - c[0][1] * c[1][0] : c[0][0] * (c[1][1] * c[2][2] - c[1][2] * c[2][1]) - c[1][0] * (c[0][1] * c[2][2] - c[0][2] * c[2][1]) + c[2][0] * (c[0][1] * c[1][2] - c[0][2] * c[1][1]); };
  /* due copie partite a 10^-9: la distanza massima dice se l'orbita è caotica */
  const separa = (sys, p, s, salta, n) => { if (sys === 'hh') { const a = M.hhSezione(p, s[0], s[1], n), b = M.hhSezione(p, s[0] + 1e-9, s[1], n); return Math.max(...a.map((v, i) => Math.hypot(v[0] - b[i][0], v[1] - b[i][1]))); } const f = passo[sys]; for (let i = 0; i < salta; i++) s = f(s, p); let b = s.slice(), m = 0; b[0] += 1e-9; for (let i = 0; i < n; i++) { s = f(s, p); b = f(b, p); m = Math.max(m, Math.hypot(...s.map((v, j) => { const d = Math.abs(v - b[j]); return sys === 'standard' ? Math.min(d, D - d) : d; }))); } return m; };
  /* scarto fra le medie dei blocchi, in semitoni, come nella sezione 6 */
  function scarto(sys, p, s, bl) {
    let L = { henon: [-1.35, 1.35], standard: [0, D], hh: [-0.55, 1] }[sys]; if (!L) { let c = s, a = c[0], b = c[0]; for (let i = 1; i < 6000; i++) { c = passo.lorenz(c, p); a = Math.min(a, c[0]); b = Math.max(b, c[0]); } const m = Math.max(0.5, (b - a) * 0.04); L = [a - m, b + m]; }
    const n = eventi(sys, p, s, bl * NB).map(v => Math.round(36 + 48 * Math.min(1, Math.max(0, (v[0] - L[0]) / (L[1] - L[0]))))), med = Array.from({ length: NB }, (_, k) => n.slice(k * bl, (k + 1) * bl).reduce((a, v) => a + v, 0) / bl), m = med.reduce((a, v) => a + v, 0) / NB;
    return Math.sqrt(med.reduce((a, v) => a + (v - m) * (v - m), 0) / NB);
  }
  return {
    'Bidlack: di quanto un passo moltiplica l’area': () => {
      vicino(Math.abs(det(s => M.henon(s, 1.4, 0.3), [0.2, 0.1])), 0.3, 1e-6); vicino(Math.pow(0.3, 5), 0.0024, 5e-5); vicino(det(s => M.standard(s, 2.2), [2, 2]), 1, 1e-6);
      vicino(det(s => { for (let i = 0; i < 10; i++) s = M.lorenz(s, 28, 0.01); return s; }, [1, 2, 20]), 0.255, 5e-4); vicino(Math.exp(-41 / 30), 0.255, 5e-4);
      for (const s of [[0.1, 0.1], [-0.2, 0]]) vicino(det(s => M.hhSezione(0.125, s[0], s[1], 1, 0.001)[0].slice(0, 2), s), 1, 1e-3);
    },
    'Bidlack: partenze regolari e caotiche degli esercizi': () => {
      for (const [sys, p, s, sk, n, caos] of [['henon', 1.4, [0, 0], 4000, 1500, 1], ['henon', 1.076, [0, 0], 4000, 1500, 1], ['henon', 1.302, [0, 0], 4000, 1500, 0], ['standard', 0.97, [0.3, 0.3], 0, 1500, 1], ['standard', 0.97, [0.5, 3.14], 0, 1500, 0], ['standard', 1.1, [0.3, 0.3], 0, 1500, 1], ['standard', 1.1, [0.5, 3.14], 0, 1500, 0], ['standard', 2.2, [0.5, 3.14], 0, 1500, 0], ['lorenz', 28, [0.1, 0.1, 0.1], 10000, 3000, 1], ['lorenz', 150, [0.1, 0.1, 0.1], 10000, 3000, 0], ['hh', 0.125, [0.1, 0.1], 0, 600, 0], ['hh', 0.125, [-0.2, 0], 0, 600, 1]])
        assert.equal(separa(sys, p, s, sk, n) > 1e-3, !!caos, sys + ' ' + p + ' ' + s);
    },
    'Bidlack: le quattro bande di Hénon e le altre partenze sullo stesso attrattore': () => {
      let s = [0, 0]; for (let i = 0; i < 4000; i++) s = M.henon(s, 1.076, 0.3); const b = [[9, -9], [9, -9], [9, -9], [9, -9]]; for (let i = 0; i < 40000; i++) { const c = b[i % 4]; c[0] = Math.min(c[0], s[0]); c[1] = Math.max(c[1], s[0]); s = M.henon(s, 1.076, 0.3); } b.sort((x, y) => x[0] - y[0]); for (let i = 1; i < 4; i++) assert(b[i][0] > b[i - 1][1]);
      for (const p of [[0.5, 0.2], [-0.5, -0.2], [0.9, -0.1], [-1, 0.3], [0.2, -0.3], [1, 0.1]]) assert(Math.abs(M.itera(x => M.henon(x, 1.4, 0.3), p, 0, 5000)[0]) < 1.35);
    },
    'Bidlack: scarto fra le medie dei blocchi (tabella della sezione 6)': () => {
      /* mediana su partenze a 10^-10 l'una dall'altra: un'orbita caotica sola dipende dagli arrotondamenti di chi calcola */
      const tipico = (sys, p, s, bl, n) => Array.from({ length: n }, (_, j) => { const q = s.slice(); q[0] += j * 1e-10; return scarto(sys, p, q, bl); }).sort((a, b) => a - b)[n >> 1], fra = (v, a, b, m) => assert(v >= a && v <= b, m + ': ' + v);
      for (const [sys, p, s, a, b, c, d] of [['henon', 1.4, [0, 0], 0.5, 0.8, 0.15, 0.25], ['lorenz', 28, [0.1, 0.1, 0.1], 3.3, 4.2, 1, 1.4], ['standard', 1.1, [0.3, 0.3], 4, 10, 4, 7.2], ['hh', 0.125, [-0.2, 0], 2.5, 4.5, 2, 3.7], ['hh', 0.125, [0.1, 0.1], 0.05, 0.15, 0, 0.05]]) { fra(tipico(sys, p, s, BL, 21), a, b, sys); fra(tipico(sys, p, s, 640, 5), c, d, sys + ' 640'); }
      fra(tipico('standard', 2.2, [0.3, 0.3], BL, 21), 1.3, 2.1, 'standard 2,2');
    },
    'Bidlack: dopo dodici passi la nuvola di Hénon copre l’attrattore, dopo cinque no': () => { const largo = n => { const x = []; for (let i = 0; i < 900; i++) { const r = Math.sqrt((i + 0.5) / 900), t = i * 2.399963; let s = [0.135 * r * Math.cos(t), 0.042 * r * Math.sin(t)]; for (let k = 0; k < n; k++) s = M.henon(s, 1.4, 0.3); x.push(s[0]); } return Math.max(...x) - Math.min(...x); }; assert(largo(12) > 2.5); assert(largo(5) < 1.5); },
    'Bidlack: la stessa formula con le somme in un altro ordine (PGE)': () => { let x = 0.1, y = 0.1, s = [0.1, 0.1], k = 0; do { [x, y] = [1 - 1.4 * x * x + y, 0.3 * x]; s = M.henon(s, 1.4, 0.3); k++; } while (Math.abs(x - s[0]) <= 0.1); assert.equal(k, 78); }
  };
};
