# Studio: mappe caotiche e suono

Materiale di studio per la tesi. Non entra nel PDF: la build legge solo `docs/sezioni/` e i file `.bib`.

**Per cominciare** apri `docs/studio/index.html` con un doppio clic. Le pagine funzionano senza rete, senza server e senza installare niente.

| Cartella | Che cosa contiene |
|---|---|
| `riassunti/` | un riassunto Markdown per articolo, con le equazioni e gli appunti per la tesi; le figure sono in `riassunti/figure/` |
| `pagine/` | una pagina interattiva per articolo, con grafici e suono |
| `banchi/` | i banchi di prova delle mappe di PGE, con lo YAML da copiare |
| `comune/` | quello che le pagine condividono: stile, grafici, equazioni, suono, caratteri |
| `verifica.js` | controlla equazioni e suono: `node docs/studio/verifica.js` |
| `verifiche/` | un file per pagina, con i controlli dei numeri scritti nel testo; li lancia `verifica.js` |

| Articolo | Riassunto | Pagina |
|---|---|---|
| May 1976 | [may1976](riassunti/may1976.md) | `pagine/may1976.html` |
| Truax 1990 | [truax1990](riassunti/truax1990.md) | `pagine/truax1990.html` |
| Bidlack 1992 | [bidlack1992](riassunti/bidlack1992.md) | `pagine/bidlack1992.html` |
| Di Scipio e Tisato 1993 | [discipio-tisato1993](riassunti/discipio-tisato1993.md) | `pagine/discipio-tisato1993.html` |
| Mayer-Kress e altri 1993 | [mayerkress1993](riassunti/mayerkress1993.md) | `pagine/mayerkress1993.html` |
| Dabby 1996 | [dabby1996](riassunti/dabby1996.md) | `pagine/dabby1996.html` |
| Slater 1998 | [slater1998](riassunti/slater1998.md) | `pagine/slater1998.html` |
| Di Scipio 1999 | [discipio1999](riassunti/discipio1999.md) | `pagine/discipio1999.html` |
| Di Scipio 2001 | [discipio2001](riassunti/discipio2001.md) | `pagine/discipio2001.html` |
| Di Scipio 2002 | [discipio2002](riassunti/discipio2002.md) | `pagine/discipio2002.html` |
| Schwarz 2006 | [schwarz2006](riassunti/schwarz2006.md) | `pagine/schwarz2006.html` |
| Truax 2008 | [truax2008](riassunti/truax2008.md) | `pagine/truax2008.html` |

## Aggiungere un articolo

1. Il riassunto va in `riassunti/<autore><anno>.md`, le figure in `riassunti/figure/<autore><anno>/`.
2. La pagina va in `pagine/` con lo stesso nome. Conviene copiarne una: i comandi si collegano con `data-k`, i grafici si fanno con `G` (`comune/grafici.js`), le equazioni stanno in `Mappe` (`comune/mappe.js`), il suono in `Suono` (`comune/suono.js`), unità, descrittori e selezione in `Corpus` (`comune/corpus.js`).
3. Se la pagina è lunga, la barra può dire in che sezione sei: `G.sezioni()` vuole un `id` su ogni `<section>` e gli elementi `sez-n`, `sez-t`, `sez-su` e `sez-giu` nella barra. La forma completa è descritta più sotto.
4. Le equazioni nuove si aggiungono a `verifica.js` con un numero preso dall'articolo.
5. Si aggiunge una voce in `index.html` e una riga qui.

Gli script sono classici, senza moduli: i moduli non si caricano aprendo un file con un doppio clic.

## Com'è fatta una pagina

L'esempio è `pagine/may1976.html`. Chi legge non sa ancora che cosa sta guardando, e la pagina deve bastargli.

**Il filo.** La testata dice in poche righe di che cosa parla la pagina e poi elenca le sezioni (`<ol class="filo">`), ciascuna con ciò che aggiunge alla precedente. Ogni sezione parte da una domanda che quella prima ha lasciato aperta. Si comincia dalla cosa più semplice che si può fare con un numero o con un suono, non dal grafico più ricco. L'ultima sezione riassume i grafici (assi e domanda a cui rispondono) e dice che cosa diventa tutto questo in PGE.

**I grafici.** Ognuno ha una legenda (`<dl class="leggi">`) che dice che cosa c'è sui due assi e che cosa vuol dire ogni segno. Dove serve, una frase calcolata (`<p class="adesso">`) descrive quello che si vede con i valori scelti in quel momento. Lo stesso colore vuol dire la stessa cosa in tutta la pagina. Un termine tecnico si spiega la prima volta che compare.

**La barra.** Resta in alto e contiene il titolo della sezione, i link alla precedente e alla successiva e tutti i comandi che cambiano più di un grafico o un grafico più lungo dello schermo. `data-usa` su ogni sezione dice quali comandi vi hanno effetto: gli altri si sbiadiscono, o spariscono con `solo-qui`. Non deve superare i 150 px su uno schermo largo.

**Gli esercizi.** Hanno un bottone che imposta i valori (`data-set`).

**La scrittura.** Frasi piane e concrete, senza trattini lunghi. I numeri sono calcolati, non stimati, e quelli scritti nel testo si controllano in `verifiche/<pagina>.js`. Ciò che dice l'autore dell'articolo, ciò che è della pagina e ciò che riguarda PGE si distinguono sempre.

## Da dove vengono i banchi

I quattro banchi sono nati come artifact e sono conservati, nella versione di progetto, in `docs/plans/mappe-caotiche-pagine/` di PythonGranularEngine. Questa copia usa le parti comuni, e lo YAML che mostra è quello del motore (`main`, commit `ace4ce8`). In 23 configurazioni ho confrontato i grani della pagina con quelli di PGE: coincidono in 21. Le altre due usano il seno e la tenda nel caos, dove dopo un centinaio di passi gli arrotondamenti separano i due calcoli.

I caratteri IBM Plex sono distribuiti con licenza SIL OFL (`comune/font/LICENSE.txt`), js-yaml con licenza MIT.
