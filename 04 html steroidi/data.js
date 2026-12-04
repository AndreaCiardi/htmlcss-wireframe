/* ==========================================================================
   DevFest Milano 2026 — Unica fonte dei dati
   Evento immaginario a scopo didattico: persone, aziende e venue sono inventate.
   Programma, card, form e planner si generano da qui.
   ========================================================================== */

const EVENT = {
    name: 'DevFest Milano 2026',
    edition: '3ª edizione',
    claim: 'Una giornata dedicata al mondo della tecnologia',
    theme: 'Build what matters',
    start: '2026-12-12T09:00:00+01:00',
    end: '2026-12-12T19:30:00+01:00',
    day: '2026-12-12',
    tz: '+01:00',
    seatsLeft: 87,
    hashtag: '#DevFestMI26',
    venue: 'Officine Lumière',
    address: 'Via Tortona 27, 20144 Milano',
};

const STATS = [
    { value: 900, label: 'posti' },
    { value: 4, label: 'sale' },
    { value: 22, label: 'speaker' },
    { value: 6, label: 'workshop' },
    { value: 1, label: 'giornata' },
];

const EDITIONS = [
    { year: 2024, venue: 'Coworking Isola', people: '350', note: 'Prima edizione, 1 sala' },
    { year: 2025, venue: 'Spazio Ventura', people: '620', note: 'Arrivano i workshop' },
    { year: 2026, venue: 'Officine Lumière', people: '900 (previsti)', note: '4 sale, nasce la track Security' },
];

const ROOMS = [
    { id: 'main', name: 'Main Stage', floor: 'Piano terra', capacity: 600, use: 'Keynote, talk principali, panel' },
    { id: 'a', name: 'Sala A', label: 'Sala A · Web', floor: 'Piano terra', capacity: 150, use: 'Track Web Development' },
    { id: 'b', name: 'Sala B', label: 'Sala B · Workshop', floor: 'Primo piano', capacity: 30, use: 'Workshop hands-on, su prenotazione' },
    { id: 'c', name: 'Sala C', label: 'Sala C · Security', floor: 'Primo piano', capacity: 120, use: 'Track Cybersecurity e CTF' },
];

const LEVELS = ['Base', 'Intermedio', 'Avanzato', 'Tutti'];

const COMMON_SLOTS = [
    { start: '08:30', end: '09:00', title: 'Accredito e colazione', where: 'Foyer' },
    { start: '10:00', end: '10:30', title: 'Coffee break', where: 'Foyer' },
    { start: '12:45', end: '14:00', title: 'Pranzo e area sponsor', where: 'Corte interna' },
    { start: '18:00', end: '19:30', title: 'Aperitivo di networking e "Secret Santa dev"', where: 'Corte interna' },
];

