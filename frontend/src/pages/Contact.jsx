import React, { useState } from 'react';
import { toast } from 'react-toastify';
import {
  FiSend, FiMail, FiMapPin, FiGithub,
  FiLinkedin, FiTwitter, FiCheckCircle, FiAlertCircle,
} from 'react-icons/fi';
import { messagesAPI } from '../utils/api';
import ScrollToTopButton from '../components/ScrollToTopButton';

const CONTACT_INFO = [
  { icon: FiMail,    label: 'Email',    value: 'alexrajan@example.com',        href: 'mailto:alexrajan@example.com' },
  { icon: FiMapPin,  label: 'Location', value: 'Chennai, Tamil Nadu, India',   href: null },
  { icon: FiGithub,  label: 'GitHub',   value: 'github.com/yourusername',      href: 'https://github.com/yourusername' },
  { icon: FiLinkedin,label: 'LinkedIn', value: 'linkedin.com/in/yourprofile',  href: 'https://linkedin.com/in/yourprofile' },
  { icon: FiTwitter, label: 'Twitter',  value: '@yourhandle',                  href: 'https://twitter.com/yourhandle' },
];

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };
const SUBJECTS = [
  'Job / Internship Opportunity',
  'Project Collaboration',
  'Freelance Work',
  'Technical Question',
  'Just Saying Hi',
  'Other',
];

/* ── Inline validation ─────────────────────────────────── */
const validate = ({ name, email, subject, message }) => {
  const errors = {};
  if (!name.trim())                       errors.name    = 'Name is required.';
  if (!email.trim())                      errors.email   = 'Email is required.';
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email   = 'Enter a valid email address.';
  if (!subject.trim())                    errors.subject = 'Please select a subject.';
  if (!message.trim())                    errors.message = 'Message is required.';
  else if (message.trim().length < 20)    errors.message = 'Message must be at least 20 characters.';
  return errors;
};

const FieldError = ({ msg }) =>
  msg ? (
    <p style={styles.fieldError}>
      <FiAlertCircle style={{ display: 'inline', marginRight: '0.3rem' }} />
      {msg}
    </p>
  ) : null;

