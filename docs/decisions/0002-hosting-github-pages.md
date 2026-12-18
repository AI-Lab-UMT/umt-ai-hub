# 0002: Hosting on GitHub Pages from the AI-Lab-UMT organization

- **Status:** accepted
- **Date:** 2026-12-01

## Context
The Hub is an institutional UMT project. It needs simple, free hosting, automatic
deployment and, eventually, a UMT address.

## Decision
- The repository lives in the `AI-Lab-UMT` GitHub organization, not a personal account.
- The site deploys to GitHub Pages through GitHub Actions on every push to `main`.
- Address: `https://ai.umt.edu.al/`, through a CNAME record and organization-level domain
  verification (TXT record), both added by UMT IT. Until 2026-12-18 the site was built for the
  temporary GitHub Pages address of the repository.

## Consequences
- No server or hosting costs; every approved change goes live in minutes.
- The repository is public; trainer guides and answer keys go in a separate private repository.
- `site` in `astro.config.mjs` is the domain and there is no `base`. The domain itself is set in
  the repository settings (Settings, Pages, Custom domain); with Actions deployment a
  `public/CNAME` file is not needed.
- The organization should always have at least two owners.