const SESSIONS = [
    {
        id: 'keynote-open', start: '09:00', end: '10:00', room: 'main',
        title: 'Keynote di apertura: Il web dei prossimi dieci anni',
        speakers: ['giulia-ferraris'], level: 'Tutti', type: 'Keynote', seats: null,
        description: 'Dove sta andando il web tra AI, nuove API del browser e regole europee? Uno sguardo realistico, senza hype, su cosa conviene imparare oggi.',
    },
    {
        id: 'monolite', start: '10:30', end: '11:20', room: 'main',
        title: 'Dal monolite ai microservizi, senza drammi',
        speakers: ['andrea-galli'], level: 'Intermedio', type: 'Talk', seats: null,
        description: 'Il racconto onesto di una migrazione durata due anni: cosa ha funzionato, cosa rifaremmo e cosa invece no.',
    },
    {
        id: 'intro-web', start: '10:30', end: '11:20', room: 'a',
        title: 'Introduzione al Web',
        speakers: ['marco-benedetti'], level: 'Base', type: 'Talk', seats: null,
        description: 'Come funziona davvero una pagina web: dal DNS al rendering, passando per HTTP, HTML, CSS e JavaScript. Pensato per chi parte da zero.',
    },
    {
        id: 'git-workshop', start: '10:30', end: '12:30', room: 'b',
        title: 'Git e GitHub da zero',
        speakers: ['sara-lombardi'], level: 'Base', type: 'Workshop', seats: { total: 30, taken: 22 },
        description: 'Commit, branch, merge e pull request in due ore di pratica. Si esce con il primo repository pubblicato.',
    },
    {
        id: 'owasp', start: '10:30', end: '11:20', room: 'c',
        title: 'OWASP Top 10 spiegata semplice',
        speakers: ['elena-conti'], level: 'Base', type: 'Talk', seats: null,
        description: 'Le dieci vulnerabilità web più diffuse, ognuna con un esempio concreto e la contromisura.',
    },
    {
        id: 'panel-lavoro', start: '11:30', end: '12:40', room: 'main',
        title: 'Panel: Lavorare nel tech nel 2027',
        speakers: ['francesca-de-santis', 'andrea-galli', 'martina-greco', 'luca-moretti'], level: 'Tutti', type: 'Panel', seats: null,
        description: 'Colloqui, lavoro da remoto, junior e AI: quattro professionisti a confronto, con le domande del pubblico.',
    },
    {
        id: 'css-moderno', start: '11:30', end: '12:20', room: 'a',
        title: 'CSS moderno: container queries e :has()',
        speakers: ['martina-greco'], level: 'Intermedio', type: 'Talk', seats: null,
        description: 'Container queries, :has(), nesting e cascade layers: il CSS che cinque anni fa richiedeva JavaScript.',
    },
    {
        id: 'phishing', start: '11:30', end: '12:20', room: 'c',
        title: 'Anatomia di un attacco phishing',
        speakers: ['paolo-rinaldi'], level: 'Base', type: 'Talk', seats: null,
        description: 'La ricostruzione passo passo di un attacco reale (anonimizzato) e i segnali che avrebbero potuto fermarlo.',
    },
    {
        id: 'a11y', start: '14:00', end: '14:50', room: 'main',
        title: 'Accessibilità: requisito, non optional',
        speakers: ['luca-moretti'], level: 'Tutti', type: 'Talk', seats: null,
        description: "Perché l'accessibilità è un obbligo e un vantaggio, e come iniziare dal prossimo commit.",
    },
    {
        id: 'js-vanilla', start: '14:00', end: '14:50', room: 'a',
        title: 'JavaScript senza framework',
        speakers: ['marco-benedetti'], level: 'Intermedio', type: 'Talk', seats: null,
        description: 'Componenti, stato ed eventi in vanilla JS: quando un framework non serve davvero.',
    },
    {
        id: 'html-workshop', start: '14:00', end: '16:00', room: 'b',
        title: 'Workshop di HTML',
        speakers: ['sara-lombardi'], level: 'Base', type: 'Workshop', seats: { total: 30, taken: 18 },
        description: 'Si costruisce una landing page semantica e accessibile, dal markup alla validazione. Serve il portatile.',
    },
    {
        id: 'ctf', start: '14:00', end: '17:00', room: 'c',
        title: 'CTF live: Capture The Flag a squadre',
        speakers: ['elena-conti', 'paolo-rinaldi'], level: 'Intermedio', type: 'Gara', seats: null,
        description: 'Squadre da 3 o 4 persone, 15 sfide di difficoltà crescente, premiazione sul Main Stage alle 17:15.',
    },
    {
        id: 'lightning', start: '15:00', end: '15:50', room: 'main',
        title: 'Lightning talk (5 × 7 minuti)',
        speakers: [], speakerNote: 'Speaker della community', level: 'Tutti', type: 'Talk', seats: null,
        description: 'Cinque interventi da sette minuti scelti dalla community con una call aperta.',
    },
    {
        id: 'perf', start: '15:00', end: '15:50', room: 'a',
        title: 'Performance web e Core Web Vitals',
        speakers: ['martina-greco'], level: 'Avanzato', type: 'Talk', seats: null,
        description: 'Misurare LCP, INP e CLS, e le correzioni che danno risultati in un pomeriggio.',
    },
    {
        id: 'ai', start: '16:00', end: '17:00', room: 'main',
        title: 'Intelligenza artificiale: AI in produzione, cosa funziona davvero',
        speakers: ['davide-russo'], level: 'Intermedio', type: 'Talk', seats: null,
        description: 'Dal prototipo al prodotto: costi, valutazione, allucinazioni e casi d’uso che reggono davvero.',
    },
    {
        id: 'typescript', start: '16:00', end: '16:50', room: 'a',
        title: 'TypeScript per chi viene da JavaScript',
        speakers: ['andrea-galli'], level: 'Intermedio', type: 'Talk', seats: null,
        description: 'Tipi, inferenza e strict mode, con una migrazione graduale di un progetto reale.',
    },
    {
        id: 'chatbot-workshop', start: '16:30', end: '18:00', room: 'b',
        title: 'Costruisci un chatbot con le API',
        speakers: ['davide-russo'], level: 'Intermedio', type: 'Workshop', seats: { total: 30, taken: 27 },
        description: 'Un chatbot funzionante in 90 minuti, con una chiave API di test fornita in sala. Serve il portatile.',
    },
    {
        id: 'keynote-close', start: '17:15', end: '18:00', room: 'main',
        title: 'Keynote di chiusura: Costruire cose che contano',
        speakers: ['francesca-de-santis'], level: 'Tutti', type: 'Keynote', seats: null,
        description: 'Chiusura della giornata: impatto, etica e responsabilità di chi scrive software. Segue la premiazione CTF.',
    },
];

