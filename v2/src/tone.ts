// Color slider (inspired by Billy Sweeney's): drag through Christine's palette.
// The page blends smoothly from White through Cream, Sand, Terracotta and Charcoal to Black. Position and colors are remembered in this browser.

interface Stop {
  name: string;
  bg: string;
  panel: string;
  text: string;
  muted: string;
  line: string;
  accent: string;
}

// Black is true monochrome: its accent is the text color, so there's no terracotta.
export const STOPS: Stop[] = [
  { name: 'White', bg: '#ffffff', panel: '#f2f2f2', text: '#111111', muted: '#5f5f5f', line: '#e6e6e6', accent: '#a8432e' },
  { name: 'Cream', bg: '#f8f6f1', panel: '#efe3da', text: '#1e1c19', muted: '#5c5952', line: '#e3dfd6', accent: '#a8432e' },
  { name: 'Sand', bg: '#eee4d4', panel: '#e3d3bd', text: '#241f1a', muted: '#62584c', line: '#d9cbb6', accent: '#9a3c28' },
  { name: 'Terracotta', bg: '#a8432e', panel: '#9c3c28', text: '#fdf5ef', muted: '#fbe6dd', line: '#bd6853', accent: '#ffe2d3' },
  { name: 'Charcoal', bg: '#1b1816', panel: '#2a2420', text: '#f3eee8', muted: '#a59d94', line: '#36302b', accent: '#e58a6e' },
  { name: 'Black', bg: '#000000', panel: '#141414', text: '#f5f5f5', muted: '#9a9a9a', line: '#262626', accent: '#f5f5f5' },
];

export interface ToneOptions {
  /** Storage key prefix. Case study pages use their own, so they can start in a different color. */
  prefix?: string;
  /** Color a first-time visitor starts on. */
  start?: string;
}

const KEYS: (keyof Omit<Stop, 'name'>)[] = ['bg', 'panel', 'text', 'muted', 'line', 'accent'];

const hex = (h: string): number[] => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c: number[]): string => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a: string, b: string, t: number): string => {
  const x = hex(a);
  const y = hex(b);
  return toHex(x.map((v, i) => v + ((y[i] ?? 0) - v) * t));
};
const luminance = (h: string): number => {
  const [r = 0, g = 0, b = 0] = hex(h).map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** pos runs 0..1 across all stops. */
function varsAt(pos: number): Record<string, string> {
  const span = STOPS.length - 1;
  const p = Math.min(Math.max(pos, 0), 1) * span;
  const i = Math.min(Math.floor(p), span - 1);
  const t = p - i;
  const a = STOPS[i]!;
  const b = STOPS[i + 1]!;
  const out: Record<string, string> = {};
  KEYS.forEach((k) => (out[`--${k}`] = mix(a[k], b[k], t)));
  return out;
}

function nearestName(pos: number): string {
  return STOPS[Math.round(pos * (STOPS.length - 1))]!.name;
}

function apply(pos: number, save: boolean, prefix: string): void {
  const vars = varsAt(pos);
  const root = document.documentElement;
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  const dark = luminance(vars['--bg'] ?? '#ffffff') < 0.45 ? 'true' : 'false';
  root.dataset.dark = dark;
  if (save) {
    try {
      localStorage.setItem(`${prefix}-pos`, String(pos));
      localStorage.setItem(`${prefix}-vars`, JSON.stringify(vars));
      localStorage.setItem(`${prefix}-dark`, dark);
    } catch {
      /* storage blocked: still works for this visit */
    }
  }
}

export function initTone(opts: ToneOptions = {}): void {
  const prefix = opts.prefix ?? 'cn-tone';
  const startIndex = Math.max(0, STOPS.findIndex((st) => st.name === (opts.start ?? 'Cream')));
  const DEFAULT_POS = startIndex / (STOPS.length - 1);
  const control = document.querySelector<HTMLElement>('[data-tone]');
  const track = document.querySelector<HTMLElement>('[data-tone-track]');
  const thumb = document.querySelector<HTMLElement>('[data-tone-thumb]');
  if (!control || !track || !thumb) return;

  let pos = DEFAULT_POS;
  try {
    const saved = localStorage.getItem(`${prefix}-pos`);
    if (saved !== null && !Number.isNaN(Number(saved))) pos = Number(saved);
  } catch {
    pos = DEFAULT_POS;
  }

  const render = (save: boolean): void => {
    apply(pos, save, prefix);
    thumb.style.setProperty('--pos', String(pos));
    thumb.setAttribute('aria-valuenow', String(Math.round(pos * 100)));
    thumb.setAttribute('aria-valuetext', nearestName(pos));
  };
  pos = Math.round(pos * (STOPS.length - 1)) / (STOPS.length - 1);
  render(false);

  const fromPointer = (clientY: number): void => {
    const r = track.getBoundingClientRect();
    pos = Math.min(Math.max((clientY - r.top) / r.height, 0), 1);
    render(true);
  };

  track.addEventListener('pointerdown', (e) => {
    track.setPointerCapture(e.pointerId);
    control.classList.add('is-dragging');
    fromPointer(e.clientY);
  });
  track.addEventListener('pointermove', (e) => {
    if (track.hasPointerCapture(e.pointerId)) fromPointer(e.clientY);
  });
  // Blends smoothly while dragging, then settles on the nearest color, so the page never
  // rests on an in-between shade with weak contrast.
  const span = STOPS.length - 1;
  const snap = (): void => {
    const from = pos;
    const to = Math.round(pos * span) / span;
    if (from === to) return render(true);
    const t0 = performance.now();
    const step = (now: number): void => {
      const k = Math.min((now - t0) / 260, 1);
      pos = from + (to - from) * (1 - Math.pow(1 - k, 3));
      render(k === 1);
      if (k < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };
  const end = (e: PointerEvent): void => {
    if (!track.hasPointerCapture(e.pointerId)) return;
    track.releasePointerCapture(e.pointerId);
    control.classList.remove('is-dragging');
    snap();
  };
  track.addEventListener('pointerup', end);
  track.addEventListener('pointercancel', end);

  // Small screens have no room for the track: a tap steps to the next color.
  const compact = window.matchMedia('(max-width: 1080px)');
  track.addEventListener('click', () => {
    if (!compact.matches) return;
    const span = STOPS.length - 1;
    const next = (Math.round(pos * span) + 1) % STOPS.length;
    pos = next / span;
    render(true);
  });
  track.addEventListener(
    'pointerdown',
    (e) => {
      if (compact.matches) e.stopImmediatePropagation();
    },
    { capture: true },
  );

  // Keyboard: arrows move one color, Home/End jump, number keys pick a stop (1 = White … 6 = Black).
  thumb.addEventListener('keydown', (e) => {
    const step = 1 / span;
    const here = Math.round(pos * span);
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') pos = Math.min(span, here + 1) * step;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') pos = Math.max(0, here - 1) * step;
    else if (e.key === 'Home') pos = 0;
    else if (e.key === 'End') pos = 1;
    else if (/^[1-9]$/.test(e.key) && Number(e.key) <= STOPS.length) pos = (Number(e.key) - 1) * step;
    else return;
    e.preventDefault();
    render(true);
  });
}
