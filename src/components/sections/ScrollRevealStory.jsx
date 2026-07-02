import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Download } from 'lucide-react';
import { AnimatedGradientText } from '../ui/AnimatedGradientText';

export const ScrollRevealStory = ({ 
  bgImage, 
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

  const [showStory, setShowStory] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowStory(latest > 0.35);
  });

  // 0.0 - 0.15: Background image fades in
  const bgOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [1.1, 1]);
  
  // 0.4 - 0.45: Overlay darkens
  const opacityOverlay = useTransform(scrollYProgress, [0, 0.4, 0.45, 1], [0, 0, 0.75, 0.75]);
  
  // Line 1: Title Pre
  const title1Y = useTransform(scrollYProgress, [0.45, 0.5], [50, 0]);
  const title1Opacity = useTransform(scrollYProgress, [0, 0.45, 0.5, 1], [0, 0, 1, 1]);
  
  // Line 2: Title Highlight
  const title2Y = useTransform(scrollYProgress, [0.5, 0.55], [50, 0]);
  const title2Opacity = useTransform(scrollYProgress, [0, 0.5, 0.55, 1], [0, 0, 1, 1]);
  
  // Line 3: Description
  const textY = useTransform(scrollYProgress, [0.55, 0.6], [50, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55, 0.6, 1], [0, 0, 1, 1]);

  // Line 4: Button
  const btnY = useTransform(scrollYProgress, [0.6, 0.65], [50, 0]);
  const btnOpacity = useTransform(scrollYProgress, [0, 0.6, 0.65, 1], [0, 0, 1, 1]);

  // Between 0.7 and 1.0, NO animations occur. 
  // This gives the user a long "pause" where the complete scene remains locked 
  // on screen before moving to the next section.

  return (
    <section ref={containerRef} className="relative h-[800vh] bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center isolate transform-gpu">
        {/* Background Image */}
        <motion.div 
          style={{ scale, opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full origin-top"
        >
          <img loading="lazy" src={bgImage} alt="Story Background" className="w-full h-full object-cover" />
        </motion.div>
        
        {/* Darkening Overlay & Content */}
        <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center justify-center h-full">
           {showStory && (
             <>
               <motion.div 
                 initial={{ opacity: 0 }}
                 style={{ opacity: opacityOverlay }}
                 className="absolute inset-0 bg-black pointer-events-none -z-10"
               />
               <h2 className="text-6xl lg:text-8xl font-serif font-black uppercase italic tracking-tighter text-white mb-8 drop-shadow-2xl">
                 <motion.span initial={{ opacity: 0 }} style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>
                   {titlePre}
                 </motion.span> 
                 <br className="hidden md:block" />
                 <motion.span initial={{ opacity: 0 }} style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                   <AnimatedGradientText colorFrom={gradientFrom} colorTo={gradientTo}>
                     {titleHighlight}
                   </AnimatedGradientText>
                 </motion.span>
               </h2>

               <motion.p 
                 initial={{ opacity: 0 }}
                 style={{ y: textY, opacity: textOpacity }}
                 className="text-xl md:text-2xl text-white max-w-3xl mx-auto font-medium leading-relaxed mb-12 drop-shadow-xl"
               >
                 {description}
               </motion.p>

               <motion.a 
                 initial={{ opacity: 0 }}
                 style={{ y: btnY, opacity: btnOpacity }}
                 href={pdfLink}
                 target="_blank"
                 rel="noopener noreferrer"
                 className={`px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] ${btnColorClass}`}
               >
                 <Download size={20} />
                 Descargar Guía
               </motion.a>
             </>
           )}
        </div>
      </div>
    </section>
  );
};

export default ScrollRevealStory;
