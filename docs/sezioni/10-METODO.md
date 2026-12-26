# Metodo ed ecosistema

PGE è uno strumento per comporre, ma è anche un progetto software che dura da quasi undici mesi, con una storia da ricostruire. Il primo commit risale al 17 dicembre 2025 e quello descritto in questa tesi, `ace4ce8`, al 12 novembre 2026: 1 392 commit, trenta versioni rilasciate dalla 1.0.0 del 23 marzo alla 9.1.0 del 27 settembre. <!-- TODO(giulio): numero e data della release nuova? Con quella le versioni diventano almeno trentuno, e i conteggi di questo capitolo si rifanno. --> Il pacchetto conta circa 30 300 righe di Python, e la suite di test circa 95 500, con 195 file di test e 9 578 test eseguiti per default. Un rapporto di oltre tre righe di test per ogni riga di codice non è un vanto: è la conseguenza di un metodo, e questo capitolo lo descrive.

Una nota sul modo di lavorare precede il resto. Lo sviluppo è avvenuto in dialogo con un modello linguistico, Claude Code, che opera nel repository sotto la direzione dell'autore. Lo dichiara la storia stessa: 746 dei 1 392 commit portano Claude come autore. Il dialogo è reso possibile da una scelta del capitolo 3, la specifica in testo versionato, ed è regolato da un file di istruzioni (`CLAUDE.md`) che fissa il processo: la lingua, i test da superare prima di ogni commit, le analisi d'impatto, la forma delle pull request. Molte delle regole descritte qui nascono perciò da un bisogno preciso. Un collaboratore che non ricorda la sessione precedente ha bisogno che il metodo stia scritto nel repository, e un metodo scritto è anche un metodo verificabile da una macchina.

## Sviluppo guidato dai test

La regola di fondo è lo sviluppo guidato dai test, nel ciclo rosso-verde-refactor. Per una funzionalità nuova o per un cambio di comportamento si scrive prima il test e se ne verifica il fallimento, poi si scrive il codice che lo fa passare. Il codice di produzione e i suoi test non si scrivono nello stesso passo, e prima di cominciare si analizza l'impatto della modifica (chi importa il modulo, quali test lo coprono, che cosa potrebbe rompersi) e si discute il disegno. Prima di ogni commit, di ogni pull request e di ogni etichetta di versione la suite deve essere verde, e prima di una versione devono esserlo anche i test di integrazione.

La suite ha due strati, divisi da un marcatore. I test unitari e quelli tra componenti girano di default e sono veloci. I test *end-to-end* (marcati `e2e`) invocano `make` come lo invocherebbe chi usa il sistema, e coprono la catena completa: la cache incrementale, gli errori del motore, l'esportazione Reaper, il renderer NumPy, il backend SuperCollider. Richiedono i programmi esterni, e per questo sono esclusi dall'esecuzione predefinita.

### Test che sorvegliano l'architettura

Un progetto di questa durata non teme soltanto i difetti di comportamento. Teme anche che il disegno si degradi in silenzio, perché un'architettura regge finché nessuno la scavalca e la regola che la tiene in piedi è di solito soltanto una convenzione. Una parte della suite è scritta per trasformare in errore alcune convenzioni. Sono i test più caratteristici del progetto, e quattro esempi li descrivono.

