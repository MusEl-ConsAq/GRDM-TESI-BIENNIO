/* Controlla con assert le equazioni e il suono delle pagine di studio:  node docs/studio/verifica.js
   I numeri attesi sono quelli degli articoli e dei riassunti. Non serve installare niente. */
const assert = require('assert'), M = require('./comune/mappe.js'), S = require('./comune/suono.js');
const vicino = (a, b, t, msg) => assert(Math.abs(a - b) <= t, (msg || '') + ': ' + a + ' invece di ' + b);
const prove = {
  'May: periodi della logistica': () => { for (const [a, p] of [[2.8, 1], [3.2, 2], [3.5, 4], [3.55, 8], [3.83, 3], [3.845, 6], [3.74, 5]]) assert.equal(M.periodo(M.logistica, a, 0.3), p, 'a = ' + a); assert.equal(M.periodo(M.logistica, 3.9, 0.3), 0); },
  'May: tabella 1, soglie del punto fisso': () => {
    assert.equal(M.periodo(M.esponenziale, 1.9, 0.3), 1); assert.equal(M.periodo(M.esponenziale, 2.1, 0.3), 2); assert.equal(M.periodo(M.esponenziale, 3.12, 0.3), 3);
    assert.equal(M.periodo(M.mezzaRetta, 2.95, 0.3), 1); assert.equal(M.periodo(M.mezzaRetta, 3.1, 0.3), 2);
  },
  'May: soglie dei raddoppi (tabella della pagina)': () => { for (const [a, p] of [[2.999, 1], [3.001, 2], [3.449, 2], [3.4500, 4], [3.5440, 4], [3.5442, 8], [3.5643, 8], [3.5645, 16], [3.5687, 16], [3.5689, 32]]) assert.equal(M.periodo(M.logistica, a, 0.3, 64, 300000), p, 'a = ' + a); },
  'May: effetto farfalla a a = 4 in 18 passi': () => { const A = M.orbita(M.logistica, 0.3, 4, 30), B = M.orbita(M.logistica, 0.300001, 4, 30); assert.equal(A.findIndex((v, i) => Math.abs(v - B[i]) > 0.1) + 1, 18); },
  'May: a a = 4 il 41% dei valori sta nel 20% esterno': () => { const o = M.orbita(M.logistica, 0.3, 4, 200000); vicino(o.filter(v => v < 0.1 || v > 0.9).length / o.length, 0.41, 0.01); },
  'Bidlack: periodi di Hénon': () => { for (const [A, p] of [[0.2, 1], [0.5, 2], [1.0, 4], [1.046, 8], [1.302, 7]]) { let s = [0, 0]; for (let i = 0; i < 20000; i++) s = M.henon(s, A, 0.3); const a = s; let k = 0; do { s = M.henon(s, A, 0.3); k++; } while (Math.abs(s[0] - a[0]) > 1e-7 && k < 64); assert.equal(k, p, 'A = ' + A); } },
  'Bidlack: la mappa standard a K = 0,97 resta confinata, a 1,1 no': () => { const bande = K => { let s = [0.3, 0.3]; const b = new Set(); for (let i = 0; i < 200000; i++) { s = M.standard(s, K); b.add(Math.floor(s[0] / (2 * Math.PI) * 100)); } return b.size; }; assert(bande(0.97) < 95); assert.equal(bande(1.1), 100); },
  'Bidlack: Lorenz resta limitato a 28, è periodico a 155, e con Eulero esplode a 150': () => {
    const giro = (f, R, n) => { let s = [0.1, 0.1, 0.1], m = 0, a = 0, b = 0; const pk = new Set(); for (let i = 0; i < n; i++) { s = f(s, R, 0.01); if (!(Math.abs(s[0]) < 1e4)) return null; m = Math.max(m, Math.abs(s[0])); if (i > n * 0.8 && b > a && b > s[2]) pk.add(Math.round(b / 5)); a = b; b = s[2]; } return { m, pk: pk.size }; };
    const x = giro(M.lorenz, 28, 50000); assert(x.m > 15 && x.m < 25); assert(giro(M.lorenz, 155, 50000).pk <= 3); assert.equal(giro(M.lorenzEulero, 150, 200000), null);
  },
  'Bidlack: Hénon-Heiles conserva l’energia': () => { let s = M.hhParte(1 / 8, 0.1, 0.1); vicino(M.hhE(s), 1 / 8, 1e-12); for (let i = 0; i < 20000; i++) s = M.hhPasso(s, 0.02); vicino(M.hhE(s), 1 / 8, 1e-4); assert.equal(M.hhParte(1 / 12, 0.9, 0.9), null); },
  'Di Scipio 1999: oscillazioni dell’iterata da r = 3 a 4': () => { for (const [n, att] of [[5, 5], [7, 29], [9, 169]]) { let c = 0, a = M.itera(M.seno, 0.1, 3, n), d = 0; for (let i = 1; i <= 200000; i++) { const b = M.itera(M.seno, 0.1, 3 + i / 200000, n), e = Math.sign(b - a); if (d && e && e !== d) c++; if (e) d = e; a = b; } assert.equal(c, att, 'n = ' + n); } },
  'Di Scipio e Tisato: VERHLUST e MAY sono la logistica riscalata': () => { const r = 3.8; let y = 0.3, v = r / (r - 1) * y, m = (y - 0.5) / (r / 4 - 0.5); for (let i = 0; i < 25; i++) { y = M.logistica(y, r); v = M.verhulst(v, r - 1); m = M.may(m, r * (r - 2) / 4); vicino(v, r / (r - 1) * y, 1e-8); vicino(m, (y - 0.5) / (r / 4 - 0.5), 1e-8); } },
  'Truax 1990: gingerbread man, periodi 6 e 30': () => { for (const [s0, p] of [[[0.5, 0.5], 6], [[2, 0], 30]]) { let s = s0, k = 0; do { s = M.gingerbread(s); k++; } while ((s[0] !== s0[0] || s[1] !== s0[1]) && k < 1000); assert.equal(k, p); } },
  'Suono: FFT e centroide': () => { const b = new Float32Array(8192).map((_, i) => 0.5 * Math.sin(2 * Math.PI * 1000 * i / S.SR)), m = S.spettro(b, 0, 4096); let k = 0; m.forEach((v, i) => { if (v > m[k]) k = i; }); vicino(k * S.SR / 4096, 1000, 11); vicino(m[k], 0.5, 0.08); vicino(S.centroide(b, 0, 4096), 1000, 15); },
  'Suono: i grani leggono dal punto giusto e rientrano a capo': () => { const src = new Float32Array(S.SR).map((_, i) => i / S.SR), o = S.grani(src, [{ t: 0, pos: 0.5, dur: 0.02 }], 0.02); vicino(o[441], 0.51, 0.001); const w = S.grani(src, [{ t: 0, pos: 0.995, dur: 0.02 }], 0.02); assert(w[441] < 0.01); },
  'Suono: i filtri tagliano dalla parte giusta': () => { const t = f => new Float32Array(44100).map((_, i) => Math.sin(2 * Math.PI * f * i / S.SR)), r = (f, tipo) => S.picco([S.filtro(t(f), tipo, () => 1000).subarray(22050)]); assert(r(100, 'pa') < 0.02 && r(8000, 'pa') > 0.95 && r(100, 'pb') > 0.95 && r(8000, 'pb') < 0.03 && r(1000, 'pbanda') > 0.95); },
  'Suono: rifinisci non supera il picco e regge il silenzio': () => { const b = new Float32Array(2000).fill(7), z = new Float32Array(2000); assert(S.picco(S.rifinisci([b])) <= 0.8001); assert.equal(S.picco(S.rifinisci([z])), 0); },
  'Suono: WAV ben formato': () => { const w = new DataView(S.wav([new Float32Array([0, 0.5, -0.5]), new Float32Array(3)])); assert.equal(w.byteLength, 44 + 12); assert.equal(w.getUint32(24, true), 44100); assert.equal(w.getInt16(48, true), 16383); }
};
let ko = 0; for (const [n, f] of Object.entries(prove)) try { f(); console.log('ok   ' + n); } catch (e) { ko++; console.log('NO   ' + n + '\n     ' + e.message); }
process.exit(ko ? 1 : 0);
