import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiLogOut, FiGrid, FiCode, FiAward, FiMessageSquare,
  FiPlus, FiTrash2, FiEdit3, FiCheck, FiX, FiMail,
  FiEye, FiRefreshCw, FiStar,
} from 'react-icons/fi';
//import { projectsAPI, skillsAPI, certificationsAPI, messagesAPI, authAPI } from '../../utils/api';

/* ── Shared helpers ─────────────────────────────────────────── */
const TABS = [
  { id: 'overview',       label: 'Overview',       icon: FiGrid },
  { id: 'projects',       label: 'Projects',        icon: FiCode },
  { id: 'skills',         label: 'Skills',          icon: FiStar },
  { id: 'certifications', label: 'Certifications',  icon: FiAward },
  { id: 'messages',       label: 'Messages',        icon: FiMessageSquare },
];

const useApi = (apiFn) => {
  const [data, setData]     = useState([]);
  const [loading, setLoading] = useState(false);
  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiFn();
      setData(res.data.data || []);
    } catch { /* handled by interceptor */ }
    finally { setLoading(false); }
  }, []); // eslint-disable-line
  return { data, setData, loading, fetch };
};

/* ── Stat card ──────────────────────────────────────────────── */
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card" style={{ ...s.statCard }}>
    <div style={{ ...s.statIconBox, background: `${color}15`, border: `1px solid ${color}30` }}>
      <Icon style={{ color, fontSize: '1.2rem' }} />
    </div>
    <div>
      <p style={s.statValue}>{value}</p>
      <p style={s.statLabel}>{label}</p>
    </div>
  </div>
);

/* ── Modal wrapper ──────────────────────────────────────────── */
const Modal = ({ title, onClose, children }) => (
  <div style={s.overlay} onClick={onClose}>
    <div style={s.modal} onClick={e => e.stopPropagation()}>
      <div style={s.modalHeader}>
        <h3 style={s.modalTitle}>{title}</h3>
        <button style={s.closeBtn} onClick={onClose}><FiX /></button>
      </div>
      <div style={s.modalBody}>{children}</div>
    </div>
  </div>
);

