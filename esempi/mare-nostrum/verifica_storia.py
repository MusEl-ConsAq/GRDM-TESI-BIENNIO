#!/usr/bin/env python3
"""Verifica cio' che il capitolo 11 racconta degli ascolti e della storia del brano.

Uso:  python esempi/mare-nostrum/verifica_storia.py [cartella dei repository]

La cartella (default: quella che contiene questo repository) deve avere i cloni di
granulation-studies, mare-nostrum e PythonGranularEngine, con la storia intera. Lo
script li legge con `git show`, senza cambiare branch, e controlla con `assert`:
  1. le citazioni dal diario di ascolto: ogni virgolettato della sezione «Prima del
     brano» e' in questo elenco, con la sua data, e sta alla lettera nel file di quel
     giorno, al commit e5d0ec7;
  2. le pagine senza ascolto, le fasce del 5 luglio, lo studio con `versions`;
  3. la storia del master: la prima versione, i salvataggi di ottobre, i nove stream
     in coda, il coro anticipato, `stream6` tagliato, gli stream scritti nel master;
  4. che cosa del vincolo dei due parametri non e' passato nel brano;
  5. `stream2` da agosto a oggi, e lo studio sul suo frammento.
Vuole solo PyYAML: il motore non serve.
"""
import re
import subprocess
import sys
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parents[2]
CLONI = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else REPO.parent
CAPITOLO = (REPO / "docs" / "sezioni" / "11-USO-COMPOSITIVO.md").read_text(encoding="utf-8")
GS, MN, PGE = "granulation-studies", "mare-nostrum", "PythonGranularEngine"
DIARIO, BRANO = "e5d0ec7", "a26b0f8"

CITAZIONI = [
    ("2026-06-30", "l'orecchio smette di percepire la grana e inizia a percepire un suono "
                   "continuo con un'altezza definita"),
    ("2026-07-01", "senza ascolto"),
    ("2026-07-01", "Density è la mia unica altezza"),
    ("2026-07-01", "Penso gli accordi come rapporti, non come note."),
    ("2026-07-01", "Sto cercando soglie, sempre."),
    ("2026-07-09", "la musicalità nascosta nel rumore di fondo dei motori"),
    ("2026-07-09", "il rumore smette di essere solo rumore e comincia a rivelare pattern"),
    ("2026-07-14", "una sensazione più o meno marcata di nasalità"),
    ("2026-07-14", "È uno strumento d'analisi, non di scrittura."),
    ("2026-07-14", "come dispongo nel tempo gli stack che ho già capito, per comporre"),
    ("2026-07-18", "si sente quasi nulla"),
    ("2026-07-22", "un solo stream udibile con gli altri sullo sfondo o inudibili"),
    ("2026-07-29", "È quel ritorno a coincidere che si sente"),
    ("2026-07-29", "mi piace che la grana sia molto molto sottile"),
    ("2026-07-29", "è un evento, non un suono"),
    ("2026-07-29", "Nessuna riga di questa sessione viene dall'orecchio."),
]
# virgolettati della sezione che non sono parole del diario
ALTRI = {"Da mare-nostrum", "da riempire"}


def ok(testo):
    print("ok:", testo)


def git(repo, *args):
    esito = subprocess.run(["git", "-C", str(CLONI / repo), *args],
                           capture_output=True, text=True, encoding="utf-8")
    if esito.returncode:
        sys.exit(f"{repo}: git {' '.join(args)}: {esito.stderr.strip()}")
    return esito.stdout


def mostra(repo, commit, percorso):
    return git(repo, "show", f"{commit}:{percorso}")


def piano(testo):
    """Il testo su una riga, senza i marcatori di enfasi."""
    return re.sub(r"\s+", " ", testo.replace("*", ""))


def diario(data):
    return piano(mostra(GS, DIARIO, f"studies/ascolto/{data}.md"))


def sezione(titolo):
    dopo = CAPITOLO.split(f"\n{titolo}\n", 1)[1]
    livello = titolo.split()[0]
    return re.split(rf"\n#{{2,{len(livello)}}} ", dopo, maxsplit=1)[0]


