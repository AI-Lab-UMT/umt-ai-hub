# Unit template

Every unit in every program follows these seven parts, in this order. The step names come
from `UNIT_STEPS` in `src/data/materials.ts` and appear on the site in Albanian.
Reference unit: `src/content/units/bazat-e-ai/si-funksionon-ai.mdx`.

| # | Step (on the site) | What it does | Usual components |
|---|---|---|---|
| 1 | Pse ka rëndësi | A real situation from the running example where the misconception causes a problem | `Chat` (question, AI answer, the person's check) |
| 2 | Ideja kryesore | The one big idea, shown visually | an interactive visual (for example `NextWordDemo` or `AnswerLayers`), `Callout` |
| 3 | Demonstrim | The idea at work, with the expected result | `ThreeAnswers`, `SearchVsAi`, `TaskSorter` or a new visual |
| 4 | Ushtrim | Hands-on work with the participant's own tasks | `Exercise` (minutes, mode, 3 to 5 steps, data warning), optionally `TaskMap` |
| 5 | Kontrolloni | Two or three workplace questions with explanations (two from unit 03 on), at least one about checking AI output; the key step of the method | `Quiz` |
| 6 | Si ta përdorni në punën tuaj | The rule of the unit and a model the participant keeps | `RuleCard` (rule and a copyable prompt) |
| 7 | Ku gabon | Where AI fails for this topic and what to avoid | `Risks` |

Interactive components and what they show:
- `NextWordDemo`: how AI picks the next word, step by step (unit 01).
- `AnswerLayers`: one AI answer in two views, "Forma" and "Faktet"; each fact is marked as
  coming from the person's notes or added by AI (unit 02).
- `TaskSorter`: task cards sorted into groups, one answer per card, with an explanation
  (unit 02).
- `TaskMap`: the participant's own tasks in groups, copied as text and kept in this browser
  only (unit 02).

## Before writing a unit
Write a one-page outline and get it approved by the curriculum lead:
1. The big idea, in one sentence.
2. The misconception it corrects (for example "AI searches the internet").
3. The running-example moment (what Elira does, and what goes wrong or right).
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
