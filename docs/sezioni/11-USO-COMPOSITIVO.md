# Uso compositivo

PGE è nato per comporre, e questo capitolo lo mostra in uso. Il caso è *mare-nostrum*, un brano elettroacustico dell'autore. Il capitolo non è un'analisi: descrive come il brano è fatto e come lo strumento ne ha accompagnato il lavoro. Lo stato descritto è quello del repository del brano al commit `a26b0f8`, con il motore alla versione che il repository stesso fissa (`1188dbc`); con quella che la tesi descrive, `ace4ce8`, i grani sono gli stessi. I numeri si ricontrollano con lo script `esempi/mare-nostrum/verifica_brano.py`. Prima del caso reale, una sezione mostra a che cosa somiglia una configurazione ricca quando non è ancora un brano, e un'altra racconta gli ascolti che lo hanno preceduto.

<!-- TODO(giulio): questo capitolo è una bozza ricostruita dai file dei repository (mare-nostrum, granulation-studies, PGE) e dalle tue risposte. Le parti segnate TODO sono quelle che solo tu puoi scrivere: le decisioni di forma, il titolo e ciò che resta da dire sulle registrazioni. -->

## Dalla configurazione al brano

Gli esempi dei capitoli precedenti isolano un meccanismo alla volta. Un brano li usa tutti insieme, e il rapporto fra i parametri diventa la materia del lavoro. Lo stream completo del paper [@DeMattia2026Cim] (`esempi/complete_example/complete_example.yml`) è una configurazione di questo tipo: un solo stream di circa 32 secondi in cui densità, distribuzione, durata del grano, finestra, altezza, pan, scarto di lettura e volume cambiano tutti nel tempo.

![Lo stream completo. Il glifo del grano è la silhouette della finestra, alta quanto la durata; la finestra attraversa tre stati (Hann, `rexpodec`, Bartlett) e la forma delle teste cambia lungo lo stream. Le due lenti ingrandiscono due istanti a densità e a durata diverse.](docs/images/complete_example_map.pdf){width=100%}

La figura mostra due cose che gli esempi singoli non mostravano. La prima è la testa del grano: il glifo non è una freccia ma la sagoma della finestra, e poiché la finestra è a sua volta un inviluppo a tre stati, la forma delle teste muta nel tempo, in modo leggibile nelle lenti. La seconda è la correlazione fra densità, scarto di lettura e durata sulla linea di lettura, qui ferma (`speed_ratio: 0`): dove la densità cade (da oltre 2 900 grani al secondo a poche centinaia) la nuvola si dirada, e dove lo scarto di lettura cresce i grani si staccano dalla linea e riempiono lo spazio sopra e sotto. Lo stream è una voce sola, e la sua unica sorgente è la voce registrata, la stessa di tutti gli esempi.

## Prima del brano: due parametri e un diario

Prima di *mare-nostrum* c'è granulation-studies, un repository aperto il 23 giugno 2026. Contiene studi sulla grana e un diario di ascolto di undici file, dal 30 giugno al 30 luglio (cartella `studies/ascolto`, al commit `e5d0ec7`). I file sorgente hanno altri nomi, `corpus.wav` e `silenzi.wav` quasi sempre, e nessuno è fra i nove campioni del brano. Non tutte le pagine del diario raccontano un ascolto. Quella del 1° luglio si dichiara «senza ascolto», quella del 9 descrive uno studio non ancora reso, quella del 21 ha soltanto il titolo. Le parole fra virgolette, in questa sezione, vengono dal diario.

### Il vincolo

Il 30 giugno l'autore ascolta grani a densità alta, in banda audio, con `distribution` quasi a 0, cioè a intervalli quasi regolari. Annota che «l'orecchio smette di percepire la grana e inizia a percepire un suono continuo con un'altezza definita». Il giorno dopo, senza ascoltare, fissa la regola degli studi: due soli parametri, la densità e la durata del grano, e nessun parametro di altezza. «Density è la mia unica altezza», scrive il 1° luglio. Sotto i 20 Hz circa la sente come ritmo, sopra come altezza, e in mezzo c'è una zona di *flutter* in cui le due cose si confondono. Un accordo si costruisce sovrapponendo più stream, con le densità in rapporto fra loro: «Penso gli accordi come rapporti, non come note.»

La stessa pagina dice a che cosa serve l'ascolto: «Sto cercando soglie, sempre.» Una è il punto in cui i grani smettono di avere buchi e diventano continui, dove il prodotto di densità e durata vale circa 1. Il diario la chiama *cresta*, ed è il fattore di riempimento 1 del capitolo 5.

