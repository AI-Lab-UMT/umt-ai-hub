# AI për Profesionet e Zyrës: program skeleton

Filled by the curriculum lead, December 2026. This is the pilot scope: nine units and a final
task. The automation units (a saved assistant, automation with an approval step) come later as
an advanced module, and the name "Agjentë AI për Profesionet e Zyrës" returns with them.

*Headings and hints are in English; every field you fill in is public text, in Albanian.
The fields mirror `ProgramMaterials` in `src/data/materials.ts`. The MATERIALS entry is added
together with the reference unit (03), not before, so the programme stays under "Së shpejti"
on /materiale/ until it has a real unit.*

## Overview

- **lead**: Nëntë njësi dhe një detyrë përfundimtare, në dy ditë. Çdo njësi niset nga një detyrë e zakonshme e zyrës dhe përfundon me diçka që e përdorni të nesërmen.
- **needs**: Laptop, llogaria e punës në Microsoft 365 dhe dosja e ushtrimeve
- **unitNeeds**: Laptop, Copilot ose një mjet tjetër AI, dhe dosja e ushtrimeve

## What participants make

| # | title | text | icon | tone |
|---|---|---|---|---|
| 1 | Harta e javës suaj | Ku shkon koha dhe tri detyrat që i nisni me AI | map | ai |
| 2 | Prompt-e për zyrën | Tabela, përgjigje, shkresa, procesverbale dhe raporte | pen | check |
| 3 | Rregullat e zyrës për AI | Çfarë ndani, çfarë jo, dhe çfarë vendos vetëm një person | lock | data |
| 4 | Një detyrë e matur | Një detyrë e vërtetë, me kohën para dhe pas | chart | decision |

## Running example

*An invented organisation and three colleagues, named only by their role. No real organisation
or person. It is not a university, so that any office worker recognises their own work.*

- **name**: Zyra
- **role**: Tre kolegë në një organizatë me rreth 150 punonjës
- **situation**: Ndjekim tre kolegë në zyrat e një organizate me rreth 150 punonjës në Tiranë: specialisten e burimeve njerëzore, financierin dhe koordinatoren. Në çdo njësi, një detyrë e njërit prej tyre tregon idenë, dhe te «Në rolin tuaj» shihni si duket e njëjta gjë te dy të tjerët.

In Albanian text: «specialistja e burimeve njerëzore» (feminine), «financieri» (masculine),
«koordinatorja» (feminine). Never a personal name.

The organisation is **Rivergate sh.p.k.**, a services and projects company. All company names
(the organisation, its suppliers and its partners) are in English, and none of them turned up in
searches of Albanian company registries (December 2026).

## Stages

Stages come from the program page: hartezoni, perdorni, kontrolloni (key), matni. Use these
ids in the units table.

- **Hartëzoni**: Ku shkon java juaj dhe cilat detyra ia vlen t’i nisni me AI.
- **Përdorni**: Tabela nga dokumentet, përgjigje nga procedurat, shkresa, procesverbale dhe raporte.
- **Kontrolloni** (key): Numrat, rregullat dhe të dhënat personale, para se rezultati të dalë nga zyra.
- **Matni**: Një detyrë e vërtetë, me kohën para dhe pas trajnimit.

## Units

