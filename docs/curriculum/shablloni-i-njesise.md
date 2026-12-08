# Unit template

Every unit in every program follows these seven parts, in this order. The step names come
from `UNIT_STEPS` in `src/data/materials.ts` and appear on the site in Albanian.
Reference units: Bazat e AI units 02 to 06 (`src/content/units/bazat-e-ai/`), with unit 06
(`te-dhenat.mdx`) as the most complete example.
A program can change the template in its skeleton's "Program notes". AI për Mësuesit has six
steps (no quiz in step 5, and "Ku gabon" as a `Risks` list at the end of step 6); its reference
unit is unit 01 (`src/content/units/ai-per-mesuesit/plani-i-ores-mesimore.mdx`).

| # | Step (on the site) | What it does | Usual components |
|---|---|---|---|
| 1 | Pse ka rëndësi | A real situation from the running example where the misconception causes a problem | `Chat` (question, AI answer, the person's check) |
| 2 | Ideja kryesore | The one big idea, shown visually | an interactive visual (for example `NextWordDemo`, `AnswerLayers`, `PromptLayers` or `SourceMatch`) or a static diagram (`CheckRoutine`, `CheckLevels`, `DataKinds`), `Callout` |
| 3 | Demonstrim | The idea at work, with the expected result | `ThreeAnswers`, `SearchVsAi`, `TaskSorter`, `ContextBox`, `Conversation`, `QuoteCheck`, `ErrorHunt`, `RedactDemo` or a new visual |
| 4 | Ushtrim | Hands-on work with the participant's own tasks | `Exercise` (minutes, mode, 3 to 5 steps, data warning), optionally a tool such as `TaskMap` or `PromptBuilder` |
| 5 | Kontrolloni | Two or three workplace questions with explanations (two from unit 03 on), at least one about checking AI output; the key step of the method | `Quiz` |
| 6 | Si ta përdorni në punën tuaj | The rule of the unit and a model the participant keeps | `RuleCard` (rule and a copyable prompt), optionally `ChecklistCard` or `PromptLibrary` under `###` sub-headings; from unit 04 on, a `Callout type="puna"` ("Në punën tuaj") with one or two other workplaces |
| 7 | Ku gabon | Where AI fails for this topic and what to avoid | `Risks` |

Interactive components and what they show:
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
- `CompareColumns`: two columns side by side, for example what you bring and what AI brings
  (AI për Mësuesit unit 01).
- `Chat` and `PromptLayers` keep line breaks in an answer (for example a lesson plan);
  `ErrorHunt` takes several notes lines per sentence and a small caption under the notes
  title (AI për Mësuesit unit 01).

When several components show the same content (for example the check questions in
`CheckRoutine` and `ChecklistCard`, or the notes in `Chat` and `ErrorHunt`), define it once
as an `export const` in the unit's MDX and pass it to each.

Exercises that need a document use an invented sample document page
(`src/data/sample-documents.ts`), never a real internal document.

## Before writing a unit
Write a one-page outline with the six points below. Contributors put it in the "New unit"
issue, for the record (see `CONTRIBUTING.md`), then build the unit with `prompt-per-njesine.md`.

1. The big idea, in one sentence.
2. The misconception it corrects (for example "AI searches the internet").
3. The running-example moment (what the program's running-example person does, Elira in Bazat
   e AI, and what goes wrong or right).
4. The visual for step 2: what it shows, step by step.
5. The exercise, and what the participant makes.
6. Two or three quiz situations, at least one about checking AI output.

## Writing rules
- About 50 minutes per unit in class; set `stepMinutes` so they add up to the unit length.
- One big idea per unit. If there are two, it is two units.
- Plain paragraphs between components: short, two to four sentences.
- Example data is invented and realistic for Albanian workplaces. No real people, companies
  or personal data.
- Facts about AI must stay true for any AI tool; avoid naming a specific product.
- Follow `udhezues-stili.md` and the terms in `fjalorth-ai.md`.
