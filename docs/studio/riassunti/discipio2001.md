# Di Scipio 2001: le funzioni iterate come motore sonoro

Agostino Di Scipio, «Iterated Nonlinear Functions as a Sound-Generating Engine», *Leonardo*, vol. 34, n. 3, 2001, pp. 249-254. Da una relazione a *First Iteration*, Monash University, Melbourne, 1-3 dicembre 1999.

**Come leggere questi appunti.** La matematica è quella di [Di Scipio 1999](discipio1999.md), dove ci sono i grafici e le spiegazioni passo per passo. Qui riporto tutte le equazioni (nell'originale non sono numerate) e mi fermo sulle parti nuove: l'implementazione, il legame con il *waveshaping*, il ciclo *Sound & Fury*, l'idea ecologica del comporre. I riquadri **Nota** e la sezione 8 sono miei.

## L'articolo in breve

Di Scipio vuole superare la separazione fra **comporre la struttura** (le note, la forma) e **comporre il suono** (il timbro). La stessa dinamica caotica può generare tutti e due i livelli.

Un sistema così non si comanda: si esplora. Il lavoro compositivo si sposta quindi sull'**interazione**, fra persona e macchina e fra macchina e ambiente. L'opera diventa la manifestazione udibile di un ecosistema.

## 1. Il percorso fino alla FIS

(p. 249)

| Anno | Passo |
|---|---|
| 1985 circa | inizia a lavorare con il computer; gli interessa fondere macro-livello e micro-livello |
| fine anni Ottanta | individua nella teoria del caos i metodi matematici semplici che cercava |
| 1990 | alla ICMC di Glasgow presenta funzioni iterate che **pilotano la sintesi granulare**; nella stessa sede Truax descrive un metodo simile, sviluppato in modo indipendente |
| 1991 | al Colloquio di Informatica Musicale di Genova propone di generare il suono direttamente dalla traiettoria della iterata di ordine $n$ |
| 1996 | con Prignano pubblica il metodo come **sintesi per iterazione funzionale** (FIS) |

Per lui il timbro è una morfologia che emerge, ed è esso stesso forma musicale. La FIS è una sintesi «non standard»: non parte da un modello acustico noto, nella linea di Xenakis, Brün e Koenig.

> **Nota.** Di Scipio avverte di non confondere FIS (sintesi per iterazione funzionale) con IFS (*iterated function systems*).

## 2. La matematica

(pp. 249-250) $A \subset \mathbb{R}$ sono i valori iniziali, $G \subset \mathbb{R}^m$ i parametri, $B \subset \mathbb{R}$ i campioni.

$$F : A \times G \to B, \qquad (x, \lbrace a_i \rbrace) \mapsto F(x; \lbrace a_i \rbrace)$$

$$f : A \to B, \qquad f(x) \equiv F(x; a_1 \dots a_m)$$

Se $B \subset A$:

$$f^n(x) \equiv f(f(\dots f(x) \dots)) \equiv (f \circ f \circ \dots \circ f)(x)$$

$$x_{n,i} = f_i^n(x_{0,i}) = f_i(f_i(\dots(f_i(x_{0,i}))\dots))$$

L'articolo scrive per esteso il flusso dei campioni, dall'alto in basso nel tempo:

$$x_{n,i-1} = f_{i-1}^n(x_{0,i-1})$$

$$x_{n,i} = f_i^n(x_{0,i})$$

$$x_{n,i+1} = f_{i+1}^n(x_{0,i+1})$$

Ogni riga ha i suoi parametri e il suo valore iniziale. Nessuna riga usa il risultato di quella sopra.

Il modello particolare è la mappa del seno, con un solo parametro ($m = 1$):

$$F : [-\pi/2, \pi/2] \times [0, 4] \to (-1, 1), \qquad (x, r) \mapsto \sin(rx)$$

$$x_{n,i} = \sin(r_i x_{n-1,i})$$

> **Nota.** Nell'originale la prima uguaglianza di $f^n$ è stampata con la $F$ maiuscola. Il senso, come nell'articolo del 1999, è $f$ applicata $n$ volte.

## 3. L'esplorazione dello spazio delle fasi

(pp. 250-251) I ruoli di $r$, $x_0$ e $n$ sono quelli dell'articolo del 1999. Qui ci sono alcune precisazioni:

- se né $r$ né $x_0$ cambiano nel tempo, non c'è **nessun suono**;
- $r$ riguarda le proprietà globali; tenendolo fermo e muovendo $x_0$ si hanno onde diverse con banda costante;
- $n = 9$ dà quasi sempre rumore (quasi bianco), qualunque siano $r$ e $x_0$.

> **Nota.** L'ultimo punto va preso con cautela. Nel 1999 Di Scipio parlava di tessitura di rumore «articolata», non quasi bianca. E con $r$ sotto circa 2,26 la mappa converge a un valore fisso: fra $r = 2$ e $r = 3$ la curva con $n = 9$ e $x_0 = 0{,}1$ ha 9 fra massimi e minimi, fra 3 e 4 ne ha 169. L'affermazione descrive la zona caotica.

I tre parametri sono interdipendenti, e della loro relazione si può dare solo una descrizione **qualitativa**. Di Scipio lo collega alla «non integrabilità» dei sistemi dinamici: la FIS fa arrivare all'orecchio la complessità dei sistemi caotici.

Per lui questo non è un ostacolo. Incoraggia un atteggiamento esplorativo e uno sguardo nuovo sul materiale sonoro. Serve allora un sistema interattivo, in cui ascoltare mentre si cambiano i valori.

## 4. L'implementazione in tempo reale

(pp. 251-252) Requisiti:

- $r$ e $x_0$ aggiornabili a ogni campione;
- un ciclo di durata variabile, per ammettere qualunque $n$;
- due cicli annidati: i campioni e, dentro, le iterazioni.

Di Scipio l'ha realizzato sulla stazione KYMA, collegando i suoi oggetti grafici, e in alternativa con microcodice per il processore Motorola 56002.

### La FIS come waveshaping iterato

Nel *waveshaping* ogni campione d'ingresso passa per una **funzione di trasferimento** che lo deforma. Se l'uscita rientra come nuovo ingresso e si ripete $n$ volte, tenendo solo l'ultimo risultato, si ottiene la FIS. Con una particolare funzione di trasferimento i due metodi coincidono.

Il waveshaping classico è quindi un caso particolare: $n = 1$, con una somma di polinomi di Chebyshev come funzione.

| | Waveshaping | FIS |
|---|---|---|
| Punto di partenza | un suono periodico | una turbolenza caotica |
| Direzione del lavoro | si aggiunge complessità | si cercano isole d'ordine |

## 5. *Sound & Fury*

(pp. 252-253) È un ciclo di lavori (1995-1998) per nastro, per concerto con elettronica dal vivo e per installazione, poi confluito in un'opera di teatro musicale con testi da *La tempesta* di Shakespeare. La versione completa è del gennaio 2000, a Évora.

La stessa dinamica opera su due livelli:

1. **micro:** la mappa del seno genera il suono;
2. **macro:** altre funzioni iterate, molto simili o identiche, generano la «partitura» in tempo reale. Attivano più istanze del livello micro e ne fissano i valori iniziali.

Il rapporto non è quello solito fra partitura e orchestra, perché la partitura dipende a sua volta, in tempo reale, da caratteristiche del suono prodotto. All'inizio di ogni esecuzione i valori iniziali del livello macro si reimpostano, e timbri, andamento e densità cambiano: ogni esecuzione è diversa.

### Interazione fra persona e macchina

Una superficie di controllo con cursori MIDI regola, fra l'altro, il **tempo di ciclo di $x_0$**, unico indizio della velocità orbitale. Va da alcuni secondi a millesimi di secondo; nella zona audio diventa una specie di controllo dell'altezza.

$r$ e $n$ non si toccano a mano. $r$ segue inviluppi precalcolati e un cursore ne decide l'ampiezza di variazione. I cursori di volume compensano gli sbalzi d'ampiezza fra una regione e l'altra.

Chi suona interpreta un flusso caotico ma strutturato. Di Scipio riprende da Laske il termine *interpretational design*, di cui un esempio classico è PROJECT ONE di Koenig: lì si interpretano dati scritti, qui un suono mentre accade. Propone quindi *interactive interpretational design*.

In alcuni lavori il livello sonoro dei percussionisti modifica la velocità orbitale. Agisce anche sul tempo della parte automatica: più forte suonano, più lenti sono gli eventi. Questo compenso evita la saturazione del sistema.

### Interazione fra macchina e ambiente

I suoni diffusi nello spazio sono ripresi da microfoni e tornano al computer, che calcola la **differenza** fra il segnale ripreso e quello sintetizzato. La differenza contiene l'effetto dell'amplificazione, della stanza e delle persone presenti, e modifica i parametri della FIS e i tempi della parte automatica.

```text
sintesi FIS -> altoparlanti -> stanza e persone -> microfoni
     ^                                               |
     +------- differenza fra i due segnali <---------+
```

La forma e i materiali del luogo entrano così nel timbro e nell'articolazione. Il caso più sviluppato è l'installazione *Interactive Island (Sea Lights and Colors)*, Nettuno, marzo 1996.

## 6. L'ecologia del comporre

(p. 253) L'oggetto del comporre diventa la **rete di connessioni** da cui nasce il comportamento interattivo. Il suono è l'epifenomeno udibile di un ecosistema:

- un cambiamento nell'ambiente, per esempio persone che camminano o parlano, provoca nella macchina reazioni imprevedibili ma coerenti;
- la risposta della macchina cambia a sua volta l'ambiente e il comportamento di chi lo visita.

## 7. Conclusioni di Di Scipio

(pp. 253-254) Di Scipio dice che è difficile trarre conclusioni, e lascia aperto il percorso. I punti che fissa:

- l'interdipendenza dei parametri porta a esplorazioni senza un termine prefissato, rese praticabili dai sistemi interattivi;
- chi compone impara la propria direzione esponendosi al suono, e dà senso ai frammenti d'ordine che emergono;
- non esiste un'idea musicale «autonoma» dalla comprensione empirica dei propri mezzi;
- con un riferimento a Cage («art is self-alteration»), la tecnologia può servire a cambiare sé stessi, invece che come strumento di potere e controllo.

> **Nota.** Anche qui May è citato come 1977, con le pagine «469-467». I dati corretti sono 1976, pp. 459-467.

## 8. Appunti per la tesi (non di Di Scipio)

1. **La stessa regola su due livelli.** Una mappa può scegliere le unità del dizionario, e un'altra dello stesso tipo, più lenta, può muovere il parametro della prima. In PGE un `r` può essere un envelope, ma non può leggere un'altra mappa: le equazioni e i parametri delle mappe non leggono le altre mappe. Il secondo livello oggi va scritto a mano.
2. **PGE lavora in un altro modo.** Di Scipio fonda il metodo sull'interazione in tempo reale. PGE è in tempo differito per scelta, motivata nella issue #306. Nella tesi questa distanza va dichiarata: l'esplorazione avviene per cicli di render e ascolto, come nel laboratorio di *mare-nostrum*, e non mentre il suono accade.
3. **I precedenti partono dal 1990.** Le funzioni iterate come controllo della sintesi granulare sono già in Di Scipio e in [Truax](truax1990.md). Nel 1993 [Di Scipio e Tisato](discipio-tisato1993.md) usano una mappa come puntatore di lettura in un file sonoro: è il precedente più diretto. Ciò che il tuo lavoro può aggiungere è il **dizionario** di unità ordinate per descrittori. Che nessuno l'abbia già fatto è da verificare in bibliografia.
4. **Ordine e caos come direzione.** Partire dalla turbolenza e cercare isole d'ordine è l'opposto del partire da un materiale riconoscibile e disgregarlo. Con un dizionario si possono percorrere entrambe le direzioni: le finestre periodiche sono le isole d'ordine.

## 9. Domande di ripasso

1. In che senso il waveshaping è un caso particolare della FIS?
2. Che cosa fanno le funzioni iterate al livello macro in *Sound & Fury*?
3. Perché il volume dei percussionisti rallenta gli eventi automatici?
4. Quale informazione porta la differenza fra segnale ripreso e segnale sintetizzato?
5. Che cosa intende Di Scipio quando dice che l'interazione è oggetto del comporre?

<details>
<summary>Risposte</summary>

1. È la FIS con $n = 1$ e una somma di polinomi di Chebyshev come funzione.
2. Generano la partitura in tempo reale: attivano le istanze di sintesi e ne fissano i valori iniziali.
3. Per compensare densità e intensità complessive ed evitare la saturazione.
4. L'effetto dell'amplificazione e della stanza, comprese la presenza e la posizione delle persone.
5. Che si compone la rete di relazioni fra i componenti, da cui il suono emerge, e non direttamente la successione dei suoni.

</details>

## 10. Riferimenti citati da Di Scipio utili per proseguire

- A. Di Scipio, «Composition by Exploration of Nonlinear Dynamical Systems», *Proc. ICMC 1990*, Glasgow: funzioni iterate e sintesi granulare. È già nella tua biblioteca.
- A. Di Scipio e G. Tisato, «Granular Synthesis with the Interactive Computer Music System», *Proc. X CIM*, Milano, 1993: l'implementazione di quel metodo ([riassunto](discipio-tisato1993.md)).
- B. Truax, «Chaotic Nonlinear Systems and Digital Synthesis. An Exploratory Study», *Proc. ICMC 1990*, Glasgow ([riassunto](truax1990.md)).
- D. Keller e B. Truax, «Ecologically-Based Granular Synthesis», *Proc. ICMC 1998*, Ann Arbor.
