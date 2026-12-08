# AI për Mësuesit: program skeleton

Filled by the curriculum lead. The first pull request turns this into the MATERIALS entry.

*Headings and hints are in English; every field you fill in is public text, in Albanian.
The fields mirror `ProgramMaterials` in `src/data/materials.ts`; the Bazat e AI entry there is a
filled example. Leave a field empty if it is not decided yet.*

## Overview

- **lead** *(one or two sentences at the top of the overview page)*: Dymbëdhjetë njësi dhe një detyrë përfundimtare, në dy ditë. Çdo njësi niset nga një detyrë e zakonshme e mësuesit dhe përfundon me material të gatshëm për klasën tuaj.
- **needs** *(what participants bring, shown in the overview facts; Bazat e AI: "Laptop dhe një mjet AI")*: Laptop, një mjet AI dhe një kapitull nga teksti juaj

## What participants make

*Four items, shown as cards on the overview. Icons: clock, pin, users, award, check, doc, book,
briefcase, compass, bulb, pen, shield, laptop, tool, calendar, layers, map, chart, target, chat,
school, copy, mail, lock, screen, bookmark, alert, search, tag. Each tone is used once, in this
order, as in Bazat e AI.*

| # | title | text | suggested icon | tone |
|---|---|---|---|---|
| 1 | Prompt-e për planifikim | Plane mësimi, dokumente dhe mesazhe për prindërit | pen | ai |
| 2 | Një notebook për kapitullin tuaj | Me kuiz, prezantim dhe materiale për tri nivele | book | check |
| 3 | Rubrika dhe rregullat për AI | Kritere të qarta vlerësimi dhe rregulla për AI në klasën tuaj | shield | data |
| 4 | Një njësi mësimore e gatshme | Nga plani te rubrika, e kontrolluar nga ju | school | decision |

## Running example

*One invented teacher who appears in every unit. No real school or person.*

- **name**: Mësuesi
- **role** *(e.g. subject and school level)*: Mësues biologjie në gjimnaz
- **situation** *(one paragraph for the overview page: where they teach and what the units follow)*: Mësuesi jep biologji në klasat 10 dhe 11 në një gjimnaz në Elbasan dhe është kujdestar i klasës 10B. Në çdo njësi ndjekim një detyrë të tij, nga plani i një ore mësimi te rubrika e projektit të fundvitit.

## Stages

Stages come from the program page: planifikoni, krijoni, kontrolloni (key), vleresoni. Use these ids in the units table.

## Units

*Add or remove rows. number: "01", "02" and so on, "★" for the final task. slug: lowercase ASCII,
hyphens, no ë or ç (it becomes the URL and the file name). stage: one of the four above.
minutes: usually 50 for a unit, 90 for the final task. key: the program's key unit (one).
final: the final task (one).*

| number | slug | title | one-line idea | stage | minutes | key | final |
|---|---|---|---|---|---|---|---|
| 01 | plani-i-ores-mesimore | Plani i një ore mësimi | Nga rezultati i të nxënit te një skelet plani, sipas programit. | planifikoni | 45 | | |
| 02 | nga-njesia-te-viti | Nga njësia te viti | AI harton strukturën, programi vendos orët. | planifikoni | 50 | | |
| 03 | dokumentet-e-shkolles | Dokumentet e shkollës | Raporte dhe analiza më shpejt, me faktet tuaja. | planifikoni | 50 | | |
| 04 | komunikimi-me-prinderit | Komunikimi me prindërit dhe nxënësit | Mesazhe të qarta dhe të qeta, pa të dhëna të nxënësve. | planifikoni | 50 | | |
| 05 | notebook-per-kapitullin | Një notebook për çdo kapitull | AI që përgjigjet vetëm nga teksti juaj, me burim. | krijoni | 50 | | |
| 06 | kuize-dhe-kartela | Kuize dhe kartela nga teksti juaj | I krijon AI, i zgjidhni ju para nxënësve. | krijoni | 50 | | |
| 07 | prezantime-video-harta | Prezantime, video dhe harta mendore | Materiale pamore të shpejta, që kontrollohen me sy të hapur. | krijoni | 50 | | |
| 08 | nje-mesim-tri-nivele | Një mësim, tri nivele | Material për çdo nxënës, pa e rishkruar mësimin. | krijoni | 50 | | |
| 09 | kontrolli-i-materialit | Kontrolli i materialit për klasën | Fakte, gjuhë, paragjykime dhe moshë, para se të hyjë në klasë. | kontrolloni | 50 | yes | |
| 10 | te-dhenat-e-nxenesve | Të dhënat e nxënësve | Çfarë nuk hyn kurrë në një mjet AI, dhe pse. | kontrolloni | 50 | | |
| 11 | rubrika-dhe-komente | Rubrika dhe komente | Vlerësoni ju të parët, pastaj krahasoni me AI. | vleresoni | 50 | | |
| 12 | detyrat-ne-kohen-e-ai | Detyrat dhe nxënësit në kohën e AI | Detyra që AI nuk i bën dot vetë, dhe nxënës që dinë ta kontrollojnë. | vleresoni | 50 | | |
| ★ | detyra-perfundimtare | Detyra përfundimtare | Një njësi mësimore e plotë për klasën tuaj, e kontrolluar nga ju. | vleresoni | 90 | | yes |

