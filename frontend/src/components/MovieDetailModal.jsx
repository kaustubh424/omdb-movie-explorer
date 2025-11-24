import React from "react";

const MovieDetailModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const fallbackPoster =
    "https://via.placeholder.com/300x450?text=No+Poster+Available";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
        <div className="modal-body">
          <img
            className="modal-poster"
            src={movie.poster || fallbackPoster}
            alt={movie.title}
          />
          <div className="modal-info">
            <h2>
              {movie.title} <span>({movie.year})</span>
            </h2>
            <p className="meta">
              {movie.rated} • {movie.runtime} • {movie.genre}
            </p>
            <p className="plot">{movie.plot}</p>

            <div className="meta-section">
              <p>
                <strong>Director:</strong> {movie.director}
              </p>
              <p>
                <strong>Writer:</strong> {movie.writer}
              </p>
              <p>
                <strong>Actors:</strong> {movie.actors}
              </p>
              <p>
                <strong>Awards:</strong> {movie.awards}
              </p>
            </div>

            {movie.ratings && movie.ratings.length > 0 && (
              <div className="ratings">
                <strong>Ratings:</strong>
                <ul>
                  {movie.ratings.map((r) => (
                    <li key={r.Source}>
                      {r.Source}: {r.Value}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="meta-small">
              <strong>IMDB:</strong> {movie.imdbRating} ({movie.imdbVotes} votes)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailModal;
