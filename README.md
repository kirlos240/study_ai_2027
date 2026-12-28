# Study Hub · بوابة المواد الدراسية

**BY Kerolos Tadros**

A lightweight, pure HTML/CSS/JS bilingual (**Arabic & English**) university Study Hub ready for **Vercel**, **GitHub Pages**, and **100% Offline PWA** use.

## Offline / PWA Support (Works Without Internet!)
- After visiting the live link **once with internet**, the built-in Service Worker (`sw.js`) caches the main Hub and the entire Robotics course (`index.html`, `styles.css`, `app.js`, `data.js`, icons, and fonts).
- After that first visit, students can turn on **Airplane Mode / disconnect Wi-Fi**, reopen or refresh the link, and study everything offline (only external YouTube video links require internet).
- Includes `manifest.json` + PNG icons so users can install it as an app (**Install App / Add to Home Screen**) on mobile or desktop.

## Folder Structure

```text
study-hub-github/
├── index.html          # Main Study Hub dashboard (bilingual, dark/light, search, PWA)
├── manifest.json       # PWA manifest (Install App / Home Screen icon)
├── sw.js               # Service Worker (offline caching for Vercel & GitHub Pages)
├── vercel.json         # Ensures fresh sw.js updates on Vercel
├── .nojekyll           # Serves static files directly on GitHub Pages
├── README.md
├── icons/
│   ├── icon.svg
│   ├── icon-192.png
│   └── icon-512.png
└── robotics/           # Completed Robotics Study Hub (ACE 322)
    ├── index.html
    ├── styles.css
    ├── app.js
    └── data.js
```

## Deploy to GitHub + Vercel | طريقة الرفع على GitHub وVercel

1. Create a new **Public** repository on GitHub (e.g. `study-hub`).
2. Upload **all files and folders inside `study-hub-github/`** directly to the root of the repository.
3. **For Vercel:** Sign in to [vercel.com](https://vercel.com) → **Add New Project** → Import your GitHub repo → click **Deploy** (no build command needed — pure static HTML!).
4. **Or for GitHub Pages:** Repo **Settings → Pages** → **Deploy from a branch** → `main` / `/ (root)` → **Save**.

## Adding More Subjects Later | إضافة مواد جديدة لاحقاً

1. Place the new subject's folder next to `robotics/` (e.g. `cv/index.html`, `automata/index.html`).
2. In `index.html`, flip `ready: false` → `ready: true` inside the `courses` array.
3. In `sw.js`, add the new subject's files to `PRECACHE_FILES` and bump `CACHE_NAME` (e.g. `study-hub-v1` → `study-hub-v2`) so the new subject is also cached offline automatically.
4. Commit & push — Vercel / GitHub Pages updates automatically.
