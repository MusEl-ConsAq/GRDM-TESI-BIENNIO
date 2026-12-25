#!/usr/bin/env python3
"""Riscrive uno stream guidato da una mappa caotica con le stesse attese in ordine sorteggiato.

Uso:  python esempi/mappe-caotiche/rimescola.py ingresso.yml uscita.yml [--seme 1441]

Ogni stream di `ingresso.yml` in cui `grain.iot` legge una mappa caotica diventa, in
`uscita.yml`, uno stream con le stesse attese fra i grani (quelle che il motore ha
realizzato) nell'ordine sorteggiato da `--seme`: stessi valori, nessuna memoria. Le attese
sono scritte come inviluppo a gradini su `grain.iot`; ogni gradino comincia un decimo di
millisecondo prima del grano che lo legge. Il resto dello stream non cambia, identificativo
compreso, cosi' anche le estrazioni casuali degli altri parametri restano le stesse. Cambia
la `duration`: finisce con la coda dell'ultimo grano, altrimenti il motore lo scarterebbe.
Gli altri stream del documento restano come sono.

Se nell'ingresso `r` si muove nel tempo, il sorteggio cancella anche quel percorso, non solo
la memoria fra un grano e il successivo: per giudicare la sola memoria serve `r` fermo.

Lo script si ferma se la mappa caotica guida anche altri parametri, che terrebbero l'ordine
di prima, e con `time_mode: normalized` o un `grain.duration_unit` diverso dai secondi.
Prima di finire rilegge col motore cio' che ha scritto e controlla le attese.

PGE_DIR (default ../PythonGranularEngine) indica il repo del motore: se ne usano src/ e
refs/ (i campioni). Serve una versione con le mappe caotiche (da ace4ce8 in poi).
"""
import argparse
import contextlib
import copy
import io
import os
import random
import re
import sys
from pathlib import Path

import numpy as np
import yaml

AQUI = Path(__file__).resolve().parent
PGE = Path(os.environ.get("PGE_DIR", AQUI.parents[1].parent / "PythonGranularEngine")).resolve()
REFS = str(PGE / "refs")

if not (PGE / "src" / "pge").is_dir():
    sys.exit(f"Non trovo il motore in {PGE}: indica il suo repository con PGE_DIR.")
if not (PGE / "src" / "pge" / "maps").is_dir():
    sys.exit(f"Il motore in {PGE} non ha le mappe caotiche (`maps:`): la 9.1.0 non le conosce, "
             "serve una versione da ace4ce8 in poi.")
sys.path.insert(0, str(PGE / "src"))

from pge import api  # noqa: E402

ANTICIPO = 1e-4      # il gradino comincia un decimo di millisecondo prima del grano
NON_ESPRESSIONI = ("stream_id", "sample", "rng_group", "maps")


class NonRimescolabile(Exception):
    """Lo stream non si puo' riscrivere senza cambiare altro oltre all'ordine."""


def carica(percorso, campioni=REFS):
    """Il Generator di un file, col rumore di stdout/stderr tolto."""
    with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
        return api.load_generator(str(percorso), samples_dir=str(campioni))


def onset(stream):
    """Gli onset dei grani della voce 0."""
    return np.array([g.onset for g in stream.voices[0]])


def _campi_che_leggono(nodo, mappe, dove=""):
    """I campi di uno stream la cui espressione nomina una delle mappe."""
    if isinstance(nodo, dict):
        return [c for k, v in nodo.items() if dove or k not in NON_ESPRESSIONI
                for c in _campi_che_leggono(v, mappe, f"{dove}.{k}" if dove else k)]
    if isinstance(nodo, list):
        return [c for v in nodo for c in _campi_che_leggono(v, mappe, dove)]
    if isinstance(nodo, str) and any(re.search(rf"\b{re.escape(m)}\b", nodo) for m in mappe):
        return [dove]
    return []


