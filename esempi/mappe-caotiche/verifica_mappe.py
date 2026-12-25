#!/usr/bin/env python3
"""Verifica i numeri del capitolo 7 sulle mappe caotiche di PGE.

Uso:  python esempi/mappe-caotiche/verifica_mappe.py

PGE_DIR (default ../PythonGranularEngine) indica il repo del motore: se ne usano src/ e
refs/ (il campione `voice.wav`). Serve una versione con le mappe caotiche (da ace4ce8 in
poi): sulla 9.1.0 lo script si ferma e lo dice. Ogni sezione controlla con `assert` una
parte del capitolo, sul motore vero, e stampa i numeri che controlla:
  1. il problema: la retta del puntatore, le deviazioni e le attese senza memoria;
  2. il catalogo: `r`, intervallo dei valori, `x0`;
  3. l'intervallo che la mappa usa davvero;
  4. le quattro attese a r = 3,5 e la densita' che ne emerge;
  5. i tre modi di avanzare;
  6. lo stato per voce, e `scatter`;
  7. l'indipendenza dal seme;
  8. cio' che si esclude, e cio' che resta fuori;
  9. i tre esempi: caos_onset, caos_posizione, caos_durata;
 10. la sequenza rimescolata;
 11. le tre coppie a `r` fermo di granulation-studies, e il limite dell'autocorrelazione;
 12. i listati YAML del capitolo: ognuno si carica e da' dei grani.

L'autocorrelazione e' sempre la correlazione di Pearson fra ogni valore e il successivo.
`sine` e `circle` non entrano nei confronti esatti: su un'altra macchina i passi possono
essere diversi.
"""
import random
import re
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf
import yaml

# rimescola.py controlla che il motore ci sia e abbia le mappe, e lo mette in sys.path
from rimescola import AQUI, REFS, NonRimescolabile, carica, onset, rimescola

from pge.maps.catalog import MAP_KINDS, SIN_BASED_TYPES
from pge.maps.map_set import MAP_TRANSIENT_DEFAULT
from pge.shared.exceptions import EngineError

ESEMPI = AQUI.parent
FILE = sf.info(f"{REFS}/voice.wav").duration      # durata di voice.wav, in secondi
IOT = "(0.020 + 0.180*m1)"                        # la fascia 20-200 ms


def stream(sid="a", **chiavi):
    return {"stream_id": sid, "sample": "voice.wav", **chiavi}


def genera(*stream_, seed=1441):
    """Gli stream generati di un documento scritto come dizionari."""
    with tempfile.TemporaryDirectory() as d:
        p = Path(d, "t.yml")
        testa = {} if seed is None else {"seed": seed}
        p.write_text(yaml.safe_dump({**testa, "streams": list(stream_)}), encoding="utf-8")
        return carica(p).streams


def rifiuta(**chiavi):
    """Il tipo dell'errore con cui il motore rifiuta uno stream (None se lo accetta)."""
    try:
        genera(stream(duration=2.0, **chiavi))
    except EngineError as e:
        return type(e).__name__
    return None


def logistica(r, **altro):
    return {"m1": {"type": "logistic", "r": r, **altro}}


def valori(s, voce=0):
    """I valori della mappa letti dai grani di uno stream con `volume: (m1)`."""
    return np.array([g.volume for g in s.voices[voce]])


def attese(s, voce=0):
    return np.diff([g.onset for g in s.voices[voce]])


def con_iot(r, duration=12.0):
    """Le attese in ms di uno stream guidato dalla logistica, scritte 20-200 ms."""
    return 1000 * attese(genera(stream(duration=duration, maps=logistica(r),
                                       grain={"iot": IOT, "duration": 0.05}))[0])


def autocorrelazione(v):
    return float(np.corrcoef(v[:-1], v[1:])[0, 1])


def iterata(r, n, x):
    """n passi della logistica scritti qui, senza il motore: il confronto indipendente."""
    for _ in range(n):
        x = r * x * (1 - x)
    return x