def master(commit, percorso="configs/mare-nostrum.yml", repo=MN):
    """(master, stream): gli stream coi file importati gia' letti, per nome."""
    testa = yaml.safe_load(mostra(repo, commit, percorso))
    stream = {}
    for voce in testa["streams"]:
        dati, nome = dict(voce), voce.get("stream_id")
        if "file" in voce:
            importato = yaml.safe_load(mostra(repo, commit, f"configs/{voce['file']}"))
            nome = Path(voce["file"]).stem
            dati = {**importato["streams"][0], **voce}
        stream[nome] = dati
    return testa, stream


def fine(s):
    return s["onset"] + s["duration"]


def citazioni():
    for data, frase in CITAZIONI:
        assert frase in diario(data), (data, frase)
    testo = sezione("## Prima del brano: due parametri e un diario")
    trovate = set(re.findall(r"«([^»]+)»", testo))
    attese = {frase for _, frase in CITAZIONI}
    assert attese <= trovate, attese - trovate
    assert trovate - attese <= ALTRI, trovate - attese - ALTRI
    ok(f"{len(CITAZIONI)} citazioni dal diario, tutte alla lettera nel file del loro giorno")


def pagine():
    nomi = re.findall(r"studies/ascolto/(2026-\d\d-\d\d)\.md",
                      git(GS, "ls-tree", "-r", "--name-only", DIARIO, "studies/ascolto"))
    assert len(nomi) == 11 and (nomi[0], nomi[-1]) == ("2026-06-30", "2026-07-30")
    assert git(GS, "log", "--reverse", "--format=%as", DIARIO).split()[0] == "2026-06-23"
    assert "non ancora ascoltato in render" in diario("2026-07-09")
    assert diario("2026-07-21").strip().endswith(
        "## Sessione 1 — stack nelle varie versions (scala: stack_1-50smp, sample: )")
    assert "<!-- da riempire: cosa si è sentito -->" in diario("2026-07-30")
    assert "<!-- da riempire: a che punto entra la banda" in diario("2026-07-29")
    ok("undici pagine dal 30 giugno al 30 luglio; il 1°, il 9 e il 21 luglio senza ascolto")
    usati = set(re.findall(r"(?m)^\+\s*sample: (\S+)$",
                           git(GS, "log", "-p", "--format=", DIARIO, "--", "studies")))
    assert usati and not usati & {s["sample"] for s in master(BRANO)[1].values()}, usati
    ok(f"i sorgenti degli studi ({', '.join(sorted(usati))}) non sono fra i campioni del brano")


def zona_d_ombra():
    testo = diario("2026-07-05")
    fasce = {5: ("0.0035", "0.005"), 10: ("0.00375", "0.00475"), 15: ("0.00325", "0.00425"),
             20: ("0.00325", "0.0045"), 25: ("0.00325", "0.00475"), 30: ("0.00325", "0.00475"),
             35: ("0.003", "0.005"), 40: ("0.00325", "0.00475"), 45: ("0.003", "0.00475"),
             50: ("0.003", "0.005"), 55: ("0.003", "0.00775")}
    for densita, (da, a) in fasce.items():
        tratto = testo.split(f"A density {densita}", 1)[1].split("A density", 1)[0]
        assert da in tratto and a in tratto, densita
    assert "A density 60, uguale a density 55." in testo
    inizi = [float(da) for d, (da, _) in fasce.items() if d >= 10]
    assert (min(inizi), max(inizi)) == (0.003, 0.00375)
    ok("5 luglio: da densita' 10 a 60 la zona d'ombra comincia fra 3 e 3,75 ms; a 55 arriva a 7,75")


def versions():
    studio = mostra(GS, "29268ad", "studies/study_versions_test/study.yml")
    listato = re.search(r"```yaml\n(versions:.*?)```", CAPITOLO, re.S)[1]
    assert listato in studio
    dati = yaml.safe_load(studio)
    passi = [round((v["ramp"]["stop"] - v["ramp"]["start"]) / v["ramp"]["step"]) + 1
             for v in dati["versions"].values()]
    assert passi == [3, 5] and dati["duration"] == 2 and set(dati["streams"]) == {"fermo", "mobile"}
    assert git(GS, "log", "-1", "--format=%as", "29268ad").strip() == "2026-07-14"
    ok("lo studio con `versions` del 14 luglio: 3 x 5 = 15 coppie di 2 s, il listato coincide")