/* ── Contact Page ──────────────────────────────────────── */
const Contact = () => {
  const [form, setForm]         = useState(INITIAL_FORM);
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      await messagesAPI.send(form);
      setSubmitted(true);
      setForm(INITIAL_FORM);
      toast.success('Message sent! I\'ll reply within 24 hours.', { icon: '✅' });
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to send. Please try again.';
      toast.error(msg, { icon: '❌' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={styles.pageHero}>
        <div className="container">
          <span style={styles.eyebrow}>Get In Touch</span>
          <h1 style={styles.pageTitle}>Contact Me</h1>
          <p style={styles.pageSubtitle}>Have a project in mind? Let's talk.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={styles.grid}>
            {/* ── Left: Info ── */}
            <div>
              <div className="card" style={styles.infoCard}>
                <h3 style={styles.infoHeading}>Let's build something together</h3>
                <p style={styles.infoText}>
                  I'm always open to interesting conversations — whether it's a job opportunity,
                  freelance project, hackathon partnership, or just a technical deep-dive.
                  I typically respond within 24 hours.
                </p>

                <div style={styles.contactList}>
                  {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} style={styles.contactItem}>
                      <div style={styles.contactIconWrapper}>
                        <Icon style={{ color: 'var(--accent-cyan)', fontSize: '1rem' }} />
                      </div>
                      <div>
                        <p style={styles.contactLabel}>{label}</p>
                        {href
                          ? <a href={href} target="_blank" rel="noopener noreferrer" style={styles.contactValue}>{value}</a>
                          : <span style={styles.contactValue}>{value}</span>
                        }
                      </div>
                    </div>
                  ))}
                </div>

                {/* Availability badge */}
                <div style={styles.availBadge}>
                  <span style={styles.availDot} />
                  <span style={styles.availText}>Available for internships & full-time roles</span>
                </div>
              </div>
            </div>

            {/* ── Right: Form ── */}
            <div>
              {submitted ? (
                <div className="card" style={styles.successCard}>
                  <FiCheckCircle style={styles.successIcon} />
                  <h3 style={styles.successTitle}>Message Sent!</h3>
                  <p style={styles.successText}>
                    Thanks for reaching out. I've received your message and will
                    get back to you within 24 hours.
                  </p>
                  <button
                    className="btn btn-outline"
                    onClick={() => setSubmitted(false)}
                    style={{ marginTop: '1.5rem' }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="card">
                  <h3 style={styles.formTitle}>Send a Message</h3>

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Name & Email row */}
                    <div style={styles.row}>
                      <div className="form-group" style={{ flex: 1 }}>
                        <label className="form-label" htmlFor="name">Full Name *</label>
                        <input
                          id="name"
                          name="name"
                          className="form-input"
                          placeholder="Alex Rajan"
                          value={form.name}
                          onChange={handleChange}
                          style={errors.name ? styles.inputError : {}}
                          autoComplete="name"
                        />
                        <FieldError msg={errors.name} />
                      </div>

                      <div className="form-group" style={{ flex: 1 }}>
                        <label className="form-label" htmlFor="email">Email Address *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          className="form-input"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          style={errors.email ? styles.inputError : {}}
                          autoComplete="email"
                        />
                        <FieldError msg={errors.email} />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="subject">Subject *</label>
                      <select
                        id="subject"
                        name="subject"
                        className="form-select"
                        value={form.subject}
                        onChange={handleChange}
                        style={errors.subject ? styles.inputError : {}}
                      >
                        <option value="">— Select a subject —</option>
                        {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <FieldError msg={errors.subject} />
                    </div>

                    {/* Message */}
                    <div className="form-group">
                      <label className="form-label" htmlFor="message">
                        Message *
                        <span style={styles.charCount}>{form.message.length}/2000</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-textarea"
                        placeholder="Tell me about your project, opportunity, or question..."
                        value={form.message}
                        onChange={handleChange}
                        maxLength={2000}
                        style={errors.message ? styles.inputError : {}}
                        rows={6}
                      />
                      <FieldError msg={errors.message} />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={styles.submitBtn}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span style={styles.miniSpinner} /> Sending...
                        </>
                      ) : (
                        <>
                          <FiSend /> Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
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
    gridTemplateColumns: '1fr 1.5fr',
    gap: '1.5rem',
    alignItems: 'start',
  },
  infoCard: { padding: '2rem' },
  infoHeading: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.15rem',
    fontWeight: 600,
    marginBottom: '0.75rem',
  },
  infoText: {
    color: 'var(--text-secondary)',
    fontSize: '0.875rem',
    lineHeight: 1.75,
    marginBottom: '1.75rem',
  },
  contactList: { display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' },
  contactItem: { display: 'flex', gap: '0.85rem', alignItems: 'flex-start' },
  contactIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: '8px',
    background: 'var(--accent-cyan-dim)',
    border: '1px solid rgba(0,212,255,0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  contactLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    marginBottom: '1px',
  },
  contactValue: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
  },
  availBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    background: 'rgba(0,200,100,0.08)',
    border: '1px solid rgba(0,200,100,0.25)',
    borderRadius: '8px',
    padding: '0.6rem 1rem',
  },
  availDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#00C864',
    display: 'inline-block',
    boxShadow: '0 0 8px #00C86480',
    animation: 'pulse-glow 2s infinite',
    flexShrink: 0,
  },
  availText: { fontSize: '0.82rem', color: '#00C864', fontFamily: 'var(--font-display)', fontWeight: 500 },
  formTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.1rem',
    fontWeight: 600,
    marginBottom: '1.5rem',
    paddingBottom: '0.75rem',
    borderBottom: '1px solid var(--border-subtle)',
  },
  row: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  charCount: {
    float: 'right',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    fontWeight: 400,
  },
  inputError: { borderColor: '#FF4D6A', boxShadow: '0 0 0 3px rgba(255,77,106,0.1)' },
  fieldError: {
    color: '#FF4D6A',
    fontSize: '0.78rem',
    marginTop: '0.35rem',
    display: 'flex',
    alignItems: 'center',
    fontFamily: 'var(--font-display)',
  },
  submitBtn: { width: '100%', justifyContent: 'center', padding: '0.8rem', fontSize: '0.95rem' },
  miniSpinner: {
    display: 'inline-block',
    width: 14,
    height: 14,
    border: '2px solid rgba(0,0,0,0.2)',
    borderTop: '2px solid #000',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  successCard: { textAlign: 'center', padding: '3.5rem 2rem' },
  successIcon: { fontSize: '3.5rem', color: '#00C864', marginBottom: '1rem' },
  successTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: '1.4rem',
    fontWeight: 700,
    marginBottom: '0.75rem',
  },
  successText: { color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.75, maxWidth: '360px', margin: '0 auto' },
};

export default Contact;
