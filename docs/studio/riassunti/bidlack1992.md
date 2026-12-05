# Bidlack 1992: i sistemi caotici come algoritmi compositivi

Rick Bidlack, «Chaotic Systems as Simple (but Complex) Compositional Algorithms», *Computer Music Journal*, vol. 16, n. 3, autunno 1992, pp. 33-47.

**Come leggere questi appunti.** Ci sono tutte le equazioni dell'articolo, che nell'originale non sono numerate. I riquadri **Passaggio** e **Errore di stampa** sono miei. La sezione 8 riguarda la tesi e non viene da Bidlack. I grafici sono ridisegnati con le equazioni corrette. Conviene leggere prima [May 1976](may1976.md).

## L'articolo in breve

Bidlack usa il caos per generare **note**, non suoni: un sistema caotico sceglie altezza, dinamica, ritmo, strumento. Presenta quattro sistemi, scelti per coprire due distinzioni:

| | Dissipativo (c'è un attrattore) | Conservativo (non c'è) |
|---|---|---|
| **Mappa iterata** (passi discreti) | Hénon, 2 variabili | mappa standard, 2 variabili |
| **Flusso continuo** (equazioni differenziali) | Lorenz, 3 variabili | Hénon-Heiles, 4 variabili |

La tesi dell'articolo: i due tipi danno musiche diverse. Un sistema dissipativo, una volta sull'attrattore, si comporta in modo quasi costante. Uno conservativo cambia zona e tessitura all'improvviso.

Bidlack non considera musica l'uscita di questi sistemi. La considera materiale grezzo con una sua musicalità potenziale, e per questo usa traduzioni in note volutamente neutre.

## 1. Le nozioni di base

(pp. 33-34)

- **Iterazione:** il risultato di un calcolo è l'ingresso del successivo.
- **Orbita:** la successione di valori che ne risulta, per certe condizioni iniziali. Le orbite possibili sono infinite.
- **Spazio delle fasi:** l'area o il volume in cui si muove il sistema, con una dimensione per variabile.
- **Transitorio:** la parte iniziale dell'orbita, prima dell'attrattore.
- **Attrattore:** dove l'orbita finisce. Può essere un punto, un insieme di punti fra cui oscilla (periodico) o una figura frattale (caotico).

**Dissipativo** vuol dire che c'è attrito e si perde energia. Lo spazio delle fasi si contrae, e la contrazione forma l'attrattore. Quasi tutti i fenomeni naturali sulla Terra sono così.

**Conservativo** vuol dire che l'energia resta, come nel moto dei corpi celesti. Non ci sono né transitorio né attrattore. Un'orbita può comunque stare ferma, girare in una zona ristretta o vagare.

## 2. La mappa di Hénon

(pp. 34-37) Dissipativa, discreta, due variabili. Non descrive un fenomeno naturale: nasce come modello semplice di sistema caotico.

$$x_{n+1} = y_n + 1 - Ax_n^2$$

$$y_{n+1} = Bx_n$$

$A$ e $B$ sono costanti positive. Il comportamento si regola soprattutto con $A$; negli esempi $B = 0{,}3$ e si parte da $(0, 0)$.

> **Passaggio: il legame con May.** La $y$ è solo la $x$ del passo prima, moltiplicata per $B$. Sostituendo: $x_{n+1} = 1 - Ax_n^2 + Bx_{n-1}$. È una parabola come la logistica, con in più la memoria di due passi.

| $A$ (con $B = 0{,}3$) | Comportamento |
|---|---|
| basso | un punto solo, poi periodi 2, 4, 8... al crescere di $A$ |
| 1,046 | periodo 8 |
| 1,076 | caos in quattro bande separate |
| 1,302 | finestra periodica: periodo 7 |
| 1,4 | caos continuo su tutto l'attrattore |
| troppo alto | l'orbita scappa all'infinito |

I quattro valori numerici sono quelli delle figure 2 e 3 di Bidlack; ho ricalcolato i periodi e coincidono. Partendo da $(0, 0)$, nel mio calcolo l'orbita resta limitata a 1,42 e scappa a 1,43.

![Quattro orbite della mappa di Hénon](figure/bidlack1992/henon.png)

**Figura 2 di Bidlack, ricalcolata.** Il transitorio è tolto. Nel regime caotico esistono infinite finestre periodiche, quasi tutte strettissime, come in May.

### Dalla mappa alle note

Il modo più diretto è assegnare ogni dimensione a un parametro musicale. Bidlack manda $x$ su quattro ottave centrate sul do centrale. La $y$ diventa un livello di grigio, da interpretare come ritmo, dinamica o timbro.

![Tre orbite tradotte in note](figure/bidlack1992/henon-note.png)

