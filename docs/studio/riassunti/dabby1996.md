# Dabby 1996: variazioni musicali da una mappatura caotica

Diana S. Dabby, «Musical variations from a chaotic mapping», *Chaos*, vol. 6, n. 2, 1996, pp. 95-107.

**Come leggere questi appunti.** Le equazioni da (1) a (11) sono tutte quelle numerate, con la numerazione dell'articolo. I riquadri **Passaggio** e **Nota** sono miei, e la sezione 8 riguarda la tesi. La pagina interattiva è `pagine/dabby1996.html`: lì si può fare la mappatura una nota alla volta e ascoltare le variazioni.

## L'articolo in breve

Gli altri lasciano correre un sistema caotico e ne traducono i valori in note. Dabby parte da un brano **già scritto**. Associa a ogni nota un punto di un'orbita caotica, poi fa passare accanto una seconda orbita, partita da poco lontano. Ogni punto della seconda orbita pesca la nota più vicina da un lato preciso.

Le due proprietà che ne vengono tengono insieme variazione e somiglianza:

- **inseguimento** (*tracking*): dove le due orbite restano vicine, le note restano al loro posto;
- **legame** (*linking*): anche dove si separano, escono solo note che nel brano c'erano già.

Per la tesi è il precedente più vicino all'idea di **indicizzare**: la mappa non genera valori, consulta una tabella.

## 1. La mappatura

(p. 96) **Primo passo: l'orbita di riferimento.** Si integrano le equazioni di Lorenz con Runge-Kutta del quarto ordine, passo $h = 0{,}01$, partendo da $(1, 1, 1)$:

$$\dot x = \sigma(y - x) \tag{1}$$

$$\dot y = rx - y - xz \tag{2}$$

$$\dot z = xy - bz \tag{3}$$

con $r = 28$, $\sigma = 10$, $b = 8/3$. Si ottiene una successione $x_1, x_2, \dots$ Alla prima nota del brano si associa $x_1$, alla seconda $x_2$, e così via. L'asse $x$ diventa un **asse delle altezze**: in certi punti c'è scritta una nota.

**Secondo passo: l'orbita nuova.** Si parte da un punto un po' diverso e si ottiene $x'_1, x'_2, \dots$ A ogni $x'_j$ si assegna una nota:

