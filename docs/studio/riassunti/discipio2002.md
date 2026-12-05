# Di Scipio 2002: tessiture ambientali e validità ecologica della sintesi

Agostino Di Scipio, «The Synthesis of Environmental Sound Textures by Iterated Nonlinear Functions, and its Ecological Relevance to Perceptual Modeling», *Journal of New Music Research*, vol. 31, n. 2, 2002, pp. 109-117.

**Come leggere questi appunti.** È la versione per rivista di [Di Scipio 1999](discipio1999.md), e molti esempi sono gli stessi. Riporto tutte le equazioni (nell'originale non sono numerate) e mi fermo su ciò che cambia: le due rappresentazioni del terreno, i tre modi di realizzare la sintesi, il confronto con il rumore e con la **sintesi granulare**, l'idea di validità ecologica. I riquadri **Passaggio** e **Nota** e la sezione 8 sono miei. La pagina interattiva è `pagine/discipio2002.html`.

## L'articolo in breve

La sintesi per iterazione funzionale (FIS) calcola ogni campione applicando $n$ volte una funzione non lineare. Ne escono suoni che ricordano pioggia, tuoni, fuoco. Di Scipio si chiede **perché** proprio quelli.

La sua risposta: una tessitura ambientale si riconosce da come interagiscono le forze che la producono. Un meccanismo di sintesi con una dinamica interna ne porta tracce udibili. La sintesi granulare, da sola, quella dinamica non ce l'ha: la deve fornire chi scrive i controlli.

## 1. Le formule

(p. 110) L'iterazione di una funzione $f$ a partire da $x_0$:

$$x_n = f(f(\dots f(x_0)\dots)) = f(x_{n-1})$$

Per avere un segnale si cambiano funzione e valore iniziale a ogni campione $i$:

$$x_{n,i} = f_i(f_i(\dots f_i(x_{0,i})\dots)) = f_i^m(x_{0,i})$$

dove $m$ è l'insieme dei parametri di $f$. Il caso studiato è la mappa del seno:

$$x_{n,i} = \sin(r_i x_{n-1,i})$$

con $x_0$ fra $-\pi/2$ e $\pi/2$, $r$ fra 0 e 4.

> **Nota.** Qui l'esponente di $f_i^m$ indica i parametri e non il numero di iterazioni. Nell'articolo del 1999 la stessa posizione era occupata da $n$, il numero di iterazioni.

Più avanti (p. 114) compare come alternativa la logistica di [May](may1976.md):

$$x_n = r x_{n-1}(1 - x_{n-1})$$

Cambiare funzione non vuol dire cambiare un parametro: è **un altro sistema**, con altre dipendenze fra i parametri e un altro rapporto fra parametri e percezione.

## 2. Due modi di disegnare il terreno

(pp. 110-112) A ogni coppia $(x_0, r)$ corrisponde un valore d'uscita. L'insieme si può disegnare come rilievo in tre dimensioni o come **curve di livello** a pochi toni di grigio.

![Curve di livello per n = 4, 6 e 7](figure/discipio2002/terreni.png)

**Figure 2a, 2b e 3b ricalcolate**, con otto toni. Il suono è il profilo che si incontra percorrendo una linea su questa superficie.

Quale usare in un'interfaccia? Di Scipio non decide, ma nota che le curve di livello riducono i dati a quelli percettivamente rilevanti, e che sono più utili con iterate alte, dove il rilievo diventa illeggibile.

## 3. I parametri

(pp. 111-112)

| Parametro | Che cosa determina |
|---|---|
| $r$ | il **tipo** di onda: curve lisce sotto 3,14, oscillazioni intricate a 4, cicli e zone aperiodiche in mezzo |
| $x_0$ | i valori effettivi; due valori vicini danno segnali prima sovrapposti, poi sempre più lontani |
| $n$ | la larghezza dello spettro; $n = 9$ dà di solito già rumore denso; oltre c'è il rischio di ripiegamento (*foldover*) |
| velocità orbitale | la banda: segnali di controllo più lisci danno frequenze più basse |

La funzione non è nella tabella: sostituirla vuol dire passare a un altro metodo.

Se $r$ o $x_0$ seguono un controllo periodico, l'orbita si chiude e il suono diventa periodico: ritmo se è lento, altezza se è veloce. Per Di Scipio è un artificio dei controlli. Tutte le altre soluzioni danno segnali aperiodici.

## 4. Tre modi di realizzarla

(pp. 112-113)

1. **Codice diretto.** Due cicli uno dentro l'altro, come nell'appendice dell'articolo.
2. **Sintesi per terreno d'onda** (*wave terrain*). La superficie si calcola prima e si legge come una tabella a due dimensioni. Chi usa lo strumento disegna l'orbita, e il computer ricava $r_i$ e $x_{0,i}$.
3. ***Waveshaping* iterato.** È quello che usa più spesso, sulla workstation Kyma.

Le differenze non sono solo tecniche: ogni realizzazione mette in mano controlli diversi, e i controlli definiscono lo **spazio delle azioni possibili** sul suono.

> **Nota sul codice.** Nell'appendice il secondo esempio in Mathematica scrive `Sin[r Sin[r Sin[r Sin[r Sin[r Sin[x]]]]]]`. L'ultimo seno, il più interno, è di $x$ e non di $rx$: non coincide con la mappa iterata sei volte del primo esempio.

## 5. Proprietà emergenti: la differenza dal rumore

(p. 113) L'uscita può essere caotica, ma non si confonde con il rumore bianco. Un rumore, anche colorato, cambia troppo in fretta per l'orecchio, e si percepisce come un suono tenuto, senza articolazione. I suoni FIS hanno fluttuazioni proprie:

- la loro ampiezza cambia in tempi che vanno da un decimo di secondo a diversi secondi;
- a volte ci sono «pause», in realtà frequenze sotto la soglia udibile;
- spesso non serve disegnare inviluppi, salvo una dissolvenza ai bordi.

Anche nei fenomeni naturali, osserva, nessuno applica un inviluppo a una sorgente: l'inviluppo è la nostra descrizione dell'effetto di più forze che interagiscono.

> **Passaggio: una prova.** Ho preso un suono FIS di 6 secondi ($n = 7$) e ne ho fatto una copia con **lo stesso spettro e le fasi sorteggiate**. Le frequenze presenti sono le stesse, si perde il modo in cui stanno insieme nel tempo. Misurando il livello ogni 50 ms, nell'originale oscilla di 2,0 dB e nella copia di 0,8 dB. Con $n = 10$ e il filtro della pioggia, 2,2 dB contro 0,2. Lo spettro quindi non basta a descrivere questi suoni.

## 6. Pioggia, tuoni, superfici

(pp. 113-114) Rispetto al 1999 ci sono più numeri:

| Suono evocato | Come si ottiene |
|---|---|
| acqua che bolle, vapori, vento su lastre | il suono grezzo, a bassa frequenza e banda stretta |
| grande fuoco | $n > 9$: centinaia di piccoli pacchetti di lunghezza e ampiezza diverse |
| pioggia che comincia | filtro passa-alto del secondo ordine, taglio a 1-2 kHz che scende: le gocce sembrano più grandi e più fitte |
| superficie su cui piove | $n$: iterate alte fanno pensare a materiali elastici e risonanti, basse a superfici sorde |
| pioviggine o pioggia battente | $r > 3{,}8$ e passa-alto attorno a 2 kHz; decide l'ordine del filtro |
| grandine in arrivo | lo stesso, abbassando il taglio |
| tuono | taglio portato a 0 Hz |
| olio che frigge, bolle | piccoli cambi dei parametri, e un po' di rumore aggiunto dentro l'iterazione |

Nella pioggia che comincia, nota Di Scipio, non sembra cambiare il fenomeno ma **la posizione di chi ascolta**. Si percepisce un contesto, anche se immaginario. Un attributo fondamentale dell'immagine uditiva è la relazione causale fra i suoi elementi.

**In composizione** usa molte configurazioni, mosse a mano o da uno script che può essere a sua volta una funzione iterata. Il mondo sonoro è dichiaratamente sintetico e tende a essere percepito come naturale.

## 7. La rilevanza ecologica

(pp. 114-116) È la parte nuova.

**Parametri e percezione.** Di solito si pretende che uno strumento risponda in modo coerente: piccolo spostamento, piccolo cambiamento. È un comportamento lineare. Con la FIS il legame fra spazio dei parametri e spazio percettivo è instabile. Non si può prevedere il suono di una configurazione né trovare la configurazione di un suono voluto. Gli elementi naturalistici della sezione 6 sono diventati obiettivi solo dopo lunghe esplorazioni senza scopo.

Questa instabilità è anche il vantaggio: lascia emergere indizi percettivi delle relazioni strette fra i parametri.

**La sintesi granulare.** Di Scipio la considera il metodo in uso più adatto alle tessiture. Ma, da sola, non ha una dinamica:

- dal punto di vista tecnico appartiene ai metodi **additivi**, cioè a un dominio di operazioni lineari;
- il compito di chi la usa è mettere un comportamento dinamico coerente negli algoritmi che dispongono i grani;
- è difficile, e lo dimostrerebbe il fatto che molte applicazioni suonano come *cliché*;
- il suo punto di forza sta quindi nel **pannello di controllo** e non nell'operazione di sintesi.

La FIS lavora anch'essa nel micro-tempo, ma ha la dinamica dentro l'operazione. Chi la usa è portato a pensare alle forze che causano il suono, cioè al suo contesto. In questo senso l'approccio ha una **validità ecologica**: «l'ecologia del meccanismo che genera il suono riflette l'ecologia del fenomeno sonoro».

**Conclusioni.** Per creare suoni ambientali credibili bisogna modellare le proprietà percettive che nascono dalla dinamica del fenomeno. La dinamica del meccanismo di sintesi merita di essere studiata, perché si sente. Gli esperimenti sono empirici e meno formali di quelli della psicoacustica: lo dice l'autore.

## 8. Appunti per la tesi (non di Di Scipio)

**Una domanda diretta a PGE.** Se la granulare non ha dinamica propria, dove la mette PGE? Nelle mappe. La somma dei grani resta lineare, e la dinamica sta nel comando: durata, attesa e posizione di un grano dipendono da quelle del precedente. È una posizione intermedia:

| | Operazione di sintesi | Chi porta la dinamica |
|---|---|---|
| Granulare semplice | lineare | gli envelope disegnati a mano |
| Granulare con mappa caotica | lineare | la mappa, grano per grano |
| FIS | non lineare | l'operazione stessa, campione per campione |

Di Scipio stesso ha usato la posizione intermedia nel [1993](discipio-tisato1993.md). L'obiezione sui *cliché* riguarda quindi i controlli, e le mappe sono una risposta possibile. Se sia una buona risposta si decide ascoltando.

**La prova delle fasi a caso, sul dizionario.** Il controllo equivalente per una successione di unità è il rimescolamento: stesse unità, stesso numero di volte, ordine sorteggiato. Se le due versioni suonano allo stesso modo, la mappa non sta portando dinamica. Nella pagina su [Schwarz 2006](schwarz2006.md) c'è un pulsante per farlo.

**Validità ecologica e *mare-nostrum*.** Il brano usa materiale registrato, che le sue relazioni causali le ha già. Granulandolo si spezzano. La domanda che l'articolo lascia è quali di queste relazioni la mappa ricostruisce, e quali ne inventa.

## 9. Domande di ripasso

1. Perché sostituire la funzione non equivale a cambiare un parametro?
2. In che cosa una tessitura FIS differisce da un rumore con lo stesso spettro?
3. Perché la sintesi granulare è definita lineare?
4. Che cosa cambia, secondo Di Scipio, quando il filtro della pioggia scende?
5. Che cosa vuol dire validità ecologica in questo articolo?

<details>
<summary>Risposte</summary>

1. Cambiano le dipendenze fra i parametri e il loro rapporto con la percezione: si realizza un altro sistema dinamico.
2. Ha fluttuazioni d'ampiezza lente e un'articolazione interna, che dipendono da come le componenti stanno insieme nel tempo.
3. Il risultato è la somma dei grani: un grano non modifica gli altri.
4. La posizione di chi ascolta rispetto alla pioggia, e non la pioggia.
5. Che il meccanismo di sintesi ha relazioni interne confrontabili con quelle del fenomeno, e che l'orecchio le coglie.

</details>

## 10. Riferimenti citati da Di Scipio utili per proseguire

- D. Keller e B. Truax, «Ecologically-based Granular Synthesis», *Proc. ICMC 1998*: il tentativo di mettere la dinamica ecologica nei controlli della granulare.
- A. Di Scipio, «Formal Processes of Timbre Composition Challenging the Dualistic Paradigm of Computer Music», *Proc. ICMC 1994*: l'emergenza sonologica.
- I. Choi, «A Chaotic Oscillator as a Musical Signal Generator in an Interactive Performance System», *Journal of New Music Research*, 26(1) (1997): il seguito di [Mayer-Kress e altri](mayerkress1993.md).
- W. H. Warren e R. Verbrugge (nell'articolo è stampato «R. Warren»), «Auditory Perception of Breaking and Bouncing Events», *Journal of Experimental Psychology*, 10(5), 704-712 (1984).
