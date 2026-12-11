/** Side rail: highlights the section on screen (inspired by Billy Sweeney's nav). */
export function initNav(first: string): void {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('[data-nav]').forEach((a) => {
    if (a.dataset.nav) links.set(a.dataset.nav, a);
  });
  const setActive = (id: string): void => {
    links.forEach((a, key) => {
      const on = key === id;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  links.forEach((_a, id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
  setActive(first);
}
