import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const TouristFooter = ({ centerName, paletteCategory, phoneNumber = '+52 272 722 1953' }) => {
  const brandName = "VISITA LA PERLA".split("");
  
  const baseColor = `var(--color-${paletteCategory}-primary)`;
  const lightColor = `var(--color-${paletteCategory}-light)`;
  const darkColor = `var(--color-${paletteCategory}-dark)`;
  const accentColor = `var(--color-${paletteCategory}-accent)`;

  return (
    <footer id="contacto-footer" className="pt-16 px-6 border-t border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[50vh]" style={{ backgroundColor: accentColor }}>
      <div className="max-w-7xl mx-auto relative z-10 w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Logo and About */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <img loading="lazy" src="/logo.webp" alt={`Logo ${centerName || 'La Perla'}`} width="192" height="192" className="h-12 w-auto object-contain self-start" />
              <div className="flex flex-col">
                <span className="text-xl font-sans font-black text-white leading-none tracking-tighter uppercase italic">{centerName || 'La Perla'}</span>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] mt-1" style={{ color: lightColor }}>Destino Turístico</span>
              </div>
            </div>
            <p className="text-white/80 text-xs font-sans font-medium leading-relaxed max-w-xs">
              Portal Turístico Oficial del H. Ayuntamiento de La Perla, Veracruz. Descubre nuestros destinos, experiencias y cultura.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all group border border-white/10 text-white"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all group border border-white/10 text-white"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-4" style={{ color: lightColor }}>Navegación</h4>
            <ul className="space-y-2 text-sm font-bold text-white/80">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#atractivos" className="hover:text-white transition-colors">Atractivos</a></li>
              <li><a href="#galeria" className="hover:text-white transition-colors">Galería</a></li>
              <li><a href="#ruta" className="hover:text-white transition-colors">La Ruta</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:pl-6 lg:border-l border-white/10">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-4" style={{ color: lightColor }}>Contacto Oficial</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3 text-white font-bold leading-snug">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: lightColor }} />
                <span>Palacio Municipal S/N, Centro. La Perla, Veracruz</span>
              </li>
              <li className="flex items-center gap-3 text-white font-black text-lg">
                <Phone className="w-4 h-4 shrink-0" style={{ color: lightColor }} />
                <a href={`tel:${phoneNumber.replace(/\s/g, '')}`} className="hover:opacity-80 transition-opacity">{phoneNumber}</a>
              </li>
              <li className="flex items-center gap-3 text-white/80 font-bold">
                <Mail className="w-4 h-4 shrink-0" style={{ color: lightColor }} />
                <a href="mailto:contacto@laperla.gob.mx" className="hover:text-white transition-colors">contacto@laperla.gob.mx</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Credits Section */}
        <div className="mt-4 mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-center max-w-3xl mx-auto backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 group">
          <p className="text-white/70 text-xs leading-relaxed font-medium">
            <span className="block font-black uppercase tracking-widest text-[10px] mb-2 transition-colors" style={{ color: lightColor }}>Hecho con el corazón</span>
            El diseño web, desarrollo de la plataforma, así como todas las fotografías y videos mostrados en este portal, fueron creados íntegramente por <a href="https://www.instagram.com/yamilcanaan" target="_blank" rel="noopener noreferrer" className="text-white font-bold no-underline hover:text-white/80 transition-colors">Yamil Canaan</a>, por amor a La Perla.
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[9px] text-white/70 font-black uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Ayuntamiento de La Perla, Veracruz.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Transparencia</a>
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
          </div>
          <p className="italic" style={{ color: lightColor }}>Portal de las Nubes</p>
        </div>
      </div>

      {/* Massive Animated Footer Text */}
      <div className="w-full flex justify-center items-end pb-4 lg:pb-0 pointer-events-none select-none overflow-hidden mt-auto">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.1 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } }
          }}
          className="flex justify-center w-full"
        >
          {brandName.map((letter, i) => (
            <span key={i} className="overflow-hidden inline-flex" style={{ paddingBottom: '0.05em' }}>
              <motion.span
                variants={{
                  hidden: { y: "100%" },
                  show: { y: "0%", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="text-[9vw] lg:text-[10.5vw] leading-[0.8] font-sans font-black text-white uppercase tracking-normal"
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            </span>
          ))}
        </motion.div>
      </div>

    </footer>
  );
};

export default TouristFooter;
