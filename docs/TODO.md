# Stato del lavoro sulla tesi

Aggiornato il 2 gennaio 2027. **Consegna: metà gennaio 2027.** Il giorno esatto non si sa ancora.

La tesi è un lavoro in corso. Questa lista dice a che punto siamo; il come sta nel [piano](plans/2026-12-24-001-review-tesi-plan.md). Se i due non coincidono, vale la lista.

## Su che cosa è scritta la tesi

| Repository | La tesi oggi descrive | Ultimo commit visto su `origin/main` | Definitivo |
|---|---|---|---|
| PythonGranularEngine | `ace4ce8` nei capitoli 3, 4, 7 e 10; 9.1.0 nell'introduzione e nelle conclusioni, `1188dbc` nel capitolo 11 | `7511190`, 27 dicembre: `ace4ce8` più le correzioni delle issue 319, 321, 323 e 324 | da fissare: release nuova |
| mare-nostrum | `a26b0f8` | `34d1aaa`, 27 dicembre: `a26b0f8` più due correzioni, al laboratorio (issue 22) e a `make brano` (issue 26); il brano è identico | da fissare: Giulio ci lavora |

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
- [ ] Il brano riascoltato con il seme 1441.
- [ ] Mappa logistica contro le stesse attese rimescolate: che cosa si sente. Tre coppie, a `r` fermo; i file e l'ordine sono in granulation-studies, `studies/ascolto/2026-12-25.md`. Serve per D10 e per la sezione 7.7.
- [ ] Capitolo 7, due domande nel testo: se le mappe caotiche hanno un legame con il repository del 28 gennaio 2025 su Di Scipio 1990 (sezione 7.1), e che cosa si sente nelle tre coppie (sezione 7.7, la stessa voce di questa lista). La risposta va nel punto segnato.
- [ ] Capitolo 11, una domanda nel testo: se il rapporto di altezza di `stream2`, che il 22 ottobre passa da 0,2 a 0,4, viene dall'ascolto dello studio `001-41-duration-pitch`.
- [ ] I TODO nel testo: `grep -rn 'TODO(giulio)' docs/sezioni`.

## In attesa

- [ ] Blocco 9, #14: congelamento. Con la release di PGE e il brano definitivo.
- [ ] Blocco 10, #15: la cornice. Dopo il 9.
- [ ] Blocco 11, #16: rilettura. Per ultimo.

## Da ricontrollare quando si arriva lì

- `file:` e le mappe caotiche non sono ancora in una release di PGE: a `ace4ce8` stanno in «[Non rilasciato]» e l'ultimo tag è `v9.1.0`. Il piano (sezione 5, capitolo 4) dà `file:` per rilasciato: con la release nuova si toglie la frase in apertura della sezione 4.6.
- Con la release, blocco 9: i `TODO(giulio)` accanto alle frasi che nominano la versione nei capitoli 3, 4 e 7. Nel capitolo 10 i numeri del motore (classi, file, righe, test, documenti) sono ad `ace4ce8` e li controlla `verifica_ecosistema.py`.
- PythonGranularEngine, issue 319: corretta il 25 dicembre (`b12a30b`). Un'espressione costante fuori limite, come `(1/0)`, ora è un errore al caricamento. La tesi descrive ancora `ace4ce8`, che la taglia: quando passa alla release nuova (blocco 9) cambiano la sezione 4.2, la tabella che chiude il capitolo 4 e `verifica_linguaggio.py`. Fino ad allora `verifica_linguaggio.py` si ferma su `main` di PGE: si lancia con `PGE_DIR` su un clone a `ace4ce8`. Gli script dei capitoli 2, 5, 6 e 7 passano su tutti e due.
- PythonGranularEngine, issue 321: corretta il 27 dicembre (`3ac4780`). Nell'impronta della cache entra anche il formato audio, quando non è aif. La tesi descrive ancora `ace4ce8`: con la release nuova (blocco 9) si aggiunge una voce all'elenco di «Il fingerprint», nel capitolo 8.
- PythonGranularEngine, issue 324: dal 27 dicembre (`9be719d`) il formato compatto accetta al più 100 000 ripetizioni. Con la release nuova (blocco 9) si può dire nel capitolo 4, dove si spiega il terzo elemento.
- Capitolo 10 e figura dell'ecosistema: `verifica_ecosistema.py`, dopo un `git fetch` nei sette cloni. Si ferma se si sposta un sottomodulo (nella figura e nel testo ci sono i commit). L'opzione `--github` non c'è più.
- Capitolo 10: con il brano definitivo si rifanno le schermate, `esempi/strumenti/schermate.py --brano origin/main` (meno di cinque minuti). Poi si aggiorna il commit in testa allo script e in `verifica_ecosistema.py` e si rileggono le didascalie e i numeri di `stream2`.
- Blocco 10: la figura `docs/images/ecosistema.pdf` è pronta e non è ancora nel testo. Due commenti segnano i punti, nell'introduzione e nel capitolo 10.
- Capitolo 7: Di Scipio 1990 è citato con il titolo della sezione, perché il PDF è una ricomposizione senza i numeri di pagina degli atti. Se si trova l'originale, si mette la pagina.
- Capitolo 7: se una mappa caotica entra in *mare-nostrum*, cambia la prima frase della sezione 7.8. Dopo l'ascolto delle tre coppie cambia la fine della 7.7.
- Ogni volta che si tocca un listato o un numero del capitolo 7: `verifica_mappe.py`, che genera anche i listati.
- Capitolo 11: ogni volta che si tocca una citazione dal diario o la storia del master, `verifica_storia.py`. Le citazioni nuove vanno aggiunte al suo elenco.
- Capitolo 11, blocco 9: se il brano cambia, si ricontrolla anche «Che cosa è passato nel brano» (quattordici stream su sedici) e il primo gruppo confrontato con il 21 agosto.
- Conclusioni, blocco 10: la riga 11 dice che il laboratorio ha una sola sessione di ascolto documentata. Vale per il diario del brano: quello di granulation-studies ora è nel capitolo 11. La riga 27 presenta PGE-ui come se il brano non fosse stato scritto lì.
- Introduzione, riga 53: la struttura della tesi passa dal capitolo 6 all'8. La frase sul capitolo 7 si aggiunge con il blocco 10, #15.
- Ogni volta che si aggiunge o si sposta un capitolo o una sezione: `python3 esempi/struttura/verifica_rimandi.py`, e poi leggere l'elenco.