def prima_versione():
    primo = mostra(MN, "d477eb9", "mare-nostrum.yml")
    assert primo == mostra(PGE, "a865913", "configs/prova.yml")
    assert "# project: prova\n# saved:   2026-08-21T" in primo and "# editor:  PGE-ui" in primo
    assert git(MN, "log", "-1", "--format=%as", "d477eb9").strip() == "2026-09-04"
    dati = yaml.safe_load(primo)
    nomi = {s["stream_id"] for s in dati["streams"]}
    _, oggi = master(BRANO)
    primo_gruppo = {n for n, s in oggi.items() if s["onset"] < 278}
    assert (len(nomi), round(dati["duration"])) == (9, 322)
    assert nomi & set(oggi) == primo_gruppo - {"stream6-2"} and len(nomi & set(oggi)) == 8
    assert "stream6" in nomi
    ok("21 agosto: nove stream, 322 s, lo stesso file nei due repository; otto sono nel brano, "
       "tutto il primo gruppo tranne `stream6-2`")


def ottobre():
    attesi = {"584e387": (None, 10, 322, 0), "1979ce1": ("2026-10-22T00:08", 24, 999, 13),
              "399de71": ("2026-10-22T00:13", 15, 655, 4),
              "5fe3f6c": ("2026-10-22T21:41", 16, 591, 4), "45683ee": ("2026-10-22T21:41", 16, 591, 0)}
    stati = {}
    for commit, (salvato, quanti, durata, dentro) in attesi.items():
        testo = mostra(MN, commit, "configs/mare-nostrum.yml")
        testa, stream = master(commit)
        stati[commit] = stream
        ora = re.search(r"(?m)^# saved:\s+(\S{16})", testo)
        assert (ora[1] if ora else None) == salvato, commit
        assert (len(stream), round(testa["duration"])) == (quanti, durata), commit
        assert sum("file" not in v for v in testa["streams"]) == dentro, commit
    assert sum(bool(s.get("mute")) for s in stati["584e387"].values()) == 2
    ok("il master fra l'8 e il 25 ottobre: 10, 24, 15, 16 stream; 322, 999, 655, 591 s")

    notte, dopo, sera = stati["1979ce1"], stati["399de71"], stati["5fe3f6c"]
    coda = {n: s for n, s in notte.items() if n not in dopo}
    resto = max(fine(s) for n, s in notte.items() if n in dopo)
    assert set(coda) == {f"stream{i}" for i in range(12, 21)}
    assert len({s["sample"] for s in coda.values()}) == 9
    assert 145 < min(s["onset"] for s in coda.values()) - resto < 155
    predefiniti = [n for n, s in coda.items()
                   if (s["grain"]["duration"], s["fill_factor"], s["pointer"]["speed_ratio"]) == (0.05, 2, 1)]
    assert len(predefiniti) == 8
    lavorati = {dopo[n]["sample"] for n in ("stream21", "stream22", "stream23", "stream24")}
    assert lavorati <= {s["sample"] for s in coda.values()} and len(lavorati) == 4
    ok("ore 2:08: nove stream in coda, su nove campioni, otto coi valori predefiniti; ore 2:13: tolti")

    prima, coro = dopo["stream23"], sera["stream23"]
    assert round(prima["onset"] - coro["onset"]) == 142
    assert (round(prima["duration"]), round(coro["duration"])) == (79, 153)
    riprese = ("stream25", "stream26", "stream27")
    assert all(fine(dopo[n]) - prima["onset"] < 1 for n in riprese)
    assert all(sera[n]["onset"] < fine(coro) and coro["onset"] < fine(sera[n]) for n in riprese)
    testa6, coda6 = sera["stream6"], sera["stream6-2"]
    assert abs(testa6["duration"] + coda6["duration"] - dopo["stream6"]["duration"]) < 1e-3
    assert 4.5 < coda6["onset"] - fine(testa6) < 5
    ok("la sera: il coro 142 s prima, 153 s invece di 79; `stream6` in due, la coda spostata di quasi 5 s")

    dentro = {v["stream_id"] for v in master("5fe3f6c")[0]["streams"] if "file" not in v}
    assert dentro == {"stream21", "stream22", "stream23", "stream24"}
    assert git(MN, "log", "-1", "--format=%as", "45683ee").strip() == "2026-10-25"
    ok("`stream21`-`stream24` scritti nel master il 22 ottobre, nei loro file dal 25")
    assert 'PGE_ENGINE_ROOT="$PWD/engine"' in mostra(MN, BRANO, ".envrc")


