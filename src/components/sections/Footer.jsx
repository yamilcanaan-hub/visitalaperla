import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const brandName = "VISITA LA PERLA".split("");

  return (
    <footer id="contacto" className="bg-brand-dark pt-16 px-6 border-t border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[50vh]">
      <div className="max-w-7xl mx-auto relative z-10 w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Logo and About */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <img loading="lazy" src="/logo.webp" alt="Logo La Perla" className="h-12 w-auto object-contain self-start" />
              <div className="flex flex-col">
                <span className="text-xl font-sans font-black text-white leading-none tracking-tighter uppercase italic">La Perla</span>
                <span className="text-[9px] text-brand-light font-black uppercase tracking-[0.3em] mt-1">Portal Oficial de Turismo</span>
              </div>
            </div>
            <p className="text-white/60 text-xs font-sans font-medium leading-relaxed max-w-xs">
              Portal Turístico Oficial del H. Ayuntamiento de La Perla, Veracruz. Descubre nuestros destinos, experiencias y cultura.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all group border border-white/10 text-white"
                aria-label="Facebook oficial del Ayuntamiento de La Perla"
              >
                <Facebook className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:text-white transition-all group border border-white/10 text-white"
                aria-label="Instagram oficial del Ayuntamiento de La Perla"
              >
                <Instagram className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-brand-light font-black uppercase tracking-[0.3em] text-[10px] mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm font-bold text-white/80">
              <li><a href="#destinos" className="hover:text-white transition-colors">Destinos Turísticos</a></li>
              <li><a href="#experiencias" className="hover:text-white transition-colors">Experiencias Únicas</a></li>
              <li><a href="#gastronomia" className="hover:text-white transition-colors">Gastronomía Local</a></li>
              <li><a href="#fiestas" className="hover:text-white transition-colors">Nuestras Fiestas</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:pl-6 lg:border-l border-white/10">
            <h4 className="text-brand-light font-black uppercase tracking-[0.3em] text-[10px] mb-4">Contacto Oficial</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3 text-white font-bold leading-snug">
                <MapPin className="w-4 h-4 text-brand-light shrink-0 mt-0.5" />
                <span>Av. Rodolfo Lozada sin número, Colonia Centro. La Perla, Veracruz, México</span>
              </li>
              <li className="flex items-center gap-3 text-white font-black text-lg">
                <Phone className="w-4 h-4 text-brand-light shrink-0" />
                <a href="tel:+522721067176" className="hover:text-brand-light transition-colors">+52 272 106 7176</a>
              </li>
              <li className="flex items-center gap-3 text-white/80 font-bold">
                <Mail className="w-4 h-4 text-brand-light shrink-0" />
                <a href="mailto:contacto@laperla.gob.mx" className="hover:text-white transition-colors">contacto@laperla.gob.mx</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Credits Section */}
        <div className="mt-4 mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-center max-w-3xl mx-auto backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white/20 group">
          <p className="text-white/70 text-xs leading-relaxed font-medium">
            <span className="block text-brand-primary font-black uppercase tracking-widest text-[10px] mb-2 group-hover:text-[var(--color-adventure-light)] transition-colors">Hecho con el corazón</span>
            El diseño web, desarrollo de la plataforma, así como todas las fotografías y videos mostrados en este portal, fueron creados íntegramente por <a href="https://www.instagram.com/yamilcanaan" target="_blank" rel="noopener noreferrer" className="text-white font-bold no-underline hover:text-white/80 transition-colors">Yamil Canaan</a>, por amor a La Perla.
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-[9px] text-white/40 font-black uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Ayuntamiento de La Perla, Veracruz.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Transparencia</a>
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
          </div>
          <p className="text-brand-light italic opacity-60">Portal de las Nubes</p>
        </div>
      </div>

      {/* Massive Animated Footer Text */}
      <div className="w-full flex justify-center items-end pb-4 lg:pb-0 pointer-events-none select-none overflow-hidden">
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
                className="text-[12.5vw] leading-[0.8] font-sans font-black text-white uppercase tracking-normal"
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

export default Footer;
