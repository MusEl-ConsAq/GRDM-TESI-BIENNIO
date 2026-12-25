# Stato del lavoro sulla tesi

Aggiornato il 25 dicembre 2026. **Consegna: metà gennaio 2027.** Il giorno esatto non si sa ancora.

La tesi è un lavoro in corso. Questa lista dice a che punto siamo; il come sta nel [piano](plans/2026-12-24-001-review-tesi-plan.md). Se i due non coincidono, vale la lista.

## Su che cosa è scritta la tesi

| Repository | La tesi oggi descrive | Ultimo commit visto su `origin/main` | Definitivo |
|---|---|---|---|
| PythonGranularEngine | `ace4ce8` nei capitoli 3, 4, 7 e 10; 9.1.0 nell'introduzione e nelle conclusioni, `1188dbc` nel capitolo 11 | `b12a30b`, 25 dicembre: `ace4ce8` più la correzione della issue 319 | da fissare: release nuova |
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
- [ ] Che cosa cambia nel comporre con PGE-ui, e due conferme sul 22 ottobre: se i nove stream in coda erano prove dei campioni, e che cosa ha fatto anticipare il coro e tagliare `stream6` (G3). La domanda è nel capitolo 11, sezione «Il processo e la riproducibilità».
- [ ] Se `stream6` è nato da uno studio preciso, e se i grani di `stream24` (circa 5 campioni) riprendono quelli del 29 luglio (G9). Capitolo 11, «Che cosa è passato nel brano».
- [ ] Ascolti del 29 e 30 luglio: che cosa si è sentito; se il diario si può citare alla lettera (G4). Capitolo 11, «Che cosa si è sentito».
- [ ] Che cosa contengono `corpus.wav` e `silenzi.wav`, i file degli studi di luglio. Se sono già pianti, cambia l'apertura della sezione «Prima del brano».
- [ ] Il brano riascoltato con il seme 1441.
- [ ] Mappa logistica contro le stesse attese rimescolate: che cosa si sente. Tre coppie, a `r` fermo; i file e l'ordine sono in granulation-studies, `studies/ascolto/2026-12-25.md`. Serve per D10 e per la sezione 7.7.
- [ ] Capitolo 7, due domande nel testo: se le mappe caotiche hanno un legame con il repository del 28 gennaio 2025 su Di Scipio 1990 (sezione 7.1), e che cosa si sente nelle tre coppie (sezione 7.7, la stessa voce di questa lista). La risposta va nel punto segnato.
- [ ] I TODO nel testo: `grep -rn 'TODO(giulio)' docs/sezioni`.

## Pronto a partire

- [ ] Blocco 6, #12: la figura dell'ecosistema e la seconda metà del capitolo 10.

## In attesa

- [ ] Blocco 9, #14: congelamento. Dopo il blocco 6, con la release di PGE e il brano definitivo.
- [ ] Blocco 10, #15: la cornice. Dopo il 9.
- [ ] Blocco 11, #16: rilettura. Per ultimo.

## Da ricontrollare quando si arriva lì

- `file:` e le mappe caotiche non sono ancora in una release di PGE: a `ace4ce8` stanno in «[Non rilasciato]» e l'ultimo tag è `v9.1.0`. Il piano (sezione 5, capitolo 4) dà `file:` per rilasciato: con la release nuova si toglie la frase in apertura della sezione 4.6.
- Con la release, blocco 9: i `TODO(giulio)` accanto alle frasi che nominano la versione nei capitoli 3, 4, 7 e 10. Il numero di test (9 578) viene dalla CI di PGE sul commit descritto.
- PythonGranularEngine, issue 319: corretta il 25 dicembre (`b12a30b`). Un'espressione costante fuori limite, come `(1/0)`, ora è un errore al caricamento. La tesi descrive ancora `ace4ce8`, che la taglia: quando passa alla release nuova (blocco 9) cambiano la sezione 4.2, la tabella che chiude il capitolo 4 e `verifica_linguaggio.py`. Fino ad allora `verifica_linguaggio.py` si ferma su `main` di PGE: si lancia con `PGE_DIR` su un clone a `ace4ce8`. Gli script dei capitoli 2, 5, 6 e 7 passano su tutti e due.
- Capitolo 10, blocco 6: PGE ha ora anche il registro di ciò che legge PGE-ls (`tests/test_downstream_surface_pge_ls.py`), e il capitolo nomina soltanto quello di PGE-ui.
- Capitolo 7: Di Scipio 1990 è citato con il titolo della sezione, perché il PDF è una ricomposizione senza i numeri di pagina degli atti. Se si trova l'originale, si mette la pagina.
- Capitolo 7: se una mappa caotica entra in *mare-nostrum*, cambia la prima frase della sezione 7.8. Dopo l'ascolto delle tre coppie cambia la fine della 7.7.
- Ogni volta che si tocca un listato o un numero del capitolo 7: `verifica_mappe.py`, che genera anche i listati.
- PGE-ls, pull request 80 (mappe caotiche): aperta il 24 dicembre.
- gl-ls, issue 51 (tetto della densità): aperta il 24 dicembre.
- Capitolo 11: ogni volta che si tocca una citazione dal diario o la storia del master, `verifica_storia.py`. Le citazioni nuove vanno aggiunte al suo elenco.
- Capitolo 11, blocco 9: se il brano cambia, si ricontrolla anche «Che cosa è passato nel brano» (quattordici stream su sedici) e il primo gruppo confrontato con il 21 agosto.
- Conclusioni, blocco 10: la riga 11 dice che il laboratorio ha una sola sessione di ascolto documentata. Vale per il diario del brano: quello di granulation-studies ora è nel capitolo 11. La riga 27 presenta PGE-ui come se il brano non fosse stato scritto lì.
- Introduzione, riga 51: la struttura della tesi passa dal capitolo 6 all'8. La frase sul capitolo 7 si aggiunge con il blocco 10, #15.
- Ogni volta che si aggiunge o si sposta un capitolo o una sezione: `python3 esempi/struttura/verifica_rimandi.py`, e poi leggere l'elenco.

## Fatto

- [x] 25 dicembre: blocco 7, #13. Nel capitolo 11 la sezione «Prima del brano» sugli ascolti di luglio, il lessico riportato a granulation-studies e la storia del brano in PGE-ui. `verifica_storia.py` controlla le citazioni e i commit. Un punto del piano corretto: il brano comincia il 21 agosto, e `stream6` c'era già (sezioni 6.2 e 9).
- [x] 25 dicembre: Giulio ha detto perché ha voluto le mappe caotiche. È nel capitolo 7, in fondo alla sezione 7.1.
- [x] 25 dicembre: blocco 5, #11. Il capitolo 7 in otto sezioni, con sei figure, e i ritocchi ai capitoli 2, 5, 6, 8 e 9. `verifica_mappe.py` controlla anche le tre coppie a `r` fermo e genera i listati del capitolo. Due punti del piano completati (sezione 6.1).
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
