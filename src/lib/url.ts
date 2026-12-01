/**
 * Builds an internal URL that respects the site's base path.
 * Works on the temporary GitHub Pages address (/umt-ai-hub) and on the final domain.
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}
