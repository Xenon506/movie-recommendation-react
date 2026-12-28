
import "../css/MovieCard.css";

function MovieCard({ movie, isFavorite, onToggleFavorite }) {
  const year = movie.release_date?.slice(0, 4)

  return (
    <article className="movie-card">
      <div className="movie-poster">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={`${movie.title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="poster-placeholder" aria-label="No poster available">
            <span aria-hidden="true">🎬</span>
            <span>Poster unavailable</span>
          </div>
        )}
        <button
          className={`favorite-btn${isFavorite ? " active" : ""}`}
          type="button"
          onClick={() => onToggleFavorite(movie)}
          aria-label={isFavorite ? `Remove ${movie.title} from My List` : `Add ${movie.title} to My List`}
          aria-pressed={isFavorite}
        >
          <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
        </button>
      </div>
      <div className="movie-info">
        <h2>{movie.title}</h2>
        <div className="movie-meta">
          {year && <span>{year}</span>}
          {typeof movie.vote_average === "number" && movie.vote_average > 0 && (
            <span className="movie-rating">★ {movie.vote_average.toFixed(1)}</span>
          )}
        </div>
        {movie.overview && <p className="movie-overview">{movie.overview}</p>}
      </div>
    </article>
  )
}

export default MovieCard