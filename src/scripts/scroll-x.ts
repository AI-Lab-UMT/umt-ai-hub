/**
 * Wide tables and drawings scroll sideways inside their own card ([data-scroll-x]), never the
 * page. While one is wider than its card it can be reached with Tab and scrolled with the arrow
 * keys, and `data-more` is set until it is scrolled to the end: the right edge fades out
 * (global.css), so it is clear that there is more. When everything fits it is not a tab stop.
 */
const boxes = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-x]'));
const update = (box: HTMLElement) => {
  const hidden = box.scrollWidth - box.clientWidth;
  if (hidden > 1) box.tabIndex = 0;
  else box.removeAttribute('tabindex');
  box.toggleAttribute('data-more', hidden > 1 && box.scrollLeft < hidden - 2);
};
const observer = new ResizeObserver((entries) => entries.forEach((e) => update(e.target as HTMLElement)));
boxes.forEach((box) => {
  observer.observe(box);
  box.addEventListener('scroll', () => update(box), { passive: true });
});
