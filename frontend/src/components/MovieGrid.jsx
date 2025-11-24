import React from "react";
import MovieCard from "./MovieCard.jsx";

const MovieGrid = ({
  movies,
  favorites,
  onMovieClick,
  onToggleFavorite,
  loading,
  error
}) => {
  if (loading) {
    return <p className="status-text">Loading...</p>;
  }

  if (error) {
    return <p className="status-text error">{error}</p>;
  }

  if (!movies || movies.length === 0) {
    return <p className="status-text">No movies yet. Try searching above.</p>;
  }

  return (
    <div className="movie-grid">
      {movies.map((m) => (
        <MovieCard
          key={m.id}
          movie={m}
          onClick={onMovieClick}
          isFavorite={favorites.some((f) => f.id === m.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default MovieGrid;