**Figura 3 di Bidlack, ricalcolata.** Le orbite comprendono il transitorio, che si vede bene nei primi passi del caso periodico.

| Attrattore | Come lo descrive Bidlack |
|---|---|
| Periodico | figure oscillanti, simili a un basso albertino o a sequenze minimaliste |
| Caotico a bande | sembra regolare; da vicino c'è variazione dentro la regolarità |
| Caotico pieno | non è casuale: sta per formare un disegno senza arrivarci. L'effetto è un *hoquetus* complesso, senza confini netti fra le voci |

## 3. La mappa standard

(pp. 37-40) Conservativa, discreta, due variabili. Deriva dal modello di un pendolo che riceve spinte periodiche.

$$I_{n+1} = I_n + K\sin\Theta_n$$

$$\Theta_{n+1} = \Theta_n + I_{n+1}$$

Le due variabili si prendono modulo $2\pi$: oltre il bordo si rientra dall'altro lato. Lo spazio delle fasi è quindi la superficie di un toro, che nei grafici si taglia e si stende in un quadrato. Nella seconda equazione c'è $I_{n+1}$, il valore **appena calcolato**.

$K$ è la forza della perturbazione:

- sotto circa 1 le orbite tendono a essere cicliche e restano per sempre in una fascia di $I$;
- sopra circa 1 tendono a essere caotiche e, col tempo, visitano tutti i valori di $I$ da 0 a $2\pi$;
- la soglia è approssimativa, e il punto di partenza conta quanto $K$.

Appena sopra la soglia servono anche 100 000 iterazioni per attraversare tutto l'intervallo. L'orbita resta a lungo in una regione, poi passa abbastanza in fretta a una vicina. Più alto è $K$, più rapido è il passaggio.

![Orbite della mappa standard per tre valori di K](figure/bidlack1992/standard.png)

**Un disegno d'insieme mio, nello spirito della figura 5.** Ogni colore è un punto di partenza diverso. Con $K$ basso dominano le curve chiuse; a 2,2 un'orbita caotica riempie quasi tutto, tranne alcune isole.

**In musica.** Lo spazio della mappa è circolare, quello delle altezze no. Un'orbita ciclica che attraversa il bordo produce quindi un salto ampio di registro. Le orbite molto caotiche ($K = 2{,}2$) variano più di quelle di Hénon, per due motivi:

1. $I$ e $\Theta$ sono relativamente indipendenti, mentre in Hénon $y$ è solo la $x$ precedente riscalata;
2. soprattutto, nessun attrattore trattiene l'orbita.

## 4. Il sistema di Lorenz

(pp. 40-41) Dissipativo, continuo, tre variabili. È l'«attrattore a farfalla», da un modello semplificato della turbolenza atmosferica.

$$\dot{x} = \sigma(y - x)$$

$$\dot{y} = Rx - y - xz$$

$$\dot{z} = xy - Bz$$

Il punto indica la derivata rispetto al tempo: $\dot{x} = dx/dt$. Le equazioni dicono **con che velocità** cambia ogni variabile, non quale sarà il prossimo valore.

Per calcolarle si procede a piccoli passi $\Delta t$. Il metodo di Eulero, il più semplice, è quello che usa Bidlack. Così un sistema continuo diventa di fatto un'equazione alle differenze, come quelle di May.

$$x \leftarrow x + \dot{x}\Delta t, \qquad y \leftarrow y + \dot{y}\Delta t, \qquad z \leftarrow z + \dot{z}\Delta t$$

Valori del suo esempio: $\sigma = 10$, $R = 28$, $B = 8/3$, $\Delta t = 0{,}01$, partenza da $(0{,}1;\ 0{,}1;\ 0{,}1)$.

| $R$ | Comportamento |
|---|---|
| fra 0 e 1 | ogni orbita va all'origine $(0,0,0)$ |
| fra 1 e il valore critico | l'orbita finisce in uno di due **punti stazionari** |
| sopra il valore critico | i due punti respingono: spirali che si allargano attorno a uno, poi saltano all'altro |
| 150 | esempio di finestra periodica |

> **Passaggio: attenzione al passo di calcolo.** Con il metodo di Eulero e $\Delta t = 0{,}01$, a $R = 150$ nel mio calcolo l'orbita esplode. Con un metodo più preciso (Runge-Kutta) la finestra periodica si vede.

I punti stazionari sono

$$\left(\pm\sqrt{B(R-1)},\ \pm\sqrt{B(R-1)},\ R-1\right)$$

con lo stesso segno nelle prime due coordinate.

