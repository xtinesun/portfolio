import './shell.css';
import './home.css';
import { about, contact, intro, lab, principles, projects } from './data';
import type { LabItem, Project } from './data';
import { esc, footerHtml, initShell, overlaysHtml, railHtml } from './shell';
import { initHeadline, initReveal, initVideos } from './motion';
import { funIcons } from './icons';

const pad = (n: number): string => String(n).padStart(2, '0');

/** Wraps each word so the headline can fill in one word at a time. */
function words(text: string, start: number): string {
  return text
    .split(' ')
    .map((w, i) => `<span class="w" style="--i:${start + i}">${esc(w)}</span>`)
    .join(' ');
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
  ${railHtml(
    [
      { id: 'intro', label: 'Intro' },
      { id: 'work', label: 'Work' },
      { id: 'lab', label: 'Lab' },
      { id: 'about', label: 'About' },
      { id: 'contact', label: 'Contact' },
    ],
    { nameHref: '#intro' },
  )}

  <main class="content">
    <section class="intro" id="intro" aria-labelledby="intro-title">
      <h1 id="intro-title" class="intro-title" data-fill>${words(intro.lead, 0)} <em>${words(intro.accent, leadCount)}</em></h1>
      <div class="intro-foot">
        <ul class="fun" aria-label="A few things about me">
          ${funIcons
            .map(
              (f, i) => `<li class="fun-item" style="--i:${i}" tabindex="0" aria-label="${esc(f.label)}">${f.svg}<span class="fun-label">${esc(f.label)}</span></li>`,
            )
            .join('')}
        </ul>
        <a class="intro-arrow" href="#work" aria-label="Jump to work">↓</a>
        <p class="intro-sub">${esc(intro.sub)}</p>
      </div>
    </section>

    <section class="work" id="work" aria-labelledby="work-title">
      <h2 id="work-title" class="sr-only">Selected work</h2>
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

    ${footerHtml()}
  </main>

  ${overlaysHtml()}`;
}

/** Hides the side nav list while the intro fills the screen (Kyson Dana); it fades in from Work. */
function initIntroNav(): void {
  const intro = document.getElementById('intro');
  if (!intro) return;
  const sync = (): void => {
    document.documentElement.classList.toggle('at-intro', window.scrollY < intro.offsetHeight * 0.55);
  };
  sync();
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
}

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = page();
  initShell('intro');
  initHeadline();
  initIntroNav();
  initReveal();
  initVideos();
}
