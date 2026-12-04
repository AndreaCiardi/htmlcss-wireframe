/* ==========================================================================
   DevFest Milano 2026 — script principale
   Dati in data.js. Blocchi:
   1. Utility          5. Planner
   2. Render           6. Form di iscrizione (simulazione, drawer)
   3. Programma        7. Tema
   4. Countdown        8. Scroll, menu e animazioni (GSAP + Lenis)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ======================================================================
       1. UTILITY
       ====================================================================== */
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

    const escapeHtml = (value) => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const formatEuro = (value) => `${Number(value).toLocaleString('it-IT')}€`;
    const toMinutes = (time) => {
        const [h, m] = time.split(':').map(Number);
        return h * 60 + m;
    };
    const atEventTime = (time) => new Date(`${EVENT.day}T${time}:00${EVENT.tz}`);
    const pad = (n) => String(n).padStart(2, '0');

    const roomById = (id) => ROOMS.find((room) => room.id === id);
    const speakerById = (id) => SPEAKERS.find((speaker) => speaker.id === id);
    const sessionById = (id) => SESSIONS.find((session) => session.id === id);
    const ticketById = (id) => TICKETS.find((ticket) => ticket.id === id);

    const initials = (name) => name.split(' ').map((part) => part[0]).slice(0, 2).join('');

    // Ora simulata: ?now=2026-12-12T11:00 (fuso Europe/Rome). Il tempo poi scorre normalmente.
    const nowOffset = (() => {
        const param = new URLSearchParams(window.location.search).get('now');
        if (!param) return 0;
        const hasZone = /([+-]\d{2}:?\d{2}|Z)$/.test(param);
        const simulated = new Date(hasZone ? param : `${param}${EVENT.tz}`);
        return Number.isNaN(simulated.getTime()) ? 0 : simulated.getTime() - Date.now();
    })();
    const getNow = () => new Date(Date.now() + nowOffset);

    const storage = {
        get(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw ? JSON.parse(raw) : fallback;
            } catch (error) {
                return fallback;
            }
        },
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (error) {
                /* storage non disponibile: si continua senza salvare */
            }
        },
    };

    const seatsAvailable = (session) => (session.seats ? session.seats.total - session.seats.taken : null);

    const seatsBadge = (session) => {
        const left = seatsAvailable(session);
        if (left === null) return '';
        if (left <= 0) return '<span class="badge badge--seats is-soldout">Sold out</span>';
        const low = left < 5 ? ' is-low' : '';
        return `<span class="badge badge--seats${low}">${left}/${session.seats.total} disponibili</span>`;
    };

    const speakerLinks = (session) => {
        if (!session.speakers.length) return escapeHtml(session.speakerNote || '');
        return session.speakers
            .map((id) => {
                const speaker = speakerById(id);
                return `<a href="#speaker-${id}" data-speaker-link="${id}">${escapeHtml(speaker.name)}</a>`;
            })
            .join(', ');
    };

    /* ======================================================================
       2. RENDER DEI CONTENUTI STATICI DA DATI
       ====================================================================== */
    function renderStats() {
        $('#stats-list').innerHTML = STATS.map((stat) => `
            <li class="stat">
                <span class="stat-value" data-count="${stat.value}">${stat.value}</span>
                <span class="stat-label mono">${escapeHtml(stat.label)}</span>
            </li>`).join('');
    }

    function renderTimeline() {
        $('#timeline').innerHTML = EDITIONS.map((edition, index) => `
            <article class="h-panel timeline-station${index === EDITIONS.length - 1 ? ' is-current' : ''}">
                <span class="panel-index mono">03 / Edizione ${index + 1}</span>
                <p class="timeline-year">${edition.year}</p>
                <dl class="mono">
                    <dt>Location</dt><dd>${escapeHtml(edition.venue)}</dd>
                    <dt>Persone</dt><dd>${escapeHtml(edition.people)}</dd>
                    <dt>Nota</dt><dd>${escapeHtml(edition.note)}</dd>
                </dl>
            </article>`).join('');

        $('#rooms-list').innerHTML = ROOMS.map((room) => `
            <li data-room="${room.id}">
                <span><strong>${escapeHtml(room.label || room.name)}</strong><small>${escapeHtml(room.use)}</small></span>
                <span class="mono">${room.capacity} posti · ${escapeHtml(room.floor)}</span>
            </li>`).join('');
    }

    function renderSpeakers() {
        const cards = SPEAKERS.map((speaker, index) => {
            const sessions = SESSIONS.filter((session) => session.speakers.includes(speaker.id));
            const tags = sessions
                .map((session) => `<span class="badge">${session.start} · ${escapeHtml(shortTitle(session.title))}</span>`)
                .join('');
            return `
            <article class="speaker-card" id="speaker-${speaker.id}">
                <div class="speaker-avatar" aria-hidden="true">
                    <img src="${speaker.image}" alt="${escapeHtml(speaker.name)}">
                </div>
                <div class="speaker-body">
                    <h3>${escapeHtml(speaker.name)}</h3>
                    <p class="speaker-role mono">${escapeHtml(speaker.role)} · ${escapeHtml(speaker.company)}</p>
                    <p class="speaker-bio">${escapeHtml(speaker.bio)}</p>
                    <div class="speaker-tags">${tags}</div>
                    <div class="speaker-social">
                        <a href="#" aria-label="LinkedIn di ${escapeHtml(speaker.name)}">LinkedIn</a>
                        <a href="#" aria-label="Sito di ${escapeHtml(speaker.name)}">Sito</a>
                    </div>
                </div>
            </article>`;
        }).join('');

        $('#speaker-track').innerHTML = `${cards}
            <article class="speaker-card speaker-more">
                <strong>+12</strong>
                <p>…e altri 12 speaker della community: lightning talk, mentor e giudici della CTF.</p>
            </article>`;
    }

    // Titolo breve per i tag: rimuove il prefisso "Keynote di apertura: " ecc.
    function shortTitle(title) {
        const parts = title.split(': ');
        return parts.length > 1 && parts[0].length > 12 ? parts[0] : parts[parts.length - 1];
    }

    function renderTickets() {
        $('#ticket-list').innerHTML = TICKETS.map((ticket) => {
            const classes = ['ticket-card'];
            if (ticket.soldOut) classes.push('is-sold-out');
            if (ticket.featured) classes.push('is-featured');

            let status = '';
            if (ticket.soldOut) status = '<span class="badge badge--soldout">Esaurito</span>';
            else if (ticket.left) status = `<span class="badge badge--left">Ultimi ${ticket.left}</span>`;
            else if (ticket.featured) status = '<span class="badge">Consigliato</span>';

            return `
            <article class="${classes.join(' ')}" data-reveal>
                <div class="ticket-head">
                    <h3>${escapeHtml(ticket.name)}</h3>
                    ${status}
                </div>
                <p class="ticket-price">${ticket.price}<small>€</small></p>
                <ul class="ticket-includes">
                    ${ticket.includes.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                </ul>
                <button type="button" class="btn-primary" data-open-form data-ticket="${ticket.id}" ${ticket.soldOut ? 'disabled' : ''}>
                    ${ticket.soldOut ? 'Esaurito' : `Scegli ${escapeHtml(ticket.name)}`}
                </button>
            </article>`;
        }).join('');

        $('#ticket-extra').innerHTML = `
            <div>
                <h3>${escapeHtml(EXTRAS.lunch.name)} <span class="badge">Extra</span></h3>
                <p>${escapeHtml(EXTRAS.lunch.note)}</p>
            </div>
            <strong>+${formatEuro(EXTRAS.lunch.price)}</strong>`;

        updateSeatsLeft();
    }

    function updateSeatsLeft() {
        $('#seats-left').textContent = EVENT.seatsLeft;
    }

    function renderSponsors() {
        $('#sponsor-wall').innerHTML = Object.keys(SPONSORS).map((tier) => `
            <div class="sponsor-tier sponsor-tier--${tier}" data-reveal>
                <p class="sponsor-tier-label mono">${escapeHtml(SPONSOR_LABELS[tier])}</p>
                <div class="sponsor-logos">
                    ${SPONSORS[tier].map((name, i) => `<span class="wordmark wordmark--${((name.length + i) % 4) + 1}">${escapeHtml(name)}</span>`).join('')}
                </div>
            </div>`).join('');
    }

    function renderFaq() {
        const list = $('#faq-list');
        list.innerHTML = FAQ.map((item, index) => `
            <details data-reveal>
                <summary><span><span class="faq-num mono">${pad(index + 1)}</span>${escapeHtml(item.q)}</span><span class="faq-icon" aria-hidden="true"></span></summary>
                <p class="faq-answer">${escapeHtml(item.a)}</p>
            </details>`).join('');

        // Aprirne una chiude le altre
        $$('details', list).forEach((details) => {
            details.addEventListener('toggle', () => {
                if (!details.open) return;
                $$('details', list).forEach((other) => {
                    if (other !== details) other.open = false;
                });
            });
        });
    }

    /* ======================================================================
       3. PROGRAMMA (griglia orizzontale per fascia oraria + filtri)
       ====================================================================== */
    const scheduleState = {
        rooms: new Set(ROOMS.map((room) => room.id)),
        level: 'all',
    };

    function buildColumns() {
        const columns = new Map();
        SESSIONS.forEach((session) => {
            if (!columns.has(session.start)) columns.set(session.start, { start: session.start, sessions: [] });
            columns.get(session.start).sessions.push(session);
        });
        const sessionCols = Array.from(columns.values()).map((col) => ({ ...col, type: 'sessions' }));
        const breakCols = COMMON_SLOTS.map((slot) => ({ ...slot, type: 'break' }));
        return [...sessionCols, ...breakCols].sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
    }

    function sessionCardHtml(session) {
        const room = roomById(session.room);
        return `
            <article class="session-card" data-room="${session.room}" data-session="${session.id}" data-level="${session.level}">
                <div class="session-meta">
                    <span>${session.start}–${session.end}</span>
                    <span>${escapeHtml(room.name)}</span>
                </div>
                <button type="button" class="session-open" data-session-open="${session.id}">${escapeHtml(session.title)}</button>
                <p class="session-speakers">${speakerLinks(session)}</p>
                <div class="session-badges">
                    <span class="badge badge--type">${escapeHtml(session.type)}</span>
                    <span class="badge">${escapeHtml(session.level)}</span>
                    ${seatsBadge(session)}
                </div>
            </article>`;
    }

    function renderSchedule() {
        $('#schedule-track').innerHTML = buildColumns().map((col) => {
            if (col.type === 'break') {
                return `
                <div class="schedule-col schedule-col--break">
                    <div class="schedule-time"><strong>${col.start}</strong><span class="mono">${col.end}</span></div>
                    <div class="break-card">
                        <p>${escapeHtml(col.title)}</p>
                        <span class="mono">${escapeHtml(col.where)}</span>
                    </div>
                </div>`;
            }
            const count = col.sessions.length;
            return `
                <div class="schedule-col" data-col="${col.start}">
                    <div class="schedule-time"><strong>${col.start}</strong><span class="mono">${count} ${count === 1 ? 'sessione' : 'sessioni'}</span></div>
                    ${col.sessions.map(sessionCardHtml).join('')}
                </div>`;
        }).join('');

        applyScheduleFilters();
        highlightLiveSessions();
    }

    function renderScheduleFilters() {
        $('#room-filters').innerHTML = ROOMS.map((room) => `
            <button type="button" class="room-toggle" data-room="${room.id}" data-room-toggle="${room.id}" aria-pressed="true">${escapeHtml(room.name)}</button>`).join('');

        const levelSelect = $('#level-filter');
        LEVELS.filter((level) => level !== 'Tutti').forEach((level) => {
            levelSelect.insertAdjacentHTML('beforeend', `<option value="${level}">${level}</option>`);
        });

        $('#room-filters').addEventListener('click', (event) => {
            const button = event.target.closest('[data-room-toggle]');
            if (!button) return;
            const id = button.dataset.roomToggle;
            const pressed = button.getAttribute('aria-pressed') === 'true';
            // Almeno una sala deve restare attiva
            if (pressed && scheduleState.rooms.size === 1) return;
            button.setAttribute('aria-pressed', String(!pressed));
            if (pressed) scheduleState.rooms.delete(id);
            else scheduleState.rooms.add(id);
            applyScheduleFilters();
        });

        levelSelect.addEventListener('change', () => {
            scheduleState.level = levelSelect.value;
            applyScheduleFilters();
        });
    }

    function applyScheduleFilters() {
        let visible = 0;
        $$('.session-card').forEach((card) => {
            const roomOk = scheduleState.rooms.has(card.dataset.room);
            // Le sessioni "Tutti" sono adatte a qualsiasi livello
            const levelOk = scheduleState.level === 'all'
                || card.dataset.level === scheduleState.level
                || card.dataset.level === 'Tutti';
            card.hidden = !(roomOk && levelOk);
            if (!card.hidden) visible += 1;
        });

        $$('.schedule-col[data-col]').forEach((col) => {
            col.hidden = !$$('.session-card', col).some((card) => !card.hidden);
        });

        $('#filter-count').textContent = `${visible} di ${SESSIONS.length} sessioni`;
        refreshScroll();
    }

    function highlightLiveSessions() {
        const now = getNow();
        $$('.session-card').forEach((card) => {
            const session = sessionById(card.dataset.session);
            const live = now >= atEventTime(session.start) && now < atEventTime(session.end);
            card.classList.toggle('is-live', live);
            const meta = $('.session-meta span', card);
            const existing = $('.live-tag', card);
            if (live && !existing) {
                meta.insertAdjacentHTML('beforeend', ' <span class="live-tag"><span class="live-dot" aria-hidden="true"></span>In corso</span>');
            } else if (!live && existing) {
                existing.remove();
            }
        });
    }

    // Dialog con il dettaglio della sessione
    const dialog = $('#session-dialog');
    const dialogBody = $('#dialog-body');

    function openSessionDialog(id) {
        const session = sessionById(id);
        if (!session) return;
        const room = roomById(session.room);
        const left = seatsAvailable(session);
        const canBook = left === null || left > 0;

        dialogBody.dataset.room = session.room;
        dialogBody.innerHTML = `
            <p class="mono">${session.start}–${session.end} · ${escapeHtml(room.label || room.name)}</p>
            <h3 id="dialog-title">${escapeHtml(session.title)}</h3>
            <p>${escapeHtml(session.description)}</p>
            <p class="session-speakers">${speakerLinks(session)}</p>
            <div class="session-badges">
                <span class="badge badge--type">${escapeHtml(session.type)}</span>
                <span class="badge">${escapeHtml(session.level)}</span>
                ${seatsBadge(session)}
            </div>
            <div class="dialog-actions">
                <button type="button" class="btn-primary" data-book-session="${session.id}" ${canBook ? '' : 'disabled'}>
                    ${canBook ? 'Aggiungi alla mia iscrizione' : 'Sold out'}
                </button>
            </div>`;

        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
            if (lenis) lenis.stop();
        }
    }

    dialog.addEventListener('close', () => {
        if (lenis && !drawer.classList.contains('is-open')) lenis.start();
    });

    // Chiusura cliccando sullo sfondo
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });

    /* ======================================================================
       4. COUNTDOWN
       ====================================================================== */
    const countdownGrid = $('#countdown-grid');
    const countdownLabel = $('#countdown-label');
    const countdownMessage = $('#countdown-message');
    const countdownNums = {
        days: $('[data-unit="days"]'),
        hours: $('[data-unit="hours"]'),
        minutes: $('[data-unit="minutes"]'),
        seconds: $('[data-unit="seconds"]'),
    };
    const eventStart = new Date(EVENT.start);
    const eventEnd = new Date(EVENT.end);
    let lastMinute = null;

    function tickCountdown() {
        const now = getNow();

        if (now >= eventStart) {
            const during = now < eventEnd;
            countdownGrid.hidden = true;
            countdownLabel.hidden = true;
            countdownMessage.hidden = false;
            countdownMessage.textContent = during
                ? "L'evento è in corso!"
                : 'Grazie per aver partecipato! Ci vediamo nel 2027';
        } else {
            const diff = eventStart - now;
            const days = Math.floor(diff / 86400000);
            const hours = Math.floor((diff % 86400000) / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);
            countdownNums.days.textContent = pad(days);
            countdownNums.hours.textContent = pad(hours);
            countdownNums.minutes.textContent = pad(minutes);
            countdownNums.seconds.textContent = pad(seconds);
        }

        // Aggiorna l'evidenziazione delle sessioni una volta al minuto
        const minute = now.getMinutes();
        if (minute !== lastMinute) {
            lastMinute = minute;
            highlightLiveSessions();
        }
    }

    /* ======================================================================
       5. PLANNER (checklist + budget)
       ====================================================================== */
    const PLANNER_KEY = 'df26-planner';
    const plannerState = storage.get(PLANNER_KEY, {
        checked: ['ticket', 'laptop', 'workshops'],
        ticket: 'standard',
        lunch: true,
        transport: 20,
        other: 0,
    });

    function initPlanner() {
        const list = $('#checklist');
        list.innerHTML = CHECKLIST.map((item) => `
            <li>
                <label class="check-row">
                    <input type="checkbox" value="${item.id}" ${plannerState.checked.includes(item.id) ? 'checked' : ''}>
                    <span>${escapeHtml(item.label)}</span>
                </label>
            </li>`).join('');

        list.addEventListener('change', () => {
            plannerState.checked = $$('input:checked', list).map((input) => input.value);
            updateChecklist();
            storage.set(PLANNER_KEY, plannerState);
        });

        const ticketSelect = $('#budget-ticket');
        ticketSelect.innerHTML = TICKETS.map((ticket) => `
            <option value="${ticket.id}" ${ticket.soldOut ? 'disabled' : ''}>${escapeHtml(ticket.name)} — ${formatEuro(ticket.price)}${ticket.soldOut ? ' (esaurito)' : ''}</option>`).join('');

        ticketSelect.value = ticketById(plannerState.ticket) && !ticketById(plannerState.ticket).soldOut ? plannerState.ticket : 'standard';
        $('#budget-lunch').checked = Boolean(plannerState.lunch);
        $('#budget-transport').value = plannerState.transport;
        $('#budget-other').value = plannerState.other;

        $('#budget-form').addEventListener('input', updateBudget);
        $('#budget-form').addEventListener('submit', (event) => event.preventDefault());

        updateChecklist();
        updateBudget();
    }

    function updateChecklist() {
        const done = plannerState.checked.length;
        const total = CHECKLIST.length;
        $('#checklist-count').textContent = `${done} di ${total} completati`;
        $('#checklist-progress').setAttribute('aria-valuenow', String(done));
        $('#checklist-bar').style.setProperty('--value', String(done / total));
    }

    function updateBudget() {
        const ticket = ticketById($('#budget-ticket').value);
        const lunch = $('#budget-lunch').checked;
        const transport = Math.max(0, Number($('#budget-transport').value) || 0);
        const other = Math.max(0, Number($('#budget-other').value) || 0);
        const total = (ticket ? ticket.price : 0) + (lunch ? EXTRAS.lunch.price : 0) + transport + other;

        $('#budget-total').textContent = formatEuro(total);

        Object.assign(plannerState, { ticket: ticket ? ticket.id : 'standard', lunch, transport, other });
        storage.set(PLANNER_KEY, plannerState);
    }

    /* ======================================================================
       6. FORM DI ISCRIZIONE — simulazione in 3 step dentro un drawer
       ====================================================================== */
    const drawer = $('#drawer-form');
    const overlay = $('#drawer-overlay');
    const form = $('#registration-form');
    const steps = [$('#step-1'), $('#step-2'), $('#step-3')];
    const stepBadges = $$('.step-badge');

    const nomeInput = $('#nome');
    const emailInput = $('#email');
    const ruoloSelect = $('#ruolo');
    const lunchInput = $('#lunch');
    const dietGroup = $('#diet-group');
    const dietSelect = $('#diet');
    const tshirtGroup = $('#tshirt-group');
    const tshirtSelect = $('#tshirt');
    const privacyInput = $('#privacy');

    const errorStep1 = $('#error-step-1');
    const errorStep2 = $('#error-step-2');
    const conflictAlert = $('#conflict-alert');

    const successBox = $('#form-success');
    const successSummary = $('#success-summary');
    const successEvents = $('#success-events');
    const ticketCode = $('#ticket-code');

    let currentStep = 1;
    let lastFocused = null;

    function renderTicketOptions() {
        $('#ticket-options').innerHTML = TICKETS.map((ticket) => `
            <label class="radio-item${ticket.soldOut ? ' is-disabled' : ''}">
                <input type="radio" name="ticket" value="${ticket.id}" ${ticket.soldOut ? 'disabled' : ''}>
                <span>${escapeHtml(ticket.name)}${ticket.soldOut ? ' · Esaurito' : ''}</span>
                <strong>${formatEuro(ticket.price)}</strong>
            </label>`).join('');
    }

    function renderSessionOptions() {
        const selected = new Set(getSelectedSessions().map((session) => session.id));
        const groups = new Map();
        [...SESSIONS]
            .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
            .forEach((session) => {
                if (!groups.has(session.start)) groups.set(session.start, []);
                groups.get(session.start).push(session);
            });

        $('#session-options').innerHTML = Array.from(groups.entries()).map(([start, sessions]) => `
            <div class="session-group">
                <p class="session-group-time mono">${start}</p>
                ${sessions.map((session) => {
                    const room = roomById(session.room);
                    const left = seatsAvailable(session);
                    const soldOut = left !== null && left <= 0;
                    const seats = left === null ? '' : soldOut ? ' · Sold out' : ` · ${left}/${session.seats.total} posti`;
                    return `
                    <label class="checkbox-item${soldOut ? ' is-disabled' : ''}">
                        <input type="checkbox" name="sessioni" value="${session.id}" ${soldOut ? 'disabled' : ''} ${selected.has(session.id) && !soldOut ? 'checked' : ''}>
                        <span>${escapeHtml(session.title)}
                            <small>${session.start}–${session.end} · ${escapeHtml(room.name)}${seats}</small>
                        </span>
                    </label>`;
                }).join('')}
            </div>`).join('');
    }

    function getSelectedTicket() {
        const checked = $('input[name="ticket"]:checked', form);
        return checked ? ticketById(checked.value) : null;
    }

    function getSelectedSessions() {
        return $$('input[name="sessioni"]:checked', form)
            .map((input) => sessionById(input.value))
            .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
    }

    function findConflicts(sessions) {
        const conflicts = [];
        for (let i = 0; i < sessions.length; i += 1) {
            for (let j = i + 1; j < sessions.length; j += 1) {
                const a = sessions[i];
                const b = sessions[j];
                if (toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end)) {
                    conflicts.push([a, b]);
                }
            }
        }
        return conflicts;
    }

    function updateConflicts() {
        const conflicts = findConflicts(getSelectedSessions());
        if (!conflicts.length) {
            conflictAlert.hidden = true;
            conflictAlert.textContent = '';
            return;
        }
        conflictAlert.hidden = false;
        conflictAlert.textContent = conflicts
            .map(([a, b]) => `Hai scelto due sessioni sovrapposte (${a.start} e ${b.start}): ${shortTitle(a.title)} e ${shortTitle(b.title)}.`)
            .join(' ') + ' Puoi comunque continuare.';
    }

    function showStep(stepNumber) {
        currentStep = stepNumber;
        steps.forEach((step, index) => step.classList.toggle('active', index + 1 === stepNumber));
        stepBadges.forEach((badge) => {
            const badgeStep = Number(badge.dataset.step);
            badge.classList.toggle('active', badgeStep === stepNumber);
            badge.classList.toggle('is-done', badgeStep < stepNumber);
        });
        drawer.scrollTop = 0;
    }

    function updateConditionalFields() {
        const ticket = getSelectedTicket();
        dietGroup.hidden = !lunchInput.checked;
        tshirtGroup.hidden = !(ticket && ticket.id === 'supporter');
    }

    function resetSimulation() {
        form.reset();
        errorStep1.textContent = '';
        errorStep2.textContent = '';
        conflictAlert.hidden = true;
        [nomeInput, emailInput].forEach((input) => input.removeAttribute('aria-invalid'));
        successBox.hidden = true;
        form.hidden = false;
        renderSessionOptions();
        const standard = $('input[name="ticket"][value="standard"]', form);
        if (standard) standard.checked = true;
        updateConditionalFields();
        showStep(1);
    }

    function validateStep1() {
        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const emailValida = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        nomeInput.removeAttribute('aria-invalid');
        emailInput.removeAttribute('aria-invalid');

        if (!nome) {
            errorStep1.textContent = 'Inserisci il tuo nome e cognome.';
            nomeInput.setAttribute('aria-invalid', 'true');
            nomeInput.focus();
            return false;
        }
        if (!emailValida) {
            errorStep1.textContent = 'Inserisci un indirizzo email valido.';
            emailInput.setAttribute('aria-invalid', 'true');
            emailInput.focus();
            return false;
        }
        if (!getSelectedTicket()) {
            errorStep1.textContent = 'Scegli un tipo di biglietto.';
            const first = $('input[name="ticket"]:not(:disabled)', form);
            if (first) first.focus();
            return false;
        }
        if (!privacyInput.checked) {
            errorStep1.textContent = 'Per continuare devi accettare l’informativa privacy.';
            privacyInput.focus();
            return false;
        }
        errorStep1.textContent = '';
        return true;
    }

    function validateStep2() {
        if (!getSelectedSessions().length) {
            errorStep2.textContent = 'Seleziona almeno una sessione a cui partecipare.';
            return false;
        }
        errorStep2.textContent = '';
        return true;
    }

    function calcTotal() {
        const ticket = getSelectedTicket();
        return (ticket ? ticket.price : 0) + (lunchInput.checked ? EXTRAS.lunch.price : 0);
    }

    function renderSummary() {
        const ticket = getSelectedTicket();
        const sessions = getSelectedSessions();
        const extras = [];
        if (lunchInput.checked) extras.push(`Lunch box (${dietSelect.value.toLowerCase()}) · ${formatEuro(EXTRAS.lunch.price)}`);
        if (ticket.id === 'supporter') extras.push(`T-shirt taglia ${tshirtSelect.value}`);

        $('#summary').innerHTML = `
            <div class="summary-block">
                <h3>Dati</h3>
                <dl>
                    <dt>Nome</dt><dd>${escapeHtml(nomeInput.value.trim())}</dd>
                    <dt>Email</dt><dd>${escapeHtml(emailInput.value.trim())}</dd>
                    <dt>Ruolo</dt><dd>${escapeHtml(ruoloSelect.value)}</dd>
                </dl>
            </div>
            <div class="summary-block">
                <h3>Biglietto ed extra</h3>
                <dl>
                    <dt>${escapeHtml(ticket.name)}</dt><dd>${formatEuro(ticket.price)}</dd>
                    ${extras.map((extra) => `<dt>Extra</dt><dd>${escapeHtml(extra)}</dd>`).join('')}
                </dl>
            </div>
            <div class="summary-block">
                <h3>Sessioni (${sessions.length})</h3>
                <ul>
                    ${sessions.map((session) => `<li><span class="mono">${session.start}</span><span>${escapeHtml(session.title)} · ${escapeHtml(roomById(session.room).name)}</span></li>`).join('')}
                </ul>
            </div>
            <div class="summary-total">
                <span class="mono">Totale da pagare</span>
                <strong>${formatEuro(calcTotal())}</strong>
            </div>`;
    }

    function generateTicketCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const block = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
        return `DF26-${block()}-${block()}`;
    }

    function confirmRegistration() {
        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const sessions = getSelectedSessions();

        // Simulazione: aggiorna posti dell'evento e dei workshop scelti
        if (EVENT.seatsLeft > 0) EVENT.seatsLeft -= 1;
        sessions.forEach((session) => {
            if (session.seats && session.seats.taken < session.seats.total) session.seats.taken += 1;
        });
        updateSeatsLeft();
        renderSchedule();

        ticketCode.textContent = generateTicketCode();
        successSummary.textContent = `Grazie ${nome}! Riceverai via ${email} la conferma della tua iscrizione e il biglietto. Totale: ${formatEuro(calcTotal())}. Le tue sessioni:`;
        successEvents.innerHTML = sessions
            .map((session) => `<li><span class="mono">${session.start}</span> · ${escapeHtml(session.title)} (${escapeHtml(roomById(session.room).name)})</li>`)
            .join('');

        form.hidden = true;
        successBox.hidden = false;
        stepBadges.forEach((badge) => {
            badge.classList.remove('active');
            badge.classList.add('is-done');
        });
        drawer.scrollTop = 0;
    }

    function openDrawer({ ticketId, sessionId } = {}) {
        if (!form.hidden && ticketId) {
            const radio = $(`input[name="ticket"][value="${ticketId}"]`, form);
            if (radio && !radio.disabled) radio.checked = true;
            updateConditionalFields();
        }
        if (!form.hidden && sessionId) {
            const checkbox = $(`input[name="sessioni"][value="${sessionId}"]`, form);
            if (checkbox && !checkbox.disabled) checkbox.checked = true;
            updateConditionalFields();
            updateConflicts();
        }

        lastFocused = document.activeElement;
        overlay.hidden = false;
        drawer.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        if (lenis) lenis.stop();
        closeMobileMenu();

        window.setTimeout(() => {
            const target = form.hidden ? $('#btn-reset') : $('input, select, button', steps[currentStep - 1]);
            if (target) target.focus();
        }, 60);
    }

    function closeDrawer() {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        overlay.hidden = true;
        document.body.classList.remove('no-scroll');
        if (lenis) lenis.start();
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    function initForm() {
        renderTicketOptions();
        renderSessionOptions();

        $('#btn-next').addEventListener('click', () => {
            if (validateStep1()) showStep(2);
        });

        $('#btn-next-2').addEventListener('click', () => {
            if (!validateStep2()) return;
            renderSummary();
            showStep(3);
        });

        $$('[data-go-step]', form).forEach((button) => {
            button.addEventListener('click', () => {
                errorStep2.textContent = '';
                showStep(Number(button.dataset.goStep));
            });
        });

        form.addEventListener('change', (event) => {
            if (event.target.name === 'ticket' || event.target === lunchInput) updateConditionalFields();
            if (event.target.name === 'sessioni') {
                updateConflicts();
                if (getSelectedSessions().length) errorStep2.textContent = '';
            }
        });

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            // Invio con Enter negli step intermedi = "Avanti"
            if (currentStep === 1) {
                if (validateStep1()) showStep(2);
                return;
            }
            if (currentStep === 2) {
                if (validateStep2()) {
                    renderSummary();
                    showStep(3);
                }
                return;
            }
            confirmRegistration();
        });

        $('#btn-reset').addEventListener('click', resetSimulation);
        $('#drawer-close').addEventListener('click', closeDrawer);
        overlay.addEventListener('click', closeDrawer);

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && drawer.classList.contains('is-open') && !dialog.open) closeDrawer();
            // Focus trap semplice dentro il drawer
            if (event.key === 'Tab' && drawer.classList.contains('is-open')) {
                const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])', drawer)
                    .filter((el) => el.offsetParent !== null);
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        resetSimulation();
    }

    /* ======================================================================
       7. TEMA CHIARO / SCURO
       ====================================================================== */
    const themeToggle = $('#theme-toggle');

    function syncThemeButton() {
        const dark = document.documentElement.dataset.theme === 'dark';
        themeToggle.setAttribute('aria-label', dark ? 'Attiva il tema chiaro' : 'Attiva il tema scuro');
        themeToggle.setAttribute('aria-pressed', String(dark));
    }

    themeToggle.addEventListener('click', () => {
        const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        try {
            localStorage.setItem('df26-theme', next);
        } catch (error) {
            /* nessun salvataggio */
        }
        syncThemeButton();
    });

    /* ======================================================================
       8. SCROLL, MENU E ANIMAZIONI
       ====================================================================== */
    const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
    let lenis = null;
    const rail = $('#site-rail');
    const railLinks = $('#rail-links');
    const burger = $('#rail-burger');
    const backToTop = $('#back-to-top');
    const navLinks = $$('[data-nav]');
    const navTargets = navLinks.map((link) => $(link.getAttribute('href'))).filter(Boolean);

    function refreshScroll() {
        if (hasGsap) window.ScrollTrigger.refresh();
    }

    // Elemento da usare per la posizione: il pin-spacer se la sezione è pinnata
    const scrollAnchor = (el) => (el.parentElement && el.parentElement.classList.contains('pin-spacer') ? el.parentElement : el);

    function scrollToTarget(target) {
        if (!target) return;
        const anchor = scrollAnchor(target);
        if (lenis) {
            lenis.scrollTo(anchor, { duration: 1.2 });
        } else {
            anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Scorre a un elemento dentro una traccia orizzontale (es. card di uno speaker)
    function scrollToHorizontalItem(item) {
        const section = item.closest('.h-section');
        const tween = section && section._hTween;
        if (lenis && tween && tween.scrollTrigger) {
            const track = $('.h-track', section);
            const viewport = $('.h-viewport', section);
            const max = Math.max(1, track.scrollWidth - viewport.clientWidth);
            const x = Math.min(max, Math.max(0, item.offsetLeft - viewport.clientWidth * 0.25));
            const st = tween.scrollTrigger;
            lenis.scrollTo(st.start + (x / max) * (st.end - st.start), { duration: 1.4 });
        } else {
            scrollToTarget(section);
            window.setTimeout(() => {
                item.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }, 400);
        }
        item.classList.add('is-highlighted');
        window.setTimeout(() => item.classList.remove('is-highlighted'), 2400);
    }

    function closeMobileMenu() {
        railLinks.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', () => {
        const open = !railLinks.classList.contains('is-open');
        railLinks.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
    });

    // Click delegati: ancore, apertura form, speaker, dettaglio sessione
    document.addEventListener('click', (event) => {
        const openForm = event.target.closest('[data-open-form]');
        if (openForm) {
            openDrawer({ ticketId: openForm.dataset.ticket });
            return;
        }

        const book = event.target.closest('[data-book-session]');
        if (book) {
            dialog.close();
            openDrawer({ sessionId: book.dataset.bookSession });
            return;
        }

        const sessionOpen = event.target.closest('[data-session-open]');
        if (sessionOpen) {
            openSessionDialog(sessionOpen.dataset.sessionOpen);
            return;
        }

        const speakerLink = event.target.closest('[data-speaker-link]');
        if (speakerLink) {
            event.preventDefault();
            if (dialog.open) dialog.close();
            const card = $(`#speaker-${speakerLink.dataset.speakerLink}`);
            if (card) scrollToHorizontalItem(card);
            return;
        }

        const anchor = event.target.closest('a[href^="#"]');
        if (anchor && anchor.getAttribute('href').length > 1) {
            const target = $(anchor.getAttribute('href'));
            if (!target) return;
            event.preventDefault();
            closeMobileMenu();
            scrollToTarget(target);
            history.replaceState(null, '', anchor.getAttribute('href'));
        } else if (anchor && anchor.getAttribute('href') === '#') {
            event.preventDefault();
        }
    });

    backToTop.addEventListener('click', () => {
        if (lenis) lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Link attivo, avanzamento nel rail e "torna su"
    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
            ticking = false;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const progress = max > 0 ? window.scrollY / max : 0;
            rail.style.setProperty('--progress', progress.toFixed(4));
            backToTop.hidden = window.scrollY < 600;

            const probe = window.innerHeight * 0.35;
            let current = null;
            navTargets.forEach((target) => {
                if (scrollAnchor(target).getBoundingClientRect().top <= probe) current = target;
            });
            navLinks.forEach((link) => {
                const active = current && link.getAttribute('href') === `#${current.id}`;
                link.classList.toggle('is-active', Boolean(active));
                if (active) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Smooth scroll sempre attivo (qualsiasi larghezza, anche con movimento ridotto)
    function initSmoothScroll() {
        if (typeof window.Lenis === 'undefined') return;
        lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
        if (hasGsap) {
            lenis.on('scroll', window.ScrollTrigger.update);
            // I pin cambiano l'altezza della pagina: Lenis deve ricalcolare il limite di scroll
            window.ScrollTrigger.addEventListener('refresh', () => lenis.resize());
            window.gsap.ticker.add((time) => lenis.raf(time * 1000));
            window.gsap.ticker.lagSmoothing(0);
        } else {
            const raf = (time) => {
                lenis.raf(time);
                window.requestAnimationFrame(raf);
            };
            window.requestAnimationFrame(raf);
        }
    }

    // Scroll a sezioni (desktop con mouse o trackpad): ogni gesto della rotellina
    // porta alla schermata successiva. Le sezioni orizzontali (e quelle più alte del
    // viewport) sono "zone libere": vanno percorse fino in fondo prima di passare oltre.
    function initSectionSnap() {
        if (!lenis) return;
        const query = window.matchMedia('(min-width: 721px) and (hover: hover) and (pointer: fine)');
        const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        let enabled = false;
        let animating = false;
        let waitQuiet = false;
        let lastWheel = 0;

        // Intervallo di scroll di ogni schermata, ricalcolato a ogni gesto.
        // Uno sforamento sotto i 48px (la padding inferiore) non crea una zona libera.
        function getScreens() {
            const vh = window.innerHeight;
            return $$('[data-screen]').map((el) => {
                const anchor = scrollAnchor(el);
                const start = Math.round(anchor.getBoundingClientRect().top + window.scrollY);
                const overflow = Math.round(anchor.offsetHeight - vh);
                return { el, start, end: start + (overflow > 48 ? overflow : 0) };
            });
        }

        function currentIndex(screens, y) {
            let index = 0;
            screens.forEach((screen, i) => {
                if (screen.start <= y + 2) index = i;
            });
            return index;
        }

        function jumpTo(position) {
            animating = true;
            lenis.scrollTo(position, {
                duration: 0.9,
                easing: easeInOutCubic,
                lock: true,
                force: true,
                onComplete: () => {
                    animating = false;
                    waitQuiet = true;
                },
            });
        }

        function step(direction, amount) {
            const screens = getScreens();
            const y = lenis.scroll;
            const index = currentIndex(screens, y);
            const screen = screens[index];
            const max = document.documentElement.scrollHeight - window.innerHeight;

            // Dentro una zona libera: si scorre fino al bordo
            const inside = y >= screen.start - 2 && y <= screen.end + 2;
            if (inside && screen.end > screen.start) {
                const atEdge = direction > 0 ? y >= screen.end - 2 : y <= screen.start + 2;
                if (!atEdge) {
                    const base = lenis.isScrolling ? lenis.targetScroll : y;
                    const target = Math.min(screen.end, Math.max(screen.start, base + amount));
                    lenis.scrollTo(target, { lerp: 0.12, force: true });
                    if (target === screen.end || target === screen.start) waitQuiet = true;
                    return;
                }
            }

            if (direction > 0) {
                const next = screens[index + 1];
                if (next) jumpTo(Math.min(next.start, max));
            } else if (!inside) {
                // Tra due schermate (es. dopo il drag della scrollbar): si torna alla fine di quella corrente
                jumpTo(screen.end);
            } else if (index > 0) {
                jumpTo(screens[index - 1].end);
            }
        }

        function blocked(target) {
            return drawer.classList.contains('is-open') || dialog.open
                || railLinks.classList.contains('is-open')
                || (target instanceof Element && target.closest('[data-lenis-prevent], dialog'));
        }

        function onWheel(event) {
            if (!enabled || event.ctrlKey || blocked(event.target)) return;
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
            event.preventDefault();
            event.stopPropagation();

            const now = performance.now();
            const gap = now - lastWheel;
            lastWheel = now;
            if (animating) return;
            if (waitQuiet) {
                // Ignora l'inerzia del trackpad: serve un nuovo gesto
                if (gap < 200) return;
                waitQuiet = false;
            }
            const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
            if (delta === 0) return;
            step(Math.sign(delta), delta);
        }

        function onKey(event) {
            if (!enabled || event.altKey || event.ctrlKey || event.metaKey || blocked(event.target)) return;
            const el = event.target instanceof Element ? event.target : null;
            if (el && el.closest('input, select, textarea, [contenteditable]')) return;
            // La barra spaziatrice su pulsanti e link deve attivarli, non scorrere
            if (el && event.key === ' ' && el.closest('button, a, summary, label')) return;
            const vh = window.innerHeight;
            const keys = {
                ArrowDown: 120, ArrowUp: -120, PageDown: vh * 0.8, PageUp: -vh * 0.8, ' ': event.shiftKey ? -vh * 0.8 : vh * 0.8,
            };
            if (event.key === 'Home' || event.key === 'End') {
                event.preventDefault();
                const screens = getScreens();
                jumpTo(event.key === 'Home' ? 0 : screens[screens.length - 1].start);
                return;
            }
            if (!(event.key in keys)) return;
            event.preventDefault();
            if (animating) return;
            waitQuiet = false;
            step(Math.sign(keys[event.key]), keys[event.key]);
        }

        // Al resize ci si riallinea all'inizio della schermata corrente
        let resizeTimer = 0;
        function onResize() {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => {
                if (!enabled || animating) return;
                const screens = getScreens();
                const screen = screens[currentIndex(screens, lenis.scroll)];
                if (screen.end === screen.start) lenis.scrollTo(screen.start, { immediate: true, force: true });
            }, 250);
        }

        function apply() {
            enabled = query.matches;
            document.documentElement.classList.toggle('is-snap', enabled);
            refreshScroll();
        }

        window.addEventListener('wheel', onWheel, { capture: true, passive: false });
        window.addEventListener('keydown', onKey);
        window.addEventListener('resize', onResize);
        query.addEventListener('change', apply);
        apply();
    }

    function initMotion() {
        if (!hasGsap) return;
        const { gsap, ScrollTrigger } = window;
        gsap.registerPlugin(ScrollTrigger);
        const mm = gsap.matchMedia();

        // Desktop: sezioni orizzontali pinnate (anche con movimento ridotto,
        // perché lo spostamento segue la rotellina). Il parallax solo senza movimento ridotto.
        mm.add({
            desktop: '(min-width: 721px)',
            motion: '(prefers-reduced-motion: no-preference)',
        }, (context) => {
            if (!context.conditions.desktop) return undefined;
            document.documentElement.classList.add('is-hscroll');

            $$('.h-section').forEach((section) => {
                const track = $('.h-track', section);
                const viewport = $('.h-viewport', section);
                const bar = $('.h-progress', section);
                const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

                const tween = gsap.to(track, {
                    x: () => -distance(),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top top',
                        end: () => `+=${distance()}`,
                        pin: true,
                        scrub: 0.6,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => {
                            if (bar) bar.style.setProperty('--h-progress', self.progress.toFixed(4));
                        },
                    },
                });
                section._hTween = tween;

                // Parallax delle immagini nella galleria
                if (context.conditions.motion && section.classList.contains('h-section--gallery')) {
                    $$('.gallery-frame img', section).forEach((img) => {
                        gsap.fromTo(img, { xPercent: -6 }, {
                            xPercent: 6,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: img.closest('.gallery-item'),
                                containerAnimation: tween,
                                start: 'left right',
                                end: 'right left',
                                scrub: true,
                            },
                        });
                    });
                }
            });

            return () => {
                document.documentElement.classList.remove('is-hscroll');
                $$('.h-section').forEach((section) => { section._hTween = null; });
            };
        });

        // Animazioni di ingresso (qualsiasi larghezza, senza movimento ridotto)
        mm.add('(prefers-reduced-motion: no-preference)', () => {
            // Titolo dell'hero riga per riga
            gsap.from('.hero-title .line > span', {
                yPercent: 110,
                duration: 0.9,
                ease: 'power4.out',
                stagger: 0.08,
                delay: 0.1,
            });
            gsap.from('.hero-meta > span, .hero-claim, .hero-lead, .hero-actions, .hero-side', {
                opacity: 0,
                y: 16,
                duration: 0.6,
                ease: 'power2.out',
                stagger: 0.06,
                delay: 0.35,
            });

            // Reveal dei blocchi verticali
            const reveals = $$('[data-reveal]');
            gsap.set(reveals, { opacity: 0, y: 24 });
            ScrollTrigger.batch(reveals, {
                start: 'top 88%',
                once: true,
                onEnter: (batch) => gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power2.out',
                    stagger: 0.06,
                    overwrite: true,
                }),
            });

            // Contatori dei numeri chiave
            $$('[data-count]').forEach((el) => {
                const target = Number(el.dataset.count);
                const counter = { value: 0 };
                el.textContent = '0';
                gsap.to(counter, {
                    value: target,
                    duration: 1.4,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
                    onUpdate: () => { el.textContent = Math.round(counter.value); },
                });
            });

            return () => {
                gsap.set($$('[data-reveal]'), { clearProps: 'all' });
                $$('[data-count]').forEach((el) => { el.textContent = el.dataset.count; });
            };
        });

        // Ricalcolo quando font e immagini sono pronti
        window.addEventListener('load', () => ScrollTrigger.refresh());
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    /* ======================================================================
       AVVIO
       ====================================================================== */
    renderStats();
    renderTimeline();
    renderSpeakers();
    renderTickets();
    renderSponsors();
    renderFaq();
    renderScheduleFilters();
    renderSchedule();
    initPlanner();
    initForm();
    syncThemeButton();

    tickCountdown();
    window.setInterval(tickCountdown, 1000);

    initSmoothScroll();
    initMotion();
    initSectionSnap();
    onScroll();

    // Se si arriva con un'ancora nell'URL, ci si posiziona dopo il setup dei pin.
    // I refresh automatici di ScrollTrigger (font, immagini) possono spostare la pagina:
    // per i primi 2 secondi ci si riposiziona dopo ognuno, finché l'utente non interagisce.
    const hashTarget = window.location.hash.length > 1 ? $(window.location.hash) : null;
    if (hashTarget) {
        let active = true;
        const goToHash = () => {
            if (!active) return;
            const top = scrollAnchor(hashTarget).getBoundingClientRect().top + window.scrollY;
            if (lenis) {
                lenis.resize();
                lenis.scrollTo(top, { immediate: true, force: true });
            } else {
                window.scrollTo(0, top);
            }
        };
        const stop = () => {
            active = false;
            if (hasGsap) window.ScrollTrigger.removeEventListener('refresh', goToHash);
        };
        if (hasGsap) window.ScrollTrigger.addEventListener('refresh', goToHash);
        ['wheel', 'keydown', 'touchstart', 'mousedown'].forEach((type) => window.addEventListener(type, stop, { once: true, passive: true }));
        window.setTimeout(stop, 2000);
        window.setTimeout(goToHash, 100);
    }
});
