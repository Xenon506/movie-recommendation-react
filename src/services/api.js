async function requestMovies(path, params = {}) {
  const searchParams = new URLSearchParams(params);
  const query = searchParams.size > 0 ? `?${searchParams}` : "";
  const response = await fetch(`/api/movies/${path}${query}`);
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || `Movie request failed (${response.status}).`);
  }

  if (!data) {
    throw new Error("The movie service returned an invalid response.");
  }

  return data;
}

export async function getPopularMovies() {
  const movies = await requestMovies("popular");
  if (!Array.isArray(movies)) {
    throw new Error("The movie service returned an invalid response.");
  }

  return movies;
}

export async function searchMovies(query) {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) {
    throw new Error("A movie title is required.");
  }

  const movies = await requestMovies("search", { q: normalizedQuery });
  if (!Array.isArray(movies)) {
    throw new Error("The movie service returned an invalid response.");
  }

  return movies;
}

export async function getMovieDetails(movieId) {
  if (!Number.isInteger(movieId) || movieId < 1) {
    throw new Error("A valid movie ID is required.");
  }

  const movie = await requestMovies(String(movieId));
  if (!movie || typeof movie !== "object" || Array.isArray(movie)) {
    throw new Error("The movie service returned an invalid response.");
  }

  return movie;
}
