import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiLock, FiUser, FiEye, FiEyeOff, FiCode, FiArrowLeft } from 'react-icons/fi';
import { authAPI } from '../../utils/api';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [form, setForm]         = useState({ username: '', password: '' });
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [errors, setErrors]     = useState({});

  // Redirect if already logged in
  useEffect(() => {
    const token = localStorage.getItem('portfolio-admin-token');
    if (token) {
      authAPI.verify()
        .then(() => navigate('/admin/dashboard'))
        .catch(() => localStorage.removeItem('portfolio-admin-token'));
    }
  }, [navigate]);

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = 'Username is required.';
    if (!form.password)         errs.password = 'Password is required.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await authAPI.login(form);
      localStorage.setItem('portfolio-admin-token', res.data.token);
      toast.success('Welcome back, Admin!');
      navigate('/admin/dashboard');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Login failed. Check your credentials.';
      toast.error(msg);
      setErrors({ general: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Background grid */}
      <div style={styles.gridBg} aria-hidden="true" />

      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoMark}>
            <FiCode style={{ fontSize: '1.4rem', color: 'var(--accent-cyan)' }} />
          </div>
          <h1 style={styles.title}>Admin Panel</h1>
          <p style={styles.subtitle}>Sign in to manage your portfolio content</p>
        </div>

        {/* General error */}
        {errors.general && (
          <div style={styles.generalError}>
            <FiLock style={{ flexShrink: 0 }} />
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="form-group">
            <label className="form-label" htmlFor="username">Username</label>
            <div style={styles.inputWrapper}>
              <FiUser style={styles.inputIcon} />
              <input
                id="username"
                className="form-input"
                style={{ ...styles.paddedInput, ...(errors.username ? styles.errBorder : {}) }}
                placeholder="admin"
                value={form.username}
                onChange={e => { setForm(p => ({ ...p, username: e.target.value })); setErrors(p => ({ ...p, username: '' })); }}
                autoComplete="username"
                autoFocus
              />
            </div>
            {errors.username && <p style={styles.fieldErr}>{errors.username}</p>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div style={styles.inputWrapper}>
              <FiLock style={styles.inputIcon} />
              <input
                id="password"
                type={showPwd ? 'text' : 'password'}
                className="form-input"
                style={{ ...styles.paddedInput, ...styles.paddedInputRight, ...(errors.password ? styles.errBorder : {}) }}
                placeholder="••••••••"
                value={form.password}
                onChange={e => { setForm(p => ({ ...p, password: e.target.value })); setErrors(p => ({ ...p, password: '' })); }}
                autoComplete="current-password"
              />
              <button
                type="button"
                style={styles.eyeBtn}
                onClick={() => setShowPwd(!showPwd)}
                aria-label={showPwd ? 'Hide password' : 'Show password'}
              >
                {showPwd ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && <p style={styles.fieldErr}>{errors.password}</p>}
          </div>

          {/* Default creds hint */}
          <p style={styles.hint}>
            Default dev credentials: <code style={styles.code}>admin</code> / <code style={styles.code}>admin123</code>
          </p>

          <button
            type="submit"
            className="btn btn-primary"
            style={styles.submitBtn}
            disabled={loading}
          >
            {loading ? (
              <><span style={styles.spinner} /> Signing in...</>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <Link to="/" style={styles.backLink}>
          <FiArrowLeft style={{ display: 'inline', marginRight: '0.3rem' }} />
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-primary)',
    padding: '2rem 1rem',
    position: 'relative',
    overflow: 'hidden',
  },
  gridBg: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `
      linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px',
    pointerEvents: 'none',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: '16px',
    padding: '2.5rem',
    position: 'relative',
    zIndex: 1,
    boxShadow: 'var(--shadow-card)',
  },
  header: { textAlign: 'center', marginBottom: '2rem' },
  logoMark: {
    width: 56,
    height: 56,
    borderRadius: '14px',
    background: 'var(--accent-cyan-dim)',
    border: '1px solid rgba(0,212,255,0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1rem',
  },
  title: { fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.4rem' },
  subtitle: { color: 'var(--text-muted)', fontSize: '0.875rem' },
  generalError: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(255,77,106,0.08)',
    border: '1px solid rgba(255,77,106,0.3)',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    color: '#FF4D6A',
    fontSize: '0.85rem',
    marginBottom: '1.25rem',
    fontFamily: 'var(--font-display)',
  },
  inputWrapper: { position: 'relative' },
  inputIcon: {
    position: 'absolute',
    left: '0.85rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)',
    pointerEvents: 'none',
    fontSize: '0.95rem',
  },
  paddedInput: { paddingLeft: '2.4rem' },
  paddedInputRight: { paddingRight: '2.8rem' },
  eyeBtn: {
    position: 'absolute',
    right: '0.85rem',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--text-muted)',
    display: 'flex',
    padding: '2px',
  },
  errBorder: { borderColor: '#FF4D6A' },
  fieldErr: { color: '#FF4D6A', fontSize: '0.78rem', marginTop: '0.3rem', fontFamily: 'var(--font-display)' },
  hint: {
    color: 'var(--text-muted)',
    fontSize: '0.75rem',
    fontFamily: 'var(--font-mono)',
    marginBottom: '1.25rem',
    background: 'var(--bg-secondary)',
    padding: '0.5rem 0.75rem',
    borderRadius: '6px',
    border: '1px solid var(--border-subtle)',
  },
  code: {
    color: 'var(--accent-cyan)',
    background: 'var(--accent-cyan-dim)',
    padding: '0 4px',
    borderRadius: '3px',
  },
  submitBtn: { width: '100%', justifyContent: 'center', padding: '0.8rem', fontSize: '0.95rem' },
  spinner: {
    display: 'inline-block',
    width: 14,
    height: 14,
    border: '2px solid rgba(0,0,0,0.2)',
    borderTop: '2px solid #000',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    marginRight: '0.5rem',
  },
  backLink: {
    display: 'block',
    textAlign: 'center',
    marginTop: '1.5rem',
    color: 'var(--text-muted)',
    fontSize: '0.82rem',
    fontFamily: 'var(--font-display)',
    textDecoration: 'none',
  },
};

export default AdminLogin;
