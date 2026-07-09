import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const VideoItem = ({ item, isActive, palette }) => {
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
      {/* Base gradient to make text readable (REMOVED as per user request) */}
      
      {/* Text Content */}
      <div className="absolute left-4 md:left-8 bottom-4 md:bottom-8 z-10 flex flex-col justify-end items-start max-w-[90vw] md:max-w-2xl lg:max-w-3xl">
        <div
          style={{ backgroundColor: `color-mix(in srgb, var(--color-${palette}-primary) 40%, transparent)` }}
          className="backdrop-blur-md border border-white/20 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-2xl"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-sans font-bold text-white tracking-tight drop-shadow-xl mb-2 md:mb-3">
            {item.title}
          </h2>
          {item.subtitle && (
            <p className="text-white/90 font-medium text-base md:text-lg drop-shadow-lg">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const StickyVideoScroll = ({ items = [], palette = 'nature' }) => {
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
    <section ref={containerRef} style={{ height: containerHeight, backgroundColor: `var(--color-${palette}-dark)` }} className="relative">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div 
          animate={{ y: `-${activeIndex * 100}vh` }} 
          transition={{ 
            type: "spring", 
            stiffness: 120, 
            damping: 25,
            mass: 1
          }}
          className="flex flex-col h-max w-full will-change-transform"
        >
          {items.map((item, idx) => (
            <VideoItem 
              key={idx} 
              item={item} 
              isActive={idx === activeIndex}
              palette={palette}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StickyVideoScroll;
