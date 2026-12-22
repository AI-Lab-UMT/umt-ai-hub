# Bazat e AI: program skeleton

The program, its units and its examples are the curriculum lead's (the MATERIALS entry in
`src/data/materials.ts` and the six units in `src/content/units/bazat-e-ai/`, December 2026).
This skeleton was written afterwards, for the move from the seven-step model to the tutorial
model (decision 0006), so that the units follow the same rules as AI për Mësuesit.

*Headings and hints are in English; the Albanian values below are the ones already on the site.*

## Overview

- **lead**: Gjashtë njësi dhe një detyrë përfundimtare. I përdorni në klasë gjatë trajnimit dhe i rihapni sa herë t’ju duhen në punë.
- **needs**: Laptop dhe një mjet AI
- **unitNeeds**: Laptop dhe një mjet AI, cilido qoftë

## What participants make

| # | title | text | icon | tone |
|---|---|---|---|---|
| 1 | Prompt-e të gatshme | Për detyrat që bëni më shpesh | pen | ai |
| 2 | Listë kontrolli | Para se t’i besoni një përgjigjeje | shield | check |
| 3 | Rregullat për të dhënat | Çfarë ndani dhe çfarë jo | lock | data |
| 4 | Një detyrë e përfunduar | Nga puna juaj, me AI, e kontrolluar | briefcase | decision |

## Running example

- **name**: Zyra (no named character; text is impersonal or addresses the reader as "ju")
- **role**: Një kompani shpërndarjeje në Durrës
- **situation**: Shembujt vijnë nga zyra e një kompanie shpërndarjeje në Durrës. Në çdo njësi ndjekim një detyrë të zakonshme të saj, nga një email i vështirë te raporti i muajit.

## Stages

From the program page: kuptoni, perdorni, kontrolloni (key), zbatoni.

## Units

| number | slug | title | one-line idea | stage | minutes | key | final |
|---|---|---|---|---|---|---|---|
| 01 | si-funksionon-ai | Si funksionon AI | Parashikon fjalën tjetër. Nuk e kërkon faktin. | kuptoni | 50 | | |
| 02 | ku-ndihmon-ku-gabon | Ku ndihmon, ku gabon | Pyetja e parë: kush i sjell faktet? | kuptoni | 50 | | |
| 03 | prompt-i-i-mire | Prompt-i i mirë | Kontekst, detyrë, format dhe një shembull. | perdorni | 50 | | |
| 04 | ai-me-dokumentet-tuaja | AI me dokumentet tuaja | Punoni nga dokumenti, jo nga kujtesa e AI. | perdorni | 50 | | |
| 05 | si-kontrollohet-nje-pergjigje | Si kontrollohet një përgjigje | Një rutinë e shkurtër para se t’i besoni. | kontrolloni | 50 | yes | |
| 06 | te-dhenat | Të dhënat | Çfarë nuk i jepet kurrë AI, dhe pse. | kontrolloni | 50 | | |
| ★ | detyra-perfundimtare | Detyra përfundimtare | Një detyrë reale nga puna juaj, nga fillimi deri në fund, me AI dhe me kontrollin tuaj. | zbatoni | 90 | | yes |

## Program notes

- **Tutorial units**, as in `docs/curriculum/shablloni-i-njesise.md`: Situata, Pse ndodh,
  Shembull i plotë, Provojeni, Kontrolloni, Merrni me vete. Kontrolloni is an `ErrorHunt` and a
  `ChecklistCard`, never a quiz. "Ku gabon" is a short paragraph in Merrni me vete.
- **Keep the curriculum lead's content.** Each unit keeps its running-example moment, its
  interactive pieces, its rule and its risks. The move changes the form and adds what the
  tutorial model asks for (prose explanation, a complete worked example, an error hunt). Cuts
  are proposed in the pull request, not made.
- **Everyone's vocabulary.** The readers are office staff, teachers, specialists and managers.
  No technical terms beyond AI, prompt and the words in `fjalorth-ai.md`.
- **No product names.** Every exercise works with any AI tool («cilido qoftë»).
- **One "kujdes" per unit**, plus the data warning as a margin note in Provojeni.
- **Documents for exercises** are invented: the sample regulation
  (`/materiale/bazat-e-ai/rregullorja-shembull/`, `src/data/sample-documents.ts`).
- **Core prompts**: 8 prompts, marked in units 01, 03, 04, 05 and 06, are on
  `/materiale/bazat-e-ai/prompte/`; the others stay in their units. A unit with a core prompt ends
  with its link card; unit 02 and the final task end with the button «Hapni prompt-et kryesore
  të programit». How to mark one: `docs/curriculum/prompt-per-njesine.md`.
- One day: 6 × 50 minutes and the final task, 90 minutes.

## Unit notes

### 01 Si funksionon AI (moved, the reference unit for this program)
- **Key figure:** `NextWordDemo`, the next word chosen by its chances, not checked against a source.
- Situata: the AI is asked the leave deadline and answers 15 days; the regulation says 10.
- Worked example: a reminder to colleagues (article 12), rewritten for form with facts kept.
- Kontrolloni: a longer AI answer next to article 12 of the sample regulation.

### 02 Ku ndihmon, ku gabon
- **Key figure:** `AnswerLayers`, form and facts in one answer (the October email, «8% më shumë se në shtator»).
- Also: `TaskSorter` (a working day in the office), `TaskMap` (the reader's own tasks, in Provojeni).

### 03 Prompt-i i mirë
- **Key figure:** `PromptLayers`, the four parts (kontekst, detyrë, format, shembull) added one by one to the holiday notice.
- Also: `ContextBox`, `Conversation`, `PromptBuilder`.

### 04 AI me dokumentet tuaja
- **Key figure:** `SourceMatch`, each sentence of the answer matched to the document, or not.
- Also: `QuoteCheck`. The sample regulation page links back to this unit: keep its anchor working.

### 05 Si kontrollohet një përgjigje (key unit)
- **Key figure:** `CheckRoutine`, four questions before you trust an answer.
- Also: `CheckLevels`; the existing `ErrorHunt` on the October report and `ChecklistCard` stay in Kontrolloni.

### 06 Të dhënat
- **Key figure:** `DataKinds`, three kinds of information and what to do with each.
- `RedactDemo` (the same request with the personal data replaced) is the worked example. Also: `TaskSorter`, `ChecklistCard`.

### ★ Detyra përfundimtare
- One real task from the reader's work, start to end: choose the task (02), write the prompt (03),
  work from a document (04), check (05), remove data (06). Built like the AI për Mësuesit final task.
