# Reviewing The Intelligence Stack

This site is an educational resource and is **gated on Westwood compliance sign-off**. It is kept
in a **private** repository and is **not publicly hosted**. Please review it locally.

## Run it locally

Double-click `run.bat` in this folder (Windows, Node.js 20+). It installs dependencies, builds the
app, and serves the production build at:

```text
http://127.0.0.1:4173/
```

Or manually:

```powershell
cd app
npm install
npm run build
npm run preview
```

## Deployment posture (important)

- The GitHub Pages workflow (`.github/workflows/deploy-pages.yml`) is **manual-only** by design — it
  will **not** auto-deploy on push. Do **not** enable public hosting until compliance has approved
  the content.
- The Vite base path is `/intelligence-stack/` when building for GitHub Pages (`GITHUB_PAGES=true`),
  otherwise relative (`./`).
- This project was duplicated from the PWRX site; the original PWRX repo is untouched and this repo
  has no `origin` remote pointing to it.

## For compliance reviewers

See **`COMPLIANCE_REVIEW.md`** for the content summary, the disclaimer approach, the third-party
sources used, what was deliberately excluded, and a reviewer checklist.