| number | slug | title | one-line idea | stage | minutes | key | final |
|---|---|---|---|---|---|---|---|
| 01 | ku-shkon-java-juaj | Ku shkon java juaj | Sa kohë merr çdo detyrë, dhe cilat ia vlen t’i nisni me AI. | hartezoni | 50 | | |
| 02 | hapat-e-nje-detyre | Hapat e një detyre | Një detyrë e përsëritur, e ndarë në hapa, me vendin ku ndihmon AI. | hartezoni | 50 | | |
| 03 | nga-dokumenti-te-tabela | Nga dokumenti te tabela | Dhjetëra dokumente në një tabelë, pa boshllëqe të mbushura. | perdorni | 50 | | |
| 04 | pyetjet-qe-perseriten | Pyetjet që përsëriten | Përgjigje për kolegët nga procedurat tuaja, me burim dhe me versionin e duhur. | perdorni | 50 | | |
| 05 | shkresa-dhe-email-zyrtare | Shkresa dhe email-e zyrtare | Toni i organizatës, pa referenca të shpikura. | perdorni | 50 | | |
| 06 | nga-mbledhja-te-detyrat | Nga mbledhja te detyrat | Procesverbal me vendime, përgjegjës dhe afate që u thanë vërtet. | perdorni | 50 | | |
| 07 | raporti-qe-perseritet | Raporti që përsëritet | Numrat i llogarit tabela, komentin e shkruan AI. | perdorni | 50 | | |
| 08 | kontrolli-kundrejt-rregullave | Kontrolli kundrejt rregullave | Çdo rregull me citim nga dokumenti, ose «nuk gjendet». | kontrolloni | 50 | yes | |
| 09 | te-dhenat-dhe-vendimet | Të dhënat dhe vendimet për njerëz | Çfarë nuk hyn kurrë në AI, dhe çfarë nuk vendos kurrë AI. | kontrolloni | 50 | | |
| ★ | detyra-perfundimtare | Detyra përfundimtare | Një detyrë e vërtetë e punës suaj, e matur para dhe pas. | matni | 90 | | yes |

## Program notes

Program rules (decided by the curriculum lead):
- **Tutorial units.** Every unit follows the tutorial model (`docs/curriculum/shablloni-i-njesise.md`,
  decision 0006): Situata, Pse ndodh, Shembull i plotë, Provojeni, Kontrolloni, Merrni me vete.
  "Kontrolloni" is a practical check of an AI output (`ErrorHunt` and/or a checklist), never a quiz.
- **A key figure per unit**, named in the unit notes below before the unit is written.
- **"Në rolin tuaj" in every unit.** After the full example, one block with three tabs: Burime
  njerëzore · Financë · Koordinim. Each tab has one short situation (two or three sentences) and
  one prompt with [kllapa]. The full example rotates between the three colleagues, so each leads
  three units (see the unit notes).
- **One strong "kujdes" callout per unit**, plus the data warning as a margin note in "Provojeni".
- **Office vocabulary:** detyrë, procedurë, rregullore, shkresë, procesverbal, afat, përgjegjës,
  miratim, burimi. Never "output", "workflow", "gjenerim" or "task".
- **One core prompt per unit** (`core: true`, with task, when and check), two in unit 03. Three
  are featured: 03, 06 and 05. The prompt-page tasks for this programme: hartezo, nxirr,
  pergjigju, shkruaj, raporto, kontrollo.

Unit 03 is the reference unit for this programme
(`src/content/units/profesionet-e-zyres/nga-dokumenti-te-tabela.mdx`). It is written first,
together with the new components, and units 01, 02 and 04 to 09 follow its structure, title
style, "Në rolin tuaj" block and use of components.

Bazat e AI is required. Build on it and refer back; don't re-teach:
- Bazat 02: the task map and its three groups, and the meeting-notes check («përveç», «nëse»,
  a pending item turned into a decision). Units 01 and 06 build on these.
- Bazat 03: the four parts of a prompt. Unit 05 builds on it.
- Bazat 04: answers from one document, with a citation. Unit 04 goes to several documents and versions.
- Bazat 05: the checking routine. Unit 08 extends it to rules and numbers.
- Bazat 06: cleaning a text before pasting it. Unit 09 adds accounts, decisions about people and team rules.
- Write the reference as "si në Bazat e AI, njësia 04".

Tools:
- **Microsoft 365 Copilot** with the work account is the main tool, because that is what the
  pilot organisation has: Copilot Chat for documents, and Copilot in Word, Excel and Teams
  where the licence allows. Name the features only in "Provojeni", in one place per unit, and
  check that names and licences are still current when you write the unit.
