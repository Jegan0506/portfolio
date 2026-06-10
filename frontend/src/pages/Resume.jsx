import React, { useState } from 'react';
import { FiDownload, FiExternalLink, FiPrinter, FiBriefcase, FiBook, FiAward, FiCode } from 'react-icons/fi';
import ScrollToTopButton from '../components/ScrollToTopButton';

/* ─── Static resume data (update with your real info) ─── */
const RESUME_DATA = {
  name:        'Alex Rajan',
  title:       'Full-Stack Developer',
  email:       'alexrajan@example.com',
  phone:       '+91 98765 43210',
  location:    'Chennai, India',
  github:      'github.com/yourusername',
  linkedin:    'linkedin.com/in/yourprofile',
  summary:     'Final-year CSE student with hands-on expertise in full-stack web development. Proficient in React, Node.js, and MongoDB with a track record in hackathons and internships. Seeking a challenging developer role to build impactful products.',

  experience: [
    {
      role:     'Full-Stack Developer Intern',
      company:  'TechCorp Solutions',
      period:   'Jun 2023 – Aug 2023',
      location: 'Chennai (On-site)',
      points: [
        'Built 8 reusable React components integrated into the main product, reducing UI duplication by 30%.',
        'Developed REST API endpoints with Express.js and MongoDB for a feature serving 10,000+ daily active users.',
        'Improved API response time by 40% via MongoDB query optimisation and selective indexing.',
      ],
    },
    {
      role:     'Open-Source Contributor',
      company:  'Various GitHub Projects',
      period:   '2022 – Present',
      location: 'Remote',
      points: [
        'Contributed bug fixes and features to 3 open-source Node.js libraries (100–500 GitHub stars each).',
        'Reviewed pull requests and maintained documentation for a React component library.',
      ],
    },
  ],

  education: [
    {
      degree:   'B.E. Computer Science & Engineering',
      school:   'Anna University',
      period:   '2022 – 2026',
      detail:   'CGPA: 9.2 / 10 · Dean\'s List · CSE Department',
    },
    {
      degree:   'Higher Secondary Certificate (HSC)',
      school:   'St. Joseph\'s Higher Secondary School',
      period:   '2022',
      detail:   '96.5% · Computer Science stream',
    },
  ],

  projects: [
    {
      name: 'E-Commerce Platform (MERN)',
      tech: 'React, Node.js, MongoDB, Stripe',
      desc: 'Full-stack store with cart, payments, and admin dashboard.',
    },
    {
      name: 'AI Chat Application',
      tech: 'React, Socket.io, OpenAI API',
      desc: 'Real-time LLM-powered chat with multi-room support.',
    },
    {
      name: 'Portfolio Website',
      tech: 'React, Express, MongoDB',
      desc: 'This portfolio with admin CMS and JWT authentication.',
    },
  ],

  skills: {
    Languages:  ['JavaScript (ES6+)', 'Python', 'C/C++', 'Java'],
    Frontend:   ['React.js', 'HTML5/CSS3', 'Tailwind CSS'],
    Backend:    ['Node.js', 'Express.js', 'REST APIs'],
    Databases:  ['MongoDB', 'MySQL', 'PostgreSQL'],
    Tools:      ['Git', 'Docker', 'VS Code', 'Postman'],
  },

  certifications: [
    'AWS Cloud Practitioner — Amazon Web Services (2024)',
    'Meta Front-End Developer — Meta / Coursera (2024)',
    'MongoDB Associate Developer — MongoDB University (2023)',
  ],

  achievements: [
    '1st Place — National Hackathon, IIT Madras TechFest 2024',
    'Smart India Hackathon National Finalist 2023',
    "Dean's List — 4 consecutive semesters, Anna University",
    '2nd Place — State-Level Coding Competition, Tamil Nadu (2023)',
  ],
};

