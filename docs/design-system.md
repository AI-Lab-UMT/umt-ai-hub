# Design system

**Status:** locked on 2026-12-01 (home page design "Ballina v2"); updated 2026-12-02 with the
program, organizations and learning materials patterns.
Do not introduce new colors, fonts or visual styles without a decision record in `docs/decisions/`.
The reference mockup is a private design canvas owned by the curriculum lead; ask for access.

## Principles
- Premium, calm and institutional; it must not look like an AI startup.
- Light first: white and pale blue-gray surfaces, navy for structure, color in small doses.
- Color comes from the five program colors; everything else stays neutral.
- Show real things (people, programs, steps), never abstract "intelligence" imagery.

## What to avoid
- Gradients, glows, neon, glass effects (the only exceptions: the headline highlighter, and on the core prompts page the hero's fade from white to the program's pale tint and the fade of a cut prompt, see below).
- Abstract AI imagery: networks, brains, robots, particle fields, glowing screens.
- Dark-mode-first heroes and cream or paper backgrounds.
- Serif-accent "editorial AI" headlines, emoji, typewriter or chat-bubble effects.
- Thin, generic cards with no real information.

## Colors

### Brand and neutrals
| Token | Hex | Use |
|---|---|---|
| navy | #0B113C | Headings, primary buttons, navy surfaces (leaders card, footer) |
| sky | #00ACFD | Accent only: highlights, active states. Never as text on white (contrast 2.5:1) |
| sky-text | #0072B5 | Eyebrow labels and links on light backgrounds |
| text | #3D4466 | Body text |
| text-secondary | #4A5170 | Supporting text |
| label | #5A6185 | Small uppercase labels |
| meta | #6A7394 | Numbers and metadata |
| white | #FFFFFF | Main background, cards |
| surface-pale | #F4F7FB | Alternate sections (about, method) |
| border | #E3E8F0 | Card borders |
| border-strong | #D5DDE8 | Timeline line, chip and circle borders |
| highlight | #BFE8FC | Headline highlighter stroke |
| sky-soft | #D7EDF9 | Soft sky surfaces (organizations band, method emphasis) |
| sky-soft-border | #9FD4F2 | Border on sky-soft elements |
| brass | #D3B160 | On navy only: curriculum credit, leaders emblem |
| footer-text | #C9D0EA | Body text on navy |
| footer-label | #8E97C2 | Labels on navy |

### Program colors and emblems
| Program | Card surface | Emblem colors | Secondary text |
|---|---|---|---|
| Bazat e AI | #D7EDF9 | navy + #0096DB | #2F4766 |
| AI për Mësuesit | #F5DFD5 | #B4644F + navy | #4E3A36 |
| Profesionet e Zyrës | #D5EAE4 | #2F7A6C, #7FB5A8 + navy | #2E4A44 |
| Ekipet Teknike | #E0E1F5 | #5457A6 + navy | #3B3E66 |
| AI për Drejtuesit | #0B113C (navy) | #D3B160 (brass), #3A4580 | #C9D0EA, title white |

Each program also has an `accent` (checks, progress lines, the key step) and a `pale` tint
(hero pills, path strip, learning path background, contact card), set in its content file: Bazat #0096DB / #EEF7FC,
Mësuesit #B4644F / #FBF1EC, Zyra #2F7A6C / #EDF6F3, Teknike #5457A6 / #F1F1FA,
Drejtuesit #B8913A / #F3F1EA.

