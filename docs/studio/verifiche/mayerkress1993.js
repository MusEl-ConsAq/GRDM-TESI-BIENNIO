/* I numeri scritti in pagine/mayerkress1993.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M, S }) => {
  const SR = 44100, K = M.CH, giu = [-0.1, 0, 0], su = [0.1, 0, 0];
  const massimi = x => { const p = []; for (let i = 1; i < x.length - 1; i++) if (x[i] > x[i - 1] && x[i] >= x[i + 1]) p.push(i); return p; };
  /* come ciclo() nella pagina: giri per ciclo (0 = caos, null = fermo), altezza, giri al secondo, massimi */
  const ciclo = (R, via) => {
    const x = M.chua(R, SR, via, 20000).v1, pk = massimi(x); if (Math.max(...x.subarray(0, 3000)) - Math.min(...x.subarray(0, 3000)) < 0.02) return { p: null, v: x[SR - 1] };
    const giri = SR * (pk.length - 1) / (pk[pk.length - 1] - pk[0]);
    for (let p = 1; p <= 20; p++) if (pk.every((k, i) => i + p >= pk.length || Math.abs(x[pk[i + p]] - x[k]) <= 0.02)) return { p, f: giri / p, giri, m: pk.slice(0, p).map(i => x[i]) };
    return { p: 0, giri };
  };
  const incroci = R => { const f = v => -v / (R + K.R0) - M.chuaG(v), o = []; for (let v = -9.4963; v < 3.5; v += 1e-3) if (f(v) * f(v + 1e-3) < 0) o.push(v); return o; };
  const lento = (R, v) => { /* crescita e frequenza vicino a un punto fermo, misurate lasciando partire l'orbita da lì accanto */ const v2 = v * K.R0 / (R + K.R0), x = M.chua(R, 4000, [v + 0.02, v2, -v / (R + K.R0)], 0).v1, p = massimi(x).slice(3, 12); return { hz: SR * (p.length - 1) / (p[p.length - 1] - p[0]), k: Math.pow((x[p[p.length - 1]] - v) / (x[p[0]] - v), 1 / (p.length - 1)) }; };
  return {
    'Mayer-Kress: il resistore e i punti fermi': () => {
      const I = incroci(1925); assert.equal(I.length, 3); vicino(I[0], -3.58, 0.01); vicino(I[2], 1.24, 0.01);
      vicino(lento(1925, -3.5806).k, 1.24, 0.02, 'crescita a ogni giro'); assert(lento(2042, incroci(2042)[0]).k > 1); assert(lento(2048, incroci(2048)[0]).k < 1);
      assert.equal(ciclo(1925, [0, 0, 0]).p, null);
    },
    'Mayer-Kress: il fagotto a 1925 ohm': () => {
      const c = ciclo(1925, giu), m = [...c.m].sort((a, b) => a - b); assert.equal(c.p, 5); vicino(c.f, 110.5, 0.1); vicino(1000 / c.f, 9.05, 0.01); [-2.17, -1.85, -1.44, -0.78, 1.55].forEach((v, i) => vicino(m[i], v, 0.012));
      [1.41, 1.73, 2.14].forEach((d, i) => vicino(m[i] + 3.58, d, 0.012)); const x = M.chua(1925, 2646, giu, 0).v1, pk = massimi(x).filter(i => i > 0.027 * SR).map(i => x[i]); for (let i = 0; i + 5 < pk.length; i++) vicino(pk[i + 5], pk[i], 0.04, 'a regime entro 30 ms');
      const s = S.spettroMedio(S.senzaContinua(M.chua(1925, 4 * SR, giu, 20000).v1), 16384); let k = 1; s.forEach((v, i) => { if (v > s[k]) k = i; }); vicino(k * SR / 16384, 552, 3);
    },
    'Mayer-Kress: partenze e attrattori': () => {
      assert.equal(ciclo(1925, [-6, -1, 0]).p, 5); vicino(ciclo(1925, [4, -4, 0]).f, 614, 1); vicino(ciclo(2030, giu).f, 285, 1); vicino(ciclo(2030, su).f, 591, 1); vicino(ciclo(2090, giu).v, -5.71, 0.01); vicino(ciclo(2090, su).v, 1.97, 0.01); assert(ciclo(2058, [4, -4, 0]).p === 1);
      for (const R of [1850, 1925, 1985]) assert.equal(ciclo(R, su).p, ciclo(R, giu).p);
    },
    'Mayer-Kress: raddoppi e finestre': () => {
      for (const [R, p, f] of [[2040, 1, 574], [2030, 2, 285], [2026, 4, 142], [1831, 4], [1830, 8]]) { const c = ciclo(R, giu); assert.equal(c.p, p, R + ' ohm'); if (f) vicino(c.f, f, 1); }
      assert.equal(ciclo(2036, giu).p, 1); assert.equal(ciclo(2034, giu).p, 2); for (const R of [2023, 2015, 1985, 1850]) assert.equal(ciclo(R, giu).p, 0); vicino(ciclo(2015, giu).giri, 562, 1.5);
    },
    'Mayer-Kress: la tabella del fagotto': () => {
      const c = [1832.5, 1874.5, 1903, 1925, 1947, 1967.5].map(R => ciclo(R, giu)); c.forEach((x, i) => { assert.equal(x.p, i + 2); assert(x.giri > 523 && x.giri < 560); }); vicino(c[0].giri, 524, 1); vicino(c[5].giri, 559, 1);
      [1695, 1712, 1737, 1757, 1773, 1788].forEach((R, i) => { const k = [1832.5, 1874.5, 1903, 1925, 1947, 1967.5][i] / R; assert(k > 1.08 && k < 1.105); });
      vicino(12 - 12 * Math.log2(243 / 132), 1.5, 0.1); vicino(12 * Math.log2(243 / 108), 14, 0.1);
    },
    'Mayer-Kress: la proiezione': () => {
      const d = M.chua(1925, 4 * SR, giu, 20000), n = d.v1.length, nor = v => { let m = 0, e = 0; for (const x of v) m += x / n; for (const x of v) e += (x - m) ** 2 / n; return v.map(x => (x - m) / Math.sqrt(e)); }, a = nor(d.v1), b = nor(d.i3);
      const mis = g => { const c = Math.cos(g * Math.PI / 180), z = Math.sin(g * Math.PI / 180), s = S.spettroMedio(a.map((v, i) => c * v + z * b[i]), 16384); let t = 0, h = 0, f = 0, m = 0; s.forEach((v, k) => { const w = k * SR / 16384; t += v * v; if (w > 1500) h += v * v; if (Math.abs(w - 110.5) < 12) f = Math.max(f, v); m = Math.max(m, v); }); return { alto: 10 * Math.log10(h / t), prima: 20 * Math.log10(m / f) }; };
      vicino(mis(0).alto - mis(90).alto, 20, 1); vicino(mis(30).prima, 5, 0.6); vicino(mis(60).prima, 33, 1.5);
    },
    'Mayer-Kress: la resistenza mossa a 300 Hz': () => {
      const x = M.chua(t => 2150 + 400 * (t / 2) * Math.sin(2 * Math.PI * 300 * t), 2 * SR, giu, 2000).v1, basse = t => { const s = S.spettro(S.senzaContinua(x.slice(t * SR, t * SR + 8192)), 0, 8192); let g = 0, m = 0; for (let k = 4; k < 19; k++) g = Math.max(g, s[k]); for (let k = 50; k < 62; k++) m = Math.max(m, s[k]); return g / m; };
      for (const t of [0.4, 0.8, 1.2, 1.4]) assert(basse(t) < 0.02, 't = ' + t); assert(basse(1.75) > 0.5);
    },
    'Hénon: y è 0,3 volte la x del passo prima': () => { let s = [0.1, 0.1]; for (let i = 0; i < 50; i++) { const p = s[0]; s = [1 - 1.4 * s[0] * s[0] + s[1], 0.3 * s[0]]; vicino(s[1], 0.3 * p, 1e-12); } }
  };
};
