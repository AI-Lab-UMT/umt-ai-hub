# Prompt for one unit (Claude Code)

A fill-in prompt for building one tutorial unit with Claude Code
(decision [0006](../decisions/0006-tutorial-units.md)). It follows the way AI për Mësuesit
unit 01, the reference unit, was built. Copy everything under "The prompt" into a new Claude
Code session, replace every `[bracket]`, and delete the hints in *italics*.

Program rules in the program skeleton's "Program notes" override this template.

How to use it:
- Fill in "Unit facts" from the program skeleton (`docs/curriculum/programs/<program>.md`) and
  from your "New unit" issue.
- Write the Albanian text yourself, or mark a field `[draft]` and Claude Code drafts it following
  the style guide. Either way, the text you confirm is used exactly as written.
- Read the plan Claude Code replies with before it builds. Stop it if it changes a shared
  component or another unit.

## Core prompts

"Prompt-et kryesore" (`/materiale/<program>/prompte/`) shows the program's best prompts by task.
A core prompt is marked where it lives, in the unit, so there is one text to maintain. The
curriculum lead decides which prompts are core. Mark one only if it works for someone who has
not read the unit.

On a `PromptList` item, after `prompt`:

```js
core: true,
task: 'krijo',
when: 'Kur një material është i vështirë për disa nxënës.',
check: 'asnjë pyetje nuk mungon dhe përmbajtja nuk ka ndryshuar.',
```

On `CopyPrompt` (the model), after `prompt`:

```mdx
core
task="krijo"
when="Kur doni pyetje vetëm nga teksti i kapitullit."
check="çdo përgjigje e saktë ka citim nga teksti."
featured
```

- `task`: the id of one of the program's `promptTasks` in `src/data/materials.ts`.
- `when`: one line that starts with "Kur…" or "Para se…" and ends with a full stop.
- `check`: one line that follows "Kontrolloni:", so it starts with a lowercase letter.
- `featured`: the prompts in the strip on the materials overview. Mark exactly three in a program
  with core prompts (the strip says "Tri për të filluar"); more than three fail the build.
- Write the values as plain text in quotes, not as variables.

The card's address is the slug of the title without "Modeli · " (`#kuiz-nga-kapitulli`), so
renaming a core prompt changes its link. The build fails, naming the unit and the prompt, when a
field is missing, the task is unknown, or two core prompts of a program get the same address.

The pill, the link and the card at the end of the unit appear by themselves. A unit with a core
prompt therefore has no `ButtonLink` to the prompts page; a unit without one ends with
`<ButtonLink href="/materiale/<program>/prompte/" finish>Hapni prompt-et kryesore të programit</ButtonLink>`.

---

## The prompt

Task: build [program name] unit [nn] "[Albanian title]" as a tutorial unit in
`src/content/units/[program]/[slug].mdx`.

### 1. Orientation (no edits yet)
- Read AGENTS.md, then `docs/decisions/0006-tutorial-units.md`, `docs/curriculum/shablloni-i-njesise.md`,
  `docs/curriculum/udhezues-stili.md` ("Tutorial voice"), `docs/curriculum/fjalorth-ai.md` and
  `docs/design-system.md` (tutorial units and their components).
