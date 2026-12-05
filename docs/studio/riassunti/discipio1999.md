# Di Scipio 1999: tessiture sonore ambientali con funzioni iterate

Agostino Di Scipio, «Synthesis of Environmental Sound Textures by Iterated Nonlinear Functions», *Proceedings of the 2nd COST G-6 Workshop on Digital Audio Effects (DAFx99)*, NTNU, Trondheim, 9-11 dicembre 1999. Quattro pagine; i numeri di pagina qui sotto sono quelli del PDF.

**Come leggere questi appunti.** Le equazioni (1) e (2) hanno la numerazione dell'articolo; le altre nell'originale non sono numerate. I riquadri **Passaggio** sono miei, e la sezione 7 riguarda la tesi. Conviene leggere prima [May 1976](may1976.md). L'articolo del 2001 sviluppa lo stesso metodo dal lato compositivo: [Di Scipio 2001](discipio2001.md).

## L'articolo in breve

Bidlack usa il caos per scegliere note. Di Scipio lo usa per calcolare **i campioni del suono**. Il metodo si chiama **sintesi per iterazione funzionale** (*Functional Iteration Synthesis*, FIS): ogni campione è il risultato di una funzione non lineare applicata $n$ volte a un valore iniziale. Fra un campione e l'altro si spostano un poco i parametri.

Il modello studiato è la mappa del seno, $\sin(rx)$. I suoni che produce ricordano pioggia, tuoni, fuoco, acqua che bolle. Non si può calcolare in anticipo quale suono uscirà: si esplora ascoltando.

## 1. La sintesi per iterazione funzionale

(p. 1) Si definiscono tre insiemi:

- $A \subset \mathbb{R}$: i valori iniziali;
- $G \subset \mathbb{R}^m$: i parametri della funzione, in numero di $m$;
- $B \subset \mathbb{R}$: i campioni del segnale prodotto.

La funzione prende un valore iniziale e dei parametri e restituisce un campione:

$$F : A \times G \to B, \qquad (x, \lbrace a_i \rbrace) \mapsto F(x; \lbrace a_i \rbrace)$$

con $\lbrace a_i \rbrace \equiv a_1, a_2, \dots, a_m$. Fissati i parametri, resta una funzione della sola $x$:

$$f : A \to B, \qquad f(x) \equiv F(x; a_1 \dots a_m)$$

Se i risultati si possono riusare come ingressi ($B \subset A$), la funzione si può iterare:

$$f^n(x) \equiv f(f(\cdots f(x) \cdots)) \equiv (f \circ f \circ \cdots \circ f)(x)$$

È la $F^{(n)}$ di May: $n$ applicazioni, non una potenza. Il segnale si ottiene cambiando i parametri a ogni campione $i$:

$$x_{n,i} = f_i^n(x_{0,i}) = f_i(f_i(\dots(f_i(x_{0,i}))\dots)) \tag{1}$$

### I due indici della (1)

| Indice | Che cosa conta |
|---|---|
| $i$ | il tempo: il numero del campione audio |
| $n$ | la profondità: quante volte si applica la funzione **dentro** un singolo campione |

In pseudocodice (mio), sono due cicli uno dentro l'altro:

```text
per ogni campione i:
    x = x0[i]
    ripeti n volte:
        x = f(x, parametri[i])
    uscita[i] = x
```

Ogni campione riparte da capo. Non è la mappa di May suonata un passo alla volta: lì $X_{t+1}$ dipende da $X_t$, qui il campione $i+1$ non dipende dal campione $i$. Li lega solo il fatto che i parametri si muovono con continuità.

La FIS è una classe di metodi più che una tecnica sola: va bene qualunque $f$ non lineare ben scelta. Di Scipio insiste che conta il processo di **iterazione** più della funzione, e cita Feigenbaum, per cui la coerenza dei disegni che emergono è determinata dall'iterazione e non dalla particolare funzione.

## 2. Il modello della mappa del seno

(pp. 1-2)

$$F : [-\pi/2, \pi/2] \times [0, 4] \to (-1, 1), \qquad (x, r) \mapsto \sin(rx)$$

$$x_{n,i} = \sin(r_i x_{n-1,i}) \tag{2}$$

Il parametro è uno solo, $r$. I due intervalli sono giustificati così:

- $x_0$ fra $-\pi/2$ e $\pi/2$: il seno è periodico, e valori più grandi darebbero traiettorie già comprese;
- $r$ fra 0 e 4: oltre, i risultati sono simili a quelli appena sotto 4.

Per vedere il modello si tiene fermo $x_0$ e si fa crescere $r$, tracciando l'iterata $n$-esima:

![Iterate 5, 7 e 9 della mappa del seno](figure/discipio1999/iterate.png)

**Figure 1 e 2 di Di Scipio ricalcolate, con in più $n = 9$.** $r$ va da 3 a 4, $x_0 = 0{,}1$. Più iterazioni, più oscillazioni nello stesso percorso.

