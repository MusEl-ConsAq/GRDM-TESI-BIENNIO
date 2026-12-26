#!/usr/bin/env python3
"""Verifica i fatti sull'ecosistema: la seconda metà del capitolo 10 e la figura.

    python3 esempi/ecosistema/verifica_ecosistema.py CARTELLA_DEI_CLONI

La cartella contiene i cloni dei sette repository, che lo script legge con git da
`origin/main` senza cambiare branch: prima va fatto `git fetch` in ciascuno. Il
codice dei due language server e del motore si esegue da copie temporanee, ai
commit che il testo nomina, con il Python dei rispettivi `.venv`.

Con `--github` controlla anche date e stato di issue e pull request (vuole `gh`).
Se qualcosa si muove (un sottomodulo spostato, una issue chiusa) lo script si
ferma: è il segnale che il capitolo o la figura vanno riletti.
"""
import json
import re
import subprocess
import sys
import tempfile
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

QUI = Path(__file__).resolve().parent
CAPITOLO = (QUI.parents[1] / "docs/sezioni/10-METODO.md").read_text(encoding="utf-8")
CAPITOLO = CAPITOLO[CAPITOLO.index("## Sette repository"):]
FIGURA = (QUI.parent / "architettura/ecosistema.tex").read_text(encoding="utf-8")

MOTORE, PGE_LS, GL_LS = "ace4ce8", "bf30624", "202d5b4"
GL_LS_PRIMA = "189687b"      # gl-ls prima delle mappe caotiche
GL_LS_DOPO = "6c66cc9"       # gl-ls senza più il tetto della densità (issue 51)
PGE_LS_PR80 = "cff512d"      # testa della pull request 80 di PGE-ls
SOTTOMODULI = {"mare-nostrum": ("engine", "1188dbc"),
               "granulation-studies": ("engine", "ace4ce8"),
               "cim2026-granular-engine-paper": ("raw/PythonGranularEngine", "38459d1")}

DIAGNOSI_PGE_LS = """
import sys
sys.path.insert(0, sys.argv[1])
from granular_ls.schema_bridge import SchemaBridge
from granular_ls.providers.diagnostic_provider import DiagnosticProvider
ponte = SchemaBridge.from_python_path(sys.argv[2])
assert not ponte.read_fallbacks, ponte.read_fallbacks
for d in DiagnosticProvider(ponte).get_diagnostics(sys.stdin.read()):
    print(d.range.start.line + 1, d.severity.name, d.message)
"""
DIAGNOSI_GL_LS = """
import sys
sys.path.insert(0, sys.argv[1] + "/src")
from glls import diagnostics, model, yamlpos
doc = yamlpos.parse(sys.stdin.read())
for d in diagnostics.collect(doc, model.build(doc)):
    print(d.range.start.line + 1, d.severity.name, d.message)
"""
STREAM = "streams:\n  - stream_id: prova\n    sample: voice.wav\n"
MAPPA = ("maps:\n      m1: {type: %s, r: 3.5}\n    grain:\n"
         "      iot: (0.020 + 0.180*m1)\n      duration: (0.020 + 0.080*m1)\n")


def esegui(*comando, ingresso=None, cwd=None):
    r = subprocess.run([str(c) for c in comando], input=ingresso, cwd=cwd,
                       capture_output=True, text=True)
    assert r.returncode == 0, f"{comando[:4]}: {r.stderr[-600:]}"
    return r.stdout


def ok(testo):
    print("  ok ", testo)


def nel_testo(*brani):
    for b in brani:
        assert b in CAPITOLO, f"nel capitolo manca: {b}"


def piatto(testo):
    return re.sub(r"\s+", " ", testo)