def vicino(misura, atteso, decimali):
    """Vero se la misura, arrotondata, e' il numero che il capitolo stampa."""
    return round(float(misura), decimali) == atteso


def ok(msg):
    print("ok  ", msg)


# 1. Il problema ----------------------------------------------------------------------------
def problema():
    # Come in docs/explanation/mappe-caotiche.md: campione di 4 s, densita' 20. Il documento
    # non dice durata, seme e banda delle sue misure: qui sono dichiarati.
    with tempfile.TemporaryDirectory() as d:
        sf.write(f"{d}/quattro.wav", np.zeros(4 * 48000), 48000)

        def misura(durata, seed, **altro):
            p = Path(d, "t.yml")
            p.write_text(yaml.safe_dump({"seed": seed, "streams": [
                {"stream_id": "a", "sample": "quattro.wav", "duration": durata, "density": 20,
                 "grain": {"duration": 0.05}, **altro}]}), encoding="utf-8")
            s = carica(p, d).streams[0]
            p_ = np.array([g.pointer_pos for g in s.voices[0]])
            return attese(s), (p_ - onset(s) + 2) % 4 - 2      # attese, scarti dalla retta p = t

        a, scarti = misura(30.0, 1441)
        assert np.abs(scarti).max() < 1e-9 and np.allclose(a, 0.05)
        ok(f"densita' 20, campione di 4 s: posizione sulla retta p = t, scarto massimo {np.abs(scarti).max():g} s")

        caso = dict(distribution=1, pointer={"offset_range": 0.1})
        a, scarti = misura(600.0, 1441, **caso)
        lunghi = autocorrelazione(scarti), autocorrelazione(a)
        assert vicino(lunghi[0], -0.008, 3) and vicino(lunghi[1], -0.006, 3)
        ok(f"con offset_range 0,1 e distribution 1, su {len(scarti)} grani (600 s, seme 1441): "
           f"autocorrelazione delle deviazioni {lunghi[0]:+.3f}, delle attese {lunghi[1]:+.3f}")

        # Il numero del documento di PGE e' quello di una realizzazione: su 30 s cambia col seme
        brevi = [misura(30.0, seed, **caso) for seed in range(1, 41)]
    for nome, k, documento in (("deviazioni", 1, -0.04), ("attese", 0, 0.016)):
        v = np.array([autocorrelazione(b[k]) for b in brevi])
        assert abs(v.mean()) < 0.02 and v.min() < documento < v.max()
        ok(f"{nome}, quaranta semi su 30 s: media {v.mean():+.3f}, da {v.min():+.3f} a {v.max():+.3f}; "
           f"il documento di PGE da' {documento:+g}")


