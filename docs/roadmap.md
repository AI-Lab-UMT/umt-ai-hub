# Roadmap

Update this file at the end of every work session: move finished tasks, add new ones.

## Phases
**Phase 0: Foundation (done)**
- Repository in the AI-Lab-UMT organization, Astro skeleton, automatic deployment
- Conventions: language policy, unit template, contribution workflow
- Project docs: vision, design system, site map, roadmap, decision records

**Phase 1: Site v1 (done, 2026-12-02)**
- Design tokens and fonts; shared header (compact menu on phones) and footer
- Home page: hero with the need chooser and hand of cards, about, program grid, method, organizations
- Programs content collection and the five program pages, with header photos
- Organizations page with the plan builder; custom 404; share previews
- Albanian language pass on every public page

**Phase 2: First content and pilot (in progress)**
- Learning materials platform: overview and unit pages, unit components (done, see ADR 0005)
- Bazat e AI: units 02 to 06, final task, glossary page, after-training page (units 02 to 06
  done; final task next)
- Language pass on unit 01, then on each new unit
- Pilot with UMT staff; revise from feedback
- AI për Mësuesit materials, reviewed by practicing teachers

**Phase 3: Launch**
- `ai.umt.edu.al` domain, Microsoft Forms for interest and meetings
- Real training photos from the pilot, first quotes and numbers
- First paid cohort

**Phase 4: Growth**
- Profesionet e Zyrës, Ekipet Teknike and AI për Drejtuesit materials
- Trainer kits (private repository), certificate verification page
- Later ideas: a mascot for the unit callouts, an assistant that answers only from the materials

## Current status
- **Date:** 2026-12-08
- **Phase:** 1 complete; phase 2 in progress. Bazat e AI units 01 to 06 are written; the
  final task is next. Units are now tutorials (decision 0006): AI për Mësuesit has its plan,
  an idea map and unit 01, the reference tutorial unit; units 02 to 12 and the final task are
  still to be written. Bazat e AI keeps the seven-step model until it migrates.
- **Live:** https://ai-lab-umt.github.io/umt-ai-hub/

## Next tasks (phase 2)
- [ ] Migrate Bazat e AI units 01 to 06 to the tutorial model, together with their language pass
      (numbered line list, options, curriculum lead chooses), one unit at a time; then remove
      the legacy layout (`UnitLayout`, `Step`, `Quiz`)
- [ ] Add a Në punën tuaj note to Bazat e AI units 01 to 03 during their migration
- [ ] A "Prompt-et" page per program, with every prompt of its units (the unit 01 margin note
      promises it)
- [ ] The idea map for Bazat e AI
- [ ] Stage reviews: a short quiz at the end of Kuptoni, Përdorni and Kontrolloni, drawing on
      questions from all units of the stage.
- [ ] Final task page ("Detyra përfundimtare"), next after units 01 to 06
- [ ] Glossary page (`/materiale/fjalorth/`) from `docs/curriculum/fjalorth-ai.md`
- [ ] After-training page ("Pas trajnimit"): three small tasks over two weeks
- [ ] Add the Microsoft Forms links in `src/lib/site.ts` once the forms exist
- [ ] Home page team block "Kush e zhvillon": waits for the names and for everyone's consent
- [ ] Remove the `css-what` and `css-select` overrides from `package.json` once Astro's svgo depends
      on fixed versions (after each Astro update, remove them, run `npm install` and `npm audit`)
- [ ] AI për Mësuesit units 02 to 12 and the final task as tutorial units, by the teaching
      assistant, modelled on unit 01
      (`docs/curriculum/programs/ai-per-mesuesit.md`, `CONTRIBUTING.md`)
- [ ] AI për Profesionet e Zyrës, pilot scope (`docs/curriculum/programs/profesionet-e-zyres.md`):
      units 01 (with the `WeekMap` component), 02 and 04 to 09, modelled on unit 03
- [ ] Language pass on AI për Profesionet e Zyrës unit 03
- [ ] Language pass on AI për Mësuesit unit 02
- [ ] Language pass on AI për Mësuesit unit 03
- [ ] Language pass on AI për Mësuesit unit 04
- [ ] Language pass on AI për Mësuesit unit 05
- [ ] Language pass on AI për Mësuesit unit 06
- [ ] Language pass on AI për Mësuesit unit 07
- [ ] Language pass on AI për Mësuesit unit 08
- [ ] Language pass on AI për Mësuesit unit 09
- [ ] Language pass on AI për Mësuesit unit 10
- [ ] Language pass on AI për Mësuesit unit 11
- [ ] Language pass on AI për Mësuesit unit 12
- [ ] Language pass on AI për Mësuesit the final task

## Later (phase 2 of the office program)
- [ ] AI për Profesionet e Zyrës: the automation units (a saved assistant, automation with an
      approval step) as an advanced module, and the name "Agjentë" with them

