# 0006: Units as tutorials

- **Status:** accepted
- **Date:** 2026-12-08
- **Changes:** the seven-step unit model of 0005 (it stays for Bazat e AI until it migrates)

## Context
The seven-step units (Pse ka rëndësi, Ideja kryesore, Demonstrim, Ushtrim, Kontrolloni,
Si ta përdorni, Ku gabon) were built as companions to a class: short paragraphs between
interactive visuals, with the trainer doing the explaining. Read alone, after the training or
by someone who missed it, they leave gaps: the visuals show what happens, but the reason is
left to the room. The participants are teachers and office staff who will open a unit again
weeks later, on their own, when a real task comes up.

Good technical tutorials (3Blue1Brown, Andrew Ng's courses) work for a reader alone: the
explanation is real prose and carries the weight, one complete worked example is shown and
annotated, figures are numbered and say what to notice, and side remarks sit in the margin.

## Decision
New units are short tutorials that a person can read alone; in the training we go through them
together. AI për Mësuesit is the first program in this model, with unit 01 as the reference
unit. Bazat e AI keeps the seven steps for now and migrates later, unit by unit, together with
its language pass.

**The spine** (the labels can change when a topic needs it; these are the defaults):
1. **Situata:** a real work moment, short, where AI helps or goes wrong.
2. **Pse ndodh:** the explanation, in real prose, with the key figure.
3. **Shembull i plotë:** one complete prompt and its complete result, annotated.
4. **Provojeni:** practice that works for someone alone; pair work in class is a margin note.
5. **Kontrolloni:** a practical check of an AI output (an error hunt and/or a checklist).
   No quiz. Always the key section ("Hapi më i rëndësishëm").
6. **Merrni me vete:** the rule, the three-line summary, ready prompts, where AI goes wrong
   and "Në punën tuaj".

**Writing rules:**
- The explanation carries the weight; visuals support it.
- Section titles are full sentences.
- Figures are numbered ("Figura 1.") with a caption that says what to notice.
- Margin notes instead of boxes: asides, links to earlier units, classroom tips, data warnings.
- One strong "Kujdes" callout per unit.
- The readers' own vocabulary (for teachers: rezultati i të nxënit, programi i lëndës, …).
- Every unit opens with "Në fund të njësisë do të dini:" (three outcomes), reading time,
  practice time and what you need, and ends with a three-line summary and the next unit.
- **Key figure:** every unit has at least one figure that connects its ideas. Its form can
  differ (a flow, a comparison, a map); the unit's notes in the program skeleton name it
  before the unit is written.

**How it is built:** `model: tutorial` in the unit's frontmatter selects
`src/layouts/TutorialLayout.astro` (sections in the sidebar, an opener, a reading column of
about 680px with a 240px margin column, no right rail). Units are written with `Section`,
`Row` + `Note`, `Figure`, `PlanTable`, `FlowDiagram`, `AnnotatedPrompt`, `CopyPrompt`,
`PromptList` and `Summary`, and reuse `CompareColumns`, `ErrorHunt`, `ChecklistCard`,
`RuleCard` (rule only) and `Callout`. Details: `docs/curriculum/shablloni-i-njesise.md` and
`docs/design-system.md`.

## Consequences
- Units work after the training, for a reader alone, and still work in class.
- The interactive visuals stay, but fewer per unit; each one has to earn its place next to the
  text.
- Two layouts live side by side until Bazat e AI migrates; the legacy layout
  (`UnitLayout.astro`, `Step`, `Quiz`) is removed after that.
- The home page method shows the six sections of the tutorial model.
- Writing takes longer per unit: the prose has to explain, not just connect visuals.