> **Passaggio: quanto crescono le oscillazioni.** Ho contato massimi e minimi della curva per $r$ da 3 a 4, con $x_0 = 0{,}1$:
>
> | $n$ | 5 | 7 | 9 | 11 | 13 |
> |---|---|---|---|---|---|
> | massimi e minimi | 5 | 29 | 169 | 981 | 5779 |
>
> Ogni due iterazioni in più, il numero si moltiplica per circa 5,8. Se $r$ percorre quel tratto in un secondo, con $n = 9$ ci sono circa 85 oscillazioni al secondo, con $n = 13$ quasi 2900.

Di queste curve, scrive Di Scipio, nessuno studio scientifico si è occupato in modo specifico. Gli strumenti analitici aiutano poco e si passa a un metodo sperimentale.

Con molte iterazioni il valore iniziale viene «dimenticato»: dal risultato non si può risalire a $x_0$. I transitori scompaiono e il grafico coincide con il diagramma di biforcazione:

![Diagramma di biforcazione della mappa del seno](figure/discipio1999/biforcazioni.png)

**Figura 3 di Di Scipio, ricalcolata.** La struttura è quella della logistica: punto fisso, raddoppi, caos, finestre periodiche.

> **Passaggio: i due valori segnati.** A $r \approx 2{,}26$ il punto fisso perde stabilità e comincia il raddoppio. A $r = \pi$ l'attrattore si allarga di colpo ai valori negativi. Partendo da $x_0$ positivo e con $r < \pi$, infatti, $rx$ resta fra 0 e $\pi$ e il seno non diventa mai negativo; oltre $\pi$ può cambiare segno.

## 3. L'esplorazione dello spazio delle fasi

(pp. 2-3) Per ogni coppia $(r, x_0)$ c'è un valore di uscita. L'insieme è un **terreno** con colline e valli, e il suono è il profilo che si incontra camminandoci sopra.

![Il terreno per n = 5 e n = 9](figure/discipio1999/terreno.png)

**La regione della figura 4 di Di Scipio** ($x_0$ fra 0 e 1, $r$ fra 2 e 4), qui vista dall'alto. Rosso è positivo, blu negativo. Il riquadro $n = 9$ è aggiunto da me.

L'**orbita** è il percorso, cioè la coppia di successioni $r_i$ e $x_{0,i}$. La forma d'onda dipende anche dalla **velocità orbitale**: più in fretta si cammina, più è larga la banda.

| Parametro | Effetto secondo Di Scipio |
|---|---|
| $r$ | il tipo di forma d'onda: curve morbide a 2, oscillazioni intricate a 4; in mezzo cicli periodici e zone aperiodiche |
| $x_0$ | i valori effettivi dei campioni; due $x_0$ vicini danno segnali che si separano a poco a poco |
| $n$ | la larghezza di banda; nella maggior parte dei casi $n = 9$ dà già una tessitura di rumore articolata |

Durante la sintesi si può muovere:

1. $r$ con $x_0$ fermo: il profilo dell'onda cambia, lo spettro è dinamico;
2. $x_0$ con $r$ fermo: forme d'onda diverse **dello stesso tipo**, spettro quasi costante;
3. tutti e due: tessiture in continuo mutamento, con «pause» improvvise (frequenze sotto la soglia udibile o componente continua).

$n$ invece non si cambia durante il suono, perché provocherebbe discontinuità udibili.

Se $r$ o $x_0$ sono mossi da una funzione periodica, l'orbita si chiude e compare una periodicità: ritmo se è lenta, altezza se è veloce. L'articolo non segue questa strada e si concentra sui rumori articolati.

## 4. Parametri interdipendenti e modellazione percettiva

(p. 3) Non si può cambiare uno fra $r$, $x_0$ e $n$ senza cambiare anche l'effetto degli altri due. Seguono due impossibilità:

- prevedere l'uscita esatta di una configurazione;
- trovare i valori che danno un certo suono voluto.

Si può solo descrivere qualitativamente, esplorare in modo interattivo e fissare **a posteriori** le regioni interessanti.

Secondo Di Scipio, pioggia, vento, ghiaccio che si spacca, fuoco e insetti si modellano meglio con strategie microstrutturali nel tempo che con modelli dello spettro. Come esempi vicini cita lavori di sintesi granulare.

## 5. Turbolenze, pioggia e temporali

(pp. 3-4) Il rumore bianco filtrato, per quanto complesso sia il filtro, dà un suono sostenuto e non articolato: varia troppo in fretta per l'orecchio. I suoni della mappa del seno hanno invece un'articolazione propria. L'ampiezza oscilla su tempi che vanno da meno di un decimo di secondo ad alcuni secondi, e gli inviluppi emergono da soli.

