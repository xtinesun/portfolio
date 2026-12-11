// Shared page shell for the homepage and case studies:
// side rail (name, section nav, color / grid / gesture buttons), footer, toast.
import { contact } from './data';
import { initTone, STOPS } from './tone';
import type { ToneOptions } from './tone';
import { initGestures, initGrid } from './controls';
import { initClock } from './clock';
import { initNav } from './nav';

export const esc = (s: string): string =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

export interface NavItem {
  id: string;
  label: string;
}

const SUN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><g>${Array.from(
  { length: 8 },
  (_, i) => `<line x1="12" y1="2.2" x2="12" y2="4.6" transform="rotate(${i * 45} 12 12)"/>`,
).join('')}</g></svg>`;
const GRID = `<svg viewBox="0 0 24 24" aria-hidden="true">${[6, 10, 14, 18]
  .map((x) => `<line x1="${x}" y1="5" x2="${x}" y2="19"/>`)
  .join('')}</svg>`;

/** Side rail. `back` adds a link above the section list (case studies use it for "All work"). */
export function railHtml(items: NavItem[], opts: { nameHref: string; back?: { href: string; label: string } }): string {
  const back = opts.back
    ? `<a class="rail-back" href="${esc(opts.back.href)}">← ${esc(opts.back.label)}</a>`
    : '';
  return `
  <aside class="rail">
    <a class="rail-logo" href="${esc(opts.nameHref)}" aria-label="Christine Noh, home"><img src="assets/favicon.svg" alt="" width="44" height="44" /></a>
    <nav class="rail-nav" aria-label="Sections">
      ${back}
      ${items.map((it) => `<a href="#${esc(it.id)}" data-nav="${esc(it.id)}">${esc(it.label)}</a>`).join('')}
    </nav>
    <div class="controls">
      <div class="tone" data-tone>
        <div class="tone-track" data-tone-track>
          <span class="tone-stops" aria-hidden="true">${STOPS.map((s) => `<i title="${s.name}"></i>`).join('')}</span>
          <span class="ctl tone-thumb" data-tone-thumb role="slider" tabindex="0" aria-label="Page color"
            aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-orientation="vertical">${SUN}</span>
        </div>
      </div>
      <button class="ctl" type="button" data-grid-toggle aria-pressed="false" aria-label="Show my layout grid">${GRID}</button>
      <button class="ctl gesture-toggle" type="button" data-gesture-toggle aria-pressed="false"
        data-label-off="✋" data-label-on="✋" aria-label="Gesture mode">✋</button>
    </div>
  </aside>
  <div class="grid-overlay" aria-hidden="true">${'<span></span>'.repeat(12)}</div>`;
}

/** Top-right links (Kyson Dana's header). Not used right now; kept in case they come back. */
export function toplinksHtml(): string {
  return `
  <nav class="toplinks" aria-label="Contact">
    ${contact.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
    <button class="pill" type="button" data-copy-email="${esc(contact.email)}" aria-label="Copy my email address">Email</button>
  </nav>`;
}

export function footerHtml(extraClass = ''): string {
  return `
  <footer class="footer ${extraClass}">
    <p>Designed in Figma, built with Claude and Cursor in Irvine, CA.</p>
    <p>It’s <time data-clock></time> here · © ${new Date().getFullYear()} Christine Noh</p>
    <p class="footer-a11y">Accessibility checked: all six colors meet WCAG 2.2 AA contrast, with keyboard support, screen reader labels and reduced motion.</p>
  </footer>`;
}

/** Gesture legend + cursor (read by gestures.js) and the copy toast. */
export function overlaysHtml(opts: { back?: boolean } = {}): string {
  return `
  <div class="gesture-panel" data-gesture-panel hidden>
    <button type="button" class="gesture-panel-close" data-gesture-close aria-label="Close gesture legend">×</button>
    <div data-gesture-live hidden>
      <video class="gesture-video" data-gesture-video autoplay muted playsinline aria-label="Camera preview for hand gestures"></video>
      <p class="gesture-status" data-gesture-status>Starting…</p>
    </div>
    <ul class="gesture-legend">
      <li>☝️ Point your finger: move cursor (pauses scroll)</li>
      <li>👍 Thumbs up: click</li>
      <li>✋ Open palm: scroll down</li>
      <li>✊ Fist: scroll up</li>
      ${opts.back ? '<li>✌️ Peace sign: go back</li>' : ''}
    </ul>
    <p class="gesture-note">Video is processed on your device and never uploaded.</p>
  </div>
  <div class="gesture-cursor" data-gesture-cursor hidden aria-hidden="true"><span class="gesture-cursor-label" data-gesture-cursor-label></span></div>
  <div class="toast" role="status" aria-live="polite" data-toast></div>`;
}

function initCopyEmail(): void {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  document.querySelectorAll<HTMLButtonElement>('button[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail ?? '';
      try {
        await navigator.clipboard.writeText(email);
        if (toast) {
          toast.textContent = 'Email copied';
          toast.classList.add('is-on');
          window.setTimeout(() => toast.classList.remove('is-on'), 1800);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

/** Wire up everything the shell renders. Call after the shell markup is in the page. */
export function initShell(firstSection: string, tone: ToneOptions = {}): void {
  initTone(tone);
  initGrid();
  initNav(firstSection);
  initClock(contact.timeZone);
  initCopyEmail();
  initGestures();
}
