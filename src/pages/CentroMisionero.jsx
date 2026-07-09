import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, MapPin, Phone, Mail, User, Users, Calendar, Compass } from 'lucide-react';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import ScrollRevealStory from '../components/sections/ScrollRevealStory';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import CinemaGallery from '../components/ui/CinemaGallery';
import SEO from '../components/ui/SEO';

// --- Subcomponente de Hospedaje Sobrio (CabinCard adaptado) ---
const CabinCard = ({ cabin }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-[var(--color-misionero-bone)] rounded-[30px] overflow-hidden shadow-xl group border border-[var(--color-misionero-accent)]/30 flex flex-col h-[400px]"
    >
        <div className="relative h-[70%] w-full overflow-hidden bg-gray-200 shrink-0">
          <AnimatePresence mode="popLayout">
            <motion.img 
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              loading="lazy" 
              src={cabin.img} 
              alt={cabin.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
          </AnimatePresence>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-serif uppercase text-[var(--color-misionero-primary)] shadow-sm z-10">
            {cabin.type}
          </div>
        </div>
        <div className="p-4 flex flex-col flex-1 h-[30%]">
          <h3 className="text-lg font-serif font-bold uppercase text-[var(--color-misionero-primary)] mb-1 truncate">{cabin.name}</h3>
          <p className="text-slate-500 mb-2 text-xs line-clamp-2">{cabin.desc}</p>
          <div className="flex items-center justify-between border-t border-[var(--color-misionero-accent)]/50 pt-3 mt-auto">
            <div className="flex items-center gap-1 text-[var(--color-misionero-primary)]/80 font-medium text-xs">
              <Users size={14} className="text-[var(--color-misionero-accent)]" /> {cabin.capacity}
            </div>
          </div>
        </div>
    </motion.div>
  );
};

