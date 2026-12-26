# Mayer-Kress e altri 1993: segnali musicali dal circuito di Chua

Gottfried Mayer-Kress, Insook Choi, Nicholas Weber, Robin Bargar e Alfred Hübler, «Musical Signals from Chua's Circuit», *IEEE Transactions on Circuits and Systems II*, vol. 40, n. 10, ottobre 1993, pp. 688-695.

**Come leggere questi appunti.** L'equazione numerata è una sola, la (1). I riquadri **Passaggio** e **Nota** sono miei, e la sezione 8 riguarda la tesi. I grafici sono ricalcolati. La pagina interattiva è `pagine/mayerkress1993.html`.

## L'articolo in breve

[Bidlack](bidlack1992.md) usa un sistema caotico per scegliere note. Qui il sistema caotico **è** l'oscillatore: si ascolta direttamente la tensione di un circuito elettronico. Il circuito di Chua ha tre variabili e un componente non lineare. Cambiando una resistenza produce toni stabili, toni sporcati da rumore e rumore a larga banda.

Gli autori ne descrivono i suoni con parole da musicisti. Insistono su tre idee: il rumore che nasce vicino a un suono armonico ha caratteri diversi a seconda di **come** si arriva al caos; i transitori contano quanto gli attrattori; lo stesso attrattore dà timbri diversi a seconda di come lo si proietta.

## 1. Il circuito

(p. 690)

$$C_1\frac{dv_1}{dt} = G(v_2 - v_1) - g(v_1)$$

$$C_2\frac{dv_2}{dt} = G(v_1 - v_2) + i_3$$

$$L\frac{di_3}{dt} = v_2 + R_0 i_3 \tag{1}$$

| Simbolo | Significato | Valore nell'articolo |
|---|---|---|
| $v_1$, $v_2$ | tensioni sui due condensatori | |
| $i_3$ | corrente nell'induttore | |
| $C_1$, $C_2$ | capacità | 48 nF, 468 nF |
| $L$ | induttanza | 100 mH |
| $R_0$ | resistenza in serie all'induttore | 66 Ω |
| $G = 1/R$ | conduttanza; $R$ è la manopola | $R$ da 1,6 a 2,1 kΩ |
| $g(v_1)$ | corrente nel resistore non lineare | vedi sotto |

Senza $g$ sarebbe un normale circuito risonante che si spegne. Il resistore non lineare ha una curva fatta di segmenti. Al centro la pendenza è negativa (−0,764 e −0,4085 mA/V): la corrente va in senso contrario alla tensione, e il componente dà energia invece di consumarla. Conta il segno del prodotto fra le due, non la pendenza da sola: con i valori della pagina il componente dà energia fra circa −9 e +2,6 V, quindi anche in una parte dei tratti esterni. Più in là la consuma, e impedisce alle oscillazioni di crescere senza fine.

![La caratteristica del resistore non lineare](figure/mayerkress1993/resistore.png)

**Figura 2 dell'articolo, ridisegnata dai valori stampati.** La pendenza dei due tratti esterni non è data: l'ho letta dal disegno.

Di solito la curva è simmetrica. Qui è asimmetrica, perché gli autori alimentano l'amplificatore con due tensioni diverse. Uno dei due lobi dell'attrattore si restringe fin quasi a sparire, e compaiono molte oscillazioni stabili in mezzo al caos.

> **Nota: due correzioni necessarie per simularlo.**
>
> 1. **Il segno.** Come è stampata, la terza equazione fa crescere le oscillazioni senza limite: nella mia simulazione la tensione esplode in pochi millesimi di secondo. Con $L\frac{di_3}{dt} = -(v_2 + R_0 i_3)$ il circuito funziona.
> 2. **$R_0$.** Con 66 Ω e $R$ fra 1,6 e 2,1 kΩ non ho trovato la sequenza del fagotto descritta più avanti. Con 6,6 Ω la trovo, con altezze entro l'8% da quelle dell'articolo. Può essere un errore di stampa, ma non posso dimostrarlo.

## 2. Il rumore vicino al suono

(pp. 688-689) Il rumore c'è in ogni suono musicale: nell'attacco, nel soffio, nella grana. Con il circuito di Chua lo si aggiunge a un suono armonico spostandosi di poco nello spazio dei parametri. Il suo carattere dipende dalla strada che porta al caos.

| Strada verso il caos | Che cosa si sente |
|---|---|
| **Raddoppio del periodo** | l'altezza di partenza resta riconoscibile, il rumore riempie le frequenze **sotto** di essa |
| **Intermittenza** | un'altezza ferma con brevi interruzioni di rumore, che poi diventa continuo ma resta più debole dell'altezza |
| **Rottura del toro** | due altezze insieme, senza rapporto semplice fra loro: multifonici |

