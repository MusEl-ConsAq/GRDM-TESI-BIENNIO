/* I numeri scritti in pagine/discipio-tisato1993.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M, S }) => {
  const L = M.logistica, esp = u => 50 * Math.pow(100, u);
  /* la sequenza con il coefficiente che si muove in N grani: il primo grano legge x0, come nella pagina */
  const corsa = (a0, a1, x0, N) => { const o = []; let x = x0; for (let k = 0; k < N; k++) { o.push(x); x = L(x, a0 + (a1 - a0) * k / (N - 1)); } return o; };
  return {
    'Di Scipio e Tisato: file, inviluppo e altezze': () => {
      vicino(esp(0.5), 500, 1e-9); assert.equal(50 + 4950 * 0.5, 2525); vicino(esp(0.35), 250, 1.5); vicino(esp(0.35) * 0.005, 1.25, 0.05); vicino(Math.sqrt(300), 17, 0.5);
      const c = M.orbita(L, 0.1, 3.5, 4, 6000).sort(); [291, 502, 2253, 2812].forEach((h, i) => vicino(esp(c[i]), h, 0.6));
      assert.equal(new Set(c.map(v => Math.floor(8 * v))).size, 3);
    },
    'Di Scipio e Tisato: LOGISTIC 3,5, VERHLUST 2,5 e MAY 1,3125 fanno lo stesso giro': () => {
      const giro = (f, a, y) => M.orbita(f, 0.1, a, 4, 6000).map(y).sort(), A = giro(L, 3.5, x => x), B = giro(M.verhulst, 2.5, x => x * 2.5 / 3.5), C = giro(M.may, 1.3125, x => x * (3.5 / 4 - 0.5) + 0.5);
      A.forEach((v, i) => { vicino(B[i], v, 1e-6); vicino(C[i], v, 1e-6); });
    },
    'Di Scipio e Tisato: la cubic di PGE è DISCUBIC con r = a - 1, riscalata e con il segno alternato': () => { const a = 3.6, c = Math.sqrt((a - 1) / a); let x = 0.1, y = x / c; for (let i = 1; i <= 20; i++) { x = M.discubic(x, a); y = (a - 1) * y * (1 - y * y); vicino(x, c * y * (i % 2 ? -1 : 1), 1e-8); } },
    'Di Scipio e Tisato: il tratto da 3,747 a 3,789': () => {
      for (const [a, p] of [[3.7383, 5], [3.7409, 5], [3.742, 10], [3.7743, 7]]) assert.equal(M.periodo(L, a, 0.1, 64, 20000), p, 'a = ' + a); assert.equal(M.periodo(L, 3.747, 0.1, 64, 20000), 0);
      const s = corsa(3.747, 3.789, 0.1, 1000), lontani = s.slice(0, 43).filter((v, i) => Math.abs(s[i + 5] - v) > 0.06).length; assert(lontani <= 3, 'passi lontani: ' + lontani); assert(s.slice(43, 73).filter((v, i) => Math.abs(s[i + 48] - v) > 0.06).length > 15);
      const u = s.map(v => Math.floor(8 * v)); assert.equal(u.filter(k => k === 0).length, 1); assert.equal(u[0], 0); assert.equal(new Set(u).size, 8);
    },
    'Di Scipio e Tisato: a 3,9 dopo un punto alto ne viene uno basso': () => { const s = M.orbita(L, 0.1, 3.9, 20000, 100); s.forEach((v, i) => { if (v > 0.93 && i + 1 < s.length) assert(s[i + 1] < 0.26); }); },
    'Di Scipio e Tisato: da 2,9 a 4 l’orbita si stacca tardi dal punto fisso': () => { const s = corsa(2.9, 4, 0.1, 1000), k = s.findIndex((v, i) => i > 60 && Math.abs(s[i + 1] - v) > 0.01); assert(2.9 + 1.1 * k / 999 > 3.05, 'si stacca a ' + (2.9 + 1.1 * k / 999)); },
    'Di Scipio e Tisato: la figura 2 supera i 40 secondi oltre i 3500 grani circa': () => { const media = ((0 + 10) / 2 + (5 + 30) / 2) / 2; vicino(40000 / media, 3500, 80); },
    'Di Scipio e Tisato: nell’esempio per PGE restano 1499 grani su 1500': () => { const n = Array.from({ length: 1500 }, (_, i) => i * 0.02); assert(n[1499] < 30); vicino(n[1499] + 0.04, 30.02, 1e-9); assert.equal(n.filter(t => t + 0.04 <= 30 + 1e-9).length, 1499); },
    'Di Scipio e Tisato: granulando di nuovo restano pochi picchi (1%, 14%, 55%)': () => {
      const N = 1000, T = 40, mix = (a, b, z) => a + (b - a) * z; let src = new Float32Array(15 * S.SR), ph = 0; for (let i = 0; i < src.length; i++) { ph += 2 * Math.PI * esp(i / src.length) / S.SR; src[i] = Math.sin(ph); }
      const giro = src => {
        const rn = S.caso(1993), g = [], D = Math.round(src.length / S.SR * 100) / 100, D3 = Math.round(src.length / S.SR / 3 * 100) / 100; let t = 0, x = 0.1;
        const fascia = (a0, a1, b0, b1, z) => { const lo = mix(a0, a1, z), hi = mix(b0, b1, z); return Math.min(hi, Math.max(lo, (lo + hi) / 2 + S.gauss(rn) * (hi - lo) / 6)); };
        for (let k = 0; k < N && t < T; k++) { const z = k / (N - 1), pos = Math.min(src.length / S.SR, mix(D3, D, z)) * x; x = L(x, 2.8); const dur = fascia(10, 10, 200, 200, z) / 1000, amp = fascia(0.1, 0.5, 1, 1.7, z), inv = rn() > 0.5, fase = rn() > 0.5 ? -1 : 1; g.push({ t, pos, dur, amp, inv, fase }); t += Math.max(0.0005, fascia(0, 5, 10, 30, z) / 1000); }
        return S.rifinisci([S.grani(src, g, g.reduce((m, a) => Math.max(m, a.t + a.dur), 0) + 0.05, 4)])[0];
      };
      const quieto = b => { const o = []; for (let i = 0; i < 100; i++) { const a = Math.floor(i * b.length / 100), z = Math.floor((i + 1) * b.length / 100); let s = 0; for (let j = a; j < z; j++) s += b[j] * b[j]; o.push(Math.sqrt(s / (z - a))); } const m = Math.max(...o); return o.filter(v => v / m < 0.25).length; };
      for (const atteso of [1, 14, 55]) { src = giro(src); assert.equal(quieto(src), atteso); }
    }
  };
};
