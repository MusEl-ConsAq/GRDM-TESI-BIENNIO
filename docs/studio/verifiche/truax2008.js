/* I numeri scritti in pagine/truax2008.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, S }) => {
  const SR = S.SR, VOCI = ['key', 'pas', 'ucc', 'cam'], BANDE = [63, 125, 250, 500, 1000, 2000, 4000, 8000];
  /* la stessa misura della pagina: energia per ottava nel momento più forte */
  const bande = b => { const n = 8192; let m = -1, k0 = 0; for (let i = 0; i + n < b.length; i += n / 2) { let e = 0; for (let j = 0; j < n; j += 4) e += b[i + j] ** 2; if (e > m) { m = e; k0 = i; } } const s = S.spettro(b, k0, n); return BANDE.map(f => { let e = 0; for (let k = Math.ceil(f / Math.SQRT2 * n / SR); k < f * Math.SQRT2 * n / SR; k++) e += s[k] ** 2; return e; }); };
  return {
    'Truax 2008: a che livello di traffico ogni suono è coperto': () => {
      const st = S.strati(), E = {}; for (const k in st) E[k] = bande(st[k]); const liv = {}, dove = {};
      for (const k of VOCI) { const t = Math.max(...E[k]); let m = -Infinity; E[k].forEach((e, i) => { if (e < t / 1000) return; const d = 10 * Math.log10(e / (E.tra[i] * 9)); if (d > m) { m = d; dove[k] = BANDE[i]; } }); liv[k] = m; }
      /* il cursore va a passi di 1 dB: il primo valore a cui il suono è sotto la linea */
      assert.deepEqual(VOCI.map(k => Math.floor(liv[k]) + 1), [-16, -10, -13, -4]); assert.deepEqual(dove, { key: 125, pas: 63, ucc: 4000, cam: 500 });
      const a12 = k => liv[k] + 12; assert(a12('key') < 0 && a12('ucc') < 0 && a12('pas') > 0 && a12('cam') > 0);
      assert.equal(Math.max(...VOCI.map(k => E[k][BANDE.indexOf(dove[k])])), E.cam[BANDE.indexOf(dove.cam)]);
    },
    'Truax 2008: con dilatazione 1 i grani ricostruiscono la scena': () => {
      const src = S.scena(), d = 0.08, gr = []; for (let t = 0; t < 10 - d / 2; t += d / 4) gr.push({ t, pos: t, dur: d }); const o = S.grani(src, gr, 10, 2); let ab = 0, aa = 0, bb = 0; for (let i = SR; i < 9 * SR; i++) { ab += o[i] * src[i]; aa += o[i] ** 2; bb += src[i] ** 2; } assert(ab / Math.sqrt(aa * bb) > 0.9999);
    },
    'Truax 2008: quanti grani contengono un colpo, e per quanto tempo': () => {
      /* la frase calcolata della sezione 3, contata sui grani uno per uno (senza lo spostamento casuale) */
      for (const [dil, d] of [[1, 80], [2, 80], [5, 80], [10, 80], [10, 400], [30, 80]]) { const colpo = 5000, passo = d / 4, ist = []; for (let k = 0; k < 40000; k++) { const t = k * passo, x = colpo - t / dil; if (x > 1e-6 && x < d - 1e-6) ist.push(t + x); } const n = Math.ceil(4 * dil - 1e-9) - 1; assert.equal(ist.length, n, 'dil = ' + dil); vicino(Math.max(...ist) - Math.min(...ist), (n - 1) * passo * (1 - 1 / dil), 1e-6); }
    },
    'Truax 2008: con frammenti da 400 ms l’uccello finisce in coda': () => {
      const src = S.scena(), u = 0.4, cen = (b, da, e) => { const n = 4096; let a = 0, s = 0; for (let k = da; k + n <= da + e; k += n / 2) { const m = S.spettro(b, k, n); for (let i = 1; i < m.length; i++) { a += m[i] ** 2 * i; s += m[i] ** 2; } } return a / s * SR / n; }, U = Array.from({ length: 25 }, (_, i) => ({ i, c: cen(src, Math.round(i * u * SR), Math.round(u * SR)) })).sort((a, b) => a.c - b.c), canta = i => [1.5, 3.1, 5.2, 8.3].some(t => t < (i + 1) * u - 0.02 && t + 0.48 > i * u + 0.02);
      const con = U.filter(f => canta(f.i)).length; assert(U.slice(-con).every(f => canta(f.i)), U.slice(-8).map(f => f.i * u).join(' '));
    },
    'Truax 2008: la correlazione segue la quota di grani in comune': () => {
      const src = S.scena(), r = com => { const D = 8, rn = S.caso(88), A = [], B = [], d = 0.12; for (let t = 0; t < D - d; t += d / 12) { const g = () => ({ t: t + rn() * 0.01, pos: 2.45 + 1.2 * rn(), dur: d }), a = g(), b = g(), c = rn() * 100 < com; A.push(a); B.push(c ? a : b); } const a = S.grani(src, A, D, 2), b = S.grani(src, B, D, 2); let ab = 0, aa = 0, bb = 0; for (let i = 0; i < a.length; i++) { ab += a[i] * b[i]; aa += a[i] ** 2; bb += b[i] ** 2; } return ab / Math.sqrt(aa * bb); };
      vicino(r(0), 0, 0.05); vicino(r(50), 0.5, 0.05); vicino(r(100), 1, 1e-9);
    }
  };
};
