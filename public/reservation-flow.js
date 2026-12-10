(() => {
  const form = document.querySelector('#reservation-form');
  if (!form) return;
  const stay = document.querySelector('#stay-fields');
  const contact = document.querySelector('#contact-step');
  const continueButton = document.querySelector('#continue-booking');
  const quote = document.querySelector('#quote');
  const dateStateLabel = document.querySelector('.stay-dates-summary > div > span');
  if (dateStateLabel) {
    dateStateLabel.dataset.es = 'Tus fechas están listas';
    dateStateLabel.dataset.en = 'Your dates are ready';
    dateStateLabel.textContent = document.documentElement.lang === 'en' ? dateStateLabel.dataset.en : dateStateLabel.dataset.es;
  }
  const t = (es, en) => document.documentElement.lang === 'en' ? en : es;
  const ready = () => Boolean(form.elements.arrival.value && form.elements.departure.value > form.elements.arrival.value && quote.querySelector('strong') && form.dataset.guestsConfirmed === 'true');
  const dateLabel = value => new Intl.DateTimeFormat(document.documentElement.lang === 'en' ? 'en-US' : 'es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));
  function sync() { continueButton.disabled = !ready(); }
  function updateSummary() {
    const a = form.elements.arrival.value, d = form.elements.departure.value, guests = form.elements.guests.value;
    if (!a || !d) return;
    const nights = (Date.parse(d) - Date.parse(a)) / 86400000;
    const summary = document.querySelector('#contact-summary');
    const dates = document.createElement('strong');
    dates.className = 'contact-summary-dates';
    dates.textContent = `${dateLabel(a)} \u2192 ${dateLabel(d)}`;
    const guestsChip = document.createElement('span');
    guestsChip.className = 'contact-summary-chip';
    guestsChip.textContent = `${guests} ${t('hu\u00e9spedes', 'guests')}`;
    const nightsChip = document.createElement('span');
    nightsChip.className = 'contact-summary-chip';
    nightsChip.textContent = `${nights} ${t(nights === 1 ? 'noche' : 'noches', nights === 1 ? 'night' : 'nights')}`;
    summary.replaceChildren(dates, guestsChip, nightsChip);
  }
  form.elements.arrival.addEventListener('change', sync);
  form.elements.departure.addEventListener('change', sync);
  form.elements.guests.addEventListener('change', sync);
  form.addEventListener('guestconfirmationchange', sync);
  new MutationObserver(sync).observe(quote, { childList: true, subtree: true, characterData: true });
  continueButton.addEventListener('click', () => {
    if (!ready()) return;
    updateSummary(); stay.hidden = true; contact.hidden = false; form.classList.add('is-contact-step');
    contact.classList.remove('is-entering');
    requestAnimationFrame(() => {
      contact.classList.add('is-entering');
      window.setTimeout(() => contact.classList.remove('is-entering'), 520);
    });
    document.querySelector('.booking-progress').classList.add('is-contact');
    document.querySelector('#progress-stay').classList.remove('is-active');
    document.querySelector('#progress-stay').classList.add('is-complete');
    document.querySelector('#progress-contact').classList.add('is-active');
    document.querySelector('.contact-summary').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    form.elements.name.focus({ preventScroll: true });
  });
  document.querySelector('#edit-stay').addEventListener('click', () => {
    contact.hidden = true; stay.hidden = false; form.classList.remove('is-contact-step');
    document.querySelector('.booking-progress').classList.remove('is-contact');
    document.querySelector('#progress-contact').classList.remove('is-active');
    document.querySelector('#progress-stay').classList.add('is-active');
    document.querySelector('#progress-stay').classList.remove('is-complete');
    document.dispatchEvent(new CustomEvent('booking:edit-dates'));
  });
  new MutationObserver(updateSummary).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  sync();
})();

(() => {
  const section = document.querySelector('#availability');
  const card = section?.querySelector('.availability-card');
  if (!section || !card || card.querySelector('.calendar-disclosure')) return;

  const panel = document.createElement('div');
  panel.className = 'calendar-panel';
  panel.id = 'calendar-panel';
  panel.hidden = true;
  while (card.firstChild) panel.append(card.firstChild);

  const disclosure = document.createElement('button');
  disclosure.className = 'calendar-disclosure';
  disclosure.type = 'button';
  disclosure.setAttribute('aria-expanded', 'false');
  disclosure.setAttribute('aria-controls', panel.id);
  disclosure.innerHTML = `
    <span class="calendar-disclosure-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M6 3v3M18 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z"/></svg>
    </span>
    <span class="calendar-disclosure-copy">
      <strong data-es="Elegir fechas" data-en="Choose dates">Elegir fechas</strong>
      <small data-es="Consulta disponibilidad en segundos" data-en="Check availability in seconds">Consulta disponibilidad en segundos</small>
    </span>
    <span class="calendar-disclosure-action" data-es="Ver calendario" data-en="View calendar">Ver calendario</span>`;
  card.append(disclosure, panel);

  const setOpen = (open, focus = false) => {
    disclosure.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open && focus) panel.querySelector('button:not(:disabled)')?.focus({ preventScroll: true });
  };

  disclosure.addEventListener('click', () => {
    const open = disclosure.getAttribute('aria-expanded') !== 'true';
    setOpen(open);
    if (open) panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  });

  document.addEventListener('booking:edit-dates', () => {
    section.classList.remove('is-details-open');
    setOpen(true);
    requestAnimationFrame(() => panel.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
  });
})();
