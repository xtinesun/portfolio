// Hand-drawn "about me" icons for the intro. Original line drawings, 64×64.
// Stroke = text color, soft fill = accent tint, so they follow the color slider.

export interface FunIcon {
  label: string;
  svg: string;
}

const s = (body: string): string =>
  `<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const funIcons: FunIcon[] = [
  {
    label: 'At the pottery wheel',
    svg: s(`
      <ellipse class="tint" cx="32" cy="52" rx="21" ry="5"/>
      <path class="fill" d="M23 14h18c-2 6-2 9 2 14 5 7 2 15-6 17H27c-8-2-11-10-6-17 4-5 4-8 2-14z"/>
      <path d="M21 25c7 2 15 2 22 0"/>
      <path d="M50 12l3-3M54 18h4M13 12l-3-3M10 18H6" opacity=".7"/>`),
  },
  {
    label: 'Escape rooms',
    svg: s(`
      <circle class="fill" cx="20" cy="32" r="10"/>
      <circle cx="20" cy="32" r="3.5"/>
      <path d="M30 32h25M46 32v8M52 32v6"/>
      <path d="M40 16l2-5M47 19l4-4M36 14l-1-5" opacity=".7"/>`),
  },
  {
    label: 'A spreadsheet for everything',
    svg: s(`
      <rect class="tint" x="9" y="13" width="46" height="38" rx="5"/>
      <path class="fill" d="M9 18a5 5 0 0 1 5-5h36a5 5 0 0 1 5 5v5H9z"/>
      <path d="M9 23h46M9 32h46M9 41h46M24 13v38M40 13v38"/>
      <path d="M44 36l3 3 5-6" stroke-width="2.6"/>`),
  },
  {
    label: 'A goldendoodle’s favorite person',
    svg: s(`
      <path class="fill" d="M19 26c-8 2-9 16-3 21 2-5 3-11 3-21zM45 26c8 2 9 16 3 21-2-5-3-11-3-21z"/>
      <ellipse class="tint" cx="32" cy="35" rx="13" ry="14"/>
      <circle class="fill" cx="25" cy="21" r="4.5"/><circle class="fill" cx="32" cy="18.5" r="4.5"/><circle class="fill" cx="39" cy="21" r="4.5"/>
      <circle cx="27" cy="33" r="1.6" fill="currentColor"/><circle cx="37" cy="33" r="1.6" fill="currentColor"/>
      <ellipse cx="32" cy="40" rx="3.2" ry="2.3" fill="currentColor"/>
      <path d="M32 42.5v3M28 46c2.5 2 5.5 2 8 0"/>`),
  },
  {
    label: 'Mom of two',
    svg: s(`
      <path class="fill" d="M24 50S8 40 8 28a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 12-16 22-16 22z"/>
      <path class="tint" d="M45 44s-9-6-9-13a4.6 4.6 0 0 1 9-1.6 4.6 4.6 0 0 1 9 1.6c0 7-9 13-9 13z"/>
      <path d="M48 16l2-4M54 20l4-2" opacity=".7"/>`),
  },
  {
    label: 'Designing with AI',
    svg: s(`
      <path class="fill" d="M30 8c2 13 7 18 20 20-13 2-18 7-20 20-2-13-7-18-20-20 13-2 18-7 20-20z"/>
      <path class="tint" d="M49 40c1 5 3 7 8 8-5 1-7 3-8 8-1-5-3-7-8-8 5-1 7-3 8-8z"/>`),
  },
];
