import { useState } from 'react';

function Header({ darkTheme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <nav>
        <h1>Serwis PC</h1>
        <ul className={`nav-links ${menuOpen ? 'aktywne' : ''}`}>
          <li><a href="#witam" onClick={closeMenu}>Start</a></li>
          <li><a href="#uslugi" onClick={closeMenu}>Usługi</a></li>
          <li><a href="#realizacje" onClick={closeMenu}>Realizacje</a></li>
          <li><a href="#faq" onClick={closeMenu}>FAQ</a></li>
          <li><a href="#kontakt" onClick={closeMenu}>Kontakt</a></li>
        </ul>

        <div className="nav-controls">
          <button
            id="theme-btn"
            onClick={onToggleTheme}
            aria-label="Zmień motyw"
          >
            {darkTheme ? '☀️' : '🌙'}
          </button>
          <button
            id="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Otwórz menu"
          >
            ☰
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Header;