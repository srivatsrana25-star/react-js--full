const form = document.getElementById('form');
const strength = document.getElementById('strength');
const success = document.getElementById('success');
const fields = [...form.querySelectorAll('input')];
const KEY = 'formDraft';

const rules = {
  name: (v) => !v.trim() ? 'Name is required.' : v.trim().length < 2 ? 'Enter at least 2 characters.' : '',
  email: (v) => !v.trim() ? 'Email is required.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? 'Enter an email like you@example.com.' : '',
  password: (v) => !v ? 'Password is required.' : score(v) < 5 ? 'Use 8+ characters with uppercase, lowercase, a number and a symbol.' : '',
  confirm: (v) => !v ? 'Please confirm your password.' : v !== form.elements.password.value ? 'Passwords do not match.' : '',
};

function score(v) {
  return [v.length >= 8, /[a-z]/.test(v), /[A-Z]/.test(v), /\d/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
}

function validate(field) {
  const message = rules[field.name](field.value);
  document.getElementById(`${field.id}-error`).textContent = message;
  field.classList.toggle('invalid', Boolean(message));
  field.classList.toggle('valid', !message);
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}

function showStrength(value) {
  const s = score(value);
  const label = s < 3 ? 'Weak' : s < 5 ? 'Medium' : 'Strong';
  strength.textContent = value ? `Strength: ${label}` : '';
  strength.className = label.toLowerCase();
}

// Only name and email are saved. Passwords should never be stored in the browser.
function saveDraft() {
  const { name, email } = form.elements;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ name: name.value, email: email.value }));
  } catch { /* storage unavailable: the form still works */ }
}

function loadDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(KEY)) || {};
    form.elements.name.value = draft.name || '';
    form.elements.email.value = draft.email || '';
  } catch { /* ignore unreadable data */ }
}

fields.forEach((field) => {
  field.addEventListener('input', () => {
    success.textContent = '';
    if (field.name === 'password') {
      showStrength(field.value);
      if (form.elements.confirm.value) validate(form.elements.confirm);
    }
    validate(field);
    saveDraft();
  });
  field.addEventListener('blur', () => validate(field));
});

form.addEventListener('submit', (e) => {
  e.preventDefault(); // nothing is sent to a server
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    success.textContent = '';
    invalid[0].focus();
    return;
  }
  form.reset();
  fields.forEach((f) => f.classList.remove('valid'));
  showStrength('');
  try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
  success.textContent = 'All details are valid. Form submitted.';
});

loadDraft();
