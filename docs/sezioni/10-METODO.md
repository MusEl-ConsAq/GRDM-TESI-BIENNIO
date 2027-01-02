# Gli strumenti e il metodo

I capitoli precedenti descrivono il motore. Per comporre, attorno al motore servono altri programmi: uno per ascoltare un parametro alla volta, uno per lavorare su un solo stream, uno per disporre gli stream nel tempo. Questo capitolo li presenta seguendo `stream2`, lo stream con cui comincia *mare-nostrum*, dallo studio sul suo frammento alla timeline del brano. L'ultima sezione spiega come si controlla che tutto questo funzioni.

## Un ambiente in sette repository

<!-- Blocco 10, #15: la figura dell'ecosistema (docs/images/ecosistema.pdf) sarà nell'introduzione. Qui va il rimando: «La figura N mostra chi legge chi». -->

Ogni strumento ha un repository suo, e i repository sono sette. PythonGranularEngine è il motore. granulation-studies contiene gli studi, il programma che li trasforma in YAML per il motore e il diario d'ascolto. PGE-ui è l'editor grafico in cui *mare-nostrum* è stato scritto. PGE-ls e gl-ls sono due *language server*, programmi che controllano un file mentre lo si scrive: il primo lo YAML del motore, il secondo gli studi. *mare-nostrum* contiene il brano, con una copia del programma degli studi, e cim2026-granular-engine-paper il paper [@DeMattia2026Cim] con i suoi esempi.

Il codice del motore sta in un solo pacchetto Python, `pge`. Al commit `ace4ce8` conta 205 classi in 107 file, circa 30 200 righe, distribuite così:

| Pacchetti di `pge` | Che cosa contengono | File | Classi | Righe |
|----------------------------|--------------------------------------------|-----:|-------:|-------:|
| `rendering` | i tre renderer, la cache, la MAP | 33 | 38 | 8 821 |
| `parameters`, `controllers`, `strategies` | i parametri, i loro limiti, la griglia dei grani, le voci | 33 | 73 | 8 506 |
| `envelopes`, `maps`, `expressions` | inviluppi, mappe caotiche, espressioni | 14 | 30 | 5 012 |
| `core`, `engine` | il grano, lo stream, la lettura del file | 10 | 9 | 2 954 |
| `shared` | seme, distribuzioni, errori, costanti | 9 | 48 | 2 661 |
| `export` | Reaper, Sonic Visualiser, JSON | 5 | 3 | 699 |
| moduli alla radice | riga di comando e uso come libreria | 3 | 4 | 1 577 |

Il pacchetto `rendering` da solo è il 29% delle righe, perché traduce la stessa lista di grani per tre programmi di sintesi e la disegna. Le due righe seguenti della tabella, cioè tutto ciò che decide i valori di un grano, sono il 45%. Le librerie esterne che il motore richiede sono quattro.

Un repository solo sarebbe più semplice da aggiornare. La divisione è la stessa scelta del capitolo 3, dove il grano non conosce i renderer: qui il motore non conosce chi lo usa. Nel suo codice non c'è un import che venga dall'editor, dai language server o dagli studi. PGE-ui lo lancia come un programma a parte, gli studi e il brano lo importano come libreria. L'interfaccia grafica si può riscrivere, o non usare affatto, senza toccare la sintesi, e chi lavora agli studi non ha bisogno dell'editor. Anche le tecniche sono diverse: l'editor gira nel browser ed è scritto soprattutto in JavaScript, e i due language server vogliono versioni incompatibili della stessa libreria (`pygls` 1.3.1 PGE-ls, dalla 2.0 in su gl-ls).

Separare i repository permette poi di tenerli a tempi diversi. Il brano, gli studi e il paper includono il motore come sottomodulo di git, cioè fermo a un commit: il brano a `1188dbc`, gli studi ad `ace4ce8`, il paper a `38459d1`. In una cartella comune ogni modifica al motore arriverebbe subito a tutti, e il brano potrebbe cambiare suono senza che nessuno ne abbia toccato il file. Con il motore fermo il brano si rende sempre allo stesso modo, finché non si decide di spostarlo.

## Scrivere uno studio

