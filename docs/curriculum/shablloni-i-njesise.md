# Unit template

Units are short tutorials that a person can read alone; in the training we go through them
together (decision [0006](../decisions/0006-tutorial-units.md)). This is the standard for every
new unit. The reference unit is **AI për Mësuesit unit 01**
(`src/content/units/ai-per-mesuesit/plani-i-ores-mesimore.mdx`).
Bazat e AI still uses the legacy seven-step model (end of this page) until it migrates.
A program's skeleton (`docs/curriculum/programs/<program>.md`, "Program notes") can add rules.

## The spine
Six sections, in this order. The labels can change when a topic needs it; these are the
defaults. Each section title is a full sentence.

| # | Section (label on the site) | What it does | Usual components |
|---|---|---|---|
| 1 | Situata | A real work moment from the running example, short, where AI helps or goes wrong | prose, a `Figure` with the AI output (`PlanTable`, or another output) |
| 2 | Pse ndodh | The explanation, in real prose, with the key figure; sub-headings (`###`) where it helps | `Row` + `Note`, the key `Figure` (`FlowDiagram`, `CompareColumns`, …), the unit's one `Callout type="kujdes"` |
| 3 | Shembull i plotë | One complete prompt and its complete result, annotated | `AnnotatedPrompt`, a `Figure` with the result, `Row` + `Note` |
| 4 | Provojeni | Practice that works for someone alone; the data warning and pair work in class are margin notes | a Markdown numbered list in a `Row`, `CopyPrompt` with the model |
| 5 | Kontrolloni | A practical check of an AI output; no quiz. Always the key section ("Hapi më i rëndësishëm", shown automatically for the id `kontrolloni`) | `ErrorHunt` in a `Figure`, `ChecklistCard` |
| 6 | Merrni me vete | The rule, the summary, ready prompts, where AI goes wrong, "Në punën tuaj" | `RuleCard` (eyebrow "Rregulli", rule only), `### Përmbledhje` + `Summary`, `PromptList`, a prose paragraph for the risks, `Note` for "Në punën tuaj" |

## The page around the sections
`TutorialLayout` builds these from the frontmatter; the unit doesn't write them:
- the opener: "<PROGRAM> · NJËSIA NN · <STAGE>", the title (from `src/data/materials.ts`),
  the `headline` as a dek, "≈ N min lexim · ≈ N min praktikë · Ju duhet: …",
  "Në fund të njësisë do të dini:" with the three `outcomes`, and the optional `openerNote`
  in the margin (for example what the unit builds on);
- the sidebar: a back link to the program, "Në këtë njësi" with the `sections`, lit while
  reading, "Njësia NN nga N";
- the end: "E përfundova këtë njësi" (progress in this browser) and the previous and next units.

## Frontmatter
```yaml
---
program: ai-per-mesuesit
slug: plani-i-ores-mesimore
model: tutorial            # selects the tutorial layout (Astro reserves `layout` in MDX)
makes: Skeletin për orën tuaj të radhës
headline: AI e harton planin në një minutë. Programin tuaj nuk e ka parë.
description: "One sentence for search results and sharing."
readMinutes: 25
practiceMinutes: 20        # read + practice = the unit's minutes in materials.ts
needs: programi i lëndës suaj
openerNote: "Optional margin note next to the opener."
sections:                  # ids are used by <Section id="...">; minutes add up to the unit
  - { id: situata, label: Situata, minutes: 3 }
  - { id: pse, label: Pse ndodh, minutes: 9 }
  - { id: shembull, label: Shembull i plotë, minutes: 8 }
  - { id: provojeni, label: Provojeni, minutes: 12 }
  - { id: kontrolloni, label: Kontrolloni, minutes: 8 }
  - { id: merrni, label: Merrni me vete, minutes: 5 }
outcomes: [three lines, each finishing "Në fund të njësisë do të dini:"]
summary: [three lines, shown by <Summary /> in "Merrni me vete"]
---
```

