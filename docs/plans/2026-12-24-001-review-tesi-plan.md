# Piano della review della tesi

Stato: **approvato** da Giulio il 24 dicembre 2026, con le risposte della sezione 2. Lo stato del lavoro, giorno per giorno, sta in `docs/TODO.md`: se la lista e il piano non coincidono, vale la lista. Riferimento: issue 2. Scritto il 24 dicembre 2026, sulla tesi al commit `ab13613`.

Questo piano serve a sessioni che non hanno visto la conversazione da cui nasce. Contiene l'indice nuovo, che cosa cambia in ogni capitolo e da quale fonte, le decisioni, le figure, gli script, la bibliografia e l'ordine dei lavori. Quando un'affermazione è **verificata** l'ho controllata il 24 dicembre 2026 sul commit indicato, leggendo il file o eseguendo il codice. Quando è **proposta** è una scelta mia, che si può cambiare. Sono verificati la sezione 4, le tabelle di numeri della 5, le tabelle della 6.2 e della 6.3 e le misure della 7. Sono proposte le decisioni, l'indice, le scalette, i titoli e la divisione in blocchi.

I numeri di riga della tesi sono quelli di `ab13613`. I numeri di capitolo sono quelli **nuovi** (sezione 3), salvo dove è scritto «oggi».

Il piano resta in `docs/plans/` finché i blocchi non sono finiti. Passa a `docs/plans/done/` con l'ultimo.

## 1. In breve

- La tesi si finisce entro metà gennaio 2027 ed è un **lavoro in corso**: Giulio sta ancora lavorando alle mappe caotiche e a *mare-nostrum*. Si scrive prima ciò che è stabile, e un blocco di congelamento riallinea versioni e numeri alla fine.
- La tesi deve mostrare che riunisce in un solo lavoro tutto l'ecosistema (richiesta di Giulio).
- Le mappe caotiche diventano un capitolo nuovo, il 7, fra le voci e il rendering. Gli altri capitoli ricevono correzioni e un rimando.
- L'ecosistema fa da **cornice**: l'introduzione lo presenta come un lavoro solo, con la figura; ogni capitolo dice quale punto della figura racconta; il capitolo 10 spiega come i pezzi restano d'accordo; le conclusioni tornano sulla figura.
- granulation-studies e PGE-ui entrano nel capitolo sull'uso compositivo, prima del brano e nel racconto di come è stato scritto.
- Il centro resta lo strumento con *mare-nostrum*. Nessuna mappa è entrata nel brano o in uno studio, e il testo lo dice.
- Il lavoro è diviso in undici blocchi. Nessuno aspetta la release di PGE per cominciare: si scrive sul motore `ace4ce8`, che ha già le mappe.
- «Mappe» in questo piano vuol dire sempre **mappe caotiche**, il blocco `maps:` di PGE. La MAP, tutta maiuscola, è l'immagine del rendering (*Multiparametric Audio Plot*).
- Alcune parti può scriverle solo Giulio: sono nella sezione 9.

## 2. Decisioni

Risposte di Giulio del 24 dicembre 2026. «In corso» vuol dire che la risposta arriverà dal lavoro di Giulio.

