# La memoria fra i grani: le mappe caotiche

Nei capitoli precedenti ogni grano è deciso dalla traiettoria dei parametri e dal caso, e lo scarto che il caso gli assegna non dipende da quello del grano prima. Questo capitolo tratta le mappe caotiche, che mettono una memoria fra un grano e il successivo. Una mappa caotica è una regola che calcola ogni valore dal precedente: dichiarata in uno stream, può decidere per esempio quanto manca al grano successivo, oppure da quale punto della sorgente il grano legge. Il capitolo comincia dal problema che risolvono e da chi lo ha affrontato prima, passa al modo in cui uno stream le dichiara e le legge, e arriva all'obiezione più seria, cioè che il caso dia già lo stesso risultato. Il nome si scrive sempre per intero, perché la MAP, in maiuscolo, è un'altra cosa: l'immagine del rendering, descritta nel capitolo 9.

Il motore è quello del capitolo 3, al commit `ace4ce8`. Le mappe caotiche sono successive alla versione 9.1.0 e non sono ancora in una versione rilasciata. <!-- TODO(giulio): in quale release escono le mappe caotiche? Quando c'è, questa frase la nomina. --> I numeri sul comportamento del motore sono controllati, uno per uno, da uno script, `verifica_mappe.py`, che esegue anche i listati e sta in `esempi/mappe-caotiche/`.

## Grani senza memoria

Un parametro di PGE, fino alla 9.1.0, è una traiettoria più uno scarto (capitolo 5). La traiettoria la scrive chi compone, e vale per tutti i grani. Lo scarto è estratto a caso, un grano alla volta, e nessuna estrazione guarda quella di prima: se un grano ha letto molto più avanti della testina, il successivo non ha per questo né più né meno probabilità di leggere avanti a sua volta.

Lo si può misurare su uno stream con densità 20 che legge un campione di 4 secondi. Senza deviazione, la posizione di ogni grano sta esattamente sulla retta percorsa dalla testina: ogni grano legge un po' più avanti del precedente, di una quantità nota in partenza. Con una banda sulla posizione (`offset_range: 0.1`) e la griglia asincrona (`distribution: 1`) i grani si staccano dalla retta, e in 600 secondi se ne contano 11 989. L'autocorrelazione, cioè la correlazione fra ogni valore e quello che lo segue, si avvicina a 1 se a un valore alto ne segue di solito uno alto, a $-1$ se ne segue uno basso, a 0 se fra i due non c'è una proporzione. Per gli scarti di posizione vale $-0{,}008$, per le attese fra un grano e l'altro $-0{,}006$. Fra un grano e il successivo non c'è memoria. Lo garantisce il modo in cui i valori sono estratti, uno indipendentemente dall'altro, e la misura lo conferma.

A chi compone manca così una specie di istruzione. Si può chiedere una nuvola più larga o più stretta, una griglia più regolare o meno regolare, e si può farle cambiare nel tempo. Non si può chiedere che dopo un'attesa lunga ne venga una corta, o che la lettura torni ogni quattro grani in un punto già visitato. Sono relazioni fra un grano e l'altro, e nel linguaggio non c'era un posto dove scriverle. `distribution` non lo è: porta la griglia dal metronomo al disordine, ma anche a metà strada ogni attesa è estratta per conto suo. Si potrebbero scrivere i valori uno per uno, con un inviluppo a gradini, ma è la specifica grano per grano che l'introduzione ha indicato come intrattabile.

Una mappa caotica scrive una relazione del genere con una formula, che dal valore di un grano ricava quello del grano dopo. Nello stream si dichiarano la formula e un parametro, $r$, che sposta il risultato dalla ripetizione al disordine. Se per esempio le attese fra i grani seguono la mappa logistica, descritta fra poco, con $r = 3{,}9$ e valori scritti fra 20 e 200 millisecondi, dopo ogni attesa più lunga di 180 ms ne viene una più corta di 90. In 20 secondi succede 42 volte su 42. Nello stream non lo dice nessuna riga: è una conseguenza della formula.

