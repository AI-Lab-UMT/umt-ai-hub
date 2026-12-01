import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

/**
 * Programs: one Markdown file per program in src/content/programs/.
 * The file name is the program's URL slug (e.g. bazat-e-ai.md -> /programet/bazat-e-ai/).
 * See docs/site-map.md for the meaning of each field.
 */
const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    order: z.number().int(),
    handPosition: z.number().int().min(0).max(4),
    name: z.string(),
    short: z.string(),
    outcome: z.string(),
    cardMeta: z.string(),
    audience: z.string(),
    format: z.enum(['in-person']),
    duration: z.string(),
    groupSize: z.string(),
    certificate: z.string(),
    language: z.string().default('Shqip'),
    nextCohort: z.string(),
    requiresBasics: z.boolean(),
    emblem: z.enum(['bazat', 'mesuesit', 'zyra', 'teknike', 'drejtuesit']),
    color: z.object({
      surface: z.string(),
      secondaryText: z.string(),
      dark: z.boolean().default(false),
    }),
    profileChip: z.string(),
  }),
});

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  programs,
};
