import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css'

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div>
      <header className="site-header">
        <Link to="/" className="brand" onClick={closeMenu}>
          Students <span>Lodge</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/lodges" onClick={closeMenu}>Find Lodges</Link>
          <Link to="/About" onClick={closeMenu}>About Us</Link>
          <Link to="/LoginPage" onclick={closeMenu}>Login</Link>
          <Link to="/RegisterPage" onclick={closeMenu}>Register</Link>
        </nav>
      </header>
    </div>
  );
};

export default Header;
