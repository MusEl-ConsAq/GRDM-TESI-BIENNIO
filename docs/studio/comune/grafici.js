/* Grafici comuni a tutte le pagine di studio: assi, punti con etichetta al passaggio, tele per i disegni fitti,
   collegamento dei comandi allo stato. Script classico (niente moduli) perché le pagine si aprono con un doppio clic. */
const G = (() => {
  const $ = id => document.getElementById(id);
  const q = v => Math.round(v * 10) / 10;
  const n3 = v => v.toFixed(3);
  const it = (v, d) => v.toFixed(d).replace('.', ',').replace('-', '−');   /* numeri da leggere, con la virgola */

  function telaio(host, o) {
    const w = Math.max(220, Math.floor(host.clientWidth)), h = o.h;
    const m = Object.assign({ l: 44, r: 14, t: 22, b: 36 }, o.m || {});
    const X = v => m.l + (v - o.xd[0]) / (o.xd[1] - o.xd[0]) * (w - m.l - m.r);
    const Y = v => h - m.b - (v - o.yd[0]) / (o.yd[1] - o.yd[0]) * (h - m.t - m.b);
    const invX = p => o.xd[0] + (p - m.l) / (w - m.l - m.r) * (o.xd[1] - o.xd[0]);
    const invY = p => o.yd[0] + (h - m.b - p) / (h - m.t - m.b) * (o.yd[1] - o.yd[0]);
    return { w, h, m, X, Y, invX, invY };
  }
  /* assi in SVG: o = { h, xd, yd, xt, yt, xf, yf, xl, yl, y2, yl2, m } */
  function plot(host, o) {
    const p = telaio(host, o), { w, h, m, X, Y } = p;
    let s = '';
    for (const t of o.yt) s += '<line class="grid" x1="' + m.l + '" x2="' + (w - m.r) + '" y1="' + q(Y(t)) + '" y2="' + q(Y(t)) + '"/><text x="' + (m.l - 7) + '" y="' + q(Y(t)) + '" dy="0.32em" text-anchor="end">' + (o.yf ? o.yf(t) : t) + '</text>';
    if (o.y2) for (const t of o.yt) s += '<text x="' + (w - m.r + 7) + '" y="' + q(Y(t)) + '" dy="0.32em">' + o.y2(t) + '</text>';
    for (const t of o.xt) s += '<text x="' + q(X(t)) + '" y="' + (h - m.b + 16) + '" text-anchor="middle">' + (o.xf ? o.xf(t) : t) + '</text>';
    s += '<line class="axis" x1="' + m.l + '" x2="' + (w - m.r) + '" y1="' + (h - m.b) + '" y2="' + (h - m.b) + '"/>';
    if (o.xl) s += '<text class="alab" x="' + (w - m.r) + '" y="' + (h - 4) + '" text-anchor="end">' + o.xl + '</text>';
    if (o.yl) s += '<text class="alab" x="0" y="11">' + o.yl + '</text>';
    if (o.yl2) s += '<text class="alab" x="' + w + '" y="11" text-anchor="end">' + o.yl2 + '</text>';
    p.s = s; return p;
  }
  const SEGNI = p => '<line class="ph" y1="' + p.m.t + '" y2="' + (p.h - p.m.b) + '" x1="-9" x2="-9"/><circle class="cur" r="5" cx="-9" cy="-9"/>' +
    '<line class="xh" y1="' + p.m.t + '" y2="' + (p.h - p.m.b) + '" x1="-9" x2="-9"/><circle class="hl" r="6.5" cx="-9" cy="-9"/>';
  const svgTag = (p, altro) => '<svg width="' + p.w + '" height="' + p.h + '" viewBox="0 0 ' + p.w + ' ' + p.h + '" ' + altro + '>';
  /* pts = [{x, y, v, s}]: v in grassetto e s sotto, nell'etichetta; near 'x' cerca in orizzontale, 'xy' nel piano */
  function mount(host, p, body, pts, label, near) {
    host.innerHTML = svgTag(p, 'role="img"') + p.s + body + SEGNI(p) + '</svg>';
    host.firstChild.setAttribute('aria-label', label);
    host._pts = pts; host._p = p; host._near = near || 'x'; host._i = -1;
    if (!host._wired) wire(host);
  }
  /* come mount, ma i punti fitti li disegna disegna(ctx, p) su una tela sotto gli assi */
  function tela(host, o, disegna, body, pts, label, near) {
    const p = plot(host, o), dpr = Math.min(2, window.devicePixelRatio || 1);
    host.innerHTML = '<canvas width="' + p.w * dpr + '" height="' + p.h * dpr + '" style="width:' + p.w + 'px;height:' + p.h + 'px"></canvas>' + svgTag(p, 'role="img" class="over"') + p.s + (body || '') + SEGNI(p) + '</svg>';
    host.lastChild.setAttribute('aria-label', label);
    const c = host.firstChild.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.save(); c.beginPath(); c.rect(p.m.l, p.m.t, p.w - p.m.l - p.m.r, p.h - p.m.t - p.m.b); c.clip(); p.px = 1 / dpr; disegna(c, p); c.restore();
    host._pts = pts || []; host._p = p; host._near = near || 'x'; host._i = -1;
    if (!host._wired) wire(host);
    return p;
  }
  const svgDi = host => host.querySelector('svg');
  /* il cursore del tempo: linea verticale in x, e un cerchio in y se c'è */
  function cursore(host, x, y) {
    const p = host._p, svg = svgDi(host); if (!p || !svg) return;
    const X = x === null ? -9 : q(p.X(x)), ph = svg.querySelector('.ph'), cur = svg.querySelector('.cur');
    ph.setAttribute('x1', X); ph.setAttribute('x2', X);
    cur.setAttribute('cx', y === undefined || x === null ? -9 : X); cur.setAttribute('cy', y === undefined || x === null ? -9 : q(p.Y(y)));
  }

  let tip = null;
  function etichetta(v, s, px, py) {
    if (!tip) { tip = $('tip'); if (!tip) { tip = document.createElement('div'); tip.id = 'tip'; document.body.appendChild(tip); } }
    tip.textContent = '';
    const b = document.createElement('b'); b.textContent = v; tip.appendChild(b);
    const sp = document.createElement('span'); sp.textContent = s; tip.appendChild(sp);
    tip.hidden = false;
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = px + 14; if (left + tw > window.innerWidth - 8) left = px - tw - 14;
    let top = py - th - 10; if (top < 8) top = py + 16;
    tip.style.left = Math.max(8, left) + 'px'; tip.style.top = top + 'px';
  }
  const nascondi = () => { if (tip) tip.hidden = true; };
  function showTip(host, i, cx, cy) {
    const pt = host._pts[i]; if (!pt) return;
    const svg = svgDi(host), rect = svg.getBoundingClientRect(), xh = svg.querySelector('.xh'), hl = svg.querySelector('.hl');
    if (host._near === 'x') { xh.setAttribute('x1', pt.x); xh.setAttribute('x2', pt.x); }
    hl.setAttribute('cx', pt.x); hl.setAttribute('cy', pt.y);
    etichetta(pt.v, pt.s, cx === undefined ? rect.left + pt.x : cx, cy === undefined ? rect.top + pt.y : cy);
    host._i = i;
  }
  function hideTip(host) {
    nascondi(); const svg = svgDi(host); if (!svg) return;
    const xh = svg.querySelector('.xh'), hl = svg.querySelector('.hl');
    if (xh) { xh.setAttribute('x1', -9); xh.setAttribute('x2', -9); } if (hl) { hl.setAttribute('cx', -9); hl.setAttribute('cy', -9); }
  }
  function wire(host) {
    host._wired = true;
    host.addEventListener('pointermove', e => {
      const pts = host._pts; if (!pts || !pts.length) return;
      const rect = svgDi(host).getBoundingClientRect(), px = e.clientX - rect.left, py = e.clientY - rect.top;
      let best = 0, bd = Infinity;
      for (let i = 0; i < pts.length; i++) { const d = host._near === 'x' ? Math.abs(pts[i].x - px) : Math.hypot(pts[i].x - px, (pts[i].y - py) * 1.6); if (d < bd) { bd = d; best = i; } }
      showTip(host, best, e.clientX, e.clientY);
    });
    host.addEventListener('pointerleave', () => hideTip(host));
    host.addEventListener('keydown', e => {
      const pts = host._pts; if (!pts || !pts.length) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); showTip(host, Math.max(0, Math.min(pts.length - 1, (host._i < 0 ? 0 : host._i) + (e.key === 'ArrowRight' ? 1 : -1)))); }
    });
    host.addEventListener('focus', () => { if (host._pts && host._pts.length && host.matches(':focus-visible')) showTip(host, Math.max(0, host._i)); });
    host.addEventListener('blur', () => hideTip(host));
  }
  const poly = (cls, pts) => '<polyline class="' + cls + '" points="' + pts.map(p => q(p[0]) + ',' + q(p[1])).join(' ') + '"/>';
  function fillRead(id, rows) {
    const dl = $(id); dl.textContent = '';
    for (const r of rows) { const d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = r[0]; dd.textContent = r[1]; d.appendChild(dt); d.appendChild(dd); dl.appendChild(d); }
  }
  const col = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

  /* Comandi collegati allo stato: ogni input con data-k="chiave" legge e scrive S[chiave].
     data-d = decimali dell'uscita, data-u = unità, data-log = cursore in scala logaritmica (min e max veri).
     Un bottone con data-set='{"a":3.2}' scrive più chiavi insieme. Restituisce aggiorna(), da chiamare se S cambia da fuori. */
  function lega(S, cambia) {
    const el = [...document.querySelectorAll('[data-k]')], chip = [...document.querySelectorAll('[data-set]')];
    const lim = i => i.dataset.log.split(',').map(Number);
    const val = i => { if (i.type === 'checkbox') return i.checked; if (i.type === 'radio' || i.tagName === 'SELECT') return i.value; const v = +i.value; if (i.dataset.log) { const [a, b] = lim(i); return a * Math.pow(b / a, v); } return v; };
    function aggiorna() {
      for (const i of el) {
        const v = S[i.dataset.k];
        if (i.type === 'checkbox') i.checked = v; else if (i.type === 'radio') i.checked = i.value === v;
        else if (i.dataset.log) { const [a, b] = lim(i); i.value = Math.log(v / a) / Math.log(b / a); }
        else if (document.activeElement !== i || i.type !== 'number') i.value = v;
        const o = i.parentElement.querySelector('output'); if (o && i.type === 'range') o.textContent = it(v, i.dataset.d === undefined ? 0 : +i.dataset.d) + (i.dataset.u || '');
      }
      for (const c of chip) { const s = JSON.parse(c.dataset.set); c.setAttribute('aria-pressed', String(Object.keys(s).every(k => typeof s[k] === 'number' ? Math.abs(s[k] - S[k]) < 1e-9 : s[k] === S[k]))); }
    }
    for (const i of el) {
      if (i.dataset.log) { i.min = 0; i.max = 1; i.step = 0.001; }
      i.addEventListener(i.type === 'range' || i.type === 'number' ? 'input' : 'change', () => {
        if (i.type === 'radio' && !i.checked) return;
        const v = val(i); if (typeof v === 'number' && !isFinite(v)) return;
        if (i.type === 'number' && (i.value === '' || (i.min !== '' && v < +i.min) || (i.max !== '' && v > +i.max))) return;
        S[i.dataset.k] = v; aggiorna(); cambia([i.dataset.k]);
      });
      if (i.type === 'number') i.addEventListener('blur', aggiorna);
    }
    for (const c of chip) c.addEventListener('click', () => { const s = JSON.parse(c.dataset.set); Object.assign(S, s); aggiorna(); cambia(Object.keys(s)); });
    aggiorna(); return aggiorna;
  }
  /* ridisegna quando cambia la larghezza o il tema */
  function osserva(disegna) {
    let lastW = 0, h = 0; const m = document.querySelector('main');
    new ResizeObserver(() => { if (m.clientWidth === lastW) return; lastW = m.clientWidth; clearTimeout(h); h = setTimeout(disegna, 60); }).observe(m);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', disegna);
    lastW = m.clientWidth;
  }
  /* La barra in cima dice in che sezione sei. Vuole <section id> con un h2, e nella barra gli elementi sez-n, sez-t,
     sez-su e sez-giu. Con data-usa="a x0" su una sezione, i comandi [data-comando] che non ci sono si sbiadiscono (o spariscono, con la classe solo-qui).
     I bottoni .piu aprono la riga di comandi .altri su schermo stretto. */
  function sezioni() {
    const sez = [...document.querySelectorAll('main > section[id]')], barra = document.querySelector('.rbar, .tbar'), com = [...document.querySelectorAll('[data-comando]')];
    let ora = -1, inCoda = false;
    const vai = (a, s, nome) => { if (s) { a.href = '#' + s.id; a.removeAttribute('aria-disabled'); a.title = nome + ': ' + s.querySelector('h2').textContent; } else { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); a.title = ''; } };
    function guarda() {
      inCoda = false; const y = barra.getBoundingClientRect().bottom + 90; let k = 0;
      sez.forEach((s, j) => { if (s.getBoundingClientRect().top <= y) k = j; });
      if (k === ora) return; ora = k;
      $('sez-n').textContent = (k + 1) + ' di ' + sez.length; $('sez-t').textContent = sez[k].querySelector('h2').textContent;
      vai($('sez-su'), sez[k - 1], 'Sezione prima'); vai($('sez-giu'), sez[k + 1], 'Sezione dopo');
      const usa = sez[k].dataset.usa; for (const c of com) { const no = usa !== undefined && !usa.split(' ').includes(c.dataset.comando); c.classList.toggle('spento', no); c.title = no ? 'Non cambia i grafici di questa sezione' : ''; }
    }
    /* su schermo largo la barra e' alta sempre come nella sezione che ha piu' comandi, cosi' la pagina non salta */
    let larga = 0;
    function pareggia() {
      larga = innerWidth; barra.style.minHeight = ''; if (larga <= 720) return;
      const prima = com.map(c => c.classList.contains('spento')); let m = 0;
      for (const s of sez) { const usa = s.dataset.usa; com.forEach(c => c.classList.toggle('spento', usa !== undefined && !usa.split(' ').includes(c.dataset.comando))); m = Math.max(m, barra.offsetHeight); }
      com.forEach((c, i) => c.classList.toggle('spento', prima[i])); barra.style.minHeight = m + 'px';
    }
    /* su schermo stretto l'altezza cambia: dopo un salto si rimette il titolo sotto la barra nuova */
    addEventListener('hashchange', () => setTimeout(() => { const s = $(location.hash.slice(1)); if (s && sez.includes(s)) s.scrollIntoView(); }, 60));
    document.querySelectorAll('.piu').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', String($(b.getAttribute('aria-controls')).classList.toggle('aperti')))));
    const presto = () => { if (!inCoda) { inCoda = true; requestAnimationFrame(guarda); } };
    new ResizeObserver(() => { document.documentElement.style.setProperty('--barra', barra.offsetHeight + 'px'); presto(); }).observe(barra);
    addEventListener('scroll', presto, { passive: true }); addEventListener('resize', () => { if (innerWidth !== larga) pareggia(); presto(); }); guarda(); pareggia(); document.fonts.ready.then(pareggia);
  }
  const ritardato = (fn, ms) => { let h = 0; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; };
  const tacche = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  return { $, q, n3, it, plot, mount, tela, cursore, etichetta, nascondi, showTip, hideTip, wire, poly, fillRead, col, lega, osserva, sezioni, ritardato, tacche };
})();