/* ─── Printable / PDF resume rendered in-browser ─── */
const ResumeDocument = () => {
  const d = RESUME_DATA;
  return (
    <div id="resume-doc" style={doc.page}>
      {/* Header */}
      <div style={doc.header}>
        <div>
          <h1 style={doc.name}>{d.name}</h1>
          <p style={doc.titleLine}>{d.title}</p>
        </div>
        <div style={doc.contactCol}>
          <span style={doc.contactItem}>✉ {d.email}</span>
          <span style={doc.contactItem}>📞 {d.phone}</span>
          <span style={doc.contactItem}>📍 {d.location}</span>
          <span style={doc.contactItem}>🔗 {d.github}</span>
          <span style={doc.contactItem}>💼 {d.linkedin}</span>
        </div>
      </div>

      <div style={doc.divider} />

      {/* Summary */}
      <Section icon={<FiBriefcase />} title="Professional Summary">
        <p style={doc.bodyText}>{d.summary}</p>
      </Section>

      {/* Experience */}
      <Section icon={<FiBriefcase />} title="Experience">
        {d.experience.map(exp => (
          <div key={exp.role} style={doc.expBlock}>
            <div style={doc.expHeader}>
              <div>
                <span style={doc.expRole}>{exp.role}</span>
                <span style={doc.expCompany}> · {exp.company}</span>
              </div>
              <div style={doc.expRight}>
                <span style={doc.expPeriod}>{exp.period}</span>
                <span style={doc.expLoc}>{exp.location}</span>
              </div>
            </div>
            <ul style={doc.ul}>
              {exp.points.map((pt, i) => (
                <li key={i} style={doc.li}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      {/* Education */}
      <Section icon={<FiBook />} title="Education">
        {d.education.map(edu => (
          <div key={edu.degree} style={doc.expBlock}>
            <div style={doc.expHeader}>
              <div>
                <span style={doc.expRole}>{edu.degree}</span>
                <span style={doc.expCompany}> · {edu.school}</span>
              </div>
              <span style={doc.expPeriod}>{edu.period}</span>
            </div>
            <p style={doc.bodyText}>{edu.detail}</p>
          </div>
        ))}
      </Section>

      {/* Skills */}
      <Section icon={<FiCode />} title="Technical Skills">
        <div style={doc.skillsGrid}>
          {Object.entries(d.skills).map(([cat, items]) => (
            <div key={cat} style={doc.skillGroup}>
              <span style={doc.skillCat}>{cat}: </span>
              <span style={doc.skillItems}>{items.join(' · ')}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section icon={<FiCode />} title="Notable Projects">
        {d.projects.map(p => (
          <div key={p.name} style={doc.projectRow}>
            <span style={doc.projectName}>{p.name}</span>
            <span style={doc.projectTech}> ({p.tech}) — </span>
            <span style={doc.bodyText}>{p.desc}</span>
          </div>
        ))}
      </Section>

      {/* Certifications */}
      <Section icon={<FiAward />} title="Certifications">
        <ul style={doc.ul}>
          {d.certifications.map((c, i) => <li key={i} style={doc.li}>{c}</li>)}
        </ul>
      </Section>

      {/* Achievements */}
      <Section icon={<FiAward />} title="Achievements">
        <ul style={doc.ul}>
          {d.achievements.map((a, i) => <li key={i} style={doc.li}>{a}</li>)}
        </ul>
      </Section>
    </div>
  );
};

const Section = ({ icon, title, children }) => (
  <div style={doc.section}>
    <div style={doc.sectionHeader}>
      <span style={doc.sectionIcon}>{icon}</span>
      <h2 style={doc.sectionTitle}>{title}</h2>
    </div>
    <div style={doc.sectionBody}>{children}</div>
  </div>
);

/* ─── Page component ─── */
const Resume = () => {
  const [printing, setPrinting] = useState(false);

  const handlePrint = () => {
    setPrinting(true);
    setTimeout(() => { window.print(); setPrinting(false); }, 100);
  };

  return (
    <>
      <style>{`
        @media print {
          body > * { display: none !important; }
          #resume-print-area { display: block !important; }
          #resume-print-area { position: fixed; inset: 0; z-index: 99999; background: white; }
        }
      `}</style>

      {/* Hidden print target */}
      <div id="resume-print-area" style={{ display: 'none' }}>
        <ResumeDocument />
      </div>

      <div style={styles.pageHero}>
        <div className="container">
          <span style={styles.eyebrow}>My CV</span>
          <h1 style={styles.pageTitle}>Resume</h1>
          <p style={styles.pageSubtitle}>Full curriculum vitae — download or print</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Action bar */}
          <div style={styles.actionBar}>
            <a
              href="/resume.pdf"
              download
              className="btn btn-primary"
            >
              <FiDownload /> Download PDF
            </a>
            <button
              className="btn btn-outline"
              onClick={handlePrint}
              disabled={printing}
            >
              <FiPrinter /> {printing ? 'Opening...' : 'Print'}
            </button>
            <a
              href="https://drive.google.com/file/d/your-file-id/view"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FiExternalLink /> View on Drive
            </a>
          </div>

          {/* Resume viewer */}
          <div className="card" style={styles.resumeWrapper}>
            <ResumeDocument />
          </div>
        </div>
      </section>

      <ScrollToTopButton />
    </>
  );
};

/* ─── Resume document styles (white, print-friendly) ─── */
const doc = {
  page: {
    background: '#fff',
    color: '#1A1A2E',
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
    lineHeight: '1.55',
    padding: '2.5rem 2.8rem',
    maxWidth: '820px',
    margin: '0 auto',
    borderRadius: '8px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '1.5rem',
    flexWrap: 'wrap',
    marginBottom: '1rem',
  },
  name: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '26px',
    fontWeight: '700',
    color: '#0A0F1E',
    letterSpacing: '-0.02em',
    lineHeight: 1.1,
    marginBottom: '4px',
  },
  titleLine: { fontSize: '13px', color: '#0077CC', fontWeight: '500' },
  contactCol: { display: 'flex', flexDirection: 'column', gap: '3px', textAlign: 'right', flexShrink: 0 },
  contactItem: { fontSize: '11.5px', color: '#444', fontFamily: "'JetBrains Mono', monospace" },
  divider: { height: '2px', background: 'linear-gradient(90deg, #0077CC, #A07DFF)', borderRadius: '2px', marginBottom: '1.2rem' },
  section: { marginBottom: '1.25rem' },
  sectionHeader: { display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.6rem' },
  sectionIcon: { color: '#0077CC', fontSize: '13px', display: 'flex' },
  sectionTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '12px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    color: '#0077CC',
    borderBottom: '1px solid #E0EEFF',
    paddingBottom: '3px',
    flex: 1,
  },
  sectionBody: { paddingLeft: '1.4rem' },
  expBlock: { marginBottom: '0.85rem' },
  expHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '4px' },
  expRole: { fontWeight: '600', color: '#0A0F1E', fontSize: '13px' },
  expCompany: { color: '#444', fontSize: '12px' },
  expRight: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flexShrink: 0 },
  expPeriod: { fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#0077CC' },
  expLoc: { fontSize: '11px', color: '#888' },
  bodyText: { color: '#444', fontSize: '12.5px', margin: '2px 0' },
  ul: { paddingLeft: '1.1rem', margin: '4px 0' },
  li: { color: '#444', fontSize: '12.5px', marginBottom: '3px' },
  skillsGrid: { display: 'flex', flexDirection: 'column', gap: '4px' },
  skillGroup: { fontSize: '12.5px' },
  skillCat: { fontWeight: '600', color: '#0A0F1E' },
  skillItems: { color: '#444' },
  projectRow: { marginBottom: '6px', fontSize: '12.5px' },
  projectName: { fontWeight: '600', color: '#0A0F1E' },
  projectTech: { color: '#0077CC', fontSize: '11.5px', fontFamily: "'JetBrains Mono', monospace" },
};

/* ─── Page-level styles ─── */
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
  actionBar: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' },
  resumeWrapper: {
    padding: 0,
    overflow: 'hidden',
    boxShadow: '0 8px 40px rgba(0,0,0,0.4)',
  },
};

export default Resume;
