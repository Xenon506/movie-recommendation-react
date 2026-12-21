import MovieCard from "../components/moviecard";
import { useEffect, useState } from "react";
import "../css/Home.css";
import { searchMovies } from "../services/api";

const fallbackMovies = [
  { id: 1, title: "john wick", release_date: "24-01-1938" },
  { id: 2, title: "jonny jonny", release_date: "2-04-1938" },
  { id: 3, title: "millionaire", release_date: "44-03-1938" },
  { id: 11, title: "golden days", release_date: "4-02-1938" },
  { id: 4, title: "yes sir", release_date: "5-06-1938" },
];

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState(fallbackMovies);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadInitialMovies = async () => {
      setIsLoading(true);
      try {
        const results = await searchMovies("John Wick");
        if (isMounted && results.length > 0) {
          setMovies(results);
        }
      } catch (loadError) {
        console.error("Initial movie load failed:", loadError);
        if (isMounted) {
          setError("Could not load recommendations. Showing sample movies.");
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
      <form onSubmit={search} className="search-form">
        <input
          type="text"
          placeholder="search for Movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setError("");
          }}
        ></input>
        <button type="submit" className="search-btn" disabled={isLoading}>
          {isLoading ? "Searching..." : "Search"}
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
      {!isLoading && !error && movies.length === 0 && (
        <p>Search for a movie to get recommendations.</p>
      )}
    </div>
  );
}

export default Home;