# 2. Il catalogo ----------------------------------------------------------------------------
def catalogo():
    tabella = {                 # r, intervallo dei valori, x0
        "logistic": ((2.5, 4.0), (0.0, 1.0), 0.3),
        "tent": ((2.5, 3.999), (0.0, 1.0), 0.3),
        "sine": ((0.0, 4.0), (-1.0, 1.0), 0.1),
        "cubic": ((1.5, 3.0), (-1.2, 1.2), 0.3),
        "henon": ((0.8, 1.4), (-1.3, 1.4), 0.1),
        "circle": ((0.0, 1.0), (0.0, 1.0), 0.2),
    }
    assert set(MAP_KINDS) == set(tabella)
    assert SIN_BASED_TYPES == ("sine", "circle") and MAP_TRANSIENT_DEFAULT == 300
    for tipo, (r, intervallo, x0) in tabella.items():
        k = MAP_KINDS[tipo]
        assert (k.r_range, k.value_range, k.x0) == (r, intervallo, x0), tipo
        # i valori restano davvero nell'intervallo, per tutti gli r dichiarati
        xs, ys = [], []
        for rr in np.linspace(*r, 121):
            x, y = k.x0, k.y0
            for i in range(MAP_TRANSIENT_DEFAULT + 200):
                x, y = k.advance(x, y, float(rr))
                if i >= MAP_TRANSIENT_DEFAULT:
                    xs.append(x)
                    ys.append(y)
        assert intervallo[0] <= min(xs) and max(xs) <= intervallo[1], tipo
        seconda = ""
        if k.variables == 2:
            assert k.y_range == (-0.39, 0.42) and k.y0 == 0.1
            assert k.y_range[0] <= min(ys) and max(ys) <= k.y_range[1]
            seconda = f"; m1.y fra {min(ys):.2f} e {max(ys):.2f}, dichiarato {k.y_range[0]:g}...{k.y_range[1]:g}"
        ok(f"{tipo}: r {r[0]:g}-{r[1]:g}, valori {intervallo[0]:g}...{intervallo[1]:g} "
           f"(percorsi {min(xs):.2f}...{max(xs):.2f}), x0 {x0:g}{seconda}")

    scritta = genera(stream(duration=2.0, density=20, volume="(m1)",
                            maps={"m1": {"type": "custom", "x": "r*x*(1-x)", "r": 3.9, "x0": 0.3}}))[0]
    di_catalogo = genera(stream(duration=2.0, density=20, volume="(m1)", maps=logistica(3.9)))[0]
    assert np.allclose(valori(scritta)[:10], valori(di_catalogo)[:10], atol=1e-9)
    ok("custom: la logistica scritta a mano da' gli stessi valori di quella del catalogo")


# 3. L'intervallo usato davvero ---------------------------------------------------------------
def intervallo_usato():
    v = con_iot(3.8)
    assert vicino(v.min(), 53, 0) and vicino(v.max(), 191, 0)
    # I bordi veri della logistica: il massimo e' r/4, il minimo l'immagine del massimo
    alto = 20 + 180 * iterata(3.8, 1, 0.5)
    basso = 20 + 180 * iterata(3.8, 2, 0.5)
    lungo = con_iot(3.8, duration=60.0)
    assert basso <= lungo.min() < v.min() and v.max() <= lungo.max() <= alto
    assert vicino(basso, 52.49, 2) and vicino(alto, 191.0, 2) and lungo.min() - basso < 0.01
    ok(f"r = 3,8, scritto 20-200 ms: su 12 s usa {v.min():.2f}-{v.max():.2f} ms (53-191), "
       f"su 60 s {lungo.min():.2f}-{lungo.max():.2f}; i bordi della mappa sono {basso:.2f} e {alto:.2f}")

    v = con_iot(3.2)
    due = np.unique(np.round(v, 6))
    assert len(due) == 2 and vicino(due[0], 112, 0) and vicino(due[1], 164, 0)
    ok(f"r = 3,2: due valori soli, {due[0]:.2f} e {due[1]:.2f} ms")
    fisso = np.unique(np.round(con_iot(2.9), 6))
    assert len(fisso) == 1 and vicino(fisso[0], 137.93, 2)
    caos = con_iot(3.9)
    assert len(np.unique(np.round(caos, 6))) == len(caos)
    ok(f"r = 2,9: un valore solo, {fisso[0]:.2f} ms; r = 3,9: {len(caos)} attese, tutte diverse")


# 4. Le attese a r = 3,5 ----------------------------------------------------------------------
def quattro_attese():
    x = valori(genera(stream(duration=2.0, density=20, volume="(m1)", maps=logistica(3.5)))[0])[:4]
    assert [round(float(k), 3) for k in x] == [0.827, 0.501, 0.875, 0.383]
    v = con_iot(3.5)
    assert [round(float(k)) for k in v[:4]] == [169, 110, 177, 89] and np.allclose(v[4:], v[:-4])
    media, lenta, fitta = 4000 / v[:4].sum(), 1000 / v.max(), 1000 / v.min()
    assert vicino(media, 7.3, 1) and vicino(lenta, 5.6, 1) and vicino(fitta, 11.2, 1)
    ok("r = 3,5: valori " + ", ".join(f"{k:.3f}" for k in x) + "; attese "
       + ", ".join(f"{k:.4f}" for k in v[:4]) + f" ms, in ciclo ({v[:4].sum():.2f} ms)")
    ok(f"la densita' che emerge: {media:.3f} grani al secondo in media, fra {lenta:.3f} e {fitta:.3f}")


