import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const VideoItem = ({ item, isActive }) => {
  const videoRef = useRef(null);

  // Auto-play / pause based on visibility
  useEffect(() => {
    if (isActive) {
      videoRef.current?.play().catch(() => {});
    } else {
      videoRef.current?.pause();
    }
  }, [isActive]);

  return (
    <div className="relative w-screen h-screen flex-shrink-0 snap-center overflow-hidden">
      <video 
        ref={videoRef}
        src={item.src} 
        poster={item.poster}
        muted 
        loop 
        playsInline 
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Base gradient to make text readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col justify-end items-start p-8 md:p-16 lg:p-24 text-left w-full">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-sans font-bold text-white tracking-tight drop-shadow-xl mb-4">
          {item.title}
        </h2>
        {item.subtitle && (
          <p className="text-white/90 font-medium text-lg md:text-xl drop-shadow-lg max-w-2xl">
            {item.subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

const StickyVideoScroll = ({ items = [] }) => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate container height based on number of items.
  // We give 140vh per item to reduce sensitivity slightly without making it tedious. 
  // If we have 3 items, container is 420vh.
  const containerHeight = `${items.length * 140}vh`;

  // Determine which video should be active based on vertical scroll sections.
  // Using a stepped approach instead of linear mapping.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // If there are 3 items, the bounds are 0-0.33, 0.33-0.66, 0.66-1.0
    let newIndex = Math.floor(latest * items.length);
    if (newIndex >= items.length) newIndex = items.length - 1; // cap at max index
    
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  });

  return (
    <section ref={containerRef} style={{ height: containerHeight }} className="relative bg-[#0A0A0A]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div 
          animate={{ x: `-${activeIndex * 100}vw` }} 
          transition={{ 
            type: "spring", 
            stiffness: 120, 
            damping: 25,
            mass: 1
          }}
          className="flex h-full w-max will-change-transform"
        >
          {items.map((item, idx) => (
            <VideoItem 
              key={idx} 
              item={item} 
              isActive={idx === activeIndex}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StickyVideoScroll;
