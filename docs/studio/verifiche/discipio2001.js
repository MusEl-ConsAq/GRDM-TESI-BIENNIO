/* I numeri scritti in pagine/discipio2001.html. Si lancia con: node docs/studio/verifica.js
   La stanza si controlla con il codice della pagina, letto dal file: così il modello non è scritto due volte. */
const fs = require('fs'), path = require('path');
module.exports = ({ assert, vicino, M, S }) => {
  const SR = S.SR, F = (x, r, n) => M.itera(M.seno, x, r, n);
  const onda = (r, n, g, f) => { const o = new Float32Array(4 * SR); for (let i = 0; i < o.length; i++) o[i] = F(g * Math.sin(2 * Math.PI * f * i / SR), r, n); return S.rifinisci([S.senzaContinua(o)])[0]; };
  const quota = (r, n, f) => { const s = S.spettroMedio(onda(r, n, 1.2, f), 16384); let a = 0, t = 0; s.forEach((v, i) => { const h = i * SR / 16384 / f; t += v * v; if (Math.abs(h - Math.round(h)) * f < 8) a += v * v; }); return a / t; };
  return {
    'Di Scipio 2001: lo scalino a r = 2,1 e le inversioni in un giro': () => {
      vicino(F(0.4, 2.1, 20), 0.93, 5e-3); vicino(F(0.01, 2.1, 20), 0.93, 5e-3); vicino(F(-0.4, 2.1, 20), -0.93, 5e-3);
      let c = 0, d = 0, a = 0; for (let i = 1; i <= 400000; i++) { const b = F(1.2 * Math.sin(2 * Math.PI * i / 400000), 3.8, 9), e = Math.sign(b - a); if (d && e && e !== d) c++; if (e) d = e; a = b; }
      assert(c > 14000 && c < 15000, String(c)); assert.equal(Math.round(SR / 110), 401);
    },
    'Di Scipio 2001: soglie della mappa del seno e isola a 3,58-3,65': () => {
      const per = r => M.periodo(M.seno, r, 0.3, 64); for (const [r, p] of [[2.255, 1], [2.27, 2], [2.61, 2], [2.63, 4], [3.57, 0], [3.59, 4], [3.64, 4], [3.66, 0]]) assert.equal(per(r), p, 'r = ' + r);
      vicino(F(0.3, 0.95, 500), 0, 1e-6); for (const [r, p, k] of [[3.6, 4, 4], [3.64, 4, 8], [2.95, 3, 6], [3.295, 6, 6]]) { assert.equal(per(r), p); assert.equal(new Set(M.orbita(M.seno, 0.3, r, p, 6000).flatMap(v => [v, -v]).map(v => v.toFixed(3))).size, k, 'r = ' + r); }
      for (const [r, neg] of [[3.13, false], [3.16, true]]) assert.equal(M.orbita(M.seno, 0.3, r, 20000).some(v => v < 0), neg, 'r = ' + r);
    },
    'Di Scipio 2001: energia sui multipli dentro e fuori dall’isola': () => {
      vicino(quota(3.55, 20, 110), 0.11, 0.01); vicino(quota(3.64, 20, 110), 0.40, 0.01); vicino(quota(3.7, 20, 110), 0.11, 0.01);
      for (const r of [1.5, 2.1, 2.59]) assert(quota(r, 9, 110) > 0.98, 'r = ' + r);
      for (const r of [2.8, 3, 3.1]) assert(quota(r, 9, 110) > 0.8, 'r = ' + r); for (const r of [3.2, 3.4, 3.8]) assert(quota(r, 9, 110) < 0.35, 'r = ' + r);
      const rn = S.caso(1), s = S.spettroMedio(new Float32Array(4 * SR).map(() => rn() * 2 - 1), 16384); let a = 0, t = 0; s.forEach((v, i) => { const h = i * SR / 16384 / 110; t += v * v; if (Math.abs(h - Math.round(h)) * 110 < 8) a += v * v; }); vicino(a / t, 0.15, 0.01);
    },
    'Di Scipio 2001: eventi diversi della partitura': () => { const tipi = rm => { const o = M.orbita(M.seno, 0.1, rm, 120, 300), e = new Set(); for (let i = 0; i < 120; i += 6) e.add(o.slice(i, i + 6).map(v => v.toFixed(2)).join()); return e.size; }; assert.equal(tipi(2.1), 1); assert.equal(tipi(2.65), 2); assert.equal(tipi(3.64), 2); assert.equal(tipi(3.8), 20); },
    'Di Scipio 2001: la stanza': () => {
      const h = fs.readFileSync(path.join(__dirname, '../pagine/discipio2001.html'), 'utf8'), da = h.indexOf('const GENTE ='), a = h.indexOf('let eco = null');
      const giro = P => { const e = new Function('S', 'Suono', 'SR', 'DE', 'iter', h.slice(da, a) + 'return ecosistema(true);')(P, S, SR, 24, F), m = (x, y) => { const v = e.vel.filter((_, k) => k * 0.02 >= x && k * 0.02 < y); return v.reduce((p, q) => p + q, 0) / v.length; }; return [m(3, 6), m(7, 11), m(13, 16), m(20, 24)]; };
      const media = giro({ riv: 1.5, per: 0.5, sen: 2 }), sola = giro({ riv: 1.5, per: 0, sen: 2 }), grande = giro({ riv: 4, per: 0.5, sen: 2 }), secca = giro({ riv: 0.3, per: 0.5, sen: 2 }), sorda = giro({ riv: 1.5, per: 0.5, sen: 0 });
      vicino(media[0], media[2], 0.3); for (const v of sola) vicino(v, sola[0], 0.3); assert(grande[0] > media[0] + 3 && grande[1] > media[1] + 10);
      vicino(secca[0], 4, 0.2); assert(secca[2] > 7 && secca[3] > 7, secca.join(' ')); for (const v of sorda) vicino(v, 6, 1e-9);
    }
  };
};
