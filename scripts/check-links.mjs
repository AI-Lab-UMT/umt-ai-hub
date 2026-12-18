// Checks internal links in the built site. Run after `npm run build`:
//   npm run check:links
// Scans every HTML file in dist/ for href, src and srcset values that point inside the site
// (under `base` in astro.config.mjs, "/" when it has none) and checks that each target file
// exists. For links with a fragment to another page (/page/#hapi-4) it also checks that the id
// exists on that page. External, mailto:, tel:, data: and pure "#" links are ignored. Exits with
// code 1 if any link is broken.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import config from '../astro.config.mjs';

const DIST = 'dist';
// Without slashes at the end: '' at the root of a domain, '/path' under a base path.
const BASE = `/${config.base ?? ''}`.replace(/^\/+/, '/').replace(/\/+$/, '');

if (!existsSync(DIST)) {
  console.error('No dist/ folder. Run `npm run build` first.');
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) htmlFiles.push(path);
  }
})(DIST);

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

// The page's own URL, e.g. dist/materiale/index.html -> /materiale/
const pageUrl = (file) => {
  const rel = relative(DIST, file).split(sep).join('/');
  return `${BASE}/${rel.replace(/(^|\/)index\.html$/, '$1')}`;
};

// The file in dist/ that serves a site path, or null.
const targetFile = (path) => {
  let p = decodeURIComponent(path.slice(BASE.length)) || '/';
  const candidates = p.endsWith('/') ? [`${p}index.html`] : [p, `${p}.html`, `${p}/index.html`];
  for (const c of candidates) {
    const f = join(DIST, c);
    if (existsSync(f) && statSync(f).isFile()) return f;
  }
  return null;
};

const idCache = new Map();
const hasId = (file, id) => {
  if (!idCache.has(file)) {
    const ids = new Set();
    for (const m of readFileSync(file, 'utf8').matchAll(/\sid=["']([^"']+)["']/g)) ids.add(decode(m[1]));
    idCache.set(file, ids);
  }
  return idCache.get(file).has(id);
};

const broken = [];
let checked = 0;

for (const file of htmlFiles) {
  // Leave out inline scripts and styles, where href-like text is not a link.
  const html = readFileSync(file, 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  const values = [];
  for (const m of html.matchAll(/\s(href|src)=(["'])(.*?)\2/gi)) values.push(m[3]);
  for (const m of html.matchAll(/\ssrcset=(["'])(.*?)\1/gi)) {
    for (const part of m[2].split(',')) values.push(part.trim().split(/\s+/)[0]);
  }

  for (const raw of values) {
    const value = decode(raw.trim());
    if (!value || value.startsWith('#')) continue;
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(value)) continue; // http:, mailto:, tel:, data:, //host

    const url = new URL(value, `http://site${pageUrl(file)}`);
    checked++;
    const where = relative(DIST, file);
    if (url.pathname !== BASE && !url.pathname.startsWith(`${BASE}/`)) {
      broken.push(`${where}: ${value} (outside ${BASE}; use url() from src/lib/url.ts)`);
      continue;
    }
    const target = targetFile(url.pathname);
    if (!target) {
      broken.push(`${where}: ${value} (no such page or file)`);
      continue;
    }
    const id = decodeURIComponent(url.hash.slice(1));
    if (id && target.endsWith('.html') && !hasId(target, id)) {
      broken.push(`${where}: ${value} (no element with id "${id}")`);
    }
  }
}

if (broken.length) {
  console.error(`Broken internal links: ${broken.length} of ${checked} checked in ${htmlFiles.length} pages.\n`);
  for (const b of broken) console.error(`  ${b}`);
  process.exit(1);
}
console.log(`Internal links OK: ${checked} checked in ${htmlFiles.length} pages.`);
