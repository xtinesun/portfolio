export type Theme = 'dark' | 'light';

const KEY = 'cn-theme';

function apply(theme: Theme, button: HTMLButtonElement | null): void {
  document.documentElement.dataset.theme = theme;
  if (button) {
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

/** Dark by default. The choice is remembered in this browser when storage is available. */
export function initTheme(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const current: Theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  apply(current, button);

  button?.addEventListener('click', () => {
    const next: Theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    apply(next, button);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* storage blocked: the toggle still works for this visit */
    }
  });
}