- **Personal Google accounts** (Gemini, Gemini Notebook) are for the exercise folder only.
- **The tool rule, in every unit that handles documents:** work documents only in Copilot with
  the work account; a personal account only with the exercise folder or public documents.
- Every exercise works with any AI chat that accepts a file, so participants without a Copilot
  licence can still follow.

Data and decisions:
- Every exercise uses the exercise folder (below) or the participant's own task without personal
  data. No real names, salaries, IDs, bank details, health or performance data.
- **People decisions stay with people.** AI is never used to rank CVs, score candidates, evaluate
  performance or decide pay. In Europe, AI that ranks or filters candidates is high-risk under the
  AI Act; unit 09 explains this without legal detail. HR examples use job descriptions, onboarding,
  notices and policy questions, never selection.

Two days: day 1 is units 01 to 05, day 2 is units 06 to 09 and the final task.

Phase 2 (not in the pilot): a saved assistant for one task (Copilot agent, Gem or a notebook with
instructions), automation with an approval step, and measuring a process over a month.

## Exercise folder ("Dosja e ushtrimeve")

A downloadable set of fictional documents for the fictional organisation, used in every unit,
so that nobody practises on real data. Albanian, realistic format, no real companies or people.

| file | what it is | used in |
|---|---|---|
| `faturat/fatura-01.pdf` … `fatura-08.pdf` | eight supplier invoices, November 2026, in three layouts: one scanned and slightly crooked, one without VAT, one with a missing invoice number | 03, 08 |
| `kerkesat-per-leje/kerkesa-leje-01.txt` … `kerkesa-leje-06.txt` | six leave requests, as emails written in different ways, one without an end date | 03 (HR tab) |
| `regjistrimet-aktiviteti.xlsx` | 27 registrations for the partners' forum, with gaps and duplicates | 03 (coordination tab) |
| `rregullorja-e-personelit.pdf` | staff regulation, version 3, 4 pages, with articles on leave, working hours, remote work and data | 04, 08, 09 |
| `procedura-e-rimbursimit-v1.pdf`, `procedura-e-rimbursimit-v2.pdf` | two versions of the reimbursement procedure that disagree on one deadline | 04 |
| `shenimet-e-mbledhjes.txt` | notes from a 45-minute meeting about the forum, with pending items and a task without a deadline | 06 |
| `shpenzimet-tremujori.xlsx` | spending against budget, July to September 2026, by category, with formulas | 07 |
| `kontrata-sherbimi.pdf` | an IT service contract with a 60-day payment term against a 30-day rule | 08 |
| `rregullat-e-blerjeve.pdf` | purchasing and supplier contract rules, which the contract is checked against | 08 |
| `lista-e-pjesemarresve.xlsx` | 24 participants of a training, with names, phones, emails and notes, to anonymise | 09 |
| `LEXOME.txt` | what the folder is, in Albanian | all |

The folder is versioned in the repo (`public/materiale/profesionet-e-zyres/dosja/`) and offered
as one zip (`public/materiale/profesionet-e-zyres/dosja-e-ushtrimeve.zip`) on the programme's
materials page. The files are generated, so don't edit them by hand.

The trainer key, with the correct values and the traps in every file, is not in this repository:
the curriculum lead keeps it privately, together with the generator. Ask for it before you write
a unit, so that every number matches the files.

## New components

`RoleTabs` and `DocToTable` were built with unit 03 (`src/components/unit/`); `WeekMap` comes with
unit 01, designed on the canvas first:
- **`RoleTabs`** ("Në rolin tuaj"): three tabs (Burime njerëzore · Financë · Koordinim), each with
  a short situation and a `CopyPrompt`. Keyboard accessible, no JS fallback shows all three.
- **`WeekMap`** (unit 01): the participant lists up to ten tasks with minutes per week and places
  each in a 2×2 grid (sa përsëritet × sa rrezik ka). Saved in the browser like unit progress.
