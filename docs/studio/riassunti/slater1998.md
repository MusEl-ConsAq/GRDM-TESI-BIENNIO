# Slater 1998: sintesi caotica del suono

Dan Slater, «Chaotic Sound Synthesis», *Computer Music Journal*, vol. 22, n. 2, estate 1998, pp. 12-19.

**Come leggere questi appunti.** Le equazioni (1), (2), (3a) e (3b) sono tutte quelle dell'articolo. I riquadri **Passaggio** e **Nota** sono miei, e la sezione 8 riguarda la tesi. La pagina interattiva è `pagine/slater1998.html`.

## L'articolo in breve

Slater lavora con macchine analogiche: sintetizzatori modulari Moog e Buchla e un calcolatore analogico. Mostra che ci si ottiene il caos senza costruire niente di nuovo, perché gli ingredienti necessari sono due:

1. un **anello**, cioè un'uscita che torna all'ingresso;
2. qualcosa di **non lineare** dentro l'anello.

La tecnica principale è la **FM caotica**: due oscillatori che si modulano la frequenza a vicenda. Con un solo collegamento è la modulazione di frequenza di sempre. Con due, aumentando gli accoppiamenti, si passa dalle sinusoidi a suoni complessi e infine al rumore.

## 1. Il caos e il calcolatore analogico

(pp. 12-13) Un sistema caotico è deterministico e molto sensibile alle condizioni iniziali. La misura è l'**esponente di Lyapunov**: la velocità media, in scala logaritmica, con cui due traiettorie vicine si allontanano. Se è positivo, il sistema è caotico. Fra gli esempi musicali: ottoni e ance suonati in certi modi, e la chitarra elettrica in forte feedback.

> **Passaggio.** Se due orbite distano $d_0$, dopo $n$ passi distano circa $d_0 e^{\lambda n}$. Con $\lambda = 0{,}5$ la distanza raddoppia ogni 1,4 passi; con $\lambda$ negativo si annulla.

Il calcolatore analogico risolve equazioni differenziali collegando con dei cavi integratori, sommatori e moltiplicatori. È il parente aerospaziale del sintetizzatore modulare, e lavora con tensioni compatibili. Collegati, i due danno **filtri caotici**: reagiscono all'ampiezza e alla forma del segnale in ingresso e producono frequenze che nell'ingresso non c'erano.

## 2. L'attrattore di Ueda

(p. 13)

$$\ddot x + k\dot x + x^3 = B\cos(\omega t) \tag{1}$$

È un oscillatore forzato: $k$ lo smorza, $B$ è la forza dell'ingresso, e la molla che lo richiama è cubica invece che lineare. Nel circuito ci sono due integratori in anello, come in un filtro a variabili di stato. Il blocco che lì inverte il segno qui è sostituito da uno che fa il cubo.

| | Filtro a variabili di stato | Ueda |
|---|---|---|
| Termine di richiamo | $x$ | $x^3$ |
| Se l'ingresso raddoppia | l'uscita raddoppia, uguale nella forma | l'uscita può cambiare carattere |
| Frequenze in uscita | quelle dell'ingresso | anche nuove |

![Mappa della FM e attrattore di Ueda](figure/slater1998/ordine-caos.png)

**Calcolati da me.** A destra l'attrattore di Ueda con $k = 0{,}05$ e $B = 7{,}5$, valori classici che l'articolo non dà: un punto a ogni periodo dell'ingresso (sezione di Poincaré). A sinistra la mappa della FM incrociata, spiegata nella sezione 4.

## 3. La logistica su un Moog

(pp. 13-16)

$$x_{n+1} = \lambda(x_n - x_n^2) \tag{2}$$

È la (3) di [May](may1976.md), con $\lambda$ al posto di $a$. È una regola a tempo discreto, ma Slater la costruisce con moduli analogici: tre amplificatori controllati in tensione fanno il quadrato, la sottrazione e la moltiplicazione per $\lambda$; un *sample and hold* tiene il valore fino al passo seguente. Il diagramma di biforcazione della figura 4 esce direttamente dal Moog su un oscilloscopio.

Ascoltata a velocità audio, con $\lambda$ che cresce:

- ciclo di due valori: un'onda quadra a metà della frequenza del campionatore;
- cicli di quattro, otto valori: si aggiungono ottave sotto;
- caos: rumore a gradini.

Regolando la lentezza di risposta del *sample and hold* il sistema smette di essere a passi netti, e il comportamento cambia in modo interessante.

## 4. La FM caotica

