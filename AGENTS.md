## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## UMT AI Hub conventions

- Public content (everything visitors see) is written in Albanian. Commits, branches, issues,
  pull requests, code comments and developer docs are in English.
- File and folder names: lowercase ASCII only (no ë or ç), hyphen-separated.
- Never use real personal data; all cases and characters are invented.
- The curriculum lead approves all content; agents draft, people decide.
- Deliver changes as small, reviewable commits; run `npm run build` before proposing them.

## Writing public text (Albanian)
Follow `docs/curriculum/udhezues-stili.md`. The short version:
- Simple, natural, professional Albanian. Avoid generic "AI-sounding" phrasing: slogans in
  threes, "not X but Y" contrasts, colon lists, translated phrases ("mbi punën", "dilni me").
- Address the reader as "ju". English only for terms people already use in English: AI, prompt.
- No em dashes. The university is always "Universiteti Metropolitan Tirana".
- Format of the trainings: "Prani fizike" (never "Fizikisht", "Ballë për ballë", "Në klasë" or "On site").
- In the curriculum lead's own sessions, propose new text as two or three options and let the
  curriculum lead choose. Contributors drafting units write one version; the curriculum lead
  polishes it later in the language pass.

## Learning materials
- Pages: `/materiale/` (list), `/materiale/<program>/` (overview), `/materiale/<program>/<unit>/`.
- The plan of every program (unit order, titles, one-line ideas) is in `src/data/materials.ts`.
  A planned unit without a page shows as "Së shpejti". The stages come from the program page
  (`page.path.stages`); a unit's `stage` is the ASCII slug of a stage verb, e.g. `perdorni`.
- Each unit is one MDX file: `src/content/units/<program>/<slug>.mdx`. Units are tutorials
  (`model: tutorial`, decision `docs/decisions/0006-tutorial-units.md`). The reference unit is
  AI për Mësuesit unit 01 (`src/content/units/ai-per-mesuesit/plani-i-ores-mesimore.mdx`), as in
  `docs/curriculum/prompt-per-njesine.md`.
- Every unit follows the tutorial spine of `docs/curriculum/shablloni-i-njesise.md`: six
  `<Section id="..." title="...">` sections (Situata, Pse ndodh, Shembull i plotë, Provojeni,
  Kontrolloni, Merrni me vete), numbered figures with captions, margin notes, one key figure,
  one "Kujdes", no quiz. Bazat e AI keeps the legacy seven `<Step>` sections until it migrates.
  Build units only from the components in `src/components/unit/`; propose a new component
  before inventing ad-hoc HTML.
- Progress is stored per browser in localStorage (`src/scripts/progress.ts`); no accounts.
- Trainer guides and answer keys do not go in this repository.

## Contributors
- Units are built on branches (`unit/<program>-<nn>-<slug>`) from an up-to-date `main`, one pull
  request per unit, after a short "New unit" issue. Never push to `main`.
- Shared components, other units and design tokens are not changed without asking; new components
  are allowed when nothing existing fits, and are listed in the pull request with screenshots.
- The curriculum lead reviews structure and merges; the language pass comes later.
  See `CONTRIBUTING.md` and the unit prompt `docs/curriculum/prompt-per-njesine.md`.

## Checks before proposing changes
1. `npm run build` passes.
2. Internal links work (all links go through `url()` from `src/lib/url.ts`).
3. Look at the changed page at desktop width and at about 390px wide.
4. Motion respects `prefers-reduced-motion`, and the page still makes sense without JavaScript.

## Read first
Before changing anything, read `docs/README.md` and follow its reading order.
The design is locked: follow `docs/design-system.md` and do not introduce new colors, fonts or
visual styles without a decision record.
