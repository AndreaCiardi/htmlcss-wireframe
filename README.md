# DevFest 2026 — HTML/CSS Wireframe

Sito di un evento tech immaginario, creato a scopo didattico: il **DevFest 2026** di Milano, sabato 12 dicembre 2026.
Il progetto è cresciuto in **4 versioni**, una per cartella. Ogni versione parte dalla precedente e aggiunge un livello: prima la struttura HTML, poi lo stile, poi l'interattività con JavaScript e infine un sito completo.

| Versione | Cartella | File | Cosa aggiunge |
|---|---|---|---|
| 01 | [01 html base](01%20html%20base/) | `index.html` | Struttura e contenuti in solo HTML |
| 02 | [02 html + stile](02%20html%20+%20stile/) | `index.html`, `style.css` | Grafica completa in CSS, carosello animato |
| 03 | [03 html + stile + js](03%20html%20+%20stile%20+%20js/) | `index.html`, `style.css`, `script.js` | Layout a due colonne e form d'iscrizione in JavaScript |
| 04 | [04 html steroidi](04%20html%20steroidi/) | `index.html`, `style.css`, `script.js`, `data.js`, `favicon/`, `ref/` | Redesign completo, nuovi contenuti, animazioni e funzionalità avanzate |

Le immagini sono nella cartella [img](img/): `img/Default/` per le versioni 01–03, `img/` e `img/Speakers/` per la versione 04.

---

## 01 · HTML base

Prima versione, scritta a mano **senza l'aiuto dell'IA**. Contiene solo HTML: non c'è un foglio di stile, l'unica formattazione è la larghezza delle immagini indicata direttamente nei tag (`width` e `style="display: inline;"`).

La pagina contiene, nell'ordine:

