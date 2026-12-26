# Di Scipio e Tisato 1993: sintesi granulare con puntatore caotico

Agostino Di Scipio e Graziano Tisato, «Granular Synthesis with Interactive Computer Music System», *Atti del X Colloquio di Informatica Musicale* (CIM), 1993, pp. 159-165.

**Come leggere questi appunti.** Ci sono tutte le equazioni dell'articolo, che nell'originale non sono numerate. I riquadri **Passaggio** e **Nota** e i grafici sono miei; la sezione 8 riguarda la tesi. Conviene leggere prima [May 1976](may1976.md), che l'articolo cita come introduzione.

## L'articolo in breve

Un grano si ottiene leggendo un frammento di un file sonoro. Chi decide **da dove leggere**? Nel sistema ICMS di Padova può deciderlo un'equazione caotica: a ogni grano si fa un passo dell'equazione, e il risultato diventa il punto di lettura.

Se il file contiene un suono campionato, è granulazione. Se contiene una sinusoide che sale di frequenza, scegliere il punto vuol dire scegliere l'altezza, ed è sintesi granulare. Il programma è lo stesso.

Nel brano *zeitwerk (l'orizzonte delle cose)* (1992) il file contiene soltanto otto grani sinusoidali. Tutta la musica nasce da come vengono ripetuti e sovrapposti.

## 1. Il problema: la struttura di controllo

(pp. 159-160) La sintesi granulare pone due problemi legati fra loro:

1. algoritmi di segnale poco costosi, perché i grani sono tantissimi;
2. una **struttura di controllo** che decida i parametri di ciascuno.

Più alta è la densità, più conta il secondo. Il suo compito è descrivere **come i grani si sovrappongono e si ripetono nel tempo**.

Il segnale complessivo è una somma di grani, ognuno con ampiezza e frequenza proprie:

$$s(t) = \sum_{n,k} a_{n,k} g(t + kt) e^{jn\omega t}$$

$$e^{j\omega t} = \cos\omega t + j\sin\omega t$$

| Simbolo | Significato |
|---|---|
| $g$ | l'inviluppo del grano |
| $n$ | l'indice di frequenza |
| $k$ | l'indice di posizione nel tempo |
| $a_{n,k}$ | l'ampiezza del grano in quella casella tempo-frequenza |

> **Nota.** La formula è trascritta com'è stampata. In $g(t + kt)$ la seconda $t$ dovrebbe essere un passo temporale fisso, per esempio $g(t + k\tau)$: altrimenti l'argomento sarebbe $(1+k)t$, che dilata il grano invece di spostarlo.

Far emergere una coerenza globale da molti dettagli parziali è, per gli autori, un problema compositivo *tout court*. Per questo la sintesi granulare è insieme un modello dei materiali e un modello della composizione.

## 2. Tre passi per ogni grano

(pp. 160-161)

1. si calcola un puntatore al file sorgente;
2. si leggono $n$ campioni;
3. li si elabora, si applica l'inviluppo e si scrivono nel file di uscita. Poi si torna al passo 1.

L'idea tecnica è che **la sintesi granulare è un caso particolare dell'elaborazione granulare**:

| File sorgente | Che cosa sceglie il puntatore | Risultato |
|---|---|---|
| una sinusoide che sale di frequenza | l'altezza del grano | sintesi granulare |
| un suono campionato | il frammento di suono | elaborazione granulare |

Se la frequenza sale linearmente, la banda di ogni grano è costante; se sale esponenzialmente, si allarga verso l'acuto. Gli autori considerano il secondo caso più vicino alla percezione.

Con questa riduzione il calcolo è leggero e la stessa strategia di controllo si può provare su file diversi.

## 3. Il puntatore e le equazioni

(pp. 161-162) Il menu di ICMS offre sette modi di muovere il puntatore (figura 1 dell'articolo):

| Opzione | Movimento |
|---|---|
| 1. Passo costante o variabile | lineare: *time-stretching* e compressione temporale |
| 2. Moto browniano | casuale, rumore $1/f^2$ |
| 3. Distribuzione gaussiana | casuale |
| 4-7. Equazioni alle differenze | deterministico, da periodico a caotico |

Le quattro equazioni:

$$\text{DISCUBIC:} \quad x_n = (1-a)x_{n-1} + ax_{n-1}^3$$

$$\text{LOGISTIC:} \quad x_n = ax_{n-1}(1 - x_{n-1})$$

$$\text{VERHLUST:} \quad x_n = (1+a)x_{n-1} - ax_{n-1}^2$$

$$\text{MAY:} \quad x_n = 1 - ax_{n-1}^2$$

«Verhlust» è scritto così nel menu: è il nome di Verhulst.

![Diagrammi di biforcazione delle quattro equazioni](figure/discipio-tisato1993/quattro-equazioni.png)

**Disegno mio, non nell'articolo.** In DISCUBIC si vede un solo ramo fra $a = 3$ e circa 3,36: partendo da $-x_0$ si ottiene quello simmetrico.

> **Passaggio: tre delle quattro sono la stessa mappa.** VERHLUST e MAY sono la logistica con la variabile riscalata. Chiamando $r$ il parametro della logistica e $y$ la sua variabile:
>
> | Equazione | Parametro | Variabile |
> |---|---|---|
> | VERHLUST | $a = r - 1$ | $x = \frac{r}{r-1}y$ |
> | MAY | $a = \frac{r(r-2)}{4}$ | $x = \frac{y - 1/2}{r/4 - 1/2}$ |
>
> L'ho controllato numericamente con $r = 3{,}8$. Con i parametri corrispondenti l'ordine e il caos sono gli stessi, e una volta riscalata la $x$ sull'intervallo del file la differenza è solo nella taratura. L'unica diversa per struttura è DISCUBIC, che è simmetrica rispetto allo zero.

**Che cosa sceglie chi usa il programma:**

- il coefficiente $a$, che decide il comportamento globale;
- la condizione iniziale $x_0$: valori poco diversi danno sequenze diverse con lo stesso andamento complessivo;
- un eventuale **valore finale** di $a$: il coefficiente varia linearmente durante il suono, e il puntatore attraversa regioni diverse del diagramma di biforcazione.

Il valore $x_n$ viene riscalato e usato come puntatore, oppure come valore di un altro parametro di sintesi. La regolarità o il caos dell'equazione si proiettano così nella sequenza dei grani. Le combinazioni migliori si trovano sperimentando.

## 4. I parametri della figura 2

(pp. 162-163) La figura 2 mostra un esempio completo con l'equazione logistica. Due valori sulla stessa riga sono l'inizio e la fine di una variazione: è una ***tendency mask***, cioè un intervallo che si muove nel tempo e dentro il quale si sorteggia con distribuzione gaussiana.

| Parametro | Inizio | Fine |
|---|---|---|
| limite inferiore nel file | 0 ms | 0 ms |
| limite superiore nel file | 5000 ms | 15000 ms |
| periodo minimo di modulazione del grano | 10 ms | 10 ms |
| periodo massimo di modulazione del grano | 40 ms | 70 ms |
| ritardo minimo fra i grani | 0 ms | 5 ms |
| ritardo massimo fra i grani | 10 ms | 30 ms |
| riscalamento minimo di ampiezza | 0,1 | 0,5 |
| riscalamento massimo di ampiezza | 1,0 | 1,7 |
| numero di iterazioni | 10000 | |
| esponente della funzione cosinusoidale | 4 | |
| parametro di controllo dell'equazione | 3,747 | 3,789 |
| valore $x_0$ | 0,1 | |

Leggo il «periodo di modulazione del grano» come la durata del grano (*grain duration* nel testo).

> **Passaggio: perché proprio da 3,747 a 3,789?** L'articolo non lo spiega. Nel diagramma, quel tratto comincia poco dopo una finestra di periodo 5, che va da circa 3,738 a 3,745. All'inizio l'orbita ripete quasi un giro di cinque valori, poi se ne allontana. Intorno a 3,774 attraversa anche una stretta finestra di periodo 7.

![La regione del diagramma usata nell'esempio](figure/discipio-tisato1993/regione.png)

**Disegno mio con i valori della figura 2.** In basso si vedono i primi giri da cinque grani, che dopo una cinquantina di passi si rompono.

Quattro interruttori modificano il singolo grano: lettura al contrario, aggiunta di un offset di ampiezza, inversione di fase, ripetizione del grano. Quando sono attivi agiscono solo se un generatore casuale supera 0,5, cioè su circa metà dei grani. Ne risultano micro-modulazioni e un carattere di «turbolenza»; nello spettro le righe si allargano in bande, che possono comportarsi come formanti.

### L'inviluppo del grano

$$s(t) = 1 - \lvert\cos\omega t\rvert^p$$

![L'inviluppo per quattro valori di p](figure/discipio-tisato1993/inviluppo.png)

**Disegno mio**, con mezzo periodo del coseno per grano. Con $p$ piccolo il grano ha una punta al centro; con $p$ grande resta quasi sempre al massimo, e attacco e chiusura si accorciano. L'esempio della figura 2 usa $p = 4$.

## 5. I processi ricorsivi

(pp. 163-164) I nuovi campioni si mescolano a quelli già scritti, quindi si possono stratificare molti flussi. Si ottengono densità altissime e un suono continuo, che conserva però ruvidità. Con troppe sovrapposizioni il suono si degrada in modo irreversibile.

Si può anche **granulare un suono già granulato**. Se l'equazione arriva a un punto stabile, i grani si accumulano attorno a certi istanti. L'orecchio sente curve di ampiezza «spontanee», coerenti ma frammentate, che nessuno ha disegnato.

## 6. *zeitwerk (l'orizzonte delle cose)*

(pp. 164-165) Il brano (1992) è costruito con quel processo di accumulo, senza generatori d'inviluppo d'ampiezza per i gesti. Le durate dei grani crescono fino a 0,2 s.

Il materiale di partenza delle quattro sezioni è un solo file con otto grani sinusoidali:

$$48,\ 105,\ 232,\ 511,\ 1124,\ 2473,\ 5442,\ 11972 \ \text{Hz}$$

> **Passaggio: la regola delle frequenze.** Ognuna è circa 2,2 volte la precedente. Sono equidistanti in scala logaritmica, a poco più di un'ottava l'una dall'altra.

Le sezioni hanno timbri radicalmente diversi pur avendo le stesse otto frequenze, perché cambia il modo in cui i grani si susseguono. La struttura formantica, sempre presente, resta per chi ascolta a un livello subliminale. Alcune tessiture ricordano fenomeni naturali.

**L'orizzonte temporale.** Ogni sezione nasce da un processo quasi deterministico e dura finché produce timbri e gesti nuovi. Quando il materiale non sembra più evolvere, la sezione finisce. Le condizioni iniziali sono quasi identiche, gli sviluppi diversi. Il punto d'arresto non è una meta fissata prima e non si può prevedere.

## 7. Conclusioni degli autori

(p. 165) Restano da automatizzare le operazioni fatte a mano: rielaborare i flussi e stratificarne un numero arbitrario. Si può pensare a una sintesi per regole, in cui una regola avvia molte operazioni. Sarebbe un passo verso l'astratto per un modo di comporre legato, per definizione, al livello dei materiali.

## 8. Appunti per la tesi (non degli autori)

**È il precedente più diretto** fra i testi letti finora. Indicizzare un file sonoro con una mappa caotica, e muoverne il parametro durante il suono, si faceva a Padova nel 1993.

*zeitwerk* si avvicina ancora di più all'idea del dizionario: otto unità sonore distinte, ordinate per frequenza, in un solo file. L'articolo però non dice che in quel brano fossero le equazioni a scegliere fra le otto, né come fossero disposte nel file. Racconta l'uso delle equazioni nella rielaborazione dei flussi.

| | Di Scipio e Tisato 1993 | Il tuo lavoro |
|---|---|---|
| Che cosa si indicizza | un intervallo continuo del file | unità segmentate |
| Ordine nel file | quello del suono registrato, o di una frequenza che sale | da descrittori calcolati (centroide, energia) |
| Valori vicini della mappa | istanti vicini nel tempo | unità **simili all'ascolto** |

L'ultima riga è l'argomento più forte per il dizionario. Se l'ordine è percettivo, la struttura della mappa (punti, bande, cicli) può diventare una struttura che si sente. È un'ipotesi da verificare con l'ascolto.

**La figura 2 in PGE.** In PGE `position` è una frazione del file, e `t` sono i secondi dall'inizio. Con un file di 20 s e un limite che va da 5 a 15 s:

```yaml
duration: 30
maps:
  m1: {type: logistic, r: [[0, 3.747], [30, 3.789]], x0: 0.1, transient: 0}
grain: {duration: 0.04, iot: 0.02}
pointer:
  position: ((5 + t/3)*m1/20)
```

È una versione semplificata: durata e ritardo sono fissi, senza *tendency mask*. La mappa `cubic` di PGE corrisponde a DISCUBIC con `r` uguale ad $a - 1$, a parte un segno che si alterna a ogni passo e la scala: $x = \sqrt{(a-1)/a}\; y$, dove $y$ è il valore di `cubic`.

**Otto unità.** Ho messo le otto sinusoidi di *zeitwerk* in un file, 0,2 s ciascuna, e ho usato `position: (floor(8*m1)/8)` con un grano ogni 0,1 s per 30 secondi. Le unità sono numerate da 0 a 7:

| Mappa | Prime unità scelte | Unità mai lette |
|---|---|---|
| logistica, `r: 3.5` | 6, 4, 6, 3, 6, 4, 6, 3 | 0, 1, 2, 5, 7 |
| logistica, `r: 3.8` | 3, 7, 2, 6, 5, 6, 4, 7 | 0 |

Con `r: 3.8` l'unità 7 è scelta 67 volte e l'unità 1 solo 27. **La mappa non visita il dizionario in modo uniforme**, quindi la posizione di un'unità nell'ordine decide anche quanto spesso si sente.

Prove fatte su `main` di PGE (commit `ace4ce8`). Ho controllato le posizioni dei grani, non ho ascoltato il risultato.

## 9. Domande di ripasso

1. Perché la sintesi granulare è un caso particolare dell'elaborazione granulare?
2. Che cosa succede al puntatore se $a$ varia durante il suono?
3. Perché LOGISTIC, VERHLUST e MAY sono di fatto la stessa mappa?
4. Da dove vengono le curve d'ampiezza «spontanee»?
5. Che cosa distingue le quattro sezioni di *zeitwerk*, se le frequenze sono le stesse?

<details>
<summary>Risposte</summary>

1. Basta mettere nel file una sinusoide che sale: il punto di lettura diventa la frequenza del grano.
2. Attraversa regioni diverse del diagramma di biforcazione, alternando regolarità e caos.
3. Si passa dall'una all'altra riscalando variabile e parametro; cicli e caos si corrispondono.
4. Dall'accumulo di grani attorno a certi istanti, quando l'equazione arriva a punti stabili.
5. Il modo in cui i grani si susseguono e si sovrappongono, cioè la struttura nel micro-tempo.

</details>

## 10. Riferimenti citati dagli autori utili per proseguire

- A. Di Scipio, «Composition by Exploration of Non-linear Dynamical Systems», *Proc. ICMC 1990*. È già nella tua biblioteca.
- B. Truax, «Chaotic Non-linear Systems and Digital Synthesis», *Proc. ICMC 1990*: [riassunto](truax1990.md).
- A. Di Scipio, «Caos deterministico, composizione e sintesi del suono», *Atti del IX CIM*, 1991.
- M. Hamman, «Mapping Complex Systems Using Granular Synthesis», *Proc. ICMC 1991*.