Lo YAML del motore descrive un suono già deciso: questo campione, questi inviluppi, questa durata. Chi compone con i grani parte spesso da una domanda, per esempio come cambia un frammento quando il grano passa da un millisecondo a mezzo secondo. Per rispondere con lo YAML del motore bisognerebbe scrivere a mano un inviluppo a gradini con tutti i valori da provare, calcolarne i tempi e rifare i conti a ogni ripensamento. granulation-studies aggiunge per questo un linguaggio sopra quello del motore. In un file `study.yml` si dichiara che cosa sta fermo e che cosa si muove, e un programma ne ricava i documenti che il motore rende. L'obiettivo dichiarato nella documentazione del repository è una ricerca compositiva «riproducibile e ispezionabile», in cui ogni passaggio legge e scrive file di testo.

`stream2` legge `001-41_5-5_5.wav`, cinque secondi e mezzo di pianto. Lo studio `001-41-duration-pitch` lavora su quel frammento. È riportato qui in due parti, senza i commenti e senza quattro righe che non servono a seguirlo. La prima dice che cosa resta fermo:

```yaml
study_id: 001-41-duration-pitch
seed: 1441
base:
  onset: 0
  duration: 1000
  sample: 001-41_5-5_5.wav
  time_mode: normalized
  fill_factor: 2
  grain:
    envelope: hanning
  pointer:
    start: 0
    speed_ratio: 0.1
    loop_unit: normalized
    offset_range: 0.01
    loop_start: 0
    loop_end: 0.363636363636
  pan: 0
  volume: 12
```

Il blocco `base` è uno stream del motore, con le chiavi del capitolo 4. Il campione, la finestra e la velocità del puntatore sono quelli di `stream2`. Altri valori sono dello studio. Il fattore di riempimento è 2 e non 4, il volume è più alto perché il frammento è registrato piano, le bande casuali sulla durata, sull'altezza e sul pan sono tolte, e il verso di lettura, che nel brano alterna avanti e indietro, qui è sempre in avanti. Il puntatore gira in un loop di due secondi, che alla velocità di 0,1 si percorre in venti, quanto dura un gradino. La `duration` di 1 000 secondi è provvisoria, e il programma la sostituisce con quella vera.

La seconda parte dice che cosa si muove, e come:

```yaml
sweep:
  mode: envelope
  transition: 20
  orderings:
    - [grain.duration, pitch.ratio]
    - [pitch.ratio, grain.duration]
axes:
  interpolation: step
  grain.duration:
    values: [0.000020833333333333333, 0.00004, 0.00008,
             0.00016, 0.00025, 0.00035, 0.0004, 0.00045,
             0.0005, 0.0006, 0.0007, 0.0008, 0.0009,
             0.001, 0.0014, 0.002, 0.004, 0.008, 0.016,
             0.032, 0.064, 0.128, 0.256, 0.512]
  pitch.ratio:
    baseline: 0.2
    values: [0.2, 0.299, 0.447, 0.669, 0.75, 0.9, 1.0]
```

`axes` elenca i parametri sotto osservazione e i valori da provare. Del tempo non dice niente. Le durate sono ventiquattro, da un campione (circa 21 microsecondi a 48 kHz) a mezzo secondo. Raddoppiano a ogni passo, tranne quelle la cui inversa cade fra 500 e 5 000 Hz (da 0,2 a 2 millisecondi): lì i passi si infittiscono, perché l'orecchio discrimina meglio le altezze e, avverte il commento nel file, «un salto di ottava si sente come un buco». I rapporti di altezza sono sette, da 0,2 a 1.

Come percorrere quei valori lo decide `sweep`. Con `mode: envelope` tutte le combinazioni stanno una dopo l'altra nello stesso file audio, e ciascuna dura i venti secondi di `transition`. Ventiquattro durate per sette rapporti fanno 168 gradini, cinquantasei minuti di ascolto. `orderings` chiede di percorrerli in due modi, e da qui vengono due documenti per il motore (@fig:studio). Nel primo la durata cambia piano e a ogni durata scorrono tutti i rapporti; nel secondo è il contrario. I valori sono gli stessi e cambia che cosa si trova accanto a che cosa. Nel primo si confrontano sette altezze della stessa grana, nel secondo ventiquattro grane alla stessa altezza.

