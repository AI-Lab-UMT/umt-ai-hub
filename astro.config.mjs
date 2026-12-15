// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ai-lab-umt.github.io',
  base: '/umt-ai-hub',
  // MDX for the learning units (src/content/units/), and the sitemap for search engines.
  integrations: [mdx(), sitemap()],
  // Pages load in the background when a link is hovered or focused, so they open faster.
  prefetch: { prefetchAll: true },
});
