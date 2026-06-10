import React from 'react';
import { Link } from 'react-router-dom';
import { FiDownload, FiMail, FiMapPin, FiCalendar, FiBook, FiBriefcase } from 'react-icons/fi';
import ScrollToTopButton from '../components/ScrollToTopButton';

const About = () => (
  <>
    <div style={styles.pageHero}>
      <div className="container">
        <span style={styles.eyebrow}>Get to Know Me</span>
        <h1 style={styles.pageTitle}>About Me</h1>
        <p style={styles.pageSubtitle}>The story behind the code</p>
      </div>
    </div>

    <section className="section">
      <div className="container">
        <div style={styles.mainGrid}>
          {/* Profile card */}
          <div>
            <div className="card" style={styles.profileCard}>
              <div style={styles.avatarWrapper}>
                <div style={styles.avatar}>
                  <span style={styles.avatarInitials}>AR</span>
                </div>
                <div style={styles.avatarGlow} />
              </div>
              <h2 style={styles.profileName}>Alex Rajan</h2>
              <p style={styles.profileRole}>Full-Stack Developer</p>

              <div style={styles.metaList}>
                <div style={styles.metaItem}><FiMapPin style={styles.metaIcon} /> Chennai, India</div>
                <div style={styles.metaItem}><FiBook style={styles.metaIcon} /> B.E. CSE — Anna University</div>
                <div style={styles.metaItem}><FiCalendar style={styles.metaIcon} /> Graduating 2026</div>
                <div style={styles.metaItem}><FiBriefcase style={styles.metaIcon} /> Open to opportunities</div>
              </div>

              <div style={styles.profileBtns}>
                <a href="/resume.pdf" download className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <FiDownload /> Download Resume
                </a>
                <Link to="/contact" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                  <FiMail /> Contact Me
                </Link>
              </div>
            </div>

            {/* Interests */}
            <div className="card" style={{ marginTop: '1rem' }}>
              <h4 style={styles.cardTitle}>Interests</h4>
              <div style={styles.interestsList}>
                {INTERESTS.map((item) => (
                  <span key={item} className="tech-tag" style={{ margin: '0.2rem' }}>{item}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Bio + Education + Career */}
          <div>
            {/* Bio */}
            <div className="card" style={{ marginBottom: '1.25rem' }}>
              <h3 style={styles.cardTitle}>Professional Summary</h3>
              <p style={styles.bioText}>
                I'm a final-year Computer Science student at Anna University, passionate about building
                full-stack web applications that solve real-world problems. With a strong foundation in
                data structures and algorithms and hands-on experience across the MERN stack, I bridge
                the gap between design intent and functional code.
              </p>
              <p style={styles.bioText}>
                I've led teams in national hackathons, contributed to open-source projects, and completed
                industry internships that exposed me to production-grade software engineering. I thrive
                at the intersection of clean architecture and user-centric design.
              </p>
              <p style={styles.bioText}>
                Outside of coding, I enjoy competitive programming, reading about distributed systems,
                and mentoring juniors in my college's coding club.
              </p>
            </div>

            {/* Education */}
            <div className="card" style={{ marginBottom: '1.25rem' }}>
              <h3 style={styles.cardTitle}>Education</h3>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} style={styles.timelineItem}>
                  <div style={styles.timelineDot} />
                  <div style={styles.timelineContent}>
                    <div style={styles.timelineHeader}>
                      <h4 style={styles.timelineTitle}>{edu.degree}</h4>
                      <span className="badge badge-green">{edu.year}</span>
                    </div>
                    <p style={styles.timelineOrg}>{edu.institution}</p>
                    <p style={styles.timelineDetail}>{edu.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Career Objective */}
            <div className="card" style={styles.objectiveCard}>
              <h3 style={styles.cardTitle}>Career Objective</h3>
              <p style={styles.bioText}>
                Seeking a challenging full-stack developer role or internship where I can apply my
                expertise in React and Node.js to build products that impact thousands of users —
                while continuing to grow as an engineer within a collaborative, innovative team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ScrollToTopButton />
  </>
);

const INTERESTS = [
  'Web Development', 'Open Source', 'Competitive Programming',
  'System Design', 'AI/ML', 'DevOps', 'Tech Blogging', 'Mentoring',
];

const EDUCATION = [
  {
    degree: 'B.E. Computer Science & Engineering',
    institution: 'Anna University — Chennai',
    year: '2022–2026',
    detail: 'CGPA: 9.2 / 10 · Dean\'s List recipient · CSE Department',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'St. Joseph\'s Higher Secondary School',
    year: '2022',
    detail: 'Score: 96.5% · Computer Science stream',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'St. Joseph\'s Higher Secondary School',
    year: '2020',
    detail: 'Score: 98% · School topper in Mathematics',
  },
];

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
  pageTitle: {
    fontSize: 'clamp(2rem, 5vw, 3.2rem)',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    marginBottom: '0.5rem',
  },
  pageSubtitle: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(260px, 1fr) 2fr',
    gap: '1.5rem',
    alignItems: 'start',
  },
  profileCard: {
    textAlign: 'center',
    padding: '2rem 1.5rem',
  },
  avatarWrapper: {
    position: 'relative',
    display: 'inline-block',
    marginBottom: '1rem',
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-amber))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontFamily: 'var(--font-display)',
    fontSize: '2rem',
    fontWeight: 700,
    color: 'var(--bg-primary)',
  },
  avatarGlow: {
    position: 'absolute',
    inset: -4,
    borderRadius: '50%',
    border: '2px solid var(--accent-cyan)',
    opacity: 0.4,
  },
  profileName: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.3rem',
    fontWeight: 700,
    marginBottom: '0.25rem',
  },
  profileRole: {
    color: 'var(--accent-cyan)',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.8rem',
    marginBottom: '1.25rem',
  },
  metaList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.82rem',
    color: 'var(--text-secondary)',
  },
  metaIcon: { color: 'var(--accent-cyan)', flexShrink: 0 },
  profileBtns: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  cardTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '1rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    marginBottom: '1rem',
    paddingBottom: '0.5rem',
    borderBottom: '1px solid var(--border-subtle)',
  },
  interestsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.25rem',
  },
  bioText: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: 1.75,
    marginBottom: '0.75rem',
  },
  timelineItem: {
    display: 'flex',
    gap: '1rem',
    paddingBottom: '1.25rem',
    borderBottom: '1px solid var(--border-subtle)',
    marginBottom: '1.25rem',
    alignItems: 'flex-start',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: '50%',
    background: 'var(--accent-cyan)',
    flexShrink: 0,
    marginTop: '0.3rem',
    boxShadow: '0 0 8px rgba(0,212,255,0.5)',
  },
  timelineContent: { flex: 1 },
  timelineHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.5rem',
    marginBottom: '0.25rem',
    flexWrap: 'wrap',
  },
  timelineTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '0.95rem',
    fontWeight: 600,
  },
  timelineOrg: {
    color: 'var(--accent-cyan)',
    fontSize: '0.82rem',
    marginBottom: '0.25rem',
    fontFamily: 'var(--font-mono)',
  },
  timelineDetail: {
    color: 'var(--text-muted)',
    fontSize: '0.82rem',
  },
  objectiveCard: {
    borderLeft: '3px solid var(--accent-cyan)',
  },
};

export default About;
