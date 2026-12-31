# CMS Deployment Guide

## 1. Project overview

This repository contains a clinic management system with two applications:

- **Frontend:** React 19 + Vite, located in `frontend/frontend_cms`
- **Backend:** Django + Django REST Framework, located in `backend/backend_cms`
- **Authentication:** JWT access and refresh tokens
- **Primary database:** SQLite in the current repository
- **Uploaded files:** Django `media/` directories
- **Timezone:** Asia/Dubai

The frontend is served as static files after a Vite build. The backend exposes REST endpoints under `/api/`.

## 2. Current deployment prerequisites

### Backend

- Python 3.12 or newer is recommended for the pinned Django version
- Python package dependencies from `backend/requirements.txt`
- A WSGI server such as Gunicorn in a production Linux deployment
- Persistent disk storage for the database and uploaded media
- SMTP credentials for password and OTP email features

Install backend dependencies on Windows:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
py -m pip install --upgrade pip
py -m pip install -r requirements.txt
py -m pip install gunicorn
```

Install backend dependencies on Linux:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python -m pip install gunicorn
```

### Frontend

- Node.js 20 or newer
- npm

Install and build:

```bash
cd frontend/frontend_cms
npm ci
npm run build
```

The deployable frontend is generated in `frontend/frontend_cms/dist/`.

## 3. Required production configuration

The repository is currently configured for local development and is **not production-ready as-is**.

The backend reads the following environment variables. Set them in the host's secret/environment configuration; Django does not automatically load a `.env` file.

| Variable | Purpose |
|---|---|
| `DJANGO_SECRET_KEY` | Required in production; use a unique, long random secret |
| `DJANGO_DEBUG` | Defaults to `False`; set `True` only for local development |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated backend hostnames, without schemes |
| `CORS_ALLOWED_ORIGINS` | Comma-separated exact frontend origins, including scheme |
| `CSRF_TRUSTED_ORIGINS` | Comma-separated trusted origins for Django admin/session requests |
| `DJANGO_DB_ENGINE` | Django database backend; defaults to SQLite |
| `DJANGO_DB_NAME` | Database name or SQLite path |
| `DJANGO_DB_USER`, `DJANGO_DB_PASSWORD` | Database credentials |
| `DJANGO_DB_HOST`, `DJANGO_DB_PORT` | Database connection host and port |
| `DJANGO_STATIC_ROOT` | Collected static-file destination |
| `DJANGO_MEDIA_ROOT` | Persistent upload directory |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD` | SMTP configuration |
| `EMAIL_USE_TLS`, `DEFAULT_FROM_EMAIL` | SMTP TLS toggle and sender address |
| `DJANGO_SECURE_SSL_REDIRECT` | Defaults to enabled when `DJANGO_DEBUG=False` |
| `DJANGO_HSTS_SECONDS` | Defaults to one year in production; use only when HTTPS is permanent |
| `DJANGO_HSTS_INCLUDE_SUBDOMAINS`, `DJANGO_HSTS_PRELOAD` | Optional stricter HSTS policies; enable only after validating every affected domain |

When `DJANGO_DEBUG=False`, startup fails if `DJANGO_SECRET_KEY` is missing. For local development, explicitly set `DJANGO_DEBUG=True`; settings then use a development-only key. Never use that key in a deployed environment.

Do not keep credentials or SMTP app passwords in source control. Rotate credentials that have already been committed.

### SQLite limitation

The project currently uses `db.sqlite3`. SQLite can support a small, low-concurrency deployment, but it is not recommended as the primary database for a multi-instance or high-write production service.

For production, use PostgreSQL or MySQL and migrate existing data. Set the corresponding Django engine and `DJANGO_DB_*` variables; install a compatible driver such as `psycopg` for PostgreSQL:

1. Export or backup the existing SQLite database.
2. Install the appropriate database driver in the backend environment.
3. Configure Django database settings through environment variables.
4. Run migrations against the new database.
5. Import or recreate the required application data.

## 4. Frontend environment variables

Create `frontend/frontend_cms/.env.production` before building:

```dotenv
VITE_API_BASE_URL=https://api.example.com/api
VITE_MEDIA_URL=https://api.example.com/media/
```

Notes:

- `VITE_API_BASE_URL` is also used for the JWT refresh endpoint.
- `VITE_MEDIA_URL` must point to the public media-file prefix.
- Vite variables are embedded in the build and should not contain secrets.

Example local development values:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api
VITE_MEDIA_URL=http://127.0.0.1:8000/media/
```

The Vite development server proxies `/api/` and `/media/` to `http://127.0.0.1:8000` when the frontend uses the default relative API base (`/api`). Set `VITE_API_BASE_URL` to an absolute backend API URL only when needed; that origin must be included in `CORS_ALLOWED_ORIGINS`.

## 5. Backend database initialization

Run migrations and create an administrator account:

```bash
cd backend/backend_cms
python manage.py migrate
python manage.py collectstatic --noinput
python manage.py createsuperuser
python manage.py check --deploy
```

Run all from the activated virtual environment.

