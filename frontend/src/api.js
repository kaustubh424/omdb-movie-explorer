const API_BASE = "http://localhost:5000/api";

export async function searchMovies(query, page = 1) {
  const res = await fetch(
    `${API_BASE}/search?q=${encodeURIComponent(query)}&page=${page}`
  );
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to search movies");
  }
  return res.json();
}

export async function getMovieDetails(id) {
  const res = await fetch(`${API_BASE}/movies/${id}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to get movie details");
  }
  return res.json();
}
