/**
 * Program page motion:
 * - reveal: see ./reveal.ts
 * - sticky bar: shows [data-sticky-bar] after the header is scrolled past
 * With reduced motion the sections are shown at once and the bar appears without sliding.
 */
import './reveal';

const bar = document.querySelector<HTMLElement>('[data-sticky-bar]');
const BAR_AFTER = 560;
let ticking = false;

function update() {
  ticking = false;
  const y = window.scrollY;
  if (bar) {
    const show = y > BAR_AFTER;
    bar.classList.toggle('show', show);
    bar.setAttribute('aria-hidden', String(!show));
    bar.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', show ? '0' : '-1'));
  }
}

window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  },
  { passive: true },
);
update();
