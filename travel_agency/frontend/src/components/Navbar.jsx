import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [authOpen, setAuthOpen]   = useState(false);
  const [isLogin, setIsLogin]     = useState(true);
  const { user, logout }          = useAuth();
  const navigate                  = useNavigate();
  const location                  = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    // Set initial state
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const openLogin  = () => { setIsLogin(true);  setAuthOpen(true); setMenuOpen(false); };
  const openSignup = () => { setIsLogin(false); setAuthOpen(true); setMenuOpen(false); };
  const handleLogout = () => { logout(); navigate('/'); };

  const navClass = [
    'navbar',
    isHome && !scrolled ? 'hero-transparent' : '',
    scrolled ? 'scrolled' : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      <nav className={navClass}>
        <div className="container nav-container">
          <Link to="/" className="logo">Travelogy.</Link>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/packages">Packages</NavLink></li>
            <li><NavLink to="/destinations">Destinations</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>

            {user ? (
              <>
                <li className="nav-user">Hi, {user.name?.split(' ')[0]}</li>
                <li><button className="btn-nav btn-nav-outline" onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li><button className="btn-nav" onClick={openLogin}>Login</button></li>
                <li><button className="btn-nav btn-nav-outline" onClick={openSignup}>Sign up</button></li>
              </>
            )}
            <li>
              <select className="lang-select" defaultValue="EN">
                <option value="EN">EN</option>
                <option value="HI">HI</option>
              </select>
            </li>
          </ul>

          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultIsLogin={isLogin}
      />
    </>
  );
};

export default Navbar;
