// Case study pages: wraps the generated case-study content in the 2.0 shell.
import './shell.css';
import './case.css';
import { footerHtml, initShell, overlaysHtml, railHtml, toplinksHtml } from './shell';
import type { NavItem } from './shell';

const sections = JSON.parse(document.getElementById('case-sections')?.textContent ?? '[]') as NavItem[];

document.body.insertAdjacentHTML(
  'afterbegin',
  railHtml(sections, { nameHref: './index.html' }),
);
// The resume (no section nav) gets LinkedIn and Email at the top right.
if (sections.length === 0) document.body.insertAdjacentHTML('afterbegin', toplinksHtml());
document.querySelector('main')?.insertAdjacentHTML('afterend', footerHtml('case-footer'));
document.body.insertAdjacentHTML('beforeend', overlaysHtml({ back: true }));

// Case studies open in White; their color choice is remembered separately from the homepage.
initShell(sections[0]?.id ?? '', { prefix: 'cn-case-tone', start: 'White' });
