/** Footer line: "It's 2:03 PM here." in Christine's time zone. */
export function initClock(timeZone: string): void {
  const el = document.querySelector<HTMLElement>('[data-clock]');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' });
  const tick = (): void => {
    el.textContent = fmt.format(new Date());
  };
  tick();
  window.setInterval(tick, 30_000);
}
