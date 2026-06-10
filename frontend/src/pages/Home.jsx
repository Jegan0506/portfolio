import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import ScrollToTopButton from '../components/ScrollToTopButton';

/* ── Particle Canvas ─────────────────────────────────────────── */
const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    let animId;
    let mouse = { x: -9999, y: -9999 };

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    });

    // Create particles
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 12000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r:  Math.random() * 1.5 + 0.5,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          p.x += (dx / dist) * 1.2;
          p.y += (dy / dist) * 1.2;
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 212, 255, 0.55)';
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - d / 120) * 0.18})`;
            ctx.lineWidth   = 0.8;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    />
  );
};

/* ── Home Page ───────────────────────────────────────────────── */
const Home = () => {
  return (
    <>
      {/* ── Hero ─────────────────────────────────── */}
      <section style={styles.hero}>
        <ParticleCanvas />

        <div className="container" style={styles.heroContent}>
          {/* Terminal prompt badge */}
          <div style={styles.terminalBadge}>
            <span style={styles.termDot1} /><span style={styles.termDot2} /><span style={styles.termDot3} />
            <span style={styles.termText}>~/portfolio $ init</span>
          </div>

          <p style={styles.greeting}>Hello, World! 👋</p>

          <h1 style={styles.heroName}>
            I'm <span style={styles.nameHighlight}>Alex Rajan</span>
          </h1>

          <h2 style={styles.heroRole}>
            <TypeAnimation
              sequence={[
                'Full-Stack Developer',  2000,
                'React Enthusiast',      2000,
                'Node.js Engineer',      2000,
                'Problem Solver',        2000,
                'CS Student @ Anna University', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{ color: 'var(--accent-cyan)' }}
            />
          </h2>

          <p style={styles.heroDesc}>
            I build fast, scalable web applications — from pixel-perfect frontends
            to robust backend APIs and database architecture. Currently seeking
            internship & placement opportunities.
          </p>

          {/* CTA Buttons */}
          <div style={styles.ctaRow}>
            <Link to="/projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </Link>
            <a href="/resume.pdf" download className="btn btn-outline">
              <FiDownload /> Download Resume
            </a>
            <Link to="/contact" className="btn btn-ghost">
              <FiMail /> Contact Me
            </Link>
          </div>

          {/* Social links */}
          <div style={styles.socials}>
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" style={styles.socialLink}>
              <FiGithub /> GitHub
            </a>
            <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" style={styles.socialLink}>
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={styles.scrollIndicator}>
          <div style={styles.scrollDot} />
          <p style={styles.scrollText}>scroll to explore</p>
        </div>

        {/* Gradient fade to next section */}
        <div style={styles.fadeBottom} />
      </section>

      {/* ── Quick Stats ──────────────────────────── */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={styles.statsGrid}>
            {STATS.map(({ value, label, color }) => (
              <div key={label} className="card" style={styles.statCard}>
                <span style={{ ...styles.statValue, color }}>{value}</span>
                <span style={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What I Do ────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">What I Do</span>
            <h2>Services & Expertise</h2>
            <div className="divider" />
          </div>

          <div style={styles.servicesGrid}>
            {SERVICES.map(({ icon, title, desc }) => (
              <div key={title} className="card" style={styles.serviceCard}>
                <div style={styles.serviceIcon}>{icon}</div>
                <h3 style={styles.serviceTitle}>{title}</h3>
                <p style={styles.serviceDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScrollToTopButton />
    </>
  );
};

const STATS = [
  { value: '15+', label: 'Projects Built',       color: 'var(--accent-cyan)' },
  { value: '5+',  label: 'Certifications',        color: 'var(--accent-amber)' },
  { value: '3+',  label: 'Hackathon Wins',        color: '#A07DFF' },
  { value: '9.2', label: 'CGPA',                  color: '#00C864' },
];

const SERVICES = [
  {
    icon: '🖥️',
    title: 'Frontend Development',
    desc: 'Building responsive, accessible UIs with React.js, modern CSS, and smooth animations.',
  },
  {
    icon: '⚙️',
    title: 'Backend Development',
    desc: 'Designing RESTful APIs and microservices with Node.js, Express, and secure auth flows.',
  },
  {
    icon: '🗄️',
    title: 'Database Design',
    desc: 'Structuring efficient schemas with MongoDB and MySQL, including indexing and aggregation.',
  },
  {
    icon: '🚀',
    title: 'Deployment & DevOps',
    desc: 'Deploying to Vercel, Render, and setting up CI/CD pipelines with GitHub Actions.',
  },
  {
    icon: '🤖',
    title: 'AI Integration',
    desc: 'Integrating LLMs and ML models into web apps via OpenAI, HuggingFace, and custom APIs.',
  },
  {
    icon: '🔐',
    title: 'Security & Auth',
    desc: 'Implementing JWT auth, OAuth, bcrypt hashing, and input validation best practices.',
  },
];

const styles = {
  hero: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    background: 'linear-gradient(160deg, #0A0F1E 0%, #0F1729 60%, #0A1628 100%)',
    overflow: 'hidden',
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    paddingTop: '5rem',
    paddingBottom: '4rem',
    maxWidth: '760px',
  },
  terminalBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '8px',
    padding: '0.4rem 0.9rem',
    marginBottom: '1.5rem',
  },
  termDot1: { width: 8, height: 8, borderRadius: '50%', background: '#FF5F57', display: 'inline-block' },
  termDot2: { width: 8, height: 8, borderRadius: '50%', background: '#FFBD2E', display: 'inline-block' },
  termDot3: { width: 8, height: 8, borderRadius: '50%', background: '#28C840', display: 'inline-block' },
  termText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.78rem',
    color: 'var(--text-muted)',
    marginLeft: '0.25rem',
  },
  greeting: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    marginBottom: '0.5rem',
  },
  heroName: {
    fontSize: 'clamp(2.4rem, 6vw, 4rem)',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    lineHeight: 1.1,
    marginBottom: '0.75rem',
  },
  nameHighlight: {
    background: 'linear-gradient(135deg, #E8F4FD, var(--accent-cyan))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroRole: {
    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
    fontWeight: 500,
    fontFamily: 'var(--font-display)',
    marginBottom: '1.25rem',
    minHeight: '2.4rem',
  },
  heroDesc: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.75,
    maxWidth: '560px',
    marginBottom: '2rem',
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  socials: {
    display: 'flex',
    gap: '1rem',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    fontFamily: 'var(--font-display)',
    transition: 'var(--transition-fast)',
    textDecoration: 'none',
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '2.5rem',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    zIndex: 2,
  },
  scrollDot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: 'var(--accent-cyan)',
    animation: 'pulse-glow 2s infinite',
  },
  scrollText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.12em',
  },
  fadeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '80px',
    background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '1rem',
  },
  statCard: {
    textAlign: 'center',
    padding: '1.5rem 1rem',
  },
  statValue: {
    display: 'block',
    fontFamily: 'var(--font-display)',
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: '0.25rem',
  },
  statLabel: {
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.06em',
  },
  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.25rem',
  },
  serviceCard: {
    padding: '1.75rem',
  },
  serviceIcon: {
    fontSize: '2rem',
    marginBottom: '0.75rem',
  },
  serviceTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '1rem',
    fontWeight: 600,
    marginBottom: '0.5rem',
  },
  serviceDesc: {
    color: 'var(--text-muted)',
    fontSize: '0.875rem',
    lineHeight: 1.65,
  },
};

export default Home;
