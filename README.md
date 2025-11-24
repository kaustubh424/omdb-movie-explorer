🏆 OMDB Movie Explorer

A full-stack movie search application built using React + Node.js + Express, powered by the OMDB API.
Users can search movies/series, view detailed information, and manage a favorites list.

🚀 Tech Stack
Category	Technology
Frontend	React, Vite, JavaScript, CSS
Backend	Node.js, Express.js, Axios
Caching	In-memory cache (TTL + max size)
Environment	.env for secure API key handling
🔍 Features

✔ Search movies/series by title
✔ Display posters, titles, year & type
✔ Detailed modal view (Plot, Actors, Ratings, Director, Runtime, Awards, Genre)
✔ Add/remove favorites ⭐ (stored in localStorage)
✔ Responsive UI (mobile + desktop)
✔ REST backend with caching to reduce API calls

📌 API Endpoints (Backend)
Method	Endpoint	Description
GET	/api/health	Health check
GET	/api/search?q=<title>&page=<n>	Search movies/series
GET	/api/movies/:id	Get full movie details
🛠️ How to Run Locally
🔹 Backend
cd backend
npm install
# Create .env and set OMDB_API_KEY
npm start

🔹 Frontend
cd frontend
npm install
npm run dev