# 5. I tre modi di avanzare -------------------------------------------------------------------
def tre_modi():
    B = dict(duration=6.0, volume="(m1)", grain={"duration": 0.02})

    def letti(density, mappa, r):
        s = genera(stream(**B, density=density, maps=logistica(r, **mappa)))[0]
        return onset(s), valori(s)

    # per grano: conta i grani, non il tempo
    (_, rada), (_, fitta) = letti(10, {}, 3.9), letti(20, {}, 3.9)
    n = len(rada)
    assert np.array_equal(rada, fitta[:n])
    assert np.allclose(rada[:20], [iterata(3.9, 301 + k, 0.3) for k in range(20)], atol=1e-9)
    ok(f"clock: grain: a densita' doppia gli stessi {n} valori in meta' tempo; il primo grano legge il passo 301")

    # a orologio: una funzione del tempo, ferma fra un passo e l'altro
    (t1, v1), (t2, v2) = letti(40, {"clock": 8}, 3.9), letti(80, {"clock": 8}, 3.9)
    passo = np.floor(t1 * 8 + 1e-6).astype(int)
    assert all(len(set(v1[passo == k])) == 1 for k in set(passo))
    assert len(set(v1)) == len(set(passo)) == 48
    comuni = min(len(v1), len(v2[::2]))
    assert np.allclose(t1[:comuni], t2[::2][:comuni]) and np.array_equal(v1[:comuni], v2[::2][:comuni])
    ok("clock: 8: 48 valori in 6 s, fermi per 125 ms (cinque grani a densita' 40); "
       "a densita' doppia, allo stesso istante lo stesso valore")
    s = genera(stream(duration=12.0, density=10, maps=logistica(3.9, clock=[[0, 2], [12, 20]])))[0]
    passi = np.array(s.map_set.step_times("m1", 12.0))
    passi = passi[passi < 12.0 - 1e-6]
    assert len(passi) == 132 and np.diff(passi)[0] > 5 * np.diff(passi)[-1]
    ok(f"clock da 2 a 20 passi al secondo in 12 s: {len(passi)} passi, "
       f"il primo intervallo {1000 * np.diff(passi)[0]:.0f} ms, l'ultimo {1000 * np.diff(passi)[-1]:.0f} ms")

    # iterate: si riparte da x0 a ogni grano, e a muovere il valore e' solo r
    _, fermo = letti(20, {"iterate": 7}, 3.9)
    assert len(set(fermo)) == 1 and abs(fermo[0] - iterata(3.9, 7, 0.3)) < 1e-9
    r = [[0, 3.0], [6, 4.0]]
    t, mosso = letti(20, {"iterate": 7}, r)
    assert np.allclose(mosso, [iterata(3.0 + k / 6, 7, 0.3) for k in t], atol=1e-9) and len(set(mosso)) > 100
    ok(f"iterate: 7 con r fermo: tutti i grani leggono {fermo[0]:.3f}; con r da 3 a 4 e' la settima iterata di r(t)")
    assert rifiuta(maps=logistica(3.9, clock="grain", iterate=7)) == "MapConfigError"
    ok("clock e iterate insieme: MapConfigError")

    # l'anello: la mappa decide l'attesa, e l'attesa decide quando la mappa avanza
    s = genera(stream(duration=6.0, maps=logistica(3.9), volume="(m1)", grain={"iot": IOT, "duration": 0.02}))[0]
    assert np.allclose(attese(s), 0.020 + 0.180 * valori(s)[:-1]) and np.array_equal(valori(s)[:20], fitta[:20])
    ok("grain.iot su clock: grain: l'attesa dopo un grano e' il valore letto da quel grano, nella stessa sequenza")


