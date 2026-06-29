import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EditorialVideoSplit = ({ items = [] }) => {
  const [activeItem, setActiveItem] = useState(items[0]);

  if (!items || items.length === 0) return null;

  return (
    <section className="py-24 bg-black overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column (Featured Master Video) - Takes 7 cols on lg */}
          <div className="lg:col-span-7 relative h-[500px] lg:h-[700px] rounded-[40px] overflow-hidden shadow-2xl bg-[#0a0a0a]">
            <AnimatePresence>
              <motion.div
                key={activeItem.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <video 
                  autoPlay
                  src={activeItem.src} 
                  poster={activeItem.poster}
                  muted 
                  loop 
                  playsInline 
                  className="w-full h-full object-cover"
                />
                
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12 z-10 w-full max-w-4xl">
                  {activeItem.subtitle && (
                    <span className="text-white/80 font-bold mb-3 tracking-widest uppercase text-sm drop-shadow-md">
                      {activeItem.subtitle}
                    </span>
                  )}
                  <h3 className="text-4xl md:text-5xl lg:text-7xl font-sans font-black text-white uppercase tracking-tighter leading-none mb-4 drop-shadow-xl">
                    {activeItem.title}
                  </h3>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column (List) - Takes 5 cols on lg */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex flex-col border-t border-white/10">
              {items.map((item) => {
                const isActive = activeItem.title === item.title;
                
                return (
                  <div 
                    key={item.title}
                    onMouseEnter={() => setActiveItem(item)}
                    onClick={() => setActiveItem(item)}
                    className={`flex items-center gap-4 lg:gap-6 py-6 border-b border-white/10 cursor-pointer transition-all duration-300 group ${isActive ? 'bg-white/5 px-4 rounded-xl lg:translate-x-2' : 'hover:bg-white/5 hover:translate-x-1 hover:px-2 rounded-xl'}`}
                  >
                    {/* Thumbnail */}
                    <div className="w-24 h-16 md:w-32 md:h-24 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg relative bg-black/50">
                      <img 
                        loading="lazy" 
                        src={item.poster} 
                        alt={item.title} 
                        className={`w-full h-full object-cover transition-transform duration-700 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}
                      />
                      <div className={`absolute inset-0 transition-colors duration-300 ${isActive ? 'bg-transparent' : 'bg-black/60 group-hover:bg-transparent'}`} />
                    </div>
                    
                    {/* List Content */}
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${isActive ? 'text-white' : 'text-white/40'}`}>
                          0{items.indexOf(item) + 1}
                        </span>
                      </div>
                      <h4 className="text-lg md:text-2xl font-sans font-black text-white uppercase tracking-tight mb-2">
                        {item.title}
                      </h4>
                      <p className={`text-sm md:text-base font-medium transition-colors duration-300 line-clamp-2 ${isActive ? 'text-white/90' : 'text-white/50 group-hover:text-white/70'}`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EditorialVideoSplit;