## Program notes

Program rules (decided by the curriculum lead):
- **Tutorial units.** Every unit follows the tutorial model of the unit template
  (`docs/curriculum/shablloni-i-njesise.md`, decision 0006): Situata, Pse ndodh, Shembull i
  plotë, Provojeni, Kontrolloni, Merrni me vete. "Kontrolloni" is a practical check of an AI
  output (`ErrorHunt` and/or a checklist), never a quiz; "Ku gabon" is a short paragraph in
  "Merrni me vete".
- **A key figure per unit.** Each unit's notes below name its key figure idea (what it
  connects and its form) before the unit is written.
- **Teachers' own vocabulary:** rezultati i të nxënit, situata e të nxënit, programi i lëndës,
  orë mësimi, fjalët kyçe. Never "objektivi", "output" or "gjenerim".
- **One strong "kujdes" callout per unit**, plus the data warning as a margin note in "Provojeni".
- **Plan timing isn't a check.** Teachers adjust timing themselves.

Unit 01 is the reference unit for this program
(`src/content/units/ai-per-mesuesit/plani-i-ores-mesimore.mdx`): units 02 to 12 follow its
structure, title style and use of components.

Other notes:
- The program requires Bazat e AI. Don't re-teach its ideas (next-word prediction, the four-part prompt, the checking routine, data rules). Build on them and refer back, for example "si në Bazat e AI, njësia 05".
- Two days: day 1 is units 01 to 07, day 2 is units 08 to 12 and the final task.
- Every exercise carries a data warning: no student names, grades, photos or personal details.
- Tool naming: Gemini Notebook (renamed from NotebookLM in July 2026) is named only in units 05 to 07. Keep tool-specific steps in one place per unit so they're easy to update, and check that tool details are still current when you write the unit.
- Fallback: if Gemini Notebook isn't available (school accounts may need the administrator to enable it), units 06 and 07 still work with any AI chat and an uploaded chapter, without the studio outputs. Unit 05 explains this.
- "Në punën tuaj" callouts use other subjects (literature, mathematics, history, foreign languages) and, where it helps, lower school levels.
- Invented data only. No real schools, students or colleagues. Biology topics should fit the high school program; check them against the official program.
- The running example is 'Mësuesi', with no personal name. In Albanian text, refer to him as 'mësuesi' and use masculine forms.
- Source material to reuse and rewrite in the Hub style: https://evisp.github.io/ai-training-teachers/ (missions, prompt library, Gemini Notebook guide, ethics page).

## Unit notes

*One block per unit. These guide the "New unit" issue and the unit prompt; they are not shown on
the site as they are. Each block names the unit's **Key figure** (what it connects and its form),
as unit 01 does; where a block still has only "Ideas for visuals", choose the key figure from them
and add it here before writing the unit.*

