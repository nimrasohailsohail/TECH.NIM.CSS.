# CREP — Career Readiness & Verified-Hiring Platform

A full-stack prototype: React + Tailwind frontend, Node/Express + JWT backend, JSON file storage.

## Requirements
- Node.js 18+ and npm installed on your machine
- Two terminal windows (one for backend, one for frontend)

## 1. Start the backend (Terminal 1)
```
cd backend
npm install
npm run dev
```
Runs on http://localhost:5000. On first boot it hashes the seed passwords automatically.

## 2. Start the frontend (Terminal 2)
```
cd frontend
npm install
npm run dev
```
Runs on http://localhost:5173 and proxies `/api/*` requests to the backend.

## 3. Open the app
Go to http://localhost:5173

## Demo logins (password: `crep123` for all)
| Workspace   | Email                  |
|-------------|-------------------------|
| Student     | student@crep.pk         |
| Employer    | employer@crep.pk        |
| Institution | institution@crep.pk     |
| Admin       | admin@crep.pk           |

The login screen for each workspace also has an "Autofill demo credentials" button.

## Project structure
```
crep-app/
  backend/         Express API, JWT auth, role-based route guards, JSON data store (data/db.json)
  frontend/         React (Vite) app: workspace selection, tailored signup/login, 4 role-based dashboards
```

## Notes
- Data persists to `backend/data/db.json` — it's a real file, so changes (enrollments, applications, ratings, etc.) survive server restarts. Delete and re-seed if you want a clean slate (a backup of the original seed isn't kept, so copy the file first if you want to reset later).
- This is a prototype: passwords are hashed with bcrypt, but the JWT secret is hardcoded for local dev — don't deploy this as-is to production without hardening auth, input validation, and rate limiting.
- Admin accounts aren't self-signup by design (per the spec) — use the seeded admin login.
