/* I numeri scritti in pagine/discipio2002.html. Si lancia con: node docs/studio/verifica.js
   Il suono si rifà qui come lo fa la pagina: orbita di partenza, deriva, filtro, copia con le fasi a caso. */
module.exports = ({ assert, vicino, M, S }) => {
  const SR = S.SR, N = 262144, PI = Math.PI, iter = (x, r, n) => M.itera(M.seno, x, r, n), piega = v => { v = Math.abs(v) % 2; return v > 1 ? 2 - v : v; };
  const LARGA = [[0, 1], [2, 4]], CAOS = [[0, 1], [3.8, 4]];
  const cerchio = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(2 * PI * i / n)), PARTENZA = cerchio(60, t => [0.62 + 0.28 * Math.cos(t), 0.72 + 0.2 * Math.sin(t) + 0.04 * Math.sin(3 * t)]), PICCOLA = cerchio(40, t => [0.62 + 0.03 * Math.cos(t), 0.72 + 0.03 * Math.sin(t)]);
  function tabella(orb) { const P = orb.concat([orb[0]]), L = [0], K = 4096, u = [], v = []; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) + 1e-9); let j = 1; for (let i = 0; i <= K; i++) { const s = L[L.length - 1] * i / K; while (j < L.length - 1 && L[j] < s) j++; const f = (s - L[j - 1]) / (L[j] - L[j - 1]); u.push(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * f); v.push(P[j - 1][1] + (P[j][1] - P[j - 1][1]) * f); } return { u, v, K }; }
  function suono({ n, zona = LARGA, giri = 3, der = 40, taglio, orb = PARTENZA }) {
    const [X, R] = zona, T = tabella(orb), d = der / 100 * 0.2, o = new Float32Array(N); let ph = 0;
    for (let i = 0; i < N; i++) {
      const t = i / SR, f = ph % 1 * T.K, k = Math.floor(f), a = f - k; ph += giri / SR; let u = T.u[k] * (1 - a) + T.u[k + 1] * a, v = T.v[k] * (1 - a) + T.v[k + 1] * a;
      if (d) { u = piega(u + d * Math.sin(2 * PI * 0.131 * t) + d * 0.5 * Math.sin(2 * PI * 0.317 * t)); v = piega(v + d * Math.sin(2 * PI * 0.093 * t + 1) + d * 0.5 * Math.sin(2 * PI * 0.271 * t)); }
      o[i] = iter(X[0] + (X[1] - X[0]) * u, R[0] + (R[1] - R[0]) * v, n);
    }
    S.senzaContinua(o); if (taglio) S.filtro(o, 'pa', () => taglio); return S.rifinisci([o])[0];
  }
  function copia(b) {
    const re = Float64Array.from(b), im = new Float64Array(N), rn = S.caso(7); S.fft(re, im);
    for (let k = 1; k < N / 2; k++) { const m = Math.hypot(re[k], im[k]), p = 2 * PI * rn(); re[k] = m * Math.cos(p); im[k] = m * Math.sin(p); re[N - k] = re[k]; im[N - k] = -im[k]; }
    for (let k = 0; k < N; k++) im[k] = -im[k]; S.fft(re, im); return Float32Array.from(re, v => v / N);
  }
  /* scostamento del livello dalla sua media, finestre di 50 ms */
  function movimento(b) { const w = Math.round(0.05 * SR), l = []; for (let i = 0; i + w <= N; i += w) { let s = 0; for (let j = 0; j < w; j++) s += b[i + j] ** 2; l.push(10 * Math.log10(s / w + 1e-8)); } const v = l.slice(2, -2), m = v.reduce((a, x) => a + x, 0) / v.length; return Math.sqrt(v.reduce((a, x) => a + (x - m) ** 2, 0) / v.length); }
  const svolte = v => { let c = 0, u = 0; for (let k = 1; k < v.length; k++) { const d = v[k] - v[k - 1], g = Math.abs(d) < 1e-13 ? 0 : Math.sign(d); if (g && u && g !== u) c++; if (g) u = g; } return c; };
  return {
    'Di Scipio 2002: la curva del campione e due partenze vicine': () => {
      for (const [n, att] of [[1, 1], [4, 16], [7, 159]]) assert.equal(svolte(Array.from({ length: 50001 }, (_, i) => iter(i / 50000, 3.2, n))), att, 'n = ' + n);
      vicino(iter(0.3, 3.2, 7), -0.979, 5e-4); vicino(iter(0.31, 3.2, 7), -0.748, 5e-4);
    },
    'Di Scipio 2002: stesso spettro, livello diverso': () => {
      for (const [o, a, b] of [[{ n: 7 }, 2.0, 0.8], [{ n: 9, zona: CAOS, taglio: 2000 }, 5.4, 0.2]]) { const x = suono(o); vicino(movimento(x), a, 0.05); vicino(movimento(copia(x)), b, 0.05); }
      assert(movimento(suono({ n: 7, giri: 220, der: 0 })) < 0.05);
    },
    'Di Scipio 2002: l’orbita piccola è più grave': () => { const c = orb => S.centroide(suono({ n: 7, orb }), N >> 1, 8192); assert(c(PICCOLA) < 0.7 * c(PARTENZA), c(PICCOLA) + ' ' + c(PARTENZA)); },
    'Di Scipio 2002: la manopola': () => {
      const L = 32768, NP = 76, cen = b => { const m = S.spettroMedio(b, 4096); let a = 0, s = 0; for (let i = 1; i < m.length; i++) { a += m[i] * m[i] * i; s += m[i] * m[i]; } return s > 1e-12 ? Math.max(20, a / s * SR / 4096) : 20; };
      const curva = n => Array.from({ length: NP }, (_, k) => cen(S.senzaContinua(Float32Array.from({ length: L }, (_, i) => { const t = i / SR; return iter(0.1 + 0.8 * piega(piega(6 * t) + 0.3 * Math.sin(2 * PI * 0.7 * t)), 2.5 + 1.5 * k / (NP - 1), n); }))));
      const tre = curva(3); assert.equal(svolte(tre), 0); assert(Math.max(...tre) < 40); assert.equal(svolte(curva(12)), 25);
    },
    'Di Scipio 2002: dopo un valore alto la mappa scende, l’ordine a caso no': () => {
      const v = M.orbita(M.logistica, 0.3, 3.9, 120, 300), c = v.slice(), rn = S.caso(5); for (let i = 119; i > 0; i--) { const j = Math.floor(rn() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
      const dopo = w => Math.max(...w.slice(1).filter((_, i) => w[i] > 0.8)); assert(dopo(v) < 0.63); assert(dopo(c) > 0.9);
    }
  };
};
