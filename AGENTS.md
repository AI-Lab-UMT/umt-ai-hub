## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## UMT AI Hub conventions

- Public content under `src/content/` is written in Albanian.
- Commits, branches, issues, pull requests, code comments and developer docs are in English.
- File and folder names: lowercase ASCII only (no ë or ç), hyphen-separated.
- Every training unit follows the 7-part template in `docs/curriculum/shablloni-i-njesise.md`.
- Use the Albanian terms in `docs/curriculum/fjalorth-ai.md`; do not invent new translations.
- Never use real personal data; all cases are invented.
- Run `npm run build` before proposing changes.
- The curriculum lead approves all content; agents draft, people decide.

## Read first
Before changing anything, read `docs/README.md` and follow its reading order.
The design is locked: follow `docs/design-system.md` and do not introduce new colors, fonts or visual styles.
