# Contributing

This guide is for people who write learning materials for the Hub, usually with Claude Code.
You build units on your own branches; the curriculum lead reviews and merges them.

## Before you start
- Install Git, Node (the version in `.nvmrc`; `nvm use` picks it), VS Code and Claude Code.
- Accept the GitHub invitation to the `AI-Lab-UMT/umt-ai-hub` repository.
- Clone and run the site as described in the [README](README.md).
- Read the four docs listed in the README under "Read these first".

## The cycle for one unit
1. The curriculum lead writes the program skeleton in `docs/curriculum/programs/<program>.md`.
2. Your first pull request turns the skeleton into the program's entry in `src/data/materials.ts`.
   The overview page and the "Së shpejti" unit list then appear on their own.
3. For each unit:
   - open a "New unit" issue with a short outline (for the record; you don't wait for approval);
   - create a branch from an up-to-date `main`;
   - build the unit with Claude Code, using [the unit prompt](docs/curriculum/prompt-per-njesine.md);
   - run the checks and open a pull request that closes the issue.
4. Start the next unit right away, on a new branch from `main`. You don't wait for the previous
   pull request: units are separate files, so branches rarely conflict.
5. The curriculum lead reviews structure and consistency, and merges. The site deploys on its own.
   The Albanian language pass comes later and is tracked in `docs/roadmap.md`.
6. New visual components are allowed when no existing one fits (see "New components" below).

## Git, step by step

Update `main` (always start from the latest version):
```bash
git switch main
git pull origin main
```

Create a branch for the unit, named `unit/<program>-<nn>-<slug>`:
```bash
git switch -c unit/mesuesit-01-si-ndihmon-ai
```

Commit with a clear English message (new components first, then the unit):
```bash
git add src/components/unit/<Name>.astro docs/design-system.md docs/curriculum/shablloni-i-njesise.md
git commit -m "Add <Name> component"
git add src/content/units/ai-per-mesuesit/si-ndihmon-ai.mdx docs/roadmap.md
git commit -m "Add AI për Mësuesit unit 01: <title>"
```

Push the branch to GitHub (`-u` is only needed the first time):
```bash
git push -u origin unit/mesuesit-01-si-ndihmon-ai
```

Open the pull request: GitHub shows a "Compare & pull request" button after the push. Fill in
the template and write `Closes #<issue number>`.

Bring the branch up to date when `main` has moved on (for example after a merge, or when the
curriculum lead asks):
```bash
git pull origin main
git push
```
If Git reports a conflict in `docs/roadmap.md`, keep both lines (yours and the one from `main`),
then `git add docs/roadmap.md` and `git commit`.

Start the next unit from `main`, not from your previous branch:
```bash
git switch main
git pull origin main
git switch -c unit/mesuesit-02-<slug>
```
If the next unit needs a component that is still in an open pull request, ask before building
on it.

## Staying consistent with the site
- Every unit is a tutorial with the six sections of [the unit template](docs/curriculum/shablloni-i-njesise.md), in order, modelled on AI për Mësuesit unit 01.
- Use the existing components in `src/components/unit/` first; the template lists what each one shows.
- Follow the materials visual language in [the design system](docs/design-system.md): AI output in sky,
  your check in brass, your decision in navy, personal data in dashed coral.
- One running example per program, from the program skeleton. Every unit follows the same person.
- Invented data only: people, schools, students, documents and numbers.
- Public text is in Albanian and follows [the style guide](docs/curriculum/udhezues-stili.md).
  Write one good version; the curriculum lead polishes the wording later.
- All internal links go through `url()` from `src/lib/url.ts` (in MDX, use the `TextLink` component).
- Check every page at desktop width and at about 390px, with JavaScript off and with reduced motion.

## New components
Add a component only when no existing one fits. It must:
- follow `docs/design-system.md`: no new colors, fonts or visual styles;
- be reusable: all text and data come in through props (generic button labels are fine);
- be added to `docs/design-system.md` and to the component list in the unit template;
- be listed in the pull request, with screenshots at desktop and 390px.

Never change an existing component, even slightly, without asking first: other units depend on it.

## Don't, without asking
- Push to `main`.
- Change shared components, other units or the design tokens (`src/styles/`).
- Add npm packages.
- Use real personal data, or the names of real schools, students or colleagues.

## Using Claude Code
- Start each unit with the template in [docs/curriculum/prompt-per-njesine.md](docs/curriculum/prompt-per-njesine.md).
  Fill in the brackets, paste it, and read the plan Claude Code replies with before it builds.
- Claude Code reads `AGENTS.md` automatically (through `CLAUDE.md`), so the conventions apply
  without repeating them.
- Look at the result yourself in the browser before you open the pull request.

## Language rules
- Public content (everything under `src/content/`): Albanian.
- Commits, branches, issues, pull requests, code comments and docs: English.
- File and folder names: lowercase ASCII only (no ë or ç), words separated by hyphens.

## For the maintainer
- **Collaborators:** Settings → Collaborators and teams → Add people, role **Write**.
- **Ruleset for `main`:** Settings → Rules → Rulesets → New branch ruleset, targeting the default
  branch, with:
  - Require a pull request before merging, with 1 required approval and "Require review from
    Code Owners" (`.github/CODEOWNERS`);
  - Require status checks to pass, with the check `build` from GitHub Actions (the job of the
    "Build check" workflow).