# 6. Le voci ----------------------------------------------------------------------------------
def voci():
    B = dict(duration=10.0, volume="(m1)", maps=logistica(3.9))
    s = genera(stream(**B, density=20, distribution=1, grain={"duration": 0.02},
                      voices={"num_voices": 3, "scatter": 1}))[0]
    n = min(len(v) for v in s.voices)
    t = [np.array([g.onset for g in v[:n]]) for v in s.voices]
    assert np.abs(t[0] - t[1]).max() > 0.1 and np.abs(t[0] - t[2]).max() > 0.1
    assert np.array_equal(valori(s, 0)[:n], valori(s, 1)[:n]) and np.array_equal(valori(s, 0)[:n], valori(s, 2)[:n])
    ok(f"tre voci, scatter 1, attese casuali: gli onset si allontanano fino a "
       f"{max(np.abs(t[0] - t[1]).max(), np.abs(t[0] - t[2]).max()):.2f} s, "
       f"ma il k-esimo grano di ogni voce legge lo stesso valore: uno stato per voce, dallo stesso x0")

    def onset_voci(scatter):
        s = genera(stream(**B, grain={"iot": IOT, "duration": 0.02}, voices={"num_voices": 3, "scatter": scatter}))[0]
        return [[g.onset for g in v] for v in s.voices]
    uno, zero = onset_voci(1), onset_voci(0)
    assert len(uno) == 3 and np.allclose(uno, [zero[0]] * 3, atol=1e-9, rtol=0)
    ok(f"con grain.iot sulla mappa, scatter 1 non sposta niente: gli stessi {len(uno[0])} onset per le tre voci")


# 7. Il seme ----------------------------------------------------------------------------------
def seme():
    def grani(seed, sid="a"):
        s = genera(stream(sid, duration=12.0, maps=logistica(3.9), pointer={"position": "(m1)"},
                          grain={"iot": IOT, "duration": "(0.020 + 0.080*m1)"}), seed=seed)[0]
        return [(g.onset, g.duration, g.pointer_pos) for g in s.voices[0]]
    uno = grani(1441)
    assert uno == grani(1) == grani(None) == grani(1441, sid="b")
    casuali = [attese(genera(stream(duration=12.0, density=20, distribution=1), seed=k)[0])[:50] for k in (1441, 1)]
    assert not np.allclose(*casuali)
    ok(f"gli stessi {len(uno)} grani con seme 1441, 1 e senza seme, e in uno stream con un altro nome; "
       "le attese casuali invece cambiano")


# 8. Cio' che si esclude ----------------------------------------------------------------------
def esclusioni():
    m = logistica(3.9)
    for chiavi in ({"density": 20}, {"fill_factor": 2}, {"distribution": 0}):
        assert rifiuta(maps=m, grain={"iot": IOT}, **chiavi) == "InvalidFieldValueError", chiavi
    for chiavi in ({"start": 0}, {"speed_ratio": 1}):
        assert rifiuta(maps=m, pointer={"position": "(m1)", **chiavi}) == "InvalidFieldValueError", chiavi
    assert rifiuta(maps=m, grain={"iot": IOT}, pointer={"position": "(m1)"}) is None
    ok("grain.iot con density, fill_factor o distribution, e pointer.position con start o speed_ratio: "
       "InvalidFieldValueError")

    def posizione(p, **finestra):
        s = genera(stream(duration=1.0, density=20, grain={"duration": 0.02}, pointer={"position": p, **finestra}))[0]
        return s.voices[0][0].pointer_pos
    assert abs(posizione(1.25) - 0.25 * FILE) < 1e-9 and abs(posizione(-0.25) - 0.75 * FILE) < 1e-9
    assert abs(posizione(0.5, loop_start=0.4, loop_end=0.9) - 0.65) < 1e-9
    ok("pointer.position: 0,5 in una finestra fra 0,4 e 0,9 s e' 0,65 s; 1,25 rientra a 0,25 e -0,25 a 0,75")

    for chiavi in ({"grain": {"duration": 0.05, "duration_range": "(0.01*m1)"}}, {"volume_range": "(3*m1)"},
                   {"pointer": {"speed_ratio": "(m1)"}},
                   {"pointer": {"loop_start": "(m1)", "loop_dur": 0.1}}):
        assert rifiuta(maps=m, **chiavi) == "ExpressionError", chiavi
    ok("una mappa dentro una banda `_range`, su speed_ratio o sui bordi del loop: ExpressionError")
    assert rifiuta(maps=m, grain={"duration": "(0.02 + 0.08*m1)", "duration_range": 0.01}) is None
    ok("una banda `_range` sopra un'espressione e' ammessa")


