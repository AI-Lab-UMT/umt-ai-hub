/**
 * Scroll reveal for custom pages: adds "in" to each [data-reveal] section once it
 * enters the viewport (styles in src/styles/motion.css). With reduced motion, or
 * without IntersectionObserver, every section is shown at once.
 */
export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