## Writing rules
- The explanation carries the weight; visuals support it. If a paragraph only introduces a
  visual, the visual is probably doing the explaining: write the explanation.
- One big idea per unit, and one **key figure** that connects it (a flow, a comparison, a map).
  The unit's notes in the program skeleton name the key figure idea before writing.
- Figures are numbered in order in the MDX (`<Figure n={1} caption="...">`). The caption starts
  with "Figura N." (added by the component) and says what to notice, not what the figure is.
- Margin notes (`Note` inside a `Row`) instead of boxes: links to earlier units, classroom tips,
  data warnings, "Në punën tuaj". One or two sentences each.
- One strong `Callout type="kujdes"` per unit; no other callouts.
- One complete worked example, shown in full: the whole prompt and the whole result.
- Practice works for someone alone, with their own work.
- The check is practical (find what's wrong in an AI output), never a quiz.
- Use the readers' own vocabulary (the program notes list it).
- Example data is invented and realistic for Albanian workplaces and schools. No real people,
  schools, companies or personal data.
- Facts about AI must stay true for any AI tool; name a product only where the program notes
  allow it.
- Follow `udhezues-stili.md` ("Tutorial voice") and the terms in `fjalorth-ai.md`.

## Tutorial components
In `src/components/unit/`; the look is in `docs/design-system.md`.
- `Section`: one section; `id` and the sentence `title`. Number and label come from `sections`.
- `Row` + `Note`: text with a margin note (`<Note slot="note">`); on phones the note falls under
  the text. Plain paragraphs go straight in the `Section`.
- `Figure`: a numbered figure across the text and margin columns, with its caption.
- `PlanTable`: an AI output as a labelled table (sky frame), with a highlighted row or phrase.
- `FlowDiagram`: lanes of nodes joined by arrows; tones per lane or node (navy = yours,
  sky = AI, muted = the weaker path). Read as ordered lists without JavaScript.
- `AnnotatedPrompt`: a complete prompt with numbered markers and the matching notes in the margin.
- `CopyPrompt`: a prompt to copy, with every [ ... ] highlighted and a "Kopjoni" button.
  A prompt can be marked as a core prompt of the program, here or in `PromptList`
  (see "Core prompts" in [prompt-per-njesine.md](prompt-per-njesine.md)).
- `PromptList`: ready prompts as quiet rows; "Shikoni dhe kopjoni" opens the full prompt.
- `Summary`: the three summary lines from the frontmatter.
- `Drawing`: a hand-made SVG from `src/assets/units/<program>/<unit>/`, imported with `?raw` and
  rendered inline; `wide` when its text is small, so it stays readable on phones.
- `Triad`: three ideas side by side, each with a small drawing, a title and one line.
- `DocToTable`: the same documents as a table twice (without and with rules), with a switch and
  the source of every mistake. `DataTable` is the plain table it is made of.
- `RoleTabs`: "Në rolin tuaj", one tab per role with a visual (`RoleVisual`, `MailSnippets`), the
  situation and a prompt. Every unit of the office program has one.
- `DownloadLink`: a button for a file, for example an exercise folder.
- `ErrorHunt` also takes a `table`, when the AI output to check is a table.
- Reused: `CompareColumns` (two columns; a struck column and bold verbs for "doesn't show /
  shows"), `ErrorHunt`, `ChecklistCard`, `RuleCard` without text and prompt, `Callout`.

When several components show the same content (for example the plan in a figure and in the
`ErrorHunt`), define it once as an `export const` in the unit's MDX and pass it to each.

Exercises that need a document use an invented sample document page
(`src/data/sample-documents.ts`), never a real internal document.

## Before writing a unit
Write a one-page outline with the points below. Contributors put it in the "New unit" issue,
for the record (see `CONTRIBUTING.md`), then build the unit with `prompt-per-njesine.md`.

1. The big idea, in one sentence, and the three outcomes.
2. The misconception it corrects (for example "AI knows the subject program").
3. The running-example moment (what the program's running-example person does, and what goes
   wrong or right): section 1.
4. The explanation in a few sentences, and the key figure: what it connects and its form.
5. The complete worked example: the prompt and the result.
6. The practice, and what the participant makes.
7. The check: the AI output with its errors (and the one that looks wrong but isn't), and the
   checklist questions.

## Legacy: the seven-step model (Bazat e AI only, until it migrates)
Bazat e AI units use `stepMinutes` (seven numbers), `UnitLayout.astro` and seven
`<Step n={1..7} title="...">` sections, with a two-question `Quiz` in step 5. Don't start new
units in this model.

| # | Step (on the site) | What it does | Usual components |
|---|---|---|---|
| 1 | Pse ka rëndësi | A real situation from the running example where the misconception causes a problem | `Chat` (question, AI answer, the person's check) |
| 2 | Ideja kryesore | The one big idea, shown visually | an interactive visual (for example `NextWordDemo`, `AnswerLayers`, `PromptLayers` or `SourceMatch`) or a static diagram (`CheckRoutine`, `CheckLevels`, `DataKinds`), `Callout` |
| 3 | Demonstrim | The idea at work, with the expected result | `ThreeAnswers`, `SearchVsAi`, `TaskSorter`, `ContextBox`, `Conversation`, `QuoteCheck`, `ErrorHunt`, `RedactDemo` or a new visual |
| 4 | Ushtrim | Hands-on work with the participant's own tasks | `Exercise` (minutes, mode, 3 to 5 steps, data warning), optionally a tool such as `TaskMap` or `PromptBuilder` |
| 5 | Kontrolloni | Two or three workplace questions with explanations (two from unit 03 on), at least one about checking AI output; the key step of the method | `Quiz` |
| 6 | Si ta përdorni në punën tuaj | The rule of the unit and a model the participant keeps | `RuleCard` (rule and a copyable prompt), optionally `ChecklistCard` or `PromptLibrary` under `###` sub-headings; from unit 04 on, a `Callout type="puna"` ("Në punën tuaj") with one or two other workplaces |
| 7 | Ku gabon | Where AI fails for this topic and what to avoid | `Risks` |

Legacy components and what they show:
- `NextWordDemo`: how AI picks the next word, step by step (unit 01).
- `AnswerLayers`: one AI answer in two views, "Forma" and "Faktet"; each fact is marked as
  coming from the person's notes or added by AI (unit 02).
- `TaskSorter`: task cards sorted into groups, one answer per card, with an explanation
  (unit 02).
- `TaskMap`: the participant's own tasks in groups, copied as text and kept in this browser
  only (unit 02).
- `PromptLayers`: a prompt that grows piece by piece (context, task, format, example) and
  the AI answer that changes with it (unit 03).
- `ContextBox`: what the AI sees in a conversation and what it does not (unit 03).
- `Conversation`: a conversation of several turns, shown one at a time (unit 03).
- `PromptBuilder`: the participant builds a prompt from four parts and copies it (unit 03).
- `PromptLibrary`: ready-made prompts to copy (unit 03).
- `SourceMatch`: each sentence of an AI answer matched to its passage in a document, or
  marked as not in the document (unit 04).
- `QuoteCheck`: the three steps for checking a quote, with a document snippet (unit 04).
- `TextLink`: a standalone link to another page, for example a sample document (unit 04).
- `CheckRoutine`: the four check questions as a numbered diagram (unit 05).
- `CheckLevels`: how deep to check, in three levels from light to strong (unit 05).
- `ErrorHunt`: find the errors in an AI text against the source notes, then see every
  sentence explained (unit 05).
- `ChecklistCard`: a checklist on one card to print or copy, with levels (unit 05) or a
  closing note (unit 06).
- `DataKinds`: three kinds of information and what to do with each (unit 06).
- `RedactDemo`: a request before and after removing personal data, then the answer
  (unit 06).
- `TaskSorter` also has a `data` group tone, and `Chat` can mark personal data in the
  question with `questionMarks` (unit 06).
- `Chat` and `PromptLayers` keep line breaks in an answer (for example a lesson plan).
