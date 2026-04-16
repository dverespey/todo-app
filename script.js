const TODO_THEME_KEY = 'todo-theme';
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');

function getSavedTheme() {
  const savedTheme = localStorage.getItem(TODO_THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  const label = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeToggle.textContent = label;
  themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  localStorage.setItem(TODO_THEME_KEY, theme);
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(nextTheme);
}

themeToggle.addEventListener('click', toggleTheme);
applyTheme(getSavedTheme());

function createTodoItem(text) {
  const li = document.createElement('li');
  li.className = 'todo-item';

  const span = document.createElement('p');
  span.className = 'todo-text';
  span.textContent = text;

  const button = document.createElement('button');
  button.className = 'delete-button';
  button.type = 'button';
  button.textContent = 'Delete';
  button.addEventListener('click', () => {
    li.remove();
  });

  span.addEventListener('click', () => {
    span.classList.toggle('completed');
  });

  li.appendChild(span);
  li.appendChild(button);
  return li;
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  const todoItem = createTodoItem(text);
  todoList.appendChild(todoItem);
  todoInput.value = '';
  todoInput.focus();
});
