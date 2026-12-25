# Stato del lavoro sulla tesi

Aggiornato il 25 dicembre 2026. **Consegna: metà gennaio 2027.** Il giorno esatto non si sa ancora.

La tesi è un lavoro in corso. Questa lista dice a che punto siamo; il come sta nel [piano](plans/2026-12-24-001-review-tesi-plan.md). Se i due non coincidono, vale la lista.

## Su che cosa è scritta la tesi

| Repository | La tesi oggi descrive | Ultimo commit visto su `origin/main` | Definitivo |
|---|---|---|---|
| PythonGranularEngine | `ace4ce8` nei capitoli 3, 4 e 10; 9.1.0 nell'introduzione e nelle conclusioni, `1188dbc` nel capitolo 11 | `ace4ce8`, 12 novembre, con le mappe caotiche | da fissare: release nuova |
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

- [ ] Il titolo: oggi nomina solo il motore, mentre la tesi riunisce l'ecosistema.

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
- [ ] Se `stream6` è nato da uno studio preciso.
- [ ] Ascolti del 29 e 30 luglio: che cosa si è sentito.
- [ ] Il brano riascoltato con il seme 1441.
- [ ] Mappa logistica contro le stesse attese rimescolate: che cosa si sente. Tre coppie, a `r` fermo; i file e l'ordine sono in granulation-studies, `studies/ascolto/2026-12-25.md`. Serve per D10 e per la sezione 7.7.
- [ ] I TODO nel testo: `grep -rn 'TODO(giulio)' docs/sezioni`.

## Pronto a partire

- [ ] Blocco 5, #11: il capitolo 7. I blocchi 2 e 4 sono fatti: può partire. I passi delle fonti, con le pagine, sono nella pull request che chiude la #8. Il file `07-MAPPE-CAOTICHE.md` c'è già, con il titolo proposto dal piano e un capoverso di apertura.
- [ ] Blocco 7, #13: gli studi d'ascolto e PGE-ui.
- [ ] Blocco 6, #12: la figura dell'ecosistema e la seconda metà del capitolo 10.

## In attesa

- [ ] Blocco 9, #14: congelamento. Dopo i blocchi 3, 5, 6 e 7, con la release di PGE e il brano definitivo.
- [ ] Blocco 10, #15: la cornice. Dopo il 9.
- [ ] Blocco 11, #16: rilettura. Per ultimo.

## Da ricontrollare quando si arriva lì

- `file:` e le mappe caotiche non sono ancora in una release di PGE: a `ace4ce8` stanno in «[Non rilasciato]» e l'ultimo tag è `v9.1.0`. Il piano (sezione 5, capitolo 4) dà `file:` per rilasciato: con la release nuova si toglie la frase in apertura della sezione 4.6.
- Con la release, blocco 9: i `TODO(giulio)` accanto alle frasi che nominano la versione nei capitoli 3, 4 e 10. Il numero di test (9 578) viene dalla CI di PGE sul commit descritto.
- PythonGranularEngine, issue 319 (un'espressione costante fuori limite, come `(1/0)`, si taglia invece di dare un errore): se viene corretta prima della consegna cambiano la sezione 4.2, la tabella che chiude il capitolo 4 e `verifica_linguaggio.py`.
- Capitolo 10, blocco 6: PGE ha ora anche il registro di ciò che legge PGE-ls (`tests/test_downstream_surface_pge_ls.py`), e il capitolo nomina soltanto quello di PGE-ui.
- Capitolo 7: di Di Scipio 1990 il PDF è una ricomposizione senza i numeri di pagina degli atti. Una citazione letterale si dà con il titolo della sezione, oppure si cerca la pagina sull'originale.
- Capitolo 7: le autocorrelazioni di partenza si prendono da `verifica_mappe.py`, non dal documento di PGE, che non dice durata e seme. L'intervallo 53-191 ms vale per 12 secondi.
- PGE-ls, pull request 80 (mappe caotiche): aperta il 24 dicembre.
- gl-ls, issue 51 (tetto della densità): aperta il 24 dicembre.
- Introduzione, riga 51: la struttura della tesi passa dal capitolo 6 all'8. La frase sul capitolo 7 si aggiunge con il blocco 10, #15.
- Ogni volta che si aggiunge o si sposta un capitolo o una sezione: `python3 esempi/struttura/verifica_rimandi.py`, e poi leggere l'elenco.

## Fatto

- [x] 25 dicembre: blocco 8, granulation-studies 103. Studi `caos_logistica` e `caos_logistica_rimescolata`, a `r` 3,5, 3,57 e 3,9, con il motore a `ace4ce8`. L'ascolto è di Giulio.
- [x] 25 dicembre: blocco 2, #8. Nove voci nuove nel `.bib`, controllate sui PDF; `DiScipio1991cim` finisce a p. 350 e non 349; `Rizzuti2006` e `DiScipio1999dafx` restano senza pagine, perché i PDF non sono numerati. Quattro punti del piano corretti (sezioni 6.1 e 8).
- [x] 25 dicembre: blocco 4, #10. `verifica_mappe.py` e `rimescola.py` in `esempi/mappe-caotiche/`; tre punti del piano corretti (sezioni 6.1 e 7).
- [x] 25 dicembre: blocco 3, #9. I capitoli 3, 4 e la prima metà del 10 descrivono `ace4ce8`; gli otto script passano; nella figura delle dipendenze ci sono `maps` ed `expressions`.
- [x] 24 dicembre: piano della review, unito (pull request 4).
- [x] 24 dicembre: frontespizio come il modello, con i dati di Giulio, unito (pull request 5).
- [x] 24 dicembre: piano approvato, undici issue esecutive aperte.
- [x] 24 dicembre: tre esempi con la mappa logistica e le figure di tutte le mappe del catalogo.
- [x] 24 dicembre: blocco 1, #7. Capitoli rinumerati, rimandi spostati e letti, «tesina» diventa «tesi».
- [x] Deciso: un capitolo nuovo per le mappe caotiche (D6), con quegli esempi e quelle figure (D2).
- [x] Deciso: più file per stream e granulazione dentro il grano restano sviluppi futuri (D4). Piani d'azione e prompt sono nelle issue 317 e 318 di PythonGranularEngine.
- [x] Deciso: esperienze di PGE-ui e granulation-studies nel capitolo sull'uso compositivo (D8).
- [x] Deciso: l'ecosistema fa da cornice, senza un capitolo in più (D7).
- [x] Deciso: nessun accostamento alla *soundscape composition* (D11).
- [x] Deciso: si possono aprire issue negli altri repository, dove serve (D12).
