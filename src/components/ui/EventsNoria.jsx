import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';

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



  const zIndex = useTransform(d, (val) => {
    const absD = Math.abs(val);
    return 100 - Math.floor(absD);
  });

  return (
    <motion.div
      className="absolute top-10 md:top-20 left-1/2 -ml-[135px] md:-ml-[250px] w-[270px] h-[320px] md:w-[500px] md:h-[500px] rounded-[30px] md:rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] origin-center isolate transform-gpu"
      style={{ x, y, rotateZ, zIndex, opacity, willChange: "transform" }}
    >
      {/* Photo Side Only */}
      <motion.div className="absolute inset-0">
        <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="w-full h-full object-cover pointer-events-none" />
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
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(dragX, "change", (latest) => {
    if (items.length === 0) return;
    const centerIndex = Math.round(-latest / dims.cardWidth);
    setActiveIndex(wrap(centerIndex, items.length));
  });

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
        className="w-full relative h-[500px] md:h-[750px] overflow-hidden cursor-none select-none"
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

      {/* Independent Info Box Below Noria */}
      <div className="w-full relative -mt-[120px] md:-mt-[150px] z-[50] flex flex-col items-center justify-start pointer-events-none mb-10">
        <div className="w-[220px] md:w-[320px] h-[150px] md:h-[180px] bg-white rounded-[30px] md:rounded-[40px] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-center flex flex-col items-center justify-center pointer-events-auto border border-gray-100">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center w-full h-full"
            >
              <h3 className="text-lg md:text-2xl font-sans font-black uppercase tracking-tighter leading-none mb-2 text-slate-900">
                {items[activeIndex]?.title}
              </h3>
              <p className="text-slate-600 font-medium text-[10px] md:text-xs leading-relaxed mb-4 mx-auto">
                {items[activeIndex]?.desc}
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' }); }} 
                className="mt-auto px-6 py-2 rounded-full font-bold uppercase tracking-wider transition-transform hover:scale-105 shadow-md text-white text-[10px] md:text-xs"
                style={{ backgroundColor: `var(--color-${palette}-primary)` }}
              >
                {items[activeIndex]?.buttonText || "Reservar"}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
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
