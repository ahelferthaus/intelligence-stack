# Sharing PWRX

## Local launcher

Double-click `run.bat` in this folder. It installs dependencies if needed, builds the Vite app, opens the browser, and serves the production build at:

```text
http://127.0.0.1:4173/
```

Requirements:

- Windows
- Node.js 20 or newer

## MOVE37 entry

Use this file path for the "Other" entry:

```text
C:\Users\ahelfert\Westwood Group\Multi-Asset - Documents\Models\AH Claude Code\PWRX\run.bat
```

If MOVE37 expects a URL-style link, use:

```text
file:///C:/Users/ahelfert/Westwood%20Group/Multi-Asset%20-%20Documents/Models/AH%20Claude%20Code/PWRX/run.bat
```

## Web link for external review

For a colleague outside this machine, a `run.bat` link will not work unless they have the project folder locally. To give a normal web link, deploy the static build in `app/dist` to GitHub Pages, Netlify, Vercel, or an internal static web host.

This repo includes a GitHub Pages workflow at:

```text
.github/workflows/deploy-pages.yml
```

After pushing to `main`, enable GitHub Pages in the GitHub repo settings with source set to **GitHub Actions**. If the source is set to "Deploy from a branch", GitHub Pages will serve the repository root and show "File not found" because the Vite app is built from `app/dist`.

Settings path:

```text
GitHub repo > Settings > Pages > Build and deployment > Source > GitHub Actions
```

The expected review URL is:

```text
https://ahelferthaus.github.io/PWRX/
```

Build command:

```powershell
cd app
npm.cmd ci
npm.cmd run build
```

Static output folder:

```text
app/dist
```