- Read the program skeleton `docs/curriculum/programs/[program].md` (its "Program notes" and this
  unit's notes) and the program's entry in `src/data/materials.ts`.
- Study the reference unit `src/content/units/ai-per-mesuesit/plani-i-ores-mesimore.mdx` and the
  program's other tutorial units; keep the same structure, title style and use of components.
- Reply with your plan in 5 to 8 bullets and the files you will add or change. If anything is
  unclear, or you would need public text that isn't in this prompt, STOP and ask. Otherwise build.

### 2. Unit facts (frontmatter)
- program: [program slug] · slug: [slug, lowercase ASCII, same as in materials.ts] · model: tutorial
- makes: "[what the participant makes]"
- headline: "[the big idea as one or two sentences, each ending with a full stop]"
- description: "[one sentence for search results and sharing]"
- readMinutes: [n] · practiceMinutes: [n] *(together: the unit's minutes in materials.ts)*
- needs: "[what the reader needs, after "Ju duhet:"]"
- openerNote: "[optional margin note next to the opener, for example what the unit builds on]"
- sections: situata, pse, shembull, provojeni, kontrolloni, merrni, with labels
  [Situata, Pse ndodh, Shembull i plotë, Provojeni, Kontrolloni, Merrni me vete] and minutes
  [n, n, n, n, n, n] *(change a label only when the topic needs it)*
- outcomes (three, completing "Në fund të njësisë do të dini:"): "[...]", "[...]", "[...]"
- summary (three lines): "[...]", "[...]", "[...]"
- Running example: [name], [role]. *(Every unit follows the same person from the skeleton.)*
- Albanian text: [final: use it exactly | fields marked [draft]: draft them following
  udhezues-stili.md, show them to me in your plan, and after I confirm use them exactly]
- Core prompts: [none | title, task, when, check, featured for each, as in "Core prompts" of
  docs/curriculum/prompt-per-njesine.md] *(decided by the curriculum lead)*

Shared content: [content that two components show, for example the AI output in figure 1 and in
the ErrorHunt, or "none"]. Define it once as `export const` in the MDX and pass it to each.

### 3. The six sections
*For each section: the title (a full sentence ending with a full stop), the paragraphs (real
explanation, not captions for the visuals), the margin notes (`Note`), and the figures with
their number, content and caption. Name an existing component wherever one fits.*

**1 · Situata** (`<Section id="situata">`)
- Title: "[title]"
- Paragraph: "[the work moment, short: what the person asks and what AI gives]"
- Figure 1: [the AI output, e.g. `PlanTable` label "[...]" with rows "[label / text]", the row
  to highlight]. Caption: "[what to notice]"
- Paragraphs: "[what the person notices]", "[the question the next section answers]"

**2 · Pse ndodh** (`<Section id="pse">`)
- Title: "[title]"
- Paragraphs, in real prose: "[why it happens]" *(a link back to an earlier unit goes in a `Note`)*
- The key figure, Figure 2: [component (`FlowDiagram`, `CompareColumns`, …) and its content].
  Caption: "[what to notice]"
- Sub-headings (`###`) and further figures if needed: "[...]"
- `Callout type="kujdes"` (the unit's one): "[text]"

**3 · Shembull i plotë** (`<Section id="shembull">`)
- Title: "[title]"
- Paragraph: "[...]"
- `AnnotatedPrompt` label "[...]": lines "[text]" with markers [1..n], notes "[title]. [text]"
- Figure N: the complete result. Caption: "[what changed and why]"
- Paragraph with a margin note: "[...]" / Note: "[...]"

**4 · Provojeni** (`<Section id="provojeni">`)
- Title: "[title]"
- Paragraph: "[time and what you need]"
- Numbered list (3 to 5 steps) in a `Row`, with the data warning as its `Note`: "[...]"
- `CopyPrompt` label "[Modeli · ...]", prompt "[the model, with [fields] in brackets]", with a
  `Note` for pair work in class: "[...]"

**5 · Kontrolloni** (`<Section id="kontrolloni">`, the key section)
- Title: "[title]"
- Paragraph: "[what to look for, and how many problems there are]"
- Figure N: `ErrorHunt` reportTitle "[...]", notesTitle "[...]", notesCaption "[...]"; for each
  line: text, error type (or correct), notes lines, explanation; the pre-found one with
  `found: "[E gjeti ...]"`; one correct line that looks wrong (the trap). Caption: "[...]"
- Paragraph: "[...]"
- `ChecklistCard` title "[...]", steps (four: q / text), note "[...]", footer "UMT AI Hub · [program]"

**6 · Merrni me vete** (`<Section id="merrni">`)
- Title: "[title]"
- `RuleCard eyebrow="Rregulli" rule="[two short lines]"`
- `### Përmbledhje` and `<Summary />`
- `### [Tri prompt-e për ...]`: `PromptList` items (title / one line / the full prompt with
  context, task and format), with a `Note` if useful
- `### Ku gabon AI [me ...]`: one paragraph with four bold lead words ("**[Titulli].** [text]"),
  with a `Note` "**Në punën tuaj.** [the same idea in another subject, school level or workplace]"

#### Example of a filled section
From AI për Mësuesit unit 01, section 4:

> **4 · Provojeni**
> - Title: "Skeleti për orën tuaj të radhës."
> - Paragraph: "Tani me orën tuaj. Ju duhen dhjetë minuta dhe programi i lëndës."
> - Numbered list: "Zgjidhni një orë që do ta jepni këtë javë." · "Shkruani rezultatin e të
>   nxënit me një folje që shihet." · "Kopjoni nga programi rreshtat e temës dhe shënoni çfarë
>   vjen pas." · "Plotësoni kllapat në modelin më poshtë dhe dërgojeni te mjeti juaj i AI."
>   Note: "Mos shkruani emra nxënësish. Për klasën mjaftojnë numri, niveli dhe mjetet."
> - `CopyPrompt` label "Modeli · Skelet për një orë mësimi", with the model prompt.
>   Note: "Në trajnim: shkëmbejeni skeletin me partnerin dhe kontrollojeni me katër pyetjet e
>   hapit tjetër."

### 4. New components
[none | for each: name, what it shows, its props, its states and motion, and how it looks
without JavaScript]

Only when no existing one fits. Follow "New components" in CONTRIBUTING.md: design system only,
all text through props, added to `docs/design-system.md` and to the component list in
`docs/curriculum/shablloni-i-njesise.md`. Don't change existing components; if one would need
to change, stop and ask.

### 5. Rules
- Follow `docs/design-system.md`. No new colors, fonts or visual styles.
- The explanation carries the weight; one key figure connects the ideas.
- Figures numbered in order, each caption saying what to notice. Margin notes instead of boxes.
  One `Callout type="kujdes"`.
- All internal links through `url()` (in MDX, the `TextLink` component).
- Motion plays once or on interaction and respects `prefers-reduced-motion`.
- The page makes sense without JavaScript.
- Visible focus states; touch targets at least 44px.
- Albanian text: no em dashes, curly quotes (“ ” and « »), curly apostrophe (’).
- Invented people, schools and data only.
- Don't change other units or shared components.

### 6. Checks
- `npm run build` and `npm run check:links` pass.
- Look at the unit at 1440px and at 390px: the opener, the sidebar lighting the section being
  read, every figure, the margin notes (beside the text on wide screens, under it on phones),
  no horizontal scroll.
- Try every interaction: copy (the model and each prompt in the list), the error hunt (all
  found, only the trap, nothing, reset), the checklist (copy and print), finish, next.
- JavaScript off: every section reads well, figures included. Reduced motion: nothing animates.
- The program overview and the program page show the unit as available, with a link.
- Other units look and behave exactly as before.

### 7. Delivery
- Commits: new components first ("Add [Component]"), then the unit
  ("Add [program name] unit [nn]: [title]").
- Add "- [ ] Language pass on [program name] unit [nn]" to the next tasks in `docs/roadmap.md`.
- Push the branch `unit/[program short]-[nn]-[slug]` and open a pull request that closes #[issue].
- Finish with a short summary: what changed, anything you were unsure about, and the screenshots
  to attach to the pull request (new components at 1440px and 390px).
