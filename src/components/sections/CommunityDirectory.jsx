import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { guides } from '../../data/guides';

const CommunityDirectory = () => {
  const [currentIndex, setCurrentIndex] = useState(1); // Start at index 1 to show left card
  
  const handleNext = () => {
    if (currentIndex < guides.length - 1) setCurrentIndex(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return (
    <section id="turismo-comunitario" className="py-32 px-4 bg-[#F5F0E8] overflow-hidden relative">
      <div className="max-w-7xl mx-auto mb-16 text-center px-4">
        <span className="text-brand-primary font-black uppercase tracking-[0.4em] text-xs mb-4 block">Apoyo Local Comunitario</span>
        <h2 className="text-5xl md:text-7xl font-sans font-black text-brand-dark tracking-tighter uppercase">
          Prestadores de <span className="text-brand-primary">Servicio</span>
        </h2>
        <p className="max-w-2xl mx-auto mt-6 text-brand-dark/70 font-medium text-sm md:text-base leading-relaxed">
          Nuestros prestadores de servicio son personas de la comunidad local, cuidadosamente aprobadas y capacitadas para ayudar a los visitantes y garantizar una experiencia segura e inolvidable.
        </p>
      </div>

      {/* 3D Coverflow Carousel Container */}
      <div className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center perspective-[1200px]">
        {guides.map((guide, index) => {
          const offset = index - currentIndex;
          const isCenter = offset === 0;
          const isLeft = offset < 0;
          const isRight = offset > 0;
          
          // Render only nearby cards for performance
          if (Math.abs(offset) > 2) return null;

          // Compute Coverflow Styles
          let x = "0%";
          let scale = 1;
          let zIndex = 10;
          let opacity = 1;

          if (isCenter) {
            x = "0%";
            scale = 1;
            zIndex = 20;
            opacity = 1;
          } else if (isLeft) {
            x = offset === -1 ? "-60%" : "-100%";
            scale = offset === -1 ? 0.8 : 0.6;
            zIndex = 10 + offset;
            opacity = offset === -1 ? 1 : 0;
          } else if (isRight) {
            x = offset === 1 ? "60%" : "100%";
            scale = offset === 1 ? 0.8 : 0.6;
            zIndex = 10 - offset;
            opacity = offset === 1 ? 1 : 0;
          }

          return (
            <motion.div
              key={index}
              className="absolute w-[80vw] md:w-[35vw] max-w-[500px] h-[50vh] md:h-[60vh] rounded-[32px] overflow-hidden shadow-2xl"
              style={{ cursor: isCenter ? 'grab' : 'pointer' }}
              whileTap={{ cursor: isCenter ? 'grabbing' : 'pointer' }}
              initial={false}
              animate={{
                x,
                scale,
                zIndex,
                opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 30,
                mass: 0.8
              }}
              drag={isCenter ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = offset.x;
                if (swipe < -50) {
                  handleNext();
                } else if (swipe > 50) {
                  handlePrev();
                }
              }}
              onClick={() => {
                if (offset === -1) handlePrev();
                if (offset === 1) handleNext();
              }}
            >
              <img 
                loading="lazy"
                decoding="async"
                draggable={false}
                src={guide.image} 
                alt={guide.name} 
                className="w-full h-full object-cover"
              />
              
              {/* Dark tint overlay for non-active cards to create depth */}
              <motion.div 
                className="absolute inset-0 bg-black/50 pointer-events-none"
                initial={false}
                animate={{ opacity: isCenter ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Minimalist Reference-style Text Overlay */}
              <motion.div 
                className="absolute bottom-6 left-6 right-6 flex items-end justify-between pointer-events-none"
                initial={false}
                animate={{ opacity: isCenter ? 1 : 0.7 }}
              >
                {/* Recuadro oscuro para asegurar la legibilidad sobre cualquier foto */}
                <div className="bg-[#011425]/70 backdrop-blur-sm rounded-2xl px-5 py-3 flex items-center gap-3 border border-white/10">
                  <div className="w-2 h-2 min-w-[8px] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                  <span className="text-white drop-shadow-md text-sm md:text-base font-sans font-medium line-clamp-1">
                    {guide.name} — {guide.role}
                  </span>
                </div>

                {/* Contact Button directly on the image */}
                <AnimatePresence>
                  {isCenter && (
                    <motion.a 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      href={guide.type === 'whatsapp' ? `https://wa.me/${guide.phone}` : guide.link}
                      target="_blank"
                      rel="noreferrer"
                      className="pointer-events-auto bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-black uppercase tracking-[0.1em] px-4 py-2 rounded-full hover:bg-white hover:text-brand-dark transition-colors shadow-lg transform-gpu"
                      onClick={(e) => e.stopPropagation()} // Prevent triggering the drag/click handler of the card
                    >
                      Contactar
                    </motion.a>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Active Card Description */}
      <div className="max-w-xl mx-auto mt-8 text-center h-20 relative flex items-start justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute flex flex-col items-center justify-center gap-5 w-full px-6"
          >
            <p className="text-brand-dark/80 text-sm md:text-base font-medium">
              "{guides[currentIndex].description}"
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

    </section>
  );
};

export default CommunityDirectory;
