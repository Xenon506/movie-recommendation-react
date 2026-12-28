import MovieCard from '../components/moviecard'
import '../css/Favorites.css'

function Favorites({ favorites, onToggleFavorite }) {
  return (
    <section className="favorites">
      <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
      <h1>My List</h1>
      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <span className="empty-heart" aria-hidden="true">♡</span>
          <h2>Your list is waiting for a favorite.</h2>
          <p>Save movies with the heart button and they’ll show up here.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard
              movie={movie}
              key={movie.id}
              isFavorite
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Favorites