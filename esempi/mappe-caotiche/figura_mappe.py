#!/usr/bin/env python3
"""Figure sulle mappe caotiche del catalogo di PGE (`maps:`). Non sono MAP.

Uso:  python esempi/mappe-caotiche/figura_mappe.py

Scrive in docs/images/:
  mappe_biforcazione.pdf  per ogni tipo, i valori su cui la mappa si posa al variare di r;
  mappe_passi.pdf         per ogni tipo, a un r caotico, la forma della mappa
                          (un valore contro il successivo) e sessanta passi in fila;
  mappa_logistica_r.pdf   la logistica a quattro valori di r: fisso, due, quattro, caos.

Le equazioni, x0 e gli intervalli di r sono quelli di pge.maps.catalog, e il transitorio
scartato e' quello del motore: i disegni mostrano i valori che i grani leggerebbero.
PGE_DIR (default ../PythonGranularEngine) indica il repo del motore; serve una versione
con le mappe caotiche (da ace4ce8 in poi). `sine` e `circle` passano da sin: su
un'altra macchina i singoli passi possono essere diversi, l'aspetto no.
"""
import os, sys
import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(AQUI))
PGE = os.path.abspath(os.environ.get("PGE_DIR", os.path.join(REPO, "..", "PythonGranularEngine")))
sys.path.insert(0, os.path.join(PGE, "src"))

import matplotlib
matplotlib.use("Agg")
matplotlib.rcParams["pdf.fonttype"] = 42
import matplotlib.pyplot as plt
from matplotlib.ticker import FuncFormatter, MaxNLocator

from pge.maps.catalog import MAP_KINDS
from pge.maps.map_set import MAP_TRANSIENT_DEFAULT

IMG = os.path.join(REPO, "docs", "images")

# nome nel catalogo: (nome italiano, equazione, r caotico per mappe_passi)
TIPI = {
    "logistic": ("logistica", r"$r\,x\,(1-x)$", 3.9),
    "tent": ("tenda", r"$\frac{r}{2}\,\min(x,\,1-x)$", 3.9),
    "sine": ("seno", r"$\sin(r\,x)$", 3.8),
    "cubic": ("cubica", r"$r\,x\,(1-x^2)$", 2.9),
    "henon": ("Hénon", r"$1 - r\,x^2 + y$", 1.4),
    "circle": ("cerchio", r"$x + r - 0{,}3\,\sin(2\pi x)$", 0.65),
}
VIRGOLA = FuncFormatter(lambda v, _: f"{v:g}".replace(".", ",").replace("-", "−"))


def orbita(tipo, r, n):
    """n valori della mappa dopo il transitorio del motore."""
    k = MAP_KINDS[tipo]
    x, y, valori = k.x0, k.y0, []
    for i in range(MAP_TRANSIENT_DEFAULT + n):
        x, y = k.advance(x, y, r)
        if i >= MAP_TRANSIENT_DEFAULT:
            valori.append(x)
    return np.array(valori)


def distinti(v):
    return len(np.unique(np.round(v, 6)))


def assi(ax, tipo=None):
    ax.tick_params(labelsize=7, width=0.5, length=2.5)
    for lato in ("top", "right"):
        ax.spines[lato].set_visible(False)
    for lato in ("left", "bottom"):
        ax.spines[lato].set_linewidth(0.5)
    ax.xaxis.set_major_formatter(VIRGOLA); ax.yaxis.set_major_formatter(VIRGOLA)
    if tipo:
        a, b = MAP_KINDS[tipo].value_range
        m = 0.03 * (b - a)
        ax.set_ylim(a - m, b + m)
        ax.yaxis.set_major_locator(MaxNLocator(5))


def titolo(ax, tipo):
    nome, formula, _ = TIPI[tipo]
    ax.set_title(f"{nome}   {formula}", fontsize=8.5, loc="left")


def salva(fig, nome):
    out = os.path.join(IMG, nome)
    fig.savefig(out, dpi=300); plt.close(fig)
    print("figura:", out)


