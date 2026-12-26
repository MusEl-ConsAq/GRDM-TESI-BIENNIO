/* I numeri scritti in pagine/slater1998.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M, S }) => {
  const SR = 44100, DP = 2 * Math.PI, w = DP / SR, l = (k1, k2, n, f1, f2) => M.lyapunovFm({ f1: f1 || 440, f2: f2 || 300, k1, k2 }, n || 12000), giro = v => v - DP * Math.round(v / DP);
  /* distanza fra due copie, campione per campione, come nella sezione 3 */
  const distanza = (k1, k2, e, n) => { let a = 0, b = 0, c = e, d = 0; const o = []; for (let i = 0; i <= n; i++) { o.push(Math.hypot(giro(a - c), giro(b - d))); [a, b, c, d] = [a - w * (k1 * Math.cos(b) + 440), b - w * (k2 * Math.cos(a) + 300), c - w * (k1 * Math.cos(d) + 440), d - w * (k2 * Math.cos(c) + 300)]; } return o; };
  const T = (t, q) => M.lyapunovFm({ f1: -4050 * t, f2: 800 * t + 200, k1: q * 1e4 * t, k2: q * 2e4 * t }, 20000), quota = (a, b, q) => { let c = 0, n = 0; for (let t = a; t <= b; t += 0.002) { n++; if (T(t, q) > 0.005) c++; } return c / n; };
  return {
    'Slater: esponenti scritti nella pagina': () => {
      vicino(l(14000, 15000), 0.339, 0.005); vicino(Math.exp(0.339), 1.40, 0.005); vicino(Math.LN2 / 0.339, 2, 0.1);
      for (const [a, b] of [[0, 0], [1200, 0], [4500, 4500]]) vicino(l(a, b), 0, 0.002); vicino(l(14000, 0, 12000, 440, 20), 0, 0.002);
      assert(l(10800, 11600) < 0); vicino(l(10400, 10400), -0.1, 0.01); assert(l(14000, 10000) < 0.005 && l(14000, 12000) > 0.2);
    },
    'Slater: con un cavo il sinistro sta a f1 e f1 ± n f2; con due va a 2547 giri al secondo': () => {
      const g = M.fmCaotica(() => ({ f1: 440, f2: 300, k1: 4500, k2: 4500 }), 4 * SR); let a = 0, b = 0; for (let i = 0; i < 4 * SR; i++) { a += (440 + 4500 * g[1][i]) / SR; b += (300 + 4500 * g[0][i]) / SR; } vicino(a / 4, 2547, 1); vicino(b / 4, 0, 1);
      const s = S.spettroMedio(M.fmCaotica(() => ({ f1: 440, f2: 300, k1: 1200, k2: 0 }), 4 * SR)[0], 16384), leciti = []; for (let n = -20; n <= 20; n++) leciti.push(Math.abs(440 + n * 300)); let max = 0; s.forEach((v, k) => { const f = k * SR / 16384; if (f < 5000 && !leciti.some(x => Math.abs(x - f) < 15)) max = Math.max(max, v); }); assert(max < 1e-2, 'fuori dalle righe: ' + max);
    },
    'Slater: due partenze, campioni 43 e 56, e lo scarto che si spegne': () => { assert.equal(distanza(14000, 15000, 1e-6, 300).findIndex(v => v > 1), 43); assert.equal(distanza(14000, 15000, 1e-8, 300).findIndex(v => v > 1), 56); assert(distanza(10400, 10400, 1e-4, 300)[300] < 1e-11); const o = distanza(4500, 4500, 1e-6, 300); assert(Math.max(...o) < 1e-4 && o[300] > 1e-7); },
    'Slater: la mappa': () => {
      let c = 0; for (let i = 0; i < 72; i++) for (let j = 0; j < 72; j++) if (l(24000 * (i + 0.5) / 72, 24000 * (j + 0.5) / 72, 900) > 0.015) c++; vicino(c / 5184, 0.3, 0.03);
      vicino(l(12830, 19500), -0.15, 0.01); assert(l(13500, 19500) > 0.1); let v = 0, n = 0; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x || y) { n++; if (l(12830 + x * 333, 19500 + y * 333, 900) > 0.015) v++; } assert(v / n > 0.8, 'isola: ' + v + ' su ' + n);
      assert(l(10720, 11600, 40000) > 0.05 && l(10730, 11600, 40000) < -0.05); assert(l(21500, 15000) > 0.4 && l(22500, 15000) < 0);
    },
    'Slater: la soglia segue la frequenza di campionamento': () => { const primo = sr => { const c = 44100 / sr; for (let k = 2000; ; k += 250) if (l(k * c, k * c, 20000, 440 * c, 300 * c) > 0.01) return k; }; vicino(primo(44100), 10000, 250); vicino(primo(88200), 20000, 500); },
    'Slater: la corsa in T': () => { assert(T(0.768, 1) < 0.005 && T(0.769, 1) > 0.1); vicino(quota(0.769, 1.4, 1), 0.9, 0.02); assert.equal(quota(0.468, 0.625, 1), 0); vicino(quota(0.468, 0.625, 2), 0.9, 0.03); assert.equal(quota(0.468, 0.625, SR / DP), 1); },
    'Slater: Ueda, raddoppiare l’ingresso': () => { const max = (k, B, e) => { const u = M.ueda(k, B, e, i => Math.cos(DP * 110 / SR * i), 4 * SR, DP * 110 / SR).x; let m = 0; for (let i = 2 * SR; i < u.length; i++) m = Math.max(m, Math.abs(u[i])); return m; }; vicino(max(0.1, 0.25, 3), 0.26, 0.005); vicino(max(0.1, 0.5, 3), 1.39, 0.006); vicino(max(0.05, 3.5, 1), 70, 0.1); vicino(max(0.05, 7, 1), 140, 0.1); },
    'Slater: i cicli della logistica': () => { for (const [a, p] of [[3.2, 2], [3.5, 4], [3.55, 8], [3.83, 3]]) assert.equal(M.periodo(M.logistica, a, 0.4, 64, 60000), p); assert.equal(M.periodo(M.logistica, 3.9, 0.4, 64, 60000), 0); },
    'Slater: la mappa per PGE, pezzi scelti dal motore a r = 0,05 e 0,25': () => {
      const fr = v => v - Math.floor(v), pezzi = r => { let x = 0.1, y = 0.1; const o = []; for (let i = 0; i <= 600; i++) { if (i > 300) o.push(Math.floor(100 * x)); [x, y] = [fr(x + 0.11 - r * Math.cos(DP * y)), fr(y + 0.07 - r * Math.cos(DP * x))]; } return o; };
      /* le sequenze di confronto sono i grani di PGE, main b12a30b, density 10 */
      const a = pezzi(0.05), b = pezzi(0.25), c = pezzi(0.5); assert.deepEqual(a.slice(0, 12), [10, 21, 33, 47, 63, 78, 92, 4, 15, 25, 34, 41]); assert.deepEqual(b.slice(0, 6), [26, 61, 96, 98, 26, 61]); assert.equal(new Set(b).size, 4); assert(new Set(a).size > 90 && new Set(c).size > 90);
    }
  };
};
