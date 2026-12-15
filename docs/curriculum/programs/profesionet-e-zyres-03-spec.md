# Build spec: Profesionet e Zyrës, unit 03 «Nga dokumenti te tabela»

The reference unit of the office programme. The other units are written from it, so it sets the
pattern: short text, and figures that carry the main ideas.

- **Design reference (text is final):** `docs/design/zyra-03-nga-dokumenti-te-tabela.html`. Open it
  in a browser. The dark panel at the top describes the board and is not part of the page.
  Copy every Albanian sentence from it exactly. A language pass comes later, so don't reword.
- **Figures:** `src/assets/units/profesionet-e-zyres/nga-dokumenti-te-tabela/*.svg`. Hand-made,
  final. Render them **inline** (import with `?raw` and `set:html`), not as `<img>`, so they use the
  site fonts. Each has its own `role="img"` and `aria-label`; the triad pieces are `aria-hidden`.
- **Programme document:** `docs/curriculum/programs/profesionet-e-zyres.md`, unit notes for 03.
- **Exercise folder:** `public/materiale/profesionet-e-zyres/dosja/` and `dosja-e-ushtrimeve.zip`.

## Frontmatter

- program `profesionet-e-zyres`, slug `nga-dokumenti-te-tabela`, model `tutorial`
- headline: «AI e bën tabelën në dy minuta. Boshllëqet i mbush vetë.»
- makes: «Një tabelë e kontrolluar dhe prompt-i për dokumentet tuaja»
- readMinutes 25, practiceMinutes 25, needs: «dosja e ushtrimeve»
- openerNote: «Kjo njësi mbështetet te Bazat e AI, njësia 03: prompt-i me detyrë dhe format.»
- sections: Situata 3, Pse ndodh 10, Shembull i plotë 12, Provojeni 15, Kontrolloni 8, Merrni me vete 2
- outcomes and summary: as in the reference (three each).
- description: «Njësia 03 e AI për Profesionet e Zyrës: si të nxirrni një tabelë nga shumë dokumente pa e lënë AI-n të plotësojë boshllëqet, dhe si ta kontrolloni rastësisht.»

## Section by section

| # | figure | how to build |
|---|---|---|
| 1 Situata | Figura 1 | `fig1-tabela-e-plote.svg` in `Figure`. Margin `Note` after the second paragraph (the tools note). |
| 2 Pse ndodh | Figura 2 | Three cards in a pale panel: each card = the triad SVG + coloured dot + title + one line (Lexon green #2F7A6C, Plotëson amber #E0A040, Llogarit terracotta #9A4A36). A small `Triad` component or plain markup; three columns on desktop, one on mobile. |
| | Figura 3 | `fig3-numri-i-shpikur.svg`, with the margin note before it. Then the `Callout type="kujdes"`. |
| 3 Shembull i plotë | Figura 4 | Existing `AnnotatedPrompt` with the four numbered parts and their notes. |
| | Figura 5 | **New `DocToTable`** (below). |
| | «Në rolin tuaj», Figura 6 | **New `RoleTabs`** (below). |
| 4 Provojeni | | Download button for `dosja-e-ushtrimeve.zip` (use `url()`), margin note with the tool rule, five steps with the existing `Step` component (or the pattern other tutorial units use). |
| 5 Kontrolloni | Figura 7 | `fig7-kontroll-rastesisht.svg`. |
| | Figura 8 | Existing `ErrorHunt`: the five-row table from the reference; the three errors are fatura-02 Totali (139.000), fatura-04 TVSH (6.720, with total 40.320) and fatura-07 Nr. (AC-2026-1192), each with the «why» text in the style of Bazat 03. If `ErrorHunt` only takes text lines, extend it with a table mode rather than faking it. |
| 6 Merrni me vete | | `RuleCard` «Mos e lini AI-n të mbushë boshllëqet.», the two prompts in `PromptList`, `Summary`, link to unit 04 (shows as «Së shpejti» while it doesn't exist). |

## New components (generic, reusable by units 04 to 09)

**`DocToTable`**: a two-state figure. Props: `states` (two items, each `{ label, columns, rows, note? }`),
`sources` (items `{ svg, marker, text }`, shown under state one only). A cell can be marked `bad`
(terracotta, with a numbered marker), `missing` (amber dashed pill, e.g. MUNGON) or `fixed` (green).
The switch is a real segmented control (buttons with `aria-pressed`), works with the keyboard, and
with JavaScript off shows both states one after the other. Tables scroll sideways on narrow
screens inside their card, the page never scrolls sideways. Data for unit 03: the two tables, the
two source SVGs (`fig5-burimi-fatura-02.svg`, `fig5-burimi-fatura-07.svg`) and the AI's list at the end,
all as in the reference.

**`RoleTabs`**: «Në rolin tuaj», three tabs: Burime njerëzore · Financë · Koordinim. Each tab: a left
slot for a small visual (the email snippets, a short text, the registrations mini table) and a right
side with the situation (2 or 3 sentences) and a `CopyPrompt`. Proper tabs (`role="tablist"`, arrow
keys); with JavaScript off all three panels show, each with its heading.

## Prompts

In `PromptList`, both core:
- «Tabelë nga dokumentet»: the prompt from the reference, `core: true`, `task: 'nxirr'`,
  `featured: true`, `when: 'Kur keni shumë dokumente të ngjashme dhe ju duhet një tabelë.'`,
  `check: 'çdo MUNGON dhe tre rreshta të zgjedhur rastësisht, kundrejt dokumenteve.'`
- «Kontroll rastësisht»: `core: true`, `task: 'kontrollo'`,
  `when: 'Pasi AI ka bërë një tabelë nga dokumentet tuaja.'`,
  `check: 'krahasoni vetë citimet me dokumentet; AI nuk e korrigjon tabelën.'`

The three role prompts stay in `RoleTabs` and are not core prompts. If the office programme has no
prompt tasks yet (`nxirr`, `kontrollo`, and the others from the programme document), add them.

## Materials entry

Add the office programme to `src/data/materials.ts`, following the programme document: the nine
units and the final task with their stages and minutes, only unit 03 written (the rest show
«Së shpejti»). Resources: the exercise folder zip as a link. This makes the programme appear on
/materiale/ and its prompts page.

## Checks

`npm run build`, `npm run check:links`, then look at the page at 1440 and 390: no sideways scroll,
figures sharp, the switch and tabs work by mouse and keyboard, reduced motion respected. No em dashes.
