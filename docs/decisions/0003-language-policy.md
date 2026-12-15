# 0003: Language policy

- **Status:** accepted
- **Date:** 2026-12-01

## Context
The audience is Albanian-speaking; contributors, tools and AI agents work best with a single,
consistent development language.

## Decision
- Public content (everything under `src/content/` and all visible site text): Albanian.
- Commits, branches, issues, pull requests, code comments and developer docs: English.
- File and folder names: lowercase ASCII only, hyphen-separated (no ë or ç).
- The unit section labels (Situata, Pse ndodh, …) stay in Albanian because they appear on the site.
- AI terms follow `docs/curriculum/fjalorth-ai.md`.

## Consequences
- Albanian characters appear only in content and titles, never in paths or URLs.
- An English version of the site can be added later through Astro's i18n routing
  (Starlight, first planned for this, was removed on 2026-12-15).
