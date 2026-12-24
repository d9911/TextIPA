import type { Copy } from '../../i18n/locales.ts';
import { button, element } from '../../shared/ui/controls.ts';

const firstYear = 2026;
const doublePressMs = 600;

/** Two quick presses on the icon copy the design prompt: an unmarked shortcut of the site owner. */
function designSpot(copyDesign: () => void): HTMLElement {
  const spot = element('span', 'footer-icon');
  const icon = element('img');
  icon.src = 'src/public/favicon.svg';
  icon.alt = '';
  icon.width = 40;
  icon.height = 40;
  icon.draggable = false;
  let previous = -Infinity;
  spot.addEventListener('click', ({ timeStamp }) => {
    const second = timeStamp - previous < doublePressMs;
    previous = second ? -Infinity : timeStamp;
    if (second) copyDesign();
  });
  spot.append(icon);
  return spot;
}
export function footerView(copy: Copy, failed: boolean, guide: () => void, copyDesign: () => void): HTMLElement {
  const footer = element('footer', 'footer');
  const status = element('span', failed ? 'failure' : '', failed ? copy.unsaved : copy.saved);
  status.id = 'save-status';
  const year = Math.max(firstYear, new Date().getFullYear());
  const brand = element('div', 'footer-brand');
  const author = element('a', 'text-link', 'Denis Gutsuliak');
  author.href = 'https://d9911.org/';
  const copyright = element('small', 'copyright', `© ${year === firstYear ? firstYear : `${firstYear}–${year}`} `);
  copyright.append(author);
  brand.append(element('span', '', copy.about), copyright);
  const tools = element('div', 'footer-tools');
  const license = element('a', 'text-link', copy.license);
  license.href = 'LICENSE';
  license.target = '_blank';
  license.rel = 'noopener';
  const source = element('a', 'text-link', 'GitHub');
  source.href = 'https://github.com/d9911/TextIPA';
  tools.append(status, button(copy.guide, guide, 'text-button'), license, source);
  footer.append(brand, designSpot(copyDesign), tools);
  return footer;
}