### Learning materials: visual language
Four signs with a fixed meaning in every unit and diagram (shown to learners on the overview):
| Sign | Look | Meaning |
|---|---|---|
| AI output | white card, 1.5px sky (#00ACFD) border | a proposal, not a fact |
| Your check | #FFFDF7 card, brass (#D3B160) border and mark | something the person verifies |
| Your decision | navy (#0B113C) | the step the person takes |
| Personal data | #FBEDE7 with dashed #D9876F border, text #9A4A36 | never given to AI |

Other materials colors: callout "Kujdes" #FFF6E8 with #E0A040 bar; callout "Në punën tuaj"
white with the standard border and a navy bar; "Ku gabon" tiles #FFF9F0 with #F2DFC0 border;
done and correct states #2F7A6C on #E6F3EF. A document or source shown inside a unit is navy
(navy frame or bar, #EEF0F6 tint for a lit passage, navy reference pills).

Emblems are line drawings built from the thick U-bars of the UMT logo
(viewBox 0 0 120 90, stroke width 9 to 12, square ends):
- Bazat e AI: an outer frame with an inner U (the UMT mark, simplified).
- AI për Mësuesit: an open book with a navy spine.
- Profesionet e Zyrës: stacked documents with text lines.
- Ekipet Teknike: brackets with three connected nodes.
- AI për Drejtuesit: a compass circle with a brass arrow.

## Typography
- **Headlines and UI:** Plus Jakarta Sans, weights 600 to 800.
- **Body text:** Inter, weights 400 and 500.

| Role | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| H1 (hero) | clamp(40px, 5.2vw, 68px) | 800 | 1.04 | -0.035em |
| H2 (section) | 46px | 800 | 1.08 | -0.03em |
| H3 (card) | 20 to 28px | 800 | 1.15 | -0.02em |
| Eyebrow | 13px, uppercase | 700 | normal | 0.14em, color sky-text |
| Body large | 17 to 19px | 400 | 1.55 to 1.65 | normal |
| Body small | 14 to 15px | 400 | 1.5 | normal |
| Field label | 11.5 to 13px, uppercase | 700 | normal | 0.1em |

## Spacing, radius and shadows
- Container: max width 1280px, side padding 32px.
- Section padding: 110px top and bottom (hero: 56px top).
- Grid gaps: 18 to 24px; card padding 22 to 26px.
- Radius: buttons 10px, chips 999px (pill), cards 18 to 22px, large bands 28px.
- Card shadow (resting): `0 1px 2px rgba(11,17,60,.06), 0 14px 32px rgba(11,17,60,.12)`.
- Card shadow (hover): `0 2px 4px rgba(11,17,60,.06), 0 28px 48px rgba(11,17,60,.18)`.

## The AI Hub mark
"U e dyfishtë": a small U inside a larger one (`src/components/HubMark.astro`, props `size` and
`inverse`). On light: navy #0B113C outside, #0096DB inside. On navy (`inverse`): white outside,
sky #00ACFD inside.
- **Use:** in the header after the UMT logo and the divider, followed by "AI Hub"; as the tab and
  app icon (the inverse mark filling 70% of a navy square, `public/favicon.svg`). After a change,
  make `favicon.png` (32px) and `apple-touch-icon.png` (180px, square corners) from the SVG again.
- **Don't** alter the UMT logo in any way: no recolouring, stretching, cropping or merging with
  the mark. It never shrinks to make room; other header items give way.
- **Don't** use the mark in the header without the UMT logo, and don't use it as a program emblem,
  a bullet or a background shape.
- **Don't** change its colours, proportions or stroke, and don't draw it smaller than 16px.

## Motif: UMT U-bars
- The large, faint U shape is used in one place only: the footer (#141B4D on navy).
- Since 2026-12-15 it is not used behind any other section: white and pale surfaces stay plain.
- The emblems, the logo mark on checklist cards and the drawing on the 404 page are content,
  not decoration, and stay.

## Components
1. **Header:** color UMT logo, divider, the AI Hub mark (26px, 22px on phones) and the "AI Hub"
   wordmark on one centre line, navigation, the primary "Për organizatat" button. At 380px and
   below the wordmark goes and the mark stays. The materials header has the same lockup; on
   phones it shows the UMT logo only.
2. **Hero (home v3, 2026-12-14):** plain white, no background motif. Centered question (H1)
   with a highlighter on the key phrase, the need chooser, a short muted line (14.5px,
   `--color-meta`), and the hand of cards. Fits above the fold at 1366x768.
   - **Need chooser** (`NeedChooser.astro`, data in `src/data/needs.ts`): a white field up to
     640px wide and 64px tall (radius 18px, standard border, soft shadow; sky border and a
     4px sky ring on focus) with a search icon, the bold prefix "Dua të", the input and a
     navy "Gjeni programin" button inside on the right (an arrow-only button below 560px).
     When empty and unfocused, an example need in `--color-meta` rotates every 2.6s with a
     thin sky-text caret (the first example only, and no blinking, under reduced motion).
     The list opens under the field: white panel, radius 18px, deep shadow, a small
     "DUA TË…" label, then one row per need (16px navy text) with the program as a pill in
     its surface colour and text colour (white on navy). The highlighted row is
     `--color-surface-pale` with a 3px sky bar. It is a combobox (listbox, options,
     `aria-activedescendant`); typing filters without case or accents; no match shows
     "Nuk e gjetëm." with a link to the programs. Without JavaScript the needs show as a
     two-column list of links under the field (one column on phones).
3. **Hand of cards:** five program cards in a flat arc. Each card: a band (the top ~38%) in
   the program's surface colour with the emblem on a soft white circle (78% white; 10% on the
   navy AI për Drejtuesit band), then a white body with the name, the one-line text and an
   arrow in the program's accent. No metadata line. Bazat e AI sits in the middle, slightly
   larger, with a small "Nisni këtu" pill (in its surface colour) right above its name, lined
   up with the text; its emblem is centred like the others. The cards are spaced so only
   their corners come close (a step of 1.08 card widths, 3.5° per position, the side cards a
   little further out): no card ever covers another card's text from 1024px up, and on
   narrower screens the cards get smaller (172 to 232px wide) rather than overlapping more.
   Hover or focus straightens and lifts a card and deepens its shadow (shadow only under
   reduced motion). On load the cards spread from a stack (wide screens only). Below 1024px
   the cards become a horizontal swipe row (scroll snap, no rotation).
4. **Profile chips:** removed from the hero (2026-12-01).
5. **About section:** white. Two columns: text on the left, the photo on the right as a
   rounded image (radius 28px, 4:3), no gradient or overlap. Under both, the three proof
   points as one quiet row between hairlines, thin vertical dividers between them: icon, bold
   title (17px) and one line each; no cards or shadows. On phones everything stacks, with
   horizontal dividers.
6. **Program grid:** on `--color-surface-pale`, shared facts as white pills above the grid.
   Three columns from 1240px, two below, one on phones; the five programs in order, then the
   organizations card. A program card is one link (the name's link `::after` covers the
   card): an 84px band (72px on phones) in the program's surface colour with the emblem on a 50px white circle
   at the left and the path badge as a white pill at the right ("Nisni këtu", "Pas Bazave",
   "Program më vete"; a translucent white pill on the navy band); then the name (21px), the
   program's `short` text, the three `page.outcomes` with checks in the program's accent, and a bottom
   row above a hairline: clock + duration, users + `audienceShort`, award + "Certifikatë",
   and an accent arrow that moves 4px on hover. Hover lifts the card 4px with a soft shadow
   (no lift under reduced motion). The organizations card: white with a 1.5px dashed border,
   a light grey (#EDF0F5) band with a users icon on a white circle and the badge
   "Për organizatat", three checks and "Shikoni ofertën" with the arrow.
   Gap 28px (18px on phones); about 340px per card at 1440px.
7. **Method (interactive, 2026-12-15):** white section, `Method.astro` and `MethodCard.astro`,
   content in `src/data/method-preview.ts` (the example is Bazat e AI unit 03, "Prompt-i i
   mirë", since the home page speaks to every program). The head has two columns on one baseline: eyebrow
   and H2 (kept to two lines) on the left, the intro and the principles with middle dots
   ("Ju vendosni" in sky-text) on the right, never higher than the heading.
   - **Steps:** the six sections of a tutorial unit on a thin line: icon (22px) in a 48px
     circle, number, title, one line. The active one is navy with a white icon and a 6px
     sky-soft ring, earlier ones are sky-soft, later ones white; a sky line fills to the active
     icon. Step 05 keeps its tag "Hapi më i rëndësishëm" (sky-soft) under the title.
   - **Wide screens:** the steps are tabs over one pale panel (radius 26px). They open on click,
     focus, hover (after 90ms) and arrow keys; nothing plays by itself. The panel keeps the
     height of its tallest preview: label, title and text on the left, a small white card on the
     right (a short chat with the invented dates in the soft red of AI për Mësuesit, the four
     parts of a prompt, an annotated prompt with a legend, numbered steps, a checklist, a navy
     rule card), and under a hairline the source of the example and the link to the unit.
   - **900px and below:** an accordion; each preview opens under its step, one at a time, step 01
     open at first. The tapped step keeps its place on the screen.
   - **Without JavaScript:** a plain list and the preview of step 01.
8. **Organizations band:** sky-soft rounded band (it stays pale, since the footer below is
   navy) with heading, text, the primary button and the text link "Shikoni ofertën →", and
   three numbered steps in white cards.
9. **Footer:** navy, white UMT logo, short description, curriculum credit in brass
   (the only place the credit appears), link columns, copyright.

10. **Program page (v2, 2026-12-15):** one template for the five programs; white and the
    program's pale colour alternate. Every section below is in `src/components/program/`.
    - **Header** (`ProgramHero`): white for every program, no colour field, no fade, no
      parallax. Two columns (1fr / 1.02fr, 72px gap): breadcrumb, eyebrow in the program's text
      colour (Drejtuesit: the accent mixed 70% with navy, 5:1 on white), navy H1, outcome and
      three pills on the pale colour with accent checks; on the right the photo (radius 26px,
      up to 420px tall, soft shadow) over a block in the surface colour (radius 30px) offset
      36px down and left, with the emblem in an 84px circle on that corner (white; navy for the
      dark program). The crop follows `page.photoPosition`. Below 860px the photo comes first,
      with a 16px offset and a 52px circle.
    - **Facts bar** (`FactsBar`): a white card (radius 22px) 40px below the photo frame: four
      facts with icons and hairlines, each value on one line; after a hairline, the
      secondary button "Hapni materialet" and the primary "Shprehni interesin". For programs
      without materials yet, the first one opens the materials index. Below
      1120px the facts form a 2×2 grid; below 860px the buttons go under the facts, side by
      side; on phones they stack at full width. Both buttons always have the same width.
    - **Për kë është** (`Audience`): audience tiles with a program-colour line drawn across the
      top on reveal, then the **path strip** (`PathStrip`) on the pale colour: program chips
      (42px emblem tile, name, muted duration) and one line of text with its first sentence in
      bold. The current program's chip is white with a 1.5px accent border; the others link to
      their pages. Chips come from `requiresBasics` and `page.ticket.duration`, the text from
      `page.pathNote`.
    - **Çfarë do të mësoni** (`LearningPath`): pale background, no motif. Four columns on one
      row grid (CSS subgrid: tag, icon, number, verb, text, units), so every row lines up and
      the first units start on one line; the line runs through the icon centres. Icons are 64px
      white circles; the key stage has the navy "Hapi më i rëndësishëm" pill above a 72px navy
      circle with a white icon and an 8px solid ring. For programs with materials, each stage
      lists its units as compact rows (radius 14px, 44px tall): a written unit is a white row
      with an accent arrow, an unwritten one is faded (dashed outline on the pale tint, no
      badge, not a link). When a regular unit (not the final task) is unwritten, one centered
      muted line under the stages says "Njësitë e zbehura vijnë së shpejti."; a centered row
      below holds the primary button and a text link. Two columns below 900px, one on phones.
    - **Çfarë përfitoni** (`Takeaways`): white. Four drawn objects, tilted 1.5°, on a dotted
      panel in a 2×2 grid; objects sit in areas of equal height (188px or the tallest of the
      row), so the captions of a row share a line. Programs with core prompts have a link card
      on the pale colour.
    - **Si zhvillohet** (`Logistics`): a panel in the surface colour with four white tiles.
    - **Pyetje të shpeshta** (`Faq`): on white, no panel. The contact card (radius 24px, pale
      colour) has a 260px "?" in the surface colour cut by its corner (Drejtuesit: a 22% tint of
      the accent, so the text stays readable), the email, the primary button and, under a
      hairline, the link to the organizations page. The question list is the shared one
      (`FaqList`, item 13) with a thin border on each card.
    - **More programs** (`MorePrograms`): small home grid cards: a 76px band in the surface
      colour with the emblem on a white circle (translucent on navy), name, short text and
      "Shikoni programin →"; the whole card is one link.
11. **Organizations page:** plan card in the header; plan builder (tabs, team lanes, program
    blocks that grow on tab change); horizontal steps; bordered inclusion grid; two drawn
    certificates on a warm panel; FAQ (item 13); a pale sky closing band (#E4F2FB, radius 28px,
    never navy, because the navy footer follows) with navy text, the primary button, the email
    line and the three next steps as white tiles.
12. **Learning materials:** materials header (logo, "Materialet" pill, links); overview with a
    progress card, "Çfarë krijoni" and the running example, an idea map (programs that have
    one), the unit map, visual-language legend. The idea map (`IdeaMap.astro`, `ideaMap` in
    `materials.ts`) sits on a pale band: eyebrow, H2 and intro, then a navy hub (radius 26px,
    the idea in white, 26px heading) with one white spoke card per stage, two on each side,
    joined to the hub by 1.5px lines that draw on reveal. A spoke shows the stage circle and
    verb, what the idea does in that stage and the units (mono); the key stage has a sky
    border, a sky-soft circle and the "Hapi më i rëndësishëm" tag; each spoke links to its
    stage band (`#etapa-<stage id>`). Below 760px the hub sits on top and the spokes follow
    as a list along a vertical line. The unit map is a syllabus: one band per
    stage, separated by hairlines. On the left (260px) the numbered stage circle, the stage name
    and "<n> njësi · ≈ <h> orë <m> min"; the circles are joined by a vertical line that fills
    on reveal. On the right one row per unit, hairlines between rows and no boxes: mono number,
    bold title (the key unit adds a small "Hapi më i rëndësishëm" tag), muted idea, "≈ N min".
    A written unit is a whole-row link with an arrow (pale hover, sky focus ring); an
    unwritten one is the same row, not a link, with title and idea in `--color-meta`, and the
    map's intro adds "Njësitë e zbehura vijnë së shpejti." once (no per-row badge). The final
    task is a navy band at its natural height: after the last stage, or in place of the rows
    when its stage has no other unit. Progress (JavaScript only): a finished unit shows a green
    check in place of its number; the next one has a "Vazhdoni këtu" tag and a 3px sky bar on
    its left. Below 760px the stage header sits above its rows and the line runs along the
    circles.

    **Materials index** (`/materiale/`, `MaterialsProgramCard.astro`, `ContinueStrip.astro`,
    data from `src/lib/program-materials.ts`; nothing is written per program). Programs with
    materials are the keys of `MATERIALS`, in that order; the others show as "Së shpejti" in
    home page order, so adding a `MATERIALS` entry moves a program into the grid. No prompt
    counts on this page.
    - Intro (white): eyebrow, H1, lead (max 660px), then three facts in a row, each with a
      44px #EEF7FC icon tile and thin vertical dividers between items (stacked with
      horizontal dividers below 760px). The facts count what is there: programs with every unit
      written, and units with a page (without the final tasks) with their average length
      rounded to the nearest 5 minutes.
    - "Vazhdoni ku e latë" (JavaScript and progress only): every program is rendered hidden; a
      card shows when at least one unit is finished and one is left, and the strip only when
      it shows a card. Card (white, radius 20): emblem tile in the surface colour, the name and
      "<done> nga <total>" (final task included) in muted text, the first unfinished unit in
      plan order that has a page in bold ("Përmbledhja e materialeve", with a link to the
      overview, when every written unit is finished and others are still to come), a 5px bar in
      the accent and a navy "Vazhdoni →" button to that unit.
      Cards sit in a row (min 460px each) and the button drops under the text below 560px.
    - Programs (surface-pale): a head with a muted note on the right, then the grid
      (`auto-fit, minmax(380px, 1fr)`: two columns with two programs, three with three). The
      card has the home grid card anatomy: 108px band (emblem on a white circle, path badge),
      26px name, the short text, the "Rruga e programit" panel (#FAFBFD, 1px border, radius 16)
      and a bottom row (units + detyrë, "rreth N orë" rounded from all minutes, audience) with
      "Hapni materialet →". The path has one 10px block per unit (final task last in its
      stage), grouped by stage with 10px gaps; a group grows with its unit count but is never
      narrower than its label (verb and count, "+ ★" with the final task). The key stage's
      verb is in the accent with a 6px dot. Blocks are the accent mixed 26% with white;
      with progress, finished units fill with the accent (by slug), a line under the bar says
      "<done> nga <total> njësi të përfunduara" and "Në vijim: <nn> · <title>", and the action
      becomes "Vazhdoni →". In cards under 380px the verb sits above its count.
    - "Së shpejti": a heading, a hairline filling the row and a muted note, then compact
      white cards with a 1.5px dashed border (radius 20, 3 columns, 1 below 760px): emblem
      tile in the surface colour, name, short text, a grey "Së shpejti" pill and "Shikoni
      programin →"; the whole card links to the program page.
    - "Mjete të gatshme" (white): every resource in `MATERIALS` with an `href`, in order, as
      raised whole-card links (icon tile in the resource tone, a pill with the program name in
      its surface and text colours, title, text, "Hapeni →"); 4 columns, 2 below 1100px, 1
      below 640px.
    - Closing band: the organizations band style (sky-soft, radius 28) with the
      H2, text, a primary button to `/#programet` and a text link to `/organizatat/`.
    - Cards lift 4px with a soft shadow and the arrow moves 4px on hover; none of it with
      reduced motion.

    **Core prompts** (`/materiale/<program>/prompte/`, `src/components/prompts/PromptsPage.astro`
    for every program). The prompts are marked in the units and read by `src/lib/prompts.ts`;
    tasks, anatomy and the lead's ending are in `materials.ts`. Field chips and section tints
    use the program's surface, pale and secondary text colours.
    - Hero, white fading to the pale tint: back link, eyebrow, H1, lead and three numbered
      steps on the left; on the right the white card "Si ndërtohet një prompt i mirë", one row
      per part (label pill and a 3px left border in the same tone: sky, the program's accent,
      navy, green or indigo).
    - [Fields] are chips (surface colour, 600) without visible brackets; copying keeps them.
    - Filter "Dua të…": a 44px chip per task (icon, name, count), the active one navy, in a
      pale bar that sticks to the top of the window and scrolls sideways on narrow screens.
      Without JavaScript the chips are links to the sections.
    - Sections: a 52px surface-colour icon tile, H2 with a muted count, the task's line; cards
      in 2 columns (1 below 860px), featured ones first, then unit order.
    - Card (white, radius 22): title and "Njësia NN", the "Kur…" line, the prompt in prompt type
      on #FFFDF7, cut to six lines with a fade (JavaScript only), "Kontrolloni:" with a green
      shield, then "Kopjo" (primary; green "U kopjua" for 2 seconds, announced), "Shiko të
      plotë" / "Mbylle" (secondary) and the link to the unit. Arriving at `#<id>` puts a sky
      ring on the card for 2.4 seconds; it doesn't fade with reduced motion.
    - "Më shumë në njësi" (white): links to every unit with a page, number in the accent.
    - In units, a core prompt has the pill "★ Prompt kryesor" (sky-soft) and the link "Te
      prompt-et kryesore →". After the sections, the unit's link card (surface-colour icon tile,
      title, one line, arrow) leads to its first core prompt and marks the unit finished.
      A unit without a core prompt ends with a `ButtonLink` with `finish` instead.
    - Materials overview: a strip on the pale tint with the three featured prompts and "Kopjo".
      Materials header: "Prompt-et", underlined in sky on the prompts page; on phones it takes
      the place of the "Materialet" pill. Program page: one line under the text of "Çfarë
      përfitoni".

    **Tutorial unit page** (`model: tutorial`, `TutorialLayout.astro`, decision 0006): a 3px
    sky reading-progress line that sticks to the top of the window (JavaScript only); a 220px
    sticky sidebar with a back link to the program, "Në këtë njësi" (eyebrow style) and the
    sections as a numbered list on a thin line (24px circles: navy when read, sky for the
    current one), then "Njësia NN nga N" and "Përparimi ruhet vetëm në këtë shfletues." under a
    hairline. Main column: the opener (eyebrow "<program> · Njësia NN · <stage>", H1 up to
    56px, the headline as a 22px heading-font dek, a meta line with reading and practice time
    and "Ju duhet:", and "Në fund të njësisë do të dini:" in a #EEF7FC block with a 3px sky
    bar), then the sections, then, in a unit with a core prompt, its link card (below), then
    the finish button "E përfundova këtë njësi" (navy, green when
    finished) and the previous/next cards. Text sits in a reading column of up to 680px
    (18px / 1.7, #2E3555) with a 240px margin column (48px gap) for notes; figures span both.
    No right rail. Below 1200px the notes fall under their paragraph; below 1000px the section
    list folds into a pale box above the opener.

    **Legacy unit page** (Bazat e AI until it migrates, `UnitLayout.astro`): a stage-grouped
    sidebar, unit header with the big idea in a white card, seven step sections, and a right
    rail that lights the step being read.

    The key unit (`key: true` in `materials.ts`) carries
    the "Hapi më i rëndësishëm" pill (white, sky border) next to its eyebrow. Unit components live in `src/components/unit/`.
    Interactive visuals take their content as props, work without JavaScript and follow the
    four signs:
    - `AnswerLayers`: an AI answer (white card, sky border) with a "Forma | Faktet" switch
      (segmented control, `aria-pressed`). Forma tints the form in sky-soft; Faktet
      underlines each fact in brass with a small label pill (✓ brass for facts from the
      person, ! on sky-soft for facts AI added). Without JavaScript: the Faktet view.
    - `TaskSorter`: task cards (2 columns, 1 on phones) with one 44px button per group. Group
      tones: AI = sky, check = brass, source = navy. Once answered, the card takes the
      correct group's colour (border and 4px inset bar) and label; wrong picks use the
      personal-data tint. Without JavaScript every card shows its answer.
    - `TaskMap`: rows of task input and three short group buttons, a three-column map below
      (top bar in the group colour), copy and clear buttons. Stored in localStorage; without
      JavaScript a one-line paper version is shown.
    - `PromptLayers`: a five-state stepper (NextWordDemo navigation: "← Prapa", forward
      button, dots, "Hapi n nga 5"). Two columns: "Prompt-i" in a navy frame (prompt type,
      each piece with a navy label pill that glows briefly when added) and "Përgjigjja e AI"
      in a sky frame; a caption under both. Without JavaScript: the final state and all
      captions as a list. The column headings are props (`promptTitle`, `answerTitle`, for
      example "Plani i AI"); an answer with line breaks shows one line per row. With `fitHeight`
      the answer frame takes the height of the current answer (.35s height transition, none
      with reduced motion) instead of the longest one; used when one answer is much longer.
    - `ContextBox`: what the AI sees, in a white box with a 2px sky border, next to what it
      does not see, faded (meta text) with a dashed outline. Items appear in turn on reveal.
    - `Conversation`: Chat-style turns shown one at a time ("Vazhdoni", then "Nga fillimi");
      a navy pill above a turn names what the person is doing. Without JavaScript: all turns.
    - `PromptLibrary`: light copyable prompt cards (two per row), every [ ... ] highlighted
      like the RuleCard placeholder; the navy RuleCard stays the focus of the step. Three
      cards sit in three columns above 760px, with the label on its own line under the icon
      and the copy button.
    - `PromptBuilder`: four labelled text areas and a live preview in a navy frame, copy and
      clear buttons, stored in localStorage; without JavaScript a paper version.
    - `SourceMatch`: an AI answer (sky frame) next to a document (navy frame around a white
      paper page); stacked on phones, answer first. Each sentence is a row button
      (`aria-pressed`, sky-soft with a sky border when selected). Selecting one lights its
      passage (#EEF0F6 with a 3px navy bar; its reference pill turns navy) and shows its tag
      after the sentence: a navy reference pill with ✓, or "nuk gjendet në dokument" marked
      like the "e shtoi AI" fact in `AnswerLayers`. Tags stay in the text for screen readers,
      after a hidden comma. Without JavaScript every tag and reference shows.
    - `QuoteCheck`: three numbered steps (icon in a sky-soft circle, light number) in a row,
      stacked on phones, joined by a line that draws once on reveal. Under the last step a
      small document snippet with a pointer: the quoted line (navy tint, navy "Citimi" pill)
      and the line after it (brass tint and pill).
    - `Chat` takes `checkTone="neutral"` for a check that confirms part of the answer: an "i"
      mark in navy instead of ✓ or ✕. An answer with line breaks (a lesson plan) shows one
      line per row, 6px apart; the highlight stays inside its line.
    - `Callout` type `puna` ("Në punën tuaj"): the idea applied in other workplaces; in step 6
      from unit 04 on.
    - `TextLink`: a standalone link on its own line in the text-link style, with a trailing
      arrow and a 44px hit area.
    - `CheckRoutine`: the check routine as numbered white cards on the pale panel, brass
      number circles joined by a brass line that draws once on reveal; four in a row on wide
      screens, two by two on tablets, stacked on phones (line running down).
    - `CheckLevels`: three levels side by side (stacked on phones) that grow in weight: pale
      card, brass-bordered #FFFDF7 card, navy card; a small three-bar meter fills with the
      level. Title, examples, and the action under a thin rule.
    - `ErrorHunt`: the AI text (sky frame) and the source notes (navy frame around a white
      card; first on phones, sticky beside the text on wide screens). Sentences are row
      buttons with an empty square; marking one turns it brass. A pre-found sentence shows
      the "e shtoi AI" tint with a brass tag. After "Shikoni gabimet": errors get the
      "e shtoi AI" tint and a type pill (! on sky-soft), with "E gjetët." in #2F7A6C or
      "Ju shpëtoi." in #9A4A36; a correct sentence that was marked stays brass with
      "Kjo ishte e saktë."; the other correct ones get a quiet meta line. The notes line
      behind each error is lit (#EEF0F6, navy bar); the sentence in focus lights its line in
      navy. Summary and "Provoni sërish" below. Without JavaScript: revealed, no buttons.
      A sentence can point to several notes lines (all light together); the brass tag's text
      names who found it ("E gjeti drejtoresha", "E gjeti mësuesi"); `notesCaption` adds a
      small `--color-on-navy` line (13px) under the notes title.
    - `DataKinds`: kinds of information in three columns (stacked on phones) with a 4px top
      bar that draws on reveal: sky (#EEF7FC, sky border) for public or your own, brass
      (#FFFDF7, brass border) for internal, the personal-data style (#FBEDE7, dashed
      #D9876F, #9A4A36 action) for personal. Title, examples, and the action under a rule.
    - `CompareColumns`: two columns side by side (stacked below 760px) that appear in turn on
      reveal. Each has a small uppercase title and a list of items under hairlines: a bold
      title with a line under it, or a short line only (heading font, 16.5px). Tones: navy
      (navy card, brass title, white and `--color-on-navy` text) for what the person brings;
      sky (white card, sky border, sky-text title) for what AI brings; muted
      (`--color-surface-pale`, standard border, `--color-meta` text) for the weaker example.
      A column can be `struck` (its lines struck through in `--color-border-strong`), and a
      short line can start with a bold word (`strong`, weight 800), for example the verb.
    Tutorial units (decision 0006):
    - `Section`: label "N · LABEL" (13px, eyebrow style, sky-text; the `kontrolloni` section adds
      the sky-soft "Hapi më i rëndësishëm" tag), the sentence title as H2 (27 to 34px), and a
      two-column body grid (reading column and margin column). Sub-headings (`###`) use the
      card H3 role (22px).
    - `Row` + `Note`: text in the reading column with a note beside it, level with the text. A
      note is 14.5px / 1.6 in `--color-text-secondary` with a 2px `--color-border-strong` rule
      on its left, no box; bold lead words in the heading font, navy.
    - `Figure`: across both columns; caption under it (15px, `--color-text-secondary`, max
      680px) starting with "Figura N." in bold navy heading font.
    - `PlanTable`: an AI output as a table in a white card with a 1.5px sky border and a sky-text
      label; part names in bold heading font (170px column), text 16px, rows on #E4F0F8
      hairlines; a highlighted row or phrase is a sky-soft mark. On phones the name sits above.
    - `FlowDiagram`: lanes on a pale panel (radius 22px), each with an uppercase label and nodes
      (radius 14px, heading font 15px) joined by 1.5px arrows; node tones navy (yours), sky
      (white, sky border: AI) and muted (white, standard border, meta text). Nodes appear in
      order and the arrows grow once on reveal; stacked with down arrows below 760px.
    - `AnnotatedPrompt`: the prompt in a navy frame (prompt type, [ ... ] highlighted) with
      20px navy number marks in a left gutter; the notes in the margin column with the same
      marks (two columns under the prompt below 1200px, one on phones).
    - `CopyPrompt`: a light card (standard border, #FAFBFD head with a sky-text label and a 44px
      "Kopjoni" button that turns green with "U kopjua"); the prompt in prompt type with
      [ ... ] highlighted.
    - `PromptList`: rows between hairlines with a bold title, one line in
      `--color-text-secondary` and a 44px "Shikoni dhe kopjoni" button with a chevron; it opens
      a `CopyPrompt` under the row (a `<details>`, so it works without JavaScript).
    - `Summary`: the three summary lines on hairlines, each with a 26px navy number circle.
    - `Drawing`: a hand-made SVG, inline so it uses the site fonts. `wide` drawings (about
      980px) stay 720px wide on phones and scroll sideways inside their frame.
    - Sideways scrolling (`src/scripts/scroll-x.ts`): a table or drawing wider than its card
      scrolls inside it, never the page; its right edge fades out until the end is reached, and
      it can be reached with Tab only while it scrolls.
    - `Triad`: three white cards on a pale panel (radius 22px), each with a small drawing, a 10px
      dot with a title (19px) and one line. Dot tones: green #2F7A6C, amber #E0A040, terracotta
      #9A4A36. One column on phones.
    - `DataTable`: a table in a white card (radius 16px, 14px text, hairlines #EDF0F5); numbers,
      dates and codes in prompt type, the file column in sky-text. Cell states: bad (#F6E7E2 with
      a 1.5px #9A4A36 line, and a numbered terracotta marker), missing (amber, dashed, as MUNGON)
      and fixed (#E6F3EF, #2F7A6C line).
    - `DocToTable`: the same documents as two tables on a pale panel, with a segmented switch
      (navy when active, `aria-pressed`, 44px). Under the first table, the source drawing of each
      marked mistake; under the second, the AI's own list in a card with a sky border. Without
      JavaScript: both, one after the other, under their labels.
    - `RoleTabs` ("Në rolin tuaj"): real tabs (arrow keys, Home, End) on a pale bar, the active
      one white with a 2px sky line. Each panel has a small visual on the left (`RoleVisual` with
      `MailSnippets`, a `DataTable` or a short text) and the situation with a `CopyPrompt` on
      the right; stacked on phones. Without JavaScript: every role under its name.
    - `ErrorHunt` with `table` (`ErrorTable`): the cells that can be picked are 44px buttons. A
      wrong one turns terracotta and is explained at once under the table, a correct one gets a
      brass line and "Kjo ishte e saktë."; a counter, "Shikoni gabimet" and "Provoni sërish".
      Without JavaScript: the errors marked and explained.
    - `DownloadLink`: a file, as the secondary button with the download icon.
    - `RuleCard` without `text` and prompt: the navy block with the eyebrow ("Rregulli") and the
      rule only.
    - `RedactDemo`: a three-state stepper (PromptLayers navigation). The request sits in a
      navy prompt frame; personal data is marked in the personal-data style (dashed outline);
      on the next step each part turns into a placeholder chip (the RuleCard `[ ... ]` look),
      a removed sentence is struck through in #9A4A36 and fades out, and the AI answer
      appears below in a sky frame. Without JavaScript: the three states in a row.
    - `TaskSorter` takes a fourth tone, `data` (personal-data style, dashed), and `Chat` takes
      `questionMarks` to mark personal data in the question in the same style.
    - `ChecklistCard`: a light card (white, standard border, 4px brass top line, small brass
      U mark): title, the routine with empty tick squares and brass numbers, a #FFFDF7
      "Sa thellë kontrolloni" box with the level meters, and a small footer. "Printojeni"
      prints only the card (black and white, about half an A4 page); "Kopjoni" copies it as
      plain text. Buttons hidden without JavaScript. The levels are optional; a `note` adds one
      closing line in a #FFFDF7 box with a brass "!" mark, also copied.
    - `RuleCard` takes `highlightBrackets` to highlight every [ ... ] in a template prompt.
    - A sub-heading inside a step is written as `###` in MDX and uses the card H3 role (22px).
    - Sample document page (`/materiale/<program>/<document>/`): materials header, narrow
      column, eyebrow, H1, note, a navy "Kopjoni gjithë tekstin" button (hidden without
      JavaScript) and a back text link; the document is a white paper page (radius 6px,
      subtle border and shadow, generous margins). Tables become one bordered block per row
      on phones.
    - Overview resources: three cards in a row (stacked on phones). A resource that exists is
      a whole-card link (resting shadow, arrow, hover lift); one that does not is flat and
      dashed on #FAFBFD with "Së shpejti", like an unwritten unit.
13. **FAQ** (`src/components/Faq.astro` on the organizations page, `program/Faq.astro` on the
    program pages; both use the question list `src/components/FaqList.astro`): on white. Left:
    eyebrow, heading and a pale contact card (organizations: #EEF7FC; programs: their pale
    colour; radius 24px, 28px padding) with a large "?" cut by its corner (organizations:
    #D7EDF9), the email and the primary button, pinned while the list scrolls on wide screens.
    Right: each question is a white card (radius 18px, thin border) with a line icon in a pale
    circle, its number (01, 02, ...), the question and a +/– toggle. The open card gets the
    resting card shadow and a 3px accent bar (`--p-accent`) beside the answer; the first
    question is open. Opening animates its height where `::details-content` and
    `interpolate-size` are supported, otherwise it opens at once. Phones: one column, contact
    card after the questions.

### Buttons and links
One shape for every button (`src/styles/global.css`): radius 12px (`--radius-button`), at
least 48px tall, padding 12px 20px, Plus Jakarta Sans 600 15px, a 1.5px border, a trailing
arrow that moves 4px right on hover, and a 3px sky focus ring. No lift, glow or gradient.
- **Primary (`.btn-primary`):** navy with white text; on hover a slightly lighter navy
  (`--color-navy-raised`). The one main action of a section, and the header button.
- **Secondary (`.btn-secondary`):** white with a `--color-border-strong` border and navy text;
  the border turns navy on hover. For actions that aren't the main one.
- **Text link:** navy text with a 2px sky underline, offset 5 to 6px.

## Motion
- Hand of cards: 0.9s, `cubic-bezier(.2,.8,.2,1)`. Card hover lift: 0.35s.
- Motion runs once or on interaction. The only loops are tiny and functional: the pulsing
  "next group" dot, the text caret in the word visual, the rotating example and its caret in
  the hero's need chooser, and the drifting piece on the 404 page.
- Scroll reveal: sections marked `data-reveal` get the class `in`; children with `.rv` fade
  and rise (`src/styles/motion.css`, `src/scripts/reveal.ts`).
- `prefers-reduced-motion: reduce` turns all transitions and the opening animation off.

## Accessibility
- Text contrast at least 4.5:1 (sky #00ACFD is never used for text on light backgrounds).
- Real `<button>` and `<a>` elements; visible focus states; touch targets at least 44px.
- Decorative SVGs use `aria-hidden="true"`; meaningful images have Albanian alt text.
- The page works at phone width: chips wrap, the hand scales, grids collapse to one column.

## Photography
- Real photos of UMT trainings and people, bright and natural, no stock "AI" imagery.
- AI-generated placeholder images may be used during development only, and must be
  replaced with real UMT photos before public launch.
- Files in `public/images/`: 1600px wide, progressive JPEG at quality about 80, under 300 KB each.
