import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiCode, FiHeart } from 'react-icons/fi';

const SOCIAL = [
  { icon: FiGithub,   href: 'https://github.com/yourusername',        label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/yourprofile',    label: 'LinkedIn' },
  { icon: FiTwitter,  href: 'https://twitter.com/yourhandle',         label: 'Twitter' },
  { icon: FiMail,     href: 'mailto:yourname@example.com',            label: 'Email' },
];

const QUICK_LINKS = [
  { path: '/about',          label: 'About' },
  { path: '/projects',       label: 'Projects' },
  { path: '/skills',         label: 'Skills' },
  { path: '/certifications', label: 'Certifications' },
  { path: '/resume',         label: 'Resume' },
  { path: '/contact',        label: 'Contact' },
];

const Footer = () => (
  <footer style={styles.footer}>
    <div className="container">
      <div style={styles.grid}>
        {/* Brand */}
        <div>
          <div style={styles.brand}>
            <FiCode style={{ color: 'var(--accent-cyan)' }} />
            <span style={styles.brandText}>devfolio<span style={{ color: 'var(--accent-cyan)' }}>.</span></span>
          </div>
          <p style={styles.bio}>
            Building scalable web experiences with clean code and thoughtful design.
          </p>
          <div style={styles.socials}>
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={styles.socialLink} title={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={styles.colTitle}>Quick Links</h4>
          <nav style={styles.linkList}>
            {QUICK_LINKS.map(({ path, label }) => (
              <Link key={path} to={path} style={styles.footerLink}>{label}</Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 style={styles.colTitle}>Get in Touch</h4>
          <p style={styles.contactLine}>📧 yourname@example.com</p>
          <p style={styles.contactLine}>📍 Chennai, India</p>
          <p style={styles.contactLine}>💼 Open to opportunities</p>
          <Link to="/contact" className="btn btn-outline" style={{ marginTop: '1rem', fontSize: '0.82rem' }}>
            Send Message
          </Link>
        </div>
      </div>

      <div style={styles.bottom}>
        <span style={styles.copy}>
          © {new Date().getFullYear()} devfolio. Built with{' '}
          <FiHeart style={{ color: '#FF6B6B', display: 'inline', verticalAlign: 'middle' }} />{' '}
          using React & Node.js
        </span>
        <Link to="/admin/login" style={styles.adminLink}>Admin</Link>
      </div>
    </div>
  </footer>
);

const styles = {
  footer: {
    background: 'var(--bg-secondary)',
    borderTop: '1px solid var(--border-subtle)',
    padding: '3.5rem 0 1.5rem',
    marginTop: 'auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2.5rem',
    paddingBottom: '2.5rem',
    borderBottom: '1px solid var(--border-subtle)',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginBottom: '0.75rem',
  },
  brandText: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '1.1rem',
    color: 'var(--text-primary)',
  },
  bio: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    lineHeight: 1.65,
    marginBottom: '1rem',
    maxWidth: '280px',
  },
  socials: { display: 'flex', gap: '0.5rem' },
  socialLink: {
    color: 'var(--text-muted)',
    fontSize: '1.1rem',
    padding: '0.45rem',
    borderRadius: '8px',
    border: '1px solid var(--border-subtle)',
    display: 'flex',
    transition: 'var(--transition-fast)',
  },
  colTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '1rem',
  },
  linkList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  footerLink: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    textDecoration: 'none',
    transition: 'var(--transition-fast)',
  },
  contactLine: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    marginBottom: '0.4rem',
  },
  bottom: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '1.5rem',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  copy: {
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
  },
  adminLink: {
    color: 'var(--text-muted)',
    fontSize: '0.78rem',
    textDecoration: 'none',
    opacity: 0.5,
  },
};

export default Footer;
