# DevFest Milano 2026 — Brief di implementazione

> Documento di progetto preparato dal team di produzione (Lumen Eventi, agenzia inventata) per la nuova versione del sito evento.
> **Evento immaginario a scopo didattico.** Persone, aziende, venue e numeri sono inventati, ma devono sembrare credibili.

---

## 0. Come usare questo documento

- Questo brief descrive **tutto** ciò che va costruito: contenuti, struttura delle pagine, funzionalità JavaScript e stile.
- Il punto di partenza è il progetto `03 html + stile + js` (un `index.html`, uno `style.css` e uno `script.js`). Si lavora su una **copia in una nuova cartella**: i file originali non vanno modificati.
- Stack: **HTML + CSS + JavaScript vanilla**, senza framework e senza build. Il sito si apre con doppio clic su `index.html` oppure con Live Server.
- Le sezioni 2–9 contengono i **contenuti definitivi** da inserire. Le sezioni 10–13 contengono le **specifiche tecniche**.
- Ordine di lavoro consigliato: vedi la sezione 14 (fasi).

---

## 1. Il team di progetto (personaggi)

| Nome | Ruolo | Responsabilità sul sito |
|---|---|---|
| Chiara | Project manager | Visione d'insieme, priorità, revisione finale |
| Tommaso | Responsabile contenuti | Programma, speaker, workshop |
| Ilaria | Logistica e location | Venue, accrediti, catering, accessibilità, FAQ |
| Fabio | Comunicazione e sponsor | Brand, biglietteria, sponsor, social |

---

## 2. Identità dell'evento

| Campo | Valore |
|---|---|
| Nome | **DevFest Milano 2026** |
| Edizione | 3ª edizione |
| Claim | *Una giornata dedicata al mondo della tecnologia* |
| Tema dell'edizione | **"Build what matters"** |
| Data | **Sabato 12 dicembre 2026** |
| Orario | 08:30 – 19:30 |
| Città | Milano |
| Hashtag | `#DevFestMI26` |
| Organizzazione | Milano Dev Community APS (associazione inventata), con la produzione di Lumen Eventi |

**Descrizione breve (hero):**
> Una giornata per scoprire nuove tecnologie, partecipare a workshop pratici e incontrare centinaia di sviluppatori, designer e professionisti del digitale. Quattro sale, ventidue speaker e un unico obiettivo: costruire cose che contano.

**Descrizione estesa (sezione "L'evento"):**
> Nato nel 2024 da un gruppo di meetup milanesi, il DevFest è diventato in tre anni uno degli appuntamenti tech più attesi del Nord Italia. L'edizione 2026 si svolge alle Officine Lumière, nel distretto di Via Tortona, e mette insieme talk, workshop hands-on, una gara di cybersecurity e tanto networking. Il tema di quest'anno, *Build what matters*, invita speaker e partecipanti a chiedersi non solo *come* costruire software, ma *perché*.

