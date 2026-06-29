import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const CinemaGallery = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => (prevIndex + newDirection + images.length) % images.length);
  };

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] bg-black overflow-hidden group">
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={currentIndex}
          src={encodeURI(images[currentIndex])}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
            scale: { duration: 0.8 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
          className="absolute w-full h-full object-cover cursor-grab active:cursor-grabbing"
        />
      </AnimatePresence>

      {/* Overlay Gradientes */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none" />
      
      {/* Información de la Foto */}
      <div className="absolute bottom-10 left-10 z-20">
        <span className="text-white/50 font-black text-xs uppercase tracking-[0.5em] mb-2 block">Galería Exclusiva</span>
        <h4 className="text-white text-2xl font-serif italic">Explora los detalles del paraíso</h4>
      </div>

      {/* Contador */}
      <div className="absolute bottom-10 right-10 z-20 flex items-center gap-4">
        <div className="h-[1px] w-20 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="absolute h-full bg-[var(--color-luxury-primary)]"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / images.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className="text-white font-mono text-sm tracking-widest">
          {currentIndex + 1} / {images.length}
        </span>
      </div>

      {/* Flechas de Navegación */}
      <button 
        onClick={() => paginate(-1)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full border border-white/10 bg-black/20 text-white hover:bg-[var(--color-luxury-primary)] hover:border-[var(--color-luxury-primary)] transition-all duration-500 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronLeft size={24} />
      </button>

      <button 
        onClick={() => paginate(1)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full border border-white/10 bg-black/20 text-white hover:bg-[var(--color-luxury-primary)] hover:border-[var(--color-luxury-primary)] transition-all duration-500 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
      >
        <ChevronRight size={24} />
      </button>

    </div>
  );
};

export default CinemaGallery;
