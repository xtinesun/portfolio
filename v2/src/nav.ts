/** Highlights the pill-nav item for the section currently on screen. */
export function initNav(): void {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((a) => {
    if (a.dataset.nav) links.set(a.dataset.nav, a);
  });

  const setActive = (id: string | null): void => {
    links.forEach((a, key) => a.classList.toggle('is-active', key === id));
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  links.forEach((_a, id) => {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  });

  // Above the work section nothing is active.
  const hero = document.querySelector('.hero');
  if (hero) {
    new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) setActive(null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    ).observe(hero);
  }

  // Add a solid backdrop to the top bar once the page scrolls.
  const bar = document.querySelector<HTMLElement>('.topbar');
  const onScroll = (): void => {
    bar?.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
