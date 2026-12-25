# QUANT QUEST 90
A standalone React + TypeScript + Vite learning dashboard. It includes a responsive overview, CA Foundation topic map, revision checklist, reading links, research topic search, notes, project list, focus timer, compound growth calculator, help guide, and local JSON export.

## Deploy on GitHub Pages
Because this is a React + TypeScript + Vite app, GitHub needs to build it before serving it as a website. A `.github/workflows/deploy.yml` workflow is already included to do this automatically.

1. Unzip this folder.
2. Create a new repository on GitHub (public for free GitHub Pages).
3. Upload all files and folders inside the unzipped folder (make sure `.github/workflows/deploy.yml`, `src/`, `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`, and `tsconfig.app.json` are in the repository root).
4. In your GitHub repo, go to **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. Wait 1–2 minutes for the workflow in the **Actions** tab to finish. Your live site URL will appear under **Settings → Pages**.

## Run locally
- Install Node.js 20 or newer.
- Run `npm install`
- Run `npm run dev`
- For production: `npm run build`

Progress is saved in browser localStorage on the current device. This starter does not yet include cloud sync, AI APIs, or live news aggregation. Never put API secrets in frontend code.
