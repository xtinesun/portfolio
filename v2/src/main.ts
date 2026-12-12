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
        <div class="qstack" role="region" aria-label="Quotes">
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
 * Card stack, ported from NyxUI's CardStack (motion/react) to plain TypeScript with the same physics:
 * top 3 cards shown, each level 14px lower and 0.06 smaller (origin bottom); drag x with 0.6 elastic,
 * lift to 1.03, tilt -18°..18° over ±300px; swipe past 120px or a flick over 600px/s; exit ±600px,
 * ±28°, fade over 0.35s; rest moves use a spring (stiffness 260, damping 28); new cards rise from 20px lower.
 * The top card is focusable and the arrow keys swipe it. Swiped cards go to the back, so the stack loops.
 */
function initQuoteStack(): void {
  const stack = document.querySelector<HTMLElement>('.qstack');
  if (!stack) return;
  const cards = [...stack.querySelectorAll<HTMLElement>('.qcard')];
  const count = document.querySelector<HTMLElement>('[data-q-count]');
  const STACK_SIZE = 3;
  const STACK_OFFSET = 14;
  const STACK_SCALE = 0.06;
  const THRESHOLD = 120;
  const FLICK_VELOCITY = 600;
  const ELASTIC = 0.6;
  const STIFFNESS = 260;
  const DAMPING = 28;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  type V = { x: number; y: number; s: number; o: number };
  interface CardState {
    el: HTMLElement;
    cur: V;
    vel: V;
    target: V;
    mode: 'spring' | 'drag' | 'exit' | 'hidden';
    rot: number | null; // fixed rotation during exit; otherwise derived from x
    exit?: { from: V & { r: number }; to: V & { r: number }; t0: number; done: () => void };
  }
  const zero = (): V => ({ x: 0, y: 0, s: 1, o: 0 });
  const states: CardState[] = cards.map((el) => ({ el, cur: zero(), vel: { x: 0, y: 0, s: 0, o: 0 }, target: zero(), mode: 'hidden', rot: null }));
  let order = states.map((_s, i) => i);

  const rest = (level: number): V => ({ x: 0, y: level * STACK_OFFSET, s: 1 - level * STACK_SCALE, o: 1 });
  const tilt = (x: number): number => Math.max(-18, Math.min(18, (x / 300) * 18));

  // cubic-bezier(0.25, 0.1, 0.25, 1) for the exit
  const bez = (t: number): number => {
    const [x1, y1, x2, y2] = [0.25, 0.1, 0.25, 1];
    let u = t;
    for (let i = 0; i < 6; i++) {
      const xu = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u ** 2 * x2 + u ** 3 - t;
      const dx = 3 * (1 - u) ** 2 * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u ** 2 * (1 - x2);
      if (Math.abs(dx) < 1e-6) break;
      u -= xu / dx;
    }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u ** 2 * y2 + u ** 3;
  };

  const render = (st: CardState, level: number): void => {
    const r = st.rot ?? tilt(st.cur.x);
    st.el.style.transform = `translate(${st.cur.x}px, ${st.cur.y}px) rotate(${r}deg) scale(${st.cur.s})`;
    st.el.style.opacity = String(st.cur.o);
    st.el.style.zIndex = String(100 - level);
    st.el.style.visibility = st.mode === 'hidden' ? 'hidden' : 'visible';
  };

  /** Lay the stack out: top 3 spring to rest, a card entering the stack rises from 20px lower. */
  const layout = (): void => {
    order.forEach((ci, level) => {
      const st = states[ci]!;
      if (st.mode === 'exit') return;
      if (level < STACK_SIZE) {
        const r = rest(level);
        if (st.mode === 'hidden') {
          st.cur = reduce ? { ...r } : { x: 0, y: r.y + 20, s: r.s, o: 0 };
          st.vel = { x: 0, y: 0, s: 0, o: 0 };
        }
        if (st.mode !== 'drag') st.mode = 'spring';
        st.target = r;
        st.rot = null;
      } else if (st.mode !== 'hidden') {
        st.mode = 'hidden';
        st.cur.o = 0;
      }
      const top = level === 0;
      st.el.tabIndex = top ? 0 : -1;
      st.el.setAttribute('aria-hidden', top ? 'false' : 'true');
      st.el.toggleAttribute('data-top', top);
      st.el.querySelectorAll('a').forEach((a) => (a.tabIndex = top ? 0 : -1));
      if (top) {
        st.el.setAttribute('role', 'group');
        st.el.setAttribute('aria-roledescription', 'card');
        st.el.setAttribute('aria-label', 'Swipe, or press the left or right arrow key');
      } else {
        st.el.removeAttribute('role');
        st.el.removeAttribute('aria-roledescription');
        st.el.removeAttribute('aria-label');
      }
    });
    if (count) count.textContent = String(order[0]! + 1);
    kick();
  };

  // One animation loop for every card
  let raf = 0;
  let last = 0;
  const step = (now: number): void => {
    const dt = Math.min(0.032, (now - (last || now)) / 1000);
    last = now;
    let moving = false;
    order.forEach((ci, level) => {
      const st = states[ci]!;
      if (st.mode === 'spring') {
        if (reduce) {
          st.cur = { ...st.target };
        } else {
          (['x', 'y', 's', 'o'] as const).forEach((k) => {
            const a = -STIFFNESS * (st.cur[k] - st.target[k]) - DAMPING * st.vel[k];
            st.vel[k] += a * dt;
            st.cur[k] += st.vel[k] * dt;
            if (Math.abs(st.vel[k]) > 0.002 || Math.abs(st.cur[k] - st.target[k]) > 0.001) moving = true;
            else {
              st.cur[k] = st.target[k];
              st.vel[k] = 0;
            }
          });
        }
      } else if (st.mode === 'exit' && st.exit) {
        const dur = reduce ? 200 : 350;
        const t = Math.min(1, (now - st.exit.t0) / dur);
        const e = reduce ? t : bez(t);
        const { from, to } = st.exit;
        st.cur = { x: from.x + (to.x - from.x) * e, y: from.y, s: from.s, o: from.o + (to.o - from.o) * e };
        st.rot = from.r + (to.r - from.r) * e;
        if (t < 1) moving = true;
        else st.exit.done();
      } else if (st.mode === 'drag') moving = true;
      render(st, st.mode === 'exit' ? -1 : level);
    });
    raf = moving ? requestAnimationFrame(step) : 0;
    if (!raf) last = 0;
  };
  const kick = (): void => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  /** Throw the top card off one side, then tuck it in at the back of the stack. */
  const swipe = (dir: 1 | -1): void => {
    const ci = order[0]!;
    const st = states[ci]!;
    if (st.mode === 'exit') return;
    const r = st.rot ?? tilt(st.cur.x);
    st.mode = 'exit';
    st.exit = {
      from: { ...st.cur, r },
      to: reduce ? { ...st.cur, o: 0, r } : { x: 600 * dir, y: st.cur.y, s: st.cur.s, o: 0, r: 28 * dir },
      t0: performance.now(),
      done: () => {
        st.mode = 'hidden';
        st.exit = undefined;
        st.rot = null;
        st.cur = zero();
        layout();
      },
    };
    order = [...order.slice(1), ci];
    layout();
  };
  /** Bring the last card back to the top. */
  const back = (): void => {
    const ci = order[order.length - 1]!;
    if (states[ci]!.mode === 'exit') return;
    states[ci]!.mode = 'hidden';
    order = [ci, ...order.slice(0, -1)];
    layout();
  };

  // Drag the top card (horizontal, 0.6 elastic, lifted to 1.03)
  let startX = 0;
  let dx = 0;
  let pointerId = 0;
  let captured = false;
  let samples: { t: number; x: number }[] = [];
  const top = (): CardState => states[order[0]!]!;
  stack.addEventListener('pointerdown', (e) => {
    const st = top();
    if (st.mode === 'exit' || e.button > 0) return;
    st.mode = 'drag';
    startX = e.clientX;
    dx = 0;
    pointerId = e.pointerId;
    captured = false;
    samples = [{ t: e.timeStamp, x: e.clientX }];
    kick();
  });
  stack.addEventListener('pointermove', (e) => {
    const st = top();
    if (st.mode !== 'drag') return;
    dx = e.clientX - startX;
    if (!captured && Math.abs(dx) > 6) {
      st.el.setPointerCapture(pointerId);
      captured = true;
    }
    samples.push({ t: e.timeStamp, x: e.clientX });
    samples = samples.filter((p) => e.timeStamp - p.t < 100);
    st.cur.x = dx * ELASTIC;
    st.cur.s = captured ? 1.03 : 1;
  });
  const end = (e: PointerEvent): void => {
    const st = top();
    if (st.mode !== 'drag') return;
    const first = samples[0];
    const v = first && e.timeStamp > first.t ? ((e.clientX - first.x) / (e.timeStamp - first.t)) * 1000 : 0;
    if (dx > THRESHOLD || (dx > 0 && v > FLICK_VELOCITY && captured)) swipe(1);
    else if (dx < -THRESHOLD || (dx < 0 && v < -FLICK_VELOCITY && captured)) swipe(-1);
    else {
      st.mode = 'spring';
      st.target = rest(0);
      kick();
    }
  };
  stack.addEventListener('pointerup', end);
  stack.addEventListener('pointercancel', end);
  // A drag never opens the See more link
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

  // Arrow keys on the focused top card, plus the buttons
  cards.forEach((el) =>
    el.addEventListener('keydown', (e) => {
      if (el !== top().el) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        swipe(-1);
        top().el.focus();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        swipe(1);
        top().el.focus();
      }
    }),
  );
  document.querySelector('[data-q-next]')?.addEventListener('click', () => swipe(1));
  document.querySelector('[data-q-prev]')?.addEventListener('click', back);

  /** Every card gets the tallest card's height, so the ones behind peek out evenly below. */
  const fit = (): void => {
    cards.forEach((c) => (c.style.height = 'auto'));
    const h = Math.max(...cards.map((c) => c.offsetHeight));
    cards.forEach((c) => (c.style.height = `${h}px`));
    stack.style.height = `${h + STACK_OFFSET * (STACK_SIZE - 1)}px`;
  };

  fit();
  layout();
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
