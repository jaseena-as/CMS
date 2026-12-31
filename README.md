# Clinic Management System

A full-stack clinic management application with Django REST Framework and React.

## Repository layout

```text
CMS/
  backend/
    requirements.txt
    backend_cms/
      manage.py
      backend_cms/       # Django project settings and URLs
      backend_cms_app/   # Models, API views, serializers, and routes
      media/             # Uploaded profile photos
  frontend/
    frontend_cms/
      src/
      public/
      dist/              # Generated after npm run build
```

## Local development

### Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
$env:DJANGO_DEBUG = "True"
python -m pip install -r requirements.txt
cd backend_cms
python manage.py migrate
python manage.py runserver
```

On Linux or macOS, activate the virtual environment with `source .venv/bin/activate` and set `export DJANGO_DEBUG=True` before running Django commands. `DJANGO_DEBUG` defaults to `False`; local development must enable it explicitly. Production must keep it `False` and provide `DJANGO_SECRET_KEY`.

### Frontend

```bash
cd frontend/frontend_cms
npm ci
```

Create `.env.local`:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_MEDIA_URL=http://127.0.0.1:8000/media/
```

Then start Vite:

```bash
npm run dev
```

The frontend defaults to Vite's standard `http://localhost:5173` development origin.

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for production requirements, environment configuration, database migration, static/media setup, Nginx examples, backup guidance, and a deployment checklist.
