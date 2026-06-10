import React, { useEffect, useState, useMemo } from 'react';
import { FiGithub, FiExternalLink, FiSearch, FiX } from 'react-icons/fi';
import { projectsAPI } from '../utils/api';
import ScrollToTopButton from '../components/ScrollToTopButton';

const STATUS_BADGE = {
  completed:   'badge-green',
  'in-progress': 'badge-amber',
  archived:    'badge-purple',
};

const FALLBACK = [
  {
    _id: '1', title: 'E-Commerce Platform', featured: true, status: 'completed', category: 'web',
    description: 'Full-stack e-commerce with payment integration, cart, and admin dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    githubLink: 'https://github.com', liveLink: 'https://example.com',
  },
  {
    _id: '2', title: 'AI Chat Application', featured: true, status: 'completed', category: 'web',
    description: 'Real-time chat powered by OpenAI GPT with multi-room support and context memory.',
    technologies: ['React', 'Socket.io', 'OpenAI API', 'Node.js'],
    githubLink: 'https://github.com', liveLink: '',
  },
  {
    _id: '3', title: 'Task Management System', featured: false, status: 'in-progress', category: 'web',
    description: 'Kanban-style project management tool with drag-and-drop and team collaboration.',
    technologies: ['React', 'TypeScript', 'PostgreSQL', 'Docker'],
    githubLink: 'https://github.com', liveLink: '',
  },
  {
    _id: '4', title: 'Portfolio Website', featured: false, status: 'completed', category: 'web',
    description: 'This very portfolio — MERN stack with admin dashboard and JWT auth.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubLink: 'https://github.com', liveLink: 'https://example.com',
  },
];

