import { Link } from 'react-router-dom';
import '../css/Navbar.css';

function NavBar({ favoriteCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand" aria-label="Reel Scout home">
        <span className="brand-mark" aria-hidden="true">R</span>
        <span>Reel Scout</span>
      </Link>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Discover</Link>
        <Link to="/favorites" className="nav-link">
          My List
          <span className="favorite-count">{favoriteCount}</span>
        </Link>
      </div>
    </nav>
  )
}

export default NavBar;