def main():
    cloni = Path(sys.argv[1]).expanduser().resolve()
    git = lambda repo, *a: esegui("git", "-C", cloni / repo, *a).strip()

    print("I sottomoduli, nel testo e nella figura")
    for repo, (percorso, commit) in SOTTOMODULI.items():
        fissato = git(repo, "ls-tree", "origin/main", percorso).split()[2]
        assert fissato.startswith(commit), f"{repo}: ora è a {fissato[:7]}, non a {commit}"
        assert commit in FIGURA
        nel_testo(commit)
        ok(f"{repo}: {commit}")
    for repo in ("PythonGranularEngine", "PGE-ui", "PGE-ls", "gl-ls", *SOTTOMODULI):
        nel_testo(repo)
        assert repo in FIGURA, repo

    print("Che cosa dice la storia dei repository")
    assert git("PGE-ls", "rev-list", "--count", PGE_LS) == "188"
    file_py = [f for f in git("PGE-ls", "ls-tree", "-r", "--name-only", PGE_LS).split()
               if f == "server.py" or re.match(r"granular_ls/.*\.py$", f)]
    righe = sum(git("PGE-ls", "show", f"{PGE_LS}:{f}").count("\n") + 1 for f in file_py)
    assert round(righe, -2) == 15900, righe
    commento = git("mare-nostrum", "show", "-s", "--format=%b", "7f8a4eb")
    assert "Il brano cambia suono" in commento and "i sei test" in commento
    assert "i sei test" in git("granulation-studies", "show", "-s", "--format=%b", "718321f")
    parita = piatto(git("PGE-ui", "show", "origin/main:tests/parity/README.md"))
    assert "Produceva un'anteprima plausibile e sbagliata" in parita
    assert "PythonGranularEngine" not in git("gl-ls", "show", f"{GL_LS}:.github/workflows/ci.yml")
    ok("commit e righe di PGE-ls, i sei test, le due citazioni, la CI di gl-ls")

    with tempfile.TemporaryDirectory() as tmp:
        def copia(repo, commit):
            dove = Path(tmp) / f"{repo}-{commit}"
            esegui("git", "clone", "-q", "--no-checkout", cloni / repo, dove)
            esegui("git", "-C", dove, "fetch", "-q", cloni / repo,
                   "+refs/remotes/origin/*:refs/remotes/src/*")
            esegui("git", "-C", dove, "checkout", "-q", commit)
            return dove

        motore = copia("PythonGranularEngine", MOTORE) / "src"
        py = lambda repo: cloni / repo / ".venv/bin/python"
        pge_ls = lambda dove, yaml: esegui(py("PGE-ls"), "-B", "-c", DIAGNOSI_PGE_LS,
                                           dove, motore, ingresso=yaml)
        gl_ls = lambda dove, yaml: esegui(py("gl-ls"), "-B", "-c", DIAGNOSI_GL_LS,
                                          dove, ingresso=yaml)
        blocchi = re.findall(r"```(yaml)?\n(.*?)```", CAPITOLO, re.S)
        documento, uscita, studio, errore = (testo for _, testo in blocchi)

        print(f"PGE-ls a {PGE_LS}, motore a {MOTORE}")
        ls = copia("PGE-ls", PGE_LS)
        vere = pge_ls(ls, documento).splitlines()
        citate = [piatto(x).strip() for x in re.split(r"\n(?=\d)", uscita.strip())]
        assert len(vere) == len(citate) == 3
        for vera, citata in zip(vere, citate):
            assert piatto(vera).startswith(citata.rstrip(".")), (vera, citata)
        ok("le tre diagnosi del listato")
        assert pge_ls(ls, STREAM + "    density: 10000\n") == ""
        assert "fuori range ≥ 0.01" in pge_ls(ls, STREAM + "    density: 0\n")
        ok("density 10000 accettata, density 0 segnalata")
        lorenz = STREAM + "    " + MAPPA % "lorenz"
        assert pge_ls(ls, lorenz) == ""
        assert "tipo sconosciuto" in pge_ls(copia("PGE-ls", PGE_LS_PR80), lorenz)
        ok("la mappa `lorenz`: tace sul ramo principale, errore su quello della 80")

        print(f"gl-ls a {GL_LS}")
        gl = copia("gl-ls", GL_LS)
        assert piatto(gl_ls(gl, studio)) == piatto(errore)
        assert gl_ls(copia("gl-ls", GL_LS_DOPO), studio) == ""
        ok(f"density 10000: errore a {GL_LS}, accettata a {GL_LS_DOPO}")
        con_mappa = ("study_id: prova\nbase:\n  onset: 0\n  duration: 6\n  sample: corpus.wav\n  "
                     + (MAPPA % "logistic").replace("\n  ", "\n")
                     + "axes:\n  volume:\n    baseline: -6\n    values: [-12, -6]\n")
        assert gl_ls(gl, con_mappa) == ""
        prima = gl_ls(copia("gl-ls", GL_LS_PRIMA), con_mappa)
        assert re.findall(r"Chiave '(\w+)' non prevista", prima) == ["maps", "m1", "r", "iot"]
        ok(f"la mappa logistica: quattro avvisi a {GL_LS_PRIMA}, nessuno a {GL_LS}")

    if "--github" in sys.argv:
        github()
    print("Tutto verificato.")


