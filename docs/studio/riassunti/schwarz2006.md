# Schwarz 2006: la sintesi concatenativa, i primi anni

Diemo Schwarz, «Concatenative Sound Synthesis: The Early Years», *Journal of New Music Research*, vol. 35, n. 1, 2006, pp. 3-22.

**Come leggere questi appunti.** Le equazioni (1), (2) e (3) sono tutte quelle dell'articolo. È una rassegna, e il suo valore sta nella classificazione: la tabella dei sistemi è condensata, e per i dettagli conviene tornare al testo. I riquadri **Passaggio** e la sezione 8 sono miei. La pagina interattiva è `pagine/schwarz2006.html`.

## L'articolo in breve

La **sintesi concatenativa** (CSS) parte da un grande archivio di suoni tagliati in **unità**, ciascuna descritta da numeri o etichette (**descrittori**). Un algoritmo sceglie la successione di unità che somiglia di più a un **bersaglio**, e le unità si mettono in fila.

I metodi di sintesi abituali partono da un modello del segnale, e nessun modello riproduce tutti i dettagli di un suono vero. Qui i dettagli ci sono già, perché sono registrazioni. Il problema si sposta dal *costruire* allo *scegliere*.

È il testo che definisce il vocabolario della tesi: che cos'è un'unità, che cos'è un dizionario (qui *corpus*), che cosa vuol dire selezionare.

## 1. A che cosa serve

(p. 4)

| Applicazione | In che cosa consiste |
|---|---|
| Sintesi strumentale ad alto livello | da una partitura a un'esecuzione con transizioni naturali, prese da contesti simili |
| Risintesi | un suono dato viene ricostruito con suoni d'archivio (*audio mosaicing*) |
| Tessiture e ambienti | si prolunga all'infinito una registrazione d'ambiente conservandone il carattere |
| **Sintesi libera** | si disegna una traiettoria nello spazio dei descrittori e si esplora un corpus eterogeneo |

La quarta è quella che riguarda la tesi.

## 2. Come funziona un sistema

(pp. 4-7)

```mermaid
flowchart TD
  S[Suoni sorgente] --> A[Analisi: segmentazione e descrittori]
  P[Partitura o suono da imitare] --> B[Bersaglio]
  A --> D[(Database di unità)]
  D --> C[Selezione delle unità]
  B --> C
  C --> T[Sintesi: trasformazione e concatenazione]
```

**Lo schema della figura 2, semplificato.**

**Analisi.** Il suono si taglia in unità: allineandolo alla partitura, cercando transitori e cambi di spettro, oppure in pezzi uguali. I descrittori possono essere:

- **categorici**: l'appartenenza a una classe, per esempio lo strumento;
- **statici**: un valore solo per l'unità;
- **dinamici**: variano dentro l'unità, e vanno ridotti a pochi numeri. Di solito si tiene solo la media; alcuni sistemi tengono anche pendenza, minimo, massimo, spettro della curva.

**Corpus.** È la parte del database scelta per una particolare sintesi.

**Bersaglio.** Una successione di unità desiderate, con alcuni descrittori specificati. Quelli non specificati non influenzano direttamente la scelta.

**Sintesi.** Le unità scelte si uniscono con una breve dissolvenza incrociata, eventualmente trasformate. Ogni trasformazione degrada il suono: più il corpus è grande, meno ne servono.

## 3. La scelta delle unità

(pp. 5-7) È la parte che contiene tutta l'«intelligenza» del sistema.

### Distanza dal bersaglio

Quanto l'unità $u_i$ somiglia a quella voluta $t_t$. È una somma pesata su $p$ descrittori:

$$C^t(u_i, t_t) = \sum_{k=1}^{p} w^t_k C^t_k(u_i, t_t) \tag{1}$$

Si può guardare anche il contesto, cioè le $r$ unità prima e dopo, con pesi $w^x_j$ che calano con la distanza $j$:

$$C^x(u_i, t_t) = \sum_{j=-r}^{r} w^x_j C^t(u_{i+j}, t_{t+j}) \tag{2}$$

Quasi sempre si usa la distanza euclidea, normalizzata sulla deviazione standard, e $r = 0$.

> **Passaggio: perché normalizzare.** Il centroide va da decine a migliaia di hertz, il livello da −60 a 0 dB. Senza normalizzare, una differenza di 50 Hz peserebbe più di una di 40 dB. Dividendo per la deviazione standard del corpus, ogni descrittore conta per quanto è grande lo scarto rispetto al solito.

### Distanza di concatenazione

Quanto è brusca la giunta fra due unità, su $q$ descrittori:

$$C^c(u_i, u_j) = \sum_{k=1}^{q} w^c_k C^c_k(u_i, u_j) \tag{3}$$

Due unità già consecutive nell'archivio hanno distanza zero. Se una frase intera del corpus corrisponde al bersaglio, viene quindi scelta intera.

### Tre modi di scegliere

