# Anthony Quispilaya — Portfolio (GitHub Pages + Vite + React)

Proof-of-concept professional portfolio website for **Anthony Quispilaya (AI Consultant)**.

The site is **content-driven** from a single source of truth file:

- `content/site.yaml`

You can update the portfolio by editing YAML manually, or by running the included AI-assisted update command.

## Live demo (GitHub Pages)

After you enable GitHub Pages for your fork, your site will be available at:

`https://<your-github-username>.github.io/<your-repo-name>/`

## Local setup

Prereqs:

- Node.js (recommended: Node 20+)

Commands:

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run validate   # validates content/site.yaml against tools/schema.json
npm run build      # validates + builds to dist/
npm run preview    # serve the built site locally
```

## How to update site content

### Option A — Manual mode (no API key)

Edit:

- `content/site.yaml`

Then rebuild:

```bash
npm run build
```

Commit and push to `main` to publish (see deploy steps below).

### Option B — AI-assisted mode (OpenAI API)

1) Set an API key:

```bash
export OPENAI_API_KEY="your_key_here"
```

2) Run an update instruction:

```bash
node tools/update-content.mjs "Add a new service for AI workshop facilitation"
```

The tool:

- Reads `content/site.yaml`
- Calls OpenAI when `OPENAI_API_KEY` exists
- Ensures the result is valid YAML and matches `tools/schema.json`
- Writes the updated YAML back to `content/site.yaml`

If `OPENAI_API_KEY` is NOT set, it prints friendly manual-edit instructions and exits without error.

Tip: change the model with:

```bash
export OPENAI_MODEL="gpt-4o-mini"
```

## Deploy to GitHub Pages (automatic)

This repo includes a workflow that deploys to GitHub Pages on every push to `main`.

### Step-by-step

1) Push this repo to GitHub (or fork it).
2) In GitHub, go to **Settings → Pages**.
3) Under **Build and deployment**, set:
   - Source: **GitHub Actions**
4) Push any commit to the `main` branch.
5) After the workflow finishes, your Pages URL will show in the workflow output.

### Base path / repo name

Vite needs a base path for GitHub Pages (`/<repo-name>/`). This project auto-detects it on GitHub Actions.

If you want to override locally or in custom CI, set:

```bash
BASE_PATH="your-repo-name" npm run build
```

## Acceptance test checklist (classmate flow)

✅ A classmate can:

- Fork the repo
- Enable Pages (GitHub Actions)
- Edit `content/site.yaml`
- Push to `main`
- See the site update on the GitHub Pages URL

## Proof-of-concept demo script

1) **Before:** open the live Pages URL and note the current tagline.
2) Run:

```bash
export OPENAI_API_KEY="..."
node tools/update-content.mjs "Change my tagline to: Practical AI consulting for business teams"
```

3) Rebuild locally:

```bash
npm run build
npm run preview
```

4) Commit and push:

```bash
git add content/site.yaml
git commit -m "Update tagline"
git push origin main
```

5) **After:** refresh the Pages URL and confirm the new tagline.

## Repository layout

```
content/
  site.yaml
src/
  App.jsx
  lib/
    loadContent.js
  sections/
    About.jsx
    Contact.jsx
    Hero.jsx
    Projects.jsx
    Services.jsx
  styles.css
tools/
  schema.json
  update-content.mjs
  validate-content.mjs
.github/workflows/
  deploy.yml
```
