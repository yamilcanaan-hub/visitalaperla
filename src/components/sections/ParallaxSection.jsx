import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxSection = ({ image }) => {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section 
      ref={containerRef}
      className="relative h-[45vh] md:h-[60vh] w-full overflow-hidden"
    >
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[130%] -top-[15%]"
      >
        <img 
          src={image}
          decoding="async"
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center 30%' }}
          alt="Parallax background"
        />
        {/* Overlay sutil */}
        <div className="absolute inset-0 bg-brand-dark/5" />
      </motion.div>
    </section>
  );
};

export default ParallaxSection;
