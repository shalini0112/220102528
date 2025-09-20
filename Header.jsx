import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <h1>URL Shortener</h1>
      <nav>
        <ul style={{ display: 'flex', gap: '20px', listStyle: 'none', padding: 0 }}>
          <li><Link to="/">Shorten URL</Link></li>
          <li><Link to="/stats">Statistics</Link></li>
        </ul>
      </nav>
      <hr />
    </header>
  );
}

export default Header;