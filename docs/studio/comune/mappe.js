/* Le equazioni degli articoli, in un posto solo. Usate dalle pagine e controllate da ../verifica.js */
const Mappe = (() => {
  const { sin, cos, abs, exp, sqrt, PI } = Math;
  const DUEPI = 2 * PI, mod = (v, m) => ((v % m) + m) % m;

  /* una variabile: f(x, r) */
  const logistica = (x, r) => r * x * (1 - x);                        /* May (3) */
  const esponenziale = (x, r) => x * exp(r * (1 - x));                /* May (4) */
  const tenda = (x, a) => x < 0.5 ? a * x : a * (1 - x);              /* May (14) */
  const mezzaRetta = (x, a) => x < 0.5 ? a / 2 * x : a * x * (1 - x); /* May (16) */
  const seno = (x, r) => sin(r * x);                                  /* Di Scipio (2) */
  const discubic = (x, a) => (1 - a) * x + a * x * x * x;             /* Di Scipio e Tisato, fig. 1 */
  const verhulst = (x, a) => (1 + a) * x - a * x * x;
  const may = (x, a) => 1 - a * x * x;
  const itera = (f, x, r, n) => { for (let i = 0; i < n; i++) x = f(x, r); return x; };
  const orbita = (f, x, r, n, scarta) => { x = itera(f, x, r, scarta || 0); const o = []; for (let i = 0; i < n; i++) { x = f(x, r); o.push(x); } return o; };
  /* periodo dell'orbita a regime, 0 se non se ne trova uno fino a max. Vicino a un raddoppio l'orbita si ferma lentissima, e l'oscillazione
     che resta sembra un ciclo lungo il doppio: se a tempo raddoppiato si e' ristretta, il ciclo vero e' la meta' */
  function dimezza(f, r, x, p, n) {
    while (p % 2 === 0) { const d = v => abs(itera(f, v, r, p / 2) - v), y = itera(f, x, r, p * Math.ceil(n / p)), a = d(x); if (!(a > 0) || d(y) > 0.9 * a) break; x = y; p /= 2; }
    return p;
  }
  function periodo(f, r, x, max, scarta) {
    max = max || 64; const o = orbita(f, x, r, max + 130, scarta || 6000);
    for (let p = 1; p <= max; p++) { let ok = true; for (let i = 0; i < 128; i++) if (!(abs(o[i + p] - o[i]) < 1e-6)) { ok = false; break; } if (ok) return dimezza(f, r, o[0], p, scarta || 6000); }
    return 0;
  }

  /* due variabili: passo([x, y], parametri) */
  const henon = ([x, y], A, B) => [y + 1 - A * x * x, B * x];
  const standard = ([I, T], K) => { const J = mod(I + K * sin(T), DUEPI); return [J, mod(T + J, DUEPI)]; };
  const gingerbread = ([x, y], r) => [1 - y + (r === undefined ? 1 : r) * abs(x), x];

  /* flussi continui */
  const lorenzEulero = ([x, y, z], R, dt) => [x + 10 * (y - x) * dt, y + (R * x - y - x * z) * dt, z + (x * y - 8 / 3 * z) * dt];   /* come Bidlack */
  function lorenz(s, R, dt) {                                         /* due passi di Runge-Kutta: regge anche R = 150, dove Eulero con 0,01 esplode */
    const h = dt / 2, F = ([x, y, z]) => [10 * (y - x), R * x - y - x * z, x * y - 8 / 3 * z], g = (k, c) => [s[0] + c * k[0], s[1] + c * k[1], s[2] + c * k[2]];
    for (let j = 0; j < 2; j++) { const a = F(s), b = F(g(a, h / 2)), c = F(g(b, h / 2)), d = F(g(c, h)); s = s.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); }
    return s;
  }
  const hhE = ([x, y, u, v]) => 0.5 * (x * x + y * y + 2 * x * x * y - 2 / 3 * y * y * y) + 0.5 * (u * u + v * v);
  function hhPasso([x, y, u, v], dt) {                                /* passo «leapfrog»: l'energia oscilla ma non deriva */
    u += dt / 2 * (-x - 2 * x * y); v += dt / 2 * (-y - x * x + y * y); x += dt * u; y += dt * v;
    return [x, y, u + dt / 2 * (-x - 2 * x * y), v + dt / 2 * (-y - x * x + y * y)];
  }
  /* partenza con x = 0: la velocità di x si ricava dall'energia; null se l'orbita non può esistere */
  function hhParte(E, y, v) { const u2 = 2 * E - y * y + 2 / 3 * y * y * y - v * v; return u2 < 0 ? null : [0, y, sqrt(u2), v]; }
  /* sezione di Poincaré: n attraversamenti di x = 0 con x crescente, come [y, vy, vx] */
  function hhSezione(E, y, v, n, dt) {
    dt = dt || 0.02; let s = hhParte(E, y, v); if (!s) return null; const o = [];
    for (let i = 0; i < n * 20 / dt && o.length < n; i++) {
      const p = s; s = hhPasso(s, dt); if (!(abs(s[0]) < 50)) break;
      if (p[0] < 0 && s[0] >= 0) { const f = -p[0] / (s[0] - p[0]); o.push([p[1] + f * (s[1] - p[1]), p[3] + f * (s[3] - p[3]), p[2] + f * (s[2] - p[2])]); }
    }
    return o;
  }
  /* Runge-Kutta 4 per un sistema qualunque: f(stato, t) dà le velocità */
  function rk4(f, s, h, t) {
    const n = s.length, g = (k, c) => { const o = new Array(n); for (let i = 0; i < n; i++) o[i] = s[i] + c * k[i]; return o; }, a = f(s, t), b = f(g(a, h / 2), t + h / 2), c = f(g(b, h / 2), t + h / 2), d = f(g(c, h), t + h);
    const o = new Array(n); for (let i = 0; i < n; i++) o[i] = s[i] + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]); return o;
  }
  /* i tre sistemi di Dabby, equazioni (1)-(3), (6)-(8), (9)-(11) */
  const DABBY = {
    lorenz: ([x, y, z]) => [10 * (y - x), 28 * x - y - x * z, x * y - 8 / 3 * z],
    lorenz84: ([x, y, z]) => [-y * y - z * z - 0.25 * x + 0.25 * 8, x * y - 4 * x * z - y + 1, 4 * x * y + x * z - z],
    rossler: ([x, y, z]) => [-y - z, x + 0.2 * y, 0.2 + z * (x - 5)]
  };
  /* le prime n componenti x di una traiettoria, una ogni `ogni` passi, arrotondate a `dec` decimali */
  function traiettoria(f, parte, n, h, ogni, dec) { let s = parte.slice(); const p = Math.pow(10, dec), o = [Math.round(s[0] * p) / p]; while (o.length < n) { for (let k = 0; k < ogni; k++) s = rk4(f, s, h, 0); o.push(Math.round(s[0] * p) / p); } return o; }
  /* Dabby (4): per ogni x' l'indice i del più piccolo x_i >= x'; a parità vale l'ultimo i; -1 se non c'è */
  function mappaDabby(x, xn) {
    const o = x.map((v, i) => i).sort((a, b) => x[a] - x[b] || b - a);
    return xn.map(v => { let a = 0, b = o.length; while (a < b) { const m = (a + b) >> 1; if (x[o[m]] < v) a = m + 1; else b = m; } return a < o.length ? o[a] : -1; });
  }
  /* Chua, Mayer-Kress e altri (1), con il segno corretto nella terza equazione e R0 = 6,6 ohm (nell'articolo 66).
     stato [v1, v2, i3]; R può essere un numero o una funzione del tempo */
  const CH = { C1: 48e-9, C2: 468e-9, L: 0.1, R0: 6.6, Ga: -0.764e-3, Gb: -0.4085e-3, b1: -1.1, b2: 0.38, h1: -7.76, h2: 2.25, Gc: 2.9e-3 };
  function chuaG(v) { const c = CH; if (v >= c.b1) { if (v <= c.b2) return c.Ga * v; const i = c.Ga * c.b2; return v <= c.h2 ? i + c.Gb * (v - c.b2) : i + c.Gb * (c.h2 - c.b2) + c.Gc * (v - c.h2); } const i = c.Ga * c.b1; return v >= c.h1 ? i + c.Gb * (v - c.b1) : i + c.Gb * (c.h1 - c.b1) + c.Gc * (v - c.h1); }
  /* n campioni a 44100 Hz, cinque passi ciascuno; restituisce le tre variabili */
  function chua(R, n, parte, scarta) {
    const h = 1 / 44100 / 5, { C1, C2, L, R0 } = CH, A = new Float32Array(n), B = new Float32Array(n), I = new Float32Array(n), fn = typeof R === 'function'; let [x, y, z] = parte || [0.1, 0, 0], G = fn ? 0 : 1 / R; scarta = scarta || 0;
    for (let k = -scarta; k < n; k++) {
      if (fn) G = 1 / R(Math.max(0, k) / 44100);
      if (k >= 0) { A[k] = x; B[k] = y; I[k] = z; }
      for (let j = 0; j < 5; j++) {
        const a1 = (G * (y - x) - chuaG(x)) / C1, b1 = (G * (x - y) + z) / C2, c1 = -(y + R0 * z) / L, x2 = x + h / 2 * a1, y2 = y + h / 2 * b1, z2 = z + h / 2 * c1;
        const a2 = (G * (y2 - x2) - chuaG(x2)) / C1, b2 = (G * (x2 - y2) + z2) / C2, c2 = -(y2 + R0 * z2) / L, x3 = x + h / 2 * a2, y3 = y + h / 2 * b2, z3 = z + h / 2 * c2;
        const a3 = (G * (y3 - x3) - chuaG(x3)) / C1, b3 = (G * (x3 - y3) + z3) / C2, c3 = -(y3 + R0 * z3) / L, x4 = x + h * a3, y4 = y + h * b3, z4 = z + h * c3;
        x += h / 6 * (a1 + 2 * a2 + 2 * a3 + (G * (y4 - x4) - chuaG(x4)) / C1); y += h / 6 * (b1 + 2 * b2 + 2 * b3 + (G * (x4 - y4) + z4) / C2); z += h / 6 * (c1 + 2 * c2 + 2 * c3 - (y4 + R0 * z4) / L);
      }
    }
    return { v1: A, v2: B, i3: I };
  }
  /* Slater (3a) e (3b), con gli accoppiamenti k in Hz: p(u) dà {f1, f2, k1, k2} a ogni punto del suono, u da 0 a 1 */
  function fmCaotica(p, n) { const L = new Float32Array(n), R = new Float32Array(n), w = 2 * PI / 44100; let a = 0, b = 0, q = p(0); for (let i = 0; i < n; i++) { if (i % 32 === 0) q = p(i / n); const l = cos(a), r = cos(b); L[i] = l; R[i] = r; a = (a - w * (q.k1 * r + q.f1)) % DUEPI; b = (b - w * (q.k2 * l + q.f2)) % DUEPI; } return [L, R]; }
  /* esponente di Lyapunov massimo della FM caotica, per campione: positivo vuol dire caos */
  function lyapunovFm({ f1, f2, k1, k2 }, n) { const w = 2 * PI / 44100; let a = 0, b = 0, u = 1, v = 0, s = 0, t = 0; for (let i = 0; i < n; i++) { const du = u + w * k1 * sin(b) * v, dv = v + w * k2 * sin(a) * u, na = (a - w * (k1 * cos(b) + f1)) % DUEPI; b = (b - w * (k2 * cos(a) + f2)) % DUEPI; a = na; const d = Math.hypot(du, dv); u = du / d; v = dv / d; if (i >= 200) { s += Math.log(d); t++; } } return s / t; }
  /* Slater (1), Ueda: x'' + k x' + |x|^e segno(x) = B u(t). u è un ingresso qualunque; wh = passo in radianti */
  function ueda(k, B, e, ing, n, wh) { const X = new Float32Array(n), V = new Float32Array(n); let x = 0.1, v = 0; const F = e === 3 ? x => x * x * x : x => Math.sign(x) * Math.pow(abs(x), e), S = 8, h = wh / S; for (let i = 0; i < n; i++) { X[i] = x; V[i] = v; const u0 = ing(i), u1 = ing(i + 1); for (let j = 0; j < S; j++) { const u = u0 + (u1 - u0) * j / S; v += h / 2 * (B * u - k * v - F(x)); x += h * v; v += h / 2 * (B * u - k * v - F(x)); } if (!(abs(x) < 1e4)) { x = 0.1; v = 0; } } return { x: X, v: V }; }
  return { rk4, DABBY, traiettoria, mappaDabby, chua, chuaG, CH, fmCaotica, lyapunovFm, ueda, logistica, esponenziale, tenda, mezzaRetta, seno, discubic, verhulst, may, itera, orbita, periodo, henon, standard, gingerbread, lorenz, lorenzEulero, hhE, hhPasso, hhParte, hhSezione, mod };
})();
if (typeof module !== 'undefined') module.exports = Mappe;
