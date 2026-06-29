import React, { useEffect, useRef, useState } from 'react';
import { MousePointerClick, Move, Maximize2, Lock } from 'lucide-react';

const Panorama360 = ({ imagePath, title, height = "100vh", placeholderPath }) => {
  const viewerRef = useRef(null);
  const containerId = useRef(`panorama-${Math.random().toString(36).substr(2, 9)}`).current;
  const [isActive, setIsActive] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar scripts de Pannellum dinámicamente al activar la experiencia 360
  useEffect(() => {
    if (!isActive) return;

    if (!window.pannellum) {
      const linkId = 'pannellum-css';
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css';
        document.head.appendChild(link);
      }

      const scriptId = 'pannellum-js';
      if (!document.getElementById(scriptId)) {
        const script = document.createElement('script');
        script.id = scriptId;
        script.type = 'text/javascript';
        script.src = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js';
        script.async = true;
        document.head.appendChild(script);
      }
    }
  }, [isActive]);

  useEffect(() => {
    if (!isActive) {
      if (viewerRef.current) {
        try { viewerRef.current.destroy(); } catch (e) {}
        viewerRef.current = null;
      }
      setIsLoaded(false);
      return;
    }

    let viewer = null;
    let attempts = 0;

    const initViewer = () => {
      if (window.pannellum) {
        try {
          if (viewer) viewer.destroy();

          viewer = window.pannellum.viewer(containerId, {
            type: "equirectangular",
            panorama: imagePath,
            autoLoad: true,
            title: title,
            author: "Visita La Perla",
            autoRotate: -2,
            autoRotateInactivityDelay: 2000,
            showControls: false,
            mouseZoom: true,
            draggable: true,
            showZoomCtrl: false,
            keyboardZoom: true,
            loadingNotice: false
          });
          
          viewer.on('load', () => setIsLoaded(true));
          viewerRef.current = viewer;
        } catch (e) {
          console.error("Error al inicializar Pannellum:", e);
        }
      } else if (attempts < 20) {
        attempts++;
        setTimeout(initViewer, 500);
      }
    };

    initViewer();

    return () => {
      if (viewer) {
        try { viewer.destroy(); } catch (e) {}
      }
    };
  }, [imagePath, containerId, title, isActive]);

  return (
    <div className="relative w-full overflow-hidden bg-[var(--color-blue-dark)]" style={{ height }}>
      {/* Background Placeholder prior to activation or during load */}
      {!isLoaded && placeholderPath && (
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center filter blur-[2px] scale-105 transition-opacity duration-1000"
          style={{ backgroundImage: `url('${placeholderPath}')` }}
        />
      )}

      {/* Contenedor del Panorama */}
      <div 
        id={containerId} 
        style={{ width: '100%', height: '100%', pointerEvents: isActive ? 'auto' : 'none' }}
        className={`z-10 transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Overlay de Activación */}
      {!isActive && (
        <div 
          onClick={() => setIsActive(true)}
          className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer group bg-black/30 hover:bg-black/45 transition-all duration-700"
        >
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[30px] text-center transform group-hover:scale-105 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <div className="w-14 h-14 bg-[var(--color-blue-light)] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[var(--color-blue-light)]/20">
               <Maximize2 className="w-6 h-6 text-[var(--color-blue-dark)] animate-pulse" />
            </div>
            <h3 className="text-white text-lg font-serif font-black uppercase tracking-tighter mb-1 leading-none">Explorar Entorno 360°</h3>
            <p className="text-white/60 text-[9px] font-black uppercase tracking-[0.3em]">Hacer clic para activar controles</p>
          </div>
        </div>
      )}

      {/* Botón para REGRESAR (Desactivar controles) */}
      {isActive && (
        <button 
          onClick={() => setIsActive(false)}
          className="absolute top-10 right-10 z-30 px-6 py-3 bg-brand-400 text-slate-950 rounded-full font-black uppercase tracking-widest text-[10px] flex items-center gap-3 hover:scale-110 transition-transform shadow-2xl"
        >
           <Lock className="w-3 h-3" /> Regresar al Scroll
        </button>
      )}

      {/* UI de Información */}
      <div className="absolute top-10 left-10 z-20 pointer-events-none">
        <div className="flex flex-col items-start gap-2">
           <span className="px-4 py-1.5 bg-[var(--color-blue-light)] text-[var(--color-blue-dark)] text-[9px] font-bold uppercase tracking-[3px] rounded-full shadow-lg">
              360° EXPERIENCE
           </span>
           <h4 className="text-white text-4xl lg:text-5xl font-serif font-black uppercase tracking-tighter drop-shadow-2xl">
              {title}
           </h4>
        </div>
      </div>

      {/* Guía de control */}
      {isActive && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center gap-4 text-white animate-fade-in shadow-2xl">
           <Move className="w-4 h-4 text-[var(--color-blue-light)]" />
           <span className="text-[10px] font-black uppercase tracking-widest text-[var(--color-blue-light)]">Arrastra para navegar · Scroll para Zoom</span>
        </div>
      )}

      {/* Cargador Custom */}
      {isActive && !isLoaded && (
        <div className="absolute inset-0 bg-black/45 backdrop-blur-sm flex items-center justify-center z-30">
           <div className="text-center">
              <div className="w-12 h-12 border-2 border-[var(--color-blue-light)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-[var(--color-blue-light)] font-bold uppercase tracking-[4px] text-[10px] animate-pulse">Invocando el paisaje...</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default Panorama360;
