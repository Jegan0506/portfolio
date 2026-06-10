import React, { useEffect, useState } from 'react';
import { FiExternalLink, FiCalendar, FiAward } from 'react-icons/fi';
import { certificationsAPI } from '../utils/api';
import ScrollToTopButton from '../components/ScrollToTopButton';

const FALLBACK = [
  {
    _id: '1', certificateName: 'AWS Cloud Practitioner', organization: 'Amazon Web Services',
    issueDate: '2024-06-01', credentialId: 'AWS-CP-2024', verificationLink: '#', category: 'cloud',
  },
  {
    _id: '2', certificateName: 'Meta Front-End Developer', organization: 'Meta / Coursera',
    issueDate: '2024-03-15', credentialId: 'META-FE-2024', verificationLink: '#', category: 'programming',
  },
  {
    _id: '3', certificateName: 'MongoDB Associate Developer', organization: 'MongoDB University',
    issueDate: '2023-11-10', credentialId: 'MDB-ASSOC-2023', verificationLink: '#', category: 'database',
  },
];

const CAT_ICON = { cloud: '☁️', programming: '💻', database: '🗄️', design: '🎨', other: '🏅' };
const CAT_COLOR = {
  cloud: 'var(--accent-amber)',
  programming: 'var(--accent-cyan)',
  database: '#A07DFF',
  design: '#FF6B9D',
  other: 'var(--text-secondary)',
};

const CertCard = ({ cert }) => (
  <div className="card" style={styles.card}>
    <div style={styles.iconWrapper}>
      <span style={styles.icon}>{CAT_ICON[cert.category] || '🏅'}</span>
    </div>
    <div style={styles.body}>
      <div style={styles.header}>
        <h3 style={styles.certName}>{cert.certificateName}</h3>
        {cert.verificationLink && cert.verificationLink !== '#' && (
          <a href={cert.verificationLink} target="_blank" rel="noopener noreferrer" style={styles.verifyLink} title="Verify">
            <FiExternalLink />
          </a>
        )}
      </div>
      <p style={{ ...styles.org, color: CAT_COLOR[cert.category] || 'var(--accent-cyan)' }}>
        <FiAward style={{ display: 'inline', marginRight: '0.3rem' }} />
        {cert.organization}
      </p>
      <div style={styles.meta}>
        <span style={styles.metaItem}>
          <FiCalendar style={{ display: 'inline', marginRight: '0.3rem' }} />
          {new Date(cert.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
        </span>
        {cert.credentialId && (
          <span style={styles.credId}>ID: {cert.credentialId}</span>
        )}
      </div>
    </div>
  </div>
);

const Certifications = () => {
  const [certs, setCerts]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    certificationsAPI.getAll()
      .then(res => setCerts(res.data.data))
      .catch(() => setCerts(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <div style={styles.pageHero}>
        <div className="container">
          <span style={styles.eyebrow}>Credentials</span>
          <h1 style={styles.pageTitle}>Certifications</h1>
          <p style={styles.pageSubtitle}>Verified learning milestones</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : (
            <div style={styles.grid}>
              {certs.map(cert => <CertCard key={cert._id} cert={cert} />)}
            </div>
          )}
        </div>
      </section>

      <ScrollToTopButton />
    </>
  );
};

const styles = {
  pageHero: {
    background: 'linear-gradient(160deg, #0A0F1E 0%, #0F1729 100%)',
    padding: '7rem 0 3rem',
    borderBottom: '1px solid var(--border-subtle)',
  },
  eyebrow: {
    fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.15em',
    color: 'var(--accent-cyan)', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem',
  },
  pageTitle: { fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.5rem' },
  pageSubtitle: { color: 'var(--text-secondary)', fontSize: '1rem' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.25rem',
  },
  card: { display: 'flex', gap: '1rem', alignItems: 'flex-start', padding: '1.5rem' },
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: '12px',
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-subtle)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  icon: { fontSize: '1.5rem' },
  body: { flex: 1 },
  header: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem' },
  certName: { fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.3 },
  verifyLink: { color: 'var(--accent-cyan)', fontSize: '0.9rem', flexShrink: 0, marginTop: '2px' },
  org: { fontSize: '0.82rem', fontFamily: 'var(--font-mono)', marginBottom: '0.5rem' },
  meta: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' },
  metaItem: { color: 'var(--text-muted)', fontSize: '0.78rem' },
  credId: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    background: 'var(--bg-secondary)',
    padding: '0.2rem 0.5rem',
    borderRadius: '4px',
    border: '1px solid var(--border-subtle)',
  },
};

export default Certifications;