![L'attrattore di Lorenz](figure/bidlack1992/lorenz.png)

**A sinistra la vista della figura 8a, ricalcolata.** A destra, la stessa orbita nel tempo. Una curva continua dà una linea melodica ondulata, non salti.

> **Errori di stampa.**
> 1. Nel codice C della figura 7 la prima riga è `xdot = S * (y - z)`. Deve essere `S * (y - x)`, come nell'equazione. Copiato com'è, il programma diverge all'infinito dopo circa 100 passi (provato).
> 2. Il valore critico di $R$ è stampato due volte come 27,74. La formula nota, $R_c = \sigma(\sigma + B + 3)/(\sigma - B - 1)$, con $\sigma = 10$ e $B = 8/3$ dà **24,74**.

**In musica.** Tre variabili governano insieme tre parametri, per esempio altezza, intensità e durata. Le loro alternanze sono coordinate dalle equazioni stesse. L'interesse sta nei passaggi da un'ala all'altra, a volte sottili, a volte improvvisi. Bidlack ne ha ricavato *Dodecanon I* (1990), un canone a dodici parti per sintetizzatori MIDI costruito su una sola orbita.

## 5. Il sistema di Hénon-Heiles

(pp. 41-46) Conservativo, continuo. Modella il moto di una stella nel campo gravitazionale di una galassia.

$$\ddot{x} = -x - 2xy$$

$$\ddot{y} = -y - x^2 + y^2$$

I due punti indicano la derivata seconda, cioè l'accelerazione. Le variabili sono quattro: le posizioni $x, y$ e le velocità $\dot{x}, \dot{y}$. Le lega l'energia totale, che resta costante:

$$E = \frac12\left(x^2 + y^2 + 2x^2y - \frac23y^3\right) + \frac12\left(\dot{x}^2 + \dot{y}^2\right)$$

| $E$ | Comportamento, secondo Bidlack |
|---|---|
| 1/12 o meno | tutte le orbite sono cicliche e regolari |
| fra 1/12 e 1/6 | sempre più orbite caotiche |
| 1/6 | quasi tutte molto caotiche; è il massimo |
| oltre 1/6 | le orbite scappano: «la stella lascia la galassia» |

**Come si parte.** Si scelgono $E$, $y$ e $\dot{y}$, si pone $x = 0$ e si ricava $\dot{x}$ dall'energia:

$$\dot{x}^2 = 2E - y^2 + \frac23y^3 - \dot{y}^2$$

Se il secondo membro è negativo, quell'orbita non può esistere.

> **Errori di stampa.**
> 1. Le equazioni del moto sono stampate $\ddot{x} = -x = 2xy$ e $\ddot{y} = -y = x^2 + y^2$, con un uguale al posto del meno. Il codice della figura 10 ha i segni giusti, riportati qui sopra.
> 2. Nello stesso codice il coefficiente di $y^3$ è 4/3. Dall'equazione dell'energia si ricava 2/3. Con i valori dell'esempio, 4/3 dà $E = 0{,}1670$, appena sopra il massimo di $1/6 = 0{,}1667$.
> 3. La didascalia della figura 10 dice di cercare gli zeri di `xdot`. Per la sezione descritta nel testo si cercano quelli di $x$.

### La sezione di Poincaré

Invece di usare tutta la curva, si registra un punto solo quando l'orbita attraversa un piano, qui $x = 0$. Nel programma basta controllare quando $x$ cambia segno in una direzione.

La sezione fa due cose:

- trasforma un flusso continuo in una successione di punti separati, simile a quella di una mappa;
- riduce le dimensioni da quattro a tre ($y$, $\dot{y}$, $\dot{x}$), che si possono assegnare ad altezza, dinamica e ritmo.

Si può applicare a qualunque sistema continuo, Lorenz compreso.

![Sezioni di Poincaré del sistema di Hénon-Heiles](figure/bidlack1992/henon-heiles.png)

**Come la figura 11, con punti di partenza scelti da me.** Le curve chiuse sono orbite cicliche, le nuvole di punti sono orbite caotiche.

## 6. Avvertenze sul calcolo

(p. 46) La dipendenza sensibile dalle condizioni iniziali vale anche per gli arrotondamenti. Danno orbite diverse:

- la precisione singola rispetto alla doppia;
- lo stesso programma su processori diversi;
- nei flussi continui, un altro metodo di integrazione o un $\Delta t$ leggermente diverso.

> **Passaggio: un esempio.** Nella mappa di Hénon con $A = 1{,}4$, partendo da $(0,0)$, il calcolo in precisione singola e quello in doppia differiscono di oltre 0,1 dopo 35 passi.

## 7. Conclusioni di Bidlack

(p. 46)

| Sistemi dissipativi | Sistemi conservativi |
|---|---|
| comportamento quasi costante, con dettagli interessanti | poca coerenza interna, cambi improvvisi |
| un estratto qualsiasi somiglia agli altri | gli estratti hanno solo un'aria di famiglia |
| tessitura omogenea | fuoco più localizzato, più varietà nello svolgimento |

I sistemi caotici attraggono chi compone per l'affinità con i fenomeni reali e perché si calcolano e si controllano facilmente. Producono materiali vari in un contesto coerente, e la coerenza è garantita dalle regole scritte nelle equazioni.

## 8. Appunti per la tesi (non di Bidlack)

**Dalle note alle unità sonore.** Bidlack usa il caos per scegliere eventi. Scegliere unità da un dizionario di sintesi concatenativa è la stessa operazione: cambia l'oggetto scelto.

1. **Una mappa a due variabili legge un dizionario a due dimensioni.** Per esempio $x$ per il centroide spettrale e $y$ per l'energia. In Hénon però le due coordinate sono legate, quindi si visita una curva e non tutto il piano; la mappa standard ne copre molto di più.
2. **La distinzione dissipativo/conservativo è una scelta di forma.** Hénon dà una tessitura riconoscibile e stabile, la mappa standard passa da una zona all'altra del dizionario.
3. **Gli arrotondamenti toccano la riproducibilità**, che in PGE è un principio. La documentazione di PGE lo dice già per le mappe che usano `sin`: fra macchine diverse i grani possono divergere.

**Che cosa c'è in PGE.** La mappa `henon` è quella di Bidlack con $B = 0{,}3$ fisso, e `r` è la sua $A$. I flussi continui (Lorenz, Hénon-Heiles) non ci sono. La mappa standard si può scrivere con `type: custom`, sostituendo $I_{n+1}$ nella seconda equazione:

```yaml
maps:
  m1:
    type: custom              # x = theta, y = I, r = K
    x: wrap(x + y + r*sin(x), 0, 2*pi)
    y: wrap(y + r*sin(x), 0, 2*pi)
    r: 2.2
    x0: 0.3
    y0: 0.3
    transient: 0
pointer:
  position: (floor(100*m1.y/(2*pi))/100)
```

L'ho provata su `main` di PGE (commit `ace4ce8`) con un file sintetico di 100 unità da 0,1 s, un grano ogni 0,1 s per 30 secondi. Ho controllato le posizioni dei grani, non ho ascoltato il risultato:

| Mappa | Unità diverse usate, su 100 (299 grani) |
|---|---|
| `henon`, `r: 1.302` | 7, sempre nello stesso ordine |
| `henon`, `r: 1.4` | 87 |
| standard, `r: 2.2` | 96 |

Per `henon` l'indice era `(floor(100*(m1 + 1.3)/2.7)/100)`, perché la mappa vive circa fra −1,3 e 1,4.

## 9. Domande di ripasso

1. Perché un sistema conservativo non ha un attrattore?
2. Che cosa distingue, all'ascolto, un attrattore a bande da uno periodico?
3. Perché la mappa standard produce salti di registro anche quando l'orbita è ciclica?
4. A che cosa serve la sezione di Poincaré in musica?
5. Perché lo stesso programma può dare due brani diversi su due computer?

<details>
<summary>Risposte</summary>

1. L'attrattore nasce dalla contrazione dello spazio delle fasi, dovuta alla perdita di energia. Se l'energia si conserva, non c'è contrazione.
2. Il periodico ripete esattamente gli stessi valori. Quello a bande visita le zone in un ordine regolare, ma dentro ciascuna i valori cambiano.
3. Il suo spazio è circolare: oltre $2\pi$ si torna a 0. Le altezze non sono circolari, e quel passaggio diventa un salto.
4. Trasforma una curva continua in una successione di eventi separati, con tre valori ciascuno.
5. Gli arrotondamenti sono piccole perturbazioni, e nel regime caotico le perturbazioni crescono fino a cambiare l'orbita.

</details>

## 10. Riferimenti citati da Bidlack utili per proseguire

- A. Di Scipio, «Composition by Exploration of Nonlinear Dynamical Systems», *Proc. ICMC 1990*, 324-327.
- B. Truax, «Chaotic Non-linear Systems and Digital Synthesis: An Exploratory Study», *Proc. ICMC 1990*, 100-103 ([riassunto](truax1990.md)).
- J. Pressing, «Nonlinear Maps as Generators of Musical Design», *Computer Music Journal*, 12(2), 35-46 (1988).
- R. Bidlack, *Music from Chaos: Nonlinear Dynamical Systems as Generators of Musical Materials*, tesi di dottorato, University of California, San Diego (1990).
