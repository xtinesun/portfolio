import './shell.css';
import './home.css';
import { about, contact, intro, lab, principles, projects, voices } from './data';
import type { LabItem, Project } from './data';
import { esc, footerHtml, initShell, overlaysHtml, railHtml } from './shell';
import { initHeadline, initReveal, initVideos } from './motion';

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
      ${
        p.quotes?.length
          ? `<div class="p-quotes">${p.quotes
              .map(
                (q) => `<figure class="p-quote">
                  <blockquote>${esc(q.quote)}</blockquote>
                  <figcaption><strong>${esc(q.name)}</strong> · ${esc(q.role)}</figcaption>
                </figure>`,
              )
              .join('')}</div>`
          : ''
      }
    </div>
    <a class="panel" href="${esc(p.href)}" aria-label="Read the ${esc(p.name)} case study">
      <span class="peek" aria-hidden="true"><span>Read the story</span><span class="arrow">↗</span></span>
      <img class="stage" src="${esc(p.stage)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" />
    </a>
  </article>`;
}

function labHtml(item: LabItem): string {
  const visual = item.video
    ? `<video class="lab-media${item.video.cover ? ' lab-media--cover' : ''}" muted loop playsinline preload="none" poster="${esc(item.video.poster)}" aria-label="${esc(item.video.alt)}" data-autoplay><source src="${esc(item.video.src)}" type="video/mp4" /></video>`
    : `<span class="lab-glyph" aria-hidden="true">${esc(item.glyph ?? '')}</span>`;
  const more = item.more?.length
    ? `<details class="lab-more">
        <summary>Read more <span class="lab-more-icon" aria-hidden="true"></span></summary>
        <dl>${item.more.map((m) => `<div><dt>${esc(m.title)}</dt><dd>${esc(m.body)}</dd></div>`).join('')}</dl>
      </details>`
    : '';
  const link = item.link
    ? `<a class="lab-link" href="${esc(item.link.href)}" target="_blank" rel="noopener">${esc(item.link.label)} <span aria-hidden="true">↗</span></a>`
    : '';
  const tryGesture = item.tryGesture
    ? `<button type="button" class="lab-switch" data-gesture-toggle aria-pressed="false" data-label-off="Try the beta" data-label-on="Gesture mode is on"><span class="lab-switch-track" aria-hidden="true"><span class="lab-switch-knob"></span></span><span data-gesture-toggle-label>Try the beta</span></button>
       <p class="lab-note lab-note--desktop">Uses your camera. Video stays on your device and is never uploaded. Press Esc to stop.</p>
       <p class="lab-note lab-note--mobile">Best on a laptop or desktop with a webcam. Open this page there to try it.</p>`
    : '';
  return `
  <article class="lab-card" data-reveal>
    <div class="panel panel--lab">
      <span class="peek" aria-hidden="true"><span>${esc(item.status)}</span></span>
      <div class="lab-visual">${visual}</div>
    </div>
    <div class="lab-text">
      <p class="lab-status">${esc(item.status)}</p>
      <h3 class="lab-name">${esc(item.name)}</h3>
      <p class="lab-hook">${esc(item.hook)}</p>
      ${more}
      <div class="lab-actions">${link}${tryGesture}</div>
    </div>
  </article>`;
}

function page(): string {
  const leadCount = intro.lead.split(' ').length;
  return `
  ${railHtml(
    [
      { id: 'work', label: 'Work' },
      { id: 'lab', label: 'Lab' },
      { id: 'words', label: 'In their words' },
      { id: 'about', label: 'About' },
      { id: 'how-i-work', label: 'How I work' },
      { id: 'contact', label: 'Contact' },
    ],
    { nameHref: '#intro' },
  )}

  <main class="content">
    <section class="intro" id="intro" aria-labelledby="intro-title">
      <p class="eyebrow"><svg class="eyebrow-mark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C8.6 4.6 11.4 7.4 16 8 11.4 8.6 8.6 11.4 8 16 7.4 11.4 4.6 8.6 0 8 4.6 7.4 7.4 4.6 8 0Z"/></svg>Senior Product Designer</p>
      <h1 id="intro-title" class="intro-title" data-fill>${words(intro.lead, 0)} <em>${words(intro.accent, leadCount)}</em></h1>
      <div class="intro-foot">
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
        <h2 id="lab-title" class="head-title">Lab – Building with <em>Claude</em>.</h2>
      </div>
      <div class="lab-grid">${lab.map(labHtml).join('')}</div>
    </section>

    <section class="words" id="words" aria-labelledby="words-title">
      <div class="head" data-reveal>
        <h2 id="words-title" class="head-title">In their <em>words</em>.</h2>
        <p class="words-sub">Creators and teammates, on the work.</p>
      </div>
      <div class="words-featured">
        ${voices.featured
          .map(
            (v) => `<figure class="word-feature" data-reveal>
              <blockquote>${esc(v.quote)}</blockquote>
              <figcaption><strong>${esc(v.name)}</strong> · ${esc(v.role)}</figcaption>
            </figure>`,
          )
          .join('')}
      </div>
      <div class="words-more" data-reveal>
        <ul class="words-track" tabindex="0" aria-label="More quotes. Scroll sideways or use the arrows.">
          ${voices.more
            .map(
              (v) => `<li class="word-card">
                <p class="word-text">${esc(v.quote)}</p>
                <p class="word-who"><strong>${esc(v.name)}</strong> · ${esc(v.role)}</p>
                ${v.tag ? `<span class="word-tag">${esc(v.tag)}</span>` : ''}
              </li>`,
            )
            .join('')}
        </ul>
        <div class="words-nav">
          <button type="button" class="ctl" data-words-prev aria-label="Previous quotes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
          <button type="button" class="ctl" data-words-next aria-label="More quotes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
      </div>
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
    </section>

    <section class="how-work" id="how-i-work" aria-labelledby="how-title">
      <h2 id="how-title" class="label how-label" data-reveal>How I work</h2>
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
      <h2 id="contact-title" class="contact-title" data-reveal>Let’s build something <em>together.</em></h2>
      <div class="contact-actions" data-reveal>
        <button class="btn" type="button" data-copy-email="${esc(contact.email)}">${esc(contact.email)} <span class="btn-tag">Copy</span></button>
        ${contact.links
          .map((l) =>
            l.href.startsWith('http')
              ? `<a class="text-link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`
              : `<a class="text-link" href="${esc(l.href)}">${esc(l.label)}</a>`,
          )
          .join('')}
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

/** Arrow buttons scroll the quotes row by about one card; they dim at either end. */
function initWords(): void {
  const track = document.querySelector<HTMLElement>('.words-track');
  const prev = document.querySelector<HTMLButtonElement>('[data-words-prev]');
  const next = document.querySelector<HTMLButtonElement>('[data-words-next]');
  if (!track || !prev || !next) return;
  const step = (): number => {
    const card = track.querySelector<HTMLElement>('.word-card');
    return card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
  };
  const sync = (): void => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
}

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = page();
  initShell('work');
  initHeadline();
  initIntroNav();
  initReveal();
  initVideos();
  initWords();
}