## Fatto

- [x] 2 gennaio: issue 25. Il capitolo 10 si chiama «Gli strumenti e il metodo» e segue `stream2` dallo studio al laboratorio a PGE-ui, con cinque figure rifatte da `esempi/strumenti/schermate.py`. Sono usciti i conteggi dei commit, le versioni, le regole delle pull request e il caso delle mappe caotiche. Nel capitolo 11 un passo su `stream2`; ritoccate le frasi che riassumono il capitolo 10 in introduzione, riassunto e conclusioni. Le voci più vecchie di questo elenco descrivono il capitolo com'era prima.
- [x] 26 dicembre: capitolo 7, la citazione di Di Scipio 2002 è a p. 115 e non alle pp. 115-116. Tolti dal materiale di studio gli accostamenti alla *soundscape composition* (D11).
- [x] 26 dicembre: materiale di studio, le sedici pagine interattive riscritte come lezioni: filo dichiarato, legenda per ogni grafico, titolo della sezione e comandi sempre in alto. Corretti anche alcuni errori nelle pagine e in cinque riassunti. Non tocca il testo della tesi.
- [x] 26 dicembre: granulation-studies, pull request 105. Il laboratorio si accorge se il file è cambiato su disco, come in *mare-nostrum* (issue 90); chiuse anche la 97 e la 100. Il motore degli studi resta ad `ace4ce8`, e il testo non cambia.
- [x] 26 dicembre: gl-ls, issue 51, corretta con la pull request 69. La fine del caso della densità, nel capitolo 10, lo racconta.
- [x] 26 dicembre: Giulio ha detto perché i repository sono separati: il motore non deve dipendere dalla parte grafica né dall'ambiente degli studi. È nel capitolo 10, in fondo a «Sette repository, un lavoro solo». Da ricontrollare con la release (blocco 9): le quattro librerie del motore e le versioni di `pygls`.
- [x] 25 dicembre: blocco 6, #12. La figura dell'ecosistema e la seconda metà del capitolo 10, che ora si chiama «Metodo ed ecosistema». `verifica_ecosistema.py` riesegue le diagnosi citate e controlla commit, date e stato delle pull request. Quattro punti del piano corretti (sezione 6.3).
- [x] 25 dicembre: risposte di Giulio sul capitolo 11. Che cosa cambia con PGE-ui (G3), che cosa si è sentito il 29 e il 30 luglio (G4) e l'origine di `stream6` e `stream24` (G9): non lo sa o non lo ricorda, e la tesi non ne parla. In `silenzi.wav` c'è la sua voce che dice a bassa voce «silenzi»; `corpus.wav`, sul suo computer, è un collegamento a `refs/voice.wav` di PGE, la voce degli esempi.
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
