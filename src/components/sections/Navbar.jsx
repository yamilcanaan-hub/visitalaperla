import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll Spy Logic
      const sectionIds = ['destinos', 'experiencias', 'gastronomia', 'fiestas', 'turismo-comunitario', 'contacto'];
      let current = '';
      
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.3) {
            current = id;
            break; // Find the first one currently in the middle of the viewport
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Destinos Turísticos', href: '/#destinos' },
    { name: 'Experiencias Únicas', href: '/#experiencias' },
    { name: 'Gastronomía Local', href: '/#gastronomia' },
    { name: 'Nuestras Fiestas', href: '/#fiestas' },
    { name: 'Turismo Comunitario', href: '/#turismo-comunitario' },
    { name: 'Visítanos Hoy', href: '/#contacto' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 px-8 ${
          isScrolled 
            ? 'py-3' 
            : 'py-8 bg-transparent'
        }`}
      >
        <div className={`max-w-7xl mx-auto transition-all duration-700 rounded-[2rem] px-8 py-3 flex items-center relative ${
          isScrolled ? 'glass-nav shadow-2xl border border-white/10' : ''
        }`}>
          
          {/* Logo - Anchored Left */}
          <div className="flex items-center gap-6 pr-6 border-r border-white/20">
            <Link to="/" className="z-10 flex items-center gap-3 group">
              <motion.div 
                whileHover={{ rotate: 5, scale: 1.1 }}
                className={`transition-all duration-500 ${isScrolled ? 'w-14 h-14' : 'w-20 h-20'}`}
              >
                <img src="/logo.webp" alt="Logo La Perla" width="192" height="192" className="w-full h-full object-contain filter drop-shadow-lg" />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-black uppercase tracking-tighter italic leading-none text-white text-2xl">La Perla</span>
                {!isScrolled && <span className="text-[9px] font-black uppercase tracking-[0.5em] text-brand-light mt-1.5">Portal de las Nubes</span>}
              </div>
            </Link>
          </div>

          {/* Spacer + Links - Pushed to the right */}
          <div className="flex-1 flex justify-end items-center gap-6 pl-6">
            <div className="hidden lg:flex items-center gap-6">
              {links.map((link) => {
                const isActive = activeSection === link.href.split('#')[1];
                return (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className={`relative text-[13px] lg:text-sm font-extrabold uppercase tracking-[0.12em] transition-all duration-300 group py-2 text-center ${isActive ? 'text-brand-light' : 'text-white/90 hover:text-white'}`}
                  >
                    {link.name}
                    <span className={`absolute bottom-0 left-0 h-[2px] bg-brand-light transition-all duration-500 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                  </a>
                );
              })}
            </div>

            {/* Mobile Toggle inside the right container */}
            <button 
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-xl transition-colors" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            className="fixed inset-0 z-[60] bg-brand-dark/95 flex flex-col items-center justify-center gap-10"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="absolute top-10 right-10 text-white p-4 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Cerrar menú de navegación"
            >
              <X className="w-10 h-10" />
            </button>
            {links.map((link, i) => {
              const isActive = activeSection === link.href.split('#')[1];
              return (
                <motion.a 
                  key={link.name} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href} 
                  className={`text-4xl font-sans font-black uppercase tracking-tighter transition-colors ${isActive ? 'text-brand-light' : 'text-white hover:text-brand-light'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
