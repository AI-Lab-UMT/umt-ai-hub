# 0002: Hosting on GitHub Pages from the AI-Lab-UMT organization

- **Status:** accepted
- **Date:** 2026-12-01

## Context
The Hub is an institutional UMT project. It needs simple, free hosting, automatic
deployment and, eventually, a UMT address.

## Decision
- The repository lives in the `AI-Lab-UMT` GitHub organization, not a personal account.
- The site deploys to GitHub Pages through GitHub Actions on every push to `main`.
- Temporary address: `https://ai-lab-umt.github.io/umt-ai-hub/`.
- Planned address: `ai.umt.edu.al`, through a CNAME record and organization-level domain
  verification (TXT record), both added by UMT IT.

## Consequences
- No server or hosting costs; every approved change goes live in minutes.
- The repository is public; trainer guides and answer keys go in a separate private repository.
- When the domain is ready: set `site` to the new domain, remove `base` in `astro.config.mjs`,
  and add `public/CNAME`.
- The organization should always have at least two owners.