def vincolo():
    _, oggi = master(BRANO)
    assert all("pitch" in s for s in oggi.values()) and len(oggi) == 16
    assert sum("density" not in s for s in oggi.values()) == 14
    assert sum(s.get("distribution") == 1 for s in oggi.values()) == 14
    ok("nel brano tutti gli stream dichiarano l'altezza, 14 su 16 non la densita', 14 hanno `distribution: 1`")
    voci = [re.search(rf"(?ms)^\*\*{v}\*\*.*?(?=^\*\*|^## )", mostra(r, c, "CONTEXT.md"))[0]
            for v in ("zona d'ombra", "cresta", "flutter") for r, c in ((GS, DIARIO), (MN, BRANO))]
    assert voci[0::2] == voci[1::2]
    assert "L'unica altezza del sistema" in mostra(MN, BRANO, "CONTEXT.md")
    ok("flutter, cresta e zona d'ombra: stessa definizione nei due vocabolari")
    assi = {}
    for nome in ("001-41-duration-pitch", "001-41-speed-pitch", "001-41-duration-speed",
                 "001-41-duration-fill-factor", "001-41"):
        assi[nome] = yaml.safe_load(mostra(MN, BRANO, f"studies/{nome}/study.yml"))["axes"]
    assert sum("pitch.ratio" in a for a in assi.values()) == 2
    riempimento = sorted((min(a["fill_factor"]["values"]), max(a["fill_factor"]["values"]))
                         for a in assi.values() if "fill_factor" in a)
    assert riempimento == [(0.5, 2), (0.5, 8)]
    ok("negli studi del brano il rapporto di altezza e' asse in due, il fattore di riempimento in due")


def stream2():
    def curva(s):
        return [(round(t * s["duration"], 2), v) for t, v in s["grain"]["duration"]]

    agosto = next(s for s in yaml.safe_load(mostra(MN, "d477eb9", "mare-nostrum.yml"))["streams"]
                  if s["stream_id"] == "stream2")
    ottobre8, ottobre22, oggi = (master(c)[1]["stream2"] for c in ("584e387", "1979ce1", BRANO))
    assert agosto["pitch"]["ratio"] == ottobre8["pitch"]["ratio"] == 0.2
    assert ottobre22["pitch"]["ratio"] == oggi["pitch"]["ratio"]
    assert oggi["pitch"]["ratio"] == {"type": "step", "points": [[0, 0.2], [0.792, 0.4], [1, 0.2]]}
    assert curva(agosto) == curva(ottobre8) == curva(ottobre22) == curva(oggi)
    assert round(ottobre8["duration"], 1) == 173.5 and round(oggi["duration"], 1) == 178.5
    nato = git(MN, "log", "--diff-filter=A", "--format=%as", "114f3a2", "--", "studies/grana-001-41/study.yml")
    assert nato.strip() == "2026-09-04"
    studio = yaml.safe_load(mostra(MN, BRANO, "studies/001-41-duration-pitch/study.yml"))
    assert studio["base"]["sample"] == oggi["sample"]
    assert 0.4 not in studio["axes"]["pitch.ratio"]["values"]
    frase = "quale insieme di parametri renda meglio la connotazione della marea che sto cercando"
    assert frase in CAPITOLO and frase in piano(mostra(MN, BRANO, "studies/ascolto/2026-09-04.md"))
    ok("`stream2`: stessa curva della durata in secondi da agosto; il 22 ottobre 178,5 s e il rapporto a 0,4")


if __name__ == "__main__":
    for prova in (citazioni, pagine, zona_d_ombra, versions, prima_versione, ottobre, vincolo, stream2):
        prova()
    print("\ntutte le verifiche passano")
