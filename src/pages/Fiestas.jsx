import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Compass, MessageSquare, ArrowLeft, Heart, Sparkles, Calendar, Music } from 'lucide-react';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import Footer from '../components/sections/Footer';
import SEO from '../components/ui/SEO';

const Fiestas = () => {
  const pageReveal = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  const blurredFestivals = [
    {
      title: "12 de Diciembre",
      date: "Diciembre",
      desc: "Nuestra fiesta patronal gigante en honor a la Virgen de Guadalupe. Peregrinaciones, danzas autóctonas y fuegos pirotécnicos.",
      img: "/Imagenes/fiestas/fiestasprincipal.webp",
      span: "lg:col-span-1"
    },
    {
      title: "Carnaval de la Montaña",
      date: "Febrero / Marzo",
      desc: "Coloridos desfiles tradicionales, comparsas vestidas con trajes típicos bordados y máscaras artesanales talladas a mano.",
      img: "/Imagenes/fiestas/fiestas1.webp",
      span: "lg:col-span-2"
    },
    {
      title: "Semana Santa Alpinista",
      date: "Marzo / Abril",
      desc: "Una conmemoración solemne e impresionante en la que los habitantes realizan viacrucis en senderos ecológicos y cumbres del bosque.",
      img: "/Imagenes/fiestas/fiestas2.webp",
      span: "lg:col-span-2"
    },
    {
      title: "Identidad y Tradición",
      date: "Noviembre",
      desc: "Concurso de ofrendas monumentales, desfile de catrinas y rituales del Día de Muertos con respeto ancestral.",
      img: "/Imagenes/fiestas/fiestas-4.webp",
      span: "lg:col-span-1"
    }
  ];

  const contactWhatsApp = () => {
    const phone = "5212727221953";
    const text = "¡Hola! Me gustaría obtener información sobre cómo colaborar, patrocinar o anunciar mi evento en la sección de festividades de VisitaLaPerla.com 🎊💃";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[var(--color-luxury-dark)] text-white overflow-hidden relative flex flex-col justify-between">
      <SEO
        title="Fiestas y Tradiciones | La Perla"
        description="Vive las festividades que dan vida y color a las montañas de La Perla: peregrinaciones, danzas, carnavales y celebraciones del Día de Muertos."
        image="/Imagenes/fiestas/fiestasprincipal.webp"
        url="/fiestas"
      />
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--color-luxury-primary)]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-[var(--color-luxury-light)]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Page Container */}
      <div className="container mx-auto px-6 pt-32 pb-24 relative z-10 flex-grow flex flex-col justify-center">
        
        {/* Header Block (Semi-visible) */}
        <motion.div 
          {...pageReveal}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[var(--color-luxury-light)] font-black uppercase tracking-[0.5em] text-xs mb-4 block">Cultura y Tradición</span>
          <h1 className="text-5xl lg:text-7xl font-sans font-black text-white tracking-tighter leading-none mb-6 uppercase">
            Nuestras <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)" className="italic">Fiestas</AnimatedGradientText>
          </h1>
          <p className="text-white/60 text-lg font-medium max-w-2xl mx-auto">
            Vive la fe, el color, el folclor y la alegría de nuestras celebraciones tradicionales. El latir más profundo de la montaña veracruzana.
          </p>
        </motion.div>

        {/* Content Wrapper */}
        <div className="relative max-w-6xl mx-auto w-full">
          
          {/* BACKGROUND BLURRED GRID: Fully designed but locked under blur */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 filter blur-xl opacity-20 select-none pointer-events-none">
            {blurredFestivals.map((fest, i) => (
              <div 
                key={i} 
                className={`relative rounded-[32px] overflow-hidden min-h-[250px] p-8 flex flex-col justify-end border border-white/10 bg-black/40 ${fest.span}`}
              >
                {fest.img && (
                  <img loading="lazy" src={fest.img} className="absolute inset-0 w-full h-full object-cover opacity-40" alt={fest.title} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative z-10">
                  <span className="text-xs font-black uppercase text-[var(--color-luxury-light)] tracking-wider mb-2 block">{fest.date}</span>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2">{fest.title}</h3>
                  <p className="text-white/60 text-sm">{fest.desc}</p>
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
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[var(--color-luxury-primary)]/20 rounded-full blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[var(--color-luxury-light)]/10 rounded-full blur-[60px] pointer-events-none" />

              <div className="w-16 h-16 rounded-2xl bg-[var(--color-luxury-primary)]/10 border border-[var(--color-luxury-primary)]/30 flex items-center justify-center text-[var(--color-luxury-light)]">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[var(--color-luxury-light)] text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                  Sección en Desarrollo
                </span>
                <h2 className="text-4xl lg:text-6xl font-sans font-black uppercase tracking-tighter text-white leading-none mb-6">
                  Próximamente
                </h2>
                <p className="text-white/80 font-medium text-base lg:text-lg leading-relaxed max-w-xl mx-auto">
                  Estamos preparando la experiencia multimedia interactiva definitiva de nuestras festividades. Muy pronto podrás ver galerías completas de videos de las comparsas, desfiles, fuegos pirotécnicos y mapas de eventos locales.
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
                  Patrocinar / Anunciar Fiestas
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

export default Fiestas;
