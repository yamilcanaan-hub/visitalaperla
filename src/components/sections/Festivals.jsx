import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedGradientText } from '../ui/AnimatedGradientText';

const festivalsData = [
  {
    id: 'guadalupe',
    title: "12 de Diciembre",
    date: "12 de Diciembre",
    description: "Nuestra celebración más grande. Iniciamos con alegres desfiles matutinos, adornamos nuestra iglesia con millones de flores y culminamos con una fiesta patronal gigante por la noche, llena de música y devoción.",
    videoSrc: "/videos/Fiestas/12deDiciembre.mp4",
  },
  {
    id: 'diademuertos',
    title: "Identidad y Tradición",
    date: "1 y 2 de Noviembre",
    description: "Celebramos la memoria de nuestros seres queridos con un gran festival cultural. Disfruta del concurso de catrinas, espectaculares ofrendas monumentales, bailables folclóricos y el profundo respeto por nuestras raíces.",
    videoSrc: "/videos/Fiestas/identidadytradicion.mp4",
  },
  {
    id: 'independencia',
    title: "Fiestas Patrias",
    date: "15 y 16 de Septiembre",
    description: "Vivimos el orgullo de ser mexicanos. La noche del 15 se ilumina con el tradicional Grito de Independencia, música y antojitos. Al día siguiente, todo el pueblo participa en un mega desfile lleno de color y civismo.",
    videoSrc: "/videos/Fiestas/15deseptiembre.mp4",
  }
];

const Festivals = () => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section id="fiestas" className="py-32 bg-[#06457F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-white font-black uppercase tracking-[0.5em] text-xs mb-4 block">Tradición Viva</span>
          <h2 className="text-4xl md:text-5xl lg:text-8xl font-sans font-black text-white tracking-tighter leading-none mb-6 uppercase break-words">
            Nuestras <AnimatedGradientText colorFrom="#5379AE" colorTo="#A8C4EC" className="italic">Fiestas</AnimatedGradientText>
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto font-medium">
            El corazón de nuestra comunidad late con fuerza en cada celebración. Descubre la magia de nuestras tradiciones.
          </p>
        </div>

        {/* Accordion Menu */}
        <div className="max-w-5xl mx-auto flex flex-col gap-4">
          {festivalsData.map((festival) => {
            const isExpanded = expandedId === festival.id;

            return (
              <motion.div 
                key={festival.id}
                layout
                className={`bg-white/10 border border-white/10 rounded-3xl overflow-hidden transition-colors duration-500 transform-gpu ${isExpanded ? 'bg-white/20 border-[#A8C4EC]/50' : 'hover:bg-white/20'}`}
              >
                {/* Accordion Header (Clickable) */}
                <div 
                  className="p-6 lg:p-8 flex items-center justify-between cursor-pointer group"
                  onClick={() => setExpandedId(isExpanded ? null : festival.id)}
                >
                  <div className="flex-1 pr-4">
                    <span className="text-[#A8C4EC] font-bold tracking-widest uppercase text-xs block mb-2">{festival.date}</span>
                    <h3 className={`text-2xl lg:text-4xl font-sans font-black uppercase tracking-tighter transition-colors duration-300 ${isExpanded ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>
                      {festival.title}
                    </h3>
                  </div>
                  
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${isExpanded ? 'bg-[#A8C4EC] text-[#0474C4] rotate-180' : 'bg-white/10 text-white/50 group-hover:bg-white/20'}`}>
                    <ChevronDown className="w-6 h-6" />
                  </div>
                </div>

                {/* Accordion Body (Expanded Content) */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="p-6 lg:p-8 pt-0 border-t border-white/5 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start mt-6">
                        
                        {/* Video Section */}
                        <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden relative bg-black aspect-video shadow-2xl border border-white/10 group">
                          <video 
                            src={festival.videoSrc}
                            autoPlay 
                            muted 
                            loop 
                            playsInline
                            preload="none"
                            className="w-full h-full object-cover opacity-100 scale-105"
                          />
                        </div>

                        {/* Info Section */}
                        <div className="w-full lg:w-1/2 flex flex-col h-full justify-center py-4">
                          <p className="text-white/80 text-lg leading-relaxed mb-8 font-medium">
                            {festival.description}
                          </p>
                          
                          <button className="self-start inline-flex items-center gap-3 px-8 py-4 bg-[#0474C4] hover:bg-[#A8C4EC] text-white hover:text-[#0474C4] font-black uppercase tracking-widest text-xs transition-all duration-300 rounded-full shadow-xl">
                            Conocer Más 
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                        
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>
        
        {/* Botón de Despliegue para Fiestas */}
        <div className="mt-16 flex justify-center">
          <Link
            to="/fiestas"
            onClick={() => window.scrollTo(0, 0)}
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#0474C4] hover:bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-2xl cursor-pointer rounded-xl border border-white/20"
          >
            Descubre todas las fiestas
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Festivals;