| | Domanda | Stato | Che cosa si fa | Alternativa scartata, e perché | Tocca |
|---|---|---|---|---|---|
| D1 | Quale versione del motore descrive la tesi? | **in corso** | Una release nuova di PGE con le mappe caotiche. Giulio la prevede nei prossimi giorni, contenuto da capire. Fino ad allora si scrive su `ace4ce8` | Aspettare la release per scrivere: metà del lavoro resterebbe ferma | 3, 4, 9 |
| D2 | Come si mostrano le mappe caotiche? | **decisa**: sì, con un'immagine di ogni mappa | Tre esempi tecnici in `esempi/` della tesi, tutti con la logistica, le figure del catalogo (`esempi/mappe-caotiche/figura_mappe.py`) e uno studio d'ascolto in granulation-studies. Se in questi giorni una mappa entra nel brano, l'esempio principale diventa quello | Una mappa per ogni tipo del catalogo: sette esempi che dicono la stessa cosa. Gli altri tipi stanno in una tabella | 4, 5, 8 |
| D3 | A quale commit si congela *mare-nostrum*? | **in corso** | Non si congela ancora: Giulio ci lavora almeno tre o quattro giorni. Il commit si fissa nel blocco 9 | Congelare subito `a26b0f8`: il brano non è finito | 7, 9 |
| D4 | Più file per stream e granulazione annidata restano sviluppi futuri? | **decisa**: sì | Restano negli sviluppi futuri (`98`, righe 19 e 25). Ognuna ha una issue in PythonGranularEngine con il piano d'azione (317 e 318): le conclusioni possono citarle | Implementarle prima della tesi: sono due lavori sul motore | 10 |
| D5 | Frontespizio | **fatto** | Identico al modello indicato da Giulio, con i suoi dati. Il frontespizio ora dice «tesi», quindi anche il testo smette di dire «tesina» | — | 1 |
| D6 | Dove si spiegano le mappe caotiche? | **decisa**: sì | Un capitolo nuovo, fra le voci e il rendering | Distribuirle nei capitoli 2, 4, 5, 6 e 9: il lettore non troverebbe mai in un posto solo perché esistono | 1, 5 |
| D7 | Come si mostra che la tesi riunisce l'ecosistema? | **decisa**: la cornice | Vedi 6.3. Nessun capitolo in più | Un capitolo che segue un solo stream attraverso tutti i repository, oppure tre parti: scartate da Giulio | 1, 6, 10 |
| D8 | Dove stanno le esperienze? | **decisa**: sì | Nel capitolo sull'uso compositivo | Un capitolo «Gli studi»: separerebbe gli ascolti dal brano a cui hanno dato il lessico | 7 |
| D9 | Mappe caotiche che indicizzano un dizionario di suoni (idea dell'insegnante) | **in corso** | Per ora un paragrafo negli sviluppi futuri | Un capitolo: PGE non ha analisi né descrittori, quindi non ci sarebbe niente da mostrare | 2, 10 |
| D10 | Il caos è davvero meglio del caso, come chiede Truax? | **in corso** | Giulio ci deve lavorare. Il capitolo 7 riporta l'obiezione e lascia un TODO per la risposta | Tacerla: è nella fonte principale, e un relatore la troverebbe | 5, 8 |
| D11 | *mare-nostrum* si accosta alla *soundscape composition* di Truax 2008? | **decisa**: no | Non se ne parla | — | — |
| D12 | Si possono aprire issue in altri repository? | **decisa**: sì | Dove serve, in qualunque repository | — | 8 |

## 3. Indice nuovo

| N. | File nuovo | File di oggi | Che cosa succede |
|---|---|---|---|
| 1 | `01-INTRODUZIONE.md` | lo stesso | cambia: obiettivi, versione, struttura |
| 2 | `02-SINTESI-GRANULARE.md` | lo stesso | aggiunta breve |
| 3 | `03-ARCHITETTURA.md` | lo stesso | cambia: numeri e tre fatti non più veri |
| 4 | `04-LINGUAGGIO-YAML.md` | lo stesso | cambia: espressioni, `file:` |
| 5 | `05-GRANO-E-STREAM.md` | lo stesso | aggiunte brevi e rimandi |
| 6 | `06-MULTI-VOICE.md` | lo stesso | due frasi |
| **7** | **`07-MAPPE-CAOTICHE.md`** | — | **nuovo** |
| 8 | `08-RENDERING.md` | `07-` | una frase, rimandi |
| 9 | `09-MAP-ED-ESPORTAZIONE.md` | `08-` | aggiunta breve |
| 10 | `10-METODO.md` | `09-` | numeri nella prima metà, seconda metà riscritta |
| 11 | `11-USO-COMPOSITIVO.md` | `10-` | una sezione nuova, una ampliata |
| 12 | `12-SPAZIALIZZAZIONE.md` | `11-` | solo rimandi |
| 13 | `98-CONCLUSIONE.md` | lo stesso | cambia |

Il numero nel nome del file decide l'ordine: `build-tesina.py` concatena i file in ordine alfabetico. I rimandi «capitolo N» e «sezione N.M» sono invece scritti a mano nel testo.

## 4. Stato verificato

### Repository

| Repository | `origin/main` | Commit | Primo commit | Che cosa fa |
|---|---|---:|---|---|
| PythonGranularEngine (PGE) | `ace4ce8`, 12 nov | 1392 | 17 dic 2025 | il motore |
| PGE-ui | `f0dc0a0`, 13 nov | 732 | 10 mag 2026 | l'editor grafico |
| PGE-ls | `bf30624`, 13 nov | 188 | 22 mar 2026 | language server dello YAML di PGE |
| gl-ls | `202d5b4`, 13 nov | 109 | 10 lug 2026 | language server degli `study.yml` |
| granulation-studies | `e5d0ec7`, 21 ott | 482 | 23 giu 2026 | il linguaggio degli studi e gli ascolti |
| mare-nostrum | `a26b0f8`, 25 ott | 252 | 4 set 2026 | il brano |
| cim2026-granular-engine-paper | `0b32692`, 22 ott | 444 | 30 apr 2026 | il paper per il CIM |

Sono tutti pubblici. Diversi cloni locali sono indietro: si legge da `origin/main` con `git show`.

L'ultima release di PGE è la 9.1.0 del 27 settembre. `ace4ce8` è 178 commit più avanti.

### Che cosa succede alla tesi sul motore nuovo

Ho eseguito tutti gli script della tesi su PGE `ace4ce8`.

| Script | Esito su `ace4ce8` |
|---|---|
| `verifica_grano`, `verifica_multivoce`, `verifica_sintesi_granulare`, `verifica_spazializzazione` | passano |
| `verifica_brano` (brano a `a26b0f8`) | passa, con gli **stessi 9 495 350 grani** che dà `1188dbc` |
| `dipendenze` | passa, ma i numeri cambiano (sezione 5, capitolo 3) |
| `verifica_linguaggio` | si ferma alla riga 157. Isolando le prove, è **l'unica** che fallisce |
| `lazy_e_riproducibilita` | si ferma alla riga 129, nell'ultimo dei sei controlli |

Quindi il passaggio di versione non tocca il capitolo sul brano, e il capitolo può dire che i grani sono gli stessi sulle due versioni.

### Dove la issue 2 va corretta

1. **`Truax1990` nel `.bib` è un altro articolo.** È «Composing with Real-Time Granular Sound» (*Perspectives of New Music*). L'articolo sul caos, agli atti dell'ICMC 1990, manca.
2. **Le undici sessioni di ascolto non sono undici ascolti.** Tre file su undici non contengono un ascolto: la tabella è nella sezione 6.2.
3. **granulation-studies#100 è aperta ma il codice è già a posto.** Il submodule è a `1188dbc` dal commit `718321f`, e i tre file di test che la issue nomina non contengono più il vecchio tetto di 4000. Per le mappe serve un aggiornamento nuovo, non quella issue.
4. **granulation-studies non richiede modifiche al codice per usare le mappe.** In un clone con il motore a `ace4ce8`, uno studio con `maps:` in `base:` e `for_each: base.maps.m1.r` passa `sweep` e `render`. Lo YAML è nell'appendice C.
5. **Due precedenti sul caos sono già nel `.bib` e la tesi non li cita mai**: `DiScipio1991cim` e `Rizzuti2006`. Sono fra le fonti più vicine a ciò che PGE fa adesso.
6. **L'esempio finale del capitolo sul metodo è superato.** PGE-ls non segnala più come mancante `onset`: lo dice un commento di `diagnostic_provider.py` (riga 682, `bf30624`).

### Mappe a valle del motore

Le mappe sono entrate in PGE con le PR #315 (11 novembre) e #316 (12 novembre). La PR di gl-ls (#65) e quella di PGE-ui (#217) sono state unite il 13 novembre. Quella di PGE-ls (#80, che chiude #73 e #74) è **ancora aperta**: 5 commit, unibile, CI verde, ultimo aggiornamento il 14 novembre. Il suo stato va ricontrollato prima di scrivere il capitolo 10.

Nessuno `study.yml` e nessuno stream del brano contiene `maps:` (`git grep` su `e5d0ec7` e `a26b0f8`).

## 5. Capitolo per capitolo

### 1. Introduzione

- **Resta**: motivazioni, il DMX-1000, la nota sul lessico.
- **Cambia**: riga 29, un parametro non è più soltanto valore centrale più banda, può anche essere un'espressione che legge una mappa. Titolo di riga 45. Riga 47, il terzo obiettivo, «il brano che sto scrivendo». Riga 49, versione e DOI. Riga 51, la struttura con il capitolo 7, l'ecosistema e gli studi.
- **Si aggiunge**: una frase sul fatto che il paper presentato al CIM descriveva un motore senza memoria fra i grani, e che le mappe sono venute dopo.
- **Fonte**: questo piano, dopo che gli altri capitoli sono scritti.

### 2. La sintesi granulare

- **Resta** quasi tutto.
- **Si aggiunge**: nella tabella cronologica (righe 47-57) le righe 1990-91, Di Scipio, mappe non lineari per i parametri del grano; 1990, Truax, una mappa decide la frequenza dei grani; 1993, Di Scipio e Tisato, il puntatore mosso da un'equazione caotica.
- **Si aggiunge** dopo la riga 133 un capoverso. Roads dice già che la dispersione può essere governata «da un algoritmo stocastico o caotico». Qui basta spiegare la differenza: con il caso ogni valore è indipendente dal precedente, con una mappa ne dipende. Il resto rimanda al capitolo 7.
- **Fonte**: `docs/studio/riassunti/`, PDF originali (sezione 8).

### 3. Architettura

Numeri, tutti verificati:

| Riga | Oggi (`1188dbc`) | `ace4ce8` |
|---|---|---|
| 5, 185 | nove sotto-pacchetti | undici: si aggiungono `maps` ed `expressions` |
| 5 | circa 26 400 righe | 30 256 |
| 5 | 164 file di test | 195 |
| 203 | 97 file, 276 archi, nessun ciclo | 107 file, 315 archi, nessun ciclo |
| 203 | cinque coppie di pacchetti | le stesse cinque |
| 201 | `rendering`, 32 moduli | 32 |
| 354 | `Stream`, oltre 1 100 righe | 1 432 |

Questi numeri si scrivono ora su `ace4ce8` e si ricalcolano nel blocco 9.

- **Non è più vero** (righe 88 e 356): uno `Stream` costruito da solo non dà più `AttributeError`. `Stream._check_generator_references` solleva un `EngineRuntimeError` che nomina i riferimenti mancanti. Il costruttore ora dichiara `window_table_map` (`core/stream.py:203`). L'accoppiamento nel tempo resta, ma è detto.
- **Non è più vero** (riga 354): la cucitura di `voices:` è stata eseguita, con `VoicesController` (`controllers/voices_controller.py:136`, PGE #284).
- **Cambia** (righe 38 e 148-164): le espressioni che nominano una mappa non si valutano in `load_yaml`, passano intatte (`engine/expression_shelter.py`) e si calcolano a ogni grano. `Parameter.get_value` riceve un terzo tipo di valore.
- **Cambia** (righe 328-346): una mappa non dipende dal seme. `sine` e `circle` passano da `sin` e possono divergere fra macchine diverse dopo una cinquantina di passi.
- **Figura** `dipendenze.tex`: `maps` ed `expressions` stanno fra il gruppo centrale e la base. `maps` importa `envelopes`, `expressions` e `shared`; li leggono `core`, `parameters`, `controllers` ed `engine`.
- **Fonte**: PGE `ace4ce8`, `CHANGELOG.md` sezione «[Non rilasciato]», `docs/explanation/mappe-caotiche.md`.

### 4. Il linguaggio

- **Cambia** «Espressioni matematiche» (righe 78-108). Il pattern ora ammette la virgola, quindi `(max(3, 7))` vale 7 e `(pow(2, 3))` vale 8. Restano veri: `(7%2)`, `(sin(1))` e `(1/0)` non si calcolano e la stringa resta com'è, `voice (1).wav` diventa `voice 1.wav`. È nuovo l'errore su un'espressione valutata a metà, `(10/2)/10` (PGE #309). Il listato del pattern va ricopiato dal sorgente.
- **Si aggiunge** nella stessa sezione un capoverso: le espressioni sono di due specie, quelle calcolate alla lettura e quelle calcolate a ogni grano. Le seconde hanno un interprete proprio, senza `eval`, e altre funzioni. Rimando al capitolo 7.
- **Cambia** la scaletta di riga 3 (le forme di un valore), le righe 318-320 (`file:` non è più «non rilasciato»), la tabella di righe 381-395.
- **Fonte**: `docs/reference/yaml.md`, righe 1215-1600 e 2914 e seguenti; `src/pge/engine/half_evaluated.py`.

### 5. Il grano e lo stream

- **Resta** l'esposizione per scostamenti.
- **Cambia** la tabella delle righe 7-15: `onset` può dipendere da `grain.iot`, `pointer_pos` da `pointer.position`.
- **Si aggiunge** al puntatore (righe 17-30): la posizione può essere dichiarata invece che ricavata dalla velocità. Una frase e il rimando.
- **Si aggiunge** alla griglia (righe 76-108): con `grain.iot` si dichiara l'attesa, e la densità ne consegue.
- **Si aggiunge** alla variazione stocastica (righe 311-335): i valori estratti dalla banda sono indipendenti fra un grano e l'altro, e questo è il punto da cui parte il capitolo 7. La riga 335 cita già Di Scipio e Tisato per gli interruttori casuali e non dice che lo stesso articolo muove il puntatore con un'equazione caotica: rimando.
- **Fonte**: `docs/reference/yaml.md`, righe 727-807 e 1073-1140.

### 6. Le voci

- **Si aggiunge** (riga 47): ogni voce ha il proprio stato della mappa, contato sui propri grani.
- **Si aggiunge** (righe 239-255): con `grain.iot` lo `scatter` non sposta niente, perché tutte le voci partono dallo stesso `x0`.
- **Fonte**: `docs/explanation/mappe-caotiche.md`, «Lo stato per voce».

### 7. Le mappe caotiche

Nuovo: sezione 6.1.

### 8. Il rendering

- **Resta**. I tre renderer leggono soltanto `Grain` e non cambiano.
- **Si aggiunge** una frase al fingerprint (oggi `07`, righe 140-154): `maps:` e il testo delle espressioni ci entrano da soli, perché si calcola sul dizionario grezzo dello stream.

### 9. La MAP e l'esportazione

- **Si aggiunge** al pannello degli inviluppi (oggi `08`, riga 50): di un'espressione si disegnano i valori realizzati della voce 0, a gradini, insieme alla mappa (`map__m1`), a `grain_iot` e alla densità effettiva. Rimando alle figure del capitolo 7.
- **Cambia** riga 68: `score_visualizer.py` ha 1 786 righe.
- **Fonte**: `docs/explanation/mappe-caotiche.md`, «Vedere».

### 10. Il metodo e l'ecosistema

Prima metà, solo aggiornamenti (oggi `09`):

| Riga | Oggi | Nuovo valore a `ace4ce8` |
|---|---|---|
| 3 | dieci mesi, ultimo commit 13 ottobre | da ricalcolare nel blocco 9 |
| 3 | 1 321 commit, trenta versioni | 1 392, e trenta più la nuova |
| 3 | 86 800 righe di test, 164 file | 95 461, 195 |
| 3 | circa 8 450 test eseguiti | da ricalcolare: il numero dipende dalla macchina |
| 5 | 682 commit di Claude su 1 321 | 746 su 1 392 |
| 33 | 3, 11, 11 documenti | 3, 12, 12 |
| 39 | ventidue piani chiusi | 24 file in `docs/plans/done` |
| 53 | PGE-ls: 77 commit, 11 000 righe, client per VSCode e Neovim | 188 commit, righe da ricalcolare, client per VSCode, Neovim e Pulsar |

Seconda metà riscritta: sezione 6.3. **Superato** dal 2 gennaio 2027: il capitolo segue la scaletta della issue 25.

### 11. L'uso compositivo

- **Resta** la poetica (oggi `10`, righe 21-31): è testo di Giulio e non si tocca. Restano la struttura, i due vocabolari, i limiti.
- **Cambia** l'apertura (riga 3): i grani del brano sono gli stessi con la versione descritta e con quella che il brano fissa.
- **Cambia** la riga 41: il lessico (densità come unica altezza, cresta, zona d'ombra) viene da granulation-studies. Il testo di oggi lo attribuisce al laboratorio di *mare-nostrum*.
- **Si aggiungono** gli studi e PGE-ui: sezione 6.2.

### 12. La spazializzazione

Cambiano solo i rimandi.

### 13. Conclusioni

- **Righe 5 e 11**: versione; «una sessione di ascolto documentata» vale per il laboratorio del brano, e gli ascolti di granulation-studies vanno aggiunti.
- **Riga 17**: il limite «nessuno dichiara come covariano fra loro» è superato in parte. Due parametri che leggono la stessa mappa covariano: nell'esempio `caos_durata` attesa e durata vanno insieme da 26,8 a 118,3 ms. Resta vero per le bande casuali e per le strategie delle voci.
- **Riga 23**: aggiornare di conseguenza lo sviluppo sulla covarianza.
- **Si aggiunge** il dizionario indicizzato da una mappa (D9), legato al limite «posizione e non contenuto».
- **Riga 27, PGE-ui**: non è più soltanto un progetto, perché il master del brano è salvato da lì. Resta da fare l'editor grafico delle mappe, che oggi si scrivono dalla scheda Raw. Le frasi in prima persona di Giulio restano sue.
- `RIASSUNTO.md` si aggiorna per ultimo.

## 6. Le tre aggiunte

### 6.1 Capitolo 7, le mappe caotiche

Titolo proposto: «La memoria fra i grani: le mappe caotiche». Il testo dice sempre «mappa caotica» o «mappa logistica», mai «mappa» da sola, perché nella tesi la MAP è un'altra cosa: la prima volta lo si dichiara. Scaletta:

**7.1 Il problema.** In PGE, fino alla 9.1.0, fra un grano e il successivo non c'era memoria. Misure di `docs/explanation/mappe-caotiche.md` (righe 36-57), con un campione di 4 secondi e densità 20: la posizione di lettura sta su una retta con scarto 0; le deviazioni successive hanno autocorrelazione −0,04, le attese successive +0,016. Il documento non dice durata, seme e banda, e quei due numeri cambiano a ogni realizzazione (su 30 secondi, fra circa −0,1 e +0,1): nel capitolo si usano quelli di `verifica_mappe.py`, −0,008 e −0,006 su 11 989 grani (600 secondi, seme 1441, `offset_range: 0.1`, `distribution: 1`). *[Qui serve la motivazione di Giulio: sezione 9, G1.]*

**7.2 I precedenti.** In quest'ordine, ognuno per una sola ragione:
1. May 1976, che cosa fa la mappa logistica: punto fisso, cicli di 2, 4, 8, caos dopo 3,57.
2. Di Scipio 1990 e 1991: con migliaia di grani servono mezzi di controllo, e la risposta può essere un sistema non lineare invece della statistica (1991, p. 344); $x_n$ riscalato sul numero dei campioni sceglie il primo campione del grano (p. 344).
3. Truax 1990 (ICMC): a ogni grano un passo della mappa. È anche l'autore dell'obiezione di 7.7.
4. Di Scipio e Tisato 1993: quattro equazioni caotiche fra le sette leggi del puntatore. È il precedente più diretto di `pointer.position`.
5. Rizzuti 2006: ampiezza, durata, attacco e frequenze del grano dalla mappa logistica, al posto dei numeri casuali. È un riassunto esteso di due pagine.
6. Di Scipio 1999 e 2001: la funzione iterata genera i campioni. È un'altra posizione del caos, e da lì viene il modo `iterate`.
7. Di Scipio 2002 (p. 115): la sintesi granulare non ha una dinamica propria, la deve fornire chi scrive i controlli. È l'argomento che spiega perché in PGE le mappe stanno nel controllo.

La posizione di PGE va detta con precisione. Il paper presentato al CIM descriveva un controllo solo statistico, e gli appunti del suo repository collocano PGE nella famiglia opposta a quella di Di Scipio (`wiki/concepts/granulare-deterministico-cim.md`, `0b32692`). Con le mappe il linguaggio contiene tutte e due. Quella pagina è una buona guida ai precedenti italiani, ma il suo confronto con PGE vale fino alla 9.1.0.

**7.3 Una mappa nello stream.** Il blocco `maps:`, il catalogo, l'espressione che la legge.

| Tipo | `r` | Valore |
|---|---|---|
| `logistic` | 2,5-4 | 0…1 |
| `tent` | 2,5-3,999 | 0…1 |
| `sine`, $\sin(rx)$ | 0-4 | −1…1 |
| `cubic` | 1,5-3 | −1,2…1,2 |
| `henon` (due variabili) | 0,8-1,4 | circa −1,3…1,4; `m1.y` circa −0,39…0,42 |
| `circle` | 0-1 | 0…1 |
| `custom` | libero | dall'equazione scritta |

Il minimo e il massimo sono la forma dell'espressione, `min + (max − min)*m1`, e non due chiavi. L'esempio della documentazione: con `r: 3.8` una durata scritta 20-200 ms ne usa 53-191. Vale per uno stream di 12 secondi: i bordi della mappa sono 52,49 e 191,00 ms, e su 60 secondi il minimo è già 52. Va spiegato perché: la mappa non riempie tutto l'intervallo.

**7.4 Tre modi di avanzare.** `clock: grain` (un passo per grano, stato per voce), `clock: N` in passi al secondo o come inviluppo (funzione del tempo), `iterate: n` (a ogni grano si riparte da `x0` e si itera `n` volte: il modo di Di Scipio; con `r` fermo il valore è fermo). Con `clock: grain` e `grain.iot` sulla stessa mappa si chiude un anello: la mappa decide l'attesa, e l'attesa decide quando la mappa avanza. La differenza con Di Scipio va detta: lui itera a ogni campione, PGE a ogni grano.

**7.5 Che cosa legge la mappa.** `grain.iot`, l'attesa fino al grano successivo, che sostituisce `density`, `fill_factor` e `distribution`: la densità emerge. `pointer.position`, da 0 a 1 della finestra attiva, che sostituisce `start` e `speed_ratio`: fuori da 0-1 rientra a capo. Poi gli altri campi (`volume`, `pan`, altezza, durata). Due parametri sulla stessa mappa covariano.

**7.6 Vederla.** Le tre MAP (sezione 7).

**7.7 Caos o caso?** L'obiezione di Truax (ICMC 1990), una riserva vicina di Di Scipio (1991, p. 337, per la sola grande forma) e il controllo: la stessa sequenza di valori in ordine sorteggiato. Se non si sente differenza, la mappa non porta niente. Il motore sa già scrivere la versione rimescolata, senza modifiche: è un inviluppo a gradini su `grain.iot`. Prova (appendice B): stesse attese, autocorrelazione −0,51 per la mappa e −0,13 per la rimescolata. Il −0,13 è di un sorteggio solo: su mille la media è −0,01, fra −0,31 e +0,34. In `caos_onset` `r` si muove, e il sorteggio cancella anche il percorso dall'ordine al caos: per giudicare la sola memoria serve `r` fermo. *[L'esito dell'ascolto è di Giulio: G2.]*

**7.8 Che cosa resta fuori.** Una mappa dentro le bande `_range`, mappe condivise fra stream, voci accoppiate, flussi continui, la lettura dentro il grano. In più: `x0` non dipende dal seme, quindi due stream con la stessa mappa percorrono la stessa sequenza; `sine` e `circle` non sono riproducibili bit per bit fra macchine diverse (precedente: gli arrotondamenti in Bidlack 1992).

PGE lavora in tempo differito per scelta (PGE #306), mentre Di Scipio 2001 cerca l'esplorazione interattiva. Questa distanza va dichiarata.

**Fonti del motore**: `docs/explanation/mappe-caotiche.md`, `docs/how-to/add-map.md`, `docs/reference/yaml.md` (righe 1215-1600), `src/pge/maps/catalog.py`, tutto a `ace4ce8`. Il file `configs/PGE_mappe_caotiche_demo.yml` esiste solo sul disco di Giulio e non è tracciato: non si cita e non si tocca.

### 6.2 Le esperienze, nel capitolo 11

**Gli ascolti di granulation-studies.** Sezione nuova prima di «Il brano». Titolo proposto: «Prima del brano: due parametri e un diario». Racconta un vincolo (due soli parametri, nessun parametro d'altezza), che cosa si è sentito e che cosa è passato nel brano.

I file sono in `studies/ascolto/`, a `e5d0ec7`:

| Data | È un ascolto? | Che cosa se ne può usare |
|---|---|---|
| 30 giu | sì | densità alta e `distribution` quasi a 0: emerge l'altezza |
| 1 lug | **no**, «senza ascolto» | il vincolo: densità unica altezza, accordi come rapporti fra stream |
| 5 lug | sì | zone d'ombra della durata, a densità da 5 a 60, passo di 0,25 ms; asimmetria della forma d'onda a grani di 1 ms |
| 9 lug | **no**, «non ancora ascoltato in render» | l'idea del battimento e del rumore dei motori |
| 14 lug | sì | due stream: differenza di densità 0,01-0,1 stabile, 1 dà battimento, fra 30 e 50 Hz; qui nasce l'idea di `percorso`. Per le differenze in Hz ci sono i valori provati e **non** i percetti |
| 18 lug | sì | sotto 3-4 campioni quasi niente; passo di 1 ms contro 2,5 ms; sdoppiamento in due voci; «una radio che non riesce ad agganciare bene il segnale»; `step` più «digitale», `cubic` più «analogica» |
| 20 lug | sì, una riga | `distribution` cambia percetto fra 800 e 500 Hz |
| 21 lug | **no**, solo il titolo | niente |
| 22 lug | sì | un punto di lettura maschera gli altri |
| 29 lug | sessione 1 sì, sessione 2 **no** | sessione 1: il sync di sei stream con grani di 5 campioni. Sessione 2: un'ipotesi, «Nessuna riga di questa sessione viene dall'orecchio» |
| 30 lug | in parte | la relazione fra gruppi simili; «cosa si è sentito» è da riempire |

Regole per questa sezione:
- Si cita dai file giornalieri. `index.md` e `riepilogo.md` sono sintesi scritte da un modello, come dice `index.md`: servono per orientarsi.
- Un'ipotesi si presenta come ipotesi.
- Non si descrivono stati, matrice di parentela, composizione automatica e descrittori: i `CLAUDE.md` di granulation-studies e di *mare-nostrum* dicono che Giulio non li ha mai usati né validati, anche se i README li mostrano nella pipeline. La riga 43 del capitolo di oggi lo dice già bene.
- Il linguaggio degli studi (`sweep`, `stack`, `versions`, `for_each`, `spread`) si spiega con un esempio e non con un elenco. Il migliore è `versions`, perché il 14 luglio Giulio scrive che serve ad ascoltare varianti e non a comporre.

**Il passaggio al brano.** *mare-nostrum* nasce da granulation-studies con un primo commit senza storia comune (granulation-studies#79). Il vocabolario è lo stesso file: `CONTEXT.md` è quasi identico nei due repository. Le migliorie nate nel brano sono tornate indietro come issue («Da mare-nostrum N/10» e «stream come file N/14»: 12 chiuse, 4 aperte).

**Comporre con PGE-ui.** Dentro «Il processo e la riproducibilità» (oggi `10`, righe 149-153). La storia del master mostra una sessione vera:

| Commit | Salvato da PGE-ui (UTC) | Stream | Durata dichiarata |
|---|---|---:|---:|
| `584e387`, 8 ott | no | 10 | 322 s |
| `1979ce1` | 22 ott, 00:08 | 24 | 999 s |
| `399de71` | 22 ott, 00:13 | 15 | 655 s |
| `5fe3f6c` | 22 ott, 21:41 | 16 | 591 s |

La storia comincia prima di questa tabella (corretto il 25 dicembre): PGE-ui ha salvato il brano già il 21 agosto, con nove stream e 322 s (`d477eb9`), e di nuovo l'11 settembre (`7b5d5d4`). I nove stream in più del salvataggio delle 00:08 sono in coda, otto con i valori predefiniti di PGE-ui.

Altri fatti documentati:
- `stream6-2` ha il nome che PGE-ui dà alla coda di uno stream tagliato (PGE-ui#187).
- Quella stessa sessione ha scritto quattro stream dentro il master e ha fatto fallire i test del brano (mare-nostrum#24). `45683ee` li ha riportati nei loro file. È un attrito reale fra editor e regola del repository, e va raccontato.
- `cd mare-nostrum && pge-ui` usa il motore fissato dal brano, grazie a una riga di `.envrc` (mare-nostrum#1, `c44da13`).
- Il brano si può aprire insieme nel laboratorio e in PGE-ui: ciascuno controlla che il file non sia cambiato sul disco prima di scrivere (PGE-ui#185).
- Lo stato di ogni stem (aggiornato, vecchio, mai reso) si legge sulla clip, e si rende solo ciò che è cambiato (`README.md`, «Per-clip render status»).

Che cosa cambi nel comporre in questo modo non è scritto da nessuna parte: lo dice Giulio (G3).

### 6.3 L'ecosistema, la cornice

Giulio vuole che si capisca che la tesi è fatta per riunire tutto l'ecosistema sotto un unico lavoro. Oggi non si capisce: granulation-studies e gl-ls non sono mai nominati, e PGE-ui compare solo fra gli sviluppi futuri. Ha scelto la cornice, che lo dice in quattro punti:

- **Introduzione**: i sette repository sono un lavoro solo: il motore, gli strumenti per scrivere e per ascoltare, il brano. Qui sta la figura, con che cosa fa ciascuno in una riga.
- **Apertura dei capitoli**: una frase dice quale punto della figura il capitolo racconta. Ogni volta diversa e legata a ciò che segue: se diventa una formula ripetuta, meglio toglierla. Il capitolo 2 è storia della tecnica e non ne ha bisogno.
- **Capitolo 10**: come i pezzi restano d'accordo quando uno cambia. È la seconda metà del capitolo sul metodo.
- **Conclusioni**: che cosa si è capito tenendoli insieme, con un rimando alla figura.

La figura e il capitolo 10 si fanno nel blocco 6. Introduzione, aperture e conclusioni si fanno nel blocco 10, quando i capitoli sono scritti. Il titolo della tesi oggi nomina solo il motore: se cambiarlo lo decide Giulio (G7).

Il rischio di questa scelta è che l'unità resti detta e non mostrata. Lo riducono i due casi qui sotto e la storia di `stream6-2`, che è documentata e può entrare in una frase nel capitolo 11: il lessico viene da granulation-studies; il 22 ottobre PGE-ui taglia `stream6` in due (`5fe3f6c`); la seconda parte ha grani di 1 ms e fattore di riempimento 4, cioè 4 000 grani al secondo nominali, esattamente il vecchio tetto della densità del caso due.

**Corretto il 25 dicembre (blocco 6)**, dopo aver riletto i repository. Dove la tabella e l'elenco qui sotto dicono altro, vale questo:

- granulation-studies è fermo ad `ace4ce8` dal 25 dicembre, non più a `1188dbc`.
- PGE-ui non dà un errore «immediato» a ogni cambiamento: lo dà se cambia ciò che i test di parità confrontano, alla prima CI di PGE-ui. Con la prima parte delle mappe caotiche è rimasto verde (PGE-ui, issue 215); con la seconda un test è diventato rosso durante il lavoro, e il motore è stato corretto prima della pull request (issue 216).
- PGE-ls non ripiega più in silenzio: dal 13 novembre (pull request 79) dichiara ogni ripiego, e la sua CI fallisce se manca un nome.
- Il caso della densità nasce dal brano: è `stream9` di `prova.yml`. Le issue a valle sono tre, non solo quella di gl-ls: PGE-ls 51 e PGE-ui 170 sono chiuse. I sei test sono caduti anche in *mare-nostrum* (`7f8a4eb`).

Nel capitolo PGE-ls viene prima dei due casi, così il lettore sa già che cos'è una diagnosi, e il capitolo si chiude con la densità.

**Superato** dalla issue 25 (2 gennaio 2027): quello che segue è il contenuto precedente.

Contenuto del capitolo 10, seconda metà, preceduto da un capoverso che riprende la figura:

1. **Chi dipende da chi**, in un capoverso, con il rimando alla figura dell'introduzione.
2. **Come si accorgono di un cambiamento.** È la parte centrale:

| Chi | Come dipende dal motore | Se il motore cambia |
|---|---|---|
| mare-nostrum, granulation-studies | submodule fermo a `1188dbc` | niente, per scelta: si aggiorna a mano |
| paper | submodule fermo a `38459d1` (9.1.0) | niente: resta la versione pubblicata |
| PGE-ui | interroga il motore vero nei test di parità | errore immediato |
| PGE-ls | legge il motore, con una copia di riserva | può scivolare sulla copia in silenzio. Per questo è PGE a tenere un test di ciò che PGE-ls legge (`tests/test_downstream_surface_pge_ls.py`) |
| gl-ls | copia la superficie a mano | silenzio: i confronti con i sorgenti si saltano se i sorgenti mancano, e la sua CI non li scarica |
| tesi | script eseguiti su un commit dichiarato | gli script falliscono quando li si lancia |

3. **Caso uno, le mappe.** Una funzione nuova del motore apre issue in tre repository secondo una regola scritta (`.claude/rules/cross-repo-impact.md`). In gl-ls una chiave sconosciuta è subito un falso errore; in PGE-ui il valore nuovo si conservava ma ogni gesto dell'editor lo trattava da numero. Date e PR nella sezione 4.
4. **Caso due, il tetto della densità.** PGE #272 toglie il limite di 4 000 grani al secondo. In granulation-studies sei test non reggono l'aggiornamento del motore (granulation-studies#100), e l'aggiornamento li corregge. In gl-ls il limite è copiato (`src/glls/engine_info.py:76`, `202d5b4`) e c'è ancora: uno YAML valido viene segnato come errore. Nessun test lo dice, lo dice la issue aperta dall'analisi d'impatto (gl-ls#51). I due casi insieme mostrano la differenza fra un controllo che si rompe e una copia che invecchia.
5. **PGE-ls**: resta, più breve. L'esempio di diagnosi con i tre messaggi va rieseguito. L'esempio di `onset` (ultimo capoverso di oggi) si sostituisce con il caso due.

Le regole scritte sono in PGE (`cross-repo-impact.md`, `submodule-sync-cim.md`) e in granulation-studies (`gl-ls-impact.md`).

## 7. Figure, esempi, script

### Figura dell'ecosistema

`esempi/architettura/ecosistema.tex`, TikZ, sullo stile di `pipeline.tex`. Si compila con XeLaTeX e il PDF va in `docs/images/ecosistema.pdf`, così la build della tesi non dipende da TikZ. Non uno schema mermaid: la build non lo sa disegnare.

Mostra il motore al centro e quattro tipi di freccia, con legenda:
- **submodule fermo**, con il commit sulla freccia: mare-nostrum, granulation-studies, paper;
- **lettura dal vivo, con test**: PGE-ui; PGE-ls con la nota «copia di riserva»;
- **copia a mano**, tratteggiata: gl-ls, sia da granulation-studies sia dal motore;
- **origine senza storia comune**, punteggiata, con le issue che tornano indietro: da granulation-studies a mare-nostrum.

La tesi sta fuori dal riquadro e legge motore e brano con gli script. La figura deve stare in una pagina ed essere leggibile in bianco e nero.

### Esempi con le mappe

Tre cartelle nuove in `esempi/`, con `voice.wav` e seme 1441. Li ho provati con `esempi/render.py` su `ace4ce8` e le MAP escono. Gli YAML sono nell'appendice A.

| Esempio | Che cosa mostra | Misure |
|---|---|---|
| `caos_onset` | a sinistra attese casuali, a destra attese dalla logistica con `r` da 2,9 a 4: regolare, due valori, quattro, caos | caso: 104 grani; mappa: 87 grani, attese 41-194 ms, autocorrelazione −0,66 |
| `caos_posizione` | la figura 2 di Di Scipio e Tisato, `r` da 3,747 a 3,789, sul puntatore | 239 grani, posizione fra 0,19 e 0,95 della finestra |
| `caos_durata` | attesa, durata e volume sulla stessa mappa: covarianza | 140 grani, attesa e durata fra 26,8 e 118,3 ms |

Gli YAML, le tre MAP e le figure del catalogo **sono fatti** (24 dicembre). Le figure sono `mappe_biforcazione.pdf`, `mappe_passi.pdf` e `mappa_logistica_r.pdf`. `verifica_mappe.py` e `rimescola.py` sono fatti (blocco 4, 25 dicembre). L'autocorrelazione è la correlazione di Pearson fra ogni valore e il successivo.

`caos_onset` è l'immagine più chiara: il pannello inferiore mostra la mappa che si sdoppia. `render.py` prende da solo ogni `esempi/*/*.yml`.

### Script

| Script | Che cosa fare | Blocco |
|---|---|---|
| `esempi/struttura/verifica_rimandi.py` | **nuovo**: numera i capitoli e le sezioni dai file, ignorando i `#` dentro i blocchi di codice; trova ogni «capitolo N», «capitoli N e M», «sezione N.M»; fallisce se il numero non esiste; stampa accanto il titolo, così si controlla il senso | 1 |
| `verifica_linguaggio.py`, righe 156-160 | togliere `max`, `min`, `pow` dalle espressioni non valutate e verificarne il valore; aggiungere l'errore su `(10/2)/10` | 3 |
| `lazy_e_riproducibilita.py`, righe 125-135 | attendere `EngineRuntimeError` e i due nomi nel messaggio | 3 |
| `verifica_brano.py`, riga 61 | il percorso `10-USO-COMPOSITIVO.md` diventa `11-` | 1 |
| `esempi/mappe-caotiche/verifica_mappe.py` | **fatto**: ogni numero del capitolo 7 | 4 |
| `esempi/mappe-caotiche/rimescola.py` | **fatto**: scrive la versione rimescolata di uno stream con `grain.iot` | 4 |

## 8. Bibliografia

`metadata.yaml` ha `nocite: "@*"`, quindi ogni voce del `.bib` finisce in bibliografia. Oggi 42 voci non sono citate nel testo; questo piano non le tocca. Si aggiunge una voce **solo** se sostiene una frase.

Da aggiungere:

| Chiave proposta | Riferimento | A quale affermazione serve |
|---|---|---|
| `May1976` | May, «Simple mathematical models with very complicated dynamics», *Nature* 261, 1976, pp. 459-467 | come si comporta la mappa logistica (7.2) |
| `DiScipio1990icmc` | Di Scipio, «Composition by Exploration of Non-Linear Dynamic Systems», ICMC, Glasgow, 1990, pp. 324-327 | uso delle mappe nella granulazione (2, 7.2); non «primo»: Truax presenta un metodo simile nella stessa sede (Di Scipio 2001, p. 249) |
| `Truax1990icmc` | Truax, «Chaotic Non-linear Systems and Digital Synthesis: An Exploratory Study», ICMC, Glasgow, 1990, pp. 100-103 | un passo per grano; l'obiezione sul caso (2, 7.2, 7.7) |
| `Bidlack1992` | Bidlack, «Chaotic Systems as Simple (but Complex) Compositional Algorithms», *CMJ* 16(3), 1992, pp. 33-47 | arrotondamenti e riproducibilità (7.8) |
| `DiScipio1999dafx` | Di Scipio, «Synthesis of Environmental Sound Textures by Iterated Nonlinear Functions», DAFx99, Trondheim, 1999 | $\sin(rx)$ iterata e il modo `iterate` (7.2, 7.4) |
| `DiScipio2001` | Di Scipio, «Iterated Nonlinear Functions as a Sound-Generating Engine», *Leonardo* 34(3), 2001, pp. 249-254 | esplorazione interattiva, distanza dal tempo differito (7.8) |
| `DiScipio2002` | Di Scipio, «The Synthesis of Environmental Sound Textures by Iterated Nonlinear Functions, and its Ecological Relevance to Perceptual Modeling», *JNMR* 31(2), 2002, pp. 109-117 | la granulare prende la dinamica dai controlli (7.2) |
| `Dabby1996` | Dabby, «Musical variations from a chaotic mapping», *Chaos* 6(2), 1996, pp. 95-107 | un'orbita che indicizza elementi già esistenti (13) |
| `Schwarz2006` | Schwarz, «Concatenative Sound Synthesis: The Early Years», *JNMR* 35(1), 2006, pp. 3-22 | corpus, unità, selezione (13) |

Già presenti e da citare: `DiScipioTisato1993cim`, `DiScipio1991cim`, `Rizzuti2006`. `Rizzuti2006` resta senza pagine: gli atti del XVI CIM non sono numerati. `DeMattia2026Pge` si aggiorna con la release nuova.

Da non aggiungere, salvo decisione diversa: Mayer-Kress e altri 1993 e Slater 1998 riguardano il caos come oscillatore, che PGE non fa. Truax 2008 dipende da D11.

I riassunti di `docs/studio/riassunti/` hanno pagine ed equazioni, ma **ogni citazione letterale e ogni pagina si controlla sul PDF**. I PDF sono in `~/Documents/07_BIBLIOTECA/Papers/` (`Feedback_Systems`, `Granular_Synthesis`, `Live_Electronics_Cybernetics`). Gli atti del IX e del XVI CIM sono in `~/github/DMGiulioRomano/cim2026-granular-engine-paper/raw/proceedings/`.

## 9. Che cosa deve scrivere o fare Giulio

Chi esegue i blocchi lascia un `<!-- TODO(giulio): … -->` con la domanda precisa, e non risponde al suo posto.

| | Che cosa | Dove va | Che cosa c'è già di scritto |
|---|---|---|---|
| G1 | Perché ha voluto le mappe | 7.1 | Un suo repository del 28 gennaio 2025, quasi undici mesi prima di PGE, contiene appunti e codice su Di Scipio 1990 e la mappa logistica (`composition_by_exploration_of_nonlinear_dynamic_systems`). Se c'è un legame, lo dice lui |
| G2 | L'ascolto del confronto fra mappa e sequenza rimescolata | 7.7 | niente: nessuna mappa è stata ascoltata |
| G3 | Che cosa cambia nel comporre con PGE-ui | 11 | i fatti della sezione 6.2. **Chiusa il 25 dicembre**: Giulio non lo sa o non lo ricorda, e il testo non ne parla |
| G4 | Che cosa si è sentito il 29 e il 30 luglio, se se lo ricorda; se gli ascolti si possono citare alla lettera | 11 | due commenti «da riempire» nei file. **Chiusa il 25 dicembre**: Giulio non lo sa o non lo ricorda, e il testo non ne parla |
| G5 | Se ha riascoltato e approvato il brano con il seme 1441 | 11 | il testo dice che «va riascoltato prima di considerarlo valido» |
| G6 | I TODO rimasti: titolo, licenze delle registrazioni e testimonianza (`10:33`), la forma (`10:137`), ascolto guidato (`10:159`), decodifica e pan come azimut (`11:98`) | 11, 12 | — |
| G7 | Se il titolo cambia, ora che la tesi riunisce l'ecosistema | frontespizio, `metadata.yaml` | relatore, matricola, corso e anno accademico ci sono già |
| G8 | La release di PGE, il commit definitivo del brano | blocco 9 | D1, D3 |
| G9 | Se `stream6` è nato da uno studio preciso | 11 | la storia dei file: c'è già nella prima versione del brano, salvata da PGE-ui il 21 agosto (`configs/prova.yml` in PGE, `a865913`; identica in mare-nostrum dal 4 settembre, `d477eb9`). **Chiusa il 25 dicembre**: Giulio non lo sa o non lo ricorda, e il testo non ne parla |

## 10. Blocchi di lavoro

Ogni blocco è una issue e una pull request. Le issue sono aperte dal 24 dicembre 2026 e contengono passi, criteri e prompt.

| N. | Issue | Blocco | Dipende da | Effort | File principali |
|---|---|---|---|---|---|
| 1 | #7 | Rinumerazione, «tesi», controllo dei rimandi | — | `medium` | tutti i capitoli |
| 2 | #8 | Bibliografia sul caos | — | `medium` | `docs/bibliografia.bib` |
| 3 | #9 | Il motore nuovo: capitoli 3 e 4, numeri del 10 | 1 | `medium` | `03`, `04`, prima metà di `10`, due script |
| 4 | #10 | Verifiche delle mappe caotiche e sequenza rimescolata | — | `medium` | `esempi/mappe-caotiche/` |
| 5 | #11 | Capitolo 7, con i ritocchi a 2, 5, 6, 8, 9 | 1, 2, 4 | `high` | `07`, e gli altri per poche righe |
| 6 | #12 | Ecosistema: figura e seconda metà del capitolo 10 | 3 | `high` | `10`, `ecosistema.tex` |
| 7 | #13 | Studi d'ascolto e PGE-ui | 1 | `high` | `11` |
| 8 | granulation-studies 103 | Studio d'ascolto con le mappe caotiche (in granulation-studies) | 4, l'ok di Giulio | `medium` | submodule, uno `study.yml`, un file di ascolto |
| 9 | #14 | **Congelamento**: release di PGE, brano definitivo, numeri | D1, D3, 3, 5, 6, 7 | `high` | `11`, `12`, numeri in tutti i capitoli, MAP, figure |
| 10 | #15 | La cornice: introduzione, aperture, conclusioni, riassunto | 9 | `high` | `01`, `98`, `RIASSUNTO`, una frase per capitolo |
| 11 | #16 | Rilettura completa | 10 | `high` | tutti |

Tre fasi, perché una parte del materiale cambia ancora:

1. **Subito, su ciò che è stabile.** **1**, **2** e **4** possono partire oggi, anche insieme. Dopo l'1: **3** e **7**. Poi **5** e **6**. Si scrive sul motore `ace4ce8`.
2. **Quando Giulio ha lavorato sulle mappe caotiche.** L'**8**, e i TODO del capitolo 7.
3. **Quando ci sono la release e il brano definitivo.** **9**, **10**, **11**, in quest'ordine.

L'8 non blocca nessuno: se l'ascolto non arriva, la sezione 7.7 dice che la domanda è aperta. Due blocchi che lavorano insieme possono toccare tutti e due `esempi/README.md` e `docs/TODO.md`: chi arriva secondo risolve il conflitto.

Se il motore o il brano cambiano mentre si scrive, non si rincorrono: si annota in `docs/TODO.md` e si riallinea nel blocco 9. Fa eccezione un cambiamento che rende falso ciò che si sta scrivendo.

### Criteri di accettazione comuni

- Ogni testo nuovo o riscritto è passato dalla skill `humanizer` **prima del commit**, senza cambiare numeri, citazioni, termini tecnici o rimandi.
- Gli script di verifica sono stati eseguiti dopo l'ultima modifica al testo, e l'esito è nella pull request.
- `make pdf` riesce, senza citazioni o rimandi irrisolti. `README.md` non compare nel diff: lo rigenera la CI.
- Le frasi che riguardano intenzioni, poetica o ascolto hanno una fonte nei repository oppure sono un TODO per Giulio.
- Nessun altro repository è stato modificato (tranne nel blocco 8).
- `docs/TODO.md` è aggiornato nella stessa pull request.

### Criteri per blocco

**1. Rinumerazione**
- I file sono rinominati con `git mv`, partendo dall'ultimo. `07-MAPPE-CAOTICHE.md` esiste con titolo, un capoverso di apertura e un commento che rimanda al blocco 5, così la numerazione è già quella finale.
- `verifica_rimandi.py` esiste, passa, e l'elenco dei rimandi con i titoli è stato letto riga per riga. I rimandi da spostare sono 41 nei capitoli (più «capitoli 3 e 7» in `02:41`) e 13 in `esempi/`.
- `grep -rn tesina docs/sezioni esempi` non trova niente. I nomi `tesina.pdf` e `build-tesina.py` restano: li usano Makefile e CI.
- `verifica_brano.py` passa con il percorso nuovo.

**2. Bibliografia**
- Le nove voci della sezione 8 ci sono, con pagine controllate sul PDF. `Rizzuti2006` ha le pagine.
- Per ogni voce, la pull request dice quale PDF è stato aperto e quale pagina sostiene l'affermazione. Così il blocco 5 non deve rifare la ricerca.

**3. Il motore nuovo**
- Tutti gli script passano su `ace4ce8`.
- Dove il testo nomina la versione, un commento `TODO(giulio)` ricorda che la release è da mettere nel blocco 9.
- La figura `dipendenze.pdf` mostra undici pacchetti, e i numeri del testo sono quelli stampati da `dipendenze.py`.

**4. Verifiche delle mappe caotiche**
- `rimescola.py` scrive, da uno YAML con `grain.iot`, la versione con le stesse attese in ordine sorteggiato, ed è provato sull'appendice B.
- `verifica_mappe.py` controlla con `assert` almeno: le autocorrelazioni di 7.1, gli intervalli usati di 7.3, le misure della tabella della sezione 7, l'indipendenza dal seme, lo stato per voce, la covarianza di `caos_durata`, la versione rimescolata. Impiega meno di un minuto.

**5. Capitolo 7**
- Segue la scaletta di 6.1. Ogni numero sul motore è in `verifica_mappe.py`; ogni affermazione storica ha autore e pagina.
- Le aggiunte ai capitoli 2, 5, 6, 8 e 9 sono brevi e rimandano al 7 senza ripeterlo.
- Il testo dice che nessuna mappa è nel brano.

**6. Ecosistema**
- `ecosistema.pdf` sta in una pagina ed è leggibile in bianco e nero. Il capitolo 10 ha almeno una frase per ogni tipo di freccia. La figura entra nell'introduzione nel blocco 10; fino ad allora il rimando è un commento.
- Commit, date e stato delle PR sono stati ricontrollati quel giorno, in particolare PGE-ls#80 e gl-ls#51.
- L'esempio di diagnosi di PGE-ls è stato rieseguito.

**7. Studi d'ascolto e PGE-ui**
- La sezione sulla poetica è identica: `git diff` non la tocca.
- Ogni percetto citato ha data e file. Le tre date senza ascolto non sono presentate come ascolti, e l'ipotesi del 29 luglio è detta ipotesi.
- Le parti sul brano non cambiano, salvo il lessico attribuito a granulation-studies: il brano si aggiorna nel blocco 9.
- `verifica_brano.py` passa.

**8. Studio d'ascolto**
- La issue sta in granulation-studies. Il submodule passa a un motore con le mappe caotiche, con la suite verde.
- Uno studio confronta la mappa e la sua versione rimescolata, a tre valori di `r`. Lo YAML di partenza è nell'appendice C.
- C'è un file in `studies/ascolto/` pronto da compilare. **Il percetto lo scrive Giulio.**

**9. Congelamento**
- Se il brano è cambiato, il capitolo 11 è riscritto dove serve: tabella degli stream, figura della disposizione, cifre, `verifica_brano.py`. La poetica non si tocca.
- Giulio ha indicato la release di PGE e il commit di *mare-nostrum*. Il testo li nomina, con data e DOI.
- Tutti gli script passano su quei due commit, e ogni numero dei capitoli viene dal loro output.
- Nessuna occorrenza di `9.1.0` o `ace4ce8` descrive ancora la versione della tesi. Restano dove si racconta la storia.
- Se nel brano è entrata una mappa caotica, i capitoli 7 e 11 e le conclusioni lo dicono.

**10. La cornice**
- La figura è nell'introduzione. Chi legge solo introduzione e conclusioni capisce che i sette repository sono un lavoro solo, e che cosa li tiene insieme.
- Ogni capitolo dal 3 al 12 si apre con una frase che lo colloca nella figura. Lette di seguito, le frasi non si ripetono.
- Ogni promessa dell'introduzione corrisponde a un capitolo. I limiti e gli sviluppi seguono la sezione 5.
- Nessun numero nelle conclusioni differisce da quello del capitolo da cui viene.

**11. Rilettura**
- Una sessione nuova legge il PDF dall'inizio alla fine, come un relatore. Segnala contraddizioni, ripetizioni fra i capitoli 2, 5 e 7, termini usati in due modi, TODO rimasti.
- Corregge ciò che è meccanico. Elenca a Giulio ciò che richiede una scelta.
- Il piano passa a `docs/plans/done/`.

### Il prompt delle issue

Ogni issue ha la forma della issue 1: contesto con i commit, passi, che cosa non fare, criteri a caselle, sessione, prompt. Il prompt contiene sempre:
1. perché lo si fa, in due frasi;
2. «leggi la issue con `gh issue view N` e le sezioni X di `docs/plans/2026-12-24-001-review-tesi-plan.md`»;
3. gli altri repository sono in sola lettura, e si leggono da `origin/main` con `git show`, senza cambiare branch;
4. la regola di humanizer, con il comando di attivazione: `~/github/DMGiulioRomano/skills/link-skill.sh humanizer`;
5. non attribuire a Giulio intenzioni o giudizi d'ascolto;
6. se un fatto del piano non corrisponde al repository, vale il repository: si corregge e si segnala;
7. quando fermarsi a chiedere, e quando si è finito;
8. pull request con `Closes #N` in prima riga, nessun `Co-Authored-By`, merge di Giulio.

Comando della sessione, con l'effort della tabella:

```bash
cd ~/github/musEl-ConsAq/GRDM-TESI-BIENNIO
claude --add-dir ~/github/DMGiulioRomano --add-dir ~/Documents/07_BIBLIOTECA/Papers --model claude-opus-5-6 --effort high
```

## 11. Trappole

- Gli script della tesi cercano `../PythonGranularEngine`, che non esiste accanto alla tesi. Si usano cloni temporanei e `PGE_DIR` (appendice D).
- `esempi/render.py` senza argomenti rigenera **tutte** le MAP. Con una versione nuova del motore i PDF cambiano anche se l'immagine è la stessa: si passano solo gli esempi nuovi.
- Il README di *mare-nostrum* è ancora quello di granulation-studies, titolo compreso.
- I numeri del capitolo sul metodo invecchiano ogni giorno. Si dichiara la data e il commit, una volta sola, in apertura.
- `sine` e `circle` non danno gli stessi grani su macchine diverse: negli esempi della tesi si usa la logistica.
- Nel codice di `04` ci sono righe che cominciano con `# ` dentro i blocchi YAML (`# brano.yml, il master`): non sono titoli.

## Appendice A. Gli esempi

```yaml
# esempi/caos_onset/caos_onset.yml
seed: 1441
streams:
  - stream_id: caso
    onset: 0
    duration: 12
    sample: voice.wav
    density: 9
    distribution: 1
    grain: {duration: 0.05}
  - stream_id: mappa
    onset: 13
    duration: 12
    sample: voice.wav
    maps:
      m1: {type: logistic, r: [[0, 2.9], [12, 4.0]]}
    grain:
      iot: (0.020 + 0.180*m1)
      duration: 0.05
```

```yaml
# esempi/caos_posizione/caos_posizione.yml
seed: 1441
streams:
  - stream_id: figura2
    duration: 12
    sample: voice.wav
    density: 20
    maps:
      m1: {type: logistic, r: [[0, 3.747], [12, 3.789]]}
    grain: {duration: 0.05}
    pointer: {position: (m1)}
```

```yaml
# esempi/caos_durata/caos_durata.yml
seed: 1441
streams:
  - stream_id: accoppiati
    duration: 12
    sample: voice.wav
    maps:
      m1: {type: logistic, r: [[0, 2.9], [12, 4.0]]}
    grain:
      iot: (0.020 + 0.100*m1)
      duration: (0.020 + 0.100*m1)
    volume: (-18 + 12*m1)
```

## Appendice B. La sequenza rimescolata

Si rende lo stream con la mappa, si leggono le attese, si mescolano e si riscrivono come inviluppo a gradini. Ogni gradino comincia un decimo di millisecondo prima dell'onset, così il grano legge il valore giusto. Provato con `r: 3.9` su 12 secondi: nessuna attesa diversa da quella voluta. Gli ultimi due grani cadono, perché la loro coda supera la fine dello stream: conviene allungare `duration` della durata di un grano.

```python
g = api.load_generator("mappa.yml", samples_dir=REFS).streams[0].voices[0]
attese = list(np.diff([x.onset for x in g]))
random.Random(1).shuffle(attese)
T = np.concatenate([[0], np.cumsum(attese)])
punti = [[0.0, float(attese[0])]] + [
    [float(T[k]) - 1e-4, float(attese[k])] for k in range(1, len(attese))]
stream = {"stream_id": "rimescolata", "sample": "voice.wav",
          "duration": float(T[-1]) + 0.05,
          "grain": {"iot": {"type": "step", "points": punti}, "duration": 0.05}}
```

## Appendice C. Uno studio con una mappa

Provato in un clone di granulation-studies (`e5d0ec7`) con il motore a `ace4ce8`: `sweep` e `render` producono tre combinazioni.

```yaml
study_id: mappa
title: "Mappa logistica sull'attesa fra i grani"
seed: 1441
samples_dir: samples
base:
  onset: 0
  duration: 8
  sample: voice.wav
  maps:
    m1: {type: logistic, r: 3.5}
  grain:
    iot: (0.020 + 0.180*m1)
    envelope: hanning
  pointer: {speed_ratio: 0, start: 0.3}
for_each:
  base.maps.m1.r: {values: [2.9, 3.5, 3.9]}
axes:
  grain.duration: {baseline: 0.05, values: [0.02, 0.05]}
sweep: {mode: envelope, plateau: 4, transition: 0.5}
```

## Appendice D. Preparare le verifiche

`COMMIT` è `ace4ce8` fino al blocco 9, poi quello della release.

```bash
D=~/github/DMGiulioRomano; P=$(mktemp -d); COMMIT=ace4ce8
git clone -q $D/mare-nostrum $P/mare-nostrum && git -C $P/mare-nostrum checkout -q a26b0f8
git clone -q $D/PythonGranularEngine $P/pge && git -C $P/pge checkout -q $COMMIT
mkdir -p $P/pge/refs && ln -s $D/PythonGranularEngine/refs/voice.wav $P/pge/refs/voice.wav
export PGE_DIR=$P/pge PYTHONDONTWRITEBYTECODE=1
PY=$D/PythonGranularEngine/.venv/bin/python
$PY esempi/mare-nostrum/verifica_brano.py $P/mare-nostrum/configs/mare-nostrum.yml
```

Gli script sono indipendenti e si lanciano in parallelo. `verifica_brano.py` è il più lento, e usa già quattro processi.
