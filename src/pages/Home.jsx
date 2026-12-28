import MovieCard from "../components/moviecard";
import { useEffect, useState } from "react";
import "../css/Home.css";
import { getPopularMovies, searchMovies } from "../services/api";

function Home({ favorites, onToggleFavorite }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadInitialMovies = async () => {
      setIsLoading(true);
      try {
        const results = await getPopularMovies();
        if (isMounted) {
          setMovies(results);
        }
      } catch (loadError) {
        console.error("Initial movie load failed:", loadError);
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : "Could not load movies.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadInitialMovies();
    return () => {
      isMounted = false;
    };
  }, []);

  const search = async (e) => {
    e.preventDefault();
    const query = searchQuery.trim();

    if (!query) {
      setError("Enter a movie title to search.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      setMovies(await searchMovies(query));
    } catch (searchError) {
      console.error("Movie search failed:", searchError);
      setError(searchError instanceof Error ? searchError.message : "Movie search failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">YOUR NEXT FAVORITE FILM</p>
        <h1>Find your <span>next watch.</span></h1>
        <p className="hero-copy">Explore what’s popular or search for a movie you love.</p>
        <form onSubmit={search} className="search-form" role="search">
          <label className="visually-hidden" htmlFor="movie-search">Search movies</label>
          <input
            id="movie-search"
            type="search"
            placeholder="Search movie titles..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setError("");
            }}
          />
          <button type="submit" className="search-button" disabled={isLoading}>
            {isLoading ? "Searching..." : "Search"}
          </button>
        </form>
      </section>

      <section className="results-section" aria-live="polite">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{searchQuery.trim() ? "SEARCH RESULTS" : "HAND-PICKED FOR YOU"}</p>
            <h2>{searchQuery.trim() ? "Movies matching your search" : "Popular right now"}</h2>
          </div>
          {!isLoading && movies.length > 0 && (
            <span className="result-count">{movies.length} movies</span>
          )}
        </div>
        {error && (
          <div className="notice notice-error" role="alert">
            <strong>We couldn’t load movies.</strong>
            <span>{error}</span>
            {(error.includes("TMDB_API_KEY") ||
              error.includes("TMDB_ACCESS_TOKEN") ||
              error.includes("TMDB rejected the credentials")) && (
              <span className="setup-hint">
                Check the TMDB API key in <code>.env.local</code>, then restart the app with{" "}
                <code>npm run dev</code>.
              </span>
            )}
          </div>
        )}
        {isLoading ? (
          <p className="status-message" role="status">Finding movies for you...</p>
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard
                movie={movie}
                key={movie.id}
                isFavorite={favorites.some((favorite) => favorite.id === movie.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
        {!isLoading && !error && movies.length === 0 && (
          <p className="status-message">No movies found. Try another title.</p>
        )}
      </section>
    </div>
  );
}

export default Home;