def rimescola_stream(grezzo, stream, seme):
    """Lo YAML di uno stream con le attese del suo `stream` generato, in ordine sorteggiato."""
    nome = grezzo.get("stream_id")
    altri = [c for c in _campi_che_leggono(grezzo, grezzo["maps"]) if c != "grain.iot"]
    if altri:
        raise NonRimescolabile(f"stream `{nome}`: la mappa caotica guida anche {', '.join(altri)}, "
                               "che terrebbero l'ordine di prima")
    if grezzo.get("time_mode", "absolute") != "absolute":
        raise NonRimescolabile(f"stream `{nome}`: `time_mode` deve essere `absolute`")
    if grezzo["grain"].get("duration_unit", "seconds") != "seconds":
        raise NonRimescolabile(f"stream `{nome}`: `grain.duration_unit` deve essere `seconds`")

    attese = [float(a) for a in np.diff(onset(stream))]
    if len(attese) < 2:
        raise NonRimescolabile(f"stream `{nome}`: servono almeno tre grani")
    random.Random(seme).shuffle(attese)
    tempi = np.concatenate([[0.0], np.cumsum(attese)])
    anticipo = min(ANTICIPO, min(attese) / 2)
    punti = [[0.0, attese[0]]] + [[float(tempi[k]) - anticipo, attese[k]] for k in range(1, len(attese))]

    nuovo = copy.deepcopy(grezzo)
    del nuovo["maps"]
    nuovo["grain"]["iot"] = {"type": "step", "points": punti}
    durate = np.array([g.duration for g in stream.voices[0]])
    nuovo["duration"] = float((tempi + durate).max())
    return nuovo, attese


def rimescola(ingresso, uscita, seme=1441):
    """Scrive `uscita` e rende {stream_id: attese nell'ordine nuovo}, controllate sul motore."""
    ingresso, uscita = Path(ingresso), Path(uscita)
    if uscita.resolve() == ingresso.resolve():
        raise NonRimescolabile("l'uscita coincide con l'ingresso")
    documento = yaml.safe_load(ingresso.read_text(encoding="utf-8"))
    generati = {s.stream_id: s for s in carica(ingresso).streams}
    attese = {}
    for i, grezzo in enumerate(documento["streams"]):
        iot = (grezzo.get("grain") or {}).get("iot")
        if not grezzo.get("maps") or not _campi_che_leggono(iot, grezzo["maps"], "grain.iot"):
            continue
        nome = grezzo["stream_id"]
        if nome not in generati:
            raise NonRimescolabile(f"stream `{nome}`: e' spento, il motore non lo genera")
        documento["streams"][i], attese[nome] = rimescola_stream(grezzo, generati[nome], seme)
    if not attese:
        raise NonRimescolabile(f"{ingresso}: nessuno stream ha un `grain.iot` che legge una mappa caotica")

    testa = (f"# Da {ingresso.name}, con le attese di {', '.join(attese)} in ordine sorteggiato (seme {seme}).\n"
             "# Scritto da esempi/mappe-caotiche/rimescola.py.\n")
    uscita.write_text(testa + yaml.safe_dump(documento, sort_keys=False, allow_unicode=True,
                                             default_flow_style=None), encoding="utf-8")

    riletti = {s.stream_id: s for s in carica(uscita).streams}
    for nome, volute in attese.items():
        ottenute = np.diff(onset(riletti[nome]))
        if len(ottenute) != len(volute) or np.abs(ottenute - volute).max() >= ANTICIPO:
            raise NonRimescolabile(f"stream `{nome}`: il motore non rende le attese volute "
                                   f"({len(ottenute)} invece di {len(volute)}, o diverse)")
    return attese


def main():
    p = argparse.ArgumentParser(description="Le attese di una mappa caotica in ordine sorteggiato.")
    p.add_argument("ingresso")
    p.add_argument("uscita")
    p.add_argument("--seme", type=int, default=1441, help="seme del sorteggio (default 1441)")
    a = p.parse_args()
    try:
        attese = rimescola(a.ingresso, a.uscita, a.seme)
    except NonRimescolabile as e:
        sys.exit(f"Non rimescolo: {e}.")
    for nome, v in attese.items():
        print(f"{a.uscita}: stream `{nome}`, {len(v)} attese rimescolate con il seme {a.seme}")


if __name__ == "__main__":
    main()