(pp. 14-16) Intorno al 1970 Slater compone un pezzo di 20 minuti con un piccolo Buchla a due oscillatori. Riascoltandolo anni dopo trova timbri che vanno dalla sinusoide al rumore bianco, e non riesce a rifarli con un campionatore moderno. Al centro c'erano i due oscillatori che si modulavano a vicenda. In forma digitale:

$$L_{n+1} = L_n e^{-i(k_1 \mathrm{Re}(R_n) + 2\pi(f_1/s))} \tag{3a}$$

$$R_{n+1} = R_n e^{-i(k_2 \mathrm{Re}(L_n) + 2\pi(f_2/s))} \tag{3b}$$

| Simbolo | Significato | Valore |
|---|---|---|
| $L_n$, $R_n$ | stato dei due oscillatori, numeri complessi; partono da 1 | |
| $f_1$, $f_2$ | frequenze | $-4050T$ e $800T + 200$ Hz |
| $k_1$, $k_2$ | accoppiamenti | $10000T$ e $20000T$ |
| $s$ | frequenza di campionamento | 44 100 |
| $T$ | l'unica manopola, senza unità | da 0,468 a 0,625 nell'esempio |

L'uscita è stereo: la parte reale di $L$ a sinistra, quella di $R$ a destra.

> **Passaggio: due fasi che si inseguono.** Moltiplicare per $e^{-i\theta}$ ruota un numero complesso senza cambiarne la lunghezza. Poiché $L$ e $R$ partono da 1, hanno sempre modulo 1 e conta solo il loro angolo. Chiamando gli angoli $\alpha$ e $\beta$:
>
> $$\alpha_{n+1} = \alpha_n - k_1\cos\beta_n - 2\pi f_1/s$$
>
> $$\beta_{n+1} = \beta_n - k_2\cos\alpha_n - 2\pi f_2/s$$
>
> L'uscita è $\cos\alpha_n$ e $\cos\beta_n$. La non linearità è il coseno, l'anello è lo scambio fra le due righe.

I casi semplici sono dentro la stessa formula:

- $k_1 = k_2 = 0$: due sinusoidi indipendenti;
- uno solo è zero: normale FM, niente caos;
- tutti e due diversi da zero: anello chiuso, caos possibile.

Lo spettrogramma ottenuto facendo crescere $T$ era sulla copertina della rivista: zone di rumore a larga banda alternate a zone di oscillazioni ordinate, con strutture simili ai raddoppi di periodo.

> **Nota: le unità degli accoppiamenti.** Prese alla lettera, con $k_1$ dell'ordine di 5000 **radianti** a ogni campione, le (3a) e (3b) danno rumore per qualunque $T$ dell'intervallo. Se $k_1$ e $k_2$ sono in hertz e si moltiplicano per $2\pi/s$, come le frequenze, il caos comincia attorno a $T = 0{,}8$, sopra l'intervallo della copertina. Con accoppiamenti doppi la mescolanza di ordine e caos descritta nell'articolo cade nell'intervallo giusto. Quale scala usasse il programma non si ricava dal testo. Nella pagina interattiva ho usato gli hertz.

Con $f_1 = 440$ Hz, $f_2 = 300$ Hz e accoppiamenti uguali, l'esponente di Lyapunov che ho misurato è:

| $k_1 = k_2$ (Hz) | 8000 | 10 000 | 12 000 | 14 000 | 16 000 |
|---|---|---|---|---|---|
| esponente per campione | 0,000 | 0,018 | 0,184 | 0,347 | 0,431 |

**Serve precisione.** I sistemi caotici hanno dettagli finissimi: Slater chiede un controllo dello 0,05% o migliore su frequenze e accoppiamenti. Con un potenziometro da dieci giri, il salto del contatto da una spira alla seguente può già dare un suono diverso.

## 5. Combinazioni

(pp. 16-17) Slater inserisce l'attrattore di Ueda in uno dei due collegamenti della FM. Ottiene quattro uscite, adatte alla quadrifonia, e una gamma di suoni più ampia di quella dei due sistemi presi da soli.

Con almeno quattro dimensioni e due esponenti di Lyapunov positivi si parla di **ipercaos**: le traiettorie si allontanano in più di una direzione. Un caso studiato sono due oscillatori di Van der Pol accoppiati, di cui la FM caotica è una variante.

## 6. Un modulo che non è mai esistito

(pp. 17-18) I sintetizzatori modulari nascono fra il 1965 e il 1980, prima che la teoria del caos si diffondesse. Slater immagina il modulo che si sarebbe potuto fare per il Buchla 200:

