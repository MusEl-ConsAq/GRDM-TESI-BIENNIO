/* I numeri scritti in banchi/banco-del-chirp.html, e i grani del banco contro quelli di PGE.
   Il calcolo non è ricopiato: si legge dal blocco <script id="nucleo"> della pagina.
   Si lancia con: node docs/studio/verifica.js */
const fs = require('fs'), path = require('path'), Y = require('../comune/js-yaml.min.js');
const html = fs.readFileSync(path.join(__dirname, '../banchi/banco-del-chirp.html'), 'utf8');
const B = new Function(html.match(/<script id="nucleo">([\s\S]*?)<\/script>/)[1] + ';return Banco')();
const fa = (set, mod) => { const S = Object.assign(B.stato(set), mod); return { S, M: B.calcola(S) }; };
/* da PGE, main b12a30b: numero di grani, poi [istante, durata, posizione] del primo, del secondo e dell'ultimo */
const PGE = [
  ['un passo a ogni grano', {}, 87, [0, 0.052860211, 0.410752637], [0.093935475, 0.093578612, 0.919732651], [11.826806575, 0.090500711, 0.881258892]],
  ['a orologio', { mode: 'clock' }, 84, [0, 0.052860211, 0.410752637], [0.093935475, 0.052860211, 0.410752637], [11.906570645, 0.081382365, 0.767279566]],
  ['alla Di Scipio', { mode: 'terr', r: [2.5, 4], n: 5 }, 87, [0, 0.067747815, 0.596847682], [0.127432583, 0.067913664, 0.598920799], [11.940090132, 0.030427184, 0.130339794]],
  ['due variabili', { base: 'henon' }, 96, [0, 0.021998763, 0.024741284], [0.024448903, 0.0363208, 0.203960279], [11.826551951, 0.071180845, 0.640181922]],
  ['grani lunghi, a ogni grano', { dur: '(3*m1)' }, 74, [0, 1.23225791, 0.410752637], [0.093935475, 2.759197953, 0.919732651], [10.324927642, 0.765420511, 0.25514017]],
  ['grani lunghi, a orologio', { mode: 'clock', dur: '(3*m1)' }, 70, [0, 1.23225791, 0.410752637], [0.093935475, 1.23225791, 0.410752637], [10.33387632, 0.740402306, 0.246800769]],
  ['grani lunghi, alla Di Scipio', { mode: 'terr', r: [3, 4], dur: '(3*m1)' }, 79, [0, 1.897067609, 0.63235587], [0.133824057, 1.896509977, 0.632169992], [11.296139473, 0.614600757, 0.204866919]]
];
module.exports = ({ assert, vicino, M }) => ({
  'Banco del chirp: gli stessi grani di PGE, nei tre modi': () => {
    for (const [nome, set, n, ...att] of PGE) { const g = fa(set).M.g; assert.equal(g.length, n, nome); [g[0], g[1], g[n - 1]].forEach((a, i) => [a.t, a.dur, a.pos].forEach((v, j) => vicino(v, att[i][j], 2e-9, nome))); }
  },
  'Banco del chirp: nessun grano finisce oltre la durata': () => {
    for (const mode of ['grain', 'clock', 'terr']) { const { M: m } = fa({ mode, r: mode === 'terr' ? [3, 4] : 3.8, dur: '(3*m1)' }); assert(m.tolti > 0, mode); assert(m.g.every(a => a.t < B.T && a.t + a.dur <= B.T), mode); }
  },
  'Banco del chirp: le equazioni sono quelle di mappe.js': () => {
    const C = { logistic: M.logistica, sine: M.seno, tent: (x, r) => M.tenda(x, r / 2) };
    for (const k in C) { const f = B.compile(B.PRESETS[k].x, ['x', 'r']); for (const x of [0.1, 0.37, 0.8]) vicino(f({ x, r: 3.3 }), C[k](x, 3.3), 1e-15, k); }
    const P = B.PRESETS.henon, e = { x: 0.3, y: -0.2, r: 1.4 }, h = M.henon([0.3, -0.2], 1.4, 0.3); vicino(B.compile(P.x, ['x', 'y', 'r'])(e), h[0], 1e-15); vicino(B.compile(P.y, ['x', 'y', 'r'])(e), h[1], 1e-15);
  },
  'Banco del chirp: lo YAML si rilegge uguale, per ogni esercizio': () => {
    const s = [...html.matchAll(/data-set='([^']*)'/g)].map(m => JSON.parse(m[1])); assert.equal(s.length, 20);
    for (const x of s) { const { S } = fa(x), t = B.toYaml(S), l = B.fromYaml(t, B.stato(), Y); assert.equal(B.toYaml(l.S), t); assert.deepEqual(l.ignora, []); assert(!Object.values(S.E).some(Boolean)); assert(Y.load(B.streamIntero(S)).streams[0].maps.m1); }
  },
  'Banco del chirp: rifiuta quello che PGE rifiuta': () => {
    const y = (m, iot) => 'maps:\n  m1: ' + m + '\ngrain:\n  iot: ' + (iot || '(0.1)') + '\n  duration: 0.05\npointer:\n  position: (m1)', L = '{type: logistic, r: 3.8}';
    B.fromYaml(y(L), B.stato(), Y);
    for (const m of ['{type: logistic}', '{r: 3}', '{type: logistic, r: 3.8, x: r*x}', '{type: logistic, r: 3.8, clock: 8, iterate: 7}', '{type: logistic, r: 3.8, iterate: 41}', '{type: logistic, r: 3.8, clock: 0}', '{type: logistic, r: 3.8, y0: 0.1}', '{type: custom, r: 3}']) assert.throws(() => B.fromYaml(y(m), B.stato(), Y), m);
    for (const e of ['0.02 + 0.18*m1', '(0.1*r)', '(0.1 + m1.y)', '(clip(m1, 0.1))', '0']) { const { S } = B.fromYaml(y(L, e), B.stato(), Y); B.ricompila(S); assert(S.E.iot, e); }
  },
  'Banco del chirp: i numeri scritti nella pagina': () => {
    const f = B.compile('r*x*(1-x)', ['x', 'r']), a = f({ x: 0.3, r: 3.8 }); vicino(a, 0.798, 1e-12); vicino(f({ x: a, r: 3.8 }), 0.613, 5e-4);
    vicino(12 * Math.log2(400 / 200), 12, 1e-9); assert(12 * Math.log2(1000 / 800) < 4); assert.equal(B.hz(0.025) - B.hz(0), 20);
    const est = (g, k) => [Math.min(...g.map(a => a[k])), Math.max(...g.map(a => a[k]))].map(v => Math.round(v * 1000)), due = fa({ r: 3.2 }).M.g, q = fa({ r: 3.5 }).M.g;
    assert.deepEqual(est(fa({}).M.g, 'iot'), [53, 191]); assert.deepEqual(est(due, 'iot'), [112, 164]); assert.equal(new Set(due.map(a => a.pos.toFixed(6))).size, 2); assert.deepEqual([...new Set(due.map(a => B.hz(a.pos)))].sort(), [610, 840]);
    const giro = q.slice(0, 4).map(a => Math.round(a.iot * 1000)), k = giro.indexOf(169); assert.deepEqual([...giro.slice(k), ...giro.slice(0, k)], [169, 110, 177, 89]); vicino(q.length / q.reduce((s, a) => s + a.iot, 0), 7.3, 0.05);
    assert.equal(fa({ base: 'sine', r: 3 }).S.ex.iot, '(0.110 + 0.090*m1)'); vicino(B.PRESETS.sine.viv[0] * 0.09 + 0.11, 0.02, 1e-12);
    for (const [e, v] of [['(1.2)', 0.2], ['(fold(1.2, 0, 1))', 0.8], ['(clip(1.2, 0, 1))', 1]]) { const p = B.compile(e, [])({}); vicino(p > 1 ? p - 1 : p, v, 1e-12, e); }
    const { M: o } = fa({ mode: 'clock', c: 4, iot: [40, 40], dur: [60, 60] }), n = {}; o.g.forEach(a => { n[a.s] = (n[a.s] || 0) + 1; }); assert.deepEqual([...new Set(Object.values(n).slice(0, -1))].sort(), [6, 7]);
    for (const [n, giri] of [[5, 5], [7, 29], [9, 169]]) { let c = 0, x = M.itera(M.seno, 0.1, 3, n), d = 0; for (let i = 1; i <= 200000; i++) { const b = M.itera(M.seno, 0.1, 3 + i / 200000, n), e = Math.sign(b - x); if (d && e && e !== d) c++; if (e) d = e; x = b; } assert.equal(c, giri); }
  }
});
