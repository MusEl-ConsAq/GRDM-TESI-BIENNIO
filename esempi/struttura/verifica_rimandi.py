#!/usr/bin/env python3
"""Controlla i rimandi fra i capitoli, che nel testo sono numeri scritti a mano.

Uso, da qualunque cartella (basta la libreria standard, il motore non serve):
    python3 esempi/struttura/verifica_rimandi.py

I numeri di capitolo e di sezione si ricavano dai titoli di docs/sezioni,
nell'ordine in cui build-tesina.py concatena i file e con la regola di pandoc
(`number-sections`). I `#` nei blocchi di codice e nei commenti HTML non sono
titoli.

I rimandi si cercano in docs/sezioni e nei sorgenti di esempi/ (.md, .py, .yml,
.tex):
  - «capitolo N», «capitoli N e M», «dal capitolo N al M»;
  - «sezione N.M», «sottosezione N.M.P», «sezioni N.M e N.P»;
  - solo in docs/sezioni, il numero da solo fra parentesi, «(4.2)», e quelli
    senza numero, come «capitolo precedente».

Per ognuno stampa il titolo a cui porta e la frase in cui sta. Esce con 1 se un
rimando porta a un numero che non esiste. Se il numero esiste ma il capitolo e'
quello sbagliato lo script non se ne accorge: per questo stampa i titoli, che
vanno letti.
"""

import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
SEZIONI = REPO / "docs" / "sezioni"
ESEMPI = REPO / "esempi"
ESTENSIONI = {".md", ".py", ".yml", ".tex"}

NUM = r"\d+(?:\.\d+)*"
# Fra la parola e il numero puo' esserci un a capo, anche dentro un commento.
STACCO = r"[\s#%]+"
NUMERATO = re.compile(
    rf"\b(?:(?P<uno>capitolo|(?:sotto)*sezione){STACCO}(?P<n>{NUM}(?:{STACCO}al{STACCO}{NUM})?)"
    rf"|(?P<piu>capitoli|(?:sotto)*sezioni){STACCO}"
    rf"(?P<nn>{NUM}(?:(?:\s*[,-]{STACCO}?|{STACCO}(?:e|ed|o|al){STACCO}){NUM})*))",
    re.IGNORECASE)
PARENTESI = re.compile(r"\((?P<n>\d+\.\d+)\)")
RELATIVO = re.compile(
    r"\bcapitolo\s+(?P<dopo>precedente|seguente|successivo)\b|\b(?P<prima>prossimo)\s+capitolo\b",
    re.IGNORECASE)


def capitoli():
    """I file dei capitoli, nell'ordine di build-tesina.py."""
    return sorted(f for f in SEZIONI.glob("*.md") if f.name != "RIASSUNTO.md")


def senza_codice(testo):
    """Il testo senza commenti HTML e senza blocchi di codice."""
    testo = re.sub(r"<!--.*?-->", "", testo, flags=re.S)
    righe, recinto = [], None
    for riga in testo.splitlines():
        m = re.match(r" {0,3}(`{3,}|~{3,})", riga)
        if recinto:
            if m and m[1].startswith(recinto) and not riga.strip().strip(recinto[0]):
                recinto = None
        elif m:
            recinto = m[1]
        else:
            righe.append(riga)
    return "\n".join(righe)


def indice():
    """{numero: titolo} di capitoli e sezioni, e {file: numero del capitolo}."""
    titoli, numero_di, conta = {}, {}, [0] * 6
    for f in capitoli():
        for m in re.finditer(r"^(#{1,6})\s+(.+?)\s*$", senza_codice(f.read_text(encoding="utf-8")), re.M):
            titolo = m[2]
            attributi = re.search(r"\s*\{([^{}]*)\}$", titolo)
            if attributi:
                titolo = titolo[:attributi.start()]
                if re.search(r"(^|\s)(-|\.unnumbered)(\s|$)", attributi[1]):
                    continue
            livello = len(m[1])
            conta[livello - 1] += 1
            conta[livello:] = [0] * (6 - livello)
            titoli[".".join(map(str, conta[:livello]))] = titolo
        numero_di[f] = conta[0]
    return titoli, numero_di


def frase(testo, inizio, fine):
    """La frase che contiene il rimando, accorciata, con il rimando fra « »."""
    prima = re.split(r"(?<=[.!?;])\s|\n\s*\n", testo[max(0, inizio - 300):inizio])[-1]
    dopo = re.split(r"(?<=[.!?;])\s|\n\s*\n", testo[fine:fine + 200])[0]
    pulisci = lambda s: re.sub(r"\s+", " ", s)
    prima, dopo = pulisci(prima), pulisci(dopo)
    return (("…" + prima[-110:] if len(prima) > 110 else prima) + "«" + pulisci(testo[inizio:fine])
            + "»" + (dopo[:70] + "…" if len(dopo) > 70 else dopo)).strip()


def rimandi(f, numero_di):
    """(posizione, fine, numero, e' un rimando a sezione) per ogni rimando del file."""
    testo = f.read_text(encoding="utf-8")
    trovati = []
    for m in NUMERATO.finditer(testo):
        sezione = "sezion" in (m["uno"] or m["piu"]).lower()
        trovati += [(m.start(), m.end(), n, sezione) for n in re.findall(NUM, m["n"] or m["nn"])]
    if f in numero_di:
        trovati += [(m.start(), m.end(), m["n"], True) for m in PARENTESI.finditer(testo)]
        for m in RELATIVO.finditer(testo):
            passo = -1 if (m["dopo"] or "").lower() == "precedente" else 1
            trovati.append((m.start(), m.end(), str(numero_di[f] + passo), False))
    return testo, sorted(trovati, key=lambda r: r[0])


def main():
    titoli, numero_di = indice()
    print("Capitoli")
    for numero, titolo in titoli.items():
        if "." not in numero:
            print(f"  {numero:>2}  {titolo}")

    sorgenti = sorted(SEZIONI.glob("*.md")) + sorted(
        f for f in ESEMPI.rglob("*") if f.suffix in ESTENSIONI and f != Path(__file__).resolve())
    totale, errori = 0, []
    for f in sorgenti:
        testo, trovati = rimandi(f, numero_di)
        if trovati:
            print(f"\n{f.relative_to(REPO)}")
        for inizio, fine, numero, sezione in trovati:
            totale += 1
            riga = testo.count("\n", 0, inizio) + 1
            # «sezione 3», senza punto, non dice in quale capitolo: e' un errore.
            titolo = titoli.get(numero) if sezione == ("." in numero) else None
            if titolo is None:
                errori.append(f"{f.relative_to(REPO)}:{riga}: {numero}")
            print(f"  {riga:>4}  {numero:<6} {titolo or 'NON ESISTE'}\n        {frase(testo, inizio, fine)}")

    print(f"\n{totale} rimandi, {len(errori)} che non portano a niente")
    for e in errori:
        print("  " + e)
    return 1 if errori or not totale else 0


if __name__ == "__main__":
    sys.exit(main())