### 01 Plani i një ore mësimi (written, the reference unit)
- **Big idea** *(one sentence)*: AI drafts a lesson skeleton in a minute; the learning outcome gives it direction, the subject program sets its limits and the class makes it workable.
- **Misconception it corrects**: "AI knows the subject program and what each class learns."
- **Running-example moment** *(what the teacher does, and what goes wrong or right)*: the teacher asks for a plan on the cell for class 10B. It looks complete, but half of the development covers cell division, which the program places in the next topic, and the organelles the program asks for get one line. In the evening he compares it with the program and his class (28 students, 2 microscopes). Timing is not part of the unit: teachers adjust it themselves.
- **Key figure**: the same request, two paths (`FlowDiagram`): one line without the teacher's three things gives a plan for any class; with the learning outcome, the program and the class, AI builds a skeleton for his class, and he completes and checks it.
- **Other figures (as built)**: the first plan (`PlanTable`); what you bring and what AI brings, and a learning outcome you can't see next to one you can (`CompareColumns`); the complete prompt with notes (`AnnotatedPrompt`) and the skeleton it gives (`PlanTable`); `ErrorHunt` on the first plan next to the program lines and the class.
- **Minutes**: 45 (25 reading, 20 practice).
- **Makes**: a lesson skeleton for your next lesson.
- **Reuse**: the prompts "Skelet për një orë mësimi", "Hyrje që zgjon kuriozitetin", "Pyetje që kontrollojnë rezultatin" and "Situatë e të nxënit nga jeta e nxënësve".

### 02 Nga njësia te viti
- **Big idea**: AI builds the structure of a unit or longer-term plan quickly; the hours and order come from the official program.
- **Misconception it corrects**: "A long, detailed plan from AI is a finished plan."
- **Running-example moment**: the teacher drafts a unit plan (several lessons and a final task). AI's hours add up to more than the program gives. He fixes it with the program table.
- **Ideas for visuals**: hours per topic, AI's plan against the program, as bars.
- **Makes**: a unit plan.
- **Reuse**: the prompts "Plan për një njësi mësimore" and "Projekt me temë lokale".