# 9. I tre esempi -----------------------------------------------------------------------------
def esempi():
    def esempio(nome):
        return carica(ESEMPI / nome / f"{nome}.yml").streams

    caso, mappa = esempio("caos_onset")
    v = 1000 * attese(mappa)
    r, r_caso = autocorrelazione(v), autocorrelazione(attese(caso))
    assert len(caso.voices[0]) == 104 and len(mappa.voices[0]) == 87
    assert vicino(v.min(), 41, 0) and vicino(v.max(), 194, 0)
    assert vicino(r, -0.66, 2) and vicino(r_caso, 0.17, 2)
    ok(f"caos_onset: caso {len(caso.voices[0])} grani (autocorrelazione {r_caso:+.2f}); mappa "
       f"{len(mappa.voices[0])} grani, attese {v.min():.1f}-{v.max():.1f} ms, autocorrelazione {r:+.2f}")
    # il ritardo: con r che si muove l'alternanza si apre dopo il valore di r in cui c'e' a r fermo
    r_t = 2.9 + 1.1 * (onset(mappa)[1:-1] - mappa.onset) / 12      # r al grano da cui parte la seconda attesa
    salto = np.abs(np.diff(v))
    a_32, primo = salto[np.abs(r_t - 3.2).argmin()], r_t[np.argmax(salto > 10)]
    assert a_32 < 1 and vicino(primo, 3.36, 2)
    ok(f"caos_onset: a r = 3,2 due attese successive differiscono di {a_32:.2f} ms; "
       f"piu' di 10 ms la prima volta a r = {primo:.3f}")

    s, = esempio("caos_posizione")
    p = np.array([g.pointer_pos for g in s.voices[0]]) / FILE
    assert len(p) == 239 and vicino(p.min(), 0.19, 2) and vicino(p.max(), 0.95, 2)
    ok(f"caos_posizione: {len(p)} grani, posizione fra {p.min():.4f} e {p.max():.4f} della finestra")
    # quasi un ciclo di cinque: quanto dista ogni lettura da quella di cinque grani dopo (20 grani al secondo)
    cinque = np.abs(p[5:] - p[:-5])
    vicini = cinque < 0.06
    assert vicini[1:21].all() and not vicini[0]
    tratti = [m.span() for m in re.finditer("1{5,}", "".join("01"[int(k)] for k in vicini[:60]))]
    assert len(tratti) == 3
    ok(f"caos_posizione: nel primo secondo, tolto il primo grano, al massimo {cinque[1:21].max():.3f} dalla lettura di "
       "cinque grani dopo; tratti cosi' nei primi 3 s: " + ", ".join(f"{a / 20:.2f}-{b / 20:.2f} s" for a, b in tratti))

    s, = esempio("caos_durata")
    g = s.voices[0]
    a, d, vol = 1000 * attese(s), 1000 * np.array([x.duration for x in g]), np.array([x.volume for x in g])
    assert len(g) == 140
    for x in (a, d):
        assert vicino(x.min(), 26.8, 1) and vicino(x.max(), 118.3, 1)
    assert np.allclose(a, d[:-1], atol=1e-6)                           # attesa = durata, grano per grano
    assert np.allclose(vol, -18 + 12 * (d - 20) / 100, atol=1e-6)      # e il volume sta sulla stessa retta
    correlazioni = np.corrcoef([a, d[:-1], vol[:-1]])
    assert np.allclose(correlazioni, 1)
    ok(f"caos_durata: {len(g)} grani, attesa e durata fra {d.min():.1f} e {d.max():.1f} ms, volume fra "
       f"{vol.min():.1f} e {vol.max():.1f} dB; correlazione fra i tre {correlazioni.min():.3f}")
    s = genera(stream(duration=60.0, density=20, volume="(m1)", grain={"duration": "(0.020 + 0.100*m2)"},
                      maps={**logistica(3.9), "m2": {"type": "tent", "r": 3.9}}))[0]
    due = float(np.corrcoef(valori(s), [x.duration for x in s.voices[0]])[0, 1])
    assert abs(due) < 0.1
    ok(f"due mappe di tipo diverso su due parametri: correlazione {due:+.3f}")


