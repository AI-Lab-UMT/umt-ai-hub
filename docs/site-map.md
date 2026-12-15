# Site map and content model

URLs are shown relative to the site root. While the site runs on the temporary GitHub Pages
address, every URL is prefixed with `/umt-ai-hub`; on `ai.umt.edu.al` there is no prefix.
All links go through `url()` in `src/lib/url.ts`, so the prefix is handled in one place.
All slugs are lowercase ASCII with hyphens.

## Pages and URLs
| URL | Page | Source | Status |
|---|---|---|---|
| `/` | Home | `src/pages/index.astro` | live |
| `/programet/<slug>/` | Program page (five programs) | `src/pages/programet/[slug].astro` + programs collection | live |
| `/organizatat/` | For organizations | `src/pages/organizatat.astro` | live |
| `/materiale/` | Materials index: intro and facts, "Vazhdoni ku e latë" (with progress only), programs with materials and their path, "Së shpejti" programs, ready tools, closing band | `src/pages/materiale/index.astro` + `src/components/materials/{MaterialsProgramCard,ContinueStrip}.astro` + `src/lib/program-materials.ts` | live |
| `/materiale/<program>/` | Materials overview of a program | `src/pages/materiale/[program]/index.astro` | live (Bazat e AI, AI për Mësuesit) |
| `/materiale/<program>/<unit>/` | Unit page: tutorial (`TutorialLayout`) or legacy seven steps (`UnitLayout`) | `src/pages/materiale/[program]/[unit].astro` + units collection | live (Bazat e AI units 01 to 06, legacy; AI për Mësuesit unit 01, tutorial) |
| `/materiale/bazat-e-ai/rregullorja-shembull/` | Sample regulation for the unit 04 exercise (invented) | `src/pages/materiale/bazat-e-ai/rregullorja-shembull.astro` + `src/data/sample-documents.ts` | live |
| `/materiale/<program>/prompte/` | Core prompts of a program ("Prompt-et kryesore"), by task | `src/pages/materiale/<program>/prompte.astro` + `src/components/prompts/PromptsPage.astro` + `src/lib/prompts.ts` (read from the units) | live (Bazat e AI, AI për Mësuesit) |
| `/404` | Not found | `src/pages/404.astro` | live |
| `/materiale/fjalorth/` | Glossary | planned | phase 2 |
| `/materiale/<program>/pas-trajnimit/` | After-training tasks | planned | phase 2 |

There is no separate `/programet/` page: "Programet" links go to the programs section of the
home page (`/#programet`). Program slugs: `bazat-e-ai`, `ai-per-mesuesit`,
`profesionet-e-zyres`, `ekipet-teknike`, `ai-per-drejtuesit`.

The Starlight placeholder pages in `src/content/docs/` are no longer used and will be removed.

## Home page sections (in order)
1. Header
2. Hero: question with highlighter, the need chooser ("Dua të …", needs in
   `src/data/needs.ts`, each linking to a program page), a short line, hand of five program
   cards
3. About ("Çfarë është UMT AI Hub"): text and a rounded photo in two columns, the three proof
   points in one row
4. Programs ("Programet"): shared facts as pills, a 3×2 grid of whole-card links: the five
   program pages (outcomes and `audienceShort` from the program files) and the organizations
   page
5. Method ("Metoda"): the six sections of a tutorial unit as a horizontal timeline, and a
   link to a sample unit (AI për Mësuesit unit 01)
6. For organizations ("Për organizatat"): band with the meeting button, a link to the offer
   and three steps
7. Footer

## Program page sections (in order)
1. Header on white: breadcrumb, title, outcome, three outcome pills; the photo framed on the
   program's colour with its emblem. Under it the facts bar: duration, format, group,
   certificate, the next group and "Shprehni interesin"
2. Për kë është: heading and text, four audience tiles with one line each, and the path strip
   (where the program sits: after Bazat e AI, or on its own)
3. Çfarë do të mësoni: four stages on a line (the third, Kontrolloni, is the key step).
   For programs with materials: each stage lists its units from `src/data/materials.ts` as
   chips, matched by stage id (the final task sits under the last stage). A unit with a
   page links to it; an unwritten unit is a faded chip. When a regular unit (not the final
   task) is unwritten, one line under the stages says "Njësitë e zbehura vijnë së shpejti.". Below the stages: "Hapni materialet e programit" and
   "Provoni njësinë 01" (the first unit with a page)
