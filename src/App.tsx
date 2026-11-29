import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Eagerly load Home for instant first paint; lazy-load secondary routes & heavy GIS visors
import Home from './pages/Home';
const Nosotros = lazy(() => import('./pages/Nosotros'));
const Areas = lazy(() => import('./pages/Areas'));
const Tutoriales = lazy(() => import('./pages/Tutoriales'));
const Cuentas = lazy(() => import('./pages/Cuentas'));
const Informe = lazy(() => import('./pages/Informe'));
const InformeFinal = lazy(() => import('./pages/InformeFinal'));
const Contacto = lazy(() => import('./pages/Contacto'));
const Sigaru = lazy(() => import('./pages/Sigaru'));
const Cartografia = lazy(() => import('./pages/Cartografia'));
const Normativa = lazy(() => import('./pages/Normativa'));
const Taxonomia = lazy(() => import('./pages/Taxonomia'));
const Pedidos = lazy(() => import('./pages/Pedidos'));

// Helper to scroll to top on route change
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });
  }, [pathname]);

  return null;
};

const PageLoader: React.FC = () => (
  <div
    className="route-loader"
    role="status"
    aria-live="polite"
    style={{
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '14px',
      color: '#0b251c',
      padding: '3rem 1rem',
    }}
  >
    <div className="route-loader-ring" aria-hidden="true" />
    <span style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.01em' }}>
      Cargando módulo TCU-102A…
    </span>
  </div>
);

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main className="app-main-content" style={{ flex: 1, paddingTop: 'var(--navbar-height, 76px)' }}>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/nosotros" element={<Nosotros />} />
              <Route path="/areas" element={<Areas />} />
              <Route path="/tutoriales" element={<Tutoriales />} />
              <Route path="/cuentas" element={<Cuentas />} />
              <Route path="/informe" element={<Informe />} />
              <Route path="/informe-final" element={<InformeFinal />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/sigaru" element={<Sigaru />} />
              <Route path="/cartografia" element={<Cartografia />} />
              <Route path="/normativa" element={<Normativa />} />
              <Route path="/taxonomia" element={<Taxonomia />} />
              <Route path="/pedidos" element={<Pedidos />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