Le ho volute perché mi interessavano i comportamenti emergenti del caos organizzato, e perché cercavo metodi nuovi per guidare la posizione di lettura nel buffer e la generazione degli onset dei grani. Le due chiavi nate con le mappe caotiche, `pointer.position` e `grain.iot`, agiscono proprio lì e sono descritte più avanti.

<!-- TODO(giulio): c'è un legame con il tuo repository del 28 gennaio 2025 su Di Scipio 1990 (`composition_by_exploration_of_nonlinear_dynamic_systems`), di quasi undici mesi precedente a PGE? Se c'è, si aggiunge qui. -->

## I precedenti

### La mappa logistica

La mappa caotica più nota viene dall'ecologia. Una popolazione cresce quando è piccola e diminuisce quando è troppo grande, e il numero di individui di una generazione dipende da quello della generazione prima. Se $x_n$ è la popolazione alla generazione $n$, scritta come frazione fra 0 e 1, la generazione seguente è proporzionale sia a $x_n$ sia allo spazio che resta, $1 - x_n$:

$$ x_{n+1} = r\,x_n\,(1 - x_n) $$

Robert May mostra nel 1976 che questa formula, forse la più semplice fra quelle non lineari, ha comportamenti molto diversi secondo il valore di $r$ [@May1976, pp. 459-460]. Per $r$ fra 1 e 3 la popolazione si assesta sempre sullo stesso valore, da qualunque punto parta [@May1976, p. 460]. Oltre 3 quel valore non è più stabile e il sistema oscilla fra due valori, poi fra quattro, otto, sedici, a intervalli di $r$ sempre più stretti, che si accumulano a circa 3,57. Più in là esistono successioni che non si ripetono mai, per quanto a lungo le si calcoli [@May1976, p. 461]. La figura mostra un caso per ciascuno di questi comportamenti. In mezzo al disordine tornano però piccoli intervalli di $r$ in cui il sistema è di nuovo ciclico: fra 3,8284 e 3,8415, per esempio, ripete tre valori [@May1976, p. 464]. Niente di tutto questo è casuale: con lo stesso $r$ e la stessa partenza la successione è sempre la stessa. È il senso dell'espressione *caos deterministico*.

![La mappa logistica a quattro valori di $r$, quaranta passi ciascuno. A 2,9 il valore è uno solo, a 3,2 si alternano due valori, a 3,5 se ne ripetono quattro. A 3,9 non c'è più un ciclo, ma si riconosce un'abitudine: dopo un valore vicino a 1 ne viene sempre uno vicino a 0.](docs/images/mappa_logistica_r.pdf){width=100%}

### Dalla mappa caotica al grano

Alla granulazione l'idea arriva nel 1990, alla conferenza ICMC di Glasgow, per due strade indipendenti [@DiScipio2001, p. 249]. Agostino Di Scipio presenta un gruppo di lavori; in uno di questi, *event*, l'uscita di un sistema non lineare indica un indirizzo nella memoria dei campioni, e il campione indicato è il primo del grano successivo [@DiScipio1990icmc, sezione «Small-scale applications»]. L'anno dopo ne spiega il motivo, ed è il problema da cui è partita questa tesi. La quantità di dati, scrive, «i parametri relativi a migliaia di grani sonori», «è tale da richiedere approcci di tipo statistico», e la necessità di ideare nel dettaglio eventi complessi, con mezzi efficaci, «ha suggerito l'impiego di sistemi dinamici non-lineari» [@DiScipio1991cim, p. 344]. Quando si granula un suono registrato, il valore $x_n$ è riscalato sul numero dei campioni del suono originale, e il campione che ne risulta apre l'$n$-esimo grano. Se il sistema si posa su un punto o su un ciclo, la lettura si sposta di poco e il timbro cambia leggermente; nelle zone caotiche la tessitura diventa «più discontinua e confusa» [@DiScipio1991cim, p. 344].

Barry Truax applica invece la mappa logistica alla frequenza dei grani, sul sistema in tempo reale da cui PGE ha ripreso il lessico: la frequenza di ogni grano è calcolata da quella del precedente, e $r$ è una variabile nelle mani di chi suona [@Truax1990icmc, p. 102]. Truax nota anche a quale scala lavora un controllo del genere. Con grani di 10-50 ms, un passo per grano sta a metà fra il livello microscopico della fase e quello dei parametri compositivi convenzionali [@Truax1990icmc, p. 102].