- **`DocToTable`** (unit 03 key figure): the AI table without and with the rules, with a switch, and
  under it the document each wrong or invented cell should have come from, with the same number.

## Unit notes

### 01 Ku shkon java juaj
- **Leads**: koordinatorja.
- **Big idea**: the tasks worth starting with AI are the ones that repeat, take time and can be checked quickly; you find them by measuring a normal week, not by guessing.
- **Misconception it corrects**: "AI helps most with my hardest task."
- **Running-example moment**: the coordinator counts a normal week and finds six hours in emails, minutes and the monthly report that repeat almost word for word. Her hardest task, choosing which partners to invite, is the one AI should not decide.
- **Key figure**: the 2×2 grid (`WeekMap`), «sa përsëritet» × «sa rrezik ka», with her ten tasks placed and their minutes as dot size.
- **Në rolin tuaj**: HR (staff notices and policy questions vs. decisions about people) · Financë (copying invoices vs. approving a payment) · Koordinim (minutes and reminders vs. choosing partners).
- **Builds on**: the Bazat 02 map and its three groups; adds time and frequency. Don't repeat the groups.
- **Makes**: your week map, with three tasks to start and their minutes now. These minutes are the "before" for the final task.
- **Core prompt**: "Lista e detyrave të javës" (turn notes or a calendar export into a task list with frequency and minutes), task hartezo.