const SPEAKERS = [
    { id: 'giulia-ferraris', image: '../img/speakers/giulia-ferraris.jpg', name: 'Giulia Ferraris', role: 'Head of Engineering', company: 'Nebula Labs', bio: 'Guida un team di 60 ingegneri su prodotti web usati da milioni di persone. Scrive di architettura e leadership tecnica.' },
    { id: 'marco-benedetti', image: '../img/speakers/marco-benedetti.jpg', name: 'Marco Benedetti', role: 'Senior Frontend Developer', company: 'Pixelfarm', bio: 'Sviluppa interfacce dal 2012 e insegna JavaScript nei bootcamp. Convinto che il web si impari meglio costruendo.' },
    { id: 'sara-lombardi', image: '../img/speakers/sara-lombardi.jpg', name: 'Sara Lombardi', role: 'Developer Advocate', company: 'Codeworks Italia', bio: 'Ex insegnante di liceo diventata sviluppatrice, organizza workshop per chi inizia. Co-fondatrice di un meetup per junior.' },
    { id: 'davide-russo', image: '../img/speakers/davide-russo.jpg', name: 'Davide Russo', role: 'ML Engineer', company: 'Synapsi AI', bio: 'Porta i modelli di machine learning dal notebook alla produzione. Speaker in diverse conferenze europee.' },
    { id: 'elena-conti', image: '../img/speakers/elena-conti.jpg', name: 'Elena Conti', role: 'Security Researcher', company: 'RedShield', bio: 'Pentester e organizzatrice di CTF, ha segnalato vulnerabilità a decine di aziende italiane.' },
    { id: 'paolo-rinaldi', image: '../img/speakers/paolo-rinaldi.jpg', name: 'Paolo Rinaldi', role: 'SOC Analyst', company: 'RedShield', bio: 'Passa le giornate a riconoscere attacchi prima che facciano danni. Appassionato di divulgazione.' },
    { id: 'luca-moretti', image: '../img/speakers/luca-moretti.jpg', name: 'Luca Moretti', role: 'Accessibility Specialist', company: 'Inclusiva Studio', bio: 'Consulente di accessibilità digitale, lavora con PA e grandi aziende per rendere i servizi usabili da tutti.' },
    { id: 'martina-greco', image: '../img/speakers/martina-greco.jpg', name: 'Martina Greco', role: 'Design Engineer', company: 'Orbita', bio: 'A metà strada tra design e codice, cura il design system di Orbita. Ama il CSS più di quanto sia lecito.' },
    { id: 'andrea-galli', image: '../img/speakers/andrea-galli.jpg', name: 'Andrea Galli', role: 'Staff Engineer', company: 'Fintrail', bio: 'Ha guidato la migrazione a microservizi di una fintech italiana. Mentore per sviluppatori backend.' },
    { id: 'francesca-de-santis', image: '../img/speakers/francesca-de-santis.jpg', name: 'Francesca De Santis', role: 'CTO', company: 'Orbita', bio: 'Ha fondato due startup e oggi guida la tecnologia di Orbita. Si batte per più donne nei ruoli tecnici.' },
];