## Done (phases 1 and 2)
- [x] Tokens, fonts, header, footer
- [x] Home page sections
- [x] Programs collection and the program page template
- [x] Organizations page, 404, Albanian Starlight strings, share previews, link check
- [x] Language pass on all public pages
- [x] Materials MVP: `/materiale/`, Bazat e AI overview, unit 01 with three visuals,
      exercise, quiz, rule card and per-browser progress
- [x] "Materialet" in the main menu, the phone menu and the footer (2026-12-03)
- [x] Program page linked to its materials: unit chips per stage, materials actions, and
      "Shikoni materialet" in the facts bar (programs with materials only) (2026-12-03)
- [x] FAQ redesigned as a panel with question cards, icons per question and smooth opening
      (2026-12-03)
- [x] Bazat e AI unit 02 "Ku ndihmon, ku gabon" from the approved outline, with three new
      components: AnswerLayers, TaskSorter, TaskMap (2026-12-03)
- [x] Bazat e AI unit 03 "Prompt-i i mirë" from the approved outline, with five new
      components: PromptLayers, ContextBox, Conversation, PromptLibrary, PromptBuilder
      (2026-12-03)
- [x] Bazat e AI unit 04 "AI me dokumentet tuaja" from the approved outline, with SourceMatch,
      QuoteCheck, TextLink and the "Në punën tuaj" callout; sample regulation page and a
      resource card on the overview (2026-12-03)
- [x] Bazat e AI unit 05 "Si kontrollohet një përgjigje" (the key unit) from the approved
      outline, with CheckRoutine, CheckLevels, ErrorHunt and ChecklistCard; the key unit's
      header carries "Hapi më i rëndësishëm" (2026-12-03)
- [x] Bazat e AI unit 06 "Të dhënat" from the approved outline, with DataKinds and
      RedactDemo; TaskSorter `data` tone, Chat `questionMarks`, ChecklistCard `note`.
      All six units are written (2026-12-03)
- [x] Contributor setup: README, CONTRIBUTING, unit prompt template, program skeleton, issue
      and pull request templates, link check script and "Build check" workflow (2026-12-08)
- [x] AI për Mësuesit skeleton filled by the curriculum lead; stage 2 renamed to Krijoni
      (2026-12-08)
- [x] AI për Mësuesit plan added to `src/data/materials.ts`: overview and program page show the
      12 units and the final task as "Së shpejti"; overview headings and resources moved into
      program data (2026-12-08)
- [x] AI për Mësuesit unit 01 "Plani i një ore mësimi" written (the reference unit), with the
      program rules (six steps, no quiz) and CompareColumns; six-step units, line breaks in
      Chat and PromptLayers, several notes lines and a caption in ErrorHunt (2026-12-08)
- [x] Tutorial unit model (decision 0006): tutorial layout and components, AI për Mësuesit
      unit 01 rewritten as a tutorial (45 minutes), the idea map on the AI për Mësuesit
      overview, the home page method in six sections, and the curriculum docs (2026-12-08)
- [x] Home page v3: need chooser in the hero, hero cards with a colour band, calmer "Çfarë
      është" section, 3×2 program grid with outcomes and an organizations card, Metoda and
      organizations band refinements, one primary and one secondary button style (2026-12-14)
- [x] Core prompts: marked in the units, one prompts page by task for Bazat e AI (8) and AI për
      Mësuesit (12), linked from units, overview, header and program page (2026-12-15)
- [x] Program page v2: white header with a framed photo, facts bar with one action, path strip,
      aligned learning path, contact card and small program cards (2026-12-15)
- [x] Cleanup before the pilot: Starlight and its placeholder pages removed, temporary tab icon,
      photos from about 16 MB to 0.7 MB, the faint U shapes removed except in the footer, lighter
      organizations FAQ and closing band, 44px touch targets in the units (2026-12-15)
- [x] The AI Hub mark in the headers and as the tab icon, lighter program cards on the home page,
      and an interactive Metoda with previews from Bazat e AI unit 03 (2026-12-15)
- [x] Office program set to its pilot scope: program document, the name AI për Profesionet e
      Zyrës, Bazat + 2 days, and a new program page text (2026-12-15)
- [x] Office program exercise folder: 23 fictional documents of Rivergate sh.p.k. and a readme, as
      one zip (2026-12-15)
- [x] AI për Profesionet e Zyrës unit 03 "Nga dokumenti te tabela", the reference unit, with
      DocToTable, RoleTabs, DataTable, Triad, Drawing and a table mode in ErrorHunt; the program
      is on `/materiale/` with its plan and its prompts page (2026-12-15)

## Open questions
- Subdomain approval and DNS records from UMT IT (`ai.umt.edu.al`)
- Pilot date and participants (UMT staff)
- Photo session at the pilot for real training photos
- Private repository for trainer guides
- Content license for public materials
- Pricing, invoicing and the UMT unit that issues certificates
