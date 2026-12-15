# 0001: Astro with Starlight as the site framework

- **Status:** accepted; the Starlight part ended on 2026-12-15 (the site is plain Astro with
  `@astrojs/mdx` and `@astrojs/sitemap`; see 0005 for why the materials left Starlight)
- **Date:** 2026-12-01

## Context
The Hub needs custom, premium landing pages and well-structured learning materials, with
Albanian as the main language and English later. The usual choice, Material for MkDocs, has
entered maintenance mode and is approaching end of life; its successor, Zensical, is young.

## Decision
Use Astro with the Starlight documentation theme. Learning materials (units) are Starlight
pages; the home page, program pages and other landing pages are custom Astro pages in the
same site. Node.js 26 (LTS), pinned in `.nvmrc`.

## Consequences
- Full control over landing pages while keeping Starlight's navigation and built-in search.
- Contributors need basic Astro, HTML and CSS skills.
- Starlight's interface text must be translated to Albanian.
- Zensical was considered and remains suitable for simpler personal sites.
