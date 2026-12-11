const reduceMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Headline fills in word by word, from faint to full ink (inspired by Kyson Dana's intro). */
export function initHeadline(): void {
  const h = document.querySelector<HTMLElement>('[data-fill]');
  if (!h) return;
  if (reduceMotion()) {
    h.classList.add('is-filled');
    return;
  }
  window.requestAnimationFrame(() => window.setTimeout(() => h.classList.add('is-filled'), 250));
  // After the first fill, drop the stagger so color changes from the slider apply right away.
  window.setTimeout(() => h.classList.add('is-settled'), 2400);
}

/** Sections rise in as they scroll into view; inside a project, text leads and the image follows (inspired by Robin Clediere's). */
export function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
  );
  items.forEach((el) => io.observe(el));
}

/** Videos play only while on screen. */
export function initVideos(): void {
  if (reduceMotion()) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          if (v.preload === 'none') v.preload = 'auto';
          void v.play().catch(() => undefined);
        } else v.pause();
      });
    },
    { threshold: 0.35 },
  );
  document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((v) => io.observe(v));
}
