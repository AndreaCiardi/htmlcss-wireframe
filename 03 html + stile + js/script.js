document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const stepBadges = document.querySelectorAll('.step-badge');

    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const ruoloSelect = document.getElementById('ruolo');

    const errorStep1 = document.getElementById('error-step-1');
    const errorStep2 = document.getElementById('error-step-2');

    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');
    const btnReset = document.getElementById('btn-reset');

    const successBox = document.getElementById('form-success');
    const successSummary = document.getElementById('success-summary');
    const successEvents = document.getElementById('success-events');

    function showStep(stepNumber) {
        step1.classList.toggle('active', stepNumber === 1);
        step2.classList.toggle('active', stepNumber === 2);

        stepBadges.forEach((badge) => {
            const badgeStep = Number(badge.dataset.step);
            badge.classList.toggle('active', badgeStep === stepNumber);
        });
    }

    function resetSimulation() {
        form.reset();
        errorStep1.textContent = '';
        errorStep2.textContent = '';
        successBox.hidden = true;
        form.hidden = false;
        showStep(1);
    }

    // Reset automatico al caricamento della pagina
    resetSimulation();

    btnNext.addEventListener('click', () => {
        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const emailValida = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!nome) {
            errorStep1.textContent = 'Inserisci il tuo nome e cognome.';
            nomeInput.focus();
            return;
        }

        if (!emailValida) {
            errorStep1.textContent = 'Inserisci un indirizzo email valido.';
            emailInput.focus();
            return;
        }

        errorStep1.textContent = '';
        showStep(2);
    });

    btnPrev.addEventListener('click', () => {
        errorStep2.textContent = '';
        showStep(1);
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const selectedEvents = Array.from(
            form.querySelectorAll('input[name="eventi"]:checked')
        ).map((checkbox) => checkbox.value);

        if (selectedEvents.length === 0) {
            errorStep2.textContent = 'Seleziona almeno un evento a cui partecipare.';
            return;
        }

        errorStep2.textContent = '';
        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const ruolo = ruoloSelect.value;

        successSummary.textContent =
            `Grazie ${nome} (${ruolo})! Riceverai via ${email} maggiori informazioni riguardo la tua presentazione. Sotto trovi il recap dei tuoi eventi selezionati:`;

        successEvents.innerHTML = '';
        selectedEvents.forEach((ev) => {
            const li = document.createElement('li');
            li.textContent = ev;
            successEvents.appendChild(li);
        });

        form.hidden = true;
        successBox.hidden = false;
    });

    btnReset.addEventListener('click', resetSimulation);
});
