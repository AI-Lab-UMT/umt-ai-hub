// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://ai-lab-umt.github.io',
  base: '/umt-ai-hub',
  integrations: [
    starlight({
      title: 'UMT AI Hub',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Shqip', lang: 'sq' },
      },
      customCss: ['./src/styles/custom.css'],
      sidebar: [
        {
          label: 'Bazat e AI',
          items: [{ autogenerate: { directory: 'bazat-e-ai' } }],
        },
        {
          label: 'AI për Mësuesit',
          items: [{ autogenerate: { directory: 'ai-per-mesuesit' } }],
        },
      ],
    }),
  ],
});
