# Design system

**Status:** locked on 2026-12-01 (home page design "Ballina v2").
Do not introduce new colors, fonts or visual styles without a decision record in `docs/decisions/`.
The reference mockup is a private design canvas owned by the curriculum lead; ask for access.

## Principles
- Premium, calm and institutional; it must not look like an AI startup.
- Light first: white and pale blue-gray surfaces, navy for structure, color in small doses.
- Color comes from the five program colors; everything else stays neutral.
- Show real things (people, programs, steps), never abstract "intelligence" imagery.

## What to avoid
- Gradients, glows, neon, glass effects (the only exceptions: the headline highlighter and the photo scrim, see below).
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

## Motif: UMT U-bars
- Large U-bar shapes from the UMT logo, drawn as thick strokes in very pale tints
  (#EEF7FC, #F5F1FB, #E6EEF7; #C6E4F5 inside the sky band; #141B4D on navy).
- Cropped at section edges, never behind running text, never animated, at most two per section.
- Not used on dense navy areas (it read as noise in an earlier version).

## Components
1. **Header:** color UMT logo, divider, "AI Hub" wordmark, navigation, navy "Për organizatat" button.
2. **Hero:** centered question (H1) with a highlighter on the key phrase, one-line subtitle,
   profile chips, and the hand of cards.
3. **Hand of cards:** five program cards (248 x 340px) fanned like a hand of playing cards:
   rotation 16 degrees per card around a pivot below the cards (transform-origin 50% 215%),
   stacked left to right. In the hand, cards show only emblem and name. The selected card
   lifts 70px, comes to the front and reveals description and metadata
   ("Program · 6 njësi · 1 ditë"). On load the cards open from a single stack.
   Chips and card clicks both change the selection. On small screens the hand scales down.
4. **Profile chips:** pill buttons, min height 44px; inactive white with #D3DAE6 border,
   active navy with white text; use `aria-pressed`.
5. **About section:** pale background with a photo covering the right side and a left-to-right
   scrim (the only allowed gradient besides the highlighter); text left; three white proof
   cards in a row below.
6. **Program detail cards:** program-colored header band with emblem, title and an "In person"
   badge; outcome line; six label/value fields (audience, duration, group, certificate,
   language, next cohort); primary button plus text link. Two per row; the leaders card
   spans the full row in navy.
7. **Method timeline:** seven steps in a horizontal row on a thin line: line icon (22px,
   stroke 1.7) in a 48px circle, number, title, one-line description. Step 5 "Kontrollo"
   uses sky-soft and carries the tag "ZEMRA E METODËS". Stacks vertically on small screens.
8. **Organizations band:** sky-soft rounded band with heading, text, navy button, and three
   numbered steps in white cards.
9. **Footer:** navy, white UMT logo, short description, curriculum credit in brass
   (the only place the credit appears), link columns, copyright.

### Buttons and links
- **Primary:** navy background, white text, Plus Jakarta Sans 600, 15 to 16px, radius 10px,
  trailing arrow that moves 4px right on hover.
- **Text link:** navy text with a 2px sky underline, offset 5 to 6px.

## Motion
- Hand of cards: 0.9s, `cubic-bezier(.2,.8,.2,1)`. Card hover lift: 0.35s.
- Motion runs once or on interaction; nothing loops.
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
