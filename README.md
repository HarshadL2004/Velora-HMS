<div align="center">

# Velora

### A simpler way to manage care.

A full-stack hospital management system for patients and doctors, built with **Django REST Framework** and **React**.

<p align="center">
  <img src="https://img.shields.io/badge/Django-6-092E20?style=for-the-badge&logo=django&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white" />
</p>

---

## Contents

- [Overview](#overview)
- [Features](#features)
- [Technology](#technology)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [API](#api)
- [Available commands](#available-commands)
- [Current limitations](#current-limitations)
- [Roadmap](#roadmap)
- [Contributing](#contributing)

## Overview

Velora brings essential hospital workflows into one place. Patients can discover doctors and view availability, while doctors can create profiles, set appointment slots, and manage their schedules.

The project is split into a Django REST API and a React single-page application. SQLite is configured by default for local development; PostgreSQL can be enabled with environment variables.

## Features

| For patients | For doctors |
| --- | --- |
| Register and sign in | Register as a doctor |
| Browse doctors by specialization | Create and update a professional profile |
| View doctor profiles and availability | Set availability slots |
| Review appointment history | View and manage appointments |

**Also included:** role-aware interfaces, session-based authentication, protected routes, and a responsive UI.

## Technology

| Area | Stack |
| --- | --- |
| Backend | Django 6.0, Django REST Framework |
| Frontend | React 19.2, Vite 7.2, React Router 7 |
| API client | Axios |
| Database | SQLite (default), PostgreSQL (optional) |

## Getting started

### Prerequisites

- Python 3.10 or later
- Node.js 20.19+ or 22.12+
- npm

### 1. Start the backend

From the project root:

```bash
cd Backend
python -m venv venv
```

Activate the virtual environment:

```bash
# Windows PowerShell
.\venv\Scripts\Activate.ps1

# macOS / Linux
source venv/bin/activate
```

Install the backend packages and prepare the database:

```bash
python -m pip install django djangorestframework django-cors-headers
python manage.py migrate
```

Optionally create an administrator account:

```bash
python manage.py createsuperuser
```

Start Django:

```bash
python manage.py runserver
```

The API is available at [http://127.0.0.1:8000](http://127.0.0.1:8000).

### 2. Start the frontend

Open a second terminal from the project root:

```bash
cd Frontend
npm --prefix react-app install
npm run dev
```

Vite serves the app at [http://localhost:5173](http://localhost:5173). The frontend uses `http://127.0.0.1:8000` as its default API URL. To change it, set `VITE_API_URL` before starting the development server.

### Optional: PostgreSQL

Install the PostgreSQL driver in the active backend environment, then set the database variables before starting Django:

```powershell
python -m pip install psycopg2-binary
$env:DB_ENGINE = "postgresql"
$env:DB_NAME = "hms_db"
$env:DB_USER = "your_postgres_user"
$env:DB_PASSWORD = "your_postgres_password"
$env:DB_HOST = "127.0.0.1"
$env:DB_PORT = "5432"
```

SQLite is used when `DB_ENGINE` is unset or set to `sqlite`.

## Project structure

```text
Hms-main/
├── Backend/
│   ├── accounts/          # Authentication and user roles
│   ├── appointments/      # Appointment workflows
│   ├── doctors/           # Doctor profiles and availability
│   ├── patients/          # Patient data
│   ├── hms_backend/       # Django settings and URL configuration
│   └── manage.py
└── Frontend/
    └── react-app/
        ├── src/            # React application
        ├── package.json
        └── vite.config.js
```

## API

The backend API is served from `http://127.0.0.1:8000`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/accounts/register/` | Register a user |
| `POST` | `/api/accounts/login/` | Sign in |
| `GET` | `/api/doctors/doctors/` | List doctors |
| `GET` | `/api/doctors/doctor/profile/` | Get the signed-in doctor's profile |
| `GET` | `/api/doctors/profile-status/` | Check doctor profile status |
| `GET` / `POST` | `/api/doctors/doctor/availability/` | Read or create availability |
| `GET` | `/api/doctors/doctor/<id>/slots/` | List a doctor's available slots |

## Available commands

Run backend commands from `Backend/`:

```bash
python manage.py runserver       # Start the development server
python manage.py migrate         # Apply database migrations
python manage.py makemigrations  # Generate migrations after model changes
python manage.py createsuperuser # Create an admin account
python manage.py test            # Run backend tests
```

Run frontend commands from `Frontend/`:

```bash
npm run dev      # Start the Vite development server
npm run build    # Build for production
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

## Current limitations

- Appointment booking is currently frontend-only; backend support is pending.
- Doctor profile creation redirects need backend integration.
- Doctor image uploads need media-file configuration.

## Roadmap

- [ ] Complete appointment booking on the backend
- [ ] Add appointment email notifications
- [ ] Add consultation payments
- [ ] Add patient medical history
- [ ] Add doctor ratings and reviews
- [ ] Add search and filtering
- [ ] Build an admin dashboard
- [ ] Add PDF prescription generation
- [ ] Add video consultations

## Contributing

1. Fork the repository and create a feature branch.
2. Make your changes and run the relevant checks.
3. Commit your work and push the branch.
4. Open a pull request with a concise description.

---

<div align="center">

Made for better-connected care.

</div>
