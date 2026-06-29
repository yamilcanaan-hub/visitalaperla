import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Camera } from 'lucide-react';

const CollapsibleGallery = ({ images }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const initialCount = 4;

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        <AnimatePresence mode="popLayout">
          {images.slice(0, isExpanded ? images.length : initialCount).map((src, i) => (
            <motion.div 
              key={src + i}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`${(i % 5 === 0 && !isExpanded) ? 'col-span-2 row-span-2' : 'col-span-1'} relative overflow-hidden rounded-[30px] aspect-square group cursor-pointer bg-gray-200 shadow-lg`}
            >
              <img loading="lazy" src={encodeURI(src)} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={`Galería ${i}`} />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <Camera className="text-white w-8 h-8" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white border border-[var(--color-luxury-primary)]/20 rounded-full text-[var(--color-luxury-dark)] font-serif font-black italic hover:bg-[var(--color-luxury-primary)] hover:text-white transition-all duration-500 shadow-xl overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3">
            {isExpanded ? (
              <><Minus size={20} /> Ver menos fotos</>
            ) : (
              <><Plus size={20} /> Explorar Galería Completa</>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-luxury-primary)] to-[var(--color-luxury-light)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </button>
      </div>
    </div>
  );
};

export default CollapsibleGallery;
