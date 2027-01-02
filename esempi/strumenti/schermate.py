#!/usr/bin/env python3
"""Le figure del capitolo 10: lo studio, il laboratorio, PGE-ui.

    python3 esempi/strumenti/schermate.py CARTELLA_DEI_CLONI [--brano COMMIT] [--editor COMMIT]

La cartella contiene i cloni di mare-nostrum, PythonGranularEngine e PGE-ui. Lo
script non li tocca: ne fa copie temporanee, mare-nostrum e PGE-ui ai commit qui
sotto e il motore a quello che il brano fissa. Quando il brano cambia si fa `git
fetch` nei cloni e si lancia con `--brano origin/main`; poi si aggiorna BRANO e si
rileggono le didascalie.

Scrive in docs/images/:
  studio_sweep.pdf           che cosa genera lo studio 001-41-duration-pitch
  laboratorio_comandi.png    `stream2` nel laboratorio, i comandi
  laboratorio_viste.png      `stream2` reso: sonogramma, inviluppi, grani
  pge-ui_timeline.png        il brano sulla timeline
  pge-ui_inviluppi.png       gli inviluppi di `stream2`

Vuole git, node, sox, i campioni audio in mare-nostrum/samples e Playwright con il
suo Chromium (`npm ci` e `npx playwright install chromium` in PGE-ui/tests/e2e).
Impiega circa cinque minuti: PGE-ui rende tutto il brano, perche' le forme d'onda
nelle clip sono quelle degli stem. Usa due porte libere e alla fine chiude soltanto
i due server che ha avviato.
"""
import argparse
import os
import shutil
import signal
import socket
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

QUI = Path(__file__).resolve().parent
IMMAGINI = QUI.parents[1] / "docs" / "images"
BRANO, EDITOR = "34d1aaa", "6c12d2b"
STUDIO = "001-41-duration-pitch"
PACCHETTI = ["numpy", "soundfile", "matplotlib", "PyYAML", "flask", "flask-cors", "gunicorn"]


def esegui(*comando, **opzioni):
    r = subprocess.run([str(c) for c in comando], capture_output=True, text=True, **opzioni)
    if r.returncode:
        sys.exit(f"{' '.join(map(str, comando[:4]))}: {(r.stderr or r.stdout)[-1500:]}")
    return r.stdout.strip()


def copia(clone, commit, dove):
    """Una copia di `clone` al commit dato, compresi i rami remoti che ha gia'."""
    esegui("git", "clone", "-q", "--no-checkout", clone, dove)
    esegui("git", "-C", dove, "fetch", "-q", clone, "+refs/remotes/origin/*:refs/remotes/origin/*")
    esegui("git", "-C", dove, "checkout", "-q", "--detach", commit)
    print(f"{clone.name}: {esegui('git', '-C', dove, 'log', '-1', '--format=%h del %as')}")


def porta_libera():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def avvia(comando, cwd, env, indirizzo, registro):
    """Avvia un server in un gruppo di processi suo e aspetta che risponda."""
    processo = subprocess.Popen([str(c) for c in comando], cwd=cwd, env=env,
                                stdout=registro.open("w"), stderr=subprocess.STDOUT,
                                start_new_session=True)
    for _ in range(60):
        if processo.poll() is not None:
            break
        try:
            urllib.request.urlopen(indirizzo, timeout=2).close()
            return processo
        except OSError:
            time.sleep(0.5)
    chiudi(processo)
    sys.exit(f"il server non si avvia:\n{registro.read_text()[-1500:]}")


def chiudi(processo):
    try:
        os.killpg(processo.pid, signal.SIGTERM)
        processo.wait(10)
    except (ProcessLookupError, subprocess.TimeoutExpired):
        pass


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("cloni", type=Path)
    p.add_argument("--brano", default=BRANO)
    p.add_argument("--editor", default=EDITOR)
    a = p.parse_args()
    cloni = a.cloni.expanduser().resolve()
    campioni = [f for f in (cloni / "mare-nostrum/samples").iterdir() if f.is_file() and f.name[0] != "."]
    if not any(f.suffix == ".wav" for f in campioni):
        sys.exit("mancano i campioni audio in mare-nostrum/samples")
    playwright = cloni / "PGE-ui/tests/e2e/node_modules/playwright"
    if not playwright.is_dir():
        sys.exit(f"manca Playwright: `npm ci` in {playwright.parents[1]}")

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp).resolve()
        mn, ui, uscita = tmp / "mare-nostrum", tmp / "PGE-ui", tmp / "ritagli"
        uscita.mkdir()
        copia(cloni / "mare-nostrum", a.brano, mn)
        fissato = esegui("git", "-C", mn, "ls-tree", "HEAD", "engine").split()[2]
        copia(cloni / "PythonGranularEngine", fissato, mn / "engine")
        copia(cloni / "PGE-ui", a.editor, ui)
        for f in campioni:
            if not (mn / "samples" / f.name).exists():
                (mn / "samples" / f.name).symlink_to(f.resolve())

        # L'ambiente sta dentro il motore perche' e' li' che PGE-ui lo cerca.
        esegui(sys.executable, "-m", "venv", mn / "engine/.venv")
        python = mn / "engine/.venv/bin/python"
        esegui(python, "-m", "pip", "install", "-q", *PACCHETTI)

        studi = {**os.environ, "PYTHONPATH": str(mn / "src"), "GRANSTUDIES_ROOT": str(mn)}
        granstudies = [python, "-m", "granstudies"]
        print(esegui(*granstudies, "sweep", STUDIO, cwd=mn, env=studi))
        esegui(*granstudies, "graph", STUDIO, cwd=mn, env=studi)

        lab, ed = (f"http://127.0.0.1:{porta_libera()}" for _ in range(2))
        server = []
        try:
            server.append(avvia([*granstudies, "serve", STUDIO, "--port", lab.rsplit(":")[-1],
                                 "--apri", "configs/streams/stream2.yml"],
                                mn, studi, lab + "/graph.html", tmp / "laboratorio.log"))
            server.append(avvia([python, "server.py", "--root", mn / "engine", "--workspace", mn,
                                 "--port", ed.rsplit(":")[-1], "--no-open"],
                                ui, os.environ, ed + "/health", tmp / "editor.log"))
            r = subprocess.run(["node", str(QUI / "schermate.js")],
                               env={**os.environ, "PLAYWRIGHT": str(playwright), "CLONE": str(mn),
                                    "LAB": lab + "/graph.html", "UI": ed + "/", "USCITA": str(uscita)})
            if r.returncode:
                sys.exit("le schermate non sono venute")
        finally:
            for processo in server:
                chiudi(processo)

        pronte = tmp / "pronte"
        pronte.mkdir()
        esegui(python, QUI / "componi.py", mn / "generated" / STUDIO / "yaml/sweep/envelope", uscita, pronte)
        for f in sorted(pronte.iterdir()):      # solo adesso, cosi' un errore non lascia figure a meta'
            shutil.copy(f, IMMAGINI / f.name)
            print("figura:", f"docs/images/{f.name}")


if __name__ == "__main__":
    main()
