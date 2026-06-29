import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedGradientText } from './AnimatedGradientText';

const VirginsCarousel = () => {
  const virginsData = [
    { name: "Nuestra Señora de la Esperanza", location: "La Perla", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe1.jpg" },
    { name: "Virgen de San Juan de los Lagos", location: "Macuilacatl", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe2.jpg" },
    { name: "Virgen de Zapopan", location: "San Martín", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe3.jpg" },
    { name: "Virgen del Rosario", location: "Metlac", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe4.jpg" },
    { name: "Virgen de la Soledad", location: "Cruz Grande / La Ciénega", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe5.jpg" },
    { name: "Nuestra Señora de Juquila", location: "Cuchilla / Chilapa", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe7.jpg" },
    { name: "Virgen de la Asunción", location: "Las Trincheras", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe8.jpg" },
    { name: "Virgen de la Salud", location: "Rancho Nuevo", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe9.jpg" },
    { name: "Virgen de la Candelaria", location: "El Minero", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe10.jpg" },
    { name: "Nuestra Señora de Izamal", location: "Potrero Nuevo", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe11.jpg" },
    { name: "Virgen de la Caridad", location: "La Mata", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe12.jpg" },
    { name: "Nuestra Señora del Carmen", location: "Tuzantla", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe13.jpg" },
    { name: "Virgen de los Remedios", location: "Xometla", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe1.jpg" },
    { name: "Nuestra Señora de la Luz", location: "Rancho Viejo", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe2.jpg" },
    { name: "Virgen de la Paz", location: "Zacatlapa", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe3.jpg" },
    { name: "Nuestra Señora de los Dolores", location: "La Concordia", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe4.jpg" },
    { name: "Virgen de Guadalupe", location: "Jardín de Guadalupe", image: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe5.jpg" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const [scrollDir, setScrollDir] = useState(0);

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % virginsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + virginsData.length) % virginsData.length);
  };

  const getOffset = (index) => {
    let diff = index - currentIndex;
    const half = Math.floor(virginsData.length / 2);
    if (diff > half) diff -= virginsData.length;
    if (diff < -half) diff += virginsData.length;
    return diff;
  };

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const ratio = x / width;
    
    // Si el cursor está en el 30% izquierdo o 30% derecho, activamos el auto-pase
    if (ratio > 0.70) setScrollDir(1);
    else if (ratio < 0.30) setScrollDir(-1);
    else setScrollDir(0);
  };

  useEffect(() => {
    if (scrollDir === 0) return;
    const interval = setInterval(() => {
      if (scrollDir === 1) handleNext();
      else if (scrollDir === -1) handlePrev();
    }, 1200); // velocidad del pase automático
    return () => clearInterval(interval);
  }, [scrollDir]);

  return (
    <section className="py-24 px-4 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto mb-16 text-center px-4">
        <span className="text-[var(--color-nature-primary)] font-black uppercase tracking-[0.4em] text-xs mb-4 block">Conoce las 17 Vírgenes</span>
        <h2 className="text-5xl md:text-7xl font-sans font-black text-[var(--color-nature-primary)] tracking-tighter uppercase italic">
          Ruta de <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Vírgenes</AnimatedGradientText>
        </h2>
        <p className="max-w-2xl mx-auto mt-6 text-slate-600 font-medium text-sm md:text-base leading-relaxed">
          En cada una de las 17 plazas encontrarás una representación de la Virgen distinta. Acompaña a los peregrinos y descúbrelas todas en tu camino, dejándote guiar por la fe en medio de la montaña.
        </p>
      </div>

      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setScrollDir(0)}
        className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center perspective-[1200px]"
      >
        {virginsData.map((virgin, index) => {
          const offset = getOffset(index);
          const isCenter = offset === 0;
          const isLeft = offset < 0;
          const isRight = offset > 0;
          
          if (Math.abs(offset) > 2) return null;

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
                if (swipe < -50) handleNext();
                else if (swipe > 50) handlePrev();
              }}
              onClick={() => {
                if (offset === -1) handlePrev();
                if (offset === 1) handleNext();
              }}
            >
              <img 
                draggable={false}
                src={encodeURI(virgin.image)} 
                alt={virgin.name} 
                className="w-full h-full object-cover"
              />
              
              <motion.div 
                className="absolute inset-0 bg-black/50 pointer-events-none"
                initial={false}
                animate={{ opacity: isCenter ? 0 : 1 }}
                transition={{ duration: 0.4 }}
              />

              <motion.div 
                className="absolute bottom-6 left-6 right-6 flex items-end justify-between pointer-events-none"
                initial={false}
                animate={{ opacity: isCenter ? 1 : 0.7 }}
              >
                <div className="bg-[#0B636C]/[0.65] backdrop-blur-sm rounded-2xl px-5 py-3 flex items-center gap-3 border border-white/10 max-w-full">
                  <div className="w-2 h-2 min-w-[8px] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                  <span className="text-white drop-shadow-md text-xs md:text-sm font-sans font-bold uppercase truncate">
                    {virgin.name} — {virgin.location}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default VirginsCarousel;
