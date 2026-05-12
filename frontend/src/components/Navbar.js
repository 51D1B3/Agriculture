import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LanguageContext';
import { LANGUAGES } from '../i18n/translations';
import Cart from './Cart';
import TransactionHistory from './TransactionHistory';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLanguage, t } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const currentLang = LANGUAGES.find((l) => l.code === lang);

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-icon">🌾</span>
          <span className="logo-text">Labé<span className="logo-accent">Marché</span></span>
        </Link>

        {/* Desktop links */}
        <div className="navbar-links">
          <Link to="/marketplace" className={`nav-link ${isActive('/marketplace') ? 'active' : ''}`}>
            {t('marketplace')}
          </Link>
          {user?.role === 'producteur' && (
            <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
              {t('dashboard')}
            </Link>
          )}
          {user?.role === 'acheteur' && (
            <Link to="/buyer-dashboard" className={`nav-link ${isActive('/buyer-dashboard') ? 'active' : ''}`}>
              {t('dashboard')}
            </Link>
          )}
        </div>

        {/* Language selector + Auth section */}
        <div className="navbar-auth">
          {/* ── Sélecteur de langue ── */}
          <div className="lang-selector" id="lang-selector">
            <button
              className="lang-btn"
              onClick={() => setLangOpen(!langOpen)}
              aria-label="Changer de langue"
            >
              <span className="lang-flag">{currentLang?.flag}</span>
              <span className="lang-code">{currentLang?.label}</span>
              <span className="lang-chevron">{langOpen ? '▲' : '▼'}</span>
            </button>
            {langOpen && (
              <div className="lang-dropdown">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    className={`lang-option ${lang === l.code ? 'active' : ''}`}
                    onClick={() => { setLanguage(l.code); setLangOpen(false); }}
                    id={`lang-${l.code}`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                    {lang === l.code && <span className="lang-check">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {user ? (
            <div className="navbar-user">
              <Cart />
              <TransactionHistory />
              <div className="user-badge">
                <span className="user-role-dot" data-role={user.role}></span>
                <span className="user-name">{user.name}</span>
                <span className="user-role-label">
                  {user.role === 'producteur' ? t('producer') : t('buyer')}
                </span>
              </div>
              <button className="btn btn-ghost logout-btn" onClick={handleLogout}>
                {t('logout')}
              </button>
            </div>
          ) : (
            <div className="auth-btns">
              <Link to="/login" className="btn btn-ghost">{t('login')}</Link>
              <Link to="/register" className="btn btn-primary">{t('register')}</Link>
            </div>
          )}
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/marketplace" className="mobile-link" onClick={() => setMenuOpen(false)}>
            {t('marketplace')}
          </Link>
          {user?.role === 'producteur' && (
            <Link to="/dashboard" className="mobile-link" onClick={() => setMenuOpen(false)}>
              {t('dashboard')}
            </Link>
          )}
          {user?.role === 'acheteur' && (
            <Link to="/buyer-dashboard" className="mobile-link" onClick={() => setMenuOpen(false)}>
              {t('dashboard')}
            </Link>
          )}
          {/* Mobile language toggle */}
          <div className="mobile-lang-row">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                className={`mobile-lang-btn ${lang === l.code ? 'active' : ''}`}
                onClick={() => { setLanguage(l.code); setMenuOpen(false); }}
              >
                {l.flag} {l.label}
              </button>
            ))}
          </div>
          {user ? (
            <button className="mobile-link logout-mobile" onClick={handleLogout}>{t('logout')}</button>
          ) : (
            <>
              <Link to="/login" className="mobile-link" onClick={() => setMenuOpen(false)}>{t('login')}</Link>
              <Link to="/register" className="mobile-link" onClick={() => setMenuOpen(false)}>{t('register')}</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
