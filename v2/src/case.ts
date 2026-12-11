// Case study pages: wraps the generated case-study content in the 2.0 shell.
import './shell.css';
import './case.css';
import { footerHtml, initShell, overlaysHtml, railHtml, toplinksHtml } from './shell';
import type { NavItem } from './shell';

const sections = JSON.parse(document.getElementById('case-sections')?.textContent ?? '[]') as NavItem[];

document.body.insertAdjacentHTML(
  'afterbegin',
  railHtml(sections, { nameHref: './index.html', back: { href: './index.html#work', label: 'All work' } }) + toplinksHtml(),
);
document.querySelector('main')?.insertAdjacentHTML('afterend', footerHtml('case-footer'));
document.body.insertAdjacentHTML('beforeend', overlaysHtml({ back: true }));

initShell(sections[0]?.id ?? '');
