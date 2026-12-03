/**
 * Light/dark theme. No stored choice = follow the system.
 * Choosing the system's own scheme clears the override again.
 */
type Scheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

const system = (): Scheme => (media.matches ? 'dark' : 'light');
const current = (): Scheme => (root.dataset.theme as Scheme | undefined) ?? system();

function store(value: Scheme | null) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable: the choice lasts for this page view only */
  }
}

function sync(buttons: NodeListOf<HTMLButtonElement>) {
  const scheme = current();
  root.dataset.scheme = scheme;
  const label = scheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  buttons.forEach((b) => b.setAttribute('aria-label', label));
}

export function initThemeToggle(selector = '[data-theme-toggle]') {
  const buttons = document.querySelectorAll<HTMLButtonElement>(selector);
  sync(buttons);
  media.addEventListener('change', () => sync(buttons));

  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const next: Scheme = current() === 'dark' ? 'light' : 'dark';
      if (next === system()) {
        delete root.dataset.theme;
        store(null);
      } else {
        root.dataset.theme = next;
        store(next);
      }
      sync(buttons);
    }),
  );
}