# 10. La sequenza rimescolata -----------------------------------------------------------------
def rimescolata():
    with tempfile.TemporaryDirectory() as d:
        uscita = Path(d, "rimescolata.yml")

        # la prova dell'appendice B del piano: r fermo a 3,9, 12 secondi, seme 1
        prova = Path(d, "prova.yml")
        prova.write_text(yaml.safe_dump({"seed": 1441, "streams": [stream(
            "prova", duration=12.0, maps=logistica(3.9), grain={"iot": IOT, "duration": 0.05})]}), encoding="utf-8")
        confronta(prova, uscita, "prova", seme=1, grani=95, prima=-0.51, dopo=-0.13)

        # senza il grano in piu' nella `duration` gli ultimi due grani cadono
        corta = yaml.safe_load(uscita.read_text(encoding="utf-8"))
        corta["streams"][0]["duration"] -= 0.05
        uscita.write_text(yaml.safe_dump(corta), encoding="utf-8")
        assert len(carica(uscita).streams[0].voices[0]) == 93
        ok("senza allungare `duration` di un grano ne restano 93: gli ultimi due cadono")

        esempio = ESEMPI / "caos_onset" / "caos_onset.yml"
        confronta(esempio, uscita, "mappa", seme=1441, grani=87, prima=-0.66, dopo=-0.14)
        prima, dopo = carica(esempio).streams[0], carica(uscita).streams[0]
        assert np.array_equal(onset(prima), onset(dopo))
        ok("caos_onset: lo stream `caso` non cambia")

        for nome in ("caos_durata", "caos_posizione"):
            try:
                rimescola(ESEMPI / nome / f"{nome}.yml", uscita)
            except NonRimescolabile:
                continue
            raise AssertionError(f"{nome} non andava rimescolato")
        ok("rimescola.py rifiuta caos_durata (la mappa guida anche durata e volume) e caos_posizione (non ha grain.iot)")


# 11. Le tre coppie, e il limite dell'autocorrelazione ------------------------------------------
def coppie():
    # Gli stream di granulation-studies, studies/caos_logistica: qui su voice.wav, che non cambia le attese
    with tempfile.TemporaryDirectory() as d:
        prova, uscita = Path(d, "coppia.yml"), Path(d, "rimescolata.yml")
        for r, grani, prima, dopo in ((3.5, 147, -0.95, -0.03), (3.57, 147, -0.91, -0.03), (3.9, 159, -0.51, 0.01)):
            prova.write_text(yaml.safe_dump({"seed": 1441, "streams": [stream(
                "coppia", duration=20.0, maps=logistica(r), grain={"iot": IOT, "duration": 0.05},
                pointer={"speed_ratio": 0, "start": 0.5})]}), encoding="utf-8")
            confronta(prova, uscita, "coppia", seme=1441, grani=grani, prima=prima, dopo=dopo)
        a, b = (1000 * attese(carica(p).streams[0]) for p in (prova, uscita))
    mille = [autocorrelazione(random.Random(k).sample(list(a), len(a))) for k in range(1000)]
    assert vicino(max(mille, key=abs), -0.29, 2)
    dopo_a, dopo_b = a[1:][a[:-1] > 180], b[1:][b[:-1] > 180]
    # il limite vero: il valore che segue 180 ms, e la logistica scende da li' in poi
    limite = 20 + 180 * iterata(3.9, 1, 160 / 180)
    assert len(dopo_a) == 42 and dopo_a.max() <= limite < 90 and vicino(dopo_b.max(), 195, 0)
    ok(f"r = 3,9, 20 s: dopo {len(dopo_a)} attese oltre 180 ms la seguente arriva al massimo a {dopo_a.max():.1f} ms "
       f"(limite {limite:.1f}); nella rimescolata a {dopo_b.max():.1f}")
    v = con_iot(4.0, duration=600.0)
    x = (v - 20) / 180
    assert len(v) == 5406 and vicino(autocorrelazione(v), -0.01, 2) and np.allclose(x[1:], 4 * x[:-1] * (1 - x[:-1]))
    ok(f"r = 4, {len(v)} attese: autocorrelazione {autocorrelazione(v):+.3f}, ma ognuna si calcola dalla precedente")


