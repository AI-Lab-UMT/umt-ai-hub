/**
 * Program page motion:
 * - reveal: see ./reveal.ts
 * - sticky bar: shows [data-sticky-bar] after the header is scrolled past
 * - parallax: the header photo ([data-parallax]) drifts slower than the page
 * All of it is skipped (content shown at once) when the user prefers reduced motion.
 */
import { reduceMotion } from './reveal';

const bar = document.querySelector<HTMLElement>('[data-sticky-bar]');
const photo = document.querySelector<HTMLElement>('[data-parallax]');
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
  if (photo && !reduceMotion) {
    photo.style.transform = `translateY(${Math.min(y * 0.22, 90)}px)`;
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
