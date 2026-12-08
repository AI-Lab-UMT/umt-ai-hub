# Prompt for one unit (Claude Code)

Program rules in the program skeleton's 'Program notes' override this template (for example, AI për Mësuesit has no quiz and six steps).

A fill-in prompt for building one unit with Claude Code. It follows the way the Bazat e AI units
02 to 06 were built. Copy everything under "The prompt" into a new Claude Code session, replace
every `[bracket]`, and delete the hints in *italics*.

How to use it:
- Fill in "Unit facts" from the program skeleton (`docs/curriculum/programs/<program>.md`) and
  from your "New unit" issue.
- Write the Albanian text yourself, or mark a field `[draft]` and Claude Code drafts it following
  the style guide. Either way, the text you confirm is used exactly as written.
- Read the plan Claude Code replies with before it builds. Stop it if it changes a shared
  component or another unit.

---

## The prompt

Task: build [program name] unit [nn] "[Albanian title]" in `src/content/units/[program]/[slug].mdx`.

### 1. Orientation (no edits yet)
- Read AGENTS.md, then `docs/curriculum/shablloni-i-njesise.md`, `docs/curriculum/udhezues-stili.md`,
  `docs/curriculum/fjalorth-ai.md` and `docs/design-system.md` (learning materials and unit components).
- Read the program skeleton `docs/curriculum/programs/[program].md` and the program's entry in
  `src/data/materials.ts`.
- Study the program's existing units in `src/content/units/[program]/` and the Bazat e AI units 02 to
  06; keep the same structure, title style and use of components.
- Look at the components in `src/components/unit/` that this unit uses.
- Reply with your plan in 5 to 8 bullets and the files you will add or change. If anything is
  unclear, or you would need public text that isn't in this prompt, STOP and ask. Otherwise build.

### 2. Unit facts
- Program: [program slug, e.g. ai-per-mesuesit]
- Number: [nn] · Slug: [slug, lowercase ASCII, same as in materials.ts]
- makes: "[what the participant makes, shown in the header]"
- headline: "[the big idea as one or two sentences, each ending with a full stop]"
- description: "[one sentence for search results and sharing]"
- stepMinutes: [[s1], [s2], [s3], [s4], [s5], [s6], [s7]] *(the sum is the unit's minutes in the plan, usually 50)*
- Running example: [name], [role]. *(Every unit follows the same person from the skeleton.)*
- Albanian text: [final: use it exactly | fields marked [draft]: draft them following
  udhezues-stili.md, show them to me in your plan, and after I confirm use them exactly]

Shared content: [content that two components show, e.g. the notes in step 1 and step 3, or
"none"]. Define it once as `export const` in the MDX and pass it to each component.

### 3. The seven steps
*For each step: the title (a sentence ending with a full stop), the paragraphs (short, two to
four sentences each), and the components with their content. Name an existing component wherever
one fits.*

**Step 1: Pse ka rëndësi**
- Title: "[title]"
- Paragraph: "[the situation from the running example]"
- `Chat`: question "[what the person asks AI]", answer "[the AI answer]", checkLead "[lead]",
  check "[what the person notices]"
- Paragraph after: "[why it matters]"

**Step 2: Ideja kryesore**
- Title: "[title]"
- Paragraphs: "[...]"
- Visual: [existing component and its content, or "new component", described in section 4]
- `Callout type="[ide | kujdes | shenim]"`: "[text]" *(optional)*

**Step 3: Demonstrim**
- Title: "[title]"
- Paragraphs: "[...]"
- Component: [component and its content, with the expected result]

**Step 4: Ushtrim**
- Title: "[title]"
- `Exercise`: minutes [n], mode "[e.g. Vetëm, pastaj në çift]", steps (3 to 5, each a title and a
  text): "[...]", warning "[the data warning for this exercise]"

**Step 5: Kontrolloni**
- Title: "Kontrolloni veten."
- Intro: "Dy situata nga puna. Zgjidhni përgjigjen që do të jepnit ju. Nuk ka notë, vetëm shpjegim."
- `Quiz`, two questions, at least one about checking AI output. For each: q "[...]", three options,
  correct [0 | 1 | 2], ok "[why the right answer is right]", no "[what the wrong answers miss]"

**Step 6: Si ta përdorni në punën tuaj**
- Title: "[title]"
- `RuleCard`: eyebrow "Rregulli juaj i [parë | dytë | ...]", rule "[the rule, two short lines]",
  text "[...]", promptLabel "Prompt · [name]", prompt "[the copyable prompt, with [vendmbajtëse]
  in brackets]", highlightBrackets
- Optional, under a `###` sub-heading: `ChecklistCard` or `PromptLibrary` with "[...]"
- `Callout type="puna"` (Në punën tuaj), where it helps: "[the same idea in another subject or
  school level]"

**Step 7: Ku gabon**
- Title: "[title]"
- Paragraph: "[one line]"
- `Risks`: four items, each a title and a text: "[...]"

#### Example of a filled step
From Bazat e AI unit 06, step 3:

> **Step 3: Demonstrim**
> - Title: "E njëjta ndihmë, pa emrat."
> - Paragraph: "Elira e provon sërish, këtë herë si duhet. Para se ta ngjitë, heq gjithçka që tregon kush është klienti."
> - `RedactDemo`: segments from the shared `PASTE`; actions "Hiqni të dhënat personale" and
>   "Shikoni përgjigjen"; captions:
>   1. "Pesë të dhëna personale. Asnjëra nuk i duhet AI-t për të shkruar përgjigjen."
>   2. "Emrat bëhen vendmbajtëse. Shënimi për faturat e papaguara hiqet krejt, sepse nuk ka lidhje me ankesën."
>   3. "Përgjigjja është po aq e mirë. Elira e kopjon në emailin e saj dhe vendos vetë emrin e klientit."
> - `Callout type="ide"`: "AI-t i duhet ankesa, jo klienti."

### 4. New components
[none | for each: name, what it shows step by step, its props, its states and motion, and how it
looks without JavaScript]

Only when no existing component fits. Follow "New components" in CONTRIBUTING.md: design
system only, all text through props, added to `docs/design-system.md` and to the component list in
`docs/curriculum/shablloni-i-njesise.md`. Don't change existing components; if one would need
to change, stop and ask.

### 5. Rules
- Follow `docs/design-system.md`. No new colors, fonts or visual styles.
- All internal links through `url()` (in MDX, the `TextLink` component).
- Motion plays once or on interaction and respects `prefers-reduced-motion`.
- The page makes sense without JavaScript.
- Visible focus states; touch targets at least 44px.
- Albanian text: no em dashes, curly quotes (“ ” and « »), curly apostrophe (’).
- Invented people, schools and data only.
- Don't change other units or shared components.

### 6. Checks
- `npm run build` and `npm run check:links` pass.
- Look at the unit at 1440px and at 390px: no horizontal scroll, nothing cut off.
- Try every interaction: answers, buttons, copy, print, back and forward.
- JavaScript off: every step still reads well. Reduced motion: nothing animates.
- The program overview and the program page show the unit as available, with a link.
- Other units look and behave exactly as before.

### 7. Delivery
- Commits: new components first ("Add [Component]"), then the unit
  ("Add [program name] unit [nn]: [title]").
- Add "- [ ] Language pass on [program name] unit [nn]" to the next tasks in `docs/roadmap.md`.
- Push the branch `unit/[program short]-[nn]-[slug]` and open a pull request that closes #[issue].
- Finish with a short summary: what changed, anything you were unsure about, and the screenshots
  to attach to the pull request (new components at 1440px and 390px).
