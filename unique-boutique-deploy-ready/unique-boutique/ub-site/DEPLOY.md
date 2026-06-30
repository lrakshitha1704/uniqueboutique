# Going Live — Deployment Guide

This app is built with Next.js 14 (App Router), so it deploys natively to any
Node-friendly host. Two good free-tier options are covered below.

## ⚠️ Important: read this before you deploy

The "database" right now is two local JSON files:
`data/products.json` and `data/enquiries.json`. The API routes read and
**write** to these files on disk.

This works perfectly for local development (`npm run dev`), but most
production hosts (Vercel in particular) run your app on **serverless
functions with a read-only / ephemeral filesystem**. That means:

- The site will deploy and load fine.
- Browsing products will work.
- But submitting the admin "Create Product" form or the enquiry form will
  either fail or silently not persist — any write will vanish the next time
  that function cold-starts, and won't be visible to other visitors at all.

You have two options:

1. **Deploy as-is for a demo/preview** (read-only catalogue, browsing only).
   Fine if you just want people to see the storefront live.
2. **Swap in a real database before going live with the admin CMS.**
   Recommended for production. I can do this for you — just say the word,
   and tell me which you'd prefer:
   - **Vercel Postgres / Neon** (works great with Vercel)
   - **Supabase** (Postgres + free tier, easy to use)
   - **SQLite via Turso** (closest to a drop-in replacement for the JSON files)

---

## Option A: Deploy to Vercel (recommended, made by the Next.js team)

1. Push this project to a GitHub repo:
   ```bash
   cd ub-site
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to https://vercel.com → **Add New Project** → import the GitHub repo.
3. Vercel auto-detects Next.js. Leave defaults:
   - Build command: `next build`
   - Output: (default, no change needed)
4. Click **Deploy**. You'll get a live URL like `your-site.vercel.app` in
   about a minute.
5. (Optional) Add a custom domain under Project → Settings → Domains.

No environment variables are required for the current JSON-file version.

---

## Option B: Deploy to Railway (gives you a persistent filesystem + easy DB later)

Railway runs a long-lived container instead of serverless functions, so the
JSON-file writes *will* actually persist here (as long as you don't redeploy,
which resets the filesystem to what's in git).

1. Go to https://railway.app → **New Project** → **Deploy from GitHub repo**.
2. Select your pushed repo.
3. Railway auto-detects Node. Set:
   - Build command: `npm run build`
   - Start command: `npm run start`
4. Add a variable `PORT` is handled automatically by Railway/Next.js — no
   extra config needed.
5. Deploy. You'll get a `*.up.railway.app` URL.

---

## Local production test (before deploying anywhere)

```bash
npm install
npm run build
npm run start
```
Visit http://localhost:3000 — this runs the same build that would ship to
production, so it's the best way to catch issues early.

---

## Recommended next step

For a real boutique taking live orders/enquiries, I'd suggest moving off the
JSON files to Postgres (via Supabase or Vercel Postgres) before launch — it's
a small change to the API routes and means your data won't be lost on
redeploys or cold starts. Let me know and I'll wire it up.
