/* I numeri scritti in pagine/schwarz2006.html: corpus di prova, unità da 100 ms, bersaglio di prova. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M, C }) => {
  let D = null; const prova = () => D || (D = (() => {
    const K = C.analizza(C.finto().b, 0.1), fra = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), [c0, c1] = K.rc, [l0, l1] = K.rl;
    /* lo stesso bersaglio della pagina: diProva() e bersaglio() con 80 passi */
    const tr = fra(0, 1, 60).map(t => [c0 + (c1 - c0) * (0.15 + 0.7 * t), l0 + (l1 - l0) * (0.55 + 0.35 * Math.sin(5 * t))]), L = [0]; for (let i = 1; i < tr.length; i++) L.push(L[i - 1] + Math.hypot((tr[i][0] - tr[i - 1][0]) / K.cs, (tr[i][1] - tr[i - 1][1]) / K.ls) + 1e-6);
    const T = fra(0, 1, 79).map(u => { const s = u * L[60]; let i = 1; while (i < 60 && L[i] < s) i++; const f = (s - L[i - 1]) / (L[i] - L[i - 1]); return { c: tr[i - 1][0] + (tr[i][0] - tr[i - 1][0]) * f, l: tr[i - 1][1] + (tr[i][1] - tr[i - 1][1]) * f }; });
    const ord = K.U.map(u => u.i).sort((a, b) => K.U[a].c - K.U[b].c), loc = C.locale(K, T, 1, 1, 0);
    return { K, T, ord, loc };
  })());
  const hz = c => 50 * Math.pow(2, c), media = (K, T, s) => { const c = C.costo(K, T, s, 1, 1, 1); return [c.bersaglio / s.length, c.giunte / (s.length - 1), s.filter((u, j) => j && u === s[j - 1] + 1).length, new Set(s).size]; };
  const uguali = (a, b, t) => a.forEach((v, i) => vicino(v, b[i], t, 'valore ' + i));
  return {
    'Schwarz: il corpus di prova e gli scarti tipici': () => { const { K } = prova(); assert.equal(K.U.length, 320); vicino(K.cs, 1.9, 0.05); vicino(K.ls, 5.4, 0.05); vicino(1024 / 44.1, 23, 0.3); assert.equal(Math.round(79 * 320 * 320 / 1e6), 8); },
    'Schwarz: chi vince ai passi 12 e 76': () => {
      const { K, T, loc } = prova(), vince = (p, wg, wl = 1) => { const A = K.U[loc[p - 2]], V = K.U.map(u => ({ i: u.i, t: C.dT(K, u, T[p - 1], 1, wl) })).sort((a, b) => a.t - b.t).slice(0, 5); if (!V.some(x => x.i === A.i + 1)) V.push({ i: A.i + 1, t: C.dT(K, K.U[A.i + 1], T[p - 1], 1, wl) }); return V.reduce((a, b) => b.t + wg * C.dC(K, A, K.U[b.i]) < a.t + wg * C.dC(K, A, K.U[a.i]) ? b : a).i + 1; };
      assert.equal(loc[10] + 1, 290); assert.deepEqual([0, 1, 10].map(g => vince(12, g)), [300, 289, 291]); const d = n => C.dT(K, K.U[n - 1], T[11], 1, 1); assert(d(291) > 2 * d(300)); assert(d(290) < 1.15 * d(300));
      assert.equal(vince(12, 0, 0), 295); vicino(T[11].l - K.U[294].l, 6, 0.3); assert.equal(loc[74] + 1, 56); assert.equal(vince(76, 0), 313); vicino(hz(K.U[55].cf), 224, 1); vicino(hz(K.U[312].ci), 7100, 60);
    },
    'Schwarz: locale, globale, peso 10 e divieto': () => {
      const { K, T, loc } = prova(); uguali(media(K, T, loc), [0.023, 0.203, 0, 35], 5e-4); uguali(media(K, T, C.viterbi(K, T, 1, 1, 1)), [0.034, 0.037, 12, 36], 5e-4); assert.equal(media(K, T, C.viterbi(K, T, 1, 1, 10))[2], 31);
      assert.equal(loc.filter((u, j) => j && u === loc[j - 1]).length, 45); assert.equal(new Set(C.locale(K, T, 1, 1, 10)).size, 80);
    },
    'Schwarz: le unità scelte dalle mappe': () => {
      const { K } = prova(), posti = (r, n) => M.orbita(M.logistica, 0.3, r, n, 300).map(x => Math.min(319, Math.floor(320 * x))), q = (r, n) => new Set(posti(r, n)).size;
      assert.equal(q(3.5, 120), 4); assert.equal(q(3.9, 120), 91); assert.equal(q(3.9, 10000), 282); assert.equal(q(4, 10000), 320); assert.deepEqual(posti(3.9, 4).map(i => i + 1), [168, 312, 33, 115]); assert(posti(3.6, 120).every((v, i, a) => !i || (v > 200) !== (a[i - 1] > 200)));
      let s = [0.1, 0.1]; for (let i = 0; i < 300; i++) s = M.henon(s, 1.4, 0.3); const via = []; for (let i = 0; i < 120; i++) { s = M.henon(s, 1.4, 0.3); via.push({ c: K.rc[0] + (K.rc[1] - K.rc[0]) * (s[0] + 1.3) / 2.6, l: K.rl[0] + (K.rl[1] - K.rl[0]) * (s[1] + 0.39) / 0.78 }); } assert.equal(new Set(C.locale(K, via, 1, 1, 0)).size, 42);
      s = [0.3, 0.3]; for (let i = 0; i < 120; i++) { s = M.standard(s, 1.1); const l = K.rl[0] + (K.rl[1] - K.rl[0]) * s[0] / (2 * Math.PI); assert(l > -14 || l < -20, 'livello ' + l); } assert.equal(K.U.filter(u => u.l < -14 && u.l > -20).length, 95);
    }
  };
};
