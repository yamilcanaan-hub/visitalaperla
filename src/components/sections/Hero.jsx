import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X, Play } from 'lucide-react';
import Button from '../ui/Button';

const Hero = ({ 
  title = "EL PORTAL DE LAS NUBES", 
  subtitle = "Descubre la majestuosidad del Pico de Orizaba y la calidez de nuestra gente.", 
  badge = "Bienvenidos a La Perla, Veracruz", 
  videoSrc = "/videos/videohero.mp4",
  bgElement,
  buttonColorClass = "btn-rainbow-blue btn-variant-dark",
  actionText = "Ver Destinos",
  onActionClick,
  centered = false,
  videoModalSrc, // Original local video prop
  youtubeVideoId, // New prop for YouTube embed
  className = "h-screen"
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // El video pesa mucho: se monta hasta que la página cargó para que no
  // compita con imágenes y CSS en la ruta crítica (mientras, se ve el póster).
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (document.readyState === 'complete') {
      setVideoReady(true);
      return;
    }
    const onLoad = () => setVideoReady(true);
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  const handleActionClick = (e) => {
    if (videoModalSrc || youtubeVideoId) {
      setIsModalOpen(true);
    } else if (onActionClick) {
      onActionClick(e);
    }
  };

  return (
    <section className={`relative ${className} flex items-center justify-start overflow-hidden w-full bg-black`}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        {bgElement ? (
          bgElement
        ) : videoSrc ? (
          videoReady ? (
            <video
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/Imagenes/portada.webp"
              className="w-full h-full object-cover scale-105"
            />
          ) : (
            <img
              src="/Imagenes/portada.webp"
              alt=""
              fetchPriority="high"
              className="w-full h-full object-cover scale-105"
            />
          )
        ) : null}
      </div>

      {/* Content strictly formatted based on centered prop */}
      <div className={`relative z-20 container mx-auto px-6 h-full flex flex-col justify-center ${centered ? 'text-center items-center' : 'text-left'}`}>
        <div className={centered ? "w-full lg:w-3/4" : "w-full lg:w-1/3"}>
          {badge && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block px-5 py-2 rounded-full glass-card text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] mb-6 backdrop-blur-md"
            >
              {badge}
            </motion.div>
          )}

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[10vw] sm:text-[6vw] font-sans font-black mb-6 leading-[0.9] tracking-tighter text-white uppercase drop-shadow-2xl"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-white text-lg sm:text-xl font-bold leading-relaxed mb-10 drop-shadow-md"
            >
              {subtitle}
            </motion.p>
          )}

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className={`flex flex-col sm:flex-row gap-6 ${centered ? 'justify-center' : 'items-start'}`}
          >
            <Button 
              size="lg" 
              onClick={handleActionClick}
              className={`px-10 py-5 font-black btn-animated-border shadow-xl ${buttonColorClass} flex items-center gap-3`}
            >
              {(videoModalSrc || youtubeVideoId) && <Play size={20} fill="currentColor" />}
              {actionText}
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`absolute bottom-10 z-20 ${centered ? 'left-1/2 -translate-x-1/2' : 'left-1/2 -translate-x-1/2 lg:left-20 lg:-translate-x-0'}`}
      >
        <ChevronDown className="w-8 h-8 text-white" />
      </motion.div>

      {/* Video Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
          >
             <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors"
                aria-label="Cerrar video promocional"
             >
                <X size={40} />
             </button>
             
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               className="w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10"
             >
                {youtubeVideoId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full object-cover"
                  ></iframe>
                ) : (
                  <video 
                    src={videoModalSrc} 
                    autoPlay 
                    controls 
                    className="w-full h-full object-cover"
                  />
                )}
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
