#!/usr/bin/env python3
"""Verifica i fatti del capitolo 10 e la figura dell'ecosistema.

    python3 esempi/ecosistema/verifica_ecosistema.py CARTELLA_DEI_CLONI

La cartella contiene i cloni dei sette repository, che lo script legge con git
senza cambiare branch: prima va fatto `git fetch` in ciascuno. Il codice dei due
language server, del motore e del programma degli studi si esegue da copie
temporanee, ai commit qui sotto, con il Python dei rispettivi `.venv`.

Controlla i sottomoduli, i numeri del motore, lo studio `001-41-duration-pitch`
(listato, documenti generati, cifre), `stream2` e i nomi delle tracce, le diagnosi
di PGE-ls e gl-ls, i test, la documentazione e il caso della densita'. Le figure le
rifa' `esempi/strumenti/schermate.py`. Se qualcosa si muove lo script si ferma: e'
il segnale che il capitolo o la figura vanno riletti.
"""
import ast
import math
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml

QUI = Path(__file__).resolve().parent
CAPITOLO = (QUI.parents[1] / "docs/sezioni/10-METODO.md").read_text(encoding="utf-8")
FIGURA = (QUI.parent / "architettura/ecosistema.tex").read_text(encoding="utf-8")

MOTORE, BRANO = "ace4ce8", "34d1aaa"
PGE_LS, GL_LS = "bf30624", "2dc16d2"
STUDIO = "001-41-duration-pitch"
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
    print(d.severity.name, d.message)
"""


def esegui(*comando, ingresso=None, cwd=None, env=None):
    r = subprocess.run([str(c) for c in comando], input=ingresso, cwd=cwd, env=env,
                       capture_output=True, text=True)
    assert r.returncode == 0, f"{comando[:4]}: {r.stderr[-600:]}"
    return r.stdout


def ok(testo):
    print("  ok ", testo)


def nel_testo(*brani):
    for b in brani:
        assert b in CAPITOLO, f"nel capitolo manca: {b}"


def piatto(testo):
    return re.sub(r"\s+", " ", testo).strip()


def contenuto_in(parte, tutto):
    """Il listato puo' omettere chiavi del file, non cambiarne il valore."""
    if isinstance(parte, dict):
        return all(k in tutto and contenuto_in(v, tutto[k]) for k, v in parte.items())
    return parte == tutto


