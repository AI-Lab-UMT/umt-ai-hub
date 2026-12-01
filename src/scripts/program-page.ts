/**
 * Program page motion:
 * - reveal: adds "in" to each [data-reveal] section once it enters the viewport
 * - sticky bar: shows [data-sticky-bar] after the header is scrolled past
 * - parallax: the header photo ([data-parallax]) drifts slower than the page
 * All of it is skipped (content shown at once) when the user prefers reduced motion.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const sections = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduceMotion || !('IntersectionObserver' in window)) {
  sections.forEach((el) => el.classList.add('in'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );
  sections.forEach((el) => observer.observe(el));
}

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