Il precedente più vicino al puntatore di PGE è del 1993. Nel sistema ICMS di Di Scipio e Tisato un menu offre sette leggi per muovere il puntatore nel file: una lineare, due casuali (moto browniano e distribuzione gaussiana) e quattro equazioni iterate, fra cui la logistica [@DiScipioTisato1993cim, pp. 161-162]. Lo stato dell'equazione, riscalato, diventa la posizione di lettura, e il suo coefficiente può cambiare durante la sintesi, così che il puntatore attraversi regioni ordinate e regioni caotiche [@DiScipioTisato1993cim, pp. 161-162]. Costantino Rizzuti, nel 2006, prende la stessa strada con un proposito più netto. Vuole «evitare l'impiego di generatori di numeri casuali», e affida a una mappa logistica, scritta in un'altra scala, l'ampiezza, la durata e l'istante d'attacco dei grani e le frequenze delle parziali che li compongono [@Rizzuti2006].

Di Scipio, intanto, sposta il caos altrove. Nella sua sintesi per iterazione funzionale non ci sono grani: ogni *campione* del segnale è il risultato di una funzione, per esempio $\sin(rx)$, applicata $n$ volte di seguito [@DiScipio1999dafx, eq. 1 e 2]. PGE non genera campioni in questo modo, ma ne riprende un'idea per uno dei tre modi in cui una mappa caotica avanza, `iterate`.

Un suo articolo del 2002 dice a che cosa serva una dinamica del genere in un granulatore, e in quale punto metterla. La sintesi granulare, scrive, di per sé «features no dynamics of relevance to a broader systemic view»: appartiene ai metodi additivi, fatti di operazioni lineari. Un comportamento dinamico coerente deve mettercelo chi compone, e il posto è il pannello dei controlli, più che l'operazione di sintesi [@DiScipio2002, pp. 115-116]. In PGE le mappe caotiche stanno lì. Agiscono sullo stream, prima che il grano esista; i renderer ricevono i soliti otto campi e non sanno da dove vengano i valori.

Il paper presentato al CIM descriveva un motore soltanto statistico [@DeMattia2026Cim], nella tradizione di Roads e di Truax 1988, e gli appunti nel repository del paper lo collocano nella famiglia opposta a quella di Di Scipio e di Rizzuti. Con le mappe caotiche il linguaggio contiene tutte e due, e uno stream può usarle insieme.

## Una mappa caotica nello stream

Una mappa caotica si dichiara nello stream, nel blocco `maps:`, con un nome, un tipo e un valore di $r$. Un parametro la legge attraverso un'espressione, il terzo tipo di valore dei capitoli 3 e 4.

```yaml
maps:
  m1: {type: logistic, r: 3.5}
grain:
  iot: (0.020 + 0.180*m1)
```

`grain.iot` è l'attesa fino al grano successivo, l'*inter-onset time* del capitolo 5. Con $r = 3{,}5$ la mappa logistica percorre in ciclo quattro valori, 0,827, 0,501, 0,875 e 0,383, e le attese sono 169, 110, 177 e 89 millisecondi. `m1` sa soltanto fare un passo, e ignora che cosa sia un grano; a portare il suo valore nell'unità del parametro è l'espressione.

Il catalogo ha sei tipi, e un settimo, `custom`, lascia scrivere l'equazione nello YAML.

| Tipo | Passo | $r$ | Valori |
|---|-----------|---|-------|
| `logistic` | $r\,x\,(1-x)$ | 2,5-4 | 0…1 |
| `tent` | $\frac{r}{2}\min(x,\,1-x)$ | 2,5-3,999 | 0…1 |
| `sine` | $\sin(r\,x)$ | 0-4 | $-1$…1 |
| `cubic` | $r\,x\,(1-x^2)$ | 1,5-3 | $-1{,}2$…1,2 |
| `henon` | $1 - r\,x^2 + y$, con $y = 0{,}3$ volte l'$x$ precedente | 0,8-1,4 | $-1{,}3$…1,4 |
| `circle` | parte frazionaria di $x + r - 0{,}3\sin(2\pi x)$ | 0-1 | 0…1 |
| `custom` | scritto nello YAML | libero | dipende dall'equazione |

