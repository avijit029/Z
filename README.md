# Zinopha

Website for Zinopha, with the frontend and backend kept separate.

```
ZINOPHA/
  frontend/   # Next.js 15 (App Router, TypeScript, Tailwind CSS) — the website
  backend/    # Python FastAPI + MySQL — the CMS API (content, media, leads, users)
```

## Frontend

```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

- **Edit text/content:** `frontend/src/lib/site.ts`
- **Brand colours:** `frontend/src/app/globals.css` (`@theme` block)
- **Logos:** `frontend/public/brand/`
- **SEO:** metadata in `src/app/layout.tsx`, plus `sitemap.ts` and `robots.ts`. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`).

## CMS (edit every page at /admin)

Content lives in MySQL and is edited in the admin panel at **http://localhost:3000/admin**.

```bash
# 1. backend (first time: see backend/README.md for .env, init-db, seed, create-admin)
cd backend && source .venv/bin/activate && uvicorn app.main:app --port 8000 --reload
# 2. website + admin
cd frontend && npm run dev
```

- **How it works:** the site loads all published content from `GET /api/content` (cached, tagged `cms`).
  Publishing in the admin calls `/api/revalidate`, so changes appear within seconds — no rebuild.
- **If the backend is down** the site falls back to the built-in content in `frontend/src/lib/*.ts`.
- **Seed / re-seed:** `cd frontend && npx tsx scripts/export-seed.ts ../backend/seed/content.json`,
  then `python -m app.cli seed seed/content.json --only-missing` (won't overwrite edits).
- **Layouts stay in code** (`frontend/src/components`); text, lists, menus, images and settings are in the CMS.

## Backend

See [backend/README.md](backend/README.md). The frontend talks to it only through
`frontend/src/lib/api.ts`, using `NEXT_PUBLIC_API_URL`.