Per la prima strada gli autori propongono un termine. La frequenza che regge le sottoarmoniche si chiama **tenore** (*tenor*), perché in musica non c'è un nome per l'opposto della fondamentale: una frequenza che ha altre frequenze sotto di sé invece che sopra.

In tutti e tre i casi resta una forte componente armonica. Gli attrattori caotici a larga banda, invece, somigliano al rumore bianco.

## 3. Filtri e inviluppi senza filtri né inviluppi

(p. 689) Nella sintesi tradizionale il timbro si scolpisce dopo, con un filtro, e l'ampiezza con un inviluppo. Nel circuito di Chua alcuni cambi di parametro ridistribuiscono l'energia fra le bande senza spostare l'altezza, come farebbe un filtro. Altri portano l'orbita a cadere in un punto fisso:

- il tempo che impiega a fermarsi dà la forma dell'inviluppo;
- il modo in cui cade dà il timbro;
- se il transitorio è quasi periodico, il suono è una percussione intonata; se è intermittente, una percussione inarmonica.

La frase centrale dell'articolo è il confronto fra due mestieri: alla scienza interessano gli stati stazionari e asintotici, alla musica i transitori e le dinamiche a tempo finito.

> **Passaggio: perché un punto fisso ha un'altezza.** Vicino a un punto fisso il sistema si comporta come uno lineare, e le sue soluzioni hanno la forma $e^{\sigma t}\cos(\omega t)$. I due numeri vengono dagli autovalori complessi $\sigma \pm i\omega$: $\omega$ è la frequenza che si sente, $\sigma$ (negativo) è la velocità con cui si spegne.

## 4. Muovere la resistenza in fretta

(pp. 689-690) Gli autori costruiscono un resistore comandato dal computer, con un tempo di commutazione di 10 μs. Se la resistenza cambia così in fretta che l'attrattore non viene mai raggiunto, si ascolta solo il transitorio, che si può intendere come una **distorsione del segnale di comando**.

Nell'esempio della figura 1 la resistenza oscilla a 300 Hz con ampiezza crescente. Il suono cresce in volume e brillantezza tenendo l'altezza; verso la fine l'altezza salta in basso.

> **Nota.** Il testo dice che il salto è di circa 4:3, «roughly four semitones». Il rapporto 4:3 è una quarta giusta, cinque semitoni. Più avanti la resistenza è detta regolabile a «100 Hz»: con 10 μs di commutazione sarebbero 100 kHz.

Altri due temi sono solo accennati:

- **Somma di campi vettoriali.** Mescolando le equazioni di due sistemi si ottengono attrattori intermedi. Gli autori hanno interpolato fra un attrattore di Chua e quello di Lorenz, salvo un piccolo intervallo vuoto.
- **Isteresi.** A parità di parametri possono esserci più attrattori, e quale si raggiunge dipende da come ci si è arrivati. È come negli strumenti a fiato: la stessa pressione può dare note diverse a seconda di che cosa è successo un attimo prima.

## 5. La sequenza del fagotto

(pp. 691-693) In un certo intervallo della resistenza l'orbita gira più volte a spirale, allargandosi, poi fa un salto grande e ricomincia. L'altezza corrisponde al ciclo intero. Aumentando $R$ si aggiunge **un giro alla volta**, e l'altezza scende a gradini conservando il timbro «cavo» di uno strumento ad ancia doppia. È una sequenza di **aggiunta di periodo** (*period-adding*), diversa dal raddoppio di May.

| Resistenza (Ω) | 1695 | 1712 | 1737 | 1757 | 1773 | 1788 | 1822 | 1832 | 1842 |
|---|---|---|---|---|---|---|---|---|---|
| Altezza (Hz) | 243 | 169 | 132 | 108 | 91 | 78 | 69 | 61 | 55 |

![Sei suoni della sequenza](figure/mayerkress1993/fagotto.png)

**I primi sei suoni della figura 3, simulati da me.** Le resistenze sono dall'8 al 10% più alte di quelle misurate. Gli autori trovano uno scarto dello stesso segno, di «diversi punti percentuali», fra il loro circuito e la loro simulazione.

> **Passaggio: perché non è una scala armonica.** Un ciclo con $k$ giri dura circa $k$ volte un giro, più il tempo del salto, che è diverso. Se il salto durasse quanto un giro, le altezze starebbero nei rapporti $1/2, 1/3, 1/4\dots$ Dalla tabella: 243/132 = 1,84 invece di 2.

> **Nota.** Il testo dice che il segnale della riga 3 (132 Hz) sta un'ottava più un tono sotto quello della riga 1. Da 243 a 132 Hz ci sono 10,6 semitoni, meno di un'ottava. Da 243 a 108 Hz (la riga 4) ce ne sono 14: un'ottava più un tono.