### Che cosa si è sentito

Il 5 luglio l'ascolto somiglia a una misura. La durata del grano sale a gradini di 0,25 millisecondi, sempre uguali, e l'autore segna se il gradino si sente. A densità 5 si sente ogni passo fra 1 e 3,5 millisecondi, mentre fra 3,5 e 5 la differenza è poca. A densità da 10 a 60 c'è sempre una fascia in cui la differenza sparisce: comincia fra 3 e 3,75 millisecondi, e a densità 55 arriva almeno a 7,75. Rifatto su altri punti dello stesso file, l'ascolto ritrova la fascia, a volte più stretta e a volte più larga. Il diario la chiama *zona d'ombra*: il parametro si muove e l'orecchio non se ne accorge.

Il 9 luglio c'è un'idea, e l'ascolto manca ancora. L'autore sovrappone stream con densità distanti circa 1 Hz e ne aspetta un battimento. Vuole ricreare la sensazione che dà «la musicalità nascosta nel rumore di fondo dei motori», il punto in cui «il rumore smette di essere solo rumore e comincia a rivelare pattern». Il 14 luglio ascolta un caso più semplice, due soli stream con densità fra 30 e 50. Se le densità differiscono di 0,01 o di 0,1 il battimento non si sente: si sposta appena lo spettro, con «una sensazione più o meno marcata di nasalità». Se differiscono di 1, si sente. Il punto in cui compare, fra 0,1 e 1, resta da cercare.

Confronti di questo tipo si scrivono con `versions`, una chiave del linguaggio degli studi. In uno studio di quel giorno (`study_versions_test`, commit `29268ad`) le righe sono queste:

```yaml
versions:
  f:  {ramp: {start: 30, stop: 50, step: 10}}
  d: {ramp: {start: 0.1, stop: .5, step: 0.1}}
```

`f` è la densità del primo stream, `d` quanto il secondo se ne discosta. Tre valori per cinque danno quindici coppie di stream, di due secondi l'una, in fila nello stesso file audio: mezzo minuto in cui cambia soltanto la densità. Mentre ascolta, l'autore si accorge anche di che cosa a `versions` manca: «È uno strumento d'analisi, non di scrittura.» Ne vorrebbe un altro, che risponda alla domanda «come dispongo nel tempo gli stack che ho già capito, per comporre». Uno *stack* è un gruppo di stream sovrapposti.

Nella seconda metà di luglio l'autore lavora anche con grani di pochi campioni. Il 18 trova il limite inferiore: con grani da uno a tre o quattro campioni «si sente quasi nulla». Il 22 riascolta gli stack con grani da 1 a 50 campioni, in cui ogni stream legge un punto diverso del file, e trova un problema. A volte un punto di lettura copre tutti gli altri, e dello stack resta «un solo stream udibile con gli altri sullo sfondo o inudibili». Una settimana dopo, il 29, sei stream leggono tutti lo stesso punto, con grani di 5 campioni e densità appena diverse. Partono insieme, si scollano e ogni tanto si ritrovano: «È quel ritorno a coincidere che si sente», e verso la fine dei 50 secondi succede sempre più spesso. Della durata, tenuta quasi ferma, il diario dice: «mi piace che la grana sia molto molto sottile». Un grano così corto «è un evento, non un suono», e da ascoltare resta soltanto come i grani si dispongono nel tempo.

La seconda parte della pagina del 29 luglio è un'ipotesi. Dice che gli stessi rapporti fra densità dovrebbero sentirsi come figura ritmica in basso e come accordo in alto, e avverte: «Nessuna riga di questa sessione viene dall'orecchio.» Il 30 luglio il diario descrive tre gruppi sovrapposti di stream quasi uguali e lascia vuoto lo spazio per ciò che si è sentito. È l'ultima pagina.

<!-- TODO(giulio): quattro domande sul diario. (1) Il 29, con i grani di 5 campioni: a che punto entra la banda `duration_range`, e che cosa fa quando entra? Nel file c'è un commento «da riempire». (2) Il 30, con i tre gruppi sovrapposti: che cosa si è sentito? Anche lì c'è «da riempire». Se non lo ricordi più, il testo regge così. (3) Ti va bene che le tue annotazioni siano citate alla lettera, fra virgolette? (4) Che cosa c'è in `corpus.wav` e in `silenzi.wav`? Se sono già pianti, la frase in apertura della sezione va cambiata. -->

### Che cosa è passato nel brano

