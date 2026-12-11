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

// Logo: the "C." mark without its tile. The C follows the text color; the dot is terracotta.
const LOGO = `<svg viewBox="106 106 326 300" aria-hidden="true"><path fill="currentColor" transform="translate(87.3 399.4) scale(0.4098 -0.4098)" d="M410.666748046875 716Q461.00042724609375 716 508.50048828125 701.8332824707031Q556.0005493164062 687.6665649414062 598.333984375 659.6664428710938H599.333984375L597.6672973632812 709.6666870117188H659.33349609375L647.33349609375 478.00006103515625H601.3341064453125Q595.0008544921875 568.3336181640625 546.3339233398438 617.1670837402344Q497.6669921875 666.0005493164062 416.33331298828125 666.0005493164062Q363.6666259765625 666.0005493164062 318.49981689453125 643.0005798339844Q273.3330078125 620.0006103515625 238.99948120117188 578.1672668457031Q204.66595458984375 536.3339233398438 184.4991455078125 479.8337707519531Q164.33233642578125 423.3336181640625 160.6656494140625 355.9998779296875Q155.99896240234375 264.6663818359375 184.83251953125 194.16629028320312Q213.66607666015625 123.66619873046875 267.8330078125 83.99951171875Q321.99993896484375 44.33282470703125 393.666748046875 43.99951171875Q457.00018310546875 43.66619873046875 521.33349609375 72.49951171875Q585.6668090820312 101.33282470703125 631.3333129882812 159.999267578125L660.9996948242188 132.66632080078125Q612.9998168945312 71.66650390625 559.8332214355469 39.499908447265625Q506.6666259765625 7.33331298828125 456.3333435058594 -4.333343505859375Q406.00006103515625 -16 364.666748046875 -16Q289.0001220703125 -16 228.50015258789062 11.166656494140625Q168.00018310546875 38.33331298828125 125.6668701171875 86.83331298828125Q83.33355712890625 135.33331298828125 62.666900634765625 199.83331298828125Q42.000244140625 264.33331298828125 46.000244140625 339.33331298828125Q50.000244140625 409.3333740234375 74.50021362304688 476.3333740234375Q99.00018310546875 543.3333740234375 144.50015258789062 597.5000305175781Q190.0001220703125 651.6666870117188 256.83343505859375 683.8333435058594Q323.666748046875 716 410.666748046875 716Z"/><circle class="logo-dot" cx="402.0" cy="369.4" r="30"/></svg>`;

const SUN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><g>${Array.from(
  { length: 8 },
  (_, i) => `<line x1="12" y1="2.2" x2="12" y2="4.6" transform="rotate(${i * 45} 12 12)"/>`,
).join('')}</g></svg>`;
const MAIL = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4.5 7l7.5 6 7.5-6" stroke-linejoin="round"/></svg>`;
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
    <a class="rail-logo" href="${esc(opts.nameHref)}" aria-label="Christine Noh, home">${LOGO}</a>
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
    ${contact.links
      .filter((l) => l.href.startsWith('http'))
      .map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
      .join('')}
    <button class="pill" type="button" data-copy-email="${esc(contact.email)}" aria-label="Copy my email address">Email</button>
  </nav>`;
}

export function footerHtml(extraClass = ''): string {
  return `
  <footer class="footer ${extraClass}">
    <p>Designed in Figma, built with Claude and Cursor in Irvine, CA.</p>
    <p>It’s <time data-clock></time> here · © ${new Date().getFullYear()} Christine Noh</p>
    <p class="footer-a11y">Accessibility checked: WCAG 2.2 AA in every color.</p>
  </footer>`;
}

/** Gesture legend + cursor (read by gestures.js) and the copy toast. */
export function overlaysHtml(opts: { back?: boolean } = {}): string {
  return `
  <button class="ctl mail-corner" type="button" data-copy-email="${esc(contact.email)}"
    aria-label="Copy my email address, ${esc(contact.email)}" title="Copy email">${MAIL}</button>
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
          toast.textContent = `${email} copied`;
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
