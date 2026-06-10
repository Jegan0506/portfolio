import React, { useEffect, useState } from 'react';
import { FiCalendar, FiExternalLink, FiAward, FiCode, FiStar, FiBriefcase, FiBook } from 'react-icons/fi';
import { achievementsAPI } from '../utils/api';
import ScrollToTopButton from '../components/ScrollToTopButton';

const FALLBACK = [
  {
    _id: '1', title: '1st Place — National Hackathon 2024', category: 'hackathon',
    date: '2024-02-20', organization: 'IIT Madras TechFest', link: '',
    description: 'Won first prize among 150+ teams for building a real-time disaster response coordination platform using React, Node.js, and ML-based triage.',
  },
  {
    _id: '2', title: 'Smart India Hackathon — National Finalist', category: 'hackathon',
    date: '2023-12-05', organization: 'Government of India', link: '',
    description: 'Selected top 10 finalist out of 500+ national teams for an AI-powered water quality monitoring system.',
  },
  {
    _id: '3', title: "Dean's List — Academic Excellence", category: 'academic',
    date: '2024-05-01', organization: 'Anna University', link: '',
    description: 'Recognized on the Dean\'s List for maintaining CGPA above 9.0 across four consecutive semesters.',
  },
  {
    _id: '4', title: 'Full-Stack Developer Intern', category: 'internship',
    date: '2023-08-31', organization: 'TechCorp Solutions', link: '',
    description: 'Completed a 3-month internship contributing to production React components and REST APIs used by 10,000+ users.',
  },
  {
    _id: '5', title: '2nd Place — State-Level Coding Competition', category: 'competition',
    date: '2023-04-15', organization: 'Tamil Nadu Coding League', link: '',
    description: 'Secured second place in a data structures & algorithms competition across 80 colleges statewide.',
  },
  {
    _id: '6', title: 'Best Paper Award — Technical Symposium', category: 'award',
    date: '2024-03-10', organization: 'College Symposium — Infomania 2024', link: '',
    description: 'Awarded Best Paper for a research presentation on "Federated Learning for Privacy-Preserving ML".',
  },
];

const CAT_META = {
  hackathon:   { icon: FiCode,      label: 'Hackathon',   color: '#00C864', bg: 'rgba(0,200,100,0.08)'  },
  competition: { icon: FiStar,      label: 'Competition', color: '#FFB347', bg: 'rgba(255,179,71,0.08)' },
  internship:  { icon: FiBriefcase, label: 'Internship',  color: '#00D4FF', bg: 'rgba(0,212,255,0.08)'  },
  academic:    { icon: FiBook,      label: 'Academic',    color: '#A07DFF', bg: 'rgba(160,125,255,0.08)'},
  award:       { icon: FiAward,     label: 'Award',       color: '#FF6B9D', bg: 'rgba(255,107,157,0.08)'},
  other:       { icon: FiAward,     label: 'Other',       color: '#8BA5C0', bg: 'rgba(139,165,192,0.08)'},
};

const CATEGORY_FILTERS = ['all', 'hackathon', 'competition', 'internship', 'academic', 'award'];

const AchievementCard = ({ achievement, index }) => {
  const meta = CAT_META[achievement.category] || CAT_META.other;
  const Icon = meta.icon;

  return (
    <div
      className="card"
      style={{
        ...styles.card,
        animationDelay: `${index * 0.08}s`,
        borderLeft: `3px solid ${meta.color}`,
      }}
    >
      {/* Icon badge */}
      <div style={{ ...styles.iconBadge, background: meta.bg, border: `1px solid ${meta.color}33` }}>
        <Icon style={{ color: meta.color, fontSize: '1.2rem' }} />
      </div>

      <div style={styles.cardBody}>
        <div style={styles.cardTop}>
          <div>
            <span style={{ ...styles.categoryLabel, color: meta.color, background: meta.bg }}>
              {meta.label}
            </span>
            <h3 style={styles.title}>{achievement.title}</h3>
          </div>
          {achievement.link && (
            <a href={achievement.link} target="_blank" rel="noopener noreferrer" style={styles.extLink}>
              <FiExternalLink />
            </a>
          )}
        </div>

        <p style={styles.desc}>{achievement.description}</p>

        <div style={styles.footer}>
          {achievement.organization && (
            <span style={styles.org}>@ {achievement.organization}</span>
          )}
          <span style={styles.date}>
            <FiCalendar style={{ display: 'inline', marginRight: '0.3rem' }} />
            {new Date(achievement.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  );
};

const Achievements = () => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    achievementsAPI.getAll()
      .then(res => setAchievements(res.data.data))
      .catch(() => setAchievements(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeFilter === 'all'
    ? achievements
    : achievements.filter(a => a.category === activeFilter);

  return (
    <>
      <div style={styles.pageHero}>
        <div className="container">
          <span style={styles.eyebrow}>Recognition</span>
          <h1 style={styles.pageTitle}>Achievements</h1>
          <p style={styles.pageSubtitle}>Milestones, wins, and recognitions</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter tabs */}
          <div style={styles.filters}>
            {CATEGORY_FILTERS.map(cat => {
              const meta = CAT_META[cat] || { color: 'var(--accent-cyan)', bg: 'var(--accent-cyan-dim)' };
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  style={{
                    ...styles.filterBtn,
                    background: isActive ? meta.color : 'transparent',
                    color: isActive ? 'var(--bg-primary)' : 'var(--text-muted)',
                    border: `1px solid ${isActive ? meta.color : 'var(--border-subtle)'}`,
                  }}
                >
                  {cat === 'all' ? 'All' : CAT_META[cat]?.label || cat}
                </button>
              );
            })}
          </div>

          {/* Count */}
          <p style={styles.countLabel}>
            <span style={{ color: 'var(--accent-cyan)' }}>{filtered.length}</span> achievement{filtered.length !== 1 ? 's' : ''}
          </p>

          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No achievements in this category yet.</p>
            </div>
          ) : (
            <div style={styles.grid}>
              {filtered.map((a, i) => (
                <AchievementCard key={a._id} achievement={a} index={i} />
              ))}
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
  filters: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' },
  filterBtn: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.82rem',
    fontWeight: 500,
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'var(--transition-fast)',
  },
  countLabel: {
    fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
    color: 'var(--text-muted)', marginBottom: '1.5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    gap: '1.25rem',
  },
  card: {
    display: 'flex',
    gap: '1rem',
    padding: '1.5rem',
    animation: 'fadeInUp 0.4s ease forwards',
    opacity: 0,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardBody: { flex: 1 },
  cardTop: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '0.5rem',
    marginBottom: '0.5rem',
  },
  categoryLabel: {
    display: 'inline-block',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.68rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    padding: '0.15rem 0.5rem',
    borderRadius: '4px',
    marginBottom: '0.35rem',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.95rem',
    fontWeight: 600,
    lineHeight: 1.35,
  },
  extLink: { color: 'var(--accent-cyan)', fontSize: '0.9rem', flexShrink: 0, marginTop: '4px' },
  desc: { color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '0.75rem' },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  org: { fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-secondary)' },
  date: { fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' },
};

export default Achievements;
