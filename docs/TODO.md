# Stato del lavoro sulla tesi

Aggiornato il 24 dicembre 2026. **Consegna: metà gennaio 2027.** Il giorno esatto non si sa ancora.

La tesi è un lavoro in corso. Questa lista dice a che punto siamo; il come sta nel [piano](plans/2026-12-24-001-review-tesi-plan.md). Se i due non coincidono, vale la lista.

## Su che cosa è scritta la tesi

| Repository | La tesi oggi descrive | Ultimo commit visto su `origin/main` | Definitivo |
|---|---|---|---|
| PythonGranularEngine | 9.1.0, `1188dbc` | `ace4ce8`, 12 novembre, con le mappe caotiche | da fissare: release nuova |
| mare-nostrum | `a26b0f8` | `a26b0f8`, 25 ottobre | da fissare: Giulio ci lavora |

Se l'ultimo commit è cambiato, qualcosa di quello che segue può essere superato: controllare prima di scrivere.

## In corso (Giulio)

Non scriverne nella tesi come se fossero cose finite.

- [ ] **Mappe caotiche in PGE**: ascoltarle e capire come usarle. Almeno tre o quattro giorni dal 24 dicembre.
- [ ] ***mare-nostrum***: il brano non è finito. Capire anche se ci entra una mappa caotica.
- [ ] **Release nuova di PGE**: prevista nei prossimi giorni, contenuto da capire (D1).
- [ ] **Caos o caso?** L'obiezione di Truax: Giulio non ha ancora una risposta (D10).
- [ ] **Mappe caotiche che scelgono i suoni da un dizionario**: da capire. Per ora sta negli sviluppi futuri (D9).

## Da decidere (Giulio)

- [ ] D7: come mostrare che la tesi riunisce tutto l'ecosistema. Tre proposte nel piano, sezione 6.3. **È l'unica cosa che blocca la rinumerazione.**
- [ ] «Tesi» al posto di «tesina» in tutto il testo?
- [ ] Il titolo: oggi nomina solo il motore.

## Sviluppi futuri del motore (non bloccano la tesi)

- [ ] PythonGranularEngine, issue 317, più file per stream: rispondere a G1-G4 prima di lanciarla.
- [ ] PythonGranularEngine, issue 318, granulazione dentro il grano: rispondere a G1-G6. In testa ha una prova d'ascolto sul coro che si fa già oggi, senza toccare il motore.
- Le due issue toccano gli stessi file: una alla volta, la seconda dopo il merge della prima.
- Se una delle due entra nel motore prima della consegna, il limite corrispondente nelle conclusioni (`98`, righe 19 e 25) va riscritto.

## Da scrivere o fornire (Giulio)

- [ ] Frontespizio: il modello ha una riga «(indirizzo compositivo)». Serve anche qui? Se sì, si scrive in `metadata.yaml`, campo `indirizzo`.
- [ ] Frontespizio: l'e-mail nel piè di pagina è `sprotocollo@consaq.it`, copiata dal modello. È un refuso?
- [ ] Perché ha voluto le mappe caotiche.
- [ ] Che cosa cambia nel comporre con PGE-ui.
- [ ] Da dove viene `stream6` e con quali strumenti lo ha scritto.
- [ ] Ascolti del 29 e 30 luglio: che cosa si è sentito.
- [ ] Il brano riascoltato con il seme 1441.
- [ ] I TODO nel testo: `grep -rn 'TODO(giulio)' docs/sezioni`.

## Pronto a partire

- [ ] Blocco 2: bibliografia sul caos.
- [ ] Blocco 4, il resto: gli script `verifica_mappe.py` e `rimescola.py`. Esempi e figure ci sono già.

## In attesa

- [ ] Blocco 1, rinumerazione: aspetta D7.
- [ ] Blocchi 3, 5 e 6: aspettano il blocco 1. Si scrivono sul motore `ace4ce8`.
- [ ] Blocco 7: la parte sugli ascolti aspetta il blocco 1, quella sul brano aspetta che il brano sia fermo.
- [ ] Blocco 8, studio d'ascolto: aspetta il lavoro di Giulio sulle mappe caotiche.
- [ ] Blocco 9, congelamento: aspetta la release di PGE e il commit definitivo del brano.
- [ ] Blocchi 10 e 11, introduzione, conclusioni e rilettura: per ultimi.
- [ ] Issue esecutive: da aprire dopo l'approvazione del piano.

## Da ricontrollare quando si arriva lì

- PGE-ls, pull request 80 (mappe caotiche): aperta il 24 dicembre.
- gl-ls, issue 51 (tetto della densità): aperta il 24 dicembre.

## Fatto

- [x] 24 dicembre: piano della review, unito (pull request 4).
- [x] 24 dicembre: frontespizio come il modello, con i dati di Giulio, unito (pull request 5).
- [x] 24 dicembre: tre esempi con la mappa logistica e le figure di tutte le mappe del catalogo.
- [x] Deciso: un capitolo nuovo per le mappe caotiche (D6), con quegli esempi e quelle figure (D2).
- [x] Deciso: più file per stream e granulazione dentro il grano restano sviluppi futuri (D4). Piani d'azione e prompt sono nelle issue 317 e 318 di PythonGranularEngine.
- [x] Deciso: esperienze di PGE-ui e granulation-studies nel capitolo sull'uso compositivo (D8).
- [x] Deciso: nessun accostamento alla *soundscape composition* (D11).
- [x] Deciso: si possono aprire issue negli altri repository, dove serve (D12).
