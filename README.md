# OMDB Movie Explorer

A simple full-stack project using Node.js (Express) for the backend and React (Vite) for the frontend.

## Project Structure

- `backend/` – Node.js + Express API (wraps OMDB API, adds caching)
- `frontend/` – React + Vite UI

## Prerequisites

- Node.js (>= 18 recommended)
- OMDB API key from https://www.omdbapi.com/apikey.aspx

---

## 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
OMDB_API_KEY=YOUR_OMDB_API_KEY_HERE
PORT=5000
CACHE_TTL_MS=600000
CACHE_MAX_ITEMS=100
```

Run backend:

```bash
npm start
# Backend runs on http://localhost:5000
```

Test endpoints:

- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/search?q=batman`
- `GET http://localhost:5000/api/movies/tt0372784`

---

## 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
# Default: http://localhost:5173
```

The frontend talks to `http://localhost:5000/api` by default.

---

## 3. Run Flow

1. Start backend (`npm start` in `backend/`)
2. Start frontend (`npm run dev` in `frontend/`)
3. Open the frontend URL shown in the terminal (usually `http://localhost:5173`)
4. Search for movies, view details, and mark favorites.

---

## 4. For GitHub Submission

1. Initialize git in the root folder (`omdb-movie-explorer/`)
2. Commit the code.
3. Push to a public GitHub repository.
4. Reply to the email with the repo link.
