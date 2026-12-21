export async function searchMovies(query) {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`/api/movies/search?${params}`);

  if (!response.ok) {
    throw new Error(`Movie search failed (${response.status}).`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('The movie service returned an invalid response.');
  }

  return data;
}
