/**
 * Builds an internal URL that respects the site's base path (`base` in astro.config.mjs).
 * The site is at the root of its domain, so there is no prefix now; links keep working if a
 * base path is ever set again.
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