La sequenza non è perfettamente ordinata: diminuendo la resistenza si incontrano 10, 9, 8, 8, 7, 6, 6, 5, 4, 5, 3, 4, 2 giri. Vicino a ogni finestra c'è anche la versione con il numero di giri raddoppiato.

Questi suoni sono stazionari. Non hanno attacco né fraseggio: somigliano alla parte tenuta di una nota di fagotto, non a una nota suonata.

## 6. La proiezione come timbro

(p. 693) L'orbita vive in tre dimensioni, il suono in una. Ascoltare $v_1$ o $i_3$ vuol dire proiettare la stessa curva su assi diversi. L'altezza non cambia; cambiano brillantezza, formanti e peso delle altezze secondarie. Nell'esempio della figura 4 la $v_1$ è brillante e la $i_3$ molto più scura.

Si può anche scegliere un asse qualunque in mezzo. Per il fagotto è un controllo preciso: la spirale sta in un piano, il salto grande ne esce, e l'angolo di proiezione dosa piccole e grandi oscillazioni. Gli autori la chiamano una base geometrica per il missaggio.

## 7. Che cosa resta aperto

L'articolo è una ricognizione. Non c'è una prova d'ascolto, la mappa completa dei parametri manca, e i criteri per passare da un attrattore all'altro sono rimandati ad altri lavori. Gli esempi citati come «2.3» o «5.13» stanno in un articolo di Chua che qui non c'è.

## 8. Appunti per la tesi (non degli autori)

1. **Tre posizioni del caos.** Nel percorso che stai studiando il caos può stare in tre posti: sceglie eventi (Bidlack, Di Scipio e Tisato), muove un parametro a velocità intermedia (Truax), genera la forma d'onda (questo articolo, Slater, Di Scipio 1999). Indicizzare un dizionario è del primo tipo.
2. **Un attrattore può riempire il dizionario.** Registrando il circuito a molte resistenze si ottiene un corpus omogeneo, con un descrittore già noto: $R$. Una seconda mappa può sceglierne le unità. Il caos starebbe allora in tutti e due i livelli.
3. **La proiezione vale anche per le unità.** Una mappa a due variabili dà due successioni. Usare $x$, $y$ o una loro combinazione come indice cambia l'ordine delle unità senza cambiare la mappa. In PGE è un'espressione: con `henon` si scrive per esempio `(m1 + 2*m1.y)`. Bisogna mescolarle: `m1.y` da sola è 0,3 volte il valore precedente di `m1`, cioè la stessa successione, più piccola e in ritardo di un passo.
4. **L'aggiunta di periodo.** È un modo ordinato di allungare un ciclo. In una successione di unità, un giro in più vuol dire una frase con un elemento in più prima di ricominciare.

## 9. Domande di ripasso

1. Che cosa fa il tratto a pendenza negativa del resistore, e perché servono anche i tratti a pendenza positiva?
2. Che differenza c'è fra raddoppio e aggiunta di periodo, all'ascolto?
3. Che cos'è il «tenore», e perché serve una parola nuova?
4. Perché lo stesso attrattore può dare suoni diversi alla stessa altezza?
5. In che senso un punto fisso, dove non succede più niente, può essere musicalmente interessante?

<details>
<summary>Risposte</summary>

1. Dà energia al circuito e fa crescere le oscillazioni. I tratti esterni la tolgono e le tengono limitate.
2. Nel raddoppio compare un'ottava sotto. Nell'aggiunta il ciclo si allunga di un giro e l'altezza scende di un gradino ogni volta più piccolo.
3. È la frequenza che ha sottoarmoniche sotto di sé. «Fondamentale» indica il contrario: la frequenza più bassa di una serie.
4. Il suono è una proiezione dell'orbita su una retta. Cambiando la retta cambiano le proporzioni fra oscillazioni piccole e grandi, non la durata del ciclo.
5. Interessa la caduta: ha una frequenza, una durata e un timbro, come una percussione.

</details>

## 10. Riferimenti citati dagli autori utili per proseguire

- B. Truax, «Chaotic Non-linear Systems and Digital Synthesis», *Proc. ICMC 1990*: [riassunto](truax1990.md).
- L. O. Chua, «Global unfolding of Chua's circuits», *IEICE Trans. Fundamentals*, E76-A(5), 704-734 (1993): la raccolta di attrattori a cui si riferiscono i numeri degli esempi.
- X. Rodet, «Sound and music from Chua's circuit», *J. Circuits Syst. Comput.*, 3(2), 49-61.
- G. Mayer-Kress, R. Bargar e I. Choi, «Musical structures in data from chaotic attractors», *Proc. ICAD 1992*.