Il repository di *mare-nostrum* nasce il 4 settembre come copia di granulation-studies, con un primo commit che non ne conserva la storia. Gli studi di luglio vengono tolti quel giorno stesso; restano il programma per scriverne di nuovi e il vocabolario. Il brano era però già cominciato: la prima versione che si conserva è del 21 agosto, e ne parla la sezione sul processo.

Il vincolo dei due parametri non è passato. Tutti gli stream del brano dichiarano un'altezza, e in quattordici su sedici la densità non è scritta: la ricava il motore dal fattore di riempimento e dalla durata del grano. Quasi tutti hanno anche `distribution: 1`, cioè grani a intervalli irregolari, la condizione opposta a quella in cui il 30 giugno era emersa l'altezza. Anche i numeri del 5 luglio restano dove sono stati trovati, su un altro file: per il campione del brano le zone d'ombra vanno cercate di nuovo.

Sono passati un modo di ascoltare, in cui un parametro si muove mentre gli altri stanno fermi, e le parole per dire che cosa si sente. *Flutter*, *cresta* e *zona d'ombra* sono del diario di luglio, e il vocabolario del repository del brano le riporta con le stesse definizioni. Il passaggio è avvenuto anche nell'altra direzione: sedici issue di granulation-studies hanno nel titolo «Da mare-nostrum» e vi riportano ciò che è stato aggiunto lavorando al brano.

<!-- TODO(giulio): c'è uno stream del brano che nasce da uno studio preciso? I file non lo dicono. Due casi in particolare: `stream6`, che c'è già nel primo salvataggio del 21 agosto; e `stream24`, con grani di 0,1 ms, cioè circa 5 campioni a 48 kHz, la stessa misura del 29 luglio. È una ripresa voluta o una coincidenza? -->

## Il brano

*mare-nostrum* è un brano costruito con i lamenti e i pianti di bambini, trasformati in suono di mare. Il materiale di partenza è un corpus di registrazioni numerate di pianti di bambini, generiche e trovate in rete. Il brano usa nove campioni, e i loro nomi sono di due tipi. Cinque sono frammenti ritagliati, che portano nel nome il punto del taglio (`001-41_5-5_5.wav`, per esempio, che dai nomi e dalla configurazione degli studi sembra essere la registrazione 001, a partire da 41,5 secondi, per 5,5): i nomi cominciano tutti per 001. Gli altri quattro portano soltanto un numero (`004.wav`, `007.wav`, `011.wav`, `016.wav`). I due tipi coincidono con i due modi in cui gli stream sono scritti, che la sezione sui due vocabolari descrive: i frammenti sono nei dodici stream imparentati fra loro, i numeri nei quattro che ne restano fuori.

La trasformazione è la granulazione. Nel primo gruppo di stream, presentato nella sezione sulla struttura, è la granulazione fine del capitolo 2: pochi millisecondi per grano, tanti grani sovrapposti, un puntatore che avanza lentamente nel frammento. A questa scala un grano da solo non porta un evento riconoscibile: il materiale tende a un suono continuo, di cui il frammento fornisce soprattutto il colore spettrale. Sotto i circa 40 ms i suoni campionati perdono le loro qualità identificabili [@Roads2001, p. 189]; Truax pone a 50 ms la soglia sotto cui domina la fusione dei frammenti a frequenza audio, mentre sopra dominano le qualità timbriche della sorgente [@Truax1988, pp. 18-19]. I grani di quegli stream, da meno di un millisecondo a diciotto, stanno al di sotto di entrambe le soglie. Roads osserva che certe granulazioni rendono la sorgente irriconoscibile distruggendone la morfologia [@Roads2001, p. 192], e Truax descrive la propria tessitura granulare come un suono in flusso costante, simile ai suoni ambientali e in particolare al suono dell'acqua [@Truax1988, pp. 24-25]. Il brano però non sta tutto in questo regime: le durate dichiarate dei suoi grani vanno da 0,1 millisecondi a 3 secondi, più di quattro ordini di grandezza, e la sezione sui due vocabolari dice dove.

### La poetica: il mare e l'indifferenza

*mare-nostrum* parla dell'indifferenza di chi riposa al mare mentre, dall'altra parte dello stesso mare, i bambini stanno morendo. È una critica del disinteresse verso i nostri fratelli, e più in generale di una vita borghese che pensa soltanto ai propri problemi e non si rende conto che le scelte del governo, di cui ci si disinteressa, portano alla morte di migliaia di persone. Il brano non vuole rappresentare questa indifferenza: vuole romperla.

