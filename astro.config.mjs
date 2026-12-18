// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The GitHub Pages custom domain, set in the repository settings (no CNAME file).
  site: 'https://ai.umt.edu.al',
  // MDX for the learning units (src/content/units/), and the sitemap for search engines.
  integrations: [mdx(), sitemap()],
  // Pages load in the background when a link is hovered or focused, so they open faster.
  prefetch: { prefetchAll: true },
});
