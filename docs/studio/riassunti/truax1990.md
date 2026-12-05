# Truax 1990: sistemi caotici e sintesi digitale

Barry Truax, «Chaotic Non-linear Systems and Digital Synthesis: An Exploratory Study», *Proceedings of the International Computer Music Conference*, Glasgow, 1990, pp. 100-103.

**Come leggere questi appunti.** Le equazioni dell'articolo sono due, non numerate. I riquadri **Passaggio** e il grafico sono miei; la sezione 6 riguarda la tesi. Da non confondere con l'altro Truax del 1990, «Composing with Real-Time Granular Sound».

## L'articolo in breve

Quasi tutti, scrive Truax, hanno usato il caos per scegliere note: un macro-livello. Lui vuole portarlo **dentro il suono**, per progettare il timbro. Prova a controllare la frequenza di un oscillatore, poi trova più interessante la sintesi granulare: a ogni grano un passo della mappa, che ne decide la frequenza.

L'articolo pone anche una domanda critica. Assegnare una funzione caotica a un parametro musicale è davvero meglio che usare numeri casuali?

## 1. Perché il caos riguarda l'acustica

(pp. 100-101) Un sistema deterministico può comportarsi in modo complesso e caotico, se contiene una non linearità. I sistemi acustici sono esempi tipici di sistemi dinamici dissipativi, eppure pochi li hanno studiati così. Truax cita come problemi aperti i transitori d'attacco, gli scostamenti dall'armonicità e certi suoni ambientali.

Un'eccezione sono i **multifonici** dei legni: secondo Gibiat (1988) e Maganza e altri (1986) nascono dal comportamento caotico dello strumento sotto forte pressione.

Per vederlo si usa lo **spazio delle fasi simulato** (*pseudo phase space*): sull'asse $x$ il segnale al tempo $t$, sull'asse $y$ lo stesso segnale al tempo $t + T$, con $T$ di pochi campioni.

- un'oscillazione periodica disegna una figura chiusa semplice;
- il comportamento caotico mostra raddoppi e triplicazioni del periodo.

Con un convertitore stereo e un oscilloscopio si può fare in tempo reale.

Anche la sintesi FM e il *waveshaping* sono non lineari, e a livelli di modulazione medi e alti il loro andamento nel tempo sembra caotico. Truax nota una possibile parentela. Sulla via del caos, i rapporti fra le frequenze agganciate seguono la serie di Farey, la stessa che ordina tutti i rapporti unici fra portante e modulante nella FM.

## 2. La mappa logistica

(p. 101)

$$x(n+1) = r \cdot x(n) \cdot [1 - x(n)]$$

con $r$ fra 0 e 4. È la (3) di [May](may1976.md), con $r$ al posto di $a$.

| $r$ | Comportamento |
|---|---|
| sotto 1 | si spegne a zero |
| fra 1 e 3 | converge in fretta a un valore fisso |
| da circa 3 | cicli di periodo 2, 4, 8 |
| oltre 3,57 | caos |

L'aspetto che conta per l'acustica è che l'equazione si tratta **nel tempo**, iterazione dopo iterazione.

## 3. La critica alle corrispondenze arbitrarie

(pp. 101-102) Pressing (1988) assegna i valori della mappa all'altezza delle note. Waschka e Kurepa (1989) tentano di estendere il metodo al timbro, con sintetizzatori MIDI e Synclavier. Truax obietta:

- non è chiaro che una corrispondenza arbitraria con una funzione non lineare sia più musicale di una con una funzione casuale;
- la musicalità può stare più in chi costruisce la corrispondenza che nella funzione;
- il pubblico preparato dalle note di sala può convincersi che la tecnica dia valore al risultato, ma quell'interesse dura poco.

Il suo criterio: una tecnica di sintesi interessa a lungo se riflette un modello di come il suono si comporta. Il caos deterministico deve quindi dire qualcosa di vero sul suono. Per Truax la verità in gioco è che un comportamento complesso può nascere da pochi fattori acustici semplici.

## 4. Tre applicazioni al suono

### L'oscillatore

(p. 102) La mappa controlla la velocità di avanzamento della fase, cioè la frequenza istantanea. Il risultato dipende da quanto spesso si itera. Con passi più brevi del periodo dell'onda:

| $r$ | Che cosa si ottiene |
|---|---|
| fra 1 e 3 | un transitorio, poi una frequenza fissa |
| oltre 3 | un segnale modulato in frequenza, per i raddoppi di periodo |
| zona caotica | periodicità complesse, e non caos che non si ripete mai, per la precisione singola del calcolo |

> **Passaggio: il caos a precisione finita si ripete.** Un calcolatore ha un numero finito di valori, quindi prima o poi ne ritrova uno e da lì ricomincia. Ho iterato la logistica con $r = 3{,}8$ e $x_0 = 0{,}1$: in virgola mobile a 32 bit la sequenza entra in un ciclo di 218 passi, con 16 bit interi in uno di 56. Il 16 bit è un esempio mio, non la macchina di Truax.

### I grani

(p. 102) L'oscillatore a forma d'onda fissa è un modello povero della realtà acustica. Con la sintesi granulare in tempo reale, invece, la mappa calcola **la frequenza dei grani successivi**, e $r$ è controllato da chi suona.

I grani durano in genere 10-50 ms. La mappa avanza quindi a una velocità intermedia fra il micro-livello della fase e il macro-livello delle note. Il risultato è **percepito** come una tessitura caotica, analoga alla turbolenza.

### Le mappe a due variabili

(p. 102) Truax cita la mappa di Hénon, il *chaotic gingerbread man* e l'insieme di Julia. Le due variabili potrebbero governare insieme frequenza e tempo del grano. Gli interessano le funzioni in cui frequenza e durata sono inversamente proporzionali, come nei quanti acustici di Gabor.