La drammaturgia è costruita con la materia stessa del brano. Il suono è un mare, realizzato con pianti di bambini granulati; a poco a poco il pianto emerge dalle onde, finché a un certo punto emerge un coro di persone morte. Per un tratto chi ascolta può prendere quel suono per un mare qualunque, poi il pianto affiora e l'ascolto non può più essere indifferente.

La progressione si legge nei dati del brano, e non dipende dalla sola durata del grano. Gli stream del primo gruppo hanno grani di pochi millisecondi, sotto le soglie di riconoscibilità citate sopra, e il pianto vi si fonde in una texture continua. Con `stream22` (secondo 342) e `stream23` (secondo 424) i grani durano da uno a tre secondi. Il coro è `stream23`: lo stesso pianto (`007.wav`), con grani di 3 secondi e un `duration_range` di 1 secondo, e quindi non propriamente grani ma frammenti. Il rapporto di altezza è 0,3 con una banda di 0,4, e le quattro voci sono distribuite con la strategia `range` su un intervallo di 38 quarti di tono: quattro pianti trasposti verso il grave e a altezze diverse, che si ascoltano come un coro. Le curve di `density` (da 2,5 a 53 grani al secondo) e di `volume` (da -80 dB fino a -4,8 dB poco prima della fine) sono disegnate per ricreare le onde del mare. Il coro entra a 424 secondi e suona fino a 577, per due minuti e mezzo, mentre il brano arriva a 581.

Il coro mostra anche un limite dello strumento. PGE oggi ammette un solo file audio per stream e un solo livello di granulazione. A grani lunghi e non microgranulati il frammento si riconosce troppo come registrazione, la magia della granulazione fine si rompe e il suono connota in un altro modo: è un limite dello strumento, e le conclusioni lo indicano come direzione di lavoro, con una granulazione annidata in cui frammenti lunghi, scelti da più file, sono a loro volta granulati.

L'esecuzione è pensata per otto altoparlanti disposti in un cerchio attorno al pubblico, con la decodifica al concerto: il metodo è nel capitolo 12.

<!-- TODO(giulio): sulla poetica restano tre domande a cui il testo qui sopra non risponde: che cosa significa il titolo «mare nostrum» nel pezzo; le condizioni delle registrazioni trovate in rete (chi le ha fatte, con quale licenza) e come sono state trattate prima della granulazione; il rapporto fra testimonianza e trasformazione, dato che le registrazioni sono generiche. -->

### Dal materiale al mare: uno studio sui parametri

Il bersaglio è un percetto, la *connotazione della marea*, come lo chiama il diario di ascolto dell'autore, e non una configurazione. Per raggiungerlo l'autore ha scritto studi nuovi con il laboratorio di granulation-studies, che ora vive anche nel repository del brano. Uno studio (`study.yml`) dichiara uno stream di base, preso dal brano, e uno o più assi che si muovono mentre il resto sta fermo. Il motore rende un unico file audio in cui, nello studio principale, ogni valore dura venti secondi, così che si possa ascoltare un parametro alla volta.

Gli studi sono cinque, tutti sul frammento *001-41*, quello di `stream2`, il primo stream del master. Quattro incrociano due parametri: la durata del grano con il rapporto di altezza (lo studio principale), con il fattore di riempimento e con la velocità del puntatore, e la velocità del puntatore con il rapporto di altezza. Il quinto tiene come griglia la sola coppia durata e fattore di riempimento e mette gli altri parametri su selettori: si tiene ferma una cella e si gira una manopola sola. Nello studio principale la durata va da un campione (circa 21 microsecondi a 48 kHz) a mezzo secondo, in ventiquattro valori. I passi raddoppiano, tranne per le durate la cui inversa cade fra 500 e 5 000 Hz (da 0,2 a 2 millisecondi): lì si infittiscono, perché l'orecchio discrimina meglio le altezze e un salto d'ottava si sente come un buco. Il rapporto di altezza va da 0,2 a 1 in sette valori, per lo più a passi geometrici, perché l'altezza è una grandezza esponenziale e passi uguali all'orecchio sono passi uguali di rapporto.

Il lessico è quello di granulation-studies, dove è nato fra il 1° e il 5 luglio. Anche il vocabolario del repository del brano chiama la densità «l'unica altezza del sistema», benché due di questi studi abbiano come asse proprio il rapporto di altezza. Il fattore di riempimento attraversa la *cresta* nei due studi che lo hanno come asse, dove va da 0,5 a 8 in uno e a 2 nell'altro. Una *zona d'ombra* è ancora un tratto in cui si può muovere molto un valore senza che l'orecchio senta una differenza. Il diario di ascolto del brano ha, finora, soltanto la prima sessione (4 settembre 2026), che apre la scala sul frammento 001-41: la tabella delle regioni e delle soglie è ancora vuota, e regioni, soglie e zone d'ombra del frammento principale vanno ancora scritte a partire dall'ascolto.

