import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { ICON_NAMES } from './lib/icons';

/**
 * Programs: one Markdown file per program in src/content/programs/.
 * The file name is the program's URL slug (e.g. bazat-e-ai.md -> /programet/bazat-e-ai/).
 * The header photo is public/images/programs/<slug>.jpeg. Until it exists, a tinted
 * placeholder is shown. See docs/site-map.md for the meaning of each field.
 */
const icon = z.enum(ICON_NAMES);

const takeaway = z.discriminatedUnion('type', [
  // Monospace card, like a saved prompt.
  z.object({ type: z.literal('prompt'), caption: z.string(), label: z.string(), lines: z.array(z.string()).min(1).max(4) }),
  // Checklist with ticked and open items.
  z.object({
    type: z.literal('checklist'),
    caption: z.string(),
    label: z.string(),
    items: z.array(z.object({ text: z.string(), done: z.boolean().default(false) })).min(2).max(4),
  }),
  // Allowed and forbidden items under a shield.
  z.object({ type: z.literal('rules'), caption: z.string(), label: z.string(), allow: z.array(z.string()).min(1), deny: z.array(z.string()).min(1) }),
  // Small flow of steps; the last step is the human one.
  z.object({ type: z.literal('flow'), caption: z.string(), label: z.string(), steps: z.array(z.string()).min(3).max(4) }),
  // Phased plan with day markers.
  z.object({
    type: z.literal('plan'),
    caption: z.string(),
    label: z.string(),
    phases: z.array(z.object({ day: z.string(), text: z.string() })).min(2).max(3),
  }),
  // UMT certificate with brass seal.
  z.object({ type: z.literal('certificate'), caption: z.string() }),
]);

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    // Home page (cards and hand of cards)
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
      // Program page: accent for checks, progress line and the key step.
      accent: z.string(),
      // Program page: pale tint for the learning path section.
      pale: z.string(),
    }),
    profileChip: z.string(),

    // Program page
    page: z.object({
      eyebrow: z.string(),
      photoAlt: z.string(),
      outcomes: z.array(z.string()).length(3),
      ticket: z.object({ duration: z.string(), certificate: z.string() }),
      audience: z.object({
        heading: z.string(),
        text: z.string(),
        // Each tile: who, an icon and one short line on where AI helps them.
        tiles: z.array(z.object({ label: z.string(), icon, text: z.string() })).length(4),
        note: z.string().optional(),
      }),
      path: z.object({
        heading: z.string(),
        text: z.string(),
        stages: z
          .array(z.object({ verb: z.string(), text: z.string(), icon, key: z.boolean().default(false) }))
          .length(4),
      }),
      takeaways: z.object({
        heading: z.string(),
        text: z.string(),
        items: z.array(takeaway).length(4),
      }),
      logistics: z.object({
        heading: z.string(),
        place: z.string(),
        time: z.string(),
        bring: z.string(),
        tools: z.string(),
      }),
      faq: z.array(z.object({ q: z.string(), a: z.string() })).min(2),
    }),
  }),
});

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Albanian labels for the Starlight interface (src/content/i18n/sq.json).
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  programs,
};