### 03 Dokumentet e shkollës
- **Big idea**: for reports and results analyses, you bring the numbers and facts; AI brings the structure and clear wording.
- **Misconception it corrects**: "AI can write the report, and I just sign it."
- **Running-example moment**: the teacher writes the end-of-period results analysis for class 10B from anonymous grade counts (no names). AI writes a clear analysis but adds a comparison and a cause that aren't in his data.
- **Scope**: reports and results analyses. Mention meeting minutes only briefly, if at all (curriculum lead's decision).
- **Ideas for visuals**: reuse the AnswerLayers or ErrorHunt pattern (facts from you versus claims AI added).
- **Makes**: a reusable prompt model for reports.
- **Data**: only aggregated numbers, never names together with grades.

### 04 Komunikimi me prindërit dhe nxënësit
- **Big idea**: AI helps find a clear, calm tone for difficult messages; the facts and the decision about what to say stay with the teacher.
- **Misconception it corrects**: "A polite message from AI is ready to send."
- **Running-example moment**: as form teacher of 10B, the teacher writes to parents about repeated absences. The draft is warm, but it promises something the school hasn't decided. He corrects it.
- **Ideas for visuals**: three tones of the same message, or a PromptLayers-style build-up.
- **Makes**: three message models (a notice, a difficult message, an invitation to a meeting).
- **Data**: placeholders such as [Nxënësi] and [Data]; no student details in the prompt.
- **Reuse**: the "Komunikimi" prompts.

### 05 Një notebook për çdo kapitull
- **Big idea**: a notebook answers only from the sources you give it and shows where each answer comes from. One notebook per chapter.
- **Misconception it corrects**: "It's just another chatbot", and "a citation means it's right".
- **Running-example moment**: the teacher creates a notebook from the textbook chapter on the cell and his notes. One answer joins two passages in a way the textbook doesn't, and the citation shows it (builds on Bazat e AI unit 04).
- **Covers**: account, school accounts and administrator settings, adding sources, Albanian as the response language, sharing view-only, the fallback when the tool isn't available.
- **Ideas for visuals**: a diagram of sources → chat with citations → studio outputs.
- **Makes**: a notebook for one chapter.
- **Reuse**: the Gemini Notebook guide.

### 06 Kuize dhe kartela nga teksti juaj
- **Big idea**: AI generates quizzes and flashcards in seconds; you solve them yourself before students see them.
- **Misconception it corrects**: "A quiz made from my own textbook has correct answers."
- **Running-example moment**: the teacher generates a ten-question quiz. Solving it, he finds one question with two correct answers and one term that differs from the textbook.
- **Ideas for visuals**: an interactive "solve it first" quiz where the participant spots the flawed questions (ErrorHunt pattern).
- **Makes**: a checked quiz and a set of flashcards.
- **Reuse**: the Notebook guide's cautions about quizzes.

### 07 Prezantime, video dhe harta mendore
- **Big idea**: visual outputs save the most time and hide the most errors. Check labels, arrows and the Albanian.
- **Misconception it corrects**: "If it looks professional, it's correct."
- **Running-example moment**: the teacher makes a slide deck and a mind map on the cell. A diagram labels one organelle wrongly and an arrow points the wrong way. A video takes several minutes and has daily limits, so he starts a day ahead.
- **Ideas for visuals**: a diagram with hotspots, where the participant finds the errors.
- **Makes**: a checked presentation.
- **Reuse**: the Notebook guide's cautions about visuals and video limits.

### 08 Një mësim, tri nivele
- **Big idea**: one lesson, three versions of the material (basic, standard, challenge), without rewriting the lesson.
- **Misconception it corrects**: "Differentiation means making it shorter."
- **Running-example moment**: the teacher creates a worksheet at three levels. The basic level simplifies the science until it becomes wrong. He fixes it and adapts one version for students who need support, without names or diagnoses.
- **Ideas for visuals**: the same question at three levels side by side, with the oversimplified one marked.
- **Makes**: a worksheet at three levels with an answer key.
- **Reuse**: the lower secondary mission "Shkencë dhe fakte", adapted to high school, and the "Diferencimi dhe përshtatja" prompts.

### 09 Kontrolli i materialit për klasën (key unit)
- **Big idea**: before any AI material enters the classroom, four checks: facts against the textbook, the Albanian, stereotypes and bias, age-appropriateness.
- **Misconception it corrects**: "I checked the facts, so it's ready."
- **Running-example moment**: the facts in the teacher's worksheet are right, but the example only shows men as scientists and doctors, and some Albanian sentences sound translated.
- **Builds on**: the Bazat e AI unit 05 routine and extends it to school. Don't repeat it.
- **Ideas for visuals**: an adapted routine diagram, and an error hunt on a worksheet.
- **Makes**: a checklist for classroom materials (printable card).
- **Reuse**: the ethics page and the "Kontrolli dhe përmirësimi" prompts.

### 10 Të dhënat e nxënësve
- **Big idea**: student data never goes into an AI tool: names, grades with names, individual plans, photos, health. Students are minors, so more care is needed.
- **Misconception it corrects**: "It's only for my own preparation, so it's fine."
- **Running-example moment**: the teacher wants AI to draft individual comments for 30 students, with names and grades. He replaces the names with codes and keeps the key on his own computer.
- **Builds on**: Bazat e AI unit 06. Also covers school accounts versus personal ones, and age rules for students' own accounts (check the current terms of the tools when writing).
- **Makes**: data rules for your class (printable card).

### 11 Rubrika dhe komente
- **Big idea**: you grade first, then compare with AI's grading, then decide. AI drafts comments; the grade is yours.
- **Misconception it corrects**: "AI grades more objectively."
- **Running-example moment**: the teacher writes a rubric for a lab report. He and AI grade two sample reports. AI is more lenient on one criterion, and he decides which comments to keep.
- **Ideas for visuals**: the two gradings side by side, with the differences marked.
- **Makes**: a rubric and feedback models.
- **Reuse**: the upper secondary mission (sample texts, rubric, grading comparison) and the "Vlerësimi dhe komentet" prompts.

### 12 Detyrat dhe nxënësit në kohën e AI
- **Big idea**: redesign assignments so AI use is visible and limited where it should be, and teach students to check AI too.
- **Misconception it corrects**: "Banning AI solves it", and "a detector will tell me".
- **Running-example moment**: the teacher asks AI to do his homework assignment as a student would. It's done in a minute. He chooses a level on the 0–4 scale of AI use, rewrites the task to need something local, personal or done in class, and writes the class rules for AI.
- **Ideas for visuals**: the 0–4 scale as a diagram.
- **Makes**: the class rules for AI and a redesigned assignment.
- **Reuse**: step 3 of the upper secondary mission.

### ★ Detyra përfundimtare (90 minutes)
- **What the participant does, start to finish**: builds one complete teaching unit for their own class: a unit plan (01, 02), a notebook with a quiz or presentation (05 to 07), material at three levels (08), checked with the checklist and the data rules (09, 10), a rubric and the class rule for AI (11, 12).
- **What they hand in or keep**: all parts as their own files, and a two-minute presentation to a colleague.
- **Running-example moment**: the teacher's own finished unit as the model.
- **Ideas for visuals**: a checklist board of the parts, ticked as they're done.