La colonna di $r$ dà l'intervallo in cui la mappa caotica è interessante e resta nei suoi valori; non è un limite imposto. `henon` è l'unica del catalogo con due variabili, e la seconda si legge come `m1.y`. Il parametro $r$ può essere un inviluppo, e allora lo stream percorre da sinistra a destra uno dei riquadri della figura.

![I sei tipi del catalogo. In ogni riquadro $r$ cresce da sinistra a destra, e sopra ogni $r$ stanno tutti i valori su cui la mappa caotica si posa: un punto solo se il valore è fermo, due o quattro se è un ciclo, una colonna fitta se non si ripete. Nella logistica si vedono gli sdoppiamenti a 3 e a circa 3,45 e, nel caos, le strisce bianche in cui torna un ciclo. La tenda è fitta dall'inizio; il cerchio è ordinato ai lati e disordinato al centro.](docs/images/mappe_biforcazione.pdf){width=100%}

Il minimo e il massimo non sono due chiavi. Sono la forma dell'espressione, $\mathit{min} + (\mathit{max} - \mathit{min})\cdot m_1$, e questo vale per le mappe caotiche che vanno da 0 a 1; sul seno, che va da $-1$ a 1, la stessa fascia di 20-200 ms si scrive `(0.110 + 0.090*m1)`. I due estremi scritti sono i bordi di una scala, e la mappa caotica può usarne una parte sola. Con $r = 3{,}2$ la logistica ha due valori, e di una fascia di 20-200 ms restano due attese, 112 e 164 ms. Con $r = 3{,}8$, su uno stream di 12 secondi, le attese vanno da 53 a 191 ms. La ragione sta nella formula. Il massimo della logistica si ha per $x = 1/2$ e vale $r/4$, qui 0,95; il minimo è il valore che segue il massimo, 0,18. Portati nella fascia, sono 191,00 e 52,49 ms, e per quanto lo stream duri non se ne esce.

## Tre modi di avanzare

Una mappa caotica sa fare un passo, e quando farlo lo decide lo stream. I modi sono tre.

Nel primo, `clock: grain`, che è quello predefinito, il passo si fa ogni volta che nasce un grano. La successione è contata sui grani e non sul tempo: a densità doppia gli stessi valori scorrono in metà tempo. Ogni voce ha il proprio stato e conta i propri grani. È il modo di Truax e di Di Scipio e Tisato, ed è quello che dà la memoria di cui parla il titolo.

Nel secondo il passo è scandito da un orologio. `clock: 8` fa otto passi al secondo, il valore resta fermo per 125 millisecondi e tutti i grani nati in quell'intervallo leggono lo stesso numero. L'orologio può essere un inviluppo: da 2 a 20 passi al secondo in 12 secondi fa 132 passi, il primo di 431 ms e l'ultimo di 50. Una mappa caotica così è una funzione del tempo, uguale per tutte le voci, e la memoria passa da un gradino al successivo invece che da un grano all'altro.

Il terzo, `iterate: 7`, viene da Di Scipio. A ogni grano si riparte dallo stato iniziale `x0` e si fanno sette passi con il valore che $r$ ha in quell'istante. Non resta niente da un grano all'altro, e se $r$ è fermo tutti i grani leggono lo stesso numero. A disegnare la curva è il movimento di $r$, e più iterazioni la rendono più frastagliata. La distanza dall'articolo del 1999 è grande: Di Scipio itera a ogni campione, e la funzione iterata è il suono; PGE itera a ogni grano, la funzione sceglie un parametro, e il suono resta quello del file.

Quando una mappa caotica a `clock: grain` decide `grain.iot` si chiude un anello. L'attesa dipende dallo stato, e lo stato avanza soltanto quando l'attesa è finita. Il ritmo dei passi lo decide così la mappa caotica stessa.

## Che cosa legge la mappa caotica

Un'espressione può stare sul valore base di quasi tutti i parametri del grano. Due chiavi, però, sono nate con le mappe caotiche, e cambiano il modo di pensare lo stream.

La prima è `grain.iot`. Nel capitolo 5 si dichiara la densità, e l'attesa media è il suo inverso. Qui si dichiara l'attesa, e la densità ne consegue: con i quattro valori di $r = 3{,}5$ è di 7,3 grani al secondo in media, e a ogni grano sta fra 5,6 e 11,2. Per questo `grain.iot` prende il posto di `density`, `fill_factor` e `distribution`. Scriverla insieme a una di queste è un errore, perché sarebbero due risposte alla stessa domanda.

La seconda è `pointer.position`, che dice dove leggere invece che a quale velocità spostarsi. Prende il posto di `start` e `speed_ratio`, e va da 0 a 1 della finestra attiva: il loop, se c'è, altrimenti il file intero. In un loop fra 0,4 e 0,9 secondi la posizione 0,5 è a 0,65 s. Un valore fuori da 0-1 rientra dall'altro capo. La mappa caotica sceglie quindi un punto dentro la finestra, e la finestra resta di chi compone, che può muoverla con un inviluppo mentre la lettura vi salta dentro.

Più parametri possono leggere la stessa mappa caotica. Nell'esempio `caos_durata` sono tre.

```yaml
maps:
  m1: {type: logistic, r: [[0, 2.9], [12, 4.0]]}
grain:
  iot: (0.020 + 0.100*m1)
  duration: (0.020 + 0.100*m1)
volume: (-18 + 12*m1)
```

Il passo si fa una volta sola, in testa al giro del grano, e i tre parametri trovano lo stesso valore. Quando l'attesa è lunga il grano è lungo e forte, quando è corta è breve e debole. Con le bande del capitolo 5 questo non si può scrivere, perché ogni parametro pesca dal proprio generatore e i loro scarti non si parlano. Qui la correlazione fra i tre è 1. Per averli indipendenti si fanno leggere loro mappe caotiche di tipo diverso. Le bande restano disponibili sopra l'espressione: `grain.duration_range` aggiunge a ogni durata uno scarto casuale attorno al valore che la mappa caotica le ha dato.

## Le mappe caotiche nella MAP

Di un inviluppo si conosce la curva prima di avere i grani, mentre il valore di un'espressione che legge una mappa caotica esiste soltanto nei grani che l'hanno avuto. Il pannello inferiore della MAP disegna perciò i valori realizzati, a gradini, un gradino per grano della voce 0, e in legenda ne scrive l'escursione vera. Vi aggiunge la curva della mappa caotica, con il suo nome, e, quando c'è `grain.iot`, la densità effettiva.

L'esempio `caos_onset` mette uno accanto all'altro il caso e la mappa logistica. Il primo stream ha 9 grani al secondo e griglia asincrona. Il secondo, che comincia un secondo dopo la fine del primo, ha le attese lette da `(0.020 + 0.180*m1)`, con $r$ che sale da 2,9 a 4 in 12 secondi. I grani sono 104 e 87.

![`caos_onset`: attese casuali a sinistra, attese dalla mappa logistica a destra. Nel piano dei grani i due stream si somigliano, e la differenza è nel pannello in basso. La curva di `m1`, a cui si sovrappone quella dell'attesa (`iot`), è liscia fino a circa 18 secondi, poi si apre in un'alternanza di valori alti e bassi, e verso la fine perde ogni ciclo. In giallo, la densità che ne risulta.](docs/images/caos_onset_map.pdf){width=100%}

Le attese della mappa logistica vanno da 41 a 194 ms e hanno autocorrelazione $-0{,}66$. Quelle casuali danno $+0{,}17$, che su un centinaio di grani è un'oscillazione normale attorno allo zero. La figura mostra anche un ritardo. Con $r$ fermo a 3,2 la logistica alterna 112 e 164 ms; qui, quando $r$ passa per 3,2, due attese successive differiscono di meno di un millisecondo, e la differenza supera i 10 ms soltanto verso 3,36. Il valore era vicinissimo all'equilibrio, e per staccarsene gli servono molti grani. È un altro effetto della memoria: oltre al valore di $r$ in quell'istante conta da dove si arriva.

L'esempio `caos_posizione` applica la mappa logistica al punto di lettura, a densità costante, e riprende una figura di Di Scipio e Tisato: lì $r$ va da 3,747 a 3,789 [@DiScipioTisato1993cim, p. 163], e qui anche.

```yaml
density: 20
maps:
  m1: {type: logistic, r: [[0, 3.747], [12, 3.789]]}
pointer: {position: (m1)}
```

![`caos_posizione`: la mappa logistica sceglie da dove legge ogni grano. A sinistra i grani si dispongono quasi su cinque righe orizzontali, cioè tornano sugli stessi punti del file; poi le righe si disfano e la lettura si sparge, senza mai uscire dalla fascia fra 0,19 e 0,95 del file.](docs/images/caos_posizione_map.pdf){width=100%}

Dei 239 grani, quelli del primo secondo ripassano quasi per gli stessi cinque punti: tolto il primo grano, fra una lettura e quella di cinque grani dopo ci sono al massimo 0,06 volte la durata del file. Il motivo si trova nella tabella di May. Fra 3,7382 e 3,7430 la logistica ha un ciclo di cinque valori o un suo multiplo [@May1976, p. 464], e $r$ parte appena sopra, dove il ciclo non è più stabile ma si riconosce ancora. La lettura se ne stacca e vi ritorna altre due volte nei primi tre secondi. Una banda casuale può far tornare la lettura in un punto già visitato, ma non a distanza fissa di grani.

Nella MAP di `caos_durata` la covarianza si vede già nel piano dei grani. I grani sono 140, e attesa e durata vanno insieme da 26,8 a 118,3 ms.

![`caos_durata`: attesa, durata e volume leggono la stessa mappa logistica. Ogni grano finisce dove comincia il successivo, perché attesa e durata sono uguali. Dopo i 4 secondi si alternano grani lunghi e corti, e i corti sono anche i più deboli. Nel pannello in basso le curve delle tre grandezze e di `m1` coincidono, e se ne distingue una sola.](docs/images/caos_durata_map.pdf){width=100%}

## Caos o caso

Nello stesso articolo in cui applica la mappa logistica ai grani, Truax mette in guardia chi legge:

> «it is not clear that an arbitrary mapping of a non-linear function is inherently more musical than, for instance, a random or stochastic function. The musicality may reside in the musical knowledge of the mapper more than in the source function.» [@Truax1990icmc, pp. 101-102]

Aggiunge che le note di sala possono convincere il pubblico che il risultato valga di più per la tecnica usata, ma che un interesse del genere sembra durare poco [@Truax1990icmc, p. 102]. Di Scipio ha una riserva simile, limitata all'organizzazione macroscopica dei parametri musicali convenzionali: lì il risultato può essere «not really different from other kinds of stochastic distributions», mentre gli sembra efficace alla scala microscopica [@DiScipio1991cim, p. 337]. Il controllo per grano sta fra le due scale, come ha detto Truax, e la domanda vale anche per PGE.

Si può metterla alla prova. Fra una successione caotica e una casuale con gli stessi valori l'unica differenza è l'ordine, e basta togliere l'ordine. Nella stessa cartella delle verifiche, `rimescola.py` legge le attese di uno stream guidato da una mappa caotica, le sorteggia e le riscrive come inviluppo a gradini su `grain.iot`. I due stream hanno gli stessi grani e le stesse attese; nel secondo manca soltanto la memoria. Se all'ascolto non si distinguono, la mappa caotica non porta niente che il caso non dia già.

Il parametro $r$ deve restare fermo. In `caos_onset` si muove, e il sorteggio cancellerebbe anche il percorso dall'ordine al caos, che è un'altra cosa. Per l'ascolto ci sono perciò tre coppie a $r$ fermo, in granulation-studies (`studies/caos_logistica` e `studies/caos_logistica_rimescolata`): 20 secondi, un solo punto di lettura, grani di 50 ms, attese scritte fra 20 e 200 ms.

| $r$ | Grani | Autocorrelazione, mappa logistica | Autocorrelazione, rimescolata |
|---|---|---|---|
| 3,5 | 147 | $-0{,}95$ | $-0{,}03$ |
| 3,57 | 147 | $-0{,}91$ | $-0{,}03$ |
| 3,9 | 159 | $-0{,}51$ | $+0{,}01$ |

La colonna di destra è un sorteggio solo; a $r = 3{,}9$, su mille sorteggi, il valore più lontano da zero è $-0{,}29$. Sparisce anche la regola vista all'inizio del capitolo. Nella successione caotica, dopo un'attesa oltre i 180 ms, la seguente è sempre sotto i 90; in quella rimescolata arriva fino a 195.

L'autocorrelazione ha però un limite. Con $r = 4$, su 5 406 attese, vale $-0{,}01$, quanto il caso, benché ogni attesa sia determinata dalla precedente. La memoria c'è, ma non è una proporzione, e la correlazione non la vede. Si vede nella figura, che mette ogni valore contro il successivo.

![A sinistra di ogni coppia, ogni punto ha in ascissa un valore e in ordinata il valore dopo; a destra, sessanta passi in fila. I punti stanno tutti su una curva, che è la formula: conoscere un valore basta a sapere il successivo. Con valori estratti a caso riempirebbero il quadrato. Hénon ha più rami perché il valore dopo dipende anche dalla seconda variabile.](docs/images/mappe_passi.pdf){width=100%}

Le misure dicono che la memoria c'è e che il sorteggio la toglie. Se si senta, e in quale dei tre casi, lo può dire soltanto l'ascolto delle tre coppie, che è ancora da fare. Fino ad allora la domanda di Truax resta aperta.

<!-- TODO(giulio): fra mappa logistica e rimescolata, che cosa si sente a r 3,5, 3,57 e 3,9? Si distinguono? In quale coppia di più? I file e l'ordine di ascolto sono in granulation-studies, `studies/ascolto/2026-12-25.md`. L'esito va qui, al posto dell'ultima frase. -->

Il confronto riguarda soltanto l'ordine dei valori. Lascia fuori due cose che con le bande di PGE non si possono scrivere: un percorso che va dalla regolarità al disordine passando per i cicli, con un inviluppo solo su $r$, e la covarianza fra parametri. Su queste il sorteggio non dice niente.

## Che cosa resta fuori

Nessuna mappa caotica è finora in *mare-nostrum*, il brano del capitolo 11: gli esempi di queste pagine sono dimostrazioni.

Una mappa caotica dà un valore e non sostituisce il generatore casuale: dentro una banda `_range`, su `speed_ratio` o sui bordi del loop il motore la rifiuta con un errore. Non si può condividere fra due stream, e lo stesso nome in due stream indica due mappe caotiche. Se però tipo, $r$ e stato iniziale coincidono, le due percorrono la stessa successione, perché lo stato iniziale non dipende dal seme. Vale anche per le voci. Partono tutte dallo stesso punto, e quando la mappa caotica decide le attese lo `scatter` del capitolo 6 non sposta niente: in uno stream di prova con tre voci e `scatter: 1`, i 78 onset sono gli stessi per tutte. Voci con partenze diverse, o che si influenzino a vicenda, restano da fare, e così la lettura *dentro* il grano, che è ancora una retta.

La ripetibilità ha un limite dovuto alla macchina. Rick Bidlack avverte che gli arrotondamenti agiscono come piccole perturbazioni sulla traiettoria, e che programmi equivalenti, su processori diversi, danno quasi certamente orbite diverse [@Bidlack1992, p. 46]. Secondo la documentazione di PGE le mappe caotiche fatte di sole somme e prodotti ne sono al riparo, e `sine` e `circle` no (capitolo 3). Per questo gli esempi della tesi usano la logistica.

L'ultima distanza riguarda il modo di lavorare. Le procedure di Di Scipio, nel 1991, giravano in tempo differito su un PC [@DiScipio1991cim, p. 345]. Dieci anni dopo, a proposito della sintesi per iterazione, scrive che i legami fra i parametri si lasciano descrivere soltanto in modo qualitativo e vanno esplorati per prove, e che diventa «crucial» farlo con sistemi interattivi [@DiScipio2001, p. 251]. PGE resta in tempo differito per scelta, e la decisione è motivata nella issue 306 del suo repository. Qui si cambia $r$, si rende di nuovo lo stream e si riascolta: l'esplorazione procede a passi, senza una mano sul controllo mentre il suono scorre. Ogni passo però resta scritto, e lo stesso YAML ridà la stessa successione.
