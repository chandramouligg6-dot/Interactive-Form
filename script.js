/**
 * Interactive Form – Validation & Success/Error Messages
 * Features: real-time inline hints + on-submit full validation.
 */

// DOM elements
const form = document.getElementById('userForm');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');
const ageInput = document.getElementById('age');
const termsCheck = document.getElementById('terms');

// Error display spans
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');
const ageError = document.getElementById('ageError');
const termsError = document.getElementById('termsError');
const formMessageDiv = document.getElementById('formMessage');

// Helper: remove error border + clear specific error text
function clearFieldError(field, errorSpan) {
  field.classList.remove('error-border');
  if (errorSpan) errorSpan.textContent = '';
}

// Helper: set error for a single field
function setFieldError(field, errorSpan, message) {
  field.classList.add('error-border');
  if (errorSpan) errorSpan.textContent = message;
}

// Validation functions (return true if valid)
function validateFullname() {
  const name = fullnameInput.value.trim();
  if (name === '') {
    setFieldError(fullnameInput, nameError, 'Full name is required.');
    return false;
  }
  if (name.length < 2) {
    setFieldError(fullnameInput, nameError, 'Name must be at least 2 characters.');
    return false;
  }
  if (!/^[a-zA-Z\s\.\-']+$/.test(name)) {
    setFieldError(fullnameInput, nameError, 'Use only letters, spaces, dots, hyphens.');
    return false;
  }
  clearFieldError(fullnameInput, nameError);
  return true;
}

function validateEmail() {
  const email = emailInput.value.trim();
  if (email === '') {
    setFieldError(emailInput, emailError, 'Email address is required.');
    return false;
  }
  const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setFieldError(emailInput, emailError, 'Enter a valid email (e.g., name@example.com).');
    return false;
  }
  clearFieldError(emailInput, emailError);
  return true;
}

function validatePhone() {
  const phone = phoneInput.value.trim();
  if (phone === '') {
    setFieldError(phoneInput, phoneError, 'Phone number is required.');
    return false;
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length !== 10) {
    setFieldError(phoneInput, phoneError, 'Phone must contain exactly 10 digits.');
    return false;
  }
  clearFieldError(phoneInput, phoneError);
  return true;
}

function validatePassword() {
  const pwd = passwordInput.value;
  if (pwd === '') {
    setFieldError(passwordInput, passwordError, 'Password is required.');
    return false;
  }
  if (pwd.length < 6) {
    setFieldError(passwordInput, passwordError, 'Password must be at least 6 characters.');
    return false;
  }
  clearFieldError(passwordInput, passwordError);
  return true;
}

function validateConfirmPassword() {
  const pwd = passwordInput.value;
  const confirm = confirmInput.value;
  if (confirm === '') {
    setFieldError(confirmInput, confirmError, 'Please confirm your password.');
    return false;
  }
  if (pwd !== confirm) {
    setFieldError(confirmInput, confirmError, 'Passwords do not match.');
    return false;
  }
  clearFieldError(confirmInput, confirmError);
  return true;
}

function validateAge() {
  const age = ageInput.value.trim();
  if (age === '') {
    clearFieldError(ageInput, ageError);  // optional, no error
    return true;
  }
  const ageNum = Number(age);
  if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
    setFieldError(ageInput, ageError, 'Age must be a number between 1 and 120.');
    return false;
  }
  clearFieldError(ageInput, ageError);
  return true;
}

function validateTerms() {
  if (!termsCheck.checked) {
    setFieldError(termsCheck, termsError, 'You must agree to the Terms & Conditions.');
    return false;
  }
  clearFieldError(termsCheck, termsError);
  return true;
}

// Full form validation (called on submit & also can show summary)
function validateForm() {
  const isNameValid = validateFullname();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPwdValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();
  const isAgeValid = validateAge();
  const isTermsValid = validateTerms();

  return isNameValid && isEmailValid && isPhoneValid &&
         isPwdValid && isConfirmValid && isAgeValid && isTermsValid;
}

// Show success or error summary message
function displayFormMessage(isSuccess, message) {
  formMessageDiv.textContent = message;
  if (isSuccess) {
    formMessageDiv.className = 'form-message success-message';
  } else {
    formMessageDiv.className = 'form-message error-summary';
  }
  // auto clear success message after 5 sec? optional but good UX
  if (isSuccess) {
    setTimeout(() => {
      if (formMessageDiv.textContent === message) {
        formMessageDiv.textContent = '';
        formMessageDiv.className = 'form-message';
      }
    }, 5000);
  }
}

// Clear entire form + messages (for reset after success)
function resetFormAndMessages() {
  form.reset();
  // clear all error borders & messages
  const allInputs = [fullnameInput, emailInput, phoneInput, passwordInput, confirmInput, ageInput];
  allInputs.forEach(inp => inp.classList.remove('error-border'));
  const errorSpans = [nameError, emailError, phoneError, passwordError, confirmError, ageError, termsError];
  errorSpans.forEach(span => { if (span) span.textContent = ''; });
  termsCheck.classList.remove('error-border');
  formMessageDiv.textContent = '';
  formMessageDiv.className = 'form-message';
}

// Submit handler
form.addEventListener('submit', (e) => {
  e.preventDefault();   // block actual submit

  const isValid = validateForm();

  if (isValid) {
    // Success: gather data (optional display)
    const formData = {
      name: fullnameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput.value.trim(),
      age: ageInput.value.trim() || 'Not provided',
    };
    console.log('✅ Form submitted successfully:', formData);
    displayFormMessage(true, `🎉 Welcome ${formData.name}! Registration successful.`);
    // Optionally reset form after success (or keep it)
    // resetFormAndMessages();   // uncomment if you want clean form after success
    // But to keep user experience, we don't reset automatically unless required.
  } else {
    displayFormMessage(false, '❌ Please fix the errors above before submitting.');
    // scroll to first error
    const firstErrorField = document.querySelector('.error-border');
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

// Real-time validation (blur events)
fullnameInput.addEventListener('blur', validateFullname);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
passwordInput.addEventListener('blur', validatePassword);
confirmInput.addEventListener('blur', validateConfirmPassword);
ageInput.addEventListener('blur', validateAge);
termsCheck.addEventListener('change', validateTerms);

// Optional: real-time password match while typing (better UX)
confirmInput.addEventListener('input', () => {
  if (passwordInput.value !== '' || confirmInput.value !== '') {
    validateConfirmPassword();
  }
});
passwordInput.addEventListener('input', () => {
  if (confirmInput.value !== '') validateConfirmPassword();
});

// initial console message
console.log('📝 Interactive Form loaded — validation ready.');