import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PageLoader from './components/PageLoader';
import ProtectedRoute from './components/ProtectedRoute';

// ── Lazy-loaded pages ─────────────────────────────────────────
const Home           = lazy(() => import('./pages/Home'));
const About          = lazy(() => import('./pages/About'));
const Skills         = lazy(() => import('./pages/Skills'));
const Projects       = lazy(() => import('./pages/Projects'));
const Certifications = lazy(() => import('./pages/Certifications'));
const Achievements   = lazy(() => import('./pages/Achievements'));
const Resume         = lazy(() => import('./pages/Resume'));
const Contact        = lazy(() => import('./pages/Contact'));
const AdminLogin     = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const App = () => {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Navbar />
        <main>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/"               element={<Home />} />
              <Route path="/about"          element={<About />} />
              <Route path="/skills"         element={<Skills />} />
              <Route path="/projects"       element={<Projects />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/achievements"   element={<Achievements />} />
              <Route path="/resume"         element={<Resume />} />
              <Route path="/contact"        element={<Contact />} />
              <Route path="/admin/login"    element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />

        {/* Toast notifications */}
        <ToastContainer
          position="top-right"
          autoClose={3500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="dark"
          toastStyle={{
            background: '#131D35',
            border: '1px solid rgba(0,212,255,0.2)',
            color: '#E8F4FD',
            fontFamily: "'Inter', sans-serif",
          }}
        />
      </Router>
    </ThemeProvider>
  );
};

export default App;
