const appointmentForm = document.querySelector('#appointment-form');
const appointmentDate = document.querySelector('#date');
if (appointmentDate) {
  const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .split('T')[0];
  appointmentDate.min = localToday;
}

if (appointmentForm) {
  appointmentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#form-status').textContent = 'Thanks! Your demo request is ready. This sample website does not send it to the clinic; please call to confirm.';
    appointmentForm.reset();
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#contact-form-status').textContent = 'Thanks! This demo form does not send or save your message. Please contact the clinic by phone or email.';
    contactForm.reset();
  });
}

const specialtyDialog = document.querySelector('#specialty-dialog');
if (specialtyDialog) {
  const dialogImage = specialtyDialog.querySelector('#specialty-dialog-image');
  const dialogTitle = specialtyDialog.querySelector('#specialty-dialog-title');
  const dialogCaption = specialtyDialog.querySelector('#specialty-dialog-caption');

  document.querySelectorAll('[data-specialty-image]').forEach((button) => {
    button.addEventListener('click', () => {
      dialogImage.src = button.dataset.image;
      dialogImage.alt = button.querySelector('img').alt;
      dialogTitle.textContent = button.dataset.title;
      dialogCaption.textContent = button.dataset.caption;
      specialtyDialog.showModal();
    });
  });

  specialtyDialog.querySelector('.image-dialog-close').addEventListener('click', () => specialtyDialog.close());
  specialtyDialog.addEventListener('click', (event) => {
    if (event.target === specialtyDialog) specialtyDialog.close();
  });
}

document.querySelectorAll('[data-journey-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    const selected = tab.dataset.journeyTab;
    document.querySelectorAll('[data-journey-tab]').forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active-button', active);
      item.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-journey-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.journeyPanel !== selected;
    });
  });
});

document.querySelectorAll('[data-journey-panel]').forEach((panel) => {
  const image = panel.querySelector('[data-journey-image]');
  const tag = panel.querySelector('[data-journey-tag]');
  const heading = panel.querySelector('[data-journey-heading]');
  const copy = panel.querySelector('[data-journey-copy]');

  panel.querySelectorAll('[data-stage-image]').forEach((step) => {
    step.addEventListener('click', () => {
      image.src = step.dataset.stageImage;
      image.alt = step.dataset.stageAlt;
      tag.textContent = step.dataset.stageTag;
      heading.textContent = step.dataset.stageHeading;
      copy.textContent = step.dataset.stageCopy;
      panel.querySelectorAll('[data-stage-image]').forEach((item) => {
        const active = item === step;
        item.classList.toggle('is-current', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  });
});