4. Çfarë përfitoni: four drawn takeaway objects on a dotted desk;
   programs with core prompts add a link card to their prompts page
5. Si zhvillohet: four logistics tiles on a program-coloured panel
6. Pyetje të shpeshta: heading and contact card (email, interest, organizations) on the left,
   question cards (icon, number, question) on the right
7. Other programs: small cards with a colour band

## Organizations page sections (in order)
Header with an example plan card; plan builder with tabs (company, public institution,
school; data in `src/data/organization-plans.ts`); how it works (four steps); what is
included; the two certificate levels; FAQ; closing band.

## Content model: programs
One Markdown file per program in `src/content/programs/<slug>.md`. The home page, the hand of
cards and the program pages all read from these files. The schema is in
`src/content.config.ts`; the main groups are:

- Home page fields: `order`, `handPosition`, `name`, `short`, `outcome`, `cardMeta`,
  `audience`, `duration`, `groupSize`, `certificate`, `nextCohort`, `requiresBasics`,
  `emblem`, `color` (`surface`, `secondaryText`, `dark`, `accent`, `pale`).
- `page`: everything the program page needs: `eyebrow`, `photoAlt`,
  `photoPosition` (optional CSS object-position of the photo, default "74% 50%"), `outcomes`
  (3), `ticket`, `pathNote` (optional text of the path strip; its first sentence shows in
  bold), `audience` (heading, text, 4 tiles with `label`, `icon`, `text`),
  `path` (heading, text, 4 stages), `takeaways` (4 drawn objects), `logistics`, `faq`
  (each item: `q`, `a` and an optional `icon` from `src/lib/icons.ts`, default `chat`).

Header photos: `public/images/programs/<slug>.jpeg` (16:9). Without the file a tinted
placeholder is shown.

## Content model: learning materials
**Plan:** `src/data/materials.ts`, one entry per program: lead text, what you make,
the running example (Elira, an invented character), and the ordered list of units with
`number`, `slug`, `title`, `idea`, `stage`, `minutes`.

**Stages:** the materials use the four stages of the program page (`page.path.stages`), so
both always match. A stage's id is the ASCII slug of its verb ("Përdorni" → `perdorni`), and
each unit's `stage` must be one of these ids; otherwise the build fails (`src/lib/stages.ts`).

**Idea map:** optional `ideaMap` in a program's entry (eyebrow, heading, intro, hub, one spoke
per stage with a line and its units). The overview shows it between "Çfarë krijoni" and the
unit map; each spoke links to its stage band. Only AI për Mësuesit has one so far.

**Units:** one MDX file per unit in `src/content/units/<program>/<slug>.mdx`, in one of two
models (decision 0006, `docs/curriculum/shablloni-i-njesise.md`):

Tutorial units, the standard (`model: tutorial`, `TutorialLayout.astro`):

```yaml
---
program: ai-per-mesuesit
slug: plani-i-ores-mesimore
model: tutorial
makes: Skeletin për orën tuaj të radhës
headline: AI e harton planin në një minutë. Programin tuaj nuk e ka parë.
description: "Short description for search results and sharing."
readMinutes: 25
practiceMinutes: 20
needs: programi i lëndës suaj
openerNote: "Optional margin note next to the opener."
sections:
  - { id: situata, label: Situata, minutes: 3 }
  - ...
outcomes: [three lines]
summary: [three lines]
---
```

The body has one `<Section id="..." title="...">` per entry in `sections` (Situata, Pse ndodh,
Shembull i plotë, Provojeni, Kontrolloni, Merrni me vete), with numbered figures and margin notes.

Legacy units (Bazat e AI until it migrates, `UnitLayout.astro`):

```yaml
---
program: bazat-e-ai
slug: si-funksionon-ai
makes: Rregullin tuaj të parë për AI
headline: AI nuk e kërkon përgjigjen. E parashikon, fjalë pas fjale.
description: "Short description for search results and sharing."
stepMinutes: [5, 10, 8, 10, 7, 5, 5]
---
```

The body has seven `<Step n={1..7} title="...">` sections built from the components in
`src/components/unit/`.

**Sample documents:** invented documents for the exercises, in `src/data/sample-documents.ts`.
Each has its own page under the program's materials; the page and its "Kopjoni gjithë
tekstin" text are built from the same data. The overview's resources section links to them.
Unit slugs and sample document slugs share `/materiale/<program>/`, so they must not clash.

Trainer guides, answer keys and assessment cases are not part of this repository.
They will live in a separate private repository.
