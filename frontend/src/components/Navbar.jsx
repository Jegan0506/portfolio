import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import {
  FiSun, FiMoon, FiMenu, FiX, FiCode
} from 'react-icons/fi';

const NAV_LINKS = [
  { path: '/',               label: 'Home' },
  { path: '/about',          label: 'About' },
  { path: '/skills',         label: 'Skills' },
  { path: '/projects',       label: 'Projects' },
  { path: '/certifications', label: 'Certs' },
  { path: '/achievements',   label: 'Wins' },
  { path: '/resume',         label: 'Resume' },
  { path: '/contact',        label: 'Contact' },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} style={styles.nav}>
      <div className="container" style={styles.inner}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <FiCode style={{ color: 'var(--accent-cyan)', fontSize: '1.3rem' }} />
          <span style={styles.logoText}>devfolio<span style={{ color: 'var(--accent-cyan)' }}>.</span></span>
        </Link>

        {/* Desktop links */}
        <div style={styles.links} className="nav-desktop">
          {NAV_LINKS.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              style={({ isActive }) => ({
                ...styles.link,
                color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              })}
              end={path === '/'}
            >
              {label}
              {location.pathname === path && <span style={styles.activeDot} />}
            </NavLink>
          ))}
        </div>

        {/* Right controls */}
        <div style={styles.controls}>
          <button onClick={toggleTheme} style={styles.iconBtn} title="Toggle theme" aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>

          <Link to="/admin/login" style={{ ...styles.link, display: 'none' }} className="admin-link">
            Admin
          </Link>

          {/* Hamburger */}
          <button
            style={styles.iconBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            className="hamburger"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div style={{
        ...styles.mobileMenu,
        maxHeight: menuOpen ? '600px' : '0',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
      }}>
        {NAV_LINKS.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            style={({ isActive }) => ({
              ...styles.mobileLink,
              color: isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              background: isActive ? 'var(--accent-cyan-dim)' : 'transparent',
            })}
            end={path === '/'}
          >
            {label}
          </NavLink>
        ))}
        <Link to="/admin/login" style={styles.mobileAdminLink}>Admin Panel</Link>
      </div>

      <style>{`
        @media (min-width: 769px) { .hamburger { display: none !important; } .nav-desktop { display: flex !important; } }
        @media (max-width: 768px) { .nav-desktop { display: none !important; } }
      `}</style>
    </nav>
  );
};

const styles = {
  nav: { width: '100%' },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '1.1rem',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
  },
  link: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.875rem',
    fontWeight: 500,
    padding: '0.4rem 0.75rem',
    borderRadius: '6px',
    position: 'relative',
    transition: 'var(--transition-fast)',
    textDecoration: 'none',
  },
  activeDot: {
    position: 'absolute',
    bottom: '-2px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: 'var(--accent-cyan)',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  iconBtn: {
    background: 'transparent',
    border: '1px solid var(--border-subtle)',
    color: 'var(--text-secondary)',
    padding: '0.45rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    transition: 'var(--transition-fast)',
  },
  mobileMenu: {
    overflow: 'hidden',
    transition: 'max-height 0.3s ease, opacity 0.3s ease',
    background: 'var(--bg-glass)',
    backdropFilter: 'blur(20px)',
    borderTop: '1px solid var(--border-subtle)',
    padding: '0.5rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  mobileLink: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.9rem',
    fontWeight: 500,
    padding: '0.65rem 1rem',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'var(--transition-fast)',
  },
  mobileAdminLink: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
    padding: '0.5rem 1rem',
    color: 'var(--text-muted)',
    textDecoration: 'none',
    borderTop: '1px solid var(--border-subtle)',
    marginTop: '0.5rem',
    paddingTop: '1rem',
  },
};

export default Navbar;
