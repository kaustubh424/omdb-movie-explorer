import React from "react";

const MovieCard = ({ movie, onClick, isFavorite, onToggleFavorite }) => {
  const fallbackPoster =
    "https://via.placeholder.com/300x450?text=No+Poster+Available";

  return (
    <div className="movie-card">
      <div className="poster-wrapper" onClick={() => onClick(movie)}>
        <img
          src={movie.poster || fallbackPoster}
          alt={movie.title}
          loading="lazy"
        />
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="year-type">
          {movie.year} • {movie.type?.toUpperCase()}
        </p>
      </div>
      <button
        className={`favorite-btn ${isFavorite ? "favorite" : ""}`}
        onClick={() => onToggleFavorite(movie)}
      >
        {isFavorite ? "★" : "☆"}
      </button>
    </div>
  );
};

export default MovieCard;
