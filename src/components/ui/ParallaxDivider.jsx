import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const ParallaxDivider = ({ image, children }) => {
  const containerRef = useRef(null);
  
  // Track scroll progress while the element is on screen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth, GPU-accelerated vertical parallax translation
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const smoothY = useSpring(y, { stiffness: 80, damping: 25, mass: 0.5 });

  return (
    <div 
      ref={containerRef} 
      className="h-[50vh] md:h-[70vh] w-full relative overflow-hidden bg-slate-950"
    >
      <motion.div 
        style={{ y: smoothY }}
        className="absolute -top-[15%] left-0 right-0 h-[130%] w-full will-change-transform"
      >
        <img 
          src={image} 
          className="w-full h-full object-cover select-none pointer-events-none" 
          alt="Dividendo Parallax" 
          loading="lazy"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/25 z-10" />
      {children && (
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          {children}
        </div>
      )}
    </div>
  );
};

export default ParallaxDivider;