def biforcazione(colonne=700, punti=160):
    fig, griglia = plt.subplots(2, 3, figsize=(9.5, 5.6))
    for ax, tipo in zip(griglia.flat, TIPI):
        a, b = MAP_KINDS[tipo].r_range
        rr = np.linspace(a, b, colonne)
        v = np.array([orbita(tipo, float(r), punti) for r in rr])
        # I punti sono molti: dentro il PDF diventano un'immagine, assi e testo no.
        ax.plot(np.repeat(rr, punti), v.ravel(), ".", ms=0.9, mew=0, color="black", alpha=0.55,
                rasterized=True)
        ax.set_xlim(a, b)
        assi(ax, tipo); titolo(ax, tipo)
        ax.xaxis.set_major_locator(MaxNLocator(5))
        ax.set_xlabel("r", fontsize=8, style="italic")
    for ax in griglia[:, 0]:
        ax.set_ylabel("valori della mappa", fontsize=8)
    fig.tight_layout(h_pad=1.6)
    salva(fig, "mappe_biforcazione.pdf")


def passi(n=60):
    fig, griglia = plt.subplots(3, 4, figsize=(9.5, 6.4), gridspec_kw={"width_ratios": [1, 2.1] * 2})
    for i, tipo in enumerate(TIPI):
        forma, serie = griglia[i // 2, 2 * (i % 2):2 * (i % 2) + 2]
        r = TIPI[tipo][2]
        v = orbita(tipo, r, 1500)
        assert distinti(v) > 1000, f"{tipo}: a r = {r} la mappa si ripete"
        a, b = MAP_KINDS[tipo].value_range
        forma.plot([a, b], [a, b], color="0.7", lw=0.6)
        forma.plot(v[:-1], v[1:], ".", ms=1.4, color="steelblue", rasterized=True)
        assi(forma, tipo); forma.set_xlim(forma.get_ylim()); forma.set_box_aspect(1)
        forma.xaxis.set_major_locator(MaxNLocator(3))
        # L'equazione sta sul riquadro largo: su quello quadrato non ci entra.
        forma.set_title(TIPI[tipo][0], fontsize=8.5, loc="left")
        serie.set_title(TIPI[tipo][1], fontsize=8.5, loc="left")
        forma.set_xlabel("valore", fontsize=7.5); forma.set_ylabel("valore dopo", fontsize=7.5)
        serie.plot(range(1, n + 1), v[:n], color="0.6", lw=0.5)
        serie.plot(range(1, n + 1), v[:n], "o", ms=2.4, color="black")
        assi(serie, tipo); serie.set_xlim(0, n + 1)
        serie.set_title(f"r = {r:g}".replace(".", ","), fontsize=8, loc="right")
        serie.set_xlabel("passo", fontsize=7.5)
    fig.tight_layout(h_pad=1.4, w_pad=0.8)
    salva(fig, "mappe_passi.pdf")


def logistica(n=40):
    casi = [(2.9, 1, "un valore solo"), (3.2, 2, "due valori"), (3.5, 4, "quattro valori"), (3.9, None, "non si ripete")]
    fig, griglia = plt.subplots(2, 2, figsize=(9.5, 4.2), sharex=True, sharey=True)
    for ax, (r, attesi, nome) in zip(griglia.flat, casi):
        v = orbita("logistic", r, 2000)
        assert distinti(v) == attesi if attesi else distinti(v) > 1000, (r, distinti(v))
        ax.plot(range(1, n + 1), v[:n], color="0.6", lw=0.5)
        ax.plot(range(1, n + 1), v[:n], "o", ms=2.8, color="black")
        assi(ax, "logistic"); ax.set_xlim(0, n + 1)
        ax.set_title(f"r = {r:g}: {nome}".replace(".", ","), fontsize=8.5, loc="left")
    for ax in griglia[1]:
        ax.set_xlabel("passo (con clock: grain, il numero del grano)", fontsize=8)
    for ax in griglia[:, 0]:
        ax.set_ylabel("valore", fontsize=8)
    fig.tight_layout()
    salva(fig, "mappa_logistica_r.pdf")


if __name__ == "__main__":
    biforcazione()
    passi()
    logistica()
