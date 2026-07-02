import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Utensils, Coffee, Fish, Flame, Compass, MessageSquare, ArrowLeft, Heart, Sparkles } from 'lucide-react';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import Footer from '../components/sections/Footer';
import SEO from '../components/ui/SEO';

const Gastronomia = () => {
  const pageReveal = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const blurredRestaurants = [
    {
      title: "La Trucha Alegre",
      specialty: "Trucha a las brasas y empapelada",
      desc: "Deliciosas truchas criadas en manantiales locales de agua cristalina, preparadas al momento con sazón de leña tradicional.",
      img: "/Imagenes/gastronomia/truchas.webp",
      span: "lg:col-span-2"
    },
    {
      title: "Cafetal del Bosque",
      specialty: "Café de altura y pan de comal",
      desc: "Granos cultivados a más de 2,200 metros sobre el nivel del mar. Un tostado artesanal que deleita los sentidos.",
      img: "/Imagenes/gastronomia/chocolate.webp",
      span: "lg:col-span-1"
    },
    {
      title: "Cocina de Humo Doña Juana",
      specialty: "Antojitos y picaditas de comal",
      desc: "La verdadera sazón hogareña. Tortillas hechas a mano, salsas de molcajete y mole artesanal cocinado en ollas de barro.",
      img: "/Imagenes/gastronomia/antojitos.webp",
      span: "lg:col-span-1"
    },
    {
      title: "Terraza de la Montaña",
      specialty: "Cortes de carne y mixología local",
      desc: "Una experiencia culinaria premium con la mejor vista panorámica del cañón y el Pico de Orizaba.",
      img: "/Imagenes/gastronomia/sazon.webp",
      span: "lg:col-span-2"
    }
  ];

  const contactWhatsApp = () => {
    const phone = "5212727221953";
    const text = "¡Hola! Me gustaría obtener información sobre cómo patrocinar o anunciar mi negocio en la sección gastronómica de VisitaLaPerla.com 🍽️✨";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[var(--color-luxury-dark)] text-white overflow-hidden relative flex flex-col justify-between">
      <SEO
        title="Gastronomía Local | La Perla"
        description="Truchas a las brasas, café de altura, antojitos de comal y cortes de montaña. Descubre los restaurantes y sabores locales de La Perla, Veracruz."
        image="/Imagenes/gastronomia/sazon.webp"
        url="/gastronomia"
      />
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-luxury-primary)]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-[var(--color-luxury-light)]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Page Container */}
      <div className="container mx-auto px-6 pt-32 pb-24 relative z-10 flex-grow flex flex-col justify-center">
        
        {/* Header Block (Semi-visible to anchor the page) */}
        <motion.div 
          {...pageReveal}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[var(--color-luxury-light)] font-black uppercase tracking-[0.5em] text-xs mb-4 block">Sabores de la Montaña</span>
          <h1 className="text-5xl lg:text-7xl font-sans font-black text-white tracking-tighter leading-none mb-6 uppercase">
            Gastronomía <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)" className="italic">Local</AnimatedGradientText>
          </h1>
          <p className="text-white/60 text-lg font-medium max-w-2xl mx-auto">
            Deléitate con los sabores de altura y el arte culinario que definen a nuestra gente. Un viaje sensorial en el corazón de Veracruz.
          </p>
        </motion.div>

        {/* Content Wrapper */}
        <div className="relative max-w-6xl mx-auto w-full">
          
          {/* BACKGROUND BLURRED GRID: Fully designed but locked under blur */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 filter blur-xl opacity-20 select-none pointer-events-none">
            {blurredRestaurants.map((res, i) => (
              <div 
                key={i} 
                className={`relative rounded-[32px] overflow-hidden min-h-[250px] p-8 flex flex-col justify-end border border-white/10 bg-black/40 ${res.span}`}
              >
                {res.img && (
                  <img loading="lazy" src={res.img} className="absolute inset-0 w-full h-full object-cover opacity-40" alt={res.title} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative z-10">
                  <span className="text-xs font-black uppercase text-[var(--color-luxury-light)] tracking-wider mb-2 block">{res.specialty}</span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2">{res.title}</h3>
                  <p className="text-white/60 text-sm">{res.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FRONT overlay glass card with 'Proximamente' pitch */}
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-2xl bg-white/5 border border-white/10 backdrop-blur-3xl p-8 lg:p-16 rounded-[40px] shadow-2xl text-center flex flex-col items-center gap-8 relative overflow-hidden"
            >
              {/* Animated decorative glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-[var(--color-luxury-primary)]/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[var(--color-luxury-light)]/10 rounded-full blur-[60px] pointer-events-none" />

              <div className="w-16 h-16 rounded-2xl bg-[var(--color-luxury-primary)]/10 border border-[var(--color-luxury-primary)]/30 flex items-center justify-center text-[var(--color-luxury-light)]">
                <Utensils className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[var(--color-luxury-light)] text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                  Sección en Desarrollo
                </span>
                <h2 className="text-4xl lg:text-6xl font-sans font-black uppercase tracking-tighter text-white leading-none mb-6">
                  Próximamente
                </h2>
                <p className="text-white/80 font-medium text-base lg:text-lg leading-relaxed max-w-xl mx-auto">
                  Estamos cocinando la guía gastronómica digital definitiva de La Perla. Muy pronto podrás explorar menús interactivos, horarios, ubicaciones exactas y contactar directamente a los restaurantes locales de la montaña.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center mt-4">
                <Link 
                  to="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold uppercase tracking-widest text-xs rounded-full transition-all duration-300 shadow-lg active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Volver al Inicio
                </Link>
                
                <button
                  onClick={contactWhatsApp}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[var(--color-luxury-primary)] to-[var(--color-luxury-light)] text-white font-black uppercase tracking-widest text-xs rounded-full transition-all duration-300 shadow-xl hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  Anunciar mi Restaurante
                </button>
              </div>
            </motion.div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Gastronomia;
