import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../utils/api';
import PageLoader from './PageLoader';

const ProtectedRoute = ({ children }) => {
  const [status, setStatus] = useState('checking'); // 'checking' | 'ok' | 'denied'

  useEffect(() => {
    const token = localStorage.getItem('portfolio-admin-token');
    if (!token) { setStatus('denied'); return; }

    authAPI.verify()
      .then(() => setStatus('ok'))
      .catch(() => { localStorage.removeItem('portfolio-admin-token'); setStatus('denied'); });
  }, []);

  if (status === 'checking') return <PageLoader />;
  if (status === 'denied')  return <Navigate to="/admin/login" replace />;
  return children;
};

export default ProtectedRoute;
