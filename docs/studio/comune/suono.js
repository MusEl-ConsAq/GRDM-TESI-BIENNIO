/* Suono: tutto è calcolato in memoria (Float32Array) e poi suonato, così lo stesso segnale si può disegnare,
   riascoltare uguale e salvare in WAV. Script classico, come grafici.js. */
const Suono = (() => {
  const SR = 44100;
  /* numeri casuali ripetibili (mulberry32): stesso seme, stesso suono */
  const caso = seme => () => { seme = seme + 0x6D2B79F5 | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = u => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());

  const picco = canali => { let m = 0; for (const b of canali) for (let i = 0; i < b.length; i++) { const v = Math.abs(b[i]); if (v > m) m = v; } return m; };
  /* porta il picco a p (mai oltre), con 5 ms di dissolvenza ai bordi; un segnale nullo resta nullo */
  function rifinisci(canali, p) {
    const m = picco(canali), g = m > 1e-9 ? (p || 0.8) / m : 0, F = Math.round(0.005 * SR);
    for (const b of canali) { for (let i = 0; i < b.length; i++) b[i] *= g; for (let i = 0; i < F && i < b.length; i++) { b[i] *= i / F; b[b.length - 1 - i] *= i / F; } }
    return canali;
  }
  /* toglie la componente continua (passa-alto del primo ordine a 5 Hz) */
  function senzaContinua(b) { let x1 = b[0] || 0, y1 = 0; const R = 1 - 2 * Math.PI * 5 / SR; for (let i = 0; i < b.length; i++) { const x = b[i]; y1 = x - x1 + R * y1; x1 = x; b[i] = y1; } return b; }
  /* filtro del secondo ordine; fc(i / N) dà il taglio in Hz lungo il suono. tipo: 'pa' passa-alto, 'pb' passa-basso, 'pbanda' */
  function filtro(b, tipo, fc, Q) {
    Q = Q || 0.707; let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0, b1, b2, a1, a2;
    for (let i = 0; i < b.length; i++) {
      if (i % 64 === 0) {
        const w = 2 * Math.PI * Math.min(SR * 0.45, Math.max(5, fc(i / b.length))) / SR, c = Math.cos(w), al = Math.sin(w) / (2 * Q), a0 = 1 + al;
        if (tipo === 'pa') { b0 = (1 + c) / 2 / a0; b1 = -(1 + c) / a0; b2 = b0; } else if (tipo === 'pb') { b0 = (1 - c) / 2 / a0; b1 = (1 - c) / a0; b2 = b0; } else { b0 = al / a0; b1 = 0; b2 = -b0; }
        a1 = -2 * c / a0; a2 = (1 - al) / a0;
      }
      const x = b[i], y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; b[i] = y;
    }
    return b;
  }

  /* note: [{t, hz, amp, dur}] con un timbro neutro a quattro armonici che si spegne */
  function note(lista, dur) {
    const o = new Float32Array(Math.ceil(dur * SR));
    for (const n of lista) {
      const s0 = Math.round(n.t * SR), L = Math.round((n.dur + 0.12) * SR), w = 2 * Math.PI * n.hz / SR, tau = 0.35 * SR * Math.min(1.5, Math.sqrt(300 / n.hz)), A = Math.round(0.004 * SR), S = Math.round(0.11 * SR);
      for (let i = 0; i < L && s0 + i < o.length; i++) {
        const e = (i < A ? i / A : 1) * Math.exp(-i / tau) * (i > L - S ? (L - i) / S : 1);
        let v = Math.sin(w * i); if (n.hz < 5000) v += 0.35 * Math.sin(2 * w * i) + 0.15 * Math.sin(3 * w * i) + 0.06 * Math.sin(4 * w * i);
        o[s0 + i] += n.amp * e * v;
      }
    }
    return o;
  }
  /* grani presi da un file: [{t, pos, dur, amp, inv, fase, rate}] (secondi); inv = letto al contrario, fase = -1 rovescia il segno.
     L'inviluppo è quello di Di Scipio e Tisato, 1 - |cos|^p; con p = 2 è la finestra di Hann. La lettura rientra a capo del file. */
  function grani(src, lista, dur, p) {
    const o = new Float32Array(Math.ceil(dur * SR)), N = src.length; p = p || 2;
    for (const g of lista) {
      const s0 = Math.round(g.t * SR), L = Math.max(2, Math.round(g.dur * SR)), a = (g.amp === undefined ? 1 : g.amp) * (g.fase || 1), k = g.rate || 1, q0 = g.pos * SR;
      for (let i = 0; i < L && s0 + i < o.length; i++) {
        if (s0 + i < 0) continue;
        let r = q0 + (g.inv ? L - 1 - i : i) * k; r = ((r % N) + N) % N; const j = Math.floor(r), f = r - j;
        o[s0 + i] += a * (1 - Math.pow(Math.abs(Math.cos(Math.PI * i / (L - 1))), p)) * (src[j] * (1 - f) + src[j + 1 < N ? j + 1 : 0] * f);
      }
    }
    return o;
  }
  /* grani sinusoidali: [{t, hz, dur, amp}] con finestra di Hann */
  function sinusoidi(lista, dur) {
    const o = new Float32Array(Math.ceil(dur * SR));
    for (const g of lista) { const s0 = Math.round(g.t * SR), L = Math.max(2, Math.round(g.dur * SR)), w = 2 * Math.PI * g.hz / SR; for (let i = 0; i < L && s0 + i < o.length; i++) o[s0 + i] += (g.amp || 1) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / (L - 1))) * Math.sin(w * i); }
    return o;
  }

  /* una scena finta di dieci secondi, a strati: ronzio, passi, uccello, campana, traffico */
  function strati() {
    const N = 10 * SR, v = () => new Float32Array(N), rn = caso(7), key = v(), pas = v(), ucc = v(), cam = v(), tra = v();
    for (let i = 0; i < N; i++) { const t = i / SR; key[i] = 0.05 * Math.sin(2 * Math.PI * 100 * t) + 0.03 * Math.sin(2 * Math.PI * 150 * t + 1) + 0.015 * Math.sin(2 * Math.PI * 200 * t); }
    for (let k = 0; k < 14; k++) { const t0 = 0.4 + k * 0.55 + 0.03 * rn(), n = Math.round(0.11 * SR), f = k % 2 ? 1500 : 1150; let a = 0, b = 0; for (let i = 0; i < n; i++) { const z = rn() * 2 - 1, w = 2 * Math.PI * f / SR; a += w * (z - a - 0.6 * b); b += w * a; const j = Math.round(t0 * SR) + i; if (j < N) pas[j] += 0.35 * Math.exp(-i / SR / 0.018) * a + 0.4 * Math.exp(-i / SR / 0.02) * Math.sin(2 * Math.PI * 90 * i / SR); } }
    for (const [t0, g] of [[1.5, 1], [3.1, 0.8], [5.2, 1], [8.3, 0.9]]) for (let s = 0; s < 4; s++) { const n = Math.round(0.09 * SR), j0 = Math.round((t0 + s * 0.13) * SR); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += 2 * Math.PI * (3000 + 1400 * Math.sin(Math.PI * u) + 200 * s) / SR; if (j0 + i < N) ucc[j0 + i] += 0.16 * g * Math.sin(Math.PI * u) * Math.sin(ph); } }
    for (const t0 of [2.4, 6.6]) [[0.5, 1, 3], [1, 0.9, 2.2], [1.2, 0.6, 1.8], [1.5, 0.5, 1.3], [2, 0.5, 1], [2.74, 0.35, 0.7], [3.76, 0.25, 0.5], [5.4, 0.15, 0.3]].forEach(([k, a, d]) => { for (let i = 0, j = Math.round(t0 * SR); j < N; i++, j++) cam[j] += 0.16 * a * Math.min(1, i / 60) * Math.exp(-i / SR / d) * Math.sin(2 * Math.PI * 440 * k * i / SR); });
    let a = 0, b = 0; for (let i = 0; i < N; i++) { const z = rn() * 2 - 1; a += 0.05 * (z - a); b += 0.25 * (z - b); const t = i / SR; tra[i] = (a * 1.6 + b * 0.35) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 0.11 * t)); }
    return { key, pas, ucc, cam, tra };
  }
  /* la stessa scena mescolata, senza traffico */
  function scena() { const s = strati(), o = new Float32Array(10 * SR); for (const k of ['key', 'pas', 'ucc', 'cam']) for (let i = 0; i < o.length; i++) o[i] += s[k][i]; return rifinisci([o])[0]; }

  /* FFT sul posto, lunghezza potenza di 2 */
  function fft(re, im) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
    for (let L = 2; L <= n; L <<= 1) {
      const a = -2 * Math.PI / L, h = L >> 1;
      for (let k = 0; k < h; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < n; i += L) { const j = i + h, x = re[j] * c - im[j] * s, y = re[j] * s + im[j] * c; re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y; } }
    }
  }
  /* modulo dello spettro di un pezzo (finestra di Hann), 1 = sinusoide di ampiezza 1 */
  function spettro(b, da, n) {
    const re = new Float64Array(n), im = new Float64Array(n), m = new Float64Array(n / 2);
    for (let i = 0; i < n; i++) re[i] = (b[da + i] || 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n));
    fft(re, im); for (let i = 0; i < n / 2; i++) m[i] = Math.hypot(re[i], im[i]) * 4 / n;
    return m;
  }
  function spettroMedio(b, n) { const m = new Float64Array(n / 2), K = Math.min(60, Math.max(1, Math.floor(b.length / n * 2))); for (let k = 0; k < K; k++) { const s = spettro(b, Math.floor(k * Math.max(0, b.length - n) / Math.max(1, K - 1)), n); for (let i = 0; i < m.length; i++) m[i] += s[i] * s[i] / K; } return m.map(Math.sqrt); }
  /* baricentro dello spettro in Hz */
  function centroide(b, da, L) { let n = 1024; while (n < L && n < 8192) n *= 2; const m = spettro(b, da, n); let a = 0, s = 0; for (let i = 1; i < m.length; i++) { a += m[i] * m[i] * i; s += m[i] * m[i]; } return s > 0 ? a / s * SR / n : 0; }
  /* disegna lo spettrogramma su una tela di G: frequenza in scala logaritmica */
  function spettrogramma(c, p, b, f0, f1) {
    const n = 2048, W = Math.floor(p.w - p.m.l - p.m.r), H = Math.floor(p.h - p.m.t - p.m.b), cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'), im = x.createImageData(W, H), hex = G.col('--series'), [R, V, A] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    for (let i = 0; i < W; i++) {
      const m = spettro(b, Math.floor(i / W * b.length) - n / 2, n);
      for (let j = 0; j < H; j++) {
        const f = f0 * Math.pow(f1 / f0, 1 - j / H), f2 = f0 * Math.pow(f1 / f0, 1 - (j - 1) / H), k0 = Math.floor(f * n / SR), k1 = Math.max(k0 + 1, Math.ceil(f2 * n / SR)); let v = 0;
        for (let k = k0; k < k1 && k < m.length; k++) if (m[k] > v) v = m[k];
        const q = 4 * (j * W + i); im.data[q] = R; im.data[q + 1] = V; im.data[q + 2] = A; im.data[q + 3] = 255 * Math.min(1, Math.max(0, (20 * Math.log10(v + 1e-9) + 70) / 60));
      }
    }
    x.putImageData(im, 0, 0); c.drawImage(cv, p.m.l, p.m.t);
  }

  function wav(canali) {
    const n = canali[0].length, C = canali.length, d = new DataView(new ArrayBuffer(44 + n * C * 2)), t = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
    t(0, 'RIFF'); d.setUint32(4, 36 + n * C * 2, true); t(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, C, true); d.setUint32(24, SR, true); d.setUint32(28, SR * C * 2, true); d.setUint16(32, C * 2, true); d.setUint16(34, 16, true); t(36, 'data'); d.setUint32(40, n * C * 2, true);
    for (let i = 0; i < n; i++) for (let c = 0; c < C; c++) d.setInt16(44 + (i * C + c) * 2, Math.max(-1, Math.min(1, canali[c][i])) * 32767, true);
    return d.buffer;
  }

  /* ---------- il lettore ---------- */
  let ctx = null, attivo = null, volume = 0.5;
  const contesto = () => { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)({ sampleRate: SR }); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
  /* rendi() restituisce i canali già rifiniti; tempo(t) è chiamata mentre suona (t in secondi, null quando si ferma).
     sporca() va chiamata quando cambia qualcosa: il suono si ricalcola al prossimo ascolto, o subito se sta suonando. */
  function lettore(host, o) {
    host.classList.add('lettore');
    host.innerHTML = '<button class="btn" type="button">Ascolta</button><input class="pos" type="range" min="0" max="1" step="0.001" value="0" aria-label="Posizione"><output></output>' +
      '<label class="chk"><input type="checkbox" class="ciclo"> a ciclo</label><label class="chk">volume <input class="vol" type="range" min="0" max="1" step="0.01"></label><button class="wav" type="button">salva WAV</button>';
    const [bt, pos, out, ciclo, vol, salva] = ['.btn', '.pos', 'output', '.ciclo', '.vol', '.wav'].map(s => host.querySelector(s));
    let canali = null, src = null, gn = null, t0 = 0, da = 0, raf = 0; ciclo.checked = !!o.ciclo; vol.value = volume;
    const buf = () => canali || (canali = o.rendi()), durata = () => canali ? canali[0].length / SR : 0;
    const scrivi = () => { const d = durata(); out.textContent = canali ? G.it(da, 1) + ' / ' + G.it(d, 1) + ' s' : ''; pos.value = d ? da / d : 0; };
    function spegni() { cancelAnimationFrame(raf); if (src) { src.onended = null; const g = gn, s = src, n = ctx.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + 0.02); s.stop(n + 0.03); src = null; } }
    function ferma() { spegni(); bt.textContent = 'Ascolta'; if (attivo === L) attivo = null; da = 0; scrivi(); if (o.tempo) o.tempo(null); }
    function giro() {
      if (!src) return; const d = durata(); da = ctx.currentTime - t0; if (da < 0) da = 0; if (ciclo.checked) da %= d; else if (da >= d) { ferma(); return; }
      scrivi(); if (o.tempo) o.tempo(da); raf = requestAnimationFrame(giro);
    }
    function suona(daDove) {
      if (attivo && attivo !== L) attivo.ferma(); spegni(); attivo = L;
      const c = contesto(), ca = buf(), b = c.createBuffer(ca.length, ca[0].length, SR); ca.forEach((x, i) => b.copyToChannel(x, i));
      da = Math.min(daDove || 0, Math.max(0, durata() - 0.01));
      src = c.createBufferSource(); gn = c.createGain(); gn.gain.value = volume; src.buffer = b; src.loop = ciclo.checked; src.connect(gn); gn.connect(c.destination); src.start(c.currentTime + 0.02, da); t0 = c.currentTime + 0.02 - da;
      bt.textContent = 'Ferma'; raf = requestAnimationFrame(giro);
    }
    const riparti = G.ritardato(() => { if (src) { canali = null; buf(); suona(da); } }, 160);
    bt.addEventListener('click', () => src ? ferma() : suona(pos.value * durata()));
    pos.addEventListener('input', () => { buf(); if (src) suona(pos.value * durata()); else { da = pos.value * durata(); scrivi(); if (o.tempo) o.tempo(da); } });
    ciclo.addEventListener('change', () => { if (src) suona(da); });
    vol.addEventListener('input', () => { volume = +vol.value; document.querySelectorAll('.lettore .vol').forEach(v => { v.value = volume; }); if (attivo) attivo.volume(); });
    salva.addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([wav(buf())], { type: 'audio/wav' })); a.download = (o.nome || 'studio') + '.wav'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
    const L = { ferma, suona, sporca: () => { if (src) riparti(); else { canali = null; da = 0; scrivi(); } }, canali: buf, inCorso: () => !!src, volume: () => { if (gn) gn.gain.value = volume; } };
    scrivi(); return L;
  }
  /* legge un file audio scelto da chi usa la pagina; resta sul computer. Primo canale, tagliato a max secondi */
  async function apri(file, max) {
    const b = await contesto().decodeAudioData(await file.arrayBuffer()), n = Math.min(b.length, Math.round((max || 60) * SR)), o = new Float32Array(n);
    for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) o[i] += d[i] / b.numberOfChannels; }
    return o;
  }
  return { SR, strati, scena, caso, gauss, picco, rifinisci, senzaContinua, filtro, note, grani, sinusoidi, fft, spettro, spettroMedio, centroide, spettrogramma, wav, lettore, apri };
})();
if (typeof module !== 'undefined') module.exports = Suono;