![Ciò che il programma genera dallo studio `001-41-duration-pitch`: due documenti, uno per ordinamento, a sinistra e a destra. Ogni curva è un inviluppo a gradini di 168 punti, letto dallo YAML generato. La durata del grano è in scala logaritmica.](docs/images/studio_sweep.pdf){#fig:studio width=100%}

Ciascuno dei due documenti occupa più di cento righe, quasi tutte coppie di numeri. L'inizio dell'inviluppo del rapporto di altezza, nel primo, è questo:

```yaml
pitch:
  ratio:
    type: step
    points: [[0.0, 0.2], [0.005952, 0.299], ...]
```

0,005952 è un gradino su 168, in tempo normalizzato. Se si aggiunge una durata alla lista nello studio, il programma ricalcola tutti i punti, che nessuno scrive né corregge a mano. Il documento generato resta però un normale file di PGE, che si apre, si legge e si rende anche senza granulation-studies.

`sweep` ha un secondo modo, `discrete`, che scrive un file breve per ogni combinazione invece di uno lungo. Le altre chiavi del linguaggio rispondono a domande diverse. `stack` somma più stream in un documento solo e serve ad ascoltarli insieme. Le loro liste di valori non si combinano, e ognuna diventa un inviluppo del proprio stream. `versions` ripete quella somma più volte, una per ogni combinazione di certe variabili, e mette le repliche in fila; il capitolo 11 ne mostra un uso del 14 luglio, per cercare un battimento. `percorso` colloca le repliche su un tempo scelto da chi scrive, e da una all'altra i valori cambiano insieme, secondo una legge. È il passaggio dall'analisi alla scrittura: `versions` muove una variabile e tiene ferme le altre per osservarla, `percorso` le muove tutte per disegnare un andamento.

Un asse in più moltiplica la durata del file, e due valori da confrontare possono finire a mezz'ora di distanza. `for_each` mette l'asse fuori dal file: un rendering intero per ogni valore. La documentazione dà un criterio per scegliere. Un asse è interno «se il confronto sta nella giustapposizione», esterno «se sta nel riascolto», cioè se bisogna risentire la stessa cosa da capo. Lo studio `001-41`, sullo stesso frammento, usa le due forme. All'interno ha una griglia di 120 combinazioni di durata e fattore di riempimento, in file da otto secondi, e all'esterno sette parametri, dalla finestra alla velocità del puntatore. Le combinazioni esterne sono 453 600, e renderle tutte, dice il commento nel file, «non e' il modo di usarlo»: lo studio dichiara lo spazio, e una variabile della riga di comando (`COMBO`) ne sceglie la fetta da ascoltare.

## Il laboratorio del singolo stream

Uno studio raccoglie i valori che vale la pena sentire. Per metterli insieme in uno stream c'è il laboratorio, una pagina web che il programma degli studi genera e serve dal computer di chi lavora. La pagina tiene aperto un solo stream, in un file YAML del motore: nel repository del brano `stream2` è `configs/streams/stream2.yml`, lo stesso file che il brano importa.

La colonna dei comandi (@fig:lab-comandi) ha in alto ciò che non cambia nel tempo, come il campione e la durata, e sotto i parametri che possono cambiare. Accanto a `grain.duration` e a `pitch.ratio` c'è un menu. Contiene i valori degli assi dello studio con cui la pagina è stata aperta, qui `001-41-duration-pitch`: le ventiquattro durate e i sette rapporti si riprendono con un clic, e nel campo accanto si può scrivere un valore che nello studio non c'è. La riga in basso è il tempo dello stream, da 0 a 1. I cerchi sono i breakpoint dei due inviluppi, e cliccandone uno si leggono e si modificano i valori in quel punto.

![`stream2` nel laboratorio: i comandi. In rosso il breakpoint selezionato, al tempo 0; sotto, gli inviluppi della durata del grano e del rapporto di altezza come sono scritti nel file.](docs/images/laboratorio_comandi.png){#fig:lab-comandi width=78%}

Con «rendi e ascolta» il laboratorio passa il documento al motore e ne mostra il risultato (@fig:lab-viste). Il sonogramma è quello dell'audio reso, e i numeri in alto sono i breakpoint. Sotto ci sono gli inviluppi, ciascuno sulla propria escursione. La densità nel file non è scritta. `stream2` dichiara un fattore di riempimento 4, e il motore la ricava dalla durata (capitolo 5), da 4 000 grani al secondo quando il grano dura un millisecondo a 444 quando ne dura nove.

![`stream2` reso dal laboratorio. Dall'alto: il sonogramma, gli inviluppi con la loro legenda, i grani. La figura accosta tre viste della pagina, che ne ha altre.](docs/images/laboratorio_viste.png){#fig:lab-viste width=74%}

Nella vista dei grani l'ordinata è la posizione di lettura nel campione, come nella MAP del capitolo 9, e il colore è l'altezza. Le diagonali sono il puntatore che avanza a un decimo della velocità: in 178 secondi attraversa il frammento tre volte e un quarto. Per questo nel sonogramma le stesse bande verticali tornano tre volte. Sono i punti più forti del pianto, attraversati dieci volte più lentamente che nella registrazione. Il colore cambia al quarto breakpoint, dove il rapporto di altezza passa da 0,2 a 0,4, cioè sale di un'ottava. I grani sono 304 042 e la pagina ne disegna uno ogni otto.

## PGE-ui: il brano sulla timeline

Il laboratorio non sa quando comincia lo stream né che cosa suona insieme a lui. Questo si decide in PGE-ui, che apre il master di *mare-nostrum* e ne mostra gli stream come clip su una timeline (@fig:ui-timeline). Una clip si sposta trascinandola, e il suo punto d'inizio è l'`onset` scritto nel master. Dentro la clip si vede la forma d'onda dello stem, il file audio di quel solo stream. Nella figura si riconoscono i due gruppi di stream di cui parla il capitolo 11, che si separano dopo quattro minuti e mezzo. `stream2` è la prima riga, e dura quasi tre minuti.

![*mare-nostrum* in PGE-ui, dall'inizio alla fine. Ogni riga è una traccia. In otto casi il nome della traccia, a sinistra, è diverso da quello dello stream che contiene, scritto sulla clip: la traccia `stream14`, per esempio, contiene `stream23`.](docs/images/pge-ui_timeline.png){#fig:ui-timeline width=100%}

Le due parti dell'editor sono una pagina nel browser e un piccolo server sullo stesso computer, che legge e scrive i file e lancia il motore. Il pulsante «Render» lo avvia con la cache per stream del capitolo 8: la prima volta si rendono tutti e sedici gli stem, in seguito soltanto quelli degli stream modificati. L'editor ricorda con quali parametri ogni stem è stato reso e segnala gli stem invecchiati. Nella figura sono tutti aggiornati, come dice la riga in basso («16 stems · all fresh»).

Selezionando una clip si apre il pannello dei suoi inviluppi (@fig:ui-inviluppi). La curva della durata del grano di `stream2` ha gli stessi quattro punti che nel laboratorio si leggevano come testo: 1 millisecondo all'inizio, 1,9 dopo un sesto dello stream, di nuovo 1 poco oltre un terzo, 9 quasi alla fine. Qui i punti si trascinano, se ne aggiungono altri, e un tratto si può ripetere in loop. Il menu a sinistra passa agli altri inviluppi, il verso di lettura e il rapporto di altezza.

![`stream2` selezionato in PGE-ui, con l'inviluppo della durata del grano in secondi. Le ascisse vanno da 0 a 1, come nel laboratorio.](docs/images/pge-ui_inviluppi.png){#fig:ui-inviluppi width=100%}

Il formato del file è ciò che tiene insieme i due programmi. Il laboratorio e PGE-ui non si parlano: leggono e scrivono lo stesso `stream2.yml`, che il motore sa rendere da solo. Uno stream cominciato in uno si può continuare nell'altro, oppure in un editor di testo. Se nel file c'è una chiave che PGE-ui non conosce, l'editor non la mostra ma la riscrive com'era quando salva: una funzione nuova del motore si può usare prima che l'interfaccia la preveda.

## I language server

Molto YAML si scrive comunque a mano. I due language server seguono il Language Server Protocol [@microsoft2016lsp], lo standard con cui un editor di testo interroga un programma esterno mentre si scrive, e funzionano in VSCode, Neovim e Pulsar. Propongono le chiavi, ne danno la descrizione e segnalano gli errori senza aspettare il rendering. PGE-ls lo fa per lo YAML del motore. Dato questo documento:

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

il server segnala tre problemi, qui abbreviati e con a capo aggiunti:

```
6  Warning  Exclusive group 'density_mode': 'fill_factor' ha
            priorita' e sara' usato. Rimuovere gli altri: density.
5  Warning  Exclusive group 'density_mode': 'density' verra'
            ignorato perche' 'fill_factor' ha priorita' piu' alta.
10 Error    'pitch.semitones': valore 80.0 fuori range [-36, 36].
```

I primi due dicono la stessa cosa dai due lati: `density` e `fill_factor` fissano la stessa grandezza (capitolo 5), e quando ci sono entrambi il motore usa il secondo. È una scelta sospetta, e il server avverte. Il terzo è un errore, perché il motore rifiuterebbe il valore.

gl-ls fa lo stesso per gli studi, dove un refuso può passare inosservato. Se nello studio della sezione precedente si scrive `transitions` invece di `transition`, il programma degli studi non protesta: ignora la chiave e usa la durata predefinita di cinque secondi. I cinquantasei minuti diventano quattordici, e il puntatore non fa più in tempo a percorrere il suo loop in un gradino. gl-ls lo dice subito:

```
Warning  Chiave 'transitions' non prevista nel contesto 'sweep'.
         Forse intendevi 'transition'?
```

I due server sanno queste cose in modi diversi. PGE-ls legge nomi, limiti ed esclusioni dal codice del motore, o da una copia quando il motore non c'è. gl-ls gira dentro l'editor di testo e non deve eseguire il codice del progetto aperto, quindi tiene un elenco scritto a mano: quando il motore o il linguaggio degli studi cambiano, l'elenco va aggiornato.

## Come si verifica

Lo sviluppo del motore è guidato dai test. Per una funzione nuova si scrive prima il test, lo si vede fallire, e poi si scrive il codice che lo fa passare. I file di test sono 195. I test veloci girano a ogni modifica su sei versioni di Python; quelli che attraversano l'intera catena, dal file YAML all'audio dei tre renderer, richiedono Csound e SuperCollider e si eseguono a parte. Alcuni sorvegliano il disegno descritto nel capitolo 3. Uno, per esempio, legge il codice di alcuni moduli e fallisce se vi trova la sintassi di Csound, che solo il renderer corrispondente deve conoscere. Un altro controlla che ogni file di test importi davvero il modulo di cui porta il nome, perché un test che collauda una copia resta verde anche quando l'originale cambia.

La documentazione del motore segue la tassonomia Diátaxis [@procida2017diataxis], che distingue i testi secondo l'uso che se ne fa. Ci sono tre documenti di riferimento, dodici che spiegano un'idea e le sue ragioni, dodici procedure. Ciascuno dichiara i file di codice di cui parla e il commit a cui è stato verificato, e un controllo automatico fallisce se uno di quei file non esiste più. Questa tesi segue un criterio simile: i suoi numeri e i suoi listati sono controllati da script, nella cartella `esempi/` del suo repository.

Editor, language server e motore conoscono gli stessi limiti e le stesse regole, e possono smettere di essere d'accordo. PGE-ui, per esempio, ricalcola in JavaScript alcune curve del motore, per disegnarle mentre si trascina un punto. I suoi test di parità fanno la stessa domanda alla copia e al motore vero e confrontano le risposte. PGE-ls ha un test dello stesso tipo per i nomi e i limiti dei parametri. Per il brano, gli studi e il paper il problema si presenta soltanto quando si sposta il sottomodulo, e a dire che cosa si rompe sono la suite del brano e quella degli studi. Il paper non ne ha una: i suoi esempi vanno rigenerati e riletti.

I test controllano ciò che qualcuno ha pensato di chiedere, e altri difetti si trovano componendo. `stream9` chiede un fattore di riempimento 4 con grani che all'inizio durano 0,4 millisecondi, cioè 10 000 grani al secondo. Il motore si fermava a 4 000 senza dirlo, e a quel limite il fattore di riempimento reale era 1,6. Nel settembre 2026 il limite è stato tolto, e nella misura fatta allora i grani della prima voce dello stream sono passati da 461 003 a 764 199. Lo stesso file YAML produce da quel momento un altro suono, con il riempimento che vi è scritto. Nel brano la correzione è arrivata quando se ne è spostato il sottomodulo, e il messaggio di quel commit lo annota: «Il brano cambia suono».
