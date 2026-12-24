const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const errorBox = document.getElementById('error');
const count = document.getElementById('count');
const KEY = 'todos';

let todos = load();
let editingId = null;

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    showError('Saved tasks could not be read.');
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(todos));
  } catch {
    showError('Could not save your tasks in this browser.');
  }
}

function showError(message) {
  errorBox.textContent = message;
}

function createButton(label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.dataset.action = action;
  return button;
}

function createItem({ id, text, completed }) {
  const li = document.createElement('li');
  li.dataset.id = id;
  li.classList.toggle('completed', completed);

  if (id === editingId) {
    const field = document.createElement('input');
    field.className = 'edit-field';
    field.value = text;
    field.maxLength = 100;
    field.setAttribute('aria-label', 'Edit task');
    li.append(field, createButton('Save', 'save'), createButton('Cancel', 'cancel'));
    return li;
  }

  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = completed;
  box.setAttribute('aria-label', `Completed: ${text}`);

  const span = document.createElement('span');
  span.textContent = text; // textContent keeps user input from running as HTML

  li.append(box, span, createButton('Edit', 'edit'), createButton('Delete', 'delete'));
  return li;
}

function render() {
  list.replaceChildren(...todos.map(createItem));
  const pending = todos.filter((t) => !t.completed).length;
  count.textContent = `${pending} pending, ${todos.length - pending} completed`;
  list.querySelector('.edit-field')?.focus();
}

function saveEdit(id, value) {
  const text = value.trim();
  if (!text) return showError('A task cannot be empty.');
  todos = todos.map((t) => (t.id === id ? { ...t, text } : t));
  editingId = null;
  showError('');
  save();
  render();
}

// submit event: add a task
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return showError('Please type a task first.');
  todos.push({ id: Date.now().toString(), text, completed: false });
  input.value = '';
  showError('');
  save();
  render();
});

// click event: one listener on the list handles all buttons (event delegation)
list.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  const li = button.closest('li');
  const { id } = li.dataset;
  const { action } = button.dataset;

  if (action === 'save') return saveEdit(id, li.querySelector('.edit-field').value);
  if (action === 'delete') {
    todos = todos.filter((t) => t.id !== id);
    save();
  }
  editingId = action === 'edit' ? id : null;
  showError('');
  render();
});

// change event: mark completed or pending
list.addEventListener('change', (e) => {
  if (e.target.type !== 'checkbox') return;
  const { id } = e.target.closest('li').dataset;
  todos = todos.map((t) => (t.id === id ? { ...t, completed: e.target.checked } : t));
  save();
  render();
});

// Enter saves an edit, Escape cancels it
list.addEventListener('keydown', (e) => {
  if (!e.target.classList.contains('edit-field')) return;
  if (e.key === 'Enter') saveEdit(e.target.closest('li').dataset.id, e.target.value);
  if (e.key === 'Escape') {
    editingId = null;
    showError('');
    render();
  }
});

render();