$$f(x'_j) = p_{g(j)} \tag{4}$$

dove $g(j)$ è l'indice $i$ del più piccolo $x_i$ tale che $x_i \geq x'_j$.

In parole: ci si mette in $x'_j$, si guarda **verso destra** e si prende la prima nota che si incontra.

### L'esempio dell'articolo

La nuova orbita parte da $(0{,}999; 1; 1)$. Le prime otto note coincidono con l'originale. Alla nona qualcosa cambia:

![La mappatura alla nona e alla dodicesima nota](figure/dabby1996/mappatura.png)

**Ridisegnato dai numeri della figura 1.** Il nono valore nuovo è 15,27. Ha superato di un centesimo il segno della nona nota, 15,26, che portava il C3. Il primo segno a destra è 15,73, quello della nota 93, un D4: la variazione prende quella nota, che nel Preludio arriva molto più avanti. Alla dodicesima nota succede lo stesso con la 142.

> **Nota sui nomi delle note.** Dabby chiama C3 il do centrale. Nella pagina interattiva il do centrale è do4, quindi gli stessi suoni hanno un numero in più.

> **Passaggio: perché la regola è «a destra» e non «la più vicina».** La regola rende asimmetrici i due casi. Se $x'_j$ è un po' **minore** di $x_j$, il primo segno a destra è proprio quello di $x_j$ e la nota non cambia. Se è un po' **maggiore**, quel segno è già alle spalle e la nota cambia quasi certamente. Con «la più vicina», due orbite molto vicine darebbero sempre lo stesso brano.

### Quando le orbite si inseguono

(p. 97) Riassumendo, con la differenza $x_i - x'_i$:

| Differenza | Risultato |
|---|---|
| zero | stessa nota, salvo valori ripetuti |
| positiva e piccola | stessa nota |
| positiva e grande | può esserci un altro segno in mezzo: nota diversa |
| negativa | quasi sempre nota diversa |

Il legame con l'originale c'è sempre, anche quando l'inseguimento si perde: la tabella contiene solo note del brano.

## 2. Le variazioni sul Preludio in do maggiore di Bach

(pp. 97-99)

| | Variazione 1 | Variazione 2 | Variazione 3 |
|---|---|---|---|
| Note del brano usate | 176 (11 battute) | 176 | 545 (tutto il Preludio) |
| Nuova partenza | $(0{,}999; 1; 1)$ | $(1{,}01; 1; 1)$ | $(1; 0{,}9999; 0{,}9)$ |
| Passo $h$ | 0,01, un valore ogni 5 | 0,01, un valore ogni 5 | 0,001, tutti i valori |
| Decimali tenuti | 2 | 2 | 6 |
| Note al loro posto | 145 | 98 | 41 |

Ritmo, tempo e dinamica restano quelli dell'originale: cambia solo l'ordine delle altezze. La variazione 2 parte dieci volte più lontano della 1, e se ne allontana di più.

Dabby analizza le variazioni con gli strumenti dell'armonia. Nella 1 trova un'appoggiatura, una linea di basso e una settima di dominante che Bach avrebbe riconosciuto, anche se le avrebbe trattate in altro modo. Nella 3 il disegno si confonde di più, ma suggerisce cinque idee: bassi anticipati, linee sovrapposte, note ribattute, progressioni, e una trasposizione del motivo B-A-C-H.

> **Nota: che cosa riesco a riprodurre.** La regola (4) applicata ai numeri stampati nella figura 1 dà esattamente le sue note. Le orbite invece non coincidono del tutto: il mio Runge-Kutta, con gli stessi parametri, dà $x_4 = 3{,}74$ dove l'articolo stampa 3,67. Le note al loro posto mi risultano quindi 159, 93 e 78 invece di 145, 98 e 41. La tendenza è la stessa, i conteggi no.

**Un caso da gestire.** Se $x'_j$ supera tutti gli $x_i$, a destra non c'è niente. Nella variazione 3 succede da 342 a 350 (a me da 344 a 351). Dabby suggerisce di inserire una nota a mano o di rimettere quella originale.

## 3. Come la usa chi compone

(pp. 97-103) La tecnica è un **generatore di idee**, alla pari di inversione e retrogrado. Chi compone accetta, modifica o scarta. Con la variazione 3 Dabby mostra il passaggio: una progressione appena suggerita viene riscritta in modo regolare.

Applicata al primo Preludio di Gershwin lascia al loro posto 361 eventi su 435, accordi compresi. La nuova orbita parte da $(1{,}0005; 1; 1)$. Un accordo conta come un evento solo e non si divide.

In una serie di concerti-conferenza i musicisti non erano mai d'accordo su quali variazioni fossero più musicali. A due pianisti specialisti di Bach piacevano quelle su Bach. Un percussionista della Boston Symphony preferiva il Gershwin, perché «superava l'originale».

La seconda applicazione è una **partitura che cambia** da un'esecuzione all'altra, pur restando riconoscibile. *Variations to a Theme* (1995), per pianoforte, può chiudersi con il Preludio di Bach o con diverse sue variazioni.

## 4. Che cosa regola la distanza dall'originale

(pp. 102-104)

| Fattore | Effetto |
|---|---|
| Distanza fra le partenze | più grande, meno somiglianza; oltre un certo punto il risultato può non interessare |
| Passo $h$ troppo grande (0,1) | i valori si separano subito e l'inseguimento sparisce |
| Passo $h$ troppo piccolo (0,001) | i segni sull'asse sono fittissimi e l'inseguimento diventa difficile, soprattutto se l'orbita gira molte volte |
| Arrotondamento | con pochi decimali più note cadono sullo stesso punto |

Quando più note hanno lo stesso $x$, vince quella con l'**indice più alto**. È una scelta voluta: aumenta la probabilità di ottenere una nota diversa.

Un esempio di scelta sbagliata: partendo da $(-10, -10, -10)$, il Preludio comincia con 235 ripetizioni dell'accordo finale. L'orbita nuova resta a lungo a sinistra di tutti i segni, e il primo a destra è sempre lo stesso.

**Serve il caos?** Con $r = 350$ il sistema di Lorenz è periodico. Una partenza vicinissima al ciclo restituisce il Preludio intatto: senza sensibilità alle condizioni iniziali non c'è variazione.

**Mescolare due brani.** Si mettono in fila il brano A e il brano B e si applica la tecnica all'insieme. La parte finale della variazione contiene elementi di tutti e due.

## 5. Oltre la musica: qualunque sequenza

(p. 104) La mappatura non sa che cosa sta spostando. Al posto delle altezze si può mettere una successione di simboli $s_1, \dots, s_N$:

$$f(x'_j) = s_{g(j)} \tag{5}$$

Gli esempi dell'articolo sono sequenze di DNA, parole, pixel, tessiture. Con gli assi $y$ e $z$ si possono variare anche durate e dinamiche.

## 6. Quale sistema caotico

(pp. 104-105) Dabby prova altri due sistemi. Il primo è un secondo modello di Lorenz, con $a = 0{,}25$, $b = 4$, $F = 8$, $G = 1$:

$$\dot x = -y^2 - z^2 - ax + aF \tag{6}$$

$$\dot y = xy - bxz - y + G \tag{7}$$

$$\dot z = bxy + xz - z \tag{8}$$

Il secondo è quello di Rössler, con $a = b = 0{,}2$ e $c = 5$:

$$\dot x = -y - z \tag{9}$$

$$\dot y = x + ay \tag{10}$$

$$\dot z = b + z(x - c) \tag{11}$$

Per confrontarli disegna la differenza $x - x'$ nel tempo. Un sistema adatto alterna spesso valori positivi (che conservano) e negativi (che cambiano), tenendoli piccoli.

![Differenza fra le due orbite nei tre sistemi](figure/dabby1996/differenze.png)

**Figura 9 ricalcolata**, con partenze $(1, 1, 1)$ e $(0{,}999; 1; 1)$ e 1000 passi da 0,01. La differenza cambia segno 30 volte nel primo sistema, 4 nel secondo e 3 nel terzo. È il motivo per cui Dabby preferisce il primo, pur avvertendo che dalla figura non si traggono conclusioni definitive.

## 7. Conclusione di Dabby

(p. 105) La tecnica non produce eventi casuali: crea un insieme ricco di variazioni dell'originale, che poi si sviluppa e si interpreta. Dalla scelta della partenza dipende se i legami con l'originale restano o si perdono.

## 8. Appunti per la tesi (non di Dabby)

**Perché è il precedente giusto.** Il suggerimento dell'insegnante è *indicizzare con mappe caotiche dizionari di sintesi concatenativa*. Qui c'è già un indice caotico: una tabella di elementi messi lungo un asse e una traiettoria che la consulta. La (5) dice che gli elementi possono essere qualunque cosa, e quindi anche unità sonore.

**In che cosa differisce dall'indice diretto.** Le due strade, a confronto:

| | Indice diretto, $i_t = \lfloor N X_t \rfloor$ | Mappatura di Dabby |
|---|---|---|
| Chi mette in ordine le unità | un descrittore | l'orbita di riferimento, quindi il tempo dell'originale |
| Che cosa si riconosce | il tipo di suono | la registrazione di partenza |
| Parametro che regola la distanza | $r$, dal ciclo al caos | la distanza fra le due partenze |
| Se il parametro è nullo | una sola unità, o un ciclo | l'originale intatto |

La seconda ha una proprietà che l'altra non ha: un cursore che va **da una registrazione riconoscibile alla sua dispersione**. È la stessa domanda di [Truax 2008](truax2008.md), quanto si può trasformare un paesaggio prima che non si riconosca più.

**Una prova.** Ho tagliato una scena di 10 secondi in 100 frammenti da 100 ms e ho applicato la mappatura (Lorenz, un valore ogni 5 passi, due decimali):

| Distanza della partenza | 0,0001 | 0,001 | 0,01 | 0,1 |
|---|---|---|---|---|
| Frammenti rimasti al loro posto, su 100 | 94 | 92 | 65 | 24 |
| Frammenti diversi usati | 94 | 92 | 72 | 54 |

Anche con distanza minima 6 frammenti cambiano, per via dell'arrotondamento a due decimali: i valori ripetuti prendono l'ultimo indice. Con sei decimali e la stessa partenza, l'originale torna identico. Ho contato i frammenti, non ho giudicato il risultato all'ascolto.

**In PGE.** Oggi non si può scrivere: le mappe hanno al massimo due variabili (Lorenz ne ha tre) e un'espressione non può cercare in una tabella. Servirebbe preparare fuori la lista delle posizioni e passarla come envelope a gradini a `pointer.position`. La pagina interattiva scrive quello YAML, e PGE lo carica.

## 9. Domande di ripasso

1. Perché la mappatura guarda solo a destra di $x'_j$?
2. Che differenza c'è fra inseguimento e legame?
3. Perché a parità di $x$ vince la nota con l'indice più alto?
4. Perché con un'orbita periodica la tecnica non funziona?
5. Che cosa si vede nel grafico di $x - x'$, e che forma dovrebbe avere?

<details>
<summary>Risposte</summary>

1. Così una piccola differenza in un verso conserva la nota e nell'altro la cambia. La variazione nasce da questa asimmetria.
2. L'inseguimento lascia una nota al suo posto, e c'è solo dove le orbite sono vicine. Il legame garantisce che ogni nota venga dal brano, e c'è sempre.
3. Per aumentare la probabilità che esca una nota diversa dall'originale.
4. Due partenze vicine restano vicine: si ottiene di nuovo il brano di partenza.
5. Se la nuova orbita cade prima o dopo quella di riferimento. Deve alternare spesso i due segni e restare piccola.

</details>

## 10. Riferimenti citati da Dabby utili per proseguire

- D. S. Dabby, *Musical Variations from a Chaotic Mapping*, tesi di dottorato, MIT, 1995: contiene anche l'estensione a ritmo e dinamica.
- J. Pressing, «Nonlinear maps as generators of musical design», *Computer Music Journal*, 12(2), 35-46 (1988).
- R. Bidlack (1992): [riassunto](bidlack1992.md). B. Truax (1990): [riassunto](truax1990.md). G. Mayer-Kress e altri (1993): [riassunto](mayerkress1993.md).
- A. Di Scipio, «Composing by exploration of non-linear dynamical systems», *Proc. ICMC 1990*. È già nella tua biblioteca.
