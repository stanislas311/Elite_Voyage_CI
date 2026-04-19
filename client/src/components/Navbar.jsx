import { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Globe, Menu, X, User, LogOut, Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme, lang, toggleLang, t, user, logout } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {menuOpen && (
        <div className="mobile-menu-overlay">
          <button className="mobile-menu-close" onClick={() => setMenuOpen(false)}>
            <X size={24} />
          </button>
          <ul className="mobile-menu-links">
            <li><a href="#destinations" onClick={() => setMenuOpen(false)}>{t.nav.destinations}</a></li>
            <li><a href="#how" onClick={() => setMenuOpen(false)}>{t.nav.services}</a></li>
            <li><a href="#offers" onClick={() => setMenuOpen(false)}>{t.nav.about}</a></li>
            <li><a href="/contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a></li>
          </ul>
        </div>
      )}

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="/" className="navbar-logo">
            <span className="logo-elite">Elite</span>
            <span className="logo-voyage">Voyage</span>
            <span className="logo-ci">CI</span>
          </a>

          <ul className="navbar-links">
            <li><a href="#destinations">{t.nav.destinations}</a></li>
            <li><a href="#how">{t.nav.services}</a></li>
            <li><a href="#offers">{t.nav.about}</a></li>
            <li><a href="/contact">{t.nav.contact}</a></li>
          </ul>

          <div className="navbar-actions">
            <button className="icon-btn" onClick={toggleLang}>
              <Globe size={18} />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button className="icon-btn" onClick={toggleTheme}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            {user ? (
              <div className="user-menu-wrap" ref={userMenuRef}>
                <button
                  className="nav-login-btn btn-primary"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  <User size={18} />
                  <span className="nav-login-text">{user.nom?.split(' ')[0]}</span>
                </button>
                {userMenuOpen && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-header">
                      <span className="user-dropdown-nom">{user.nom}</span>
                      <span className="user-dropdown-email">{user.email}</span>
                    </div>
                    <a href="/profile" className="user-dropdown-item" onClick={() => setUserMenuOpen(false)}>
                      <Settings size={15} />
                      Mon compte
                    </a>
                    <button className="user-dropdown-item user-dropdown-logout" onClick={logout}>
                      <LogOut size={15} />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <a href="/login" className="nav-login-btn btn-primary">
                <User size={18} />
                <span className="nav-login-text">{t.nav.login}</span>
              </a>
            )}

            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;