Il laboratorio prevede anche fasi successive (stati, una matrice di parentela fra stati, una composizione come percorso fra stati) che esistono come prototipi e non sono ancora state usate. Il ciclo di lavoro del laboratorio è più semplice: si modifica lo studio, si rende l'audio, si ascolta, si corregge.

### La struttura

Il brano è un file YAML principale, il *master*. Il master tiene la testa del brano (il seme, la durata, il tempo) e dispone gli stream nel tempo. Delle due forme del capitolo 4 ne usa una sola: ogni stream vi compare come voce `file:`, che importa uno stream da un file a sé, e il master ne tiene soltanto il piazzamento. Questo è un estratto del master, con la testa e tre delle sedici voci:

```yaml
duration: 590.978
bpm: 120
seed: 1441
streams:
  - file: streams/stream2.yml
    onset: 0
  - file: streams/stream3.yml
    onset: 0.2
  # ...
  - file: streams/stream24.yml
    onset: 278.634
  # ...
```

Il suono sta nei file importati. Ciascuno ha una testa propria, con lo stesso seme del master, e si può rendere anche da solo. Questo è `streams/stream24.yml` per intero:

```yaml
seed: 1441
duration: 87.416
bpm: 120
streams:
  - stream_id: stream24
    duration: 87.416
    sample: 016.wav
    time_mode: normalized
    distribution_mode: uniform
    fill_factor: [[0, 0.8], [0.1844, 0.61], [0.2874, 0.72], [0.3602, 0.7], [0.5158, 0.9], [0.625, 0.78], [0.7965, 0.88], [1, 0.8]]
    distribution: 0.5
    grain:
      duration: 0.0001
      duration_range: 0.0001
      envelope: all
    pointer:
      start: 0.11
      speed_ratio: 0.1
      loop_unit: normalized
      offset_range: 0.005
    pitch:
      ratio: 8
      range: 1.7818
    pan: 0
    volume: -12
    voices:
      num_voices: 4
      scatter: 1
      pointer:
        pointer_range: 0.1
        strategy: stochastic
      pan:
        spread: 90
        strategy: stochastic
    deviation_probability: 40
```

Il brano ha sedici stream e dura 581 secondi, nove minuti e quarantun secondi. La `duration` del master, 591 secondi, lascia dieci secondi di coda dopo la fine dell'ultimo stream. La figura mostra la disposizione degli stream.

![La disposizione degli stream del brano *mare-nostrum*. Una riga per stream, in ordine di ingresso; il colore indica il campione sorgente, che il nome fra parentesi ripete; a destra o a sinistra delle barre, il numero di voci quando è maggiore di uno.](docs/images/mare-nostrum_disposizione.pdf){width=100%}

Il brano ha due gruppi. Nel primo, da 0 a 278 secondi, entrano uno dopo l'altro nove stream, fino a sette sovrapposti fra i secondi 117 e 125, e poi escono, finché resta il solo `stream8`. Un respiro di 0,8 secondi lo separa dal secondo gruppo, da 279 a 581 secondi, più rado, da uno a cinque stream alla volta. Comincia con il solo `stream24`, per oltre un minuto, e finisce con `stream26`, che suona da solo gli ultimi 3,9 secondi.

Fra 414 e 440 secondi il secondo gruppo riprende tre stream del primo: `stream25`, `stream27` e `stream26` riprendono `stream6`, `stream9` e `stream3`, con lo stesso campione e quasi tutti gli stessi valori. Cambia la durata: `stream27` e `stream26` durano 152 e 141 secondi contro i 249 dei loro originali. `stream25` ne dura 88 contro i 55 di `stream6`, ma qui a essere accorciato è l'originale: `stream6` durava altrettanto, ed è stato poi diviso in due. Gli inviluppi sono in tempo normalizzato (capitolo 4), e a ogni taglio sono stati riscalati sulla nuova durata: nei file i numeri della durata del grano e del verso di lettura sono altri, ma in secondi il verso si inverte negli stessi punti in ogni ripresa e nel suo originale. Anche la durata del grano segue in secondi la stessa curva in `stream25` e in `stream6`, che si distinguono soltanto per il volume (0 dB il primo, $-5$ il secondo), e in `stream27`, dove il taglio la ferma a 9,2 millisecondi invece di lasciarla salire a 11. In `stream26` la durata del grano è fissa a 6 millisecondi invece che in rampa. Il resto è uguale a `stream3` per tutti i 141 secondi: `stream3` passa dalla finestra di Bartlett a una semi-sinusoide e allarga lo scarto del puntatore da 0,01 a 0,08, ma comincia a farlo a 150 e a 156 secondi dal proprio ingresso, oltre la durata di `stream26`.

