import { toSlug } from '../domain/slug.ts';

function element<T extends Element>(selector: string): T {
  const found = document.querySelector<T>(selector);
  if (!found) throw new Error(`Missing element: ${selector}`);
  return found;
}

const form = element<HTMLFormElement>('#form');
const input = element<HTMLInputElement>('#input');
const error = element<HTMLElement>('#error');
const result = element<HTMLOutputElement>('#result');

function show(value: string, message: string) {
  result.textContent = value;
  error.textContent = message;
  input.setAttribute('aria-invalid', String(message !== ''));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const outcome = toSlug(input.value);
  if (outcome.ok) show(outcome.value, '');
  else {
    show('', outcome.error);
    input.focus();
  }
});

form.addEventListener('reset', () => {
  show('', '');
  input.focus();
});

// Keep last: reveals the page once saved state has been drawn.
element('main').classList.remove('loading');