Before the first real deployment, confirm that:

- migration files complete successfully
- the database has a durable backup location
- media storage is writable and persistent
- static files are collected outside the source tree

## 6. Running the backend

Development only:

```bash
cd backend/backend_cms
python manage.py runserver 0.0.0.0:8000
```

Production-style Linux command:

```bash
cd backend/backend_cms
gunicorn backend_cms.wsgi:application --bind 0.0.0.0:8000 --workers 3
```

The Gunicorn command should be managed by systemd, Docker, a process manager, or the deployment platform. Gunicorn is a runtime process server and is not currently included as a pinned dependency.

## 7. Serving static and media files

Current settings set `MEDIA_URL=/media/` and `MEDIA_ROOT=backend/backend_cms/media`, but static and media serving require deployment configuration:

- **Static files:** serve the `collectstatic` output through a CDN or reverse proxy.
- **Media files:** store profile and document uploads on persistent disk or object storage.
- **Django debug media serving:** currently works only while `DEBUG=True`; it must not be used in production.

Example Nginx location blocks:

```nginx
location /static/ {
    alias /srv/cms/static/;
}

location /media/ {
    alias /srv/cms/media/;
}

location /api/ {
    proxy_pass http://127.0.0.1:8000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

The frontend should be served from the Vite `dist/` directory. Configure SPA fallback so routes return `index.html`.

## 8. Reverse proxy and HTTPS

Terminate HTTPS at the reverse proxy or platform edge:

- force HTTP to HTTPS
- set `SECURE_PROXY_SSL_HEADER`
- enable `SECURE_SSL_REDIRECT`
- enable secure cookies
- set `SESSION_COOKIE_SECURE=True`
- set `CSRF_COOKIE_SECURE=True`
- set valid `ALLOWED_HOSTS`

JWTs are currently stored in browser `localStorage`; the frontend logout and refresh behavior is in `src/services/api.js`.

## 9. API routes

The Django project mounts application routes at `/api/`. Important route groups include:

- Authentication: `/api/auth/token/`, `/api/auth/refresh/`, `/api/login/`, `/api/register/`
- Password reset: `/api/send-otp/`, `/api/verify-otp/`, `/api/reset-password/`
- Profiles: `/api/profile/`, `/api/patientprofile/`, `/api/doctorprofile/`, `/api/receptionistprofile/`
- Clinical records: `/api/department/`, `/api/medicaltest/`, `/api/medicine/`, `/api/prescriptions/`
- Scheduling: `/api/appointment/`, `/api/doctor-availability/`, `/api/consultation/`
- Billing: `/api/billing/`
- Dashboards: `/api/admin/dashboard-stats/`, `/api/receptionist/dashboard/`, `/api/doctor/dashboard-stats/`, `/api/patient/dashboard/`
- Django administration: `/admin/`

The complete route list is maintained in `backend/backend_cms/backend_cms_app/urls.py`.

JWT-protected calls use:

```http
Authorization: Bearer <access-token>
```

## 10. Deployment checklist

1. Replace hard-coded Django secret, email credentials, and any other secrets.
2. Set `DEBUG=False` and explicit `ALLOWED_HOSTS`.
3. Configure only the real frontend origins in CORS.
4. Move the database to a managed production database.
5. Configure and mount persistent media storage.
6. Configure `STATIC_ROOT` and static-file serving.
7. Set all frontend Vite variables and rebuild the frontend.
8. Run migrations and `collectstatic`.
9. Run `python manage.py check --deploy`.
10. Create a Django superuser through a secure process.
11. Configure HTTPS and security headers.
12. Configure database and media backups.
13. Configure health checks and application logs.
14. Restrict SMTP credentials and admin access.

### Automated integration checks

Run the API tests against the Django test database:

```bash
cd backend/backend_cms
export DJANGO_DEBUG=True
python manage.py test backend_cms_app.tests
```

On Windows PowerShell, use `$env:DJANGO_DEBUG = "True"` instead of the `export` line. These tests cover database-backed login, invalid credentials, JWT refresh, the authenticated profile route, and a CORS preflight with a configured frontend origin. They do not replace a browser check against the actual deployed domains and a real account.

Check production security settings after exporting the deployment environment:

```bash
python manage.py check --deploy
```

## 11. Backup and restore

At minimum, back up:

- the production database
- `media/` uploads
- environment/secret configuration
- migration history

Example SQLite backup:

```bash
sqlite3 backend/backend_cms/db.sqlite3 ".backup 'cms-backup.sqlite3'"
```

Do not store an unencrypted clinical database backup in public storage. CMS data should be handled according to the applicable healthcare/privacy requirements.

## 12. Suggested post-deployment checks

- `https://api.example.com/admin/` loads over HTTPS
- `/api/auth/token/` accepts valid credentials
- JWT refresh succeeds
- profile images load from the configured media URL
- patient, doctor, receptionist, and admin dashboards load
- appointment scheduling, consultations, prescriptions, and billing work
- frontend routes load without 404s
- logs contain no secrets or unhandled exceptions
