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
  /* periodo dell'orbita a regime, 0 se non se ne trova uno fino a max */
  function periodo(f, r, x, max, scarta) {
    max = max || 64; const o = orbita(f, x, r, max + 130, scarta || 6000);
    for (let p = 1; p <= max; p++) { let ok = true; for (let i = 0; i < 128; i++) if (!(abs(o[i + p] - o[i]) < 1e-6)) { ok = false; break; } if (ok) return p; }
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
  return { logistica, esponenziale, tenda, mezzaRetta, seno, discubic, verhulst, may, itera, orbita, periodo, henon, standard, gingerbread, lorenz, lorenzEulero, hhE, hhPasso, hhParte, hhSezione, mod };
})();
if (typeof module !== 'undefined') module.exports = Mappe;
