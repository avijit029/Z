# Zinopha Backend (FastAPI CMS)

Headless CMS + form inbox for the Zinopha website. The Next.js frontend reads
published content from `GET /api/content` and the admin UI talks to `/api/admin/*`.

Stack: FastAPI, SQLAlchemy 2 (sync) + PyMySQL on MySQL 8, bcrypt, PyJWT (HS256, 12h).

## Setup

```bash
cd backend
/opt/homebrew/bin/python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # then fill in DATABASE_URL, JWT_SECRET, REVALIDATE_SECRET
```

The MySQL database and user must exist first (utf8mb4), e.g.:

```sql
CREATE DATABASE zinopha_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE USER 'zinopha'@'127.0.0.1' IDENTIFIED BY '...';
GRANT ALL ON zinopha_cms.* TO 'zinopha'@'127.0.0.1';
```

Then:

```bash
python -m app.cli init-db                                     # create tables
python -m app.cli create-admin --email you@example.com --name "You"   # prompts for password
python -m app.cli seed path/to/seed.json                      # optional: load + publish content
uvicorn app.main:app --reload --port 8000
```

- Health: http://localhost:8000/health (`db` is false when MySQL is unreachable)
- API docs: http://localhost:8000/docs, schema: `/openapi.json`

## Configuration (env or `backend/.env`)

| Variable | Default | Purpose |
|---|---|---|
| `DATABASE_URL` | `mysql+pymysql://zinopha:change-me@127.0.0.1:3306/zinopha_cms?charset=utf8mb4` | SQLAlchemy URL |
| `JWT_SECRET` | *(empty: login fails)* | HS256 signing secret |
| `CORS_ORIGINS` | `http://localhost:3000` | comma-separated origins |
| `MEDIA_DIR` | `backend/uploads` | upload storage, served at `/media/<file>` |
| `PUBLIC_API_URL` | `http://localhost:8000` | base for absolute media URLs |
| `FRONTEND_REVALIDATE_URL` | `http://localhost:3000/api/revalidate` | Next.js revalidation hook |
| `REVALIDATE_SECRET` | *(empty: revalidation disabled)* | sent as `x-revalidate-secret` |
| `ADMIN_PASSWORD` | – | non-interactive `create-admin` |

## CLI

```
python -m app.cli init-db
python -m app.cli create-admin --email E --name N     # upsert as admin; password via getpass or ADMIN_PASSWORD
python -m app.cli seed FILE.json [--only-missing]
```

`seed` reads `{"documents":[{"type","slug","title","sort_order","data"}]}` and upserts each by
`(type, slug)`, setting both draft and published data (status published). Re-running updates
existing documents; `--only-missing` skips existing ones so editors' changes are kept. The whole
file is validated before anything is written; counts per type are printed.

## Content model

Every piece of content is a **document** `(type, slug)` with a draft (`data`) and a published copy
(`published_data`). Documents with `type == "singleton"` are single pages/blocks keyed by slug
(e.g. `home`, `site`); any other type is a collection, ordered by `sort_order` then `id`.
Every save/publish/restore creates a revision (the last 50 per document are kept).

## API overview

Public (no auth):

| Method | Path | Notes |
|---|---|---|
| GET | `/health` | `{"status":"ok","db":bool}` |
| GET | `/api/content` | `{"singletons":{slug:data}, "collections":{type:[{slug,title,sort_order,data}]}, "updated_at"}` (published only) |
| POST | `/api/contact` | `{name,email,company?,message,kind?="contact",meta?}` → `{"ok":true}`; stored in submissions |
| GET | `/media/<filename>` | uploaded files |

Admin (`Authorization: Bearer <token>`, prefix `/api/admin`):

| Method | Path | Notes |
|---|---|---|
| POST | `/login` | `{email,password}` → `{token,user}` |
| GET | `/me`, `/summary` | current user; dashboard counts |
| GET/POST | `/documents[?type=]` | list (no data) / create draft (409 on duplicate slug) |
| PUT | `/documents/reorder` | `{type, ids}` |
| GET/PUT/DELETE | `/documents/{id}` | read full / save draft / delete (singletons: admin only) |
| POST | `/documents/{id}/publish`, `/unpublish`, `/discard`, `/duplicate` | workflow |
| GET | `/documents/{id}/revisions`, `/revisions/{rev_id}` | history |
| POST | `/documents/{id}/restore/{rev_id}` | restore into draft |
| GET/POST | `/media` | list / multipart upload (`file`, `alt`); PNG, JPEG, WebP, GIF, SVG, PDF, ≤10 MB |
| PATCH/DELETE | `/media/{id}` | edit alt / delete (removes file) |
| GET | `/submissions?status=&kind=&q=` | newest first, max 500 |
| GET | `/submissions/export.csv` | CSV download (same filters) |
| PATCH/DELETE | `/submissions/{id}` | `{status}` / delete (admin only) |
| GET/POST | `/users` | admin only |
| PATCH/DELETE | `/users/{id}` | admin only; cannot delete/deactivate/demote yourself |

Errors are JSON `{"detail": "..."}`: 401 bad/expired token, 403 role violation, 404 missing,
409 conflict, 422 validation.

After publish, unpublish, delete and reorder, the backend POSTs `{"tags":["cms"]}` to
`FRONTEND_REVALIDATE_URL` (fire-and-forget, 3 s timeout; failures are only logged).

## Structure

```
backend/
  app/
    main.py          # app, CORS, routers, /media mount
    config.py        # env settings (loads backend/.env)
    db.py            # engine, session, init_db, db_ok
    models.py        # users, documents, revisions, media, submissions
    auth.py          # bcrypt, JWT, current_user / require_admin
    services.py      # validation + revision helpers (shared with CLI)
    revalidate.py    # Next.js revalidation trigger
    cli.py           # init-db, create-admin, seed
    api/
      public.py      # /health, /api/content
      contact.py     # POST /api/contact
      admin/         # account, documents, media, submissions, users
  .env.example
  requirements.txt
```
