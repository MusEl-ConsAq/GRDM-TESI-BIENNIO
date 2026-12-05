/* Sintesi concatenativa in piccolo (Schwarz 2006, sezione 1.2): unità, descrittori, distanze, selezione.
   Usato da pagine/schwarz2006.html e controllato da ../verifica.js */
const Corpus = (() => {
  const S = typeof Suono !== 'undefined' ? Suono : require('./suono.js'), SR = S.SR;
  /* un corpus di prova: 40 frasi da 8 unità, in cinque famiglie di suoni; dentro la frase le unità sono davvero consecutive */
  function finto(seme) {
    const rn = S.caso(seme || 11), U = 0.1, F = 8, frasi = 40, n = Math.round(U * F * SR), o = new Float32Array(frasi * n);
    for (let q = 0; q < frasi; q++) {
      const tipo = q % 5, f0 = 80 * Math.pow(2, 4.5 * rn()), f1 = f0 * Math.pow(2, (rn() - 0.5) * 1.5), a0 = 0.15 + 0.8 * rn(), a1 = 0.15 + 0.8 * rn(), br = rn(); let ph = 0, lp = 0, bp = 0;
      for (let i = 0; i < n; i++) {
        const u = i / n, f = f0 * Math.pow(f1 / f0, u), a = a0 + (a1 - a0) * u; ph += 2 * Math.PI * f / SR; let v;
        if (tipo === 0) v = Math.sin(ph);
        else if (tipo === 1) { v = 0; for (let k = 1; k <= 12 && k * f < 15000; k++) v += Math.sin(k * ph) * Math.pow(0.35 + 0.55 * br, k - 1); v *= 0.6; }
        else if (tipo === 2) v = Math.sin(ph + (1 + 6 * br) * (1 - u) * Math.sin(1.41 * ph));
        else { const z = rn() * 2 - 1, w = Math.min(1.2, 2 * Math.PI * f * (tipo === 3 ? 2 : 8) / SR); lp += w * (z - lp - 0.25 * bp); bp += w * lp; v = tipo === 3 ? bp * 1.2 : lp * 1.3; }
        o[q * n + i] = a * v * 0.7 * Math.min(1, i / 200, (n - i) / 200);
      }
    }
    return { b: o, unita: U, tipi: ['sinusoidi', 'suoni armonici', 'FM', 'rumori scuri', 'rumori chiari'], tipo: i => Math.floor(i / F) % 5 };
  }
  /* segmentazione uniforme; ogni unità ha due descrittori (medie): c = centroide in ottave sopra 50 Hz, l = livello in dB;
     e gli stessi valori sul primo e sull'ultimo pezzo, che servono a giudicare la giunta */
  function analizza(b, durata) {
    const n = Math.round(durata * SR), N = Math.floor(b.length / n), U = [], k = Math.min(1024, n), liv = (d, m) => { let e = 1e-9; for (let i = d; i < d + m; i++) e += b[i] * b[i]; return Math.max(-60, 10 * Math.log10(e / m)); }, cen = (d, m) => Math.log2(Math.max(50, S.centroide(b, d, m)) / 50);
    for (let i = 0; i < N; i++) { const d = i * n; U.push({ i, d, n, c: cen(d, n), l: liv(d, n), ci: cen(d, k), li: liv(d, k), cf: cen(d + n - k, k), lf: liv(d + n - k, k) }); }
    const st = f => { const m = U.reduce((a, u) => a + f(u), 0) / N; return [m, Math.sqrt(U.reduce((a, u) => a + (f(u) - m) ** 2, 0) / N) || 1]; }, [cm, cs] = st(u => u.c), [lm, ls] = st(u => u.l);
    const ext = f => U.reduce(([a, z], u) => [Math.min(a, f(u)), Math.max(z, f(u))], [Infinity, -Infinity]);
    return { U, cs, ls, cm, lm, rc: ext(u => u.c), rl: ext(u => u.l) };
  }
  /* (1) distanza dal bersaglio: differenze normalizzate sulla deviazione standard, pesate */
  const dT = (K, u, t, wc, wl) => wc * ((u.c - t.c) / K.cs) ** 2 + wl * ((u.l - t.l) / K.ls) ** 2;
  /* (3) distanza di concatenazione: salto alla giunta; zero se le unità erano già consecutive */
  const dC = (K, a, b) => b.i === a.i + 1 ? 0 : ((b.ci - a.cf) / K.cs) ** 2 + ((b.li - a.lf) / K.ls) ** 2;
  /* selezione locale: per ogni bersaglio l'unità più vicina, senza guardare il contesto; divieto = non ripetere le ultime m */
  function locale(K, T, wc, wl, divieto) { const o = []; for (const t of T) { let m = Infinity, q = 0; for (const u of K.U) { if (divieto && o.slice(-divieto).includes(u.i)) continue; const d = dT(K, u, t, wc, wl); if (d < m) { m = d; q = u.i; } } o.push(q); } return o; }
  /* selezione globale (Viterbi): il cammino con la somma minima di distanza dal bersaglio e distanza di concatenazione.
     max = quante candidate tenere per ogni bersaglio, le più vicine; senza, si provano tutte */
  function viterbi(K, T, wc, wl, wg, max) {
    const cand = T.map(t => { const d = K.U.map(u => [dT(K, u, t, wc, wl), u.i]); if (max && max < d.length) { d.sort((a, b) => a[0] - b[0]); d.length = max; } return d; }); let c = cand[0].map(a => a[0]); const P = [];
    for (let j = 1; j < T.length; j++) { const A = cand[j - 1], B = cand[j], n = new Float64Array(B.length), p = new Int32Array(B.length); for (let b = 0; b < B.length; b++) { let m = Infinity, q = 0; const u = K.U[B[b][1]]; for (let a = 0; a < A.length; a++) { const d = c[a] + wg * dC(K, K.U[A[a][1]], u); if (d < m) { m = d; q = a; } } n[b] = m + B[b][0]; p[b] = q; } P.push(p); c = n; }
    let k = 0; for (let i = 1; i < c.length; i++) if (c[i] < c[k]) k = i; const o = [cand[T.length - 1][k][1]]; for (let j = P.length - 1; j >= 0; j--) { k = P[j][k]; o.unshift(cand[j][k][1]); } return o;
  }
  const costo = (K, T, s, wc, wl, wg) => { let t = 0, g = 0; s.forEach((u, j) => { t += dT(K, K.U[u], T[j], wc, wl); if (j) g += wg * dC(K, K.U[s[j - 1]], K.U[u]); }); return { bersaglio: t, giunte: g, totale: t + g }; };
  /* mette in fila le unità scelte con una dissolvenza incrociata di x secondi */
  function concatena(b, K, s, x) { if (!s.length) return new Float32Array(1); const n = K.U[0].n, X = Math.min(n >> 1, Math.round((x === undefined ? 0.01 : x) * SR)), o = new Float32Array(s.length * n + X); s.forEach((u, j) => { const d = K.U[u].d, z = j * n; for (let i = 0; i < n + X; i++) { const v = d + i < b.length ? b[d + i] : 0; o[z + i] += v * (i < X ? i / X : i >= n ? (n + X - i) / X : 1); } }); return o; }
  return { finto, analizza, dT, dC, locale, viterbi, costo, concatena };
})();
if (typeof module !== 'undefined') module.exports = Corpus;
