import React, { useEffect, useState } from "react";
import "./App.css";
import { searchMovies, getMovieDetails } from "./api";
import SearchBar from "./components/SearchBar.jsx";
import MovieGrid from "./components/MovieGrid.jsx";
import MovieDetailModal from "./components/MovieDetailModal.jsx";

const FAVORITES_KEY = "omdb_favorites";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);

  const [favorites, setFavorites] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse favorites", e);
    }
  }, []);

  const saveFavorites = (list) => {
    setFavorites(list);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  };

  const handleSearch = async (newQuery) => {
    setQuery(newQuery);
    setPage(1);
    setError("");
    setLoading(true);
    try {
      const data = await searchMovies(newQuery, 1);
      setMovies(data.movies || []);
      setTotalResults(data.totalResults || 0);
    } catch (err) {
      setError(err.message);
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = async (newPage) => {
    if (!query) return;
    setPage(newPage);
    setError("");
    setLoading(true);
    try {
      const data = await searchMovies(query, newPage);
      setMovies(data.movies || []);
      setTotalResults(data.totalResults || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = async (movie) => {
    try {
      const details = await getMovieDetails(movie.id);
      setSelectedMovie(details);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleFavorite = (movie) => {
    const exists = favorites.some((f) => f.id === movie.id);
    if (exists) {
      const updated = favorites.filter((f) => f.id !== movie.id);
      saveFavorites(updated);
    } else {
      const updated = [...favorites, movie];
      saveFavorites(updated);
    }
  };

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="app">
      <header className="header">
        <h1>OMDB Movie Explorer</h1>
        <p>Search, explore and favorite movies & series.</p>
      </header>

      <main className="main">
        <SearchBar onSearch={handleSearch} initialQuery={query} />

        <section className="results-section">
          {query && (
            <div className="results-header">
              <p>
                Showing results for <strong>{query}</strong>
              </p>
              {totalResults > 0 && (
                <p>
                  {totalResults} result(s) • Page {page} of {totalPages || 1}
                </p>
              )}
            </div>
          )}

          <MovieGrid
            movies={movies}
            favorites={favorites}
            onMovieClick={handleMovieClick}
            onToggleFavorite={handleToggleFavorite}
            loading={loading}
            error={error}
          />

          {totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={page <= 1}
                onClick={() => handlePageChange(page - 1)}
              >
                Previous
              </button>
              <span>
                Page {page} / {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => handlePageChange(page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </section>

        {favorites.length > 0 && (
          <section className="favorites-section">
            <h2>Favorites</h2>
            <div className="favorites-grid">
              {favorites.map((movie) => (
                <button
                  key={movie.id}
                  className="favorite-chip"
                  onClick={() => handleMovieClick(movie)}
                >
                  {movie.title} ({movie.year})
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <span>Powered by OMDB API</span>
      </footer>

      <MovieDetailModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}

export default App;
