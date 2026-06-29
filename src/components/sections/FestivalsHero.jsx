import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FestivalsHero = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start animating as soon as the top of the container hits the top of the viewport
    offset: ["start start", "end end"]
  });

  // Final Text: Appears from the background
  // Fades in smoothly via opacity (transparency) as requested
  // Using 0.001 instead of 0 and a tiny Y movement to force Safari to repaint the composite layer
  const textOpacity = useTransform(scrollYProgress, [0.71, 0.75, 1], [0.001, 1, 1]);

  // Central Image: Expands to fill screen
  // Mapped to 0.48 to keep the exact same physical pixel scrolling speed as the original 500vh 
  const centerWidth = useTransform(scrollYProgress, [0, 0.48, 1], ["26vw", "100vw", "100vw"]);
  const centerHeight = useTransform(scrollYProgress, [0, 0.48, 1], ["70vh", "100vh", "100vh"]);
  const centerBorderRadius = useTransform(scrollYProgress, [0, 0.48, 1], ["16px", "0px", "0px"]);

  // Side Images Movement (outwards)
  // ONLY horizontal movement, no vertical diagonal sliding
  const moveFarLeft = useTransform(scrollYProgress, [0, 0.48, 1], ["0vw", "-70vw", "-70vw"]);
  const moveMidLeftX = useTransform(scrollYProgress, [0, 0.48, 1], ["0vw", "-45vw", "-45vw"]);
  const moveMidRightX = useTransform(scrollYProgress, [0, 0.48, 1], ["0vw", "45vw", "45vw"]);
  const moveFarRight = useTransform(scrollYProgress, [0, 0.48, 1], ["0vw", "70vw", "70vw"]);

  return (
    <div id="fiestas" ref={containerRef} className="h-[600vh] relative bg-[#011425]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* --- PERFECT TIGHT GRID OF 7 IMAGES --- */}
        <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
          
          {/* 1. Far Left (Column 1) */}
          <motion.div 
            className="absolute left-[-2%] top-1/2 -translate-y-1/2 w-[15vw] h-[70vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
            style={{ x: moveFarLeft }}
          >
            <img src="/Imagenes/fiestas/fiestas-9.webp" alt="Fiesta" className="w-full h-full object-cover" />
          </motion.div>

          {/* 2. Mid Left Top (Column 2) */}
          <motion.div 
            className="absolute left-[14%] bottom-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
            style={{ x: moveMidLeftX }}
          >
            <img src="/Imagenes/fiestas/fiestas1.webp" alt="Fiesta" className="w-full h-full object-cover" />
          </motion.div>

          {/* 3. Mid Left Bottom (Column 2) */}
          <motion.div 
            className="absolute left-[14%] top-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
            style={{ x: moveMidLeftX }}
          >
            <img src="/Imagenes/fiestas/fiestas-4.webp" alt="Fiesta" className="w-full h-full object-cover" />
          </motion.div>

          {/* 4. Mid Right Top (Column 4) */}
          <motion.div 
            className="absolute right-[14%] bottom-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
            style={{ x: moveMidRightX }}
          >
            <img src="/Imagenes/fiestas/fiestas2.webp" alt="Fiesta" className="w-full h-full object-cover" />
          </motion.div>

          {/* 5. Mid Right Bottom (Column 4) */}
          <motion.div 
            className="absolute right-[14%] top-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
            style={{ x: moveMidRightX }}
          >
            <img src="/Imagenes/fiestas/fiestas-5.webp" alt="Fiesta" className="w-full h-full object-cover" />
          </motion.div>

          {/* 6. Far Right (Column 5) */}
          <motion.div 
            className="absolute right-[-2%] top-1/2 -translate-y-1/2 w-[15vw] h-[70vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform"
            style={{ x: moveFarRight }}
          >
            <img src="/Imagenes/fiestas/fiestas-10.webp" alt="Fiesta" className="w-full h-full object-cover" />
          </motion.div>

          {/* 7. Central Expanding Image (Column 3) */}
          <motion.div 
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 overflow-hidden flex items-center justify-center will-change-auto"
            style={{ 
              width: centerWidth, 
              height: centerHeight, 
              borderRadius: centerBorderRadius 
            }}
          >
            <img 
              src="/Imagenes/fiestas/fiestasprincipal.webp" 
              alt="Fiesta Principal" 
              className="absolute inset-0 w-full h-full object-cover object-center" 
            />
            {/* Very subtle overlay so the image remains visible and brilliant */}
            <motion.div 
              className="absolute inset-0 bg-black/10"
            />
          </motion.div>

        </div>

        {/* Final Text overlay over the central image */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-50 pointer-events-none">
          {/* Solid Container to ensure maximum readability without blur bugs */}
          <motion.div 
            className="text-center p-8 md:p-12 mx-6 bg-[#011425] border border-white/20 rounded-3xl shadow-2xl max-w-5xl"
            style={{ opacity: textOpacity }}
          >
            <h2 
              className="text-3xl md:text-5xl lg:text-7xl font-sans font-black text-white uppercase tracking-tighter leading-none mb-8"
              style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
            >
              EN LA PERLA,<br/> NUESTRAS <span className="text-[#A8C4EC] italic">TRADICIONES</span><br/> COBRAN VIDA...
            </h2>
            <a
              href="#fiestas"
              className="inline-flex pointer-events-auto items-center gap-3 px-8 py-4 bg-[#0474C4] hover:bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-2xl cursor-pointer rounded-xl border border-white/20 hover:scale-105"
            >
              Descubre todas las fiestas
            </a>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default FestivalsHero;