| Modo | Come funziona | Limite |
|---|---|---|
| **Locale** | per ogni bersaglio l'unità più vicina | ignora le giunte |
| **Globale** (cammino minimo) | l'algoritmo di Viterbi trova la successione con la somma minima di (1) o (2) e (3) | non funziona in tempo reale |
| **A vincoli** | si parte da una soluzione e la si corregge finché rispetta le regole | è iterativo; permette regole musicali, come «non ripetere» |

> **Passaggio: locale e globale a confronto.** Ho costruito un piccolo corpus sintetico (320 unità da 100 ms, due descrittori) e un bersaglio di 80 passi, diverso da quello della pagina interattiva: i numeri là sono altri, l'andamento è lo stesso. Valori medi per passo:
>
> | Scelta | distanza dal bersaglio | salto alle giunte | giunte già naturali |
> |---|---|---|---|
> | locale | 0,028 | 0,201 | 0 su 79 |
> | globale, peso giunte 1 | 0,039 | 0,040 | 9 su 79 |
> | globale, peso giunte 10 | 0,161 | 0,007 | 30 su 79 |
>
> Con peso 1 il salto alle giunte si riduce a un quinto, e il bersaglio si segue un po' peggio. Con peso 10 il sistema preferisce riprodurre pezzi di archivio, e il bersaglio conta sempre meno.

## 4. Confini con altri campi

(pp. 7-8) La sintesi della voce è circa dieci anni più avanti, e da lì viene l'algoritmo di selezione (Hunt e Black, 1996). Il trasferimento alla musica non è immediato:

- la voce è già divisa in fonemi; per la musica una divisione naturale in generale non c'è;
- nella musica gli istanti contano, e nella voce la durata viene dalle unità;
- alla voce si chiedono intelligibilità e naturalezza, alla musica espressione e sperimentazione.

## 5. La mappa dei metodi

(pp. 8-16) Schwarz ordina i sistemi su due assi: quanto è strutturata l'**analisi** e quanto è automatica la **selezione**. Insieme dicono quanto un metodo è «guidato dai dati».

| Gruppo | Analisi e selezione | Esempi |
|---|---|---|
| 1 | a mano | musique concrète; Étude di Stockhausen (1952); *Williams Mix* di Cage, circa 600 registrazioni in 6 categorie; *Analogique B* di Xenakis; Plunderphonics |
| 2 | corrispondenza fissa | campionatori, **sintesi granulare**, Synful, Vienna Symphonic Library |
| 3 | somiglianza fra spettri | La Légende des siècles, Sound Clustering, Input Driven Resynthesis |
| 4 | somiglianza fra segmenti | Soundscapes, Soundmosaic, Granuloop, MATConcat |
| 5 | descrittori, scelta diretta in tempo reale | MoSievius, **CataRT**, frelia |
| 6 | descrittori ad alto livello, scelta mirata o stocastica | mosaici MPEG-7, SoundSpotter, NAG |
| 7 | descrittori e selezione completamente automatica | Caterpillar, Musical Mosaicing, Ringomatic, Audio Analogies |

Tre casi da tenere presenti.

**Xenakis, *Analogique B*** (1958-59). Frammenti di nastro scelti con un processo **stocastico**: la selezione non segue un bersaglio suono per suono.

**La sintesi granulare** (p. 12). Per Schwarz è guidata dai dati in modo rudimentale. Non c'è analisi, la dimensione dell'unità è arbitraria, e scegliere vuol dire solo indicare una posizione in un file. Aggiunge però che l'esplorazione interattiva tipica della granulare si potrebbe unire a un'analisi preliminare, per prendere i grani dove il suono ha le caratteristiche volute.

**CataRT** (2005, p. 14). È quell'unione: le unità stanno in uno spazio di descrittori, e suonano quelle più vicine a un cursore. L'autore la dice vicina a una sintesi granulare diretta dai dati.

## 6. I problemi aperti nel 2006

(pp. 16-18)