### 02 Hapat e një detyre
- **Leads**: koordinatorja.
- **Big idea**: AI does well on small steps with clear inputs; a task written as steps shows where AI helps, where you check and who approves.
- **Misconception it corrects**: "If the result is bad, I need a better prompt."
- **Running-example moment**: the coordinator asks for "the monthly project report" and gets something generic. Written as steps (collect the partners' updates, take out the numbers, compare with the plan, write the draft, approval by the manager), two steps turn out to be AI's and one is never AI's: the approval.
- **Key figure**: the task as a flow (`FlowDiagram`): inputs → steps → check → approval, with each step marked AI, AI + kontroll or ju.
- **Në rolin tuaj**: HR (onboarding a new employee) · Financë (paying an invoice: receive, extract, compare with the order, prepare the list, approval) · Koordinim (preparing a partners' meeting).
- **Makes**: "Karta e detyrës", a one-page template (task, inputs, steps, where AI helps, what you check, who approves, minutes now).
- **Core prompt**: "Ndaje detyrën në hapa", task hartezo.

### 03 Nga dokumenti te tabela (reference unit, written first)
- **Leads**: financieri.
- **Big idea**: AI turns dozens of similar documents into one table in minutes; it also fills empty fields with the most likely value, so you ask for MUNGON and check a sample against the source.
- **Misconception it corrects**: "If the table is complete, it is correct."
- **Running-example moment**: 23 supplier invoices for the month as PDFs (eight in the exercise folder). AI builds the table in two minutes. On one invoice it reads the amount without VAT as the total, and for the invoice without a number it writes a plausible one.
- **Key figure**: `DocToTable`: the documents and the table side by side, the invented number and the wrong amount linked to where they should have come from.
- **Full example**: a prompt that names the columns and their format, says "nëse mungon, shëno MUNGON", "mos llogarit", and asks for the file name on every row.
- **Në rolin tuaj**: HR (six leave requests → name code, from, to, days, missing end date as MUNGON) · Financë (the invoices, as in the example) · Koordinim (event registrations → institution, number of people, preferences, duplicates marked).
- **Kontrolloni**: a sample check: three random rows, the total, and every MUNGON, against the originals (`ErrorHunt` on the AI table).
- **Rule**: «Mos e lini AI-n të mbushë boshllëqet.»
- **Makes**: a checked table from the exercise folder, and the prompt for your own documents.
- **Core prompts**: "Tabelë nga dokumentet" (featured) and "Kontroll rastësisht", tasks nxirr and kontrollo.
- **Tools**: Copilot Chat with the files, or Copilot in Excel; any chat that accepts files.

### 04 Pyetjet që përsëriten
- **Leads**: specialistja e burimeve njerëzore.
- **Big idea**: colleagues ask the same questions every week; a notebook built from your procedures answers them with the article cited, but only if it holds the current version and you know what it does when two documents disagree.
- **Misconception it corrects**: "If it cites the procedure, the answer is right."
- **Running-example moment**: HR builds a notebook from the staff regulation and the reimbursement procedure. Asked about the deadline for reimbursements, it cites version 1, which version 2 changed. She removes the old version and adds an instruction for conflicting sources.
- **Key figure**: two versions side by side with the changed article, and the answer that cited the old one.
- **Në rolin tuaj**: HR (leave and working hours) · Financë (reimbursements and advances) · Koordinim (rules of a project or programme).
- **Builds on**: Bazat 04 (one document, a citation). This unit is about several documents, versions and answering others. Don't re-teach citations.
- **Kontrolloni**: four questions with the answer and the cited article side by side, one of them not covered by any document ("nuk e gjej").
- **Makes**: a notebook of your procedures with an instruction block for answers, and a list of the questions you get most.
- **Core prompt**: "Përgjigje nga procedurat, me nen dhe version", task pergjigju.
- **Tools**: Copilot with the documents; Gemini Notebook with the exercise folder (link to the existing Gemini Notebook guide).

### 05 Shkresa dhe email-e zyrtare
- **Leads**: specialistja e burimeve njerëzore.
- **Big idea**: AI writes in a formal register easily, including references, numbers and dates that sound official and don't exist; you give the facts and the references, AI gives the form.
- **Misconception it corrects**: "A formal letter from AI is ready to sign."
- **Running-example moment**: a staff notice about new working hours. The draft is clear and polite, and adds "në zbatim të ligjit nr. …" and a start date nobody decided.
- **Key figure**: the notice with each fact traced: from you, from the regulation, or from nowhere.
- **Në rolin tuaj**: HR (a staff notice) · Financë (a letter to a supplier about a late payment) · Koordinim (an invitation to partners).
- **Builds on**: Bazat 03 (four parts, the example). Focus on the formal register: lënda, drejtuar, numri i protokollit as a placeholder, and the signature block.
- **Kontrolloni**: every date, number and legal reference comes from you or from a document you name.
- **Makes**: three letter models for your office.
- **Core prompt**: "Shkresë zyrtare nga pikat kryesore" (featured), task shkruaj.

### 06 Nga mbledhja te detyrat
- **Leads**: koordinatorja.
- **Big idea**: minutes are useful for what they turn into: decisions, tasks, owners and deadlines; AI gives a clean table, and you check that every owner and deadline was actually said.
- **Misconception it corrects**: "A tidy table of tasks is a true record of the meeting."
- **Running-example moment**: from the notes of a 45-minute meeting, AI makes minutes and a task table. One task gets a deadline nobody agreed, and one pending item becomes a decision.
- **Key figure**: the notes and the task table side by side, with the invented deadline and the pending item marked.
- **Në rolin tuaj**: HR (the training plan meeting) · Financë (the quarterly budget meeting) · Koordinim (the project meeting).
- **Builds on**: the Bazat 02 check («përveç», «nëse», pending turned into decided). Here: the task table and the follow-up email; don't re-teach the check.
- **Kontrolloni**: every row has an owner and a deadline from the notes, or «e papërcaktuar».
- **Makes**: minutes, a task table and a follow-up email.
- **Core prompt**: "Procesverbal me vendime dhe detyra" (featured), task shkruaj.
- **Tools**: notes pasted into Copilot Chat; Copilot in Teams for a recorded meeting where the licence allows.

### 07 Raporti që përsëritet
- **Leads**: financieri.
- **Big idea**: in a recurring report, the table calculates and AI writes the comment; every number in the text must be traceable to a cell, and every reason must come from you.
- **Misconception it corrects**: "AI can calculate the change and explain why."
- **Running-example moment**: the quarterly spending report. AI writes "rritje 12%" when the table says 8%, and explains it with a cause that is in no document.
- **Key figure**: the report paragraph with each figure linked to its cell; the 12% and the invented cause are the two that link to nothing.
- **Në rolin tuaj**: HR (absences and trainings this month) · Financë (spending against budget) · Koordinim (project progress).
- **Builds on**: the Bazat note on tables (totals and percentages in words, not formulas).
- **Rule**: «Numrat i llogarit tabela, fjalët AI-ja.»
- **Makes**: a report template: the table with formulas, and the prompt for the comment.
- **Core prompt**: "Koment për raportin nga tabela", task raporto.
- **Tools**: Excel formulas or Copilot in Excel for the numbers; any chat for the text.

### 08 Kontrolli kundrejt rregullave (key unit)
- **Leads**: financieri.
- **Big idea**: to check a document against rules, ask AI for each rule separately, with a quote from the document or «nuk gjendet»; an "OK" without a quote is not a check.
- **Misconception it corrects**: "If AI says it's compliant, it's compliant."
- **Running-example moment**: asked whether the service contract follows the procurement rules, AI answers "po, në përgjithësi". Rule by rule, the payment term is 60 days against 30, and one required clause is missing.
- **Key figure**: the rule list with a quote or «nuk gjendet» next to each, the 60-day clause marked.
- **Në rolin tuaj**: HR (an employment contract against the template) · Financë (an invoice against the order and the contract) · Koordinim (a partner report against the donor's requirements).
- **Builds on**: the Bazat 05 routine; extends it to rules and numbers. Don't repeat it.
- **Makes**: a checklist of your rules, ready to paste.
- **Core prompt**: "Kontroll me listë rregullash, me citim", task kontrollo.

### 09 Të dhënat dhe vendimet për njerëz
- **Leads**: specialistja e burimeve njerëzore.
- **Big idea**: two lines that don't move: personal data doesn't go into AI except through the work account and only when needed, and decisions about people (hiring, evaluation, pay) are never AI's.
- **Misconception it corrects**: "It's only to sort them faster; I decide in the end."
- **Running-example moment**: HR wants AI to rank 40 CVs for an open position, and the finance officer wants to paste the payroll list to check totals. Both get the same answer for different reasons: one is a decision about people, the other is data that doesn't leave the work systems.
- **Key figure**: two lines: data (what can go in, with which account) and decisions (what AI may prepare, what only a person decides).
- **Në rolin tuaj**: HR (a job description and interview questions: yes; ranking CVs: no) · Financë (totals from the payroll: in Excel, not in a chat) · Koordinim (a participant list, anonymised before use).
- **Builds on**: Bazat 06 (cleaning a text). Adds the work account versus a personal one, and decisions about people. Mention in one sentence that in Europe AI that ranks candidates is high-risk; no legal detail.
- **Kontrolloni**: an anonymised list with names left in (`ErrorHunt`).
- **Makes**: "Rregullat e zyrës për AI", a one-page draft for the team.
- **Core prompt**: "Anonimizo para se ta ngjitni", task kontrollo.

### ★ Detyra përfundimtare (90 minutes)
- **What the participant does**: takes one of the three tasks from their week map (01), fills in the task card (02), does the task with AI using the unit that fits it (03 to 07), checks it with 08 and 09, and records the minutes before and after.
- **What they hand in or keep**: the task card, the prompt, the checked result (without personal data), and the minutes before and after. Required for the skill certificate.
- **Running-example moment**: the coordinator's monthly report, from 90 minutes to 35, with the check included in the time.
- **Ideas for visuals**: a checklist of the parts, and the before and after minutes as two bars.
