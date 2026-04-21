# Amazing Race · Miami countdown

Vite + React countdown to **April 23, 2026, 6:00 PM Eastern**. Time updates on load and when you click **Refresh** (no live ticking).

## Local development

```bash
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** (see `vite.config.ts` for host/port).

## Deploy on Vercel via GitHub

### 1. Create a GitHub repository

1. On [GitHub](https://github.com/new), create a **new repository** (e.g. `amazing-race-website`).
2. Leave it **empty** (no README, no `.gitignore`, no license) so your first push is clean—or use GitHub’s instructions if you already added files.

### 2. Push this project from your Mac

In Terminal, from this folder:

```bash
cd /Users/kevingallagher/Desktop/amazing-race-website

# If you have not committed yet: git add -A && git commit -m "Your message"

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Use your real GitHub username and repo name. If GitHub shows **SSH** instead:

```bash
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```

### 3. Import the repo in Vercel

1. Sign in at [vercel.com](https://vercel.com) (GitHub login is fine).
2. **Add New… → Project → Import** your GitHub repository.
3. Vercel usually auto-detects **Vite**:
   - **Framework Preset:** Vite  
   - **Build Command:** `npm run build`  
   - **Output Directory:** `dist`  
4. Click **Deploy**.

After the first deploy, every `git push` to `main` can trigger a new production deployment (you can tune this in the project’s **Git** settings).

### Troubleshooting

- **404 on refresh:** For a SPA, add a `vercel.json` rewrite so all routes serve `index.html` if you add client-side routing later. This app is a single page at `/`, so the default is fine.
- **Wrong Node version:** In Vercel → Project → **Settings → General → Node.js Version**, pick an LTS (e.g. 22.x) if the build fails.