| Suono evocato | Come si ottiene |
|---|---|
| Acqua che bolle, zone vulcaniche, vento su grandi lastre sottili | il modello com'è, rumore a bassa frequenza e banda stretta |
| Grande fuoco | $n > 8$: l'energia si sparge in piccoli pacchetti di durata e ampiezza diverse |
| Tessitura granulare di densità definita | un filtro passa-banda di ordine alto, che isola una scala temporale |
| Pioggia che comincia | un filtro passa-alto del secondo ordine, con la frequenza di taglio che scende: entrano gocce sempre più grandi |
| Superficie su cui piove | $n$: valori grandi danno materiali più risonanti, valori piccoli superfici sorde e compatte |
| Pioviggine, pioggia battente, grandine | le regioni estreme ($r$ vicino a 4) regolano la dimensione delle gocce |
| Tuono | la frequenza di taglio portata vicino a zero |
| Olio che frigge, bolle | piccoli cambi di parametri; per avvicinarsi di più, un'altra funzione o numeri casuali aggiunti a ogni campione |

**Uso musicale.** Di Scipio prepara molte configurazioni e compone le tessiture con un sistema di funzioni iterate di livello superiore. È composizione algoritmica che usa materiali caotici al posto delle note. In *Natura allo specchio* i suoni sono tutti sintetici, ma il loro comportamento dinamico si percepisce come naturale: chi ascolta resta in una situazione ambivalente.

## 6. Conclusioni di Di Scipio

(p. 4) La dinamica non lineare è adatta agli effetti di natura tessiturale. Risset simulava soprattutto strumenti musicali; qui si sintetizzano scene uditive credibili e le loro proprietà emergenti. Il tema si lega a un approccio «ecologico» alla percezione, e serve una ricerca più sistematica.

> **Nota.** L'articolo cita May con l'anno 1977. *Nature* 261 è del giugno 1976.

## 7. Appunti per la tesi (non di Di Scipio)

**Che cosa c'è in PGE.** La mappa `sine` è la (2), e il modo `iterate: n` è la (1): a ogni lettura si riparte da `x0` e si fanno $n$ passi con l'`r` di quell'istante. La differenza è la velocità di lettura:

| | Di Scipio | PGE |
|---|---|---|
| Quando si calcola un valore | a ogni campione | a ogni grano |
| Che cosa diventa | il suono stesso | un parametro del grano: durata, posizione, attesa |
| $x_0$ | può muoversi | un numero fisso |
| $r$ | si muove | un envelope |

In PGE quindi la FIS descrive una **forma nel tempo**, non una forma d'onda.

**Applicata al dizionario.** Con `iterate` la scelta delle unità diventa una traiettoria. Finché la curva è liscia rispetto alla densità dei grani, unità successive sono vicine nel dizionario; dove è ripida si salta. `n` regola il passaggio fra i due casi:

```yaml
maps:
  m1: {type: sine, r: [[0, 3.0], [30, 4.0]], iterate: 7, x0: 0.1}
pointer:
  position: (floor(99.99*(m1 + 1)/2)/100)
```

Provata su `main` di PGE (commit `ace4ce8`) con 100 unità sintetiche da 0,1 s, un grano ogni 0,1 s per 30 secondi. Le prime unità scelte sono 65, 63, 61, 59, 58, 57, 56, 55, 55, 56: un percorso continuo. Con la `logistic` a `r: 3.8`, un passo per grano, sono 41, 91, 28, 76, 67: salti. Ho controllato le posizioni, non ho ascoltato il risultato.

**Un punto di contatto con *mare-nostrum*.** Nella tesina il pianto granulato diventa suono di mare. Qui un suono sintetico si percepisce come naturale per il suo comportamento dinamico. In entrambi i casi il riconoscimento dipende da come il suono si muove, oltre che dal materiale. È un accostamento mio, da verificare con l'ascolto.

## 8. Domande di ripasso

1. Che differenza c'è fra l'indice $i$ e l'indice $n$?
2. Perché se $r$ e $x_0$ restano fermi non si sente niente?
3. Perché aumentando $n$ si allarga la banda?
4. In che cosa questi rumori differiscono dal rumore bianco filtrato?
5. Perché $n$ non si cambia durante il suono?

<details>
<summary>Risposte</summary>

1. $i$ è il tempo, campione per campione. $n$ è il numero di applicazioni della funzione dentro ogni campione.
2. Ogni campione riparte da $x_0$ con gli stessi parametri e dà lo stesso numero: il segnale è costante.
3. A parità di percorso su $r$, l'iterata più alta oscilla più volte, quindi contiene frequenze più alte.
4. Hanno fluttuazioni proprie, più lente, e inviluppi d'ampiezza che emergono dal sistema.
5. Il valore salterebbe da una curva a un'altra, con una discontinuità udibile.

</details>

## 9. Riferimenti citati da Di Scipio utili per proseguire

- A. Di Scipio e I. Prignano, «Synthesis by Functional Iterations. A Revitalization of Nonstandard Synthesis», *Journal of New Music Research*, 25(1) (1996): contiene un'implementazione in C.
- A. Di Scipio, «Lecture on Sound Synthesis by Iterated Nonlinear Functions», in R. Bianchini e A. Cipriani (a cura di), *Virtual Sound*, Contempo, 1999: esempi in Csound.
- M. Feigenbaum, «Universal Behavior in Nonlinear Systems», *Los Alamos Science*, 1 (1980).
- A. Di Scipio, «Micro-time Sonic Design and the Formation of Timbre», *Contemporary Music Review*, 10(2) (1994).
