import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Info, Car, Clock } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-32 px-6 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Title Area */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-sans font-black text-white leading-[0.85] uppercase tracking-tighter break-words"
          >
            CÓMO <span className="text-brand-light">LLEGAR</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-24 h-1 bg-brand-primary mx-auto mt-8" 
          />
        </div>

        {/* Bento Box Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          
          {/* Left Column: Map & Action */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white border border-white/10 rounded-[40px] p-10 md:p-14 relative overflow-hidden group transition-colors duration-500 shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#06457F]/5 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="w-16 h-16 bg-[#06457F]/10 rounded-2xl mb-8 flex items-center justify-center border border-[#06457F]/20 text-[#06457F]">
              <MapPin className="w-8 h-8" />
            </div>

            <h3 className="text-3xl font-black text-[#06457F] uppercase tracking-tight mb-4">
              Encuentra tu ruta
            </h3>
            <p className="text-[#06457F]/80 font-medium text-lg mb-10 leading-relaxed">
              La Perla se encuentra a tan solo unos minutos de la ciudad de Orizaba por una carretera pavimentada y segura. 
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <span className="bg-[#06457F]/5 border border-[#06457F]/10 text-[#06457F] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Car className="w-4 h-4 text-[#06457F]" />
                Vía Orizaba
              </span>
              <span className="bg-[#06457F]/5 border border-[#06457F]/10 text-[#06457F] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#06457F]" />
                20-30 Minutos
              </span>
            </div>

            <a 
              href="https://www.google.com/maps/search/Palacio+Municipal+La+Perla+Veracruz" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#06457F] text-white hover:bg-blue-800 transition-all rounded-2xl font-black uppercase tracking-widest text-sm shadow-[0_0_40px_rgba(6,69,127,0.4)] group-hover:shadow-[0_0_60px_rgba(6,69,127,0.6)] w-full justify-center md:w-auto"
            >
              <Navigation className="w-5 h-5" />
              Navegar con Google Maps
            </a>
          </motion.div>

          {/* Right Column: Kiosk Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white border border-white/10 rounded-[40px] p-10 md:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#06457F]/5 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2" />
            
            <div className="w-16 h-16 bg-[#06457F]/10 rounded-2xl mb-8 flex items-center justify-center border border-[#06457F]/20 text-[#06457F]">
              <Info className="w-8 h-8" />
            </div>

            <h3 className="text-3xl font-black text-[#06457F] uppercase tracking-tight mb-4">
              Kiosco Turístico
            </h3>
            
            <div className="space-y-6">
              <p className="text-[#06457F]/80 font-medium text-lg leading-relaxed">
                Al llegar al centro del municipio, dirígete al parque principal ubicado justo frente al <strong className="text-[#06457F] font-black">Palacio Municipal</strong>.
              </p>
              
              <div className="bg-[#06457F]/5 border border-[#06457F]/10 rounded-2xl p-6">
                <p className="text-[#06457F]/90 font-medium leading-relaxed italic">
                  "En nuestro Kiosco Oficial te recibiremos con los brazos abiertos para brindarte toda la información que necesites sobre rutas, mapas, climas y contacto directo con los centros ecoturísticos autorizados."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CTA;
