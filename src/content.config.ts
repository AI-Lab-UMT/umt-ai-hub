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
    /** Home page program card: a one- or two-word audience next to the users icon. */
    audienceShort: z.string().optional(),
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
      /** CSS object-position of the header photo. The photos have empty space on their left. */
      photoPosition: z.string().default('74% 50%'),
      outcomes: z.array(z.string()).length(3),
      /** Path strip: where the program sits on the path. The first sentence shows in bold. */
      pathNote: z.string().optional(),
      ticket: z.object({ duration: z.string(), certificate: z.string() }),
      audience: z.object({
        heading: z.string(),
        text: z.string(),
        // Each tile: who, an icon and one short line on where AI helps them.
        tiles: z.array(z.object({ label: z.string(), icon, text: z.string() })).length(4),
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
      // Each question can name an icon for its card (default: chat).
      faq: z.array(z.object({ q: z.string(), a: z.string(), icon: icon.default('chat') })).min(2),
    }),
  }),
});

/**
 * Learning units: one MDX file per unit in src/content/units/<program>/<slug>.mdx.
 * The unit's place in its program (title, idea, stage, order) comes from
 * src/data/materials.ts; the frontmatter holds what only the unit page needs.
 * Two models (docs/curriculum/shablloni-i-njesise.md):
 * - tutorial (`model: tutorial`, the standard): six sections in a reading column with margin
 *   notes; needs sections, outcomes, summary, readMinutes, practiceMinutes and needs.
 * - legacy seven steps (Bazat e AI until it migrates): needs stepMinutes.
 */
const section = z.object({
  /** Anchor id, used by <Section id="..."> in the MDX. */
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** Short label shown as "1 · SITUATA" and in the sidebar. */
  label: z.string(),
  minutes: z.number(),
});

const units = defineCollection({
  // id = "<program>/<slug>" from the file path, so two programs can share a slug (both final tasks).
  loader: glob({ pattern: '**/*.mdx', base: './src/content/units', generateId: ({ entry }) => entry.replace(/\.mdx$/, '') }),
  schema: z
    .object({
      program: z.string(),
      slug: z.string(),
      /** What the participant makes in this unit. */
      makes: z.string(),
      /** The big idea: the unit header (legacy) or the dek under the title (tutorial). */
      headline: z.string().optional(),
      description: z.string(),
      /** Legacy model: minutes per method step, seven numbers, for "time left" in the right rail. */
      stepMinutes: z.array(z.number()).length(7).optional(),
      /**
       * "tutorial" for the tutorial model; leave out for the legacy seven steps.
       * (Not called `layout`: Astro reserves that frontmatter key in MDX for a layout file.)
       */
      model: z.literal('tutorial').optional(),
      /** Tutorial: the sections in order (sidebar, labels, anchors). */
      sections: z.array(section).min(3).optional(),
      /** Tutorial: "Në fund të njësisë do të dini:", exactly three outcomes. */
      outcomes: z.array(z.string()).length(3).optional(),
      /** Tutorial: the three-line summary in "Merrni me vete". */
      summary: z.array(z.string()).length(3).optional(),
      readMinutes: z.number().optional(),
      practiceMinutes: z.number().optional(),
      /** Tutorial: "Ju duhet: …" in the opener. */
      needs: z.string().optional(),
      /** Tutorial: optional margin note next to the opener (for example what the unit builds on). */
      openerNote: z.string().optional(),
    })
    .superRefine((d, ctx) => {
      const need = (ok: unknown, field: string) =>
        !ok && ctx.addIssue({ code: 'custom', path: [field], message: `${field} is required for this unit model` });
      if (d.model === 'tutorial') {
        for (const f of ['sections', 'outcomes', 'summary', 'readMinutes', 'practiceMinutes', 'needs'] as const) need(d[f] !== undefined, f);
      } else {
        need(d.stepMinutes, 'stepMinutes');
      }
    }),
});

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  // Albanian labels for the Starlight interface (src/content/i18n/sq.json).
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  programs,
  units,
};
