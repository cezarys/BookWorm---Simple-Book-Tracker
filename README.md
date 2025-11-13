# BookWorm — Simple Book Tracker (React + Express)

**Project name:** BookWorm  
**Topic:** A minimal book tracking frontend (React + Vite) that talks to a simple Express backend (REST API with JSON file storage).

- `frontend/` — React app (Vite) that lists books, adds books, toggles read status, edits and deletes.
- `backend/` — Node + Express REST API (stores data in `db.json`) with CORS enabled.

## Quick start (development)

Requirements: Node 18+ recommended.

1. Start backend
```bash
cd backend
npm install
npm run dev
```

Backend runs on port `4000` by default.

2. Start frontend (in a new terminal)
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on port `5173` by default and talks to the backend at `http://localhost:4000/api`.

## Build & deploy

Build production frontend:
```bash
cd frontend
npm run build
# then serve the files in `dist/` with any static server
```

## What's included

- Example routes: `GET /api/books`, `POST /api/books`, `PUT /api/books/:id`, `DELETE /api/books/:id`, `POST /api/reset` (reset demo data).
- Frontend demonstrates fetch/axios calls, simple forms, and optimistic UI updates.

Feel free to open an issue or improve the project. If you want Docker files or a single combined repo with a proxy, tell me and I'll add them.
