import './styles.css';
import { about, contact, intro, lab, principles, projects } from './data';
import type { LabItem, Project } from './data';
import { initTone, STOPS } from './tone';
import { initGestures, initGrid } from './controls';
import { initClock } from './clock';
import { initHeadline, initReveal, initVideos } from './motion';
import { initNav } from './nav';

const esc = (s: string): string =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);
const pad = (n: number): string => String(n).padStart(2, '0');

/** Wraps each word so the headline can fill in one word at a time. */
function words(text: string, start: number): string {
  return text
    .split(' ')
    .map((w, i) => `<span class="w" style="--i:${start + i}">${esc(w)}</span>`)
    .join(' ');
}

const SUN = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><g>${Array.from(
  { length: 8 },
  (_, i) => `<line x1="12" y1="2.2" x2="12" y2="4.6" transform="rotate(${i * 45} 12 12)"/>`,
).join('')}</g></svg>`;
const GRID = `<svg viewBox="0 0 24 24" aria-hidden="true">${[6, 10, 14, 18]
  .map((x) => `<line x1="${x}" y1="5" x2="${x}" y2="19"/>`)
  .join('')}</svg>`;

function rail(): string {
  return `
  <aside class="rail">
    <a class="rail-name" href="#intro">Christine Noh<span>Senior Product Designer</span></a>
    <nav class="rail-nav" aria-label="Sections">
      <a href="#intro" data-nav="intro">Intro</a>
      <a href="#work" data-nav="work">Work</a>
      <a href="#lab" data-nav="lab">Lab</a>
      <a href="#about" data-nav="about">About</a>
      <a href="#contact" data-nav="contact">Contact</a>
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
  </aside>`;
}

function projectHtml(p: Project, i: number): string {
  return `
  <article class="project" id="${p.id}" data-reveal>
    <div class="p-copy">
      <p class="p-num">${pad(i + 1)}</p>
      <h3 class="p-name"><a href="${esc(p.href)}">${esc(p.name)}<span class="p-arrow" aria-hidden="true">↗</span></a></h3>
      <p class="p-meta">${esc(p.role)} <span>·</span> ${esc(p.years)}</p>
      <p class="p-title">${esc(p.title)}</p>
      <p class="p-hook">${esc(p.hook)}</p>
      <ul class="p-stats">${p.stats.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    </div>
    <a class="panel" href="${esc(p.href)}" aria-label="Read the ${esc(p.name)} case study">
      <span class="peek" aria-hidden="true"><span>Read the story</span><span class="arrow">↗</span></span>
      <img class="stage" src="${esc(p.stage)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" />
    </a>
  </article>`;
}

function labHtml(item: LabItem): string {
  const visual = item.video
    ? `<video class="lab-media" muted loop playsinline preload="none" poster="${esc(item.video.poster)}" aria-label="${esc(item.video.alt)}" data-autoplay><source src="${esc(item.video.src)}" type="video/mp4" /></video>`
    : `<span class="lab-glyph" aria-hidden="true">${esc(item.glyph ?? '')}</span>`;
  return `
  <article class="lab-card" data-reveal>
    <div class="panel panel--lab">
      <span class="peek" aria-hidden="true"><span>${esc(item.status)}</span></span>
      <div class="lab-visual">${visual}</div>
    </div>
    <h3 class="lab-name">${esc(item.name)}</h3>
    <p class="lab-hook">${esc(item.hook)}</p>
  </article>`;
}

function page(): string {
  const leadCount = intro.lead.split(' ').length;
  return `
  ${rail()}
  <nav class="toplinks" aria-label="Contact">
    ${contact.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
    <button class="pill" type="button" data-copy-email="${esc(contact.email)}" aria-label="Copy my email address">Email</button>
  </nav>
  <div class="grid-overlay" aria-hidden="true">${'<span></span>'.repeat(12)}</div>

  <main class="content">
    <section class="intro" id="intro" aria-labelledby="intro-title">
      <p class="eyebrow">${esc(intro.eyebrow)}</p>
      <h1 id="intro-title" class="intro-title" data-fill>${words(intro.lead, 0)} <em>${words(intro.accent, leadCount)}</em></h1>
      <div class="intro-foot">
        <a class="intro-arrow" href="#work" aria-label="Jump to work">↓</a>
        <p class="intro-sub">${esc(intro.sub)}</p>
      </div>
    </section>

    <section class="work" id="work" aria-labelledby="work-title">
      <h2 id="work-title" class="label">Selected work</h2>
      ${projects.map(projectHtml).join('')}
    </section>

    <section class="lab" id="lab" aria-labelledby="lab-title">
      <div class="head" data-reveal>
        <h2 id="lab-title" class="label">Lab</h2>
        <p class="head-title">Building with <em>Claude</em>.</p>
      </div>
      <div class="lab-grid">${lab.map(labHtml).join('')}</div>
    </section>

    <section class="about" id="about" aria-labelledby="about-title">
      <div class="about-top" data-reveal>
        <img class="about-photo" src="${esc(about.photo)}" alt="Christine Noh" loading="lazy" />
        <div>
          <h2 id="about-title" class="label">About</h2>
          <p class="head-title">${esc(about.hello)}</p>
          <p class="about-text">${esc(about.text)}</p>
        </div>
      </div>
      <h3 class="label how-label" data-reveal>How I work</h3>
      <ol class="rows">
        ${principles
          .map(
            (p, i) => `<li class="row" data-reveal>
              <p class="row-label"><span>${pad(i + 1)}</span>${esc(p.title)}</p>
              <p class="row-body">${esc(p.body)}</p>
            </li>`,
          )
          .join('')}
      </ol>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" class="contact-title" data-reveal>Got a <em>messy problem</em>? That’s my favorite part.</h2>
      <div class="contact-actions" data-reveal>
        <button class="btn" type="button" data-copy-email="${esc(contact.email)}">${esc(contact.email)} <span class="btn-tag">Copy</span></button>
        ${contact.links.map((l) => `<a class="text-link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('')}
      </div>
    </section>

    <footer class="footer">
      <p>Designed in Figma, built with Claude and Cursor in Irvine, CA.</p>
      <p>It’s <time data-clock></time> here · © ${new Date().getFullYear()} Christine Noh</p>
      <p class="footer-a11y">Accessibility checked: all six colors meet WCAG 2.2 AA contrast, with keyboard support, screen reader labels and reduced motion.</p>
    </footer>
  </main>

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
    </ul>
    <p class="gesture-note">Video is processed on your device and never uploaded.</p>
  </div>
  <div class="gesture-cursor" data-gesture-cursor hidden aria-hidden="true"><span class="gesture-cursor-label" data-gesture-cursor-label></span></div>
  <div class="toast" role="status" aria-live="polite" data-toast></div>`;
}

function initCopyEmail(): void {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  document.querySelectorAll<HTMLButtonElement>('[data-copy-email]').forEach((btn) => {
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

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = page();
  initTone();
  initGrid();
  initNav();
  initHeadline();
  initReveal();
  initVideos();
  initClock(contact.timeZone);
  initCopyEmail();
  initGestures();
}
