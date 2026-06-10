import React, { useEffect, useState } from 'react';
import { skillsAPI } from '../utils/api';
import ScrollToTopButton from '../components/ScrollToTopButton';

const CATEGORIES = [
  { id: 'all',         label: 'All Skills' },
  { id: 'programming', label: 'Languages' },
  { id: 'web',         label: 'Web Dev' },
  { id: 'database',    label: 'Databases' },
  { id: 'tools',       label: 'Tools' },
  { id: 'soft-skills', label: 'Soft Skills' },
];

// Fallback data if API unavailable
const FALLBACK_SKILLS = [
  { _id: '1', skillName: 'JavaScript',      proficiencyLevel: 85, category: 'programming' },
  { _id: '2', skillName: 'Python',           proficiencyLevel: 88, category: 'programming' },
  { _id: '3', skillName: 'C / C++',          proficiencyLevel: 80, category: 'programming' },
  { _id: '4', skillName: 'Java',             proficiencyLevel: 72, category: 'programming' },
  { _id: '5', skillName: 'React.js',         proficiencyLevel: 85, category: 'web' },
  { _id: '6', skillName: 'Node.js / Express',proficiencyLevel: 80, category: 'web' },
  { _id: '7', skillName: 'HTML5 / CSS3',     proficiencyLevel: 90, category: 'web' },
  { _id: '8', skillName: 'Tailwind CSS',     proficiencyLevel: 82, category: 'web' },
  { _id: '9', skillName: 'MongoDB',          proficiencyLevel: 78, category: 'database' },
  { _id: '10', skillName: 'MySQL',           proficiencyLevel: 75, category: 'database' },
  { _id: '11', skillName: 'Git / GitHub',    proficiencyLevel: 85, category: 'tools' },
  { _id: '12', skillName: 'Docker',          proficiencyLevel: 60, category: 'tools' },
  { _id: '13', skillName: 'Problem Solving', proficiencyLevel: 88, category: 'soft-skills' },
  { _id: '14', skillName: 'Teamwork',        proficiencyLevel: 85, category: 'soft-skills' },
];

const SkillBar = ({ skill, animate }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => setWidth(skill.proficiencyLevel), 200);
      return () => clearTimeout(timer);
    }
  }, [animate, skill.proficiencyLevel]);

  const getColor = (level) => {
    if (level >= 85) return 'var(--accent-cyan)';
    if (level >= 70) return 'var(--accent-amber)';
    return '#A07DFF';
  };

  return (
    <div style={styles.skillItem}>
      <div style={styles.skillHeader}>
        <span style={styles.skillName}>{skill.skillName}</span>
        <span style={{ ...styles.skillPct, color: getColor(skill.proficiencyLevel) }}>
          {skill.proficiencyLevel}%
        </span>
      </div>
      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${getColor(skill.proficiencyLevel)}, ${getColor(skill.proficiencyLevel)}88)`,
          }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const [skills, setSkills]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [animated, setAnimated]   = useState(false);

  useEffect(() => {
    skillsAPI.getAll()
      .then(res => setSkills(res.data.data))
      .catch(() => setSkills(FALLBACK_SKILLS))
      .finally(() => { setLoading(false); setTimeout(() => setAnimated(true), 300); });
  }, []);

  const filtered = activeTab === 'all'
    ? skills
    : skills.filter(s => s.category === activeTab);

  const grouped = filtered.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <>
      <div style={styles.pageHero}>
        <div className="container">
          <span style={styles.eyebrow}>Technical Proficiency</span>
          <h1 style={styles.pageTitle}>Skills & Technologies</h1>
          <p style={styles.pageSubtitle}>Tools I use to build great software</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Tabs */}
          <div style={styles.tabs}>
            {CATEGORIES.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => { setActiveTab(id); setAnimated(false); setTimeout(() => setAnimated(true), 100); }}
                style={{
                  ...styles.tab,
                  background: activeTab === id ? 'var(--accent-cyan)' : 'transparent',
                  color: activeTab === id ? 'var(--bg-primary)' : 'var(--text-muted)',
                  border: `1px solid ${activeTab === id ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : (
            <div style={styles.skillsGrid}>
              {Object.entries(grouped).map(([cat, catSkills]) => (
                <div key={cat} className="card">
                  <h3 style={styles.catTitle}>
                    {CATEGORIES.find(c => c.id === cat)?.label || cat}
                    <span style={styles.catCount}>{catSkills.length}</span>
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {catSkills.map(skill => (
                      <SkillBar key={skill._id} skill={skill} animate={animated} />
                    ))}
                  </div>
                </div>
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
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    letterSpacing: '0.15em',
    color: 'var(--accent-cyan)',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '0.75rem',
  },
  pageTitle: { fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.5rem' },
  pageSubtitle: { color: 'var(--text-secondary)', fontSize: '1rem' },
  tabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '2.5rem',
  },
  tab: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.82rem',
    fontWeight: 500,
    padding: '0.45rem 1rem',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'var(--transition-fast)',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.25rem',
  },
  catTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    marginBottom: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  catCount: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    background: 'var(--accent-cyan-dim)',
    color: 'var(--accent-cyan)',
    padding: '0.1rem 0.4rem',
    borderRadius: '4px',
  },
  skillItem: { display: 'flex', flexDirection: 'column', gap: '0.4rem' },
  skillHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  skillName: { fontSize: '0.875rem', fontFamily: 'var(--font-display)', fontWeight: 500 },
  skillPct: { fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 600 },
};

export default Skills;
