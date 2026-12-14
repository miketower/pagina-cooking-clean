(() => {
  const form = document.querySelector('#consulta');
  const status = form.querySelector('.contact-status');
  const email = document.querySelector('.footer-contact a[href^="mailto:"]');
  const whatsapp = document.querySelector('.footer-contact a[href^="https://wa.me/"]');

  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = data.get('motivo');
    const company = data.get('empresa').trim();
    const message = [
      'Hola, Cooking Clean.',
      'Nombre: ' + data.get('nombre').trim(),
      company && 'Empresa: ' + company,
      'Me interesa: ' + subject,
      data.get('mensaje').trim()
    ].filter(Boolean).join('\r\n');

    if (event.submitter?.value === 'correo') {
      status.textContent = 'Confirma el envío en tu aplicación de correo. Si no se abre, escribe a ' + email.textContent.trim() + '.';
      window.location.href = email.href + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
    } else {
      status.textContent = 'Confirma el envío en WhatsApp. Si no se abre, prueba con el correo.';
      window.open(whatsapp.href + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    }
  });
  form.hidden = false;
})();
