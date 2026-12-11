// Bottom-left controls: show-my-grid toggle and gesture mode.

/** Grid lines (inspired by Billy Sweeney's): draws the layout columns over the page. */
export function initGrid(): void {
  const btn = document.querySelector<HTMLButtonElement>('[data-grid-toggle]');
  if (!btn) return;
  const root = document.documentElement;
  const sync = (): void => {
    const on = root.dataset.grid === 'on';
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Hide my layout grid' : 'Show my layout grid');
  };
  sync();
  btn.addEventListener('click', () => {
    const on = root.dataset.grid !== 'on';
    root.dataset.grid = on ? 'on' : 'off';
    try {
      localStorage.setItem('cn-grid', on ? '1' : '0');
    } catch {
      /* ignore */
    }
    sync();
  });
}

/**
 * Gesture mode reuses the main site's gestures.js (public/gestures.js links to it).
 * It reads the gesture markup when it loads, so it's added after the page renders.
 */
export function initGestures(): void {
  const s = document.createElement('script');
  s.type = 'module';
  s.src = 'gestures.js';
  document.body.appendChild(s);
}