La seconda parte di `stream6` è `stream6-2`, che entra a 117 secondi, quasi cinque dopo la fine della prima: stesso campione, grani fissi di 1 millisecondo e lettura sempre all'indietro, cioè i valori a cui si fermano gli inviluppi di `stream6`. Le durate delle due parti sommate danno gli 88,3 secondi di `stream25`, che conserva lo stream intero.

La tabella riassume i dati che definiscono ciascuno stream del brano. Il numero di grani è quello che il motore, alla versione che il repository del brano fissa, produce con il seme dichiarato.

| Stream | Campione | Onset (s) | Durata (s) | Grano | Voci | Grani |
|---|---|---:|---:|---:|---:|---:|
| `stream2` | 001-41 | 0,0 | 178,5 | 1–9 ms | 1 | 304 042 |
| `stream3` | 001-47 | 0,2 | 249,2 | 0,8–8,4 ms | 4 | 1 499 017 |
| `stream9` | 001-47 | 11,1 | 249,2 | 0,4–11 ms | 2 | 1 524 526 |
| `stream5` | 001-18 | 43,8 | 81,5 | 1,1–4,1 ms | 1 | 112 093 |
| `stream6` | 001-3 | 56,7 | 55,4 | 1–5 ms | 1 | 170 570 |
| `stream10` | 001-41 | 107,0 | 146,2 | 1–8 ms | 4 | 633 356 |
| `stream7` | 001-65 | 112,0 | 26,4 | 1–18 ms | 1 | 34 053 |
| `stream6-2` | 001-3 | 116,9 | 33,0 | 1 ms | 1 | 131 601 |
| `stream8` | 001-3 | 146,0 | 131,8 | 1–11 ms | 1 | 190 663 |
| `stream24` | 016 | 278,6 | 87,4 | 0,1 ms | 4 | 2 727 140 |
| `stream21` | 004 | 341,5 | 94,1 | 1–19 ms | 1 | 22 201 |
| `stream22` | 011 | 342,2 | 129,2 | 1–3 s | 1 | 2 296 |
| `stream25` | 001-3 | 414,1 | 88,3 | 1–5 ms | 1 | 302 955 |
| `stream27` | 001-47 | 415,0 | 151,9 | 0,4–9,2 ms | 2 | 1 452 100 |
| `stream23` | 007 | 424,1 | 152,9 | 3 s | 4 | 12 428 |
| `stream26` | 001-47 | 440,0 | 141,0 | 6 ms | 4 | 376 309 |

In totale il brano ha 9 495 350 grani, circa 9,5 milioni, e più del 60% sta in tre soli stream: `stream24`, `stream9` e `stream3`. Il modello di costo del capitolo 8 (circa 34 microsecondi per grano e 1,4 millisecondi per secondo di uscita, a un processo solo) prevede per il rendering poco più di cinque minuti: è una stima, non una misura.

<!-- TODO(giulio): descrivere la forma. Il master mostra due gruppi di stream (ingressi a 0, 0,2, 11, 44, 57, 107, 112, 117 e 146 s; poi da 279 a 440 s), ma non dice perché: perché il secondo gruppo comincia con il solo stream24 e riprende `stream6`, `stream3` e `stream9` fra 414 e 440 s; quale direzione prende il brano. Il CONTEXT.md di mare-nostrum chiama «drammaturgia» il ritmo fra ridondanza e novità e la rimanda a una fase successiva: qui si può dire a che punto è. -->

### Due vocabolari

I nove stream del primo gruppo e le tre riprese del secondo, dodici in tutto, sono parenti, scritti con lo stesso vocabolario. Il fattore di riempimento vale 4 in undici di essi, quindi in ogni istante circa quattro grani per voce si sovrappongono; in `stream10` vale 2. Le durate dei grani stanno per lo più fra uno e dieci millisecondi, e in dieci stream variano nel tempo con inviluppi. Il puntatore avanza a un decimo della velocità reale (`speed_ratio: 0.1`) o meno, con un'unica salita a 0,35 in `stream8`, in un anello normalizzato, con uno scarto di lettura quasi sempre piccolo (soltanto in `stream8` arriva a 0,4). Il verso di lettura si inverte più volte lungo lo stream in dieci stream su dodici, con un inviluppo sul parametro `read_direction` di cui si è visto il meccanismo nel capitolo 5; `stream6-2` legge sempre all'indietro e `stream10` sempre in avanti. Il rapporto di altezza è 0,2 in sette stream (più di due ottave sotto, con una banda di variazione di 0,05), 0,5 in due e 1 in tre; in `stream2` sale a 0,4 nell'ultimo quinto. Il pan occupa in tutti una banda di 360 gradi, l'intero cerchio del capitolo 5, e per questo il campo sonoro non ha una direzione privilegiata.

