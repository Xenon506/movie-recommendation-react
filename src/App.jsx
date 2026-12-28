import './css/App.css'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import { Navigate, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import { useEffect, useState } from 'react'

function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedFavorites = JSON.parse(localStorage.getItem('movie-favorites') || '[]')
      return Array.isArray(storedFavorites) ? storedFavorites : []
    } catch (error) {
      console.error('Could not read saved favorites:', error)
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('movie-favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(movie) {
    setFavorites((currentFavorites) =>
      currentFavorites.some((favorite) => favorite.id === movie.id)
        ? currentFavorites.filter((favorite) => favorite.id !== movie.id)
        : [...currentFavorites, movie],
    )
  }

  return (
    <div>
      <NavBar favoriteCount={favorites.length} />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