const ProjectCard = ({ project }) => (
  <div className="card" style={styles.card}>
    {/* Image placeholder */}
    <div style={styles.imgPlaceholder}>
      {project.image
        ? <img src={project.image} alt={project.title} style={styles.img} />
        : <div style={styles.imgFallback}>
            <span style={styles.imgEmoji}>🖥️</span>
          </div>
      }
      {project.featured && (
        <span style={styles.featuredBadge}>★ Featured</span>
      )}
    </div>

    <div style={styles.cardBody}>
      <div style={styles.cardHeader}>
        <h3 style={styles.cardTitle}>{project.title}</h3>
        <span className={`badge ${STATUS_BADGE[project.status] || 'badge-purple'}`}>
          {project.status}
        </span>
      </div>

      <p style={styles.cardDesc}>{project.description}</p>

      <div style={styles.techRow}>
        {project.technologies?.slice(0, 4).map(tech => (
          <span key={tech} className="tech-tag">{tech}</span>
        ))}
        {project.technologies?.length > 4 && (
          <span className="tech-tag">+{project.technologies.length - 4}</span>
        )}
      </div>

      <div style={styles.cardLinks}>
        {project.githubLink && (
          <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={styles.linkBtn}>
            <FiGithub /> Code
          </a>
        )}
        {project.liveLink && (
          <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={styles.linkBtn}>
            <FiExternalLink /> Live Demo
          </a>
        )}
      </div>
    </div>
  </div>
);

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');
  const [sort, setSort]         = useState('featured');

  useEffect(() => {
    projectsAPI.getAll()
      .then(res => setProjects(res.data.data))
      .catch(() => setProjects(FALLBACK))
      .finally(() => setLoading(false));
  }, []);

  // Collect all technologies for filter chips
  const allTechs = useMemo(() => {
    const set = new Set();
    projects.forEach(p => p.technologies?.forEach(t => set.add(t)));
    return ['all', ...Array.from(set)].slice(0, 10);
  }, [projects]);

  const filtered = useMemo(() => {
    let result = projects;
    if (search) result = result.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies?.some(t => t.toLowerCase().includes(search.toLowerCase()))
    );
    if (filter !== 'all') result = result.filter(p => p.technologies?.includes(filter));
    if (sort === 'featured') result = [...result].sort((a, b) => b.featured - a.featured);
    if (sort === 'newest')   result = [...result].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return result;
  }, [projects, search, filter, sort]);

  return (
    <>
      <div style={styles.pageHero}>
        <div className="container">
          <span style={styles.eyebrow}>Portfolio</span>
          <h1 style={styles.pageTitle}>Projects</h1>
          <p style={styles.pageSubtitle}>Things I've built — from idea to deployment</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Controls */}
          <div style={styles.controls}>
            {/* Search */}
            <div style={styles.searchWrapper}>
              <FiSearch style={styles.searchIcon} />
              <input
                className="form-input"
                style={{ paddingLeft: '2.4rem' }}
                placeholder="Search projects or technologies..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button style={styles.clearBtn} onClick={() => setSearch('')} aria-label="Clear search">
                  <FiX />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              className="form-select"
              value={sort}
              onChange={e => setSort(e.target.value)}
              style={{ width: 'auto', minWidth: '140px' }}
            >
              <option value="featured">Featured First</option>
              <option value="newest">Newest First</option>
            </select>
          </div>

          {/* Tech filter chips */}
          <div style={styles.filterChips}>
            {allTechs.map(tech => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                style={{
                  ...styles.chip,
                  background: filter === tech ? 'var(--accent-cyan)' : 'transparent',
                  color: filter === tech ? 'var(--bg-primary)' : 'var(--text-muted)',
                  border: `1px solid ${filter === tech ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                }}
              >
                {tech === 'all' ? 'All' : tech}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p style={styles.resultsCount}>
            Showing <span style={{ color: 'var(--accent-cyan)' }}>{filtered.length}</span> project{filtered.length !== 1 ? 's' : ''}
          </p>

          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>No projects match your search.</p>
              <button className="btn btn-ghost" style={{ marginTop: '1rem' }} onClick={() => { setSearch(''); setFilter('all'); }}>
                Clear filters
              </button>
            </div>
          ) : (
            <div style={styles.grid}>
              {filtered.map(project => (
                <ProjectCard key={project._id} project={project} />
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
  controls: {
    display: 'flex',
    gap: '0.75rem',
    marginBottom: '1rem',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  searchWrapper: {
    position: 'relative',
    flex: 1,
    minWidth: '240px',
  },
  searchIcon: {
    position: 'absolute',
    left: '0.85rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
  },
  clearBtn: {
    position: 'absolute',
    right: '0.85rem',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    display: 'flex',
  },
  filterChips: { display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' },
  chip: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.75rem',
    padding: '0.3rem 0.75rem',
    borderRadius: '20px',
    cursor: 'pointer',
    transition: 'var(--transition-fast)',
  },
  resultsCount: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
    color: 'var(--text-muted)',
    marginBottom: '1.5rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.25rem',
  },
  card: { padding: 0, overflow: 'hidden' },
  imgPlaceholder: {
    position: 'relative',
    height: 160,
    background: 'linear-gradient(135deg, var(--bg-secondary), var(--bg-card))',
    overflow: 'hidden',
  },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  imgFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, rgba(0,212,255,0.05), rgba(124,92,191,0.05))',
  },
  imgEmoji: { fontSize: '3rem', opacity: 0.6 },
  featuredBadge: {
    position: 'absolute',
    top: '0.75rem',
    right: '0.75rem',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    padding: '0.25rem 0.6rem',
    borderRadius: '4px',
    background: 'rgba(255,179,71,0.15)',
    color: 'var(--accent-amber)',
    border: '1px solid rgba(255,179,71,0.3)',
  },
  cardBody: { padding: '1.25rem' },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '0.5rem',
    marginBottom: '0.6rem',
  },
  cardTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '1rem',
    fontWeight: 600,
    flex: 1,
  },
  cardDesc: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    lineHeight: 1.65,
    marginBottom: '0.9rem',
  },
  techRow: { display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '1rem' },
  cardLinks: { display: 'flex', gap: '0.5rem' },
  linkBtn: { fontSize: '0.8rem', padding: '0.45rem 0.9rem' },
};

export default Projects;