const TICKETS = [
    { id: 'early', name: 'Early Bird', price: 25, soldOut: true, includes: ['Come lo Standard'] },
    { id: 'standard', name: 'Standard', price: 35, soldOut: false, featured: true, includes: ['Tutti i talk', 'Coffee break', 'Kit di benvenuto', 'Prenotazione dei workshop'] },
    { id: 'student', name: 'Studenti', price: 15, soldOut: false, includes: ['Come lo Standard', 'Tesserino universitario o scolastico richiesto all’ingresso'] },
    { id: 'supporter', name: 'Supporter', price: 90, soldOut: false, left: 20, includes: ['Standard', 'T-shirt dell’evento', 'Posto riservato al Main Stage', 'Aperitivo con gli speaker'] },
];

const EXTRAS = {
    lunch: { name: 'Lunch box', price: 15, note: 'Opzioni vegetariane, vegane e senza glutine. Aggiungibile a ogni biglietto.' },
};

const SPONSORS = {
    gold: ['Nebula Labs', 'Synapsi AI'],
    silver: ['Pixelfarm', 'RedShield', 'Orbita'],
    bronze: ['Fintrail', 'Codeworks Italia'],
    community: ['Milano Frontend Meetup', 'Women in Code Milano', 'Boolean Careers'],
    media: ['Stack & Spritz'],
};

const SPONSOR_LABELS = {
    gold: 'Gold',
    silver: 'Silver',
    bronze: 'Bronze',
    community: 'Community partner',
    media: 'Media partner',
};

const FAQ = [
    { q: 'Posso cambiare il nominativo sul biglietto?', a: 'Sì, gratuitamente fino al 10 dicembre scrivendo a info@devfest-milano.example.' },
    { q: 'Posso chiedere il rimborso?', a: 'Rimborso completo fino al 5 dicembre. Dopo quella data non è previsto il rimborso, ma puoi cedere il biglietto.' },
    { q: 'I talk saranno registrati?', a: 'I talk del Main Stage e della Sala A saranno pubblicati online entro gennaio 2027. I workshop e la CTF non vengono registrati.' },
    { q: 'Rilasciate un attestato di partecipazione?', a: 'Sì, arriva via email il giorno dopo l’evento.' },
    { q: 'Ci sono opzioni alimentari particolari?', a: 'La lunch box prevede menu vegetariano, vegano e senza glutine. Indicalo in fase di iscrizione.' },
    { q: 'Posso partecipare se sono alle prime armi?', a: 'Assolutamente sì: i talk con livello "Base" e i workshop sono pensati per chi inizia.' },
    { q: 'Come funziona la CTF?', a: 'Squadre da 3 o 4 persone, formabili anche sul posto. Iscrizione al desk della Sala C entro le 13:30.' },
    { q: 'È un evento accessibile?', a: 'Sì: la venue è senza barriere architettoniche, c’è la quiet room e il Main Stage ha i sottotitoli in tempo reale.' },
];

const CHECKLIST = [
    { id: 'ticket', label: 'Acquistare il biglietto' },
    { id: 'train', label: 'Prenotare il treno' },
    { id: 'laptop', label: 'Preparare il computer' },
    { id: 'workshops', label: 'Iscriversi ai workshop' },
    { id: 'wallet', label: 'Scaricare il biglietto sul telefono' },
];
