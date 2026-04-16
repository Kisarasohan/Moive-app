import React, { useState } from 'react';
import './SearchBar.css';
import { Link } from 'react-router-dom';

function SearchBar({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleChange = (e) => setSearchQuery(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) onSearch(searchQuery);
  };

  return (
    <>
      {/* ── NAVBAR ── branding + links only, no search here */}
      <nav className="navbar">
        <Link to="/" className="nav-brand">
          🎬 FindIt
        </Link>

        {/* Hamburger for mobile */}
        <button
          className={`nav-toggle ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
          <li><Link to="/quote" onClick={() => setIsMenuOpen(false)}>Quote</Link></li>
          {/* Add more links here as needed */}
        </ul>
      </nav>

      {/* ── HERO SEARCH — in body, not navbar ── */}
      <div className="search-hero">
        <h1 className="search-title">Find It</h1>
        <p className="search-subtitle">The Ultimate Movie Search Tool</p>

        <form className="search-form" onSubmit={handleSubmit}>
          <div className="search-input-wrap">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              className="search-input"
              value={searchQuery}
              onChange={handleChange}
              placeholder="Search for a movie..."
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => { setSearchQuery(''); }}
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" className="search-btn">Search</button>
        </form>
      </div>
    </>
  );
}

export default React.memo(SearchBar);