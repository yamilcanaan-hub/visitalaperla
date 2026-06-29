import React from 'react';
import { motion } from 'framer-motion';
import { Mountain, Heart, Sun } from 'lucide-react';

const About = () => {
  return (
    <section className="py-40 bg-brand-primary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/60 font-black uppercase tracking-[0.5em] text-xs mb-6 block"
          >
            Nuestra Esencia
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl lg:text-9xl font-sans font-black text-white tracking-tighter leading-[0.85] uppercase"
          >
            Portal de las <br /><span className="text-brand-light italic underline decoration-white/20 underline-offset-8">Nubes</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-center group">
            <div className="w-24 h-24 bg-white/10 rounded-3xl mx-auto mb-8 flex items-center justify-center group-hover:bg-white transition-all duration-500 border border-white/10">
              <Mountain className="w-12 h-12 text-white group-hover:text-brand-primary" />
            </div>
            <h3 className="text-3xl font-sans font-black text-white mb-4 uppercase tracking-tighter">Naturaleza</h3>
            <p className="text-white/70 font-sans font-bold text-xl leading-relaxed">
              Bosques de niebla y el majestuoso Pico de Orizaba custodiando cada rincón de nuestra tierra.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-24 h-24 bg-white/10 rounded-3xl mx-auto mb-8 flex items-center justify-center group-hover:bg-white transition-all duration-500 border border-white/10">
              <Sun className="w-12 h-12 text-white group-hover:text-brand-primary" />
            </div>
            <h3 className="text-3xl font-sans font-black text-white mb-4 uppercase tracking-tighter">Tradición</h3>
            <p className="text-white/70 font-sans font-bold text-xl leading-relaxed">
              Aroma a café de altura y la calidez de nuestra gente que te recibe con los brazos abiertos.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-24 h-24 bg-white/10 rounded-3xl mx-auto mb-8 flex items-center justify-center group-hover:bg-white transition-all duration-500 border border-white/10">
              <Heart className="w-12 h-12 text-white group-hover:text-brand-primary" />
            </div>
            <h3 className="text-3xl font-sans font-black text-white mb-4 uppercase tracking-tighter">Fe</h3>
            <p className="text-white/70 font-sans font-bold text-xl leading-relaxed">
              Bajo el manto de Guadalupe, caminamos con devoción en una ruta que transforma el espíritu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