In molte di queste mappe, però, $y$ è solo il valore precedente di $x$. Il sistema si riduce a una sola equazione con un ritardo, come un filtro del primo ordine:

$$x(n+1) = 1 - x(n-1) + \lvert x(n)\rvert$$

È il *gingerbread man*. Nell'originale il valore assoluto è scritto con due barre oblique. Altre varianti si ottengono moltiplicando $\lvert x(n)\rvert$ per un fattore $r$.

Servono **due** valori iniziali, che si possono sorteggiare. Alcuni danno un'oscillazione periodica, altri periodicità locali con escursioni caotiche.

![La mappa gingerbread man](figure/truax1990/gingerbread.png)

**Disegno mio.** A sinistra un'orbita caotica (nero) e due periodiche, di periodo 6 (rosso) e 30 (arancio), con punti di partenza diversi. A destra la nera resta regolare per circa 400 passi, poi parte un'escursione.

> **Passaggio: due cose da sapere su questa mappa.** È conservativa, nel senso di [Bidlack](bidlack1992.md): non ha un attrattore, e il punto di partenza decide per sempre il tipo di orbita. Inoltre l'escursione nera nasce dagli arrotondamenti. Calcolata con frazioni esatte, l'orbita che parte da $(-0{,}1;\ 0)$ è periodica: torna al punto iniziale dopo 126 passi.

## 5. Conclusione di Truax

(pp. 102-103) Resta aperto se esistano in acustica fenomeni fondamentalmente non lineari utili alla sintesi (Truax lo ritiene molto probabile) o se ogni modello di caos sia una costruzione artificiale.

Paragona la situazione a Bach. La sua musica non è grande perché equivale alla geometria cartesiana, ma nasce dallo stesso clima culturale. Allo stesso modo, nuovi modelli musicali nasceranno dall'ambiente intellettuale dei frattali e del caos.

Le corrispondenze arbitrarie fra geometria frattale e parametri tradizionali gli sembrano però un matrimonio fra partner estranei. La sintesi granulare, che riporta l'attenzione sul micro-livello, è un'alternativa suggestiva.

## 6. Appunti per la tesi (non di Truax)

**La sua obiezione vale anche per il tuo progetto**, ed è meglio affrontarla nella tesi. Perché una mappa caotica dovrebbe scegliere unità da un dizionario meglio di un sorteggio? Tre risposte possibili, da verificare all'ascolto:

1. **L'ordine conta.** Una mappa a $r = 3{,}5$ ripete quattro unità; un sorteggio uniforme non produce cicli stabili. La differenza sta nella successione.
2. **Un solo parametro porta dalla ripetizione al disordine.** Con un generatore casuale la transizione andrebbe costruita a parte.
3. **Il dizionario ordinato rende la corrispondenza meno arbitraria.** Se unità vicine si somigliano, una banda dell'attrattore diventa una zona timbrica.

Un controllo semplice: confrontare all'ascolto la sequenza della mappa con le **stesse unità rimescolate**. Le frequenze d'uso sono identiche e cambia solo l'ordine. Se non si sente differenza, l'obiezione di Truax ha ragione in quel caso.

**Che cosa mappa Truax.** La frequenza del grano, non la posizione nel file. Per la lettura di un file con una mappa il riferimento è [Di Scipio e Tisato 1993](discipio-tisato1993.md).

**In PGE**, le due idee granulari dell'articolo:

```yaml
maps:
  m1: {type: logistic, r: 3.8}
pitch:
  semitones: (24*m1 - 12)
```

```yaml
maps:
  m1:                       # gingerbread man
    type: custom
    x: 1 - y + abs(x)
    y: x
    x0: -0.1
    y0: 0
    transient: 0
pitch:
  semitones: (3*m1)
```

Le ho provate su `main` di PGE (commit `ace4ce8`) con un grano di 30 ms ogni 30 ms, per 30 secondi. La prima dà trasposizioni fra −7,7 e +10,8 semitoni, la seconda fra −7,9 e +22,5. Ho controllato i valori dei grani, non ho ascoltato il risultato.

## 7. Domande di ripasso

1. Perché Truax critica le corrispondenze fra caos e note?
2. A che velocità avanza la mappa quando controlla i grani, e perché conta?
3. Che cosa mostra lo spazio delle fasi simulato?
4. Perché il *gingerbread man* si può scrivere con una sola equazione?
5. Perché un calcolatore non produce mai caos in senso stretto?

<details>
<summary>Risposte</summary>

1. Sono arbitrarie: non è detto che diano più musicalità di una funzione casuale, e non riflettono un modello del suono.
2. Un passo ogni 10-50 ms, fra il micro-livello della fase e il macro-livello delle note. A quella velocità si percepisce una tessitura.
3. Il segnale contro sé stesso ritardato: figure chiuse per le oscillazioni periodiche, raddoppi e triplicazioni per il caos.
4. La seconda variabile è il valore precedente della prima.
5. Ha un numero finito di valori, quindi la sequenza finisce per ripetersi.

</details>

## 8. Riferimenti citati da Truax utili per proseguire

- J. Pressing, «Nonlinear Maps as Generators of Musical Design», *Computer Music Journal*, 12(2), 35-46 (1988).
- R. Waschka e A. Kurepa, «Using Fractals in Timbre Construction: An Exploratory Study», *Proc. ICMC 1989*, 332-335.
- V. Gibiat, «Phase Space Representations of Acoustical Musical Signals», *Journal of Sound & Vibration*, 123(3), 529-536 (1988).
- B. Truax, «Real-Time Granular Synthesis with a Digital Signal Processor», *Computer Music Journal*, 12(2), 14-26 (1988). È già nella tua biblioteca.
