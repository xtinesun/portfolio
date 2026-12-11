import './styles.css';
import { about, contact, intro, lab, principles, projects } from './data';
import type { LabItem, Media, Project } from './data';
import { initTheme } from './theme';
import { initClock } from './clock';
import { initReveal, initVideos } from './motion';
import { initNav } from './nav';

const esc = (s: string): string =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

const pad = (n: number): string => String(n).padStart(2, '0');

function mediaHtml(m: Media, cls: string): string {
  if (m.kind === 'video') {
    return `<video class="${cls}" muted loop playsinline preload="none" poster="${esc(m.poster)}" aria-label="${esc(m.alt)}" data-autoplay>
      <source src="${esc(m.src)}" type="video/mp4" />
    </video>`;
  }
  return `<img class="${cls}" src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" decoding="async" />`;
}

function projectHtml(p: Project, i: number): string {
  return `
  <article class="project" id="${p.id}" data-reveal>
    <div class="project-copy">
      <p class="project-num">${pad(i + 1)} <span>/ ${pad(projects.length)}</span></p>
      <h3 class="project-name">${esc(p.name)}</h3>
      <p class="project-role">${esc(p.role)}</p>
      <p class="project-title">${esc(p.title)}</p>
      <p class="project-hook">${esc(p.hook)}</p>
      <ul class="project-stats">${p.stats.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <a class="btn" href="${esc(p.href)}">Read the story <span aria-hidden="true">→</span></a>
    </div>
    <a class="project-media" href="${esc(p.href)}" tabindex="-1" aria-hidden="true">
      <div class="media-frame">${mediaHtml(p.media, 'media')}</div>
    </a>
  </article>`;
}

function labHtml(item: LabItem): string {
  const visual = item.media
    ? mediaHtml(item.media, 'media')
    : `<div class="lab-glyph" aria-hidden="true">${esc(item.name.charAt(0))}</div>`;
  return `
  <article class="lab-card" data-reveal>
    <div class="lab-visual">${visual}</div>
    <p class="lab-status">${esc(item.status)}</p>
    <h3 class="lab-name">${esc(item.name)}</h3>
    <p class="lab-hook">${esc(item.hook)}</p>
  </article>`;
}

function render(): string {
  return `
  <header class="topbar">
    <a class="mark" href="#top" aria-label="Christine Noh, back to top">CN</a>
    <nav class="pill" aria-label="Sections">
      <a href="#work" data-nav="work">Work</a>
      <a href="#lab" data-nav="lab">Lab</a>
      <a href="#about" data-nav="about">About</a>
      <a href="#connect" data-nav="connect">Connect</a>
    </nav>
    <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to light mode">
      <span class="icon-sun" aria-hidden="true">☀</span><span class="icon-moon" aria-hidden="true">☾</span>
    </button>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="glow" aria-hidden="true"></div>
      <p class="eyebrow" data-reveal>${esc(intro.eyebrow)}</p>
      <h1 id="hero-title" class="hero-title" data-reveal>${esc(intro.lead)} <em>${esc(intro.accent)}</em></h1>
      <p class="hero-sub" data-reveal>${esc(intro.sub)}</p>
      <a class="scroll-cue" href="#work" aria-label="Scroll to work"><span></span></a>
    </section>

    <section class="work" id="work" aria-labelledby="work-title">
      <h2 id="work-title" class="section-label">Selected work</h2>
      ${projects.map(projectHtml).join('')}
    </section>

    <section class="lab" id="lab" aria-labelledby="lab-title">
      <div class="section-head" data-reveal>
        <h2 id="lab-title" class="section-label">Lab</h2>
        <p class="section-title">Building with Claude.</p>
      </div>
      <div class="lab-strip">${lab.map(labHtml).join('')}</div>
    </section>

    <section class="about" id="about" aria-labelledby="about-title">
      <div class="about-grid">
        <img class="about-photo" src="${esc(about.photo)}" alt="Christine Noh" loading="lazy" data-reveal />
        <div class="about-copy" data-reveal>
          <h2 id="about-title" class="section-label">About</h2>
          <p class="about-hello">${esc(about.hello)}</p>
          <p class="about-text">${esc(about.text)}</p>
        </div>
      </div>
      <div class="principles">
        <h3 class="section-label" data-reveal>How I work</h3>
        <ol class="principle-list">
          ${principles
            .map(
              (p, i) => `<li data-reveal><span class="principle-num">${pad(i + 1)}</span>
            <div><p class="principle-title">${esc(p.title)}</p><p class="principle-body">${esc(p.body)}</p></div></li>`,
            )
            .join('')}
        </ol>
      </div>
    </section>

    <section class="connect" id="connect" aria-labelledby="connect-title">
      <div class="glow glow--low" aria-hidden="true"></div>
      <h2 id="connect-title" class="connect-title" data-reveal>If something here sparks a thought, I’d love to talk.</h2>
      <button class="btn btn--big" type="button" data-copy-email="${esc(contact.email)}" data-reveal>
        ${esc(contact.email)} <span class="copy-hint">Copy</span>
      </button>
    </section>
  </main>

  <footer class="footer">
    <nav class="footer-links" aria-label="Contact">
      ${contact.links.map((l) => `<a href="${esc(l.href)}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(l.label)}</a>`).join('')}
    </nav>
    <p class="footer-meta">${esc(contact.city)} · <time data-clock></time> · © ${new Date().getFullYear()} Christine Noh</p>
  </footer>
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
  app.innerHTML = render();
  initTheme();
  initNav();
  initReveal();
  initVideos();
  initClock(contact.timeZone);
  initCopyEmail();
}