- **Intestazione** con il titolo "DevFest 2026" e il sottotitolo "Una giornata dedicata al mondo della tecnologia".
- **Presentazione**: tre immagini (keynote, laboratorio, networking), data e luogo e una breve descrizione della giornata.
- **Programma della giornata**: tabella con orario, attività e sala delle 4 sessioni (dal keynote delle 9:00 al talk sull'intelligenza artificiale delle 16:00).
- **La mia checklist**: elenco delle cose da fare prima dell'evento, segnate con ✓ o ✗.
- **Budget previsto**: tabella dei costi (biglietto, trasporto, pranzo) con riga del totale (70€).
- **Informazioni utili**: cosa portare, argomenti della conferenza e link alle risorse per prepararsi (MDN Web Docs e GitHub).
- **Immagini dell'evento**: due foto (sala conferenze e workshop).
- **Footer** con autore e nota sull'evento immaginario.

Le sezioni sono blocchi `<div>` separati da linee `<hr>`, con titoli `<h1>`–`<h4>`, tabelle, liste e link.

---

## 02 · HTML + stile

L'HTML è lo stesso della versione 01: sono stati tolti gli stili scritti nei tag delle immagini ed è stato collegato il nuovo file `style.css`, che contiene tutta la grafica.

**Tema e colori**
- Tema scuro in stile "neon" (ciano, viola e azzurro), con i colori, i raggi degli angoli e le transizioni salvati in **variabili CSS** (`:root`).
- Sfondo con gradienti radiali fissi e contenuto centrato con una larghezza massima di 1000px.
- Titolo principale con il testo colorato da un gradiente e sottotitolo a forma di "pillola".

**Sezioni**
- Ogni sezione è una card semitrasparente con sfocatura dello sfondo (`backdrop-filter`), bordo sottile e ombra; al passaggio del mouse il bordo si illumina.
- Le linee `<hr>` diventano sottili separatori sfumati.
- Il footer non è più una card: è testo centrato e più piccolo.

**Carosello automatico solo in CSS**
- Nella prima sezione le tre immagini si alternano in dissolvenza con una leggera zoomata (`@keyframes carouselFade`, ciclo di 12 secondi, un'immagine ogni 4 secondi).
- Con CSS Grid il carosello sta a sinistra e data e descrizione a destra.

**Tabelle, liste, link e immagini**
- Tabelle con intestazione a gradiente, righe alternate, evidenziazione al passaggio del mouse e riga del totale messa in risalto.
- Pallini delle liste colorati, link con sottolineatura tratteggiata che cambia colore al passaggio del mouse.
- Immagini con angoli arrotondati, ombra e un leggero sollevamento al passaggio del mouse.

**Selettori e responsive**
- Poiché l'HTML non ha classi, le singole sezioni vengono raggiunte con selettori strutturali (`body > div:first-of-type`, `:nth-last-of-type(2)`, `:last-of-type`).
- Sotto i 720px il carosello va sopra al testo; sotto i 640px si riducono margini e spaziature delle tabelle.

---

## 03 · HTML + stile + JS

Questa versione aggiunge la prima parte interattiva: un **form d'iscrizione simulato** scritto in JavaScript, senza librerie.

**Nuovo layout**
- La pagina è divisa in due colonne: i contenuti della versione 02 occupano i 2/3 a sinistra, il form sta in una barra laterale nel terzo di destra.
- Lo stile della versione 02 è stato adattato al nuovo layout (immagini della galleria affiancate) e c'è un nuovo blocco CSS per la barra laterale.

**Form in due passi** (`script.js`)
1. **Dati**: nome e cognome, email e ruolo/interesse (menu a tendina).
2. **Eventi**: caselle di spunta per scegliere a quali delle 4 sessioni del programma partecipare.

- Due etichette in alto ("1. Dati", "2. Eventi") indicano il passo attivo; i pulsanti "Avanti" e "Indietro" passano da un passo all'altro.
- **Validazione**: il nome è obbligatorio e l'email viene controllata con un'espressione regolare; nel secondo passo bisogna scegliere almeno un evento. Gli errori compaiono sotto ai campi e vengono letti dagli screen reader (`aria-live`).
- **Conferma**: il form viene nascosto e compare un messaggio personalizzato con nome, ruolo ed email e l'elenco degli eventi scelti.
- Il pulsante "Nuova simulazione" riporta il form allo stato iniziale; lo stesso reset avviene anche a ogni caricamento della pagina.

---

## 04 · HTML "steroidi"

L'ultima versione è un **redesign completo**: nuovi contenuti, nuova grafica e molte funzionalità in più. Resta HTML + CSS + JavaScript senza framework e senza build: si apre con doppio clic su `index.html` o con Live Server.

### Progettazione
- Prima di scrivere il codice sono stati preparati due documenti nella cartella `ref/`:
  - `DevFest-Milano-2026-brief.md`: il brief di progetto con contenuti, struttura delle pagine, funzionalità e fasi di lavoro;
  - `axiom_26_design_system.md`: il design system "Axiom 26", creato con **Google Stitch**.
- I contenuti sono stati scritti con l'aiuto di **Claude**. L'evento diventa "DevFest Milano 2026", alla 3ª edizione, alle Officine Lumière.
- Nuovo stile: superfici chiare, angoli netti, testi neri e un accento verde, font caricati da Google Fonts e dati tecnici in carattere monospaziato.
- Nuove immagini per tutto il sito, foto per ogni speaker (`img/Speakers/`) e una favicon con il logo "DF/26" (`favicon/`).

### Organizzazione del codice
- **`data.js`** contiene tutti i dati dell'evento: informazioni generali, numeri chiave, edizioni passate, sale, livelli, sessioni, speaker, biglietti, extra, sponsor, FAQ e checklist.
- **`script.js`** costruisce dai dati le sezioni della pagina (numeri, timeline, programma, speaker, biglietti, sponsor, FAQ) e gestisce tutte le funzionalità. È diviso in blocchi: utility, render dei contenuti, programma, countdown, planner, form d'iscrizione, tema, scroll e animazioni.
- **`style.css`** è diviso in blocchi numerati: variabili, base, bottoni, menu, una parte per ogni sezione, form, responsive e movimento ridotto.

### Navigazione e accessibilità
- **Menu verticale fisso** sul lato della pagina, con icone SVG, logo, link alle sezioni, pulsante "Iscriviti" e una barra che mostra quanto della pagina è stato letto. Il link della sezione visibile viene evidenziato.
- Su mobile il menu si apre con un pulsante "burger".
- **Tema chiaro / scuro** con pulsante dedicato. La scelta viene salvata nel browser (`localStorage`) e applicata prima che la pagina venga mostrata, così non si vede un cambio di colori al caricamento.
- Link "Vai al contenuto" per chi usa la tastiera, pulsante "torna su", attributi ARIA in tutta la pagina.

### Sezioni della pagina
- **Hero**: titolo che compare riga per riga, informazioni principali (data, orari, location), pulsanti "Iscriviti ora" ed "Esplora il programma", immagini e un **countdown** in tempo reale al keynote di apertura.
- **Numeri chiave**: contatori che si animano all'arrivo nella sezione, sfondo animato in 3D (**ShaderGradient**, caricato con React e three.js tramite import map; se non è disponibile resta un gradiente CSS) e una fascia di testo che scorre all'infinito.
- **L'evento**: presentazione e timeline delle edizioni, con scorrimento orizzontale.
- **Programma**: griglia per fascia oraria con scorrimento orizzontale, filtri per sala e per livello, posti rimasti nei workshop, sessioni in corso evidenziate durante l'evento e una finestra (`<dialog>`) con il dettaglio di ogni sessione.
- **Speaker**: schede con foto e sessioni di ogni speaker, a scorrimento orizzontale.
- **Biglietti**: tipi di biglietto con prezzo e posti rimasti; ogni biglietto apre il form già compilato con quella scelta.
- **Location**: mappa, come arrivare, orari e servizi della sede.
- **Informazioni utili**.
- **Planner**: la checklist e il budget delle versioni precedenti diventano interattivi. Si spuntano le voci e si calcola il budget (biglietto, pranzo, trasporto, altro); tutto viene salvato nel browser.
- **Galleria**: foto a scorrimento orizzontale con effetto parallax.
- **Sponsor**, divisi per livello.
- **FAQ**: domande ad apertura animata; aprendone una si chiudono le altre.
- **Footer**.

### Form d'iscrizione
Il form della versione 03 diventa un **pannello laterale** che entra e esce da destra con un'animazione. Il form ha 4 passi:

1. **Chi sei**: dati personali e ruolo scelto con dei "chip".
2. **Biglietto**: scelta del biglietto con card ed extra opzionali.
3. **Sessioni**: scelta dei workshop, divisi nelle schede Mattina e Pomeriggio, con un avviso se due sessioni si sovrappongono.
4. **Riepilogo**: tutti i dati inseriti e il totale da pagare, aggiornato durante la compilazione.

- Ogni passo viene validato prima di andare avanti. Mentre il pannello è aperto, il tasto Tab si muove solo al suo interno (focus trap).
- Alla conferma viene generato un **badge** con un codice biglietto casuale e un **QR code** (libreria `qrcode-generator`), mostrato con un'animazione. I posti rimasti dell'evento e dei workshop scelti diminuiscono.

### Scroll e animazioni
- **Smooth scroll** su tutta la pagina con la libreria **Lenis**.
- **GSAP + ScrollTrigger** per le sezioni orizzontali bloccate durante lo scorrimento, la comparsa dei blocchi, i contatori e il parallax.
- **Scroll a sezioni** su desktop: un movimento della rotellina o un tasto porta alla schermata successiva, con aggiustamenti dello stile perché ogni sezione stia in una schermata, anche sugli schermi bassi dei portatili.
- Le librerie sono caricate da CDN; se mancano il sito funziona comunque, senza animazioni.
- Con l'opzione di sistema "riduci movimento" (`prefers-reduced-motion`) le animazioni vengono ridotte.
- Per provare il countdown e le sessioni in corso si può simulare un orario aggiungendo all'indirizzo, per esempio, `?now=2026-12-12T11:00`.

---

In sintesi: la versione **01** crea la struttura in HTML, la **02** aggiunge lo stile, la **03** aggiunge l'interattività con JavaScript e la **04** trasforma tutto in un sito completo, con i contenuti presi da un file di dati.
