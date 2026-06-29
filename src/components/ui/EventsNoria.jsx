import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

// Math helper to ensure positive modulo even for negative numbers
const wrap = (val, max) => ((val % max) + max) % max;

const Card = ({ item, index, dragX, cardWidth, radius, totalWidth, palette }) => {
  // Calculate the relative linear distance of THIS card from the center of the screen
  const getDiff = (v) => {
    const centerPos = -v;
    const cardBasePos = index * cardWidth;
    let diff = wrap(cardBasePos - centerPos, totalWidth);
    if (diff > totalWidth / 2) diff -= totalWidth;
    return diff;
  };

  const d = useTransform(dragX, v => getDiff(v));
  const theta = useTransform(d, val => val / radius);

  const x = useTransform(dragX, (v) => {
    const currentD = getDiff(v);
    const t = currentD / radius;
    const x_arc = radius * Math.sin(t);
    return x_arc - v; 
  });

  const y = useTransform(theta, t => radius * (1 - Math.cos(t)));
  const rotateZ = useTransform(theta, t => t * (180 / Math.PI));

  // Opacity: ONLY SHOW 3 CARDS AT A TIME, invisible when pushed to the back
  const opacity = useTransform(d, (val) => {
    const absD = Math.abs(val);
    if (absD > cardWidth * 1.5) return 0;
    if (absD > cardWidth) return 1 - ((absD - cardWidth) / (cardWidth * 0.5));
    return 1;
  });

  const textOpacity = useTransform(d, (val) => {
    const absD = Math.abs(val);
    if (absD > cardWidth * 0.5) return 0;
    return 1 - (absD / (cardWidth * 0.5));
  });

  const imageOpacity = useTransform(d, (val) => {
    const absD = Math.abs(val);
    if (absD > cardWidth * 0.5) return 1;
    return (absD / (cardWidth * 0.5));
  });

  const zIndex = useTransform(d, (val) => {
    const absD = Math.abs(val);
    return 100 - Math.floor(absD);
  });

  return (
    <motion.div
      className="absolute top-10 md:top-20 left-1/2 -ml-[135px] md:-ml-[250px] w-[270px] h-[400px] md:w-[500px] md:h-[650px] rounded-[30px] md:rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] origin-center"
      style={{ x, y, rotateZ, zIndex, opacity }}
    >
      {/* Photo Side */}
      <motion.div className="absolute inset-0" style={{ opacity: imageOpacity }}>
        <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="w-full h-full object-cover pointer-events-none" />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      </motion.div>

      {/* Text Side (using Pico dark) */}
      <motion.div 
        className="absolute inset-0  flex flex-col justify-center p-6 md:p-14"
        style={{ opacity: textOpacity, backgroundColor: `var(--color-${palette}-dark)` }}
      >
        <div className="flex-1 flex flex-col justify-center text-center">
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-sans font-black text-white uppercase tracking-tighter leading-none mb-6">
            {item.title}
          </h3>
          <p className="text-white/80 font-medium text-sm md:text-xl leading-relaxed mb-10">
            {item.desc}
          </p>
          <div>
             <button onClick={(e) => { e.stopPropagation(); document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' }); }} className="pointer-events-auto px-8 py-3 rounded-full  font-bold uppercase tracking-wider transition-colors shadow-2xl">
               Cotizar Evento
             </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const EventsNoria = ({ items = [], palette = 'pico' }) => {
  const dragX = useMotionValue(0);

  const [dims, setDims] = useState({ cardWidth: 650, radius: 1800 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateDimensions = () => {
      if (window.innerWidth < 768) {
        setDims({ cardWidth: 220, radius: 800 });
      } else {
        setDims({ cardWidth: 650, radius: 1800 });
      }
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  if (!items || items.length === 0) return null;

  const totalWidth = items.length * dims.cardWidth;

  useEffect(() => {
    const updateMouse = (e) => {
      if (isHovering) {
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, [isHovering]);

  return (
    <div className="relative w-full">
      <div 
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => { setIsHovering(false); setIsDragging(false); }}
        className="w-full relative h-[650px] md:h-[950px] overflow-hidden cursor-none select-none"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: -100000, right: 100000 }}
          style={{ x: dragX }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          dragSnapToOrigin={false}
          dragTransition={{
            power: 0.2,
            timeConstant: 250,
            modifyTarget: target => {
               return Math.round(target / dims.cardWidth) * dims.cardWidth;
            }
          }}
          className="absolute inset-0 w-full h-full z-40 bg-transparent"
        >
          {items.map((item, i) => (
            <Card 
              key={`${dims.cardWidth}-${i}`} 
              item={item} 
              index={i} 
              dragX={dragX} 
              cardWidth={dims.cardWidth}
              radius={dims.radius}
              totalWidth={totalWidth}
              palette={palette}
            />
          ))}
        </motion.div>
      </div>

      {isHovering && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isDragging ? 0.9 : 1, opacity: 1 }}
          className="fixed top-0 left-0 w-20 h-20 md:w-24 md:h-24  rounded-full flex items-center justify-center font-black uppercase tracking-widest text-[10px] md:text-xs pointer-events-none z-[100] shadow-2xl transition-colors duration-300"
          style={{
            x: mousePos.x - 48,
            y: mousePos.y - 48,
            backgroundColor: isDragging ? `var(--color-${palette}-bone)` : `var(--color-${palette}-primary)`, color: `var(--color-${palette}-dark)`
          }}
        >
          {isDragging ? 'Gira' : 'Arrastra'}
        </motion.div>
      )}
    </div>
  );
};

export default EventsNoria;
