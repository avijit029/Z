# Zinopha

Website for Zinopha, with the frontend and backend kept separate.

```
ZINOPHA/
  frontend/   # Next.js 15 (App Router, TypeScript, Tailwind CSS) — the website
  backend/    # Python FastAPI — future API (optional for now)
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

## Backend

See [backend/README.md](backend/README.md). The frontend talks to it only through
`frontend/src/lib/api.ts`, using `NEXT_PUBLIC_API_URL`.