/* ── Projects tab ───────────────────────────────────────────── */
const ProjectsTab = () => {
  const { data, loading, fetch, setData } = useApi(() => projectsAPI.getAll());
  const [showForm, setShowForm]  = useState(false);
  const [editing, setEditing]    = useState(null);
  const BLANK = { title: '', description: '', technologies: '', githubLink: '', liveLink: '', status: 'completed', featured: false, category: 'web' };
  const [form, setForm] = useState(BLANK);

  useEffect(() => { fetch(); }, []); // eslint-disable-line

  const openNew  = () => { setForm(BLANK); setEditing(null); setShowForm(true); };
  const openEdit = (p) => {
    setForm({ ...p, technologies: p.technologies?.join(', ') || '' });
    setEditing(p._id);
    setShowForm(true);
  };

  const handleSave = async () => {
    try {
      const payload = { ...form, technologies: form.technologies.split(',').map(t => t.trim()).filter(Boolean) };
      if (editing) {
        const res = await projectsAPI.update(editing, payload);
        setData(d => d.map(p => p._id === editing ? res.data.data : p));
        toast.success('Project updated');
      } else {
        const res = await projectsAPI.create(payload);
        setData(d => [...d, res.data.data]);
        toast.success('Project added');
      }
      setShowForm(false);
    } catch (err) { toast.error(err?.response?.data?.message || 'Save failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await projectsAPI.delete(id);
      setData(d => d.filter(p => p._id !== id));
      toast.success('Project deleted');
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div style={s.tabHeader}>
        <h2 style={s.tabTitle}>Projects <span style={s.count}>{data.length}</span></h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost" style={s.smallBtn} onClick={fetch}><FiRefreshCw /></button>
          <button className="btn btn-primary" style={s.smallBtn} onClick={openNew}><FiPlus /> Add Project</button>
        </div>
      </div>

      {loading ? <div className="loading-spinner"><div className="spinner" /></div> : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead>
              <tr style={s.thead}>
                <th style={s.th}>Title</th>
                <th style={s.th}>Status</th>
                <th style={s.th}>Technologies</th>
                <th style={s.th}>Featured</th>
                <th style={s.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map(p => (
                <tr key={p._id} style={s.tr}>
                  <td style={s.td}>{p.title}</td>
                  <td style={s.td}><span className={`badge badge-${p.status === 'completed' ? 'green' : 'amber'}`}>{p.status}</span></td>
                  <td style={s.td}>{p.technologies?.slice(0,3).join(', ')}{p.technologies?.length > 3 ? '…' : ''}</td>
                  <td style={s.td}>{p.featured ? '⭐' : '—'}</td>
                  <td style={s.td}>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="btn btn-ghost" style={s.actionBtn} onClick={() => openEdit(p)}><FiEdit3 /></button>
                      <button className="btn btn-ghost" style={{ ...s.actionBtn, color: '#FF4D6A' }} onClick={() => handleDelete(p._id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <Modal title={editing ? 'Edit Project' : 'Add Project'} onClose={() => setShowForm(false)}>
          <FormField label="Title *" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
          <FormField label="Description *" value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} textarea />
          <FormField label="Technologies (comma-separated)" value={form.technologies} onChange={v => setForm(p => ({ ...p, technologies: v }))} />
          <FormField label="GitHub URL" value={form.githubLink} onChange={v => setForm(p => ({ ...p, githubLink: v }))} />
          <FormField label="Live URL" value={form.liveLink} onChange={v => setForm(p => ({ ...p, liveLink: v }))} />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))}>
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                <option value="web">Web</option>
                <option value="mobile">Mobile</option>
                <option value="ai-ml">AI/ML</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', cursor: 'pointer', fontSize: '0.875rem' }}>
            <input type="checkbox" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} />
            <span style={{ color: 'var(--text-secondary)' }}>Mark as Featured</span>
          </label>
          <div style={s.modalFooter}>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave}><FiCheck /> Save Project</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ── Skills tab ─────────────────────────────────────────────── */
const SkillsTab = () => {
  const { data, loading, fetch, setData } = useApi(() => skillsAPI.getAll());
  const [showForm, setShowForm]  = useState(false);
  const [editing, setEditing]    = useState(null);
  const BLANK = { skillName: '', proficiencyLevel: 75, category: 'web' };
  const [form, setForm] = useState(BLANK);

  useEffect(() => { fetch(); }, []); // eslint-disable-line

  const openNew  = () => { setForm(BLANK); setEditing(null); setShowForm(true); };
  const openEdit = (sk) => { setForm(sk); setEditing(sk._id); setShowForm(true); };

  const handleSave = async () => {
    try {
      const payload = { ...form, proficiencyLevel: Number(form.proficiencyLevel) };
      if (editing) {
        const res = await skillsAPI.update(editing, payload);
        setData(d => d.map(sk => sk._id === editing ? res.data.data : sk));
        toast.success('Skill updated');
      } else {
        const res = await skillsAPI.create(payload);
        setData(d => [...d, res.data.data]);
        toast.success('Skill added');
      }
      setShowForm(false);
    } catch (err) { toast.error(err?.response?.data?.message || 'Save failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try { await skillsAPI.delete(id); setData(d => d.filter(sk => sk._id !== id)); toast.success('Deleted'); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div style={s.tabHeader}>
        <h2 style={s.tabTitle}>Skills <span style={s.count}>{data.length}</span></h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost" style={s.smallBtn} onClick={fetch}><FiRefreshCw /></button>
          <button className="btn btn-primary" style={s.smallBtn} onClick={openNew}><FiPlus /> Add Skill</button>
        </div>
      </div>

      {loading ? <div className="loading-spinner"><div className="spinner" /></div> : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead><tr style={s.thead}><th style={s.th}>Skill</th><th style={s.th}>Category</th><th style={s.th}>Level</th><th style={s.th}>Actions</th></tr></thead>
            <tbody>
              {data.map(sk => (
                <tr key={sk._id} style={s.tr}>
                  <td style={s.td}>{sk.skillName}</td>
                  <td style={s.td}><span className="tech-tag">{sk.category}</span></td>
                  <td style={{ ...s.td, minWidth: '140px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ flex: 1, height: 6, background: 'var(--bg-secondary)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{ width: `${sk.proficiencyLevel}%`, height: '100%', background: 'var(--accent-cyan)', borderRadius: 3 }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>{sk.proficiencyLevel}%</span>
                    </div>
                  </td>
                  <td style={s.td}>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="btn btn-ghost" style={s.actionBtn} onClick={() => openEdit(sk)}><FiEdit3 /></button>
                      <button className="btn btn-ghost" style={{ ...s.actionBtn, color: '#FF4D6A' }} onClick={() => handleDelete(sk._id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <Modal title={editing ? 'Edit Skill' : 'Add Skill'} onClose={() => setShowForm(false)}>
          <FormField label="Skill Name *" value={form.skillName} onChange={v => setForm(p => ({ ...p, skillName: v }))} />
          <div className="form-group">
            <label className="form-label">Proficiency: {form.proficiencyLevel}%</label>
            <input type="range" min="0" max="100" value={form.proficiencyLevel}
              onChange={e => setForm(p => ({ ...p, proficiencyLevel: e.target.value }))}
              style={{ width: '100%', accentColor: 'var(--accent-cyan)' }} />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
              <option value="programming">Programming</option>
              <option value="web">Web Dev</option>
              <option value="database">Database</option>
              <option value="tools">Tools</option>
              <option value="soft-skills">Soft Skills</option>
            </select>
          </div>
          <div style={s.modalFooter}>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave}><FiCheck /> Save Skill</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ── Certifications tab ─────────────────────────────────────── */
const CertificationsTab = () => {
  const { data, loading, fetch, setData } = useApi(() => certificationsAPI.getAll());
  const [showForm, setShowForm]  = useState(false);
  const [editing, setEditing]    = useState(null);
  const BLANK = { certificateName: '', organization: '', issueDate: '', credentialId: '', verificationLink: '', category: 'other' };
  const [form, setForm] = useState(BLANK);

  useEffect(() => { fetch(); }, []); // eslint-disable-line

  const openNew  = () => { setForm(BLANK); setEditing(null); setShowForm(true); };
  const openEdit = (c) => { setForm({ ...c, issueDate: c.issueDate?.split('T')[0] || '' }); setEditing(c._id); setShowForm(true); };

  const handleSave = async () => {
    try {
      if (editing) {
        const res = await certificationsAPI.update(editing, form);
        setData(d => d.map(c => c._id === editing ? res.data.data : c));
        toast.success('Certification updated');
      } else {
        const res = await certificationsAPI.create(form);
        setData(d => [...d, res.data.data]);
        toast.success('Certification added');
      }
      setShowForm(false);
    } catch (err) { toast.error(err?.response?.data?.message || 'Save failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this certification?')) return;
    try { await certificationsAPI.delete(id); setData(d => d.filter(c => c._id !== id)); toast.success('Deleted'); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div style={s.tabHeader}>
        <h2 style={s.tabTitle}>Certifications <span style={s.count}>{data.length}</span></h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-ghost" style={s.smallBtn} onClick={fetch}><FiRefreshCw /></button>
          <button className="btn btn-primary" style={s.smallBtn} onClick={openNew}><FiPlus /> Add Cert</button>
        </div>
      </div>

      {loading ? <div className="loading-spinner"><div className="spinner" /></div> : (
        <div style={s.tableWrap}>
          <table style={s.table}>
            <thead><tr style={s.thead}><th style={s.th}>Certificate</th><th style={s.th}>Organization</th><th style={s.th}>Date</th><th style={s.th}>Actions</th></tr></thead>
            <tbody>
              {data.map(c => (
                <tr key={c._id} style={s.tr}>
                  <td style={s.td}>{c.certificateName}</td>
                  <td style={s.td}>{c.organization}</td>
                  <td style={s.td}>{c.issueDate ? new Date(c.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '—'}</td>
                  <td style={s.td}>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <button className="btn btn-ghost" style={s.actionBtn} onClick={() => openEdit(c)}><FiEdit3 /></button>
                      <button className="btn btn-ghost" style={{ ...s.actionBtn, color: '#FF4D6A' }} onClick={() => handleDelete(c._id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <Modal title={editing ? 'Edit Certification' : 'Add Certification'} onClose={() => setShowForm(false)}>
          <FormField label="Certificate Name *" value={form.certificateName} onChange={v => setForm(p => ({ ...p, certificateName: v }))} />
          <FormField label="Organization *" value={form.organization} onChange={v => setForm(p => ({ ...p, organization: v }))} />
          <div className="form-group">
            <label className="form-label">Issue Date *</label>
            <input type="date" className="form-input" value={form.issueDate} onChange={e => setForm(p => ({ ...p, issueDate: e.target.value }))} />
          </div>
          <FormField label="Credential ID" value={form.credentialId} onChange={v => setForm(p => ({ ...p, credentialId: v }))} />
          <FormField label="Verification Link" value={form.verificationLink} onChange={v => setForm(p => ({ ...p, verificationLink: v }))} />
          <div style={s.modalFooter}>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSave}><FiCheck /> Save</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ── Messages tab ───────────────────────────────────────────── */
const MessagesTab = () => {
  const { data, loading, fetch, setData } = useApi(() => messagesAPI.getAll());
  const [viewing, setViewing] = useState(null);
  const unread = data.filter(m => !m.isRead).length;

  useEffect(() => { fetch(); }, []); // eslint-disable-line

  const markRead = async (id) => {
    try {
      const res = await messagesAPI.markRead(id);
      setData(d => d.map(m => m._id === id ? res.data.data : m));
    } catch { /* silent */ }
  };

  const handleView = (msg) => {
    setViewing(msg);
    if (!msg.isRead) markRead(msg._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try { await messagesAPI.delete(id); setData(d => d.filter(m => m._id !== id)); setViewing(null); toast.success('Deleted'); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div style={s.tabHeader}>
        <h2 style={s.tabTitle}>
          Messages <span style={s.count}>{data.length}</span>
          {unread > 0 && <span style={s.unreadBadge}>{unread} unread</span>}
        </h2>
        <button className="btn btn-ghost" style={s.smallBtn} onClick={fetch}><FiRefreshCw /></button>
      </div>

      {loading ? <div className="loading-spinner"><div className="spinner" /></div> : (
        <div>
          {data.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <FiMail style={{ fontSize: '2.5rem', color: 'var(--text-muted)', marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-muted)' }}>No messages yet.</p>
            </div>
          ) : (
            data.map(msg => (
              <div
                key={msg._id}
                className="card"
                style={{ ...s.msgCard, background: msg.isRead ? 'var(--bg-card)' : 'rgba(0,212,255,0.04)' }}
              >
                <div style={s.msgTop}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {!msg.isRead && <span style={s.unreadDot} />}
                      <span style={s.msgName}>{msg.name}</span>
                      <span style={s.msgEmail}>&lt;{msg.email}&gt;</span>
                    </div>
                    <p style={s.msgSubject}>{msg.subject}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <span style={s.msgDate}>{new Date(msg.createdAt).toLocaleDateString()}</span>
                    <button className="btn btn-ghost" style={s.actionBtn} onClick={() => handleView(msg)} title="View"><FiEye /></button>
                    <button className="btn btn-ghost" style={{ ...s.actionBtn, color: '#FF4D6A' }} onClick={() => handleDelete(msg._id)} title="Delete"><FiTrash2 /></button>
                  </div>
                </div>
                <p style={s.msgPreview}>{msg.message.substring(0, 120)}{msg.message.length > 120 ? '...' : ''}</p>
              </div>
            ))
          )}
        </div>
      )}

      {viewing && (
        <Modal title="Message Details" onClose={() => setViewing(null)}>
          <div style={s.viewGrid}>
            <ViewRow label="From"    value={`${viewing.name} <${viewing.email}>`} />
            <ViewRow label="Subject" value={viewing.subject} />
            <ViewRow label="Date"    value={new Date(viewing.createdAt).toLocaleString()} />
          </div>
          <div style={s.msgBody}>{viewing.message}</div>
          <div style={s.modalFooter}>
            <button className="btn btn-ghost" style={{ color: '#FF4D6A' }} onClick={() => handleDelete(viewing._id)}>
              <FiTrash2 /> Delete
            </button>
            <a href={`mailto:${viewing.email}?subject=Re: ${viewing.subject}`} className="btn btn-primary">
              <FiMail /> Reply via Email
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
};

/* ── Overview tab ───────────────────────────────────────────── */
const OverviewTab = () => {
  const [stats, setStats] = useState({ projects: 0, skills: 0, certs: 0, messages: 0, unread: 0 });

  useEffect(() => {
    Promise.allSettled([
      projectsAPI.getAll(),
      skillsAPI.getAll(),
      certificationsAPI.getAll(),
      messagesAPI.getAll(),
    ]).then(([p, sk, c, m]) => {
      const msgs = m.value?.data?.data || [];
      setStats({
        projects: p.value?.data?.data?.length || 0,
        skills:   sk.value?.data?.data?.length || 0,
        certs:    c.value?.data?.data?.length || 0,
        messages: msgs.length,
        unread:   msgs.filter(x => !x.isRead).length,
      });
    });
  }, []);

  return (
    <div>
      <h2 style={s.tabTitle}>Overview</h2>
      <div style={s.statsGrid}>
        <StatCard icon={FiCode}          label="Projects"         value={stats.projects} color="var(--accent-cyan)" />
        <StatCard icon={FiStar}          label="Skills"           value={stats.skills}   color="var(--accent-amber)" />
        <StatCard icon={FiAward}         label="Certifications"   value={stats.certs}    color="#A07DFF" />
        <StatCard icon={FiMessageSquare} label="Messages"         value={stats.messages} color="#00C864" />
        <StatCard icon={FiMail}          label="Unread"           value={stats.unread}   color="#FF6B9D" />
      </div>

      <div className="card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-secondary)' }}>
          Quick Actions
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: '0.82rem' }}>View Live Site</a>
          <a href="/contact" target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ fontSize: '0.82rem' }}>Contact Page</a>
        </div>
      </div>
    </div>
  );
};

/* ── Small reusable form field ──────────────────────────────── */
const FormField = ({ label, value, onChange, textarea }) => (
  <div className="form-group">
    <label className="form-label">{label}</label>
    {textarea
      ? <textarea className="form-textarea" value={value} onChange={e => onChange(e.target.value)} rows={3} />
      : <input className="form-input" value={value} onChange={e => onChange(e.target.value)} />
    }
  </div>
);

const ViewRow = ({ label, value }) => (
  <div style={{ marginBottom: '0.5rem' }}>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{label}</span>
    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{value}</p>
  </div>
);

/* ── Main Dashboard ─────────────────────────────────────────── */
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    localStorage.removeItem('portfolio-admin-token');
    toast.info('Signed out.');
    navigate('/admin/login');
  };

  const TAB_COMPONENTS = {
    overview:       <OverviewTab />,
    projects:       <ProjectsTab />,
    skills:         <SkillsTab />,
    certifications: <CertificationsTab />,
    messages:       <MessagesTab />,
  };

  return (
    <div style={s.page}>
      {/* Sidebar */}
      <aside style={s.sidebar}>
        <div style={s.sidebarLogo}>
          <span style={s.logoText}>Admin Panel</span>
        </div>

        <nav style={s.nav}>
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                ...s.navBtn,
                background: activeTab === id ? 'var(--accent-cyan-dim)' : 'transparent',
                color:      activeTab === id ? 'var(--accent-cyan)' : 'var(--text-muted)',
                borderLeft: `3px solid ${activeTab === id ? 'var(--accent-cyan)' : 'transparent'}`,
              }}
            >
              <Icon style={{ fontSize: '1rem', flexShrink: 0 }} />
              {label}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} style={s.logoutBtn}>
          <FiLogOut /> Sign Out
        </button>
      </aside>

      {/* Main content */}
      <main style={s.main}>
        <div style={s.content}>
          {TAB_COMPONENTS[activeTab]}
        </div>
      </main>
    </div>
  );
};

/* ── Styles ─────────────────────────────────────────────────── */
const s = {
  page: { display: 'flex', minHeight: '100vh', background: 'var(--bg-primary)', paddingTop: '64px' },
  sidebar: {
    width: 220,
    flexShrink: 0,
    background: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border-subtle)',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem 0',
    position: 'sticky',
    top: 64,
    height: 'calc(100vh - 64px)',
    overflowY: 'auto',
  },
  sidebarLogo: { padding: '0 1rem 1.5rem', borderBottom: '1px solid var(--border-subtle)', marginBottom: '0.5rem' },
  logoText: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' },
  nav: { display: 'flex', flexDirection: 'column', flex: 1 },
  navBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    padding: '0.7rem 1rem',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'var(--font-display)',
    fontSize: '0.85rem',
    fontWeight: 500,
    textAlign: 'left',
    transition: 'var(--transition-fast)',
    width: '100%',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    margin: '1rem',
    padding: '0.6rem 0.9rem',
    background: 'rgba(255,77,106,0.08)',
    border: '1px solid rgba(255,77,106,0.25)',
    borderRadius: '8px',
    color: '#FF4D6A',
    cursor: 'pointer',
    fontFamily: 'var(--font-display)',
    fontSize: '0.82rem',
    fontWeight: 500,
    transition: 'var(--transition-fast)',
  },
  main: { flex: 1, overflow: 'auto' },
  content: { padding: '2rem', maxWidth: 960, margin: '0 auto' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '1rem' },
  statCard: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem' },
  statIconBox: { width: 44, height: 44, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  statValue: { fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, lineHeight: 1, marginBottom: '2px' },
  statLabel: { fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.04em' },
  tabHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' },
  tabTitle: { fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' },
  count: { fontFamily: 'var(--font-mono)', fontSize: '0.78rem', background: 'var(--bg-secondary)', padding: '0.15rem 0.5rem', borderRadius: '12px', color: 'var(--text-muted)' },
  unreadBadge: { fontFamily: 'var(--font-mono)', fontSize: '0.72rem', background: 'rgba(0,200,100,0.12)', color: '#00C864', padding: '0.15rem 0.5rem', borderRadius: '12px' },
  smallBtn: { fontSize: '0.82rem', padding: '0.45rem 0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' },
  tableWrap: { overflowX: 'auto', border: '1px solid var(--border-subtle)', borderRadius: '10px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: 'var(--bg-secondary)' },
  th: { padding: '0.75rem 1rem', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap' },
  tr: { borderBottom: '1px solid var(--border-subtle)' },
  td: { padding: '0.85rem 1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', verticalAlign: 'middle' },
  actionBtn: { padding: '0.3rem 0.5rem', fontSize: '0.85rem' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' },
  modal: { background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '16px', width: '100%', maxWidth: 540, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' },
  modalHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-subtle)' },
  modalTitle: { fontFamily: 'var(--font-display)', fontWeight: 600 },
  closeBtn: { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '1.1rem', display: 'flex' },
  modalBody: { padding: '1.5rem' },
  modalFooter: { display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' },
  msgCard: { marginBottom: '0.75rem', padding: '1rem 1.25rem', cursor: 'default' },
  msgTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' },
  unreadDot: { width: 7, height: 7, borderRadius: '50%', background: 'var(--accent-cyan)', flexShrink: 0, boxShadow: '0 0 6px var(--accent-cyan)' },
  msgName: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.9rem' },
  msgEmail: { color: 'var(--text-muted)', fontSize: '0.8rem' },
  msgSubject: { fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-cyan)', marginTop: '2px' },
  msgDate: { fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', flexShrink: 0 },
  msgPreview: { color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.5 },
  viewGrid: { background: 'var(--bg-secondary)', borderRadius: '8px', padding: '1rem', marginBottom: '1rem' },
  msgBody: { color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.75, padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px', whiteSpace: 'pre-wrap' },
};

export default AdminDashboard;