**La sintassi di Csound sta in un modulo solo.** Un test legge come albero sintattico i moduli che non devono conoscere Csound (il grano, l'allocatore delle tabelle, il catalogo delle finestre) e fallisce se compare un letterale che apre una riga di score. È la regola descritta nel capitolo 3, e senza il test sarebbe un'intenzione.

**Il nome di un file di test è una promessa.** `tests/<area>/test_<modulo>.py` dice di sorvegliare `src/pge/<area>/<modulo>.py`. Un test del contratto della suite pretende che il file importi il modulo che nomina e che non ne riscriva le classi pubbliche. Il caso che l'ha fatto nascere è istruttivo. Un file di 72 test, intitolato a `Parameter`, in 63 casi collaudava una copia di `Parameter` riscritta nel file stesso. La riscrittura non fallisce mai, perché resta coerente con sé stessa anche il giorno in cui il modulo vero cambia comportamento. Chi modificava il modulo apriva quel file, leggeva decine di test sul comportamento di una classe che si chiamava allo stesso modo e li vedeva restare verdi. Il test del contratto è il rumore che mancava. Dichiara anche ciò che non dice: che il modulo sia *testato*. Importarlo è il minimo osservabile da un albero sintattico, e la lista dei file che fanno eccezione ne dichiara il debito invece di nasconderlo.

**Il sorgente resta leggibile dal Python più vecchio supportato.** Il progetto dichiara di funzionare da Python 3.9, ma nessuno lo sviluppa su quella versione. In locale si usa l'interprete corrente, e il rosso arriva solo dal lavoro più vecchio della matrice di integrazione, un'ora dopo, su una modifica che in locale era verde. Il caso è accaduto davvero: una guardia, scritta per tenere in piedi una regola, usava una sintassi di annotazione non valida per 3.9, e su quella versione il file non si importava. La guardia non falliva, semplicemente non esisteva più. Un test dedicato verifica ora il sorgente rispetto alla grammatica più vecchia.

**La superficie che altri repository leggono.** L'interfaccia grafica del motore, PGE-ui, ne legge parti in due modi: importa alcuni simboli, e di altri legge il sorgente come albero sintattico, senza importarlo. Un registro elenca i moduli, i nomi e i letterali che ciascuno legge e verifica che si risolvano ancora dove li si cerca. Non è una promessa di interfaccia pubblica: un nome che comincia con il carattere di sottolineatura resta privato, e il motore non si impegna a mantenerlo. Si impegna a non rinominarlo per sbaglio. Una rinomina voluta passa da lì, e l'elenco è la lista di che cosa aggiornare anche altrove.

### L'integrazione continua

Tre lavori girano a ogni modifica. Il primo esegue la suite unitaria su sei versioni di Python (da 3.9 a 3.14), con `pytest` chiamato direttamente invece di `make`, perché la ricerca dell'interprete del Makefile sceglierebbe sempre la stessa versione e la matrice non misurerebbe niente. Il secondo esegue i test di integrazione, con Csound e SuperCollider installati su una macchina pulita; l'installazione di SuperCollider è esplicita perché senza il programma il test del terzo backend si salterebbe, e un test che si salta non verifica niente. Il terzo controlla la documentazione, come mostra la sezione che segue. I campioni audio dei test non sono nel repository: li genera uno script versionato, così che chi lavora in locale abbia esattamente ciò che ha la macchina di integrazione.

## Documentazione e versionamento

### Quattro quadranti

La documentazione del motore segue la tassonomia Diátaxis [@procida2017diataxis]: quattro tipi di testo con funzioni diverse, che non vanno mescolati. Il repository ne usa tre. I testi di *riferimento* (`reference/`, tre documenti: la sintassi YAML, la riga di comando, gli errori) descrivono ciò che è stabile e si consultano. I testi *esplicativi* (`explanation/`, dodici documenti) spiegano un'idea e le sue ragioni. Quelli di *procedura* (`how-to/`, dodici) accompagnano un compito, per esempio aggiungere una finestra, una strategia di voce o un renderer. Mancano i tutorial.

La struttura è imposta. Ogni documento ha un'intestazione con il proprio tipo, lo stato (`stable`, `draft`, `deprecated`), l'elenco dei file di codice di cui parla e l'identificativo dell'ultimo commit in cui è stato verificato. Ogni tipo ha sezioni obbligatorie, nell'ordine: un documento esplicativo ha *Problema, Modello, Trade-off, Implicazioni codice, Vedi anche*. Chi legge i capitoli di questa tesi sul rendering o sul multi-voce riconosce quella struttura, perché ne sono la fonte. Un controllo automatico (`make docs-lint`) verifica che l'intestazione sia completa, che i file citati esistano, che l'identificativo del commit sia risolvibile nella storia, che i rimandi tra documenti puntino a documenti reali e che nessun documento sia orfano. È il modo in cui la documentazione smette di essere un'affermazione e diventa un oggetto verificabile. Se un file di codice citato sparisce, il controllo fallisce, e il documento non può più restare silenziosamente fermo a una realtà passata. L'indice è generato, non scritto a mano; il controllo di integrazione verifica che sia aggiornato, e un gancio pre-commit lo rigenera.

### Piani, changelog, versioni

I lavori di una certa taglia cominciano con un piano in `docs/plans/`. Quando il lavoro finisce, il piano passa a `docs/plans/done/` e resta come archivio; se introduce una funzione stabile, la sua parte duratura si estrae nel documento di riferimento o esplicativo giusto. Ventiquattro piani chiusi documentano le decisioni dalle prime scelte sul formato audio al rendering parallelo, dalla riorganizzazione della documentazione alla direzione di lettura dichiarata. Un piano dice che cosa si è deciso *prima* di scrivere il codice, e un documento esplicativo dice che cosa è rimasto vero *dopo*.

Le modifiche si registrano in un changelog nel formato Keep a Changelog [@lacan2017changelog], con una sezione per versione e le voci raggruppate per categoria. Le versioni seguono il versionamento semantico [@prestonwerner2013semver]: il numero maggiore cambia per modifiche incompatibili, il minore per funzioni retrocompatibili, la patch per correzioni. Le versioni principali portano anche un nome: *Range Anchor* (6.0.0), *Deviation Probability* (7.0.0), *Declared Reverse* (7.3.0), *Timeline Origin* (8.0.0), *Third Backend* (9.0.0, l'arrivo di SuperCollider), *Quiet Stdout* (9.1.0). <!-- TODO(giulio): la release nuova ha un nome da aggiungere qui? --> La procedura di rilascio è un comando che controlla di essere su `main`, esegue tutti i test compresi quelli di integrazione, chiede il numero e il nome, crea un'etichetta annotata e mostra le modifiche dall'ultima. Non pubblica l'etichetta senza conferma. La 9.1.0, l'ultima prima del commit descritto in questa tesi, è archiviata con un identificativo permanente [@DeMattia2026Pge]. <!-- TODO(giulio): la release nuova avrà un DOI su Zenodo? Se sì, qui e nella bibliografia si cita quella. -->

### Le pull request

Il processo si conclude con un'unità di lavoro, la pull request, che il repository descrive con una regola di forma. Il corpo comincia con una riga in inglese che dichiara l'issue chiusa (`Closes #N`), perché è l'unica cosa che GitHub legge per chiudere l'issue quando il lavoro entra in `main`. La regola nasce da un errore reale: una pull request aveva scritto «Chiude #219», in italiano, che non chiude niente, ed è stata unita con l'issue ancora aperta. Seguono tre sezioni (che cosa cambia, come si è verificato, che impatto ha sugli altri repository). L'impatto è obbligatorio e va dichiarato repository per repository, anche quando è nullo, perché la copertura di uno non implica quella degli altri.

Un controllo automatico verifica la riga, e una regola del repository impone che quel controllo sia verde sul ramo principale. Le due metà sono separate per una ragione che vale la pena di notare: le regole dei rami non sanno leggere il corpo di una pull request, e quindi il lavoro di integrazione *misura* e la regola del ramo *pretende*. Il controllo è più rigido di GitHub, mai più largo: se passa, GitHub collega; il guasto che non si vede sarebbe il contrario.

Lo stesso spirito si estende oltre il repository. Il motore è incluso come sottomodulo di git nel repository del paper, a un commit fisso, e ne rigenera gli esempi. Quando il motore avanza, una regola chiede se aggiornare il puntatore, e la risposta non è automatica: alcune modifiche non toccano gli esempi.

## Sette repository, un lavoro solo

<!-- Blocco 10, #15: la figura dell'ecosistema (docs/images/ecosistema.pdf) sarà nell'introduzione. Qui va il rimando: «La figura N mostra chi legge chi». -->

Per scrivere un brano il motore non basta. Ci vuole un posto in cui disporre gli stream nel tempo, e un posto in cui ascoltare un parametro alla volta prima di metterlo nel brano. Nel lavoro che questa tesi raccoglie ogni strumento ha un repository suo, e i repository sono sette. PythonGranularEngine è il motore. PGE-ui è l'editor grafico in cui *mare-nostrum* è stato scritto. PGE-ls e gl-ls sono due *language server*, programmi che controllano un file mentre lo si scrive: il primo lo YAML del motore, il secondo gli `study.yml`, cioè gli studi. granulation-studies contiene gli studi e il diario d'ascolto, *mare-nostrum* il brano e il suo laboratorio, cim2026-granular-engine-paper il paper [@DeMattia2026Cim] con i suoi esempi. Il capitolo 11 racconta come studi, editor e brano si sono passati il lavoro. Questa parte racconta come restano d'accordo quando uno cambia.

I legami sono di quattro tipi. Il brano, gli studi e il paper includono il motore come sottomodulo di git, cioè fermo a un commit: il brano a `1188dbc`, del 13 ottobre, gli studi ad `ace4ce8` dal 25 dicembre, il paper alla 9.1.0 (`38459d1`). PGE-ui e PGE-ls lo leggono dal vivo; alcune parti le ricopiano, e un test confronta le copie con l'originale. gl-ls invece non importa niente: gira dentro l'editor di testo e non deve eseguire il codice del progetto aperto. Tiene perciò una copia scritta a mano di ciò che sanno il motore e granulation-studies, con i nomi delle chiavi, i limiti dei parametri e la grammatica delle espressioni. Il quarto legame non passa dal motore. *mare-nostrum* è nato il 4 settembre come copia di granulation-studies, senza la sua storia, e per git i due repository non hanno niente in comune: una correzione fatta in uno non passa all'altro con un merge. Passa come issue, e sono le sedici «Da mare-nostrum» di cui parla il capitolo 11.

Un repository solo farebbe a meno di quasi tutti questi legami. La divisione però è una scelta di disegno, la stessa del capitolo 3. Lì il grano non conosce i renderer. Qui il motore non dipende da chi lo usa: nel suo codice non c'è un import che venga dall'editor, dai language server o dagli studi, e le librerie Python che gli servono sono quattro. PGE-ui lo lancia come un programma a parte, gli studi e il brano lo importano come libreria. L'interfaccia grafica si può quindi riscrivere, o non usare affatto, senza toccare la sintesi, e chi lavora agli studi non ha bisogno dell'editor. Anche gli strumenti sono diversi. L'editor gira nel browser ed è scritto soprattutto in JavaScript, il motore in Python. I due language server vogliono versioni incompatibili della stessa libreria (`pygls` 1.3.1 PGE-ls, dalla 2.0 in su gl-ls) e non starebbero nello stesso ambiente Python.

Per separare i compiti basterebbero cartelle diverse dentro un repository solo. Con repository diversi ciascuno ha anche i suoi tempi. In una cartella comune il motore sarebbe uno per tutti, e ogni sua modifica arriverebbe subito agli studi, al paper e al brano, che può cambiare suono senza che nessuno ne abbia toccato il file. Con il motore fermo a un commit il brano si rende sempre allo stesso modo, finché non si decide di spostarlo, e il paper continua a rigenerare i suoi esempi. Il prezzo è l'accordo fra i pezzi: nessun commit li aggiorna tutti insieme, e bisogna accorgersi che uno è cambiato.

## Il language server PGE-ls

Un linguaggio dichiarativo si scrive meglio con un editor che lo capisce. PGE-ls segue il Language Server Protocol [@microsoft2016lsp]: si attiva sui file `PGE_*.yaml`, e l'editor lo interroga per avere completamenti, descrizioni al passaggio del cursore, diagnosi degli errori, modelli per gli inviluppi e la navigazione verso i file audio citati. Ha client per VSCode, Neovim e Pulsar. Al commit `bf30624` conta 188 commit e circa 15 900 righe di Python.

Il documento passa da un analizzatore YAML *tollerante*, che non solleva mai eccezioni, perché un testo in scrittura è quasi sempre incompleto. Ciò che il server sa dello schema (che parametri esistono, in che intervallo, quali si escludono a vicenda) viene da un unico ponte verso il motore. In sviluppo il ponte importa lo schema dal motore vivo. Nell'estensione distribuita, che non può contare sul motore, legge una copia congelata in un file JSON.

Dato questo documento:

```yaml
streams:
  - stream_id: prova
    onset: 0
    sample: voice.wav
    density: 40
    fill_factor: 2
    grain:
      duration: 0.05
    pitch:
      semitones: 80
```

il server segnala tre problemi, qui abbreviati e con a capo aggiunti (motore ad `ace4ce8`):

```
6  Warning  Exclusive group 'density_mode': 'fill_factor' ha
            priorita' e sara' usato. Rimuovere gli altri: density.
5  Warning  Exclusive group 'density_mode': 'density' verra'
            ignorato perche' 'fill_factor' ha priorita' piu' alta.
10 Error    'pitch.semitones': valore 80.0 fuori range [-36, 36].
```

Le prime due segnalazioni dicono la stessa cosa dai due lati: `density` e `fill_factor` specificano la stessa grandezza (capitolo 5), e quando ci sono entrambi il motore usa il secondo. È una scelta sospetta, non un errore, e il server avverte. Il valore fuori dall'intervallo è invece un errore: il motore lo rifiuterebbe.

## Come ci si accorge di un cambiamento

Quando il motore cambia, la notizia non arriva a tutti nello stesso modo.

| Chi | Come dipende dal motore | Se il motore cambia |
|---|---|---|
| *mare-nostrum*, granulation-studies, paper | sottomodulo fermo a un commit | niente, finché non si sposta il commit |
| PGE-ui | lo legge, e i test di parità lo interrogano | la CI diventa rossa, se è cambiato qualcosa che i test confrontano |
| PGE-ls | come PGE-ui, con una copia di riserva | come PGE-ui |
| gl-ls | copia a mano | niente: il confronto esiste, ma la sua CI lo salta |
| questa tesi | script eseguiti su un commit dichiarato | gli script si fermano, quando li si lancia sul motore nuovo |

Con il sottomodulo si sceglie di non accorgersene. Fra il motore del brano e quello che questa tesi descrive c'è un mese di lavoro, e il brano si rende ancora con il suo. L'aggiornamento è a sua volta un commit, fatto quando lo si decide e con la suite del repository a dire che cosa si rompe. Il paper non ha una suite: lì vale la regola già vista, che chiede ogni volta se aggiornare.

PGE-ui riscrive in JavaScript alcune regole del motore, per mostrare un limite o disegnare una curva mentre si lavora. Queste copie avevano già i loro test, che però le confrontavano con sé stesse, e il documento dei test di parità ricorda che cosa faceva un errore: «Produceva un'anteprima plausibile e sbagliata». Ora un processo Python importa dal motore vero e risponde alle domande dei test. La CI di PGE-ui scarica il ramo principale del motore, quindi una modifica fatta là può rendere rossa una pull request dell'editor che non c'entra niente.

Anche PGE-ls ha un test di *parità*. Nel suo commento sono elencati tre scarti che avrebbe trovato: tre strategie di pan rinominate nel motore e non nel server, il limite minimo del rapporto di altezza passato da 0,125 a 0,001, un alias di finestra (`triangle`) che il server non conosceva. Erano errori silenziosi: il server avrebbe segnalato YAML validi, o taciuto su YAML sbagliati. Fino a novembre poteva tacere anche il test. Se una costante del motore cambiava nome, il ponte ripiegava sulla propria copia senza dirlo, e il test si saltava come davanti a un motore più vecchio. Le correzioni sono due. Dal 10 novembre il motore ha un registro di ciò che PGE-ls legge, gemello di quello descritto per PGE-ui, e una rinomina fallisce già nel motore. Dal 13 novembre PGE-ls dichiara ogni ripiego, e nella sua CI un nome che manca è un errore.

gl-ls ha soltanto la copia. I test che la confrontano con i sorgenti veri girano solo quando li trovano: il confronto dei limiti vuole che gli si indichi dov'è granulation-studies, e la CI non scarica né gli studi né il motore. Senza, al commit `202d5b4`, 936 test passano e 71 si saltano, e l'esito è verde.

Anche questa tesi legge il motore. I numeri dei capitoli sono controllati da script, e quando la descrizione è passata ad `ace4ce8` due script su otto si sono fermati, ciascuno su un'affermazione che non era più vera.

Tutti questi controlli confrontano cose che qualcuno ha già elencato, e di una chiave nata ieri non sanno niente. Per le chiavi nuove c'è una regola scritta, in un file che Claude legge quando lavora al motore (`.claude/rules/cross-repo-impact.md`): per ogni modifica che si vede da fuori si valuta l'effetto su PGE-ls, PGE-ui e gl-ls, uno per uno, e dove c'è si apre una issue in quel repository. granulation-studies ha una regola uguale per gl-ls. I due casi che seguono mostrano gli uni e l'altra al lavoro.

## Una funzione nuova: le mappe caotiche

Il 10 novembre 2026, alle 21:23, la prima parte delle mappe caotiche (capitolo 7) è pronta sul suo ramo. La pull request non è ancora aperta. In quarantanove secondi compaiono tre issue, una in PGE-ls, una in PGE-ui, una in gl-ls. La pull request del motore arriva due minuti dopo.

Le tre issue sono diverse, perché ciascuna misura che cosa fa quel repository davanti allo stesso YAML. gl-ls ha un vocabolario chiuso, e una chiave che non conosce è un refuso. Uno studio con una mappa logistica sull'attesa e sulla durata riceve quattro avvisi, su `maps`, `m1`, `r` e `iot`, benché lo YAML sia giusto. PGE-ui non perde niente. Apre il file, lo salva, e la mappa è ancora lì. I suoi gesti però trattano l'espressione come un numero: se si passa la durata del grano da secondi a millisecondi l'unità cambia e il testo resta, e lo stesso testo vale mille volte meno. PGE-ls tace. Davanti a una mappa di tipo `lorenz`, che non esiste, non dice niente, mentre il motore si ferma con un errore.

I test di parità di PGE-ui e PGE-ls sono verdi, e a ragione: niente di ciò che confrontano è cambiato. I rossi arrivano con la seconda parte del lavoro, e sono due. In PGE-ui un test pretende che ogni limite di un parametro abbia sei campi. Sul ramo il motore ne aveva aggiunto un settimo, e il test falliva su tutti e 22 i parametri: una volta unito, avrebbe reso rossa ogni pull request dell'editor. Il campo è stato tolto dal motore prima ancora di proporre la modifica. L'altro rosso è una virgola. Il motore riconosce con un'espressione regolare le formule da calcolare al caricamento, e la virgola serve ad accettare `(max(3, 7))`. PGE-ls ha una copia di quell'espressione regolare, e un test la confronta carattere per carattere. La seconda parte entra nel motore il 12 novembre alle 16:11; alle 17:15 la virgola è anche in PGE-ls.

Di tutto il resto si occupano le issue. Il 13 novembre gl-ls conosce le mappe alle 9:22, PGE-ui alle 14:29. Per PGE-ls c'è una pull request (la 80) aperta il 12 novembre, e il 25 dicembre è ancora aperta: sul suo ramo `lorenz` è un errore, sul ramo principale il server continua a tacere. Il brano ne è rimasto fuori, perché il motore che ha fissato è del 13 ottobre e non ha le mappe. Gli studi sono passati ad `ace4ce8` il 25 dicembre, per le tre coppie da ascoltare di cui parla il capitolo 7.

## Un limite tolto: la densità

Il secondo caso comincia dal brano. `stream9` chiede un fattore di riempimento 4 con grani che all'inizio durano 0,4 millisecondi, cioè 10 000 grani al secondo. Il motore si fermava a 4 000. Tagliava il quoziente fra i due valori senza un errore né una riga di log, e a quel limite il fattore di riempimento reale è 1,6. Il 17 settembre 2026 il difetto diventa una issue del motore, la 272, che nasce da quello stream, nel progetto `prova` da cui viene il brano (capitolo 11). Il 21 il limite non c'è più. Nella misura della pull request i grani della prima voce di `stream9` passano da 461 003 a 764 199.

La sera del 17 settembre le issue a valle sono di nuovo tre, in quaranta secondi, e descrivono tre difetti diversi. PGE-ui legge dal motore che il massimo manca e tiene il proprio, perché per altri parametri un massimo assente vuol dire questo: la manopola si fermerebbe a 4 000. PGE-ls legge la stessa cosa e ne conclude che i limiti non si conoscono, così smette di controllare anche il minimo, e `density: 0` passa. Tutti e due leggevano il valore giusto e gli davano un senso vecchio. Sono corretti entro la fine di settembre.

Nel brano e negli studi non succede niente, finché il commit del sottomodulo resta fermo. Quando si sposta falliscono sei test, gli stessi in tutti e due, perché si aspettano 4 000. Succede al brano il 28 settembre e agli studi in ottobre, e il commit che sposta il motore corregge anche i test. Quello del brano avverte: «Il brano cambia suono».

gl-ls ha il numero scritto a mano, e lì il 4 000 resta. Finché granulation-studies usava il motore vecchio i due erano d'accordo. Dal 21 ottobre, quando l'aggiornamento degli studi entra nel ramo principale, non lo sono più. Questo studio si rende, a 10 000 grani al secondo, e gl-ls (al commit `202d5b4`) lo segna come errore:

```yaml
study_id: prova
base:
  onset: 0
  duration: 6
  sample: corpus.wav
  density: 10000
axes:
  volume:
    baseline: -6
    values: [-12, -6]
stack: {}
```

```
6  Error  density: 10000 fuori bounds [0.01, 4000] per 'density'.
```

La stessa densità, scritta in uno stream del motore, per PGE-ls va bene; `density: 0` è di nuovo un errore, «fuori range ≥ 0.01».

Intanto la CI di gl-ls è verde. Il test che se ne accorgerebbe c'è, e quando trova gli studi e il loro motore fallisce scrivendo `gl-ls (0.01, 4000), engine (0.01, None)`, ma nella CI si salta. Il 13 novembre una pull request che correggeva un altro limite ha notato la differenza e l'ha lasciata dov'era, perché non era il suo argomento. A ricordarla resta la issue 51 di gl-ls, scritta il 17 settembre. Si chiude il 26 dicembre, durante la revisione di questo capitolo: il massimo sparisce dalla copia, e lo studio qui sopra passa senza errori.

Negli studi e nel brano il 4 000 era scritto in un test, e nessuno ha potuto spostare il motore senza correggerlo. In gl-ls era scritto in una copia, e per più di tre mesi l'editor ha segnalato come errore di chi scrive un limite che il motore non aveva più. Nessun controllo lo diceva. Lo diceva una issue, come per le mappe caotiche che mancano ancora a PGE-ls. La regola arriva fin lì, e una issue può restare aperta a lungo: correggere è un altro lavoro.
