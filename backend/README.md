# Zinopha Backend (Python / FastAPI)

Not in use yet — this is a ready-to-grow skeleton. The frontend works without it.

## Run locally

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

- Health check: http://localhost:8000/health
- API docs: http://localhost:8000/docs

## Connect the frontend

In `frontend/.env.local` set:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

The contact form (`frontend/src/lib/api.ts`) will then POST to `/api/contact`.

## Structure

```
backend/
  app/
    main.py        # FastAPI app, CORS, routers
    config.py      # settings from environment variables
    api/
      contact.py   # POST /api/contact
  requirements.txt
```
