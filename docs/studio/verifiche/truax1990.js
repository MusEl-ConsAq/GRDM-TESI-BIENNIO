/* I numeri scritti in pagine/truax1990.html. Si lancia con: node docs/studio/verifica.js */
module.exports = ({ assert, vicino, M, S }) => {
  const L = M.logistica, hz = x => 200 * Math.pow(10, x);
  const media = r => { const p = M.periodo(L, r, 0.1), v = M.orbita(L, 0.1, r, p, 6000); return v.reduce((s, x) => s + hz(x), 0) / p; };
  const ciclo = (f, x) => { const v = new Map(); let i = 0; while (!v.has(x)) { v.set(x, i++); x = f(x); } return i - v.get(x); };
  return {
    'Truax 1990: con un passo di 0,5 ms le punte dello spettro stanno a distanza fissa dalla media': () => {
      vicino(media(3.2), 956, 0.5); assert.equal(1000 / 0.5 / M.periodo(L, 3.2, 0.1), 1000); assert.equal(1000 / 0.5 / M.periodo(L, 3.5, 0.1), 500);
      for (const [r, att] of [[3.2, [44, 956, 1044, 1956]], [3.5, [490, 990, 1490]]]) {   /* il segnale della pagina, con la fase corretta fra due campioni */
        const n = 2 * S.SR, m = 0.5e-3 * S.SR, o = new Float32Array(n); let x = L(0.1, r), w = 2 * Math.PI * hz(x) / S.SR, ph = 0, next = m;
        for (let i = 0; i < n; i++) { o[i] = Math.sin(ph); ph += w; while (next <= i + 1) { x = L(x, r); const w2 = 2 * Math.PI * hz(x) / S.SR; ph += (i + 1 - next) * (w2 - w); w = w2; next += m; } }
        const s = S.spettro(o, S.SR / 2, 32768), punte = []; for (let k = 5; k < 3000; k++) if (s[k] > 0.01 && s[k] > s[k - 1] && s[k] >= s[k + 1]) punte.push(k * S.SR / 32768);
        for (const f of att) assert(punte.some(p => Math.abs(p - f) < 3), 'r = ' + r + ': manca ' + f + ' fra ' + punte.map(Math.round));
        assert.equal(Math.round(punte.reduce((a, p) => s[Math.round(p * 32768 / S.SR)] > s[Math.round(a * 32768 / S.SR)] ? p : a) / 10), Math.round(media(r) / 10));
      }
    },
    'Truax 1990: gingerbread man da (0; −0,1), periodo esatto 126 ed escursione da arrotondamento': () => {
      let x = -1, y = 0, k = 0; do { [x, y] = [10 - y + Math.abs(x), x]; k++; } while (x !== -1 || y !== 0); assert.equal(k, 126);   /* in decimi: conti interi, quindi esatti */
      const o = [0, -0.1]; let s = [-0.1, 0]; while (o.length < 3000) { s = M.gingerbread(s); o.push(s[0]); }
      const fuori = o.findIndex(v => v < -0.31 || v > 2.31) + 1; vicino(fuori, 360, 5); vicino(fuori * 0.015, 5.5, 0.15); assert(Math.max(...o) > 7);
    },
    'Truax 1990: cicli a pochi bit e in precisione singola': () => {
      const bit = (r, b) => { const Q = Math.pow(2, b); return ciclo(x => Math.floor(r * x * (1 - x) * Q) / Q, Math.floor(0.3 * Q) / Q); }, f = Math.fround;
      assert.equal(bit(3.9, 14), 74); assert.equal(bit(3.9, 15), 2);
      const singola = r => ciclo(x => f(f(f(r) * x) * f(1 - x)), f(0.1)); assert.equal(singola(3.8), 218); assert.equal(singola(3.9), 1031); vicino(218 * 0.015, 3.3, 0.05); vicino(1031 * 0.015, 15.5, 0.1);
    },
    'Truax 1990: escursione in semitoni a r = 3,8 e prova cieca': () => { const v = M.orbita(L, 0.1, 3.8, 20000, 300).map(x => 24 * x - 12); vicino(Math.min(...v), -7.7, 0.05); vicino(Math.max(...v), 10.8, 0.05); vicino(Math.pow(0.5, 5), 1 / 32, 0); }
  };
};
