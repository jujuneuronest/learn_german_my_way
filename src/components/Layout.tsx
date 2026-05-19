import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import LoginPrompt from './LoginPrompt';

const Layout: React.FC = () => {
  const { username, isAdmin, logout } = useProfile();
  const [showLogin, setShowLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu when a link is clicked (mobile)
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app-container">
      <nav className="main-nav">
        {/* Hamburger button (mobile only) */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        {/* Navigation links – hidden on mobile, shown as dropdown when open */}
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
          <Link to="/journey" onClick={closeMenu}>Journey</Link>
          <Link to="/" onClick={closeMenu}>Lessons</Link>
          <Link to="/tests" onClick={closeMenu}>Tests</Link>
          <Link to="/custom" onClick={closeMenu}>Custom Test</Link>
          <Link to="/vocabulary" onClick={closeMenu}>Vocabulary</Link>
          {isAdmin && <Link to="/admin" onClick={closeMenu}>Admin</Link>}
        </div>

        {/* User area – always visible */}
        <div className="user-area">
          {username ? (
            <>
              <span className="username">{username}</span>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => setShowLogin(true)} className="login-btn">
              Login/Sign Up
            </button>
          )}
        </div>
      </nav>

      {showLogin && <LoginPrompt onClose={() => setShowLogin(false)} />}

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;