| Tema | Problema |
|---|---|
| Segmentazione | decide tutto il resto; per i suoni generici l'automazione è agli inizi; l'ideale sarebbe non fissarla in anticipo |
| Descrittori | quali servono davvero? come passare da un insieme di numeri a una somiglianza **percepita**? |
| Archivi | sono piccoli (un'ora e mezza in Caterpillar); restano le questioni di diritto d'autore |
| Apprendimento | ricavare dai dati le distanze, i pesi e la probabilità di passare da un gruppo di unità a un altro |
| Tempo reale | gli algoritmi globali non lo permettono |
| Giunte | la dissolvenza semplice basta per cominciare |

Sul tempo reale c'è un'osservazione da sottolineare (p. 18). Il modo più ovvio di navigare un corpus è una **traiettoria nello spazio dei descrittori**, ma quello spazio è popolato in modo rado e irregolare. Un modello più adatto potrebbe essere la navigazione in un **grafo di gruppi di unità**. E resta da trovare un buon equilibrio fra comportamento generativo del sistema e guida di chi lo usa.

## 7. Conclusione

(pp. 18-19) Molti hanno reinventato la stessa idea senza conoscersi. La sintesi vocale è arrivata alla maturità quando ha avuto archivi grandi, fino a dieci ore per una voce sola in un solo stile. Alla musica serve molto di più, perché gli strumenti e i modi di suonarli sono tanti.

## 8. Appunti per la tesi (non di Schwarz)

**Dove si inserisce la mappa caotica.** Nello schema della sezione 2 ci sono due punti in cui può entrare:

1. **al posto della selezione**: la mappa dà direttamente il numero dell'unità, in un dizionario ordinato;
2. **al posto del bersaglio**: la mappa genera una traiettoria nei descrittori, e la selezione normale cerca l'unità più vicina.

La prima è semplice e ignora le giunte. La seconda conserva il resto del sistema, pesi e distanza di concatenazione compresi.

**C'è un vuoto?** Nella rassegna nessun sistema sceglie le unità con una mappa caotica: ho cercato nel testo le parole sul caos e sulla non linearità, e non compaiono. Ci sono selezioni stocastiche. Questo non prova che nessuno l'abbia fatto: la rassegna non cita nemmeno [Di Scipio e Tisato 1993](discipio-tisato1993.md), dove un'equazione caotica sceglie il punto di lettura in un file. Lì però il file non è analizzato e non ci sono descrittori. Di Scipio compare solo per un saggio su *Analogique*.

La formulazione prudente per la tesi è quindi: puntatore caotico su un file, già fatto nel 1993; mappa caotica su un corpus **descritto e ordinato**, non trovata in questa rassegna.

**L'avvertimento di p. 18 vale per noi.** Una traiettoria di Hénon nel piano dei descrittori attraversa zone vuote. Nella pagina interattiva, con 320 unità e 120 passi, la traiettoria di Hénon usa solo 42 unità diverse: molti punti diversi cadono sulla stessa unità vicina. L'indice su dizionario ordinato non ha zone vuote, perché l'ordine le toglie, ma perde la distanza fra un'unità e l'altra.

**L'indice in PGE.** La pagina salva il dizionario ordinato per centroide come file unico e scrive lo YAML che lo legge:

```yaml
maps:
  m1: {type: logistic, r: 3.9}
grain:
  duration: 0.1
  iot: 0.1
  envelope: rectangle
pointer:
  position: (floor(320*m1)/320)
```

Provato su `main` di PGE (commit `ace4ce8`): le prime unità sono 167, 311, 32, 114, 286, 115, 287, 112, le stesse della pagina. Quante unità diverse si usano, su 320:

| `r` | in 120 passi | in 10 000 passi |
|---|---|---|
| 3,5 | 4 | 4 |
| 3,6 | 74 | 126 |
| 3,8 | 81 | 247 |
| 3,9 | 91 | 282 |
| 4 | 99 | 320 |

Solo a `r: 4`, e in tempi lunghi, si arriva a tutto il dizionario. Sotto, alcune unità non escono mai. Ho controllato le posizioni, non ho ascoltato il risultato.

**La durata dell'unità.** Un'unità lunga può far riconoscere la sorgente, una di poche decine di millisecondi molto meno. È da provare prima ancora di scegliere la mappa.

**Che cosa manca a PGE per la seconda strada.** Un'analisi del corpus e una ricerca dell'unità più vicina in due dimensioni. Oggi si possono fare fuori dal motore, preparando il dizionario prima.

## 9. Domande di ripasso

1. Che differenza c'è fra database, corpus e unità?
2. Che cosa misurano le distanze (1) e (3), e perché tirano in direzioni opposte?
3. Perché due unità consecutive hanno distanza di concatenazione zero?
4. Perché Schwarz mette la sintesi granulare fra i metodi a corrispondenza fissa?
5. Qual è il difetto della traiettoria nello spazio dei descrittori?

<details>
<summary>Risposte</summary>

1. L'unità è il pezzo di suono con i suoi descrittori. Il database contiene tutte le unità. Il corpus è la parte scelta per una sintesi.
2. La (1) la somiglianza con ciò che si vuole, la (3) la scorrevolezza della giunta. L'unità più somigliante raramente è quella che si attacca meglio alla precedente.
3. La transizione fra loro è quella registrata, quindi naturale per definizione.
4. Non analizza il suono e la scelta è solo una posizione in un file.
5. Lo spazio è popolato in modo irregolare: la traiettoria passa dove non ci sono unità.

</details>

## 10. Riferimenti citati da Schwarz utili per proseguire

- D. Schwarz, *Data-Driven Concatenative Sound Synthesis*, tesi di dottorato, Université Paris 6, 2004: la trattazione completa.
- A. Hunt e A. Black (1996): la selezione di unità nella sintesi vocale, da cui tutto deriva.
- A. Zils e F. Pachet, «Musical Mosaicing», DAFx 2001: la selezione come problema di vincoli.
- R. Hoskinson e D. Pai, «Manipulation and Resynthesis with Natural Grains», ICMC 2001: ambienti prolungati all'infinito.
- A. Di Scipio, «Formalization and Intuition in Analogique A et B» (2005).
- Di Schwarz hai già in biblioteca anche lo stato dell'arte sulla sintesi di tessiture sonore (2011).
