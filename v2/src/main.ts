import './shell.css';
import './home.css';
import { about, contact, intro, lab, principles, projects, voices } from './data';
import type { LabItem, Project } from './data';
import { esc, footerHtml, initShell, overlaysHtml, railHtml } from './shell';
import { initHeadline, initReveal, initVideos } from './motion';

const pad = (n: number): string => String(n).padStart(2, '0');

/** Flip Text (NyxUI): each letter has two layers; on hover the top rolls up and a copy flips in from below. */
function flipText(text: string): string {
  const chars = [...text]
    .map((c, i) => {
      const ch = c === ' ' ? '&nbsp;' : esc(c);
      return `<span class="flip-ch" style="--i:${i}"><span>${ch}</span><span>${ch}</span></span>`;
    })
    .join('');
  return `<span class="flip" aria-label="${esc(text)}"><span aria-hidden="true" class="flip-inner">${chars}</span></span>`;
}

/** Wraps each word so the headline can fill in one word at a time. */
function words(text: string, start: number): string {
  return text
    .split(' ')
    .map(
      (w, i) =>
        `<span class="w" style="--i:${start + i}">${esc(w)}</span>${w === '–' ? '<br class="br-mobile" />' : ''}`,
    )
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
      <p class="eyebrow"><svg class="eyebrow-mark" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C8.6 4.6 11.4 7.4 16 8 11.4 8.6 8.6 11.4 8 16 7.4 11.4 4.6 8.6 0 8 4.6 7.4 7.4 4.6 8 0Z"/></svg>${flipText('Senior Product Designer')}</p>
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
        <p class="label">Lab</p>
        <h2 id="lab-title" class="head-title">Building with <em>Claude</em>.</h2>
      </div>
      <div class="lab-grid">${lab.map(labHtml).join('')}</div>
    </section>

    <section class="words" id="words" aria-labelledby="words-title">
      <div class="head" data-reveal>
        <h2 id="words-title" class="head-title">In their <em>words</em>.</h2>
      </div>
      <div class="qstack-wrap" data-reveal>
        <div class="qstack" tabindex="0" role="region" aria-roledescription="card stack"
          aria-label="Quotes. Drag the top card, or use the arrow keys.">
          ${[...voices.featured, ...voices.more]
            .map(
              (v) => `<figure class="qcard">
                <blockquote class="word-quote">${esc(v.quote)}</blockquote>
                <figcaption class="word-person"><strong>${esc(v.name)}</strong><span>${esc(v.role)}</span></figcaption>
              </figure>`,
            )
            .join('')}
          <figure class="qcard qcard--more">
            <a class="qcard-more-btn" href="${esc(voices.moreLink)}" target="_blank" rel="noopener"
              aria-label="See more recommendations on LinkedIn">See more <span aria-hidden="true">↗</span></a>
          </figure>
        </div>
        <div class="qstack-bar">
          <button type="button" class="ctl" data-q-prev aria-label="Previous quote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
          <p class="qstack-count" aria-live="polite"><span data-q-count>1</span> / ${voices.featured.length + voices.more.length + 1}</p>
          <button type="button" class="ctl" data-q-next aria-label="Next quote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
          <span class="qstack-hint" aria-hidden="true">Drag to shuffle</span>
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

/**
 * Card stack (NyxUI): the top quote sits in front of a smaller, lower stack.
 * Drag it past 120px and it flies off, then tucks in at the back; a short drag snaps back.
 * Buttons and arrow keys do the same.
 */
function initQuoteStack(): void {
  const stack = document.querySelector<HTMLElement>('.qstack');
  if (!stack) return;
  const cards = [...stack.querySelectorAll<HTMLElement>('.qcard')];
  const count = document.querySelector<HTMLElement>('[data-q-count]');
  const SHOW = 3; // top card + two behind
  const OFFSET = 14; // px between cards
  const SCALE = 0.06; // smaller per level
  const THRESHOLD = 120; // px drag to fly off
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let order = cards.map((_c, i) => i);
  let busy = false;

  const place = (card: HTMLElement, depth: number): void => {
    const d = Math.min(depth, SHOW - 1);
    card.style.zIndex = String(cards.length - depth);
    card.style.transform = `translateY(${d * OFFSET}px) scale(${1 - d * SCALE})`;
    card.style.opacity = depth < SHOW ? '1' : '0';
    card.setAttribute('aria-hidden', depth === 0 ? 'false' : 'true');
    card.querySelectorAll('a').forEach((a) => (a.tabIndex = depth === 0 ? 0 : -1));
  };
  const layout = (): void => {
    order.forEach((ci, depth) => place(cards[ci]!, depth));
    if (count) count.textContent = String(order[0]! + 1);
  };
  /** Every card gets the tallest card's height, so the ones behind peek out evenly below. */
  const fit = (): void => {
    cards.forEach((c) => (c.style.height = 'auto'));
    const h = Math.max(...cards.map((c) => c.offsetHeight));
    cards.forEach((c) => (c.style.height = `${h}px`));
    stack.style.height = `${h + OFFSET * (SHOW - 1)}px`;
  };

  /** Fly the top card off to one side, then send it to the back. */
  const advance = (dir: 1 | -1, fromX = 0): void => {
    if (busy) return;
    busy = true;
    const top = cards[order[0]!]!;
    const out = (stack.offsetWidth * 0.9 + 120) * dir;
    top.style.transition = reduce ? 'none' : 'transform 0.45s cubic-bezier(.2,.7,.3,1), opacity 0.45s';
    top.style.transform = `translateX(${out}px) rotate(${dir * 14}deg)`;
    top.style.opacity = '0';
    order = [...order.slice(1), order[0]!];
    order.slice(0, -1).forEach((ci, depth) => place(cards[ci]!, depth));
    if (count) count.textContent = String(order[0]! + 1);
    window.setTimeout(
      () => {
        top.style.transition = 'none';
        place(top, order.length - 1);
        void top.offsetWidth;
        top.style.transition = '';
        busy = false;
      },
      reduce ? 0 : 460,
    );
    void fromX;
  };
  /** Bring the last card back to the top. */
  const back = (): void => {
    if (busy) return;
    order = [order[order.length - 1]!, ...order.slice(0, -1)];
    const top = cards[order[0]!]!;
    top.style.transition = 'none';
    top.style.transform = 'translateX(-60px) rotate(-6deg)';
    top.style.opacity = '0';
    top.style.zIndex = String(cards.length + 1);
    void top.offsetWidth;
    top.style.transition = '';
    layout();
  };

  // Drag the top card
  let startX = 0;
  let dx = 0;
  let dragging = false;
  let captured = false;
  let pointerId = 0;
  stack.addEventListener('pointerdown', (e) => {
    const top = cards[order[0]!]!;
    // A press anywhere on the stack (cards behind ignore the pointer) moves the top card
    if (busy) return;
    dragging = true;
    startX = e.clientX;
    dx = 0;
    pointerId = e.pointerId;
    captured = false;
    top.style.transition = 'none';
    stack.classList.add('is-dragging');
  });
  stack.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    // Only take over the pointer once it's really a drag, so a plain click still opens links
    if (!captured && Math.abs(dx) > 6) {
      cards[order[0]!]!.setPointerCapture(pointerId);
      captured = true;
    }
    cards[order[0]!]!.style.transform = `translateX(${dx}px) rotate(${dx * 0.05}deg)`;
  });
  const end = (): void => {
    if (!dragging) return;
    dragging = false;
    stack.classList.remove('is-dragging');
    const top = cards[order[0]!]!;
    top.style.transition = '';
    if (Math.abs(dx) > THRESHOLD) advance(dx > 0 ? 1 : -1, dx);
    else place(top, 0);
  };
  stack.addEventListener('pointerup', end);
  stack.addEventListener(
    'click',
    (e) => {
      if (Math.abs(dx) > 6) {
        e.preventDefault();
        dx = 0;
      }
    },
    true,
  );
  stack.addEventListener('pointercancel', end);

  document.querySelector('[data-q-next]')?.addEventListener('click', () => advance(1));
  document.querySelector('[data-q-prev]')?.addEventListener('click', back);
  stack.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      advance(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      back();
    }
  });

  layout();
  fit();
  window.addEventListener('resize', fit);
  document.fonts?.ready.then(fit);
}

/** Plays the eyebrow flip once on load (phones have no hover). */
function initFlip(): void {
  const flip = document.querySelector<HTMLElement>('.eyebrow .flip');
  if (!flip || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.setTimeout(() => {
    flip.classList.add('is-flipped');
    window.setTimeout(() => flip.classList.remove('is-flipped'), 1400);
  }, 2600);
}

const app = document.querySelector<HTMLDivElement>('#app');
if (app) {
  app.innerHTML = page();
  initShell('work');
  initHeadline();
  initIntroNav();
  initReveal();
  initVideos();
  initQuoteStack();
  initFlip();
}
