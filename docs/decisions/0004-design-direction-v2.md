# 0004: Design direction v2 ("Ballina v2")

- **Status:** accepted
- **Date:** 2026-12-01

## Context
A first design (warm cream background, serif headlines, abstract hero illustration, thin
cards) was rejected: it read as an AI-generated startup site. Review of comparable offers
(Google AI Essentials, MIT Sloan Executive Education, Harvard online programs, Elements of AI,
Claude Academy) showed that strong sites lead with a clear question or people, concrete
program information and visible credibility, not abstract art.

## Decision
- Hero: a question headline, profile chips, and a hand of five program cards with muted,
  distinct program colors and emblems built from the UMT logo's U-bars.
- Light-first palette with navy for structure; Plus Jakarta Sans for headlines, Inter for text.
- Below the hero: about section with photo, detailed MIT-style program cards, horizontal
  method timeline, organizations band, navy footer.
- Full specification in `docs/design-system.md`.

## Consequences
- `docs/design-system.md` is binding; visual changes need a new decision record.
- Real UMT photography is needed before launch.
- The hand of cards requires a custom component with careful motion and accessibility handling.
