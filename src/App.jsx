import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

// Layout
import Navbar from './components/sections/Navbar';
import Footer from './components/sections/Footer';

// UI
import SmoothScroll from './components/ui/SmoothScroll';

import Home from './pages/Home';

// Pages con Lazy Loading
const CaminoDeGuadalupe = lazy(() => import('./pages/CaminoDeGuadalupe'));
const VillasPico = lazy(() => import('./pages/VillasPico'));
const CascadasParaiso = lazy(() => import('./pages/CascadasParaiso'));
const VillasPuertaDelCielo = lazy(() => import('./pages/VillasPuertaDelCielo'));
const Experiencias = lazy(() => import('./pages/Experiencias'));
const Gastronomia = lazy(() => import('./pages/Gastronomia'));
const Fiestas = lazy(() => import('./pages/Fiestas'));
const CabanasElLince = lazy(() => import('./pages/CabanasElLince'));
const VillasEcoVolcan = lazy(() => import('./pages/VillasEcoVolcan'));
const CentroMisionero = lazy(() => import('./pages/CentroMisionero'));
const NotFound = lazy(() => import('./pages/NotFound'));
// Componente para resetear el scroll al cambiar de página
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <SmoothScroll>
        <ScrollToTop />
        <Navbar />
        <AnimatePresence mode="wait">
          <Suspense fallback={
            <div className="h-screen w-full flex items-center justify-center bg-blue-dark">
              <div className="text-white font-black animate-pulse">CARGANDO...</div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/camino-de-guadalupe" element={<CaminoDeGuadalupe />} />
              <Route path="/villas-pico" element={<VillasPico />} />
              <Route path="/cascadas-el-paraiso" element={<CascadasParaiso />} />
              <Route path="/villas-puerta-del-cielo" element={<VillasPuertaDelCielo />} />
              <Route path="/cabanas-el-lince" element={<CabanasElLince />} />
              <Route path="/villas-eco-volcan" element={<VillasEcoVolcan />} />
              <Route path="/centro-misionero" element={<CentroMisionero />} />
              <Route path="/experiencias" element={<Experiencias />} />
              <Route path="/gastronomia" element={<Gastronomia />} />
              <Route path="/fiestas" element={<Fiestas />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </SmoothScroll>
      <Analytics />
      <SpeedInsights />
    </Router>
  );
}

export default App;