def github():
    print("GitHub: date (ora italiana) e stato")

    def leggi(tipo, repo, numero, campo):
        d = json.loads(esegui("gh", tipo, "view", numero, "-R", f"DMGiulioRomano/{repo}",
                              "--json", campo))[campo]
        if campo == "state":
            return d
        return datetime.fromisoformat(d.replace("Z", "+00:00")).astimezone(ZoneInfo("Europe/Rome"))

    def serie(motore, issue, secondi):
        t = [leggi("issue", r, n, "createdAt") for r, n in issue]
        assert (max(t) - min(t)).seconds == secondi, t
        assert min(t) < max(t) < leggi("pr", "PythonGranularEngine", motore, "createdAt")
        return min(t)

    t = serie(315, [("PGE-ls", 73), ("PGE-ui", 215), ("gl-ls", 63)], 49)
    assert f"{t:%d/%m %H:%M}" == "10/11 21:23"
    t = serie(273, [("PGE-ls", 51), ("PGE-ui", 170), ("gl-ls", 51)], 40)
    assert f"{t:%d/%m}" == "17/09"
    ok("le due terne di issue, prima della pull request del motore")
    for repo, pr, quando in (("PythonGranularEngine", 273, "21/09 15:17"),
                             ("PythonGranularEngine", 316, "12/11 16:11"),
                             ("PGE-ls", 78, "12/11 17:15"), ("gl-ls", 65, "13/11 09:22"),
                             ("PGE-ui", 217, "13/11 14:29"), ("PGE-ls", 57, "25/09 17:02"),
                             ("PGE-ui", 179, "29/09 00:00"),
                             ("granulation-studies", 102, "21/10 00:36"),
                             ("PythonGranularEngine", 303, "10/11 11:39"),
                             ("PGE-ls", 79, "13/11 09:21"),
                             ("gl-ls", 69, "26/12 02:13")):
        t = leggi("pr", repo, pr, "mergedAt")
        assert f"{t:%d/%m %H:%M}" == quando, (repo, pr, t)
    ok("le undici pull request unite")
    assert leggi("pr", "PGE-ls", 80, "state") == "OPEN", "la 80 di PGE-ls non è più aperta"
    assert leggi("issue", "gl-ls", 51, "state") == "CLOSED"
    ok("PGE-ls 80 ancora aperta, gl-ls 51 chiusa")
    titoli = json.loads(esegui("gh", "issue", "list", "-R", "DMGiulioRomano/granulation-studies",
                               "--state", "all", "--limit", "500", "--json", "title"))
    assert sum("Da mare-nostrum" in t["title"] for t in titoli) == 16
    ok("sedici issue «Da mare-nostrum»")


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1].startswith("-"):
        sys.exit(__doc__)
    main()
