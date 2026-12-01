# Site map and content model

URLs are shown relative to the site root. While the site runs on the temporary GitHub Pages
address, every URL is prefixed with `/umt-ai-hub`; on `ai.umt.edu.al` there is no prefix.
All slugs are lowercase ASCII with hyphens.

## Pages and URLs
| URL | Page | Built with | Phase |
|---|---|---|---|
| `/` | Home | Custom Astro page | 1 |
| `/programet/` | Programs overview | Custom Astro page | 1 |
| `/programet/bazat-e-ai/` | Program page: Bazat e AI | Custom Astro page from the programs collection | 1 |
| `/programet/ai-per-mesuesit/` | Program page: AI për Mësuesit | same | 1 |
| `/programet/profesionet-e-zyres/` | Program page: Agjentë AI për Profesionet e Zyrës | same | 1 |
| `/programet/ekipet-teknike/` | Program page: Agjentë AI për Ekipet Teknike | same | 1 |
| `/programet/ai-per-drejtuesit/` | Program page: AI për Drejtuesit | same | 1 |
| `/organizatat/` | For organizations, with contact form link | Custom Astro page | 1 |
| `/materiale/<program>/<unit>/` | Learner materials (units) | Starlight | 2 |
| `/metoda/` | The method in detail | Custom Astro page | 2 |
| `/rreth/` | About UMT AI Hub | Custom Astro page | 2 |
| `/biblioteka/` | Library: prompts, case packs, templates | Custom Astro page | 3 |
| `/404` | Not found | Custom Astro page | 1 |

Planned change: the current Starlight folders `src/content/docs/bazat-e-ai/` and
`src/content/docs/ai-per-mesuesit/` move under `src/content/docs/materiale/` when the first
units are written.

## Home page sections (in order)
1. Header
2. Hero: question, profile chips, hand of cards
3. About ("Çfarë është UMT AI Hub"): photo background, text, three proof cards
4. Programs ("Programet"): detailed program cards
5. Method ("Metoda"): seven-step horizontal timeline
6. For organizations ("Për organizatat"): band with three steps
7. Footer

Later additions, without changing the layout: library preview, numbers and testimonials
inside the about section.

## Content model: programs
One Markdown file per program in `src/content/programs/`. The home page cards, the hand of
cards and the program pages all read from these files, so program facts live in one place.

```yaml
---
slug: bazat-e-ai
order: 1
name: "Bazat e AI"
short: "Si funksionojnë modelet, ku gabojnë dhe si verifikohet një përgjigje."
outcome: "Si funksionojnë modelet dhe ku gabojnë, si verifikohet një përgjigje dhe çfarë nuk ngarkohet kurrë."
cardMeta: "Program · 6 njësi · 1 ditë"
audience: "Të gjithë"
format: "in-person"
duration: "1 ditë, 7 orë"
groupSize: "Deri në 25"
certificate: "Pjesëmarrje"
language: "Shqip"
nextCohort: "Në përgatitje"
requiresBasics: false
emblem: "bazat"            # bazat | mesuesit | zyra | teknike | drejtuesit
color:
  surface: "#D7EDF9"
  secondaryText: "#2F4766"
  dark: false              # true only for AI për Drejtuesit (navy card)
profileChip: "Sapo po filloj"
---
Program page body (Albanian): who it is for, what you will learn, outline by day,
outcomes, practical details, FAQ.
```

## Content model: units
One Markdown file per unit in `src/content/docs/materiale/<program>/`, named
`NN-short-slug.md` (for example `04-verifikimi.md`).

```yaml
---
title: "Si verifikohet një përgjigje"
description: "Si kontrollohen faktet e një përgjigjeje kundrejt burimit."
program: "bazat-e-ai"
unit: 4
durationMinutes: 60
status: "draft"            # draft | review | published
sidebar:
  order: 4
---
```

The body always uses the seven headings from `docs/curriculum/shablloni-i-njesise.md`,
in Albanian and in order: Pse ka rëndësi, Ideja kryesore, Demonstrim, Ushtrim, Kontrollo,
Merre me vete, Ku gabon.

Trainer guides, answer keys and assessment cases are not part of this repository.
They will live in a separate private repository.