Quattro stream escono da questo vocabolario, ciascuno in una direzione. `stream24` scende sotto: grani di 0,1 millisecondi, circa cinque campioni a 48 kHz, con un fattore di riempimento fra 0,6 e 0,9 (quindi in media senza sovrapposizione), un rapporto di altezza di 8 e quattro voci. La finestra è `all`, cioè tutte le sedici del catalogo, e il gate di probabilità al 40% (capitolo 5) decide per ogni grano se le bande di variazione e il sorteggio della finestra valgono. Da solo emette 2,7 milioni di grani e arriva a oltre 35 000 al secondo, la densità più alta del brano.

`stream22` e `stream23` salgono sopra: grani da 1 a 3 secondi, cioè da dieci a trenta volte il limite di 100 ms con cui Roads definisce il grano [@Roads2001, p. 86]. A quella scala un grano è un frammento della registrazione e non una particella, e i grani sono pochi (2 296 e 12 428), anche se si sovrappongono fino a 102 e a 615. La densità non è più fissata dal fattore di riempimento ma dichiarata, da 3 a 33 grani al secondo in `stream22` e da 2,5 a 53 in `stream23`, e la finestra è una lista di quattro, sorteggiata per ogni grano. `stream23`, che entra al secondo 424, è il coro di cui parla la sezione sulla poetica: ha quattro voci, una banda di volume di 20 dB e il gate al 70%.

`stream21` resta alla scala dei millisecondi, ma ha un fattore di riempimento di 0,8 e una banda di pan di 40 gradi invece di 360. La finestra passa da Hann a `rexpodec` dal 65% dello stream in poi: è una transizione (capitolo 5), che fra i dodici stream della famiglia ha soltanto `stream3`. Dichiara anche un accordo, `sus4`, ma ha una voce sola, e con una voce il blocco `voices` non cambia nulla: l'accordo non suona.

### Il processo e la riproducibilità

Il brano è stato scritto in PGE-ui, l'editor grafico del motore, in cui ogni stream è una clip su una timeline. La disposizione nel tempo, che a `versions` mancava, qui si fa spostando le clip. Il primo salvataggio che si conserva è del 21 agosto 2026: un progetto di nome `prova`, nel repository del motore, con nove stream e 322 secondi. Il 4 settembre lo stesso file, identico, entra nel repository del brano. Otto di quei nove stream sono ancora nel brano, e formano tutto il primo gruppo di oggi tranne `stream6-2`. Il secondo gruppo compare nei salvataggi del 22 ottobre, e in quel giorno il brano prende la forma attuale:

| Master | Stream | Durata dichiarata |
|---|---:|---:|
| 8 ottobre, diviso in file | 10 | 322 s |
| 22 ottobre, ore 2:08 | 24 | 999 s |
| 22 ottobre, ore 2:13 | 15 | 655 s |
| 22 ottobre, ore 23:41 | 16 | 591 s |

Le ultime tre righe sono salvataggi di PGE-ui, all'ora italiana; dei dieci stream dell'8 ottobre due erano in silenzio. In quello delle 2:08 il brano è lungo il triplo di prima. In coda, quando tutto il resto è finito da due minuti e mezzo, ci sono nove stream su nove campioni diversi, e otto hanno ancora i valori che l'editor assegna quando si trascina un campione sulla timeline: grani di 50 millisecondi, fattore di riempimento 2, lettura a velocità normale. A leggerli così, sembrano prove dei materiali. Quattro di quei campioni sono anche, già lavorati, in `stream21`, `stream22`, `stream23` e `stream24`, cioè nel secondo gruppo. Cinque minuti dopo i nove stream in coda non ci sono più.

Nel salvataggio della sera è cambiata la disposizione. Il coro, `stream23`, viene anticipato di 142 secondi e dura 153 secondi invece di 79. `stream6` viene tagliato in due: `stream6-2` è il nome che PGE-ui dà alla coda di uno stream tagliato, e la coda è stata poi allontanata di quasi cinque secondi. Prima il coro cominciava quando le tre riprese erano alla fine, ora si sovrappone a tutte e tre.