const CentroMisionero = () => {
  
  // DUMMY DATA (to be replaced by user with actual images)
  const basePath = "/assets"; 
  const dummyImages = [
    `${basePath}/centromisionero.webp`,
    `${basePath}/panoramicavalle.webp`,
    `${basePath}/Cascadas.webp`,
    `${basePath}/villaspuertadelcielo.webp`
  ];

  const spacesData = [
    { id: 1, name: 'Hospedaje Grupal', desc: 'Espacios cómodos y tranquilos para el descanso durante retiros.', type: 'Descanso', capacity: '155 Pax', img: dummyImages[1] },
    { id: 2, name: 'Auditorio Principal', desc: 'Instalaciones preparadas para conferencias y pláticas formativas.', type: 'Formación', capacity: '160 Pax', img: dummyImages[2] },
    { id: 3, name: 'Comedor Comunitario', desc: 'Área de convivencia y alimentos con vista al valle.', type: 'Alimentos', capacity: '80 Pax', img: dummyImages[3] },
  ];

  const revealProps = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const phone = "5215578875134";
    const text = `¡Hola Centro Misionero! 🕊️\n\nMe gustaría solicitar información sobre reservaciones de retiro:\n\n👤 *Nombre:* ${data.name}\n📅 *Fechas:* ${data.date}\n👥 *Grupo:* ${data.guests} personas\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <main className="bg-[var(--color-misionero-bone)] text-[var(--color-misionero-primary)] overflow-x-clip font-serif">
      <SEO 
        title="Centro Misionero San Rafael Guízar y Valencia | La Perla"
        description="Un alto en el camino para el alma. Descubre un espacio diseñado para la reflexión profunda, alejado del ruido del mundo, administrado por los Legionarios de Cristo."
        image="/assets/centromisionero.webp"
        url="/centro-misionero"
      />
      
      {/* 1. Hero Parallax */}
      <div className="section-misionero block relative h-screen">
        <Hero 
          title={<>Centro<br /><AnimatedGradientText colorFrom="var(--color-misionero-primary)" colorTo="var(--color-misionero-accent)">Misionero</AnimatedGradientText></>}
          subtitle="Un alto en el camino para el alma."
          badge="Legionarios de Cristo · La Perla"
          buttonColorClass="btn-rainbow-misionero btn-variant-dark"
          actionText="Informes de retiro"
          onActionClick={() => document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-center" style={{ backgroundImage: `url("${encodeURI('/assets/centromisionero.webp')}")` }}>
               <div className="absolute inset-0 bg-black/40" />
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter (Dashboard) 
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-misionero-accent)] text-white" 
        accentColorClass="text-[var(--color-misionero-primary)]"
        stats={[
          { value: "155", suffix: "", label: "Hospedaje (Pax)" },
          { value: "160", suffix: "", label: "Auditorio (Pax)" },
          { value: "80", suffix: "", label: "Comedor (Pax)" },
          { value: "1", suffix: "", label: "Lugar de Paz" }
        ]} 
      />

      <section className="py-24 px-6 bg-[var(--color-misionero-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-[var(--color-misionero-primary)] mb-6 uppercase tracking-widest">
            Encuentro Espiritual en la <AnimatedGradientText colorFrom="var(--color-misionero-primary)" colorTo="var(--color-misionero-accent)">Montaña</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-misionero-primary)]/80 font-medium leading-relaxed">
            Descubre un espacio diseñado para la reflexión profunda, alejado del ruido del mundo. Explora a través de estos recorridos visuales la majestuosidad de nuestro entorno y la serenidad de nuestras instalaciones.
          </p>
        </div>
      </section>

      <StickyVideoScroll
        palette="misionero"
        items={[
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe1.mp4"),
            poster: dummyImages[1],
            title: "Contemplación",
            subtitle: "Un valle que invita al silencio interior."
          },
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe2.mp4"),
            poster: dummyImages[2],
            title: "Recogimiento",
            subtitle: "Espacios de oración y encuentro."
          },
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe3.mp4"),
            poster: dummyImages[3],
            title: "Comunidad",
            subtitle: "Retiros espirituales para la renovación del alma."
          }
        ]}
      />

      <section className="py-24 px-6 bg-[var(--color-misionero-bone)] border-t border-[var(--color-misionero-accent)]/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10">
            <span className="text-[var(--color-misionero-accent)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Nuestra Casa</span>
            <h2 className="text-5xl lg:text-7xl font-serif font-black text-[var(--color-misionero-primary)] uppercase tracking-widest max-w-4xl mx-auto mb-6">
              Espacios de <AnimatedGradientText colorFrom="var(--color-misionero-primary)" colorTo="var(--color-misionero-accent)">Reflexión</AnimatedGradientText>
            </h2>
            <p className="text-lg md:text-xl text-[var(--color-misionero-primary)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Todo lo necesario para albergar grupos, retiros y encuentros de fe.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg">
               <img loading="lazy" src={dummyImages[1]} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000" alt="Auditorio" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-widest text-white drop-shadow-lg">Gran Auditorio</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-misionero-primary)]/70 backdrop-blur-md border-t border-[var(--color-misionero-accent)]/50 px-5 md:px-6 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm">Capacidad para 160 personas, ideal para magnas conferencias y retiros multitudinarios.</p>
               </div>
            </motion.div>
            
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg">
               <img loading="lazy" src={dummyImages[2]} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000" alt="Capilla" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-widest text-white drop-shadow-lg">Oratorios</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-misionero-primary)]/70 backdrop-blur-md border-t border-[var(--color-misionero-accent)]/50 px-5 md:px-6 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm">El corazón del centro, donde el silencio habla.</p>
               </div>
            </motion.div>
            
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg">
               <img loading="lazy" src={dummyImages[3]} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000" alt="Hospedaje" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-widest text-white drop-shadow-lg">Hospedaje Grupal</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-misionero-primary)]/70 backdrop-blur-md border-t border-[var(--color-misionero-accent)]/50 px-5 md:px-6 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm">Albergue para 155 personas en un ambiente de recogimiento.</p>
               </div>
            </motion.div>
            
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg">
               <img loading="lazy" src={dummyImages[0]} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000" alt="Comedor" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-serif font-black uppercase tracking-widest text-white drop-shadow-lg">Comedor</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-misionero-primary)]/70 backdrop-blur-md border-t border-[var(--color-misionero-accent)]/50 px-5 md:px-6 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm">Atención para 80 comensales compartiendo el pan con vista al valle.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <span className="font-bold uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-misionero-accent)]">Instalaciones</span>
            <h2 className="text-5xl lg:text-7xl font-serif font-black tracking-widest uppercase text-[var(--color-misionero-primary)] mb-6">
               Descanso <AnimatedGradientText colorFrom="var(--color-misionero-primary)" colorTo="var(--color-misionero-accent)">Físico y Espiritual</AnimatedGradientText>
            </h2>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatePresence>
              {spacesData.map((cabin) => (
                <CabinCard key={cabin.id} cabin={cabin} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ParallaxDivider image={encodeURI('/assets/centromisionero.webp')} />

      <ScrollRevealStory 
        bgImage="/assets/panoramicavalle.webp"
        titlePre="Un legado de"
        titleHighlight="Fe y Servicio"
        description="Administrado por los Legionarios de Cristo, este centro se levanta como un faro de luz en lo alto de la montaña, invitando a la oración y al recogimiento espiritual."
        pdfLink="#"
        btnColorClass="bg-[var(--color-misionero-primary)] text-white hover:bg-[var(--color-misionero-accent)]"
        gradientFrom="var(--color-misionero-primary)"
        gradientTo="var(--color-misionero-accent)"
      />

      <section id="reservar" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI('/assets/centromisionero.webp')} className="w-full h-full object-cover" alt="Contacto" />
           <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-misionero-primary)]/90 via-black/80 to-[var(--color-misionero-primary)]/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-[var(--color-misionero-accent)]/20 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-black uppercase tracking-widest mb-10 text-center">Informes y <AnimatedGradientText colorFrom="var(--color-misionero-accent)" colorTo="var(--color-misionero-light)">Reservas de Retiro</AnimatedGradientText></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-misionero-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Responsable de grupo</label>
                   <input required name="name" type="text" placeholder="Nombre completo" className="w-full bg-black/20 border border-[var(--color-misionero-accent)]/30 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--color-misionero-accent)] transition-all placeholder:text-white/40" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-misionero-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Asistentes</label>
                   <input required name="guests" type="number" min="1" placeholder="Cantidad de personas" className="w-full bg-black/20 border border-[var(--color-misionero-accent)]/30 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--color-misionero-accent)] transition-all placeholder:text-white/40" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-misionero-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fechas solicitadas</label>
                   <input required name="date" type="text" placeholder="Ej: 15 al 18 de Agosto" className="w-full bg-black/20 border border-[var(--color-misionero-accent)]/30 rounded-xl px-6 py-4 text-white outline-none focus:border-[var(--color-misionero-accent)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-5 rounded-xl font-serif text-xl font-bold tracking-widest uppercase bg-[var(--color-misionero-accent)] text-[var(--color-misionero-primary)] hover:bg-white shadow-2xl flex items-center justify-center gap-4 transition-colors">
                   <MessageCircle size={24} /> Contactar por WhatsApp
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-[var(--color-misionero-accent)]/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--color-misionero-accent)]/50 rounded-full flex items-center justify-center text-[var(--color-misionero-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-widest opacity-70 font-bold">Llámanos</p><p className="text-sm font-serif">+52 55 7887 5134</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-[var(--color-misionero-accent)]/50 rounded-full flex items-center justify-center text-[var(--color-misionero-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-widest opacity-70 font-bold">Ubicación</p><p className="text-sm font-serif line-clamp-1">Chilapa, La Perla, Veracruz.</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <TouristFooter centerName="Centro Misionero" paletteCategory="misionero" phoneNumber="+52 55 7887 5134" />
      */}
    </main>
  );
};

export default CentroMisionero;
