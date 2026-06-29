import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Download } from 'lucide-react';
import { AnimatedGradientText } from '../ui/AnimatedGradientText';

const MosaicScrollReveal = ({
  centerImage,
  sideImages = [],
  titlePre,
  titleHighlight,
  description,
  pdfLink,
  btnColorClass = "bg-white text-black hover:bg-gray-200",
  gradientFrom = "white",
  gradientTo = "gray"
}) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // --- Center Image Animations (0.0 to 0.4) ---
  const centerWidth = useTransform(scrollYProgress, [0, 0.4], ["30vw", "100vw"]);
  const centerHeight = useTransform(scrollYProgress, [0, 0.4], ["60vh", "100vh"]);
  const centerRadius = useTransform(scrollYProgress, [0, 0.4], ["32px", "0px"]);

  // --- Side Images Animations (0.0 to 0.3) ---
  const opacitySide = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  // Image 1: Top Left
  const img1X = useTransform(scrollYProgress, [0, 0.3], [0, -window.innerWidth * 0.5]);
  const img1Y = useTransform(scrollYProgress, [0, 0.3], [0, -window.innerHeight * 0.5]);

  // Image 2: Middle Left
  const img2X = useTransform(scrollYProgress, [0, 0.3], [0, -window.innerWidth * 0.6]);
  
  // Image 3: Bottom Left
  const img3X = useTransform(scrollYProgress, [0, 0.3], [0, -window.innerWidth * 0.5]);
  const img3Y = useTransform(scrollYProgress, [0, 0.3], [0, window.innerHeight * 0.5]);

  // Image 4: Top Right
  const img4X = useTransform(scrollYProgress, [0, 0.3], [0, window.innerWidth * 0.5]);
  const img4Y = useTransform(scrollYProgress, [0, 0.3], [0, -window.innerHeight * 0.5]);

  // Image 5: Bottom Right
  const img5X = useTransform(scrollYProgress, [0, 0.3], [0, window.innerWidth * 0.5]);
  const img5Y = useTransform(scrollYProgress, [0, 0.3], [0, window.innerHeight * 0.5]);

  // --- Overlay & Text Reveal (0.45 to 0.6) ---
  const overlayOpacity = useTransform(scrollYProgress, [0.4, 0.45], [0, 0.75]);
  
  const title1Y = useTransform(scrollYProgress, [0.45, 0.5], [50, 0]);
  const title1Opacity = useTransform(scrollYProgress, [0.4, 0.45, 0.5], [0, 0, 1]);
  
  const title2Y = useTransform(scrollYProgress, [0.5, 0.55], [50, 0]);
  const title2Opacity = useTransform(scrollYProgress, [0.45, 0.5, 0.55], [0, 0, 1]);
  
  const textY = useTransform(scrollYProgress, [0.55, 0.6], [50, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.55, 0.6], [0, 0, 1]);

  const btnY = useTransform(scrollYProgress, [0.6, 0.65], [50, 0]);
  const btnOpacity = useTransform(scrollYProgress, [0.55, 0.6, 0.65], [0, 0, 1]);

  return (
    <section ref={containerRef} className="h-[600vh] bg-[#0A0A0A] relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0A0A]">
        
        {/* Background Base */}
        <div className="absolute inset-0 bg-[#0A0A0A]" />

        {/* --- THE MOSAIC (SIDE IMAGES) --- */}
        
        {sideImages[0] && (
          <motion.div 
            style={{ opacity: opacitySide, x: img1X, y: img1Y }}
            className="absolute top-[10%] left-[8%] w-[20vw] h-[30vh] z-10 hidden md:block"
          >
            <img loading="lazy" src={encodeURI(sideImages[0])} alt="Mosaico 2" className="w-full h-full object-cover rounded-2xl shadow-2xl rotate-[-4deg]" />
          </motion.div>
        )}

        {sideImages[1] && (
          <motion.div 
            style={{ opacity: opacitySide, x: img2X }}
            className="absolute top-[45%] left-[2%] w-[15vw] h-[20vh] z-10 hidden lg:block"
          >
            <img loading="lazy" src={encodeURI(sideImages[1])} alt="Mosaico 3" className="w-full h-full object-cover rounded-2xl shadow-xl rotate-[2deg]" />
          </motion.div>
        )}

        {sideImages[2] && (
          <motion.div 
            style={{ opacity: opacitySide, x: img3X, y: img3Y }}
            className="absolute bottom-[10%] left-[12%] w-[22vw] h-[28vh] z-10 hidden md:block"
          >
            <img loading="lazy" src={encodeURI(sideImages[2])} alt="Mosaico 4" className="w-full h-full object-cover rounded-2xl shadow-2xl rotate-[6deg]" />
          </motion.div>
        )}

        {sideImages[3] && (
          <motion.div 
            style={{ opacity: opacitySide, x: img4X, y: img4Y }}
            className="absolute top-[15%] right-[10%] w-[18vw] h-[35vh] z-10 hidden md:block"
          >
            <img loading="lazy" src={encodeURI(sideImages[3])} alt="Mosaico 5" className="w-full h-full object-cover rounded-2xl shadow-2xl rotate-[5deg]" />
          </motion.div>
        )}

        {sideImages[4] && (
          <motion.div 
            style={{ opacity: opacitySide, x: img5X, y: img5Y }}
            className="absolute bottom-[15%] right-[5%] w-[24vw] h-[25vh] z-10 hidden md:block"
          >
            <img loading="lazy" src={encodeURI(sideImages[4])} alt="Mosaico 6" className="w-full h-full object-cover rounded-2xl shadow-2xl rotate-[-3deg]" />
          </motion.div>
        )}


        {/* --- CENTER EXPANDING IMAGE --- */}
        <motion.div 
          style={{ 
            width: centerWidth, 
            height: centerHeight, 
            borderRadius: centerRadius 
          }}
          className="relative z-20 shadow-2xl overflow-hidden bg-slate-900 flex-shrink-0"
        >
          <img 
            src={encodeURI(centerImage)} 
            className="w-full h-full object-cover" 
            alt="Main Story Focus" 
          />
          
          <motion.div 
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 bg-black pointer-events-none"
          />

          <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
             <div className="container mx-auto px-6 text-center flex flex-col items-center justify-center">
               <h2 className="text-5xl md:text-6xl lg:text-8xl font-serif font-black uppercase italic tracking-tighter text-white mb-8 drop-shadow-2xl">
                 <motion.span style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>
                   {titlePre}
                 </motion.span> 
                 <br className="hidden md:block" />
                 <motion.span style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                   <AnimatedGradientText colorFrom={gradientFrom} colorTo={gradientTo}>
                     {titleHighlight}
                   </AnimatedGradientText>
                 </motion.span>
               </h2>

               <motion.p 
                 style={{ y: textY, opacity: textOpacity }}
                 className="text-lg md:text-xl lg:text-2xl text-white max-w-3xl mx-auto font-medium leading-relaxed mb-12 drop-shadow-xl px-4"
               >
                 {description}
               </motion.p>

               <motion.a 
                 style={{ y: btnY, opacity: btnOpacity }}
                 href={pdfLink}
                 target="_blank"
                 rel="noopener noreferrer"
                 className={`pointer-events-auto px-8 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] ${btnColorClass} inline-flex`}
               >
                 <Download size={20} />
                 Descargar Guía
               </motion.a>
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default MosaicScrollReveal;
