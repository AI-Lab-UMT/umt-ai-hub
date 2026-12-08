# 0005: Learning materials as custom pages

- **Status:** accepted
- **Date:** 2026-12-02
- **Supersedes:** the "units in Starlight" part of 0001
- **Changed by:** 0006 (units as tutorials; the seven steps below stay for Bazat e AI until it migrates)

## Context
The units are the core of the Hub and carry its quality standard. The approved design
(canvas boards "Materialet · Bazat e AI" and "Njësia 01") needs: a program sidebar grouped by
stage, a unit header with the big idea, the seven method steps lit in a right-hand rail while
reading, interactive visuals in the style of 3Blue1Brown, scenario quizzes, and progress
without accounts. Starlight's layout could only reach this through many component overrides.

## Decision
- The materials are custom Astro pages under `/materiale/`, using the site's own design system.
- Units are MDX files in a `units` content collection; the program plan (order, titles,
  stages) lives in `src/data/materials.ts`.
- Units are built only from shared components in `src/components/unit/`: `Step`, `Chat`,
  `Callout`, `TextLink`, `NextWordDemo`, `ThreeAnswers`, `SearchVsAi`, `AnswerLayers`,
  `TaskSorter`, `PromptLayers`, `ContextBox`, `Conversation`, `SourceMatch`, `QuoteCheck`,
  `CheckRoutine`, `CheckLevels`, `ErrorHunt`, `DataKinds`, `RedactDemo`, `Exercise`, `TaskMap`, `PromptBuilder`, `Quiz`,
  `RuleCard`, `ChecklistCard`, `PromptLibrary`, `Risks`. New visuals become new components,
  reviewed through the approved written outline of the unit; the design canvas is used for a
  new kind of page or a large new pattern.
- Visuals are SVG and HTML drawn in code, with prepared example data. No AI model runs in the
  page, so there is no running cost and no risk of a demo misbehaving in class.
- Progress is kept per browser in localStorage. No accounts and no personal data are stored.
- Materials are public. Trainer guides and exercise files go to a private repository.

## Consequences
- Full control over the layout and a consistent look with the rest of the site.
- Starlight is no longer needed for the materials; its placeholder pages can be removed,
  together with the integration once nothing else uses it.
- Site search is not available yet; it can be added later (for example with Pagefind).
- Progress does not follow a person across devices; acceptable for in-class use.
