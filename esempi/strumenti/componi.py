"""Dai ritagli alle figure. Lo lancia schermate.py: componi.py SWEEP RITAGLI USCITA"""
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
matplotlib.rcParams["pdf.fonttype"] = 42
import matplotlib.pyplot as plt
import yaml
from PIL import Image

SWEEP, RITAGLI, USCITA = map(Path, sys.argv[1:4])


def studio():
    """Le curve che lo sweep scrive nei due file, uno per ordinamento."""
    fig, assi = plt.subplots(2, 2, figsize=(9, 4), sharex=True, sharey="row")
    for colonna, (nome, lento) in enumerate((("e2__grain.duration__pitch.ratio", "la durata del grano"),
                                             ("e2__pitch.ratio__grain.duration", "il rapporto di altezza"))):
        documento = yaml.safe_load((SWEEP / f"{nome}.yml").read_text(encoding="utf-8"))
        stream = documento["streams"][0]
        minuti = stream["duration"] / 60
        for riga, punti in enumerate((stream["grain"]["duration"]["points"], stream["pitch"]["ratio"]["points"])):
            t = [x * minuti for x, _ in punti] + [minuti]
            y = [v * (1000 if riga == 0 else 1) for _, v in punti]
            assi[riga, colonna].step(t, y + y[-1:], where="post", lw=0.9, color="black")
            assi[riga, colonna].tick_params(labelsize=8)
        assi[0, colonna].set_yscale("log")
        assi[0, colonna].set_title(f"varia lentamente {lento}", fontsize=9)
        assi[1, colonna].set_xlabel("tempo (min)", fontsize=8)
        assi[1, colonna].set_xlim(0, minuti)
    assi[0, 0].set_ylabel("durata del grano (ms)", fontsize=8)
    assi[1, 0].set_ylabel("rapporto di altezza", fontsize=8)
    fig.tight_layout()
    fig.savefig(USCITA / "studio_sweep.pdf")


def viste():
    """Tre viste del laboratorio, una sopra l'altra."""
    pezzi = [Image.open(RITAGLI / f"lab_{n}.png").convert("RGB") for n in
             ("sonogramma", "inviluppi", "inviluppi_legenda", "grani", "grani_legenda")]
    stacchi = [30, 6, 30, 6, 0]
    tela = Image.new("RGB", (max(p.width for p in pezzi),
                             sum(p.height for p in pezzi) + sum(stacchi)), "white")
    y = 0
    for pezzo, stacco in zip(pezzi, stacchi):
        tela.paste(pezzo, (0, y))
        y += pezzo.height + stacco
    return tela


def scrivi(immagine, nome):
    # 256 colori bastano a un'interfaccia, e il file pesa un terzo.
    immagine.convert("RGB").quantize(256, dither=Image.Dither.NONE).save(USCITA / nome, optimize=True)


studio()
scrivi(viste(), "laboratorio_viste.png")
for ritaglio, nome in (("lab_comandi", "laboratorio_comandi"), ("ui_timeline", "pge-ui_timeline"),
                       ("ui_inviluppi", "pge-ui_inviluppi")):
    scrivi(Image.open(RITAGLI / f"{ritaglio}.png"), f"{nome}.png")
