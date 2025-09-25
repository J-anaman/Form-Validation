function emailValidation() {
  const form = document.getElementById('form');
  const emailField = document.getElementById('email');
  const emailConfirmField = document.getElementById('email_confirm');

  // Create the error message <p> element
  const errorMessage = document.createElement('p');
  errorMessage.textContent = "Emails don't match";
  errorMessage.classList.add('alert_color');
  errorMessage.setAttribute('id', 'email-error');

  form.addEventListener('submit', function (e) {
    const email = emailField.value.trim();
    const confirmEmail = emailConfirmField.value.trim();

    // Remove any previous error
    const existingError = document.getElementById('email-error');
    if (existingError) {
      existingError.remove();
    }
    emailConfirmField.classList.remove('alert_bg');

    if (email !== confirmEmail) {
      e.preventDefault();

      // Add error message below the email_confirm input
      const parentTd = emailConfirmField.parentNode;
      parentTd.appendChild(errorMessage);

      // Apply red background
      emailConfirmField.classList.add('alert_bg');
    }
  });

  // Optional: live validation as user types
  emailConfirmField.addEventListener('input', function () {
    const email = emailField.value.trim();
    const confirmEmail = emailConfirmField.value.trim();

    const existingError = document.getElementById('email-error');
    if (email === confirmEmail) {
      if (existingError) {
        existingError.remove();
      }
      emailConfirmField.classList.remove('alert_bg');
    }
  });
}

window.onload = emailValidation;
