import React from 'react';
import { FiCode } from 'react-icons/fi';

const PageLoader = () => (
  <div className="page-loader">
    <div style={{ textAlign: 'center' }}>
      <FiCode style={{ fontSize: '2.5rem', color: 'var(--accent-cyan)', marginBottom: '1rem' }} />
      <div className="spinner" style={{ margin: '0 auto' }} />
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        color: 'var(--text-muted)',
        marginTop: '1rem',
        letterSpacing: '0.1em',
      }}>
        loading...
      </p>
    </div>
  </div>
);

export default PageLoader;