# 12. I listati del capitolo ----------------------------------------------------------------------
def listati():
    capitolo = AQUI.parents[1] / "docs" / "sezioni" / "07-MAPPE-CAOTICHE.md"
    blocchi = re.findall(r"^```yaml\n(.*?)^```", capitolo.read_text(encoding="utf-8"), re.M | re.S)
    assert blocchi, "nessun listato YAML nel capitolo"
    grani = [len(genera(stream(**{"duration": 12.0, **yaml.safe_load(b)}))[0].voices[0]) for b in blocchi]
    assert min(grani) > 10
    ok(f"i {len(blocchi)} listati del capitolo si caricano, e in 12 s danno {', '.join(map(str, grani))} grani")
    s = genera(stream(duration=12.0, maps={"m1": {"type": "sine", "r": 3.8}},
                      grain={"iot": "(0.110 + 0.090*m1)", "duration": 0.05}))[0]
    v = 1000 * attese(s)
    assert 20 <= v.min() < 25 and 195 < v.max() <= 200
    ok(f"il seno con (0.110 + 0.090*m1), r = 3,8: attese {v.min():.1f}-{v.max():.1f} ms, nella fascia 20-200")


def confronta(ingresso, uscita, nome, seme, grani, prima, dopo):
    """La versione rimescolata, resa dal motore, contro l'originale."""
    rimescola(ingresso, uscita, seme)
    a, b = (attese(next(s for s in carica(p).streams if s.stream_id == nome)) for p in (ingresso, uscita))
    assert len(a) == len(b) == grani - 1
    scarto = np.abs(np.sort(a) - np.sort(b)).max()
    assert scarto < 1e-4 and not np.allclose(a, b)
    ra, rb = autocorrelazione(a), autocorrelazione(b)
    assert vicino(ra, prima, 2) and vicino(rb, dopo, 2)
    ok(f"{ingresso.stem}: {grani} grani in tutte e due, stesse attese (scarto massimo {1000 * scarto:.1g} ms); "
       f"autocorrelazione {ra:+.2f} per la mappa, {rb:+.2f} rimescolata col seme {seme}")
    # Un sorteggio solo non basta: mille ordini delle stesse attese
    mille = np.array([autocorrelazione(random.Random(k).sample(list(a), len(a))) for k in range(1000)])
    assert abs(mille.mean()) < 0.03 and mille.min() > ra
    ok(f"   mille sorteggi: media {mille.mean():+.2f}, da {mille.min():+.2f} a {mille.max():+.2f}: "
       f"nessuno arriva a {ra:+.2f}")


if __name__ == "__main__":
    for prova in (problema, catalogo, intervallo_usato, quattro_attese, tre_modi, voci, seme, esclusioni,
                  esempi, rimescolata, coppie, listati):
        prova()
    print("\ntutte le verifiche passano")