| Sezione | Che cosa fa |
|---|---|
| **Ueda** | con un esponente regolabile $x^k$ passa con continuità da filtro normale ($k = 1$) ad attrattore caotico ($k = 3$) |
| **Poincaré** | a ogni passaggio per zero di un segnale di riferimento campiona due ingressi: trasforma un suono caotico in una coppia di tensioni di controllo a gradini |
| **Logistica** | due circuiti, uno per l'audio e uno per le tensioni di controllo |

La sezione di Poincaré è un **ponte fra due scale temporali**: dal suono ricava una successione di valori lenti, coerenti con l'attrattore che sta suonando.

## 7. Analogico, digitale e domande aperte

(pp. 18-19) Il risultato è lo stesso nei due mondi, e gli algoritmi sono facili da programmare. Il limite dei sintetizzatori digitali del 1998 è la struttura: quasi tutti vietano gli anelli non lineari. L'eccezione citata è Kyma.

Le domande finali: che cosa succede con più di due oscillatori in anello o a stella? Con altre modulazioni al posto della FM? Con due Ueda accoppiati? Con un riverbero dentro l'anello?

## 8. Appunti per la tesi (non di Slater)

**La FM caotica come mappa.** Le due righe del Passaggio sono una mappa a due variabili, e a velocità di grano invece che di campione si scrivono in PGE con `type: custom`. Misurando gli angoli in giri:

```yaml
maps:
  m1:
    type: custom
    x: frac(x + 0.11 - r*cos(2*pi*y))
    y: frac(y + 0.07 - r*cos(2*pi*x))
    r: 0.5
pointer:
  position: (floor(100*m1)/100)
```

L'ho provata su `main` di PGE (commit `ace4ce8`) con 100 unità da 0,32 s, un grano ogni 0,1 s per 30 secondi:

| `r` | esponente di Lyapunov | prime unità scelte | unità diverse |
|---|---|---|---|
| 0,05 | 0,0 | 10, 21, 33, 47, 63, 78, 92, 4 | 95 |
| 0,3 | −0,05 | 51, 82, 96, 22, 61, 1, 11, 51 | 10 |
| 0,5 | 0,67 | 33, 74, 37, 99, 58, 20, 80, 39 | 96 |

È un comportamento che la logistica non ha. A `r` basso la mappa **scorre** il dizionario a passi quasi regolari e lo visita quasi tutto; a 0,3 si blocca su un ciclo di sette valori; a 0,5 salta. Con la logistica all'ordine corrispondono poche unità. Ho controllato le posizioni dei grani, non ho ascoltato il risultato.

**La sezione di Poincaré per scegliere unità.** Il suono di un sistema caotico può pilotare la scelta dei grani che gli si sovrappongono: a ogni passaggio per zero un valore, a ogni valore un'unità. In [Bidlack](bidlack1992.md) la stessa idea serve a ricavare note da Hénon-Heiles.

**La precisione.** Lo 0,05% di Slater vale anche per una partitura YAML: vicino a una finestra, la terza o quarta cifra di `r` decide se si sentono tre unità o cento. In un file di testo, però, quella cifra è scritta e si ritrova.

## 9. Domande di ripasso

1. Quali sono i due ingredienti senza i quali non c'è caos?
2. Perché con un solo collegamento la FM non è caotica?
3. In che cosa il filtro di Ueda differisce da un filtro lineare?
4. A che cosa serve il processore di Poincaré?
5. Perché nella (3a) l'ampiezza non cresce mai?

<details>
<summary>Risposte</summary>

1. Un anello di retroazione e una non linearità dentro l'anello.
2. Il modulatore non riceve niente dal modulato: l'anello è aperto.
3. Risponde all'ampiezza e alla forma dell'ingresso, e genera frequenze nuove.
4. A ricavare da un segnale audio caotico due tensioni di controllo lente.
5. A ogni passo il numero complesso viene solo ruotato: il suo modulo resta 1.

</details>

## 10. Riferimenti citati da Slater utili per proseguire

- G. Mayer-Kress e altri, «Musical Signals from Chua's Circuit» (1993): [riassunto](mayerkress1993.md).
- F. Moon, *Chaotic and Fractal Dynamics*, Wiley, 1992: per Ueda, Duffing e gli esponenti di Lyapunov.
- O. Rössler, «An Equation for Hyperchaos», *Physics Letters*, 71A, 155-157 (1979).
- G. Monro, «Fractal Interpolation Waveforms», *Computer Music Journal*, 19(1), 88-98.
