import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { attractions } from '../../data/attractions';

const Attractions = () => {
  const [activeId, setActiveId] = useState(attractions[0].id);

  return (
    <section id="destinos" className="w-full bg-[#F5F0E8] overflow-hidden py-32">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <span className="text-brand-primary/60 font-black uppercase tracking-[0.5em] text-xs mb-4 block">Explora lo increíble</span>
        <h2 className="text-[2.6rem] sm:text-6xl lg:text-8xl font-sans font-black text-brand-dark tracking-tighter leading-none mb-8 uppercase">
          Destinos <span className="text-brand-primary italic">Turísticos</span>
        </h2>
        <div className="w-20 h-1 bg-brand-primary mx-auto mb-16" />
      </div>
      
      <div className="flex flex-col lg:flex-row w-full h-[100vh] lg:h-[85vh] lg:px-6">
        {attractions.map((attraction, index) => (
          <motion.div
            key={attraction.id}
            layout
            onMouseEnter={() => setActiveId(attraction.id)}
            onClick={() => setActiveId(attraction.id)}
            className={`relative cursor-pointer overflow-hidden lg:rounded-3xl ${
              activeId === attraction.id 
                ? 'flex-[6] z-10 mx-0 shadow-2xl' 
                : 'flex-1 hover:flex-[1.2] lg:mx-1'
            }`}
            transition={{ type: "spring", stiffness: 140, damping: 20 }}
          >
            <motion.img
              src={attraction.image}
              alt={`${attraction.title} — ${attraction.description}`}
              decoding="async"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transform-gpu will-change-[transform,filter]"
              animate={{ 
                scale: activeId === attraction.id ? 1.03 : 1.08,
                filter: activeId === attraction.id ? 'brightness(1) contrast(1)' : 'brightness(0.65)'
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            
            {/* Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent transition-opacity duration-500 ${
              activeId === attraction.id ? 'opacity-100' : 'opacity-0'
            }`} />


            <div className="absolute inset-0 p-8 lg:p-16 flex flex-col justify-end">
              <AnimatePresence>
                {activeId === attraction.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="max-w-xl"
                  >
                    <span className="inline-block text-white/80 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                      {attraction.tag}
                    </span>
                    
                    <h3 className="font-sans font-black text-white text-4xl md:text-5xl lg:text-7xl mb-6 leading-tight tracking-tighter uppercase break-words">
                      {attraction.title}
                    </h3>

                    <p className="text-white/90 text-lg mb-10 font-medium leading-relaxed max-w-md">
                      {attraction.description}
                    </p>
                    
                    <Link 
                      to={attraction.link} 
                      className="inline-flex items-center gap-4 px-8 py-4 bg-white text-brand-primary font-black uppercase tracking-widest text-[11px] hover:bg-brand-primary hover:text-white transition-all duration-300 rounded-full shadow-lg"
                    >
                      Ver Destino 
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Attractions;