<!-- TODO(giulio): che cosa cambia nel comporre con PGE-ui, rispetto a scrivere lo YAML a mano o a lavorare nel laboratorio? E due conferme sul 22 ottobre: i nove stream in coda al salvataggio delle 2:08 erano prove dei campioni? Che cosa hai sentito, quella sera, per anticipare il coro e tagliare `stream6`? -->

Due aspetti del lavoro mostrano le scelte del sistema alla prova. Il primo è la riproducibilità. Il seme 1441 sta nel master e vale per tutto il brano, e la realizzazione di ciascuno stream dipende, come nel capitolo 3, dal seme, dall'identificativo dello stream e dal componente stocastico. Lo stream importato ha l'identificativo del nome del suo file, e di qui una conseguenza non ovvia: *rinominare il file cambia il suono*. Un file `risacca.yml` è lo stream `risacca` nel brano e nel laboratorio, e se si rinominasse `stream2.yml` la sua realizzazione sarebbe un'altra. L'autore ha scelto di legare l'identificativo al nome del file perché lo stream suoni uguale nel brano e quando lo si apre da solo nel laboratorio. Lo si verifica su `stream6`: duplicato con un altro identificativo ha un'altra realizzazione, lo stesso materiale con un altro sorteggio. Per avere gli stessi grani, spostati nel tempo, i due stream devono dichiarare lo stesso gruppo (`rng_group`, capitolo 4). Prima del seme dichiarato ogni rendering era una realizzazione diversa: con il seme il brano è riproducibile, ma è diverso da tutti i rendering ascoltati prima, e va riascoltato prima di considerarlo valido. La cache per stream (capitolo 8) vede il seme del master: dopo un cambio di seme si rifanno da soli tutti gli stem.

Il secondo è la divisione del lavoro fra i file, che il repository fa rispettare con un test. Il master tiene il piazzamento (onset, silenziamento, solo), e il file dello stream tiene il suono: spostare uno stream nel tempo o zittirlo si fa nel master, cambiarne il suono si fa nel file. Un file nella cartella degli stream che il master non nomina è un errore del test, perché non suonerebbe da nessuna parte, e lo è anche uno stream scritto dentro il master. L'editor grafico segue la divisione quando si modifica uno stream importato: un onset toccato va nel master, un volume toccato nel file. Non la segue quando se ne crea uno nuovo da un campione, che finisce scritto per intero nel master. È successo il 22 ottobre con `stream21`, `stream22`, `stream23` e `stream24`. I test del brano sono falliti fino al 25, quando i quattro stream sono stati spostati ciascuno nel proprio file, e ora tutte e sedici le voci del master sono `file:`.

Lo stesso stream si può tenere aperto nel laboratorio, per lavorare sul suono, e in PGE-ui, per sentirlo nel brano. Prima di scrivere, ciascuno dei due controlla che il file sul disco sia ancora quello che ha letto. Se è cambiato lo rilegge, e se c'è lavoro da perdere chiede. Anche il motore è lo stesso: una riga nel repository del brano (`.envrc`) indica a PGE-ui la versione che il brano fissa, quella con cui lo si rende da riga di comando. Sulla clip di ogni stream si vede se lo stem è aggiornato, vecchio o mai reso, e con la cache ogni rendering rifà soltanto ciò che è cambiato.

## Il brano e i limiti dello strumento

Il brano è fatto di nove campioni, due vocabolari di stream, una disposizione nel tempo in due gruppi e un seme, e va eseguito da otto altoparlanti con la decodifica al concerto. Mostra anche dove lo strumento arriva al suo limite, e sono tre punti. Il primo è lo spazio: il pan di 360 gradi è scritto per una coppia stereo, perché i tre renderer sono stereofonici. Il grano porta soltanto un angolo e non vincola il numero di canali, ma il passaggio a otto altoparlanti (capitolo 12) richiede un formato a tre canali che i renderer non scrivono. Il secondo è il coro: uno stream attinge a un solo file sorgente e la granulazione ha un solo livello, e a grani lunghi il frammento si riconosce come registrazione. Il terzo è il materiale: lo strumento governa il suono per posizione di lettura e non per contenuto. Le conclusioni li riprendono e ne fanno la direzione del lavoro.

<!-- TODO(giulio): aggiungere, se vuoi, un ascolto guidato o una MAP di un passaggio del brano. Una MAP dell'intero brano non è praticabile: sono 9,5 milioni di grani su sedici stream. Una pagina breve di MAP, su un passaggio a scelta, lo è, ma serve il corpus audio, che non sta nel repository. -->