def main():
    cloni = Path(sys.argv[1]).expanduser().resolve()
    git = lambda repo, *a: esegui("git", "-C", cloni / repo, *a).strip()
    mostra = lambda repo, commit, f: esegui("git", "-C", cloni / repo, "show", f"{commit}:{f}")
    file = lambda repo, commit, d: git(repo, "ls-tree", "-r", "--name-only", commit, d).split("\n")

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

    print(f"Il motore a {MOTORE}")
    pacchetti, alberi = {}, []
    for f in file("PythonGranularEngine", MOTORE, "src/pge"):
        if f.endswith(".py"):
            testo = mostra("PythonGranularEngine", MOTORE, f)
            albero = ast.parse(testo)
            alberi.append(albero)
            classi = sum(isinstance(n, ast.ClassDef) for n in ast.walk(albero))
            nome = f.split("/")[2] if f.count("/") > 2 else "radice"
            prima = pacchetti.get(nome, (0, 0, 0))
            pacchetti[nome] = (prima[0] + 1, prima[1] + classi, prima[2] + testo.count("\n"))
    somma = lambda nomi: tuple(map(sum, zip(*(pacchetti[n] for n in nomi))))
    tabella = re.findall(r"(?m)^\| (`[^|]+|moduli alla radice) \|[^|]+\| (\d+) \| (\d+) \| ([\d ]+) \|$", CAPITOLO)
    visti = []
    for celle in tabella:
        nomi = re.findall(r"`(\w+)`", celle[0]) or ["radice"]
        visti += nomi
        assert somma(nomi) == tuple(int(c.replace(" ", "")) for c in celle[1:]), (nomi, somma(nomi))
    assert sorted(visti) == sorted(pacchetti), set(pacchetti) ^ set(visti)
    totale = somma(pacchetti)
    assert totale[:2] == (107, 205) and round(totale[2], -2) == 30200, totale
    nel_testo("205 classi in 107 file, circa 30 200 righe", "è il 29% delle righe", "sono il 45%")
    assert round(100 * pacchetti["rendering"][2] / totale[2]) == 29
    valori = somma(["parameters", "controllers", "strategies", "envelopes", "maps", "expressions"])
    assert round(100 * valori[2] / totale[2]) == 45
    ok(f"{totale[1]} classi, {totale[0]} file, {totale[2]} righe; la tabella riga per riga")
    importati = {n.name.split(".")[0] for a in alberi for i in ast.walk(a) if isinstance(i, ast.Import) for n in i.names}
    importati |= {i.module.split(".")[0] for a in alberi for i in ast.walk(a)
                  if isinstance(i, ast.ImportFrom) and i.module and not i.level}
    assert not importati & {"granstudies", "granular_ls", "glls", "server", "flask"}
    prove = [f for f in file("PythonGranularEngine", MOTORE, "tests") if re.search(r"(^|/)test_[^/]*\.py$", f)]
    assert len(prove) == 195
    documenti = [len([f for f in file("PythonGranularEngine", MOTORE, f"docs/{d}") if f.endswith(".md")
                      and not f.endswith("README.md")]) for d in ("reference", "explanation", "how-to")]
    assert documenti == [3, 12, 12], documenti
    ci = mostra("PythonGranularEngine", MOTORE, ".github/workflows/ci.yml")
    versioni = set(re.findall(r"3\.\d+", re.search(r"(?ms)^\s+python:\s*\[(.*?)\]", ci)[1]))
    assert len(versioni) == 6, versioni
    ok("nessun import da chi lo usa; 195 file di test, sei versioni di Python, 3 + 12 + 12 documenti")

    print("Lo studio e `stream2`")
    blocchi = [b for _, b in re.findall(r"```(yaml)?\n(.*?)```", CAPITOLO, re.S)]
    fermo, mosso, inizio, documento, uscita, refuso = blocchi
    vero = yaml.safe_load(mostra("mare-nostrum", BRANO, f"studies/{STUDIO}/study.yml"))
    mio = yaml.safe_load(fermo + mosso)
    assert contenuto_in(mio, vero)
    assert set(vero) - set(mio) == {"title", "samples_dir"}
    assert set(vero["base"]) - set(mio["base"]) == {"distribution_mode", "pitch"} and vero["base"]["pitch"] is None
    stream2 = yaml.safe_load(mostra("mare-nostrum", BRANO, "configs/streams/stream2.yml"))["streams"][0]
    base = vero["base"]
    assert base["sample"] == stream2["sample"] and base["grain"]["envelope"] == stream2["grain"]["envelope"]
    assert base["pointer"]["speed_ratio"] == stream2["pointer"]["speed_ratio"] == 0.1
    assert (base["fill_factor"], stream2["fill_factor"]) == (2, 4) and base["volume"] > stream2["volume"]
    durate, rapporti = (vero["axes"][a]["values"] for a in ("grain.duration", "pitch.ratio"))
    assert (len(durate), len(rapporti)) == (24, 7) and len(durate) * len(rapporti) * 20 == 56 * 60
    assert 178 * 0.1 / 5.5 > 3.2 and round(base["pointer"]["loop_end"] * 5.5 / 0.1, 3) == 20
    for d, attesa in ((0.001, 4000), (0.009, 444)):
        assert round(stream2["fill_factor"] / d) == attesa
    assert [v for _, v in stream2["grain"]["duration"]] == [0.001, 0.0019, 0.001, 0.009]
    assert math.log2(0.4 / 0.2) == 1
    ok("il listato, ventiquattro durate per sette rapporti, 56 minuti; i valori di `stream2`")
    largo = yaml.safe_load(mostra("mare-nostrum", BRANO, "studies/001-41/study.yml"))
    lunghezza = lambda blocco: [len(v["values"]) for v in blocco.values() if isinstance(v, dict) and "values" in v]
    assert math.prod(lunghezza(largo["axes"])) == 120 and largo["base"]["duration"] == 8
    assert len(largo["for_each"]) == 7 and math.prod(lunghezza(largo["for_each"])) == 453600
    assert "non e' il modo di usarlo" in mostra("mare-nostrum", BRANO, "studies/001-41/study.yml")
    guida = piatto(mostra("mare-nostrum", BRANO, "docs/study-yml-reference.md").replace("*", ""))
    assert "se il confronto sta nella giustapposizione" in guida and "se sta nel riascolto" in guida
    assert "riproducibile e ispezionabile" in piatto(mostra("granulation-studies", "origin/main", "docs/methodology.md").replace("*", ""))
    ok("lo studio `001-41`: 120 combinazioni dentro, 453 600 fuori; le citazioni dalla documentazione")
    tracce = yaml.safe_load(mostra("mare-nostrum", BRANO, "configs/mare-nostrum.yml"))["ui_tracks"]
    diverse = {t["name"]: t["streams"][0] for t in tracce if t["streams"] and t["streams"] != [t["name"]]}
    assert len(diverse) == 8 and diverse["stream14"] == "stream23", diverse
    ok("otto tracce di PGE-ui con un nome diverso dallo stream")

    print("La densita' di `stream9`")
    assert 4 / 0.0004 == 10000 and round(4000 * 0.0004, 1) == 1.6
    assert "Il brano cambia suono" in git("mare-nostrum", "show", "-s", "--format=%b", "7f8a4eb")
    assert git("PythonGranularEngine", "log", "-1", "--format=%as", "7f9cda8") == "2026-09-17"
    ok("10 000 grani al secondo contro 4 000, riempimento 1,6; la citazione")

    with tempfile.TemporaryDirectory() as tmp:
        def copia(repo, commit, nome=None):
            dove = Path(tmp) / (nome or repo)
            esegui("git", "clone", "-q", "--no-checkout", cloni / repo, dove)
            esegui("git", "-C", dove, "fetch", "-q", cloni / repo,
                   "+refs/remotes/origin/*:refs/remotes/src/*")
            esegui("git", "-C", dove, "checkout", "-q", commit)
            return dove

        py = lambda repo: cloni / repo / ".venv/bin/python"

        print(f"I documenti generati dallo studio (motore a {SOTTOMODULI['mare-nostrum'][1]})")
        brano = copia("mare-nostrum", BRANO)
        copia("PythonGranularEngine", SOTTOMODULI["mare-nostrum"][1], "mare-nostrum/engine")
        ambiente = {"PATH": "/usr/bin:/bin", "PYTHONPATH": str(brano / "src"), "GRANSTUDIES_ROOT": str(brano)}

        def sweep():
            esegui(py("PythonGranularEngine"), "-B", "-m", "granstudies", "sweep", STUDIO, cwd=brano, env=ambiente)
            dove = brano / "generated" / STUDIO / "yaml/sweep/envelope"
            return {f.name: f.read_text() for f in dove.glob("*.yml")}

        generati = sweep()
        assert set(generati) == {"e2__grain.duration__pitch.ratio.yml", "e2__pitch.ratio__grain.duration.yml"}
        for testo in generati.values():
            s = yaml.safe_load(testo)["streams"][0]
            assert s["duration"] == 3360 and len(testo.splitlines()) > 100
            assert len(s["grain"]["duration"]["points"]) == len(s["pitch"]["ratio"]["points"]) == 168
        primo = yaml.safe_load(generati["e2__grain.duration__pitch.ratio.yml"])["streams"][0]
        punti = primo["pitch"]["ratio"]["points"][:2]
        assert yaml.safe_load(inizio.replace(", ...]", "]")) == {"pitch": {"ratio": {"type": "step", "points": punti}}}
        ok("due documenti di 168 gradini e 3 360 secondi; l'inizio dell'inviluppo")
        sorgente = brano / "studies" / STUDIO / "study.yml"
        giusto = sorgente.read_text(encoding="utf-8")
        sbagliato = giusto.replace("  transition: 20", "  transitions: 20")
        assert sbagliato != giusto
        sorgente.write_text(sbagliato, encoding="utf-8")
        assert all(yaml.safe_load(t)["duration"] == 14 * 60 for t in sweep().values())
        ok("con `transitions` nessun errore, e quattordici minuti")

        print(f"PGE-ls a {PGE_LS}, motore a {MOTORE}")
        motore = copia("PythonGranularEngine", MOTORE) / "src"
        vere = esegui(py("PGE-ls"), "-B", "-c", DIAGNOSI_PGE_LS, copia("PGE-ls", PGE_LS), motore,
                      ingresso=documento).splitlines()
        citate = [piatto(x) for x in re.split(r"\n(?=\d)", uscita.strip())]
        assert len(vere) == len(citate) == 3
        for vera, citata in zip(vere, citate):
            assert piatto(vera).startswith(citata.rstrip(".")), (vera, citata)
        ok("le tre diagnosi del listato")

        print(f"gl-ls a {GL_LS}")
        gl = copia("gl-ls", GL_LS)
        gl_ls = lambda testo: esegui(py("gl-ls"), "-B", "-c", DIAGNOSI_GL_LS, gl, ingresso=testo)
        assert gl_ls(giusto) == ""
        assert piatto(gl_ls(sbagliato)) == piatto(refuso)
        ok("lo studio passa; con `transitions` l'avviso del listato")
    print("Tutto verificato.")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1].startswith("-"):
        sys.exit(__doc__)
    main()
