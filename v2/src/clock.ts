/** Shows Christine's local time in the footer, e.g. "1:34 PM PT". */
export function initClock(timeZone: string): void {
  const el = document.querySelector<HTMLTimeElement>('[data-clock]');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' });
  const tick = (): void => {
    el.textContent = `${fmt.format(new Date())} PT`;
  };
  tick();
  window.setInterval(tick, 30_000);
}
