# UMT AI Hub

Practical AI training for professionals and organizations, by University Metropolitan Tirana (UMT):
program pages and free learning materials. The site is in Albanian; everything for developers
is in English.

- **Live:** https://ai-lab-umt.github.io/umt-ai-hub/
- **Curriculum lead:** Dr. Evis Plaku

## First-time setup (Ubuntu)

Do this once on a new machine. If you use Ubuntu through WSL on Windows, run everything in the
Ubuntu terminal and install VS Code on Windows with the "WSL" extension.

1. **Git and curl**
   ```bash
   sudo apt update && sudo apt install -y git curl
   git config --global user.name "Your Name"
   git config --global user.email "the-email-of-your-github-account"
   ```
2. **GitHub login** (lets you clone, push branches and open pull requests)
   ```bash
   sudo apt install -y gh
   gh auth login        # GitHub.com → HTTPS → Login with a web browser
   ```
3. **Node, through nvm**
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.8/install.sh | bash
   ```
   Close the terminal and open a new one. Node itself is installed in the quick start below.
4. **VS Code:** download the `.deb` from https://code.visualstudio.com and open it, or run
   `sudo snap install code --classic`.
5. **Claude Code** (needs a paid Claude plan, Pro or higher)
   ```bash
   curl -fsSL https://claude.ai/install.sh | bash
   ```
   Open a new terminal and check with `claude --version`. The first time you run `claude`
   inside the project folder, it asks you to log in through the browser.

## Quick start

```bash
git clone https://github.com/AI-Lab-UMT/umt-ai-hub.git
cd umt-ai-hub
nvm install                 # installs and uses the Node version from .nvmrc
npm install
npm run dev            # then open http://localhost:4321/umt-ai-hub/
```

Before every pull request:

```bash
npm run build          # builds the site into dist/
npm run check:links    # checks every internal link in dist/
```

## Where things are

| Path | What |
|---|---|
| `src/content/units/<program>/` | Learning units, one MDX file each |
| `src/data/materials.ts` | Program plans: stages, units, running example |
| `src/components/unit/` | Components that units are built from |
| `src/content/programs/` | Program page content, one Markdown file each |
| `src/pages/` | Pages and routes (`materiale/` builds the materials for every program in the plan) |
| `src/styles/` | Design tokens and global styles |
| `scripts/` | Repository scripts (link check) |
| `docs/` | Project docs: design, site map, roadmap, decisions, curriculum |

## Read these first

1. [AGENTS.md](AGENTS.md): conventions for people and AI agents
2. [docs/curriculum/shablloni-i-njesise.md](docs/curriculum/shablloni-i-njesise.md): the unit template (tutorial units)
3. [docs/curriculum/udhezues-stili.md](docs/curriculum/udhezues-stili.md): how to write the Albanian text
4. [docs/design-system.md](docs/design-system.md): the locked design (read "Learning materials: visual language" and the unit components)

## How we work

Each unit is built on its own branch and arrives as a pull request; the curriculum lead reviews
and merges, and the site deploys on its own. The details are in [CONTRIBUTING.md](CONTRIBUTING.md).
