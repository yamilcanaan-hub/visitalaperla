import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

const SmoothScroll = ({ children }) => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Evitar conflictos con Pannellum
    const stopLenisOn360 = (e) => {
      // Si el mouse está sobre un visor 360 activo, desactivamos scroll de Lenis temporalmente
      if (e.target.closest('.pnlm-container')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    window.addEventListener('mousedown', stopLenisOn360);
    window.addEventListener('mouseup', () => lenis.start());

    return () => {
      lenis.destroy();
      window.removeEventListener('mousedown', stopLenisOn360);
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
