import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Download } from 'lucide-react';

/**
 * Efecto "Infinite Zoom": una foto central crece hasta cubrir la pantalla
 * mientras 6 fotos de la galería se empujan hacia los lados. Al terminar,
 * se revela un título + descripción + botón de descarga.
 *
 * sideImages debe traer exactamente 6 rutas, en este orden:
 * [farLeft, midLeftTop, midLeftBottom, midRightTop, midRightBottom, farRight]
 */
const MosaicStoryReveal = ({
  palette,
  bgClass,
  sideImages,
  centralImage,
  altPrefix = '',
  titlePre,
  titleHighlight,
  description,
  pdfLink = '#',
  pdfLabel = 'Descargar Guía',
  contactId = 'contacto',
}) => {
  const expansionRef = useRef(null);
  const { scrollYProgress: expansionProgress } = useScroll({
    target: expansionRef,
    offset: ['start start', 'end end'],
  });

  const [showStory, setShowStory] = useState(false);
  useMotionValueEvent(expansionProgress, 'change', (latest) => {
    setShowStory(latest > 0.35);
  });

  const focalWidth = useTransform(expansionProgress, [0.0, 0.4], ['26vw', '100vw']);
  const focalHeight = useTransform(expansionProgress, [0.0, 0.4], ['70vh', '100vh']);
  const focalRadius = useTransform(expansionProgress, [0.0, 0.4], ['16px', '0px']);
  const focalScale = useTransform(expansionProgress, [0.0, 0.7], [1, 1.05]);

  const moveFarLeft = useTransform(expansionProgress, [0, 0.4], ['0vw', '-70vw']);
  const moveMidLeftX = useTransform(expansionProgress, [0, 0.4], ['0vw', '-45vw']);
  const moveMidRightX = useTransform(expansionProgress, [0, 0.4], ['0vw', '45vw']);
  const moveFarRight = useTransform(expansionProgress, [0, 0.4], ['0vw', '70vw']);
  const overlayOpacity = useTransform(expansionProgress, [0, 0.4, 0.45, 1], [0, 0, 1, 1]);

  const title1Y = useTransform(expansionProgress, [0.45, 0.5], [40, 0]);
  const title1Opacity = useTransform(expansionProgress, [0, 0.45, 0.5, 1], [0, 0, 1, 1]);

  const title2Y = useTransform(expansionProgress, [0.5, 0.55], [40, 0]);
  const title2Opacity = useTransform(expansionProgress, [0, 0.5, 0.55, 1], [0, 0, 1, 1]);

  const textY = useTransform(expansionProgress, [0.55, 0.6], [40, 0]);
  const textOpacity = useTransform(expansionProgress, [0, 0.55, 0.6, 1], [0, 0, 1, 1]);

  const btnY = useTransform(expansionProgress, [0.6, 0.65], [40, 0]);
  const btnOpacity = useTransform(expansionProgress, [0, 0.6, 0.65, 1], [0, 0, 1, 1]);

  const accent = `var(--color-${palette}-accent)`;
  const [farLeft, midLeftTop, midLeftBottom, midRightTop, midRightBottom, farRight] = sideImages;

  return (
    <section ref={expansionRef} className={`h-[800vh] relative ${bgClass}`}>
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center">

          <motion.div className="absolute left-[-2%] top-1/2 -translate-y-1/2 w-[15vw] h-[70vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform z-10 flex" style={{ x: moveFarLeft }}>
            <img src={farLeft} alt={altPrefix} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div className="absolute left-[14%] bottom-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform z-10 flex" style={{ x: moveMidLeftX }}>
            <img src={midLeftTop} alt={altPrefix} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div className="absolute left-[14%] top-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform z-10 flex" style={{ x: moveMidLeftX }}>
            <img src={midLeftBottom} alt={altPrefix} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div
            style={{ width: focalWidth, height: focalHeight, borderRadius: focalRadius }}
            className="relative z-40 shadow-2xl overflow-hidden bg-slate-900"
          >
            <motion.img style={{ scale: focalScale }} src={centralImage} className="w-full h-full object-cover" alt={altPrefix} />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-50 pointer-events-none">
              {showStory && (
                <motion.div
                  initial={{ opacity: 0 }}
                  style={{ opacity: overlayOpacity, backgroundColor: `var(--color-${palette}-dark)` }}
                  className="flex flex-col items-center text-center p-8 md:p-12 mx-6 border border-white/20 rounded-3xl shadow-2xl max-w-5xl"
                >
                  <h2 className="text-3xl md:text-5xl lg:text-7xl font-sans font-black text-white uppercase tracking-tighter leading-none mb-6">
                    <motion.span initial={{ opacity: 0 }} style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>{titlePre}</motion.span>
                    <br />
                    <motion.span initial={{ opacity: 0 }} style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                      <span style={{ color: accent }}>{titleHighlight}</span>
                    </motion.span>
                  </h2>

                  <motion.p initial={{ opacity: 0 }} style={{ y: textY, opacity: textOpacity }} className="text-white max-w-xl mx-auto leading-relaxed font-medium text-sm md:text-lg mb-10">
                    {description}
                  </motion.p>

                  <motion.a
                    initial={{ opacity: 0 }}
                    style={{ y: btnY, opacity: btnOpacity, color: `var(--color-${palette}-dark)` }}
                    href={pdfLink}
                    target={pdfLink !== '#' ? '_blank' : undefined}
                    rel={pdfLink !== '#' ? 'noopener noreferrer' : undefined}
                    onClick={pdfLink === '#' ? (e) => e.preventDefault() : undefined}
                    download={pdfLink !== '#' || undefined}
                    className="pointer-events-auto px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-white hover:bg-gray-200"
                  >
                    <Download size={20} />
                    {pdfLabel}
                  </motion.a>
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div className="absolute right-[14%] bottom-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform z-10 flex" style={{ x: moveMidRightX }}>
            <img src={midRightTop} alt={altPrefix} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div className="absolute right-[14%] top-[51%] w-[22vw] h-[34vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform z-10 flex" style={{ x: moveMidRightX }}>
            <img src={midRightBottom} alt={altPrefix} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div className="absolute right-[-2%] top-1/2 -translate-y-1/2 w-[15vw] h-[70vh] rounded-2xl overflow-hidden shadow-2xl will-change-transform z-10 flex" style={{ x: moveFarRight }}>
            <img src={farRight} alt={altPrefix} className="w-full h-full object-cover" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MosaicStoryReveal;
