import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import SimpleCache from "./cache.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const OMDB_API_KEY = process.env.OMDB_API_KEY;
const OMDB_BASE_URL = "https://www.omdbapi.com/";

if (!OMDB_API_KEY) {
  console.error("❌ Missing OMDB_API_KEY in .env");
  process.exit(1);
}

app.use(cors());
app.use(express.json());

const cache = new SimpleCache();

const buildCacheKey = (prefix, params) =>
  `${prefix}:${Object.entries(params)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("&")}`;

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "omdb-movie-explorer", time: new Date() });
});

app.get("/api/search", async (req, res) => {
  try {
    const query = (req.query.q || "").trim();
    const page = parseInt(req.query.page || "1", 10);

    if (!query) {
      return res.status(400).json({ error: "Query parameter 'q' is required" });
    }

    const cacheKey = buildCacheKey("search", { q: query, page });
    const cached = cache.get(cacheKey);
    if (cached) {
      return res.json({ fromCache: true, ...cached });
    }

    const omdbResponse = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        s: query,
        page
      }
    });

    const data = omdbResponse.data;

    if (data.Response === "False") {
      return res.status(404).json({ error: data.Error || "No results found" });
    }

    const result = {
      fromCache: false,
      totalResults: Number(data.totalResults || 0),
      movies: (data.Search || []).map((item) => ({
        id: item.imdbID,
        title: item.Title,
        year: item.Year,
        type: item.Type,
        poster: item.Poster && item.Poster !== "N/A" ? item.Poster : null
      }))
    };

    cache.set(cacheKey, result);
    res.json(result);
  } catch (err) {
    console.error("Error in /api/search:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/movies/:id", async (req, res) => {
  try {
    const imdbID = req.params.id;
    if (!imdbID) {
      return res.status(400).json({ error: "Movie ID is required" });
    }

    const cacheKey = buildCacheKey("movie", { id: imdbID });
    const cached = cache.get(cacheKey);
    if (cached) {
      return res.json({ fromCache: true, ...cached });
    }

    const omdbResponse = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: OMDB_API_KEY,
        i: imdbID,
        plot: "full"
      }
    });

    const data = omdbResponse.data;

    if (data.Response === "False") {
      return res.status(404).json({ error: data.Error || "Movie not found" });
    }

    const result = {
      fromCache: false,
      id: data.imdbID,
      title: data.Title,
      year: data.Year,
      rated: data.Rated,
      released: data.Released,
      runtime: data.Runtime,
      genre: data.Genre,
      director: data.Director,
      writer: data.Writer,
      actors: data.Actors,
      plot: data.Plot,
      language: data.Language,
      country: data.Country,
      awards: data.Awards,
      poster: data.Poster && data.Poster !== "N/A" ? data.Poster : null,
      ratings: data.Ratings,
      metascore: data.Metascore,
      imdbRating: data.imdbRating,
      imdbVotes: data.imdbVotes,
      type: data.Type,
      totalSeasons: data.totalSeasons,
      boxOffice: data.BoxOffice,
      production: data.Production,
      website: data.Website
    };

    cache.set(cacheKey, result);
    res.json(result);
  } catch (err) {
    console.error("Error in /api/movies/:id:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running at http://localhost:${PORT}`);
});