**Numeri chiave (banner sotto l'header):**

| 900 | 4 | 22 | 6 | 1 |
|---|---|---|---|---|
| posti | sale | speaker | workshop | giornata |

**Storico edizioni (piccola timeline):**

| Anno | Location | Partecipanti | Nota |
|---|---|---|---|
| 2024 | Coworking Isola | 350 | Prima edizione, 1 sala |
| 2025 | Spazio Ventura | 620 | Arrivano i workshop |
| 2026 | Officine Lumière | 900 (previsti) | 4 sale, nasce la track Security |

> ⚠️ Nota sul nome: "DevFest" è anche il nome di eventi reali delle community Google Developer Groups. Per il progetto didattico va bene; per evitare ogni ambiguità si può rinominare (per esempio *Codefest Milano*). Se si rinomina, va sostituito ovunque, hashtag compreso.

---

## 3. Location e logistica

**Venue (inventata):** Officine Lumière
**Indirizzo:** Via Tortona 27, 20144 Milano
**Descrizione:** ex fabbrica di lampadari degli anni '30, riconvertita in spazio eventi nel distretto del design. Quattro sale su due piani, un foyer centrale e una corte interna coperta.

**Come arrivare**

| Mezzo | Indicazioni |
|---|---|
| Metro | M2 Porta Genova, 8 minuti a piedi |
| Tram | Linea 14, fermata Porta Genova |
| Treno | Stazione di Porta Genova, poi a piedi. Da Milano Centrale: M2 diretta, circa 20 minuti |
| Auto | Parcheggio convenzionato "Tortona Park" a 300 m, 10€ per l'intera giornata mostrando il biglietto |
| Bici | Rastrelliere nella corte interna, stazione BikeMi a 200 m |

**Orari della giornata**

| Orario | Cosa succede |
|---|---|
| 08:30 | Apertura porte, accredito e colazione |
| 09:00 | Inizio keynote |
| 12:45 – 14:00 | Pausa pranzo |
| 18:00 | Aperitivo di networking |
| 19:30 | Chiusura |

**Servizi in sede**
- Wi-Fi dedicato (rete `DevFest-Guest`, password stampata sul badge)
- Prese di corrente in tutte le sale e power station nel foyer
- Guardaroba gratuito
- Punti acqua: si consiglia di portare la borraccia
- Accesso senza barriere architettoniche, ascensore per il primo piano
- Quiet room al primo piano, per chi ha bisogno di una pausa
- Bagni anche gender neutral
- Streaming del Main Stage nella corte interna

**Mappa:** un'immagine o un iframe di mappa posizionato su Via Tortona (consentito, la via esiste; la venue no). In alternativa basta un box con indirizzo e link "Apri in Maps".

---

## 4. Le sale

| Sala | Piano | Capienza | Uso |
|---|---|---|---|
| Main Stage | Piano terra | 600 | Keynote, talk principali, panel |
| Sala A · Web | Piano terra | 150 | Track Web Development |
| Sala B · Workshop | Primo piano | 30 | Workshop hands-on, posti su prenotazione |
| Sala C · Security | Primo piano | 120 | Track Cybersecurity e CTF |

---

## 5. Programma completo

> I quattro slot della versione attuale restano invariati (segnati con ★): Keynote di apertura, Introduzione al Web, Workshop di HTML, Intelligenza artificiale.

### 5.1 Momenti comuni

| Orario | Attività | Dove |
|---|---|---|
| 08:30 – 09:00 | Accredito e colazione | Foyer |
| 10:00 – 10:30 | Coffee break | Foyer |
| 12:45 – 14:00 | Pranzo e area sponsor | Corte interna |
| 17:15 – 18:00 | Keynote di chiusura e premiazione CTF | Main Stage |
| 18:00 – 19:30 | Aperitivo di networking e "Secret Santa dev" | Corte interna |

### 5.2 Sessioni (dati completi)

Ogni sessione ha: `id`, orario di inizio e fine, sala, titolo, speaker, livello, tipo, descrizione breve. Per i workshop servono anche i posti totali e quelli già occupati.

| id | Inizio | Fine | Sala | Titolo | Speaker | Livello | Tipo |
|---|---|---|---|---|---|---|---|
| keynote-open ★ | 09:00 | 10:00 | Main Stage | Keynote di apertura: *Il web dei prossimi dieci anni* | Giulia Ferraris | Tutti | Keynote |
| monolite | 10:30 | 11:20 | Main Stage | Dal monolite ai microservizi, senza drammi | Andrea Galli | Intermedio | Talk |
| intro-web ★ | 10:30 | 11:20 | Sala A | Introduzione al Web | Marco Benedetti | Base | Talk |
| git-workshop | 10:30 | 12:30 | Sala B | Git e GitHub da zero | Sara Lombardi | Base | Workshop (30 posti, 22 occupati) |
| owasp | 10:30 | 11:20 | Sala C | OWASP Top 10 spiegata semplice | Elena Conti | Base | Talk |
| panel-lavoro | 11:30 | 12:40 | Main Stage | Panel: *Lavorare nel tech nel 2027* | Francesca De Santis, Andrea Galli, Martina Greco, Luca Moretti | Tutti | Panel |
| css-moderno | 11:30 | 12:20 | Sala A | CSS moderno: container queries e `:has()` | Martina Greco | Intermedio | Talk |
| phishing | 11:30 | 12:20 | Sala C | Anatomia di un attacco phishing | Paolo Rinaldi | Base | Talk |
| a11y | 14:00 | 14:50 | Main Stage | Accessibilità: requisito, non optional | Luca Moretti | Tutti | Talk |
| js-vanilla | 14:00 | 14:50 | Sala A | JavaScript senza framework | Marco Benedetti | Intermedio | Talk |
| html-workshop ★ | 14:00 | 16:00 | Sala B | Workshop di HTML | Sara Lombardi | Base | Workshop (30 posti, 18 occupati) |
| ctf | 14:00 | 17:00 | Sala C | CTF live: Capture The Flag a squadre | Elena Conti, Paolo Rinaldi | Intermedio | Gara |
| lightning | 15:00 | 15:50 | Main Stage | Lightning talk (5 × 7 minuti) | Speaker della community | Tutti | Talk |
| perf | 15:00 | 15:50 | Sala A | Performance web e Core Web Vitals | Martina Greco | Avanzato | Talk |
| ai ★ | 16:00 | 17:00 | Main Stage | Intelligenza artificiale: *AI in produzione, cosa funziona davvero* | Davide Russo | Intermedio | Talk |
| typescript | 16:00 | 16:50 | Sala A | TypeScript per chi viene da JavaScript | Andrea Galli | Intermedio | Talk |
| chatbot-workshop | 16:30 | 18:00 | Sala B | Costruisci un chatbot con le API | Davide Russo | Intermedio | Workshop (30 posti, 27 occupati) |
| keynote-close | 17:15 | 18:00 | Main Stage | Keynote di chiusura: *Costruire cose che contano* | Francesca De Santis | Tutti | Keynote |

> Nota: 3 workshop in programma più 3 "workshop flash" da 20 minuti dentro i lightning talk fanno i 6 workshop del banner. In alternativa si può aggiornare il banner a "3 workshop".

### 5.3 Descrizioni delle sessioni (2 righe ciascuna)

- **Il web dei prossimi dieci anni.** Dove sta andando il web tra AI, nuove API del browser e regole europee? Uno sguardo realistico, senza hype, su cosa conviene imparare oggi.
- **Dal monolite ai microservizi, senza drammi.** Il racconto onesto di una migrazione durata due anni: cosa ha funzionato, cosa rifaremmo e cosa invece no.
- **Introduzione al Web.** Come funziona davvero una pagina web: dal DNS al rendering, passando per HTTP, HTML, CSS e JavaScript. Pensato per chi parte da zero.
- **Git e GitHub da zero.** Commit, branch, merge e pull request in due ore di pratica. Si esce con il primo repository pubblicato.
- **OWASP Top 10 spiegata semplice.** Le dieci vulnerabilità web più diffuse, ognuna con un esempio concreto e la contromisura.
- **Lavorare nel tech nel 2027.** Colloqui, lavoro da remoto, junior e AI: quattro professionisti a confronto, con le domande del pubblico.
- **CSS moderno.** Container queries, `:has()`, nesting e cascade layers: il CSS che cinque anni fa richiedeva JavaScript.
- **Anatomia di un attacco phishing.** La ricostruzione passo passo di un attacco reale (anonimizzato) e i segnali che avrebbero potuto fermarlo.
- **Accessibilità: requisito, non optional.** Perché l'accessibilità è un obbligo e un vantaggio, e come iniziare dal prossimo commit.
- **JavaScript senza framework.** Componenti, stato ed eventi in vanilla JS: quando un framework non serve davvero.
- **Workshop di HTML.** Si costruisce una landing page semantica e accessibile, dal markup alla validazione. Serve il portatile.
- **CTF live.** Squadre da 3 o 4 persone, 15 sfide di difficoltà crescente, premiazione sul Main Stage alle 17:15.
- **Lightning talk.** Cinque interventi da sette minuti scelti dalla community con una call aperta.
- **Performance web e Core Web Vitals.** Misurare LCP, INP e CLS, e le correzioni che danno risultati in un pomeriggio.
- **AI in produzione.** Dal prototipo al prodotto: costi, valutazione, allucinazioni e casi d'uso che reggono davvero.
- **TypeScript per chi viene da JavaScript.** Tipi, inferenza e strict mode, con una migrazione graduale di un progetto reale.
- **Costruisci un chatbot con le API.** Un chatbot funzionante in 90 minuti, con una chiave API di test fornita in sala. Serve il portatile.
- **Costruire cose che contano.** Chiusura della giornata: impatto, etica e responsabilità di chi scrive software.

---

## 6. Speaker (profili inventati)

Ogni card: foto (illustrazione generata con IA o avatar con le iniziali), nome, ruolo, azienda, bio di 2 righe, sessioni, link social finti (`#`).

| Nome | Ruolo | Azienda | Bio | Sessioni |
|---|---|---|---|---|
| **Giulia Ferraris** | Head of Engineering | Nebula Labs | Guida un team di 60 ingegneri su prodotti web usati da milioni di persone. Scrive di architettura e leadership tecnica. | Keynote di apertura |
| **Marco Benedetti** | Senior Frontend Developer | Pixelfarm | Sviluppa interfacce dal 2012 e insegna JavaScript nei bootcamp. Convinto che il web si impari meglio costruendo. | Introduzione al Web, JavaScript senza framework |
| **Sara Lombardi** | Developer Advocate | Codeworks Italia | Ex insegnante di liceo diventata sviluppatrice, organizza workshop per chi inizia. Co-fondatrice di un meetup per junior. | Git e GitHub da zero, Workshop di HTML |
| **Davide Russo** | ML Engineer | Synapsi AI | Porta i modelli di machine learning dal notebook alla produzione. Speaker in diverse conferenze europee. | AI in produzione, Workshop chatbot |
| **Elena Conti** | Security Researcher | RedShield | Pentester e organizzatrice di CTF, ha segnalato vulnerabilità a decine di aziende italiane. | OWASP Top 10, CTF live |
| **Paolo Rinaldi** | SOC Analyst | RedShield | Passa le giornate a riconoscere attacchi prima che facciano danni. Appassionato di divulgazione. | Phishing, CTF live |
| **Luca Moretti** | Accessibility Specialist | Inclusiva Studio | Consulente di accessibilità digitale, lavora con PA e grandi aziende per rendere i servizi usabili da tutti. | Accessibilità, Panel |
| **Martina Greco** | Design Engineer | Orbita | A metà strada tra design e codice, cura il design system di Orbita. Ama il CSS più di quanto sia lecito. | CSS moderno, Performance web, Panel |
| **Andrea Galli** | Staff Engineer | Fintrail | Ha guidato la migrazione a microservizi di una fintech italiana. Mentore per sviluppatori backend. | Microservizi, TypeScript, Panel |
| **Francesca De Santis** | CTO | Orbita | Ha fondato due startup e oggi guida la tecnologia di Orbita. Si batte per più donne nei ruoli tecnici. | Keynote di chiusura, Panel |

> Il banner dice 22 speaker: oltre ai 10 profili completi ci sono i 5 speaker dei lightning talk e 7 tra mentor e giudici della CTF. Basta un box "…e altri 12 speaker della community".

---

## 7. Biglietteria

| Biglietto | Prezzo | Include | Stato |
|---|---|---|---|
| Early Bird | 25€ | Come lo Standard | **Esaurito** |
| Standard | 35€ | Tutti i talk, coffee break, kit di benvenuto, prenotazione dei workshop | Disponibile |
| Studenti | 15€ | Come lo Standard. Tesserino universitario o scolastico richiesto all'ingresso | Disponibile |
| Supporter | 90€ | Standard + t-shirt dell'evento, posto riservato al Main Stage, aperitivo con gli speaker | Ultimi 20 |
| Lunch box (extra) | 15€ | Pranzo con opzioni vegetariane, vegane e senza glutine | Aggiungibile a ogni biglietto |

- Contatore: **"Posti rimasti: 87"**.
- I workshop sono inclusi in ogni biglietto ma vanno **prenotati** perché i posti sono limitati.
- Cambio nominativo gratuito fino al 10 dicembre. Rimborso del 100% fino al 5 dicembre, poi nessun rimborso ma cambio nominativo possibile.

---

## 8. Sponsor e partner (aziende inventate)

| Livello | Aziende |
|---|---|
| Gold | Nebula Labs, Synapsi AI |
| Silver | Pixelfarm, RedShield, Orbita |
| Bronze | Fintrail, Codeworks Italia |
| Community partner | Milano Frontend Meetup, Women in Code Milano, Boolean Careers *(facoltativo)* |
| Media partner | *Stack & Spritz*, podcast tech inventato |

- I loghi vanno realizzati come **wordmark testuali in CSS** o come SVG semplici inventati. Niente loghi di aziende reali.
- Aggiungere una CTA: *"Vuoi diventare sponsor dell'edizione 2027? Scrivici a sponsor@devfest-milano.example"*.

---

## 9. Informazioni utili, FAQ, policy e contatti

### 9.1 Cosa portare
- Computer portatile (indispensabile per i workshop)
- Caricabatterie e un adattatore o una ciabatta, se ce l'hai
- Documento d'identità
- Biglietto sul telefono o stampato
- Borraccia
- Tesserino studente, se hai il biglietto Studenti

### 9.2 Argomenti della conferenza
- Web Development
- Intelligenza artificiale
- Cybersecurity
- Accessibilità
- Carriera nel tech

### 9.3 Risorse per prepararsi
- MDN Web Docs — https://developer.mozilla.org/
- GitHub — https://github.com/
- OWASP Top 10 — https://owasp.org/www-project-top-ten/
- web.dev — https://web.dev/

### 9.4 FAQ (da realizzare con `<details>` / `<summary>`)

1. **Posso cambiare il nominativo sul biglietto?**
   Sì, gratuitamente fino al 10 dicembre scrivendo a info@devfest-milano.example.
2. **Posso chiedere il rimborso?**
   Rimborso completo fino al 5 dicembre. Dopo quella data non è previsto il rimborso, ma puoi cedere il biglietto.
3. **I talk saranno registrati?**
   I talk del Main Stage e della Sala A saranno pubblicati online entro gennaio 2027. I workshop e la CTF non vengono registrati.
4. **Rilasciate un attestato di partecipazione?**
   Sì, arriva via email il giorno dopo l'evento.
5. **Ci sono opzioni alimentari particolari?**
   La lunch box prevede menu vegetariano, vegano e senza glutine. Indicalo in fase di iscrizione.
6. **Posso partecipare se sono alle prime armi?**
   Assolutamente sì: i talk con livello "Base" e i workshop sono pensati per chi inizia.
7. **Come funziona la CTF?**
   Squadre da 3 o 4 persone, formabili anche sul posto. Iscrizione al desk della Sala C entro le 13:30.
8. **È un evento accessibile?**
   Sì: la venue è senza barriere architettoniche, c'è la quiet room e il Main Stage ha i sottotitoli in tempo reale.

### 9.5 Codice di condotta
> Il DevFest è un evento inclusivo. Non sono tollerate molestie o discriminazioni di alcun tipo. Se assisti o subisci un comportamento inappropriato, rivolgiti allo staff con la maglietta viola o scrivi a conduct@devfest-milano.example: ti risponderemo entro pochi minuti durante l'evento.

### 9.6 Foto e video
> Durante l'evento verranno scattate foto e girati video. Chi non desidera essere ripreso può ritirare all'accredito un **cordino rosso**: i fotografi lo eviteranno.

### 9.7 Contatti
- Informazioni: info@devfest-milano.example
- Sponsor: sponsor@devfest-milano.example
- Call for speaker 2027: speaker@devfest-milano.example
- Social: Instagram / LinkedIn / X `@devfestmilano` (link fittizi `#`)

> Usare sempre il dominio `.example`: è riservato e garantisce che gli indirizzi non appartengano a nessuno.

---

## 10. Architettura del sito

### 10.1 Struttura delle cartelle

```
devfest-milano-2026/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js          # tutti i dati: sessioni, speaker, biglietti, sponsor, FAQ
│   ├── render.js        # genera programma, card speaker, sponsor dai dati
│   ├── countdown.js
│   ├── planner.js       # checklist e budget del partecipante
│   └── form.js          # iscrizione multi-step
└── img/
    ├── hero/            # keynote.jpg, laboratorio.jpg, networking.jpg
    ├── gallery/         # sala-conferenze.jpg, workshop.jpg, …
    └── speakers/        # foto o avatar degli speaker
```

> In alternativa, per restare vicini al progetto originale, si può usare un unico `script.js` diviso in blocchi commentati. I file vanno caricati con `defer` nell'ordine `data.js → render.js → …`.

### 10.2 Ordine delle sezioni in `index.html`

Layout a due colonne (2/3 contenuto, 1/3 form sticky), come la versione attuale.

1. `<nav>` sticky con ancore: L'evento · Programma · Speaker · Biglietti · Location · FAQ · Iscriviti
2. `<header>`: titolo, edizione, claim, data e luogo, **countdown**, CTA "Iscriviti ora"
3. `#numeri`: banner con i numeri chiave
4. `#evento`: carosello (le 3 immagini attuali) + descrizione estesa + tema + timeline delle edizioni
5. `#programma`: filtri per sala/livello + programma generato da JS
6. `#speaker`: griglia di card
7. `#biglietti`: card dei biglietti + contatore dei posti
8. `#location`: venue, come arrivare, orari, servizi, mappa
9. `#info`: cosa portare, argomenti, risorse
10. `#planner`: "Pianifica la tua giornata" (checklist + budget, area personale)
11. `#galleria`: immagini dell'evento
12. `#sponsor`: loghi per livello + CTA
13. `#faq`: accordion
14. `<footer>`: contatti, codice di condotta, policy foto, social, credits ("Pagina realizzata da Andrea Ciardi – 2026. Evento immaginario a scopo didattico. Illustrazioni generate con IA.")
15. `<aside class="sidebar-form">`: form di iscrizione

### 10.3 Regole HTML
- Elementi semantici: `<nav>`, `<header>`, `<main>`, `<section id="…">` con un `<h2>` ciascuna, `<article>` per le card, `<aside>`, `<footer>`.
- Gerarchia dei titoli senza salti (h1 → h2 → h3).
- `<title>`: **DevFest Milano 2026 · 12 dicembre · Officine Lumière**
- Meta `description` e tag Open Graph di base (`og:title`, `og:description`, `og:image`).
- Nessuno stile inline: via `style="display: inline;"` e `width="400px"` dalle immagini della galleria.
- Ogni `<img>` ha un `alt` descrittivo, più `width`/`height` per evitare layout shift.
- Link esterni con `target="_blank" rel="noopener"`.

---

## 11. Funzionalità JavaScript

### 11.1 Unica fonte dei dati (`data.js`)
Tutti i contenuti ripetitivi stanno in array di oggetti. Programma, form e card **si generano da qui**, così un cambio di orario si fa in un punto solo.

```js
const EVENT = {
  name: 'DevFest Milano 2026',
  start: '2026-12-12T09:00:00+01:00',
  seatsLeft: 87,
};

const ROOMS = ['Main Stage', 'Sala A', 'Sala B', 'Sala C'];

const SESSIONS = [
  {
    id: 'keynote-open',
    start: '09:00',
    end: '10:00',
    room: 'Main Stage',
    title: 'Keynote di apertura: Il web dei prossimi dieci anni',
    speakers: ['giulia-ferraris'],
    level: 'Tutti',          // 'Base' | 'Intermedio' | 'Avanzato' | 'Tutti'
    type: 'Keynote',         // 'Keynote' | 'Talk' | 'Workshop' | 'Panel' | 'Gara'
    description: '…',
    seats: null,             // solo per i workshop: { total: 30, taken: 22 }
  },
  // … tutte le sessioni della sezione 5.2
];

const SPEAKERS = [
  { id: 'giulia-ferraris', name: 'Giulia Ferraris', role: 'Head of Engineering', company: 'Nebula Labs', bio: '…', photo: 'img/speakers/giulia-ferraris.jpg' },
  // …
];

const TICKETS = [
  { id: 'early', name: 'Early Bird', price: 25, soldOut: true, includes: ['…'] },
  { id: 'standard', name: 'Standard', price: 35, soldOut: false, includes: ['…'] },
  { id: 'student', name: 'Studenti', price: 15, soldOut: false, includes: ['…'] },
  { id: 'supporter', name: 'Supporter', price: 90, soldOut: false, left: 20, includes: ['…'] },
];

const EXTRAS = { lunch: 15 };
const SPONSORS = { gold: [...], silver: [...], bronze: [...], community: [...], media: [...] };
const FAQ = [{ q: '…', a: '…' }];
```

### 11.2 Programma (`render.js`)
- Genera la tabella o la griglia del programma da `SESSIONS`, ordinata per orario.
- Su desktop: griglia con orari in riga e sale in colonna. Su mobile: lista raggruppata per orario.
- **Filtri**: per sala (bottoni toggle) e per livello (select). Un filtro attivo nasconde le sessioni non pertinenti.
- I workshop mostrano un badge con i posti, per esempio "8/30 disponibili", che diventa rosso sotto i 5 posti.
- Cliccando il nome di uno speaker si scorre alla sua card.
- La sessione in corso è evidenziata (utile se si simula il giorno dell'evento, vedi 11.3).

### 11.3 Countdown (`countdown.js`)
- Target: `2026-12-12T09:00:00+01:00`.
- Mostra giorni, ore, minuti e secondi, aggiornati ogni secondo.
- Durante l'evento (09:00–19:30) mostra **"L'evento è in corso!"**; dopo, **"Grazie per aver partecipato! Ci vediamo nel 2027"**.
- Facoltativo: un parametro URL `?now=2026-12-12T11:00` per simulare un'ora diversa durante i test.

### 11.4 Planner del partecipante (`planner.js`)
Sostituisce le vecchie sezioni "La mia checklist" e "Budget previsto", presentate ora come **strumento personale**.
- **Checklist interattiva**: acquistare il biglietto, prenotare il treno, preparare il computer, iscriversi ai workshop, scaricare il biglietto sul telefono. Le spunte si attivano al click, con una barra di avanzamento ("3 di 5 completati").
- **Budget calcolato in automatico**: select del biglietto (prezzi da `TICKETS`), checkbox per lunch box (15€), campo numerico per il trasporto (default 20€), campo libero "Altro". Il totale si aggiorna in tempo reale.
- Facoltativo: salvataggio in `localStorage` (con `try/catch`).

### 11.5 Form di iscrizione (`form.js`), ora in 3 step
Indicatore di step: **1. Dati · 2. Sessioni · 3. Riepilogo**.

**Step 1 — Dati**
- Nome e cognome * (obbligatorio)
- Email * (validazione con regex, come ora)
- Ruolo / interesse (select attuale)
- Tipo di biglietto * (radio generati da `TICKETS`; l'Early Bird è disabilitato con l'etichetta "Esaurito")
- Lunch box (checkbox) → se attiva, compare la select "Esigenze alimentari": Nessuna / Vegetariana / Vegana / Senza glutine
- Taglia t-shirt (S–XXL), **visibile solo con il biglietto Supporter**
- Consenso privacy * (checkbox obbligatoria)

**Step 2 — Sessioni**
- Checkbox generate da `SESSIONS`, raggruppate per fascia oraria e con l'indicazione della sala.
- **Conflitti di orario**: se scegli due sessioni che si sovrappongono, compare un avviso ("Hai scelto due sessioni alle 10:30: Introduzione al Web e OWASP Top 10"). Non blocca l'invio, ma avvisa.
- Un workshop con 0 posti è disabilitato ("Sold out").
- Almeno una sessione obbligatoria (come ora).

**Step 3 — Riepilogo**
- Dati inseriti, biglietto, extra e sessioni scelte in ordine cronologico.
- **Totale da pagare** (biglietto + lunch box).
- Pulsanti "← Modifica" e "Conferma iscrizione".

**Conferma**
- Messaggio di successo con correzione del testo: *"Grazie {nome}! Riceverai via {email} la conferma della tua **iscrizione** e il biglietto."* (oggi dice erroneamente "presentazione").
- Codice biglietto finto generato casualmente, per esempio `DF26-7K3Q-9XPL`.
- Facoltativo: decrementa `seatsLeft` e i posti dei workshop scelti, aggiornando le UI collegate.
- Pulsante "Nuova simulazione" (come ora).

### 11.6 Altro
- Nav: evidenzia la sezione attiva durante lo scroll (`IntersectionObserver`), scroll fluido, menu hamburger sotto i 720px.
- FAQ: `<details>`, senza bisogno di JS. Facoltativo: aprirne una chiude le altre.
- Pulsante "Torna su" dopo 600px di scroll.

---

## 12. Stile (CSS)

### 12.1 Da mantenere
L'identità visiva attuale funziona e va conservata:
- tema scuro con sfondo `#070913` e gradienti radiali
- accenti `--accent-cyan: #00f0ff`, `--accent-purple: #a855f7`, `--accent-blue: #38bdf8`
- card in vetro (`backdrop-filter`) con bordo che si illumina all'hover
- titolo con gradiente ciano → viola
- carosello a dissolvenza nell'hero
- form nella sidebar sticky

### 12.2 Da correggere
- **Selettori posizionali fragili.** Il CSS attuale usa `.main-content > div:first-of-type`, `:nth-last-of-type(2)` e `:last-of-type` per riconoscere le sezioni: aggiungendo sezioni si rompe tutto. Vanno sostituiti con **classi** (`.hero`, `.gallery`, `.site-footer`, `.card`).
- **Media query a 720px**: usa `body > div:first-of-type`, che oggi colpisce `.page-layout` invece della sezione hero. Va riscritta con le nuove classi.
- Le immagini della galleria devono usare CSS grid, non attributi inline.

### 12.3 Nuovi componenti
| Componente | Note |
|---|---|
| `.site-nav` | sticky, sfondo in vetro, link attivo in ciano |
| `.countdown` | 4 box (gg/hh/mm/ss), numeri grandi con `font-variant-numeric: tabular-nums` |
| `.stats` | 5 numeri grandi in riga, che vanno a capo su mobile |
| `.schedule` | griglia con orari × sale; colori per sala (Main = ciano, A = blu, B = viola, C = rosso/arancio) |
| `.badge` | livello (Base / Intermedio / Avanzato), tipo, posti |
| `.speaker-card` | foto rotonda, nome, ruolo · azienda, bio, tag delle sessioni |
| `.ticket-card` | prezzo grande; variante `.is-sold-out` (opaca, prezzo barrato), variante `.is-featured` per lo Standard |
| `.sponsor-wall` | loghi testuali raggruppati per livello, Gold più grandi |
| `.planner` | checklist con barra di avanzamento + box del budget |
| `.faq details` | accordion con freccia che ruota |
| `.alert-warning` | per i conflitti di orario nel form |

### 12.4 Responsive
- **> 960px**: due colonne (contenuto + form sticky).
- **720–960px**: una colonna, form statico in fondo o dopo i biglietti.
- **< 720px**: nav hamburger, programma come lista, card speaker e biglietti in una colonna.

### 12.5 Accessibilità
- Contrasto testo/sfondo almeno 4.5:1 (attenzione a `--text-secondary` su sfondi chiari).
- Focus visibile su tutti gli elementi interattivi.
- `prefers-reduced-motion`: disattivare carosello, hover con transform e scroll fluido.
- Errori del form annunciati con `aria-live` (già presente, da mantenere).
- Il colore non è mai l'unico indicatore (le sale hanno anche il nome, i posti esauriti anche il testo).

---

## 13. Correzioni puntuali rispetto alla versione attuale

| Dove | Ora | Diventa |
|---|---|---|
| `<title>` | HTML/CSS Wireframe | DevFest Milano 2026 · 12 dicembre · Officine Lumière |
| Argomenti | Web Developement | Web Development |
| Messaggio di conferma del form | "…riguardo la tua presentazione" | "…la conferma della tua iscrizione" |
| Galleria | `style="display: inline;" width="400px"` | classi CSS e grid |
| Checklist e budget | Sezioni ufficiali in prima persona | Area "Pianifica la tua giornata", interattiva |
| Argomenti vs programma | Cybersecurity senza talk | Track Sala C dedicata |
| Programma | 4 slot, nessuna pausa | 18 sessioni su 4 sale, con pause e pranzo |

---

## 14. Fasi di lavoro

**Fase 1 — Fondamenta**
- [ ] Creare la nuova cartella con la struttura della 10.1 e copiare immagini e stile di base
- [ ] Riscrivere `index.html` con le sezioni semantiche della 10.2 (anche vuote)
- [ ] Rifattorizzare il CSS da selettori posizionali a classi
- [ ] Nav sticky e footer completo

**Fase 2 — Contenuti statici**
- [ ] Header con countdown e numeri chiave
- [ ] Sezione "L'evento" con tema e timeline
- [ ] Location e logistica
- [ ] Informazioni utili, FAQ, codice di condotta, contatti

**Fase 3 — Contenuti da dati**
- [ ] `data.js` completo (sessioni, speaker, biglietti, sponsor, FAQ)
- [ ] Programma generato, con filtri
- [ ] Card degli speaker
- [ ] Card dei biglietti e contatore dei posti
- [ ] Sponsor wall

**Fase 4 — Interattività**
- [ ] Planner (checklist + budget)
- [ ] Form in 3 step con biglietti, extra, conflitti e riepilogo
- [ ] Nav con sezione attiva, torna su

**Fase 5 — Rifinitura**
- [ ] Responsive sui tre breakpoint
- [ ] Accessibilità (12.5)
- [ ] Verifica finale (sezione 15)

---

## 15. Criteri di accettazione

- [ ] Nessun file della cartella originale `03 html + stile + js` è stato modificato.
- [ ] Il sito funziona aprendo `index.html` senza server e senza errori in console.
- [ ] Tutti gli orari, i prezzi e i nomi sono coerenti tra programma, form, planner e card (unica fonte: `data.js`).
- [ ] I quattro slot originali (09:00, 10:30, 14:00, 16:00) sono presenti con sala e orario invariati.
- [ ] Il countdown mostra il tempo corretto fino al 12/12/2026 ore 9:00 (Europe/Rome).
- [ ] Il form blocca l'avanzamento con dati mancanti o non validi e avvisa in caso di conflitti di orario.
- [ ] Il totale del riepilogo corrisponde a biglietto + extra.
- [ ] Nessun logo, persona o azienda reale presentata come coinvolta nell'evento; email solo su dominio `.example`.
- [ ] Layout corretto a 1360px, 900px e 375px di larghezza.
- [ ] Navigazione completa da tastiera, focus visibile, `alt` su tutte le immagini.
- [ ] Il footer dichiara che l'evento è immaginario e a scopo didattico.
