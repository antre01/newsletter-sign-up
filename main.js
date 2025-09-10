function validateEmail() {
  const subscribeCard = document.querySelector('.main-container')
  const thankYouDiv = document.querySelector('.thanks-container-main')
  const emailInput = document.querySelector('.email')
  const errorText = document.querySelector('.input-error-message')

  const email = emailInput.value.trim();

  document.querySelector('.email').addEventListener('input', function (event) {
    const errorText = document.querySelector('.input-error-message');
    const thankYouDiv = document.querySelector('.thanks-container-input');

    if (this.value.trim() === '') {
      errorText.style.display = 'none';
      emailInput.style.backgroundColor = 'transparent'
      emailInput.style.borderColor = 'hsl(234, 29%, 20%)';
      emailInput.style.color = 'hsl(234, 29%, 20%)';
    }
  })

  if (!email.includes('@')) {
    errorText.style.display = 'block';
    thankYouDiv.style.display = 'none';
    emailInput.style.borderColor = 'hsl(4, 100%, 67%)';
    emailInput.style.borderWidth = '2px';
    emailInput.style.backgroundColor = 'hsla(2, 100%, 95%, 1.00)';
    emailInput.style.color = 'hsl(4, 100%, 67%)';
  } else {
    errorText.textContent ='';
    subscribeCard.style.display = 'none';
    thankYouDiv.style.display = 'block';

    const thankYouMessage = document.querySelector('.thank-you-message')
    thankYouMessage.innerHTML = `A confirmation email has been sent to <br> <b>${email}</b>. Please open it and click the button inside to confirm your subscription.`;
  }
}

function messageDismiss() {
  document.querySelector('.main-container').style.display = 'flex';
  document.querySelector('.thanks-container-main').style.display = 'none';

  document.querySelector('.email').value = '';

  document.querySelector('.input-error-message').style.display = 'none';
}

document.querySelector('.email').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    validateEmail();
  }
})

function validateEmailMobile() {
  const subscribeCardMobile = document.querySelector('.mobile-main-container')
  const thankYouDivMobile = document.querySelector('.mobile-thanks-container-main')
  const emailInputMobile = document.querySelector('.email-mobile')
  const errorTextMobile = document.querySelector('.input-error-message-mobile')

  const email = emailInputMobile.value.trim();

    if (!email.includes('@')) {
      errorTextMobile.style.display = 'flex';
      thankYouDivMobile.style.display = 'none';
      emailInputMobile.style.borderColor = 'hsl(4, 100%, 67%)';
      emailInputMobile.style.borderWidth = '2px';
      emailInputMobile.style.backgroundColor = 'hsla(2, 100%, 95%, 1.00)';
      emailInputMobile.style.color = 'hsl(4, 100%, 67%)';
    } else {
      errorTextMobile.textContent ='';
      subscribeCardMobile.style.display = 'none';
      thankYouDivMobile.style.display = 'flex';

      const thankYouMessage = document.querySelector('.thank-you-message-mobile')
      thankYouMessage.innerHTML = `A confirmation email has been sent to <br> <b>${email}</b>. Please open it and click the button inside to confirm your subscription.`;
    }
  

    document.querySelector('.email-mobile').addEventListener('input', function (event) {
      const errorTextMobile = document.querySelector('.input-error-message-mobile');

      if (this.value.trim() === '') {
        errorTextMobile.style.display = 'none';
        emailInputMobile.style.backgroundColor = 'transparent';
        emailInputMobile.style.borderColor = 'hsl(234, 29%, 20%)';
        emailInputMobile.style.color = 'hsl(234, 29%, 20%)';
      }
    })
  }

  document.querySelector('.email-mobile').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      validateEmailMobile();
    }
  })

  function messageDismissMobile () {
    document.querySelector('.mobile-main-container').style.display = 'flex';
    document.querySelector('.mobile-thanks-container-main').style.display = 'none';

    document.querySelector('.email-mobile').value = '';
    document.querySelector('.input-error-message-mobile').style.display = 'none';
  }
  

