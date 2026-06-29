import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import { MessageCircle, Map, Mountain, Heart, Users, Download, Mail, Phone, MapPin, MousePointerClick, User, Calendar, Home, Compass, Utensils, Sparkles } from 'lucide-react';
import Panorama360 from '../components/ui/Panorama360';
import EventsNoria from '../components/ui/EventsNoria';
import VideoSection from '../components/ui/VideoSection';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import CinemaGallery from '../components/ui/CinemaGallery';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import ScrollRevealStory from '../components/sections/ScrollRevealStory';

const VillasPico = () => {
  const [isNight, setIsNight] = useState(false);
  const [activeEvent, setActiveEvent] = useState(0);
  const [filter, setFilter] = useState('Todas');
  const [showAllCabins, setShowAllCabins] = useState(false);

  const eventsData = [
    { id: 1, title: 'Bodas de Ensueño', image: encodeURI('/Imagenes/villaspico/Villaspico-12.webp'), desc: 'Un escenario inigualable para el día más importante de tu vida.' },
    { id: 2, title: 'Retiros & Yoga', image: encodeURI('/Imagenes/villaspico/Villaspico-13.webp'), desc: 'Conecta con tu interior respirando aire 100% puro.' },
    { id: 3, title: 'Eventos Corporativos', image: encodeURI('/Imagenes/villaspico/Villaspico-14.webp'), desc: 'Innova y fortalece a tu equipo en un entorno diferente.' },
    { id: 4, title: 'Cenas Románticas', image: encodeURI('/Imagenes/villaspico/Villaspico-15.webp'), desc: 'Bajo el cielo más estrellado de Veracruz, junto al fuego.' }
  ];

  const cabinsData = [
    { id: 1, name: 'Villa Glamping', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-2-3.webp'), desc: 'La experiencia de acampar con el confort de una villa. Ideal para parejas.' },
    { id: 2, name: 'Villa Habitación', type: 'Parejas', capacity: '3 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-3-2-2.webp'), desc: 'Cómoda y práctica, perfecta para estancias románticas o pequeñas familias.' },
    { id: 3, name: 'Villa Sencilla Plus', type: 'Parejas', capacity: '3 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-3-2.webp'), desc: 'Un espacio acogedor con detalles adicionales para mayor confort en la montaña.' },
    { id: 4, name: 'Villa Deluxe', type: 'Parejas', capacity: '3 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-12.webp'), desc: 'Acabados premium y una ubicación privilegiada para disfrutar del Citlaltépetl.' },
    { id: 5, name: 'Villa Comfort', type: 'Familiares', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-14.webp'), desc: 'Diseño pensado para el descanso total con espacios amplios y cálidos.' },
    { id: 6, name: 'Villa Familiar', type: 'Familiares', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-6.webp'), desc: 'El refugio ideal para crear recuerdos en familia rodeados de bosque.' },
    { id: 7, name: 'Villa Duplex', type: 'Familiares', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-13.webp'), desc: 'Dos niveles de comodidad y vistas increíbles en cada despertar.' },
    { id: 8, name: 'Villa Oyamel', type: 'Familiares', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-15.webp'), desc: 'Amplia cabaña rodeada de bosque, perfecta para grupos medianos.' },
    { id: 9, name: 'Villa Sencilla', type: 'Familiares', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-2-3.webp'), desc: 'Espaciosa y funcional, ideal para compartir momentos inolvidables.' },
    { id: 10, name: 'Villa Bonilla', type: 'Grupos', capacity: '12 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-6.webp'), desc: 'Cabaña de gran capacidad para familias extendidas o retiros privados.' },
    { id: 11, name: 'Albergue Comunitario', type: 'Grupos', capacity: '30 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-14.webp'), desc: 'Ideal para excursiones, escuelas y grupos grandes que buscan aventura.' }
  ];

  const categories = ['Todas', 'Parejas', 'Familiares', 'Grupos'];
  const filteredCabins = filter === 'Todas' ? cabinsData : cabinsData.filter(c => c.type === filter);
  const visibleCabins = showAllCabins ? filteredCabins : filteredCabins.slice(0, 3);

  const villasColors = {
    primary: 'var(--color-pico-primary)',
    secondary: 'var(--color-pico-light)',
    accent: 'var(--color-pico-accent)',
    bg: 'var(--color-pico-bone)',
    dark: 'var(--color-pico-dark)'
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };
  // Scroll logic for the Infinite Zoom (Preserved feature upgraded to Storytelling)

    const expansionRef = useRef(null);
  // Scroll logic for the Infinite Zoom (Preserved feature upgraded to Storytelling)
  const { scrollYProgress: expansionProgress } = useScroll({
    target: expansionRef,
    offset: ["start start", "end end"]
  });

  const [showStory, setShowStory] = useState(false);
  useMotionValueEvent(expansionProgress, "change", (latest) => {
    setShowStory(latest > 0.35);
  });

  const focalWidth = useTransform(expansionProgress, [0.0, 0.4], ["35vw", "100vw"]);
  const focalHeight = useTransform(expansionProgress, [0.0, 0.4], ["55vh", "100vh"]);
  const focalRadius = useTransform(expansionProgress, [0.0, 0.4], ["24px", "0px"]);
  const focalScale = useTransform(expansionProgress, [0.0, 0.7], [1, 1.05]);
  const sideOpacity = useTransform(expansionProgress, [0.0, 0.25], [0.85, 0]);
  const sideXLeft = useTransform(expansionProgress, [0.0, 0.25], ["0vw", "-22vw"]);
  const sideXRight = useTransform(expansionProgress, [0.0, 0.25], ["0vw", "22vw"]);
  const overlayOpacity = useTransform(expansionProgress, [0, 0.4, 0.45, 1], [0, 0, 1, 1]);
  
  const title1Y = useTransform(expansionProgress, [0.45, 0.5], [40, 0]);
  const title1Opacity = useTransform(expansionProgress, [0, 0.45, 0.5, 1], [0, 0, 1, 1]);
  
  const title2Y = useTransform(expansionProgress, [0.5, 0.55], [40, 0]);
  const title2Opacity = useTransform(expansionProgress, [0, 0.5, 0.55, 1], [0, 0, 1, 1]);
  
  const textY = useTransform(expansionProgress, [0.55, 0.6], [40, 0]);
  const textOpacity = useTransform(expansionProgress, [0, 0.55, 0.6, 1], [0, 0, 1, 1]);
  
  const btnOpacity = useTransform(expansionProgress, [0, 0.6, 0.65, 1], [0, 0, 1, 1]);
  const btnY = useTransform(expansionProgress, [0.6, 0.65], [40, 0]);

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    const phone = "5212727221953"; 
    const text = `¡Hola Villas Pico! 👋%0A%0AMe gustaría solicitar disponibilidad para una estancia:%0A%0A👤 *Nombre:* ${data.name}%0A🏡 *Hospedaje:* ${data.villa}%0A📅 *Fecha:* ${data.date}%0A👥 *Personas:* ${data.guests}%0A%0A*Notas:* ${data.message}%0A%0A¡Muchas gracias!`;
    
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <main className={`transition-colors duration-1000 ${isNight ? 'bg-[var(--color-pico-primary)] text-white' : 'bg-[var(--color-pico-bone)] text-[var(--color-pico-dark)]'}`}>
      
      {/* 1. Hero Parallax */}
      <div className="section-pico relative">
        <Hero 
          title={<>Villas<br /><AnimatedGradientText colorFrom="var(--color-pico-primary)" colorTo="var(--color-pico-light)">Pico</AnimatedGradientText></>}
          subtitle="El único resort de aventura y descanso en las faldas del volcán Pico de Orizaba."
          badge="Hospedaje de Montaña · La Perla"
          buttonColorClass="btn-rainbow-pico btn-variant-dark"
          actionText="Reservar Ahora"
          onActionClick={() => document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <AnimatePresence mode="wait">
              {!isNight ? (
                <motion.div 
                  key="day"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 z-0 shadow-inner block"
                  style={{
                     backgroundImage: `url(${encodeURI('/Imagenes/villaspico/villashero.webp')})`, 
                     backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center'
                  }}
                />
              ) : (
                <motion.div 
                  key="night"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 z-0 shadow-inner block"
                  style={{
                     backgroundImage: `url(${encodeURI('/Imagenes/villaspico/villasheronoche.webp')})`, 
                     backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center'
                  }}
                />
              )}
            </AnimatePresence>
          }
        />
        {/* Toggle Night (Preserved functionality) */}
        <button 
          onClick={() => setIsNight(!isNight)}
          className="absolute bottom-10 right-10 z-20 flex flex-col items-center gap-4 group"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 group-hover:text-white transition-colors text-right">
            {isNight ? 'Volver al Amanecer' : 'Admira el Cielo Estrellado'}
          </span>
        </button>
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-pico-dark)]" 
        stats={[
          { value: "3400", suffix: " m", label: "msnm" },
          { value: "12", suffix: "", label: "Cabañas" },
          { value: "80", suffix: "", label: "Huéspedes" },
          { value: "365", suffix: "", label: "Días Abierto" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-pico-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-pico-dark)] mb-6 uppercase tracking-tighter">
            Tienes que <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">Vivirlo</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 font-medium leading-relaxed">
            Las fotos no bastan. Siente el frío estimulante de la montaña, escucha el viento entre los pinos y experimenta la inmensidad de dormir al pie del volcán más grande de México.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        items={[
          {
            src: encodeURI("/videos/villaspico/video1.mp4"),
            poster: encodeURI("/Imagenes/villaspico/Villaspico-2-3.webp"),
            title: "Aventura",
            subtitle: "Actividades extremas y senderismo en el volcán."
          },
          {
            src: encodeURI("/videos/villaspico/video2.mp4"),
            poster: encodeURI("/Imagenes/villaspico/Villaspico-3-2.webp"),
            title: "Descanso",
            subtitle: "Cabañas rústicas y glamping a 3,400 metros de altura."
          },
          {
            src: encodeURI("/videos/villaspico/video3.mp4"),
            poster: encodeURI("/Imagenes/villaspico/Villaspico-6.webp"),
            title: "Naturaleza",
            subtitle: "Bosques, miradores y un cielo estrellado inolvidable."
          }
        ]}
      />

      {/* 5. Bento Box de Atracciones */}
      <section className="py-24 bg-[var(--color-pico-bone)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block" style={{ color: villasColors.primary }}>Exclusividad en las Nubes</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-pico-dark)] mb-6">
               Experiencias & <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">Atracciones</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-pico-dark)]/80 max-w-3xl mx-auto leading-relaxed font-medium">
                Más que hospedaje: tu santuario en el Citlaltépetl. Desconecta de la rutina, respira el aire más puro de México y atrévete a vivir aventuras extremas o simplemente relajarte por encima de las nubes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/villaspico/actividades.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Actividades" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Actividades</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-pico-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-pico-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Tirolesa, senderismo y aventura en el volcán.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/villaspico/comida.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Comida" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Comida</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-pico-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-pico-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Restaurante con auténtico sabor de montaña.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/villaspico/villas.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Villas" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Villas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-pico-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-pico-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Cabañas y glamping diseñados para tu confort.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/villaspico/comodidad.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Comodidad" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Comodidad</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-pico-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-pico-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Relajación absoluta a 3,400 metros sobre el mar.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5.5. Cabañas Grid */}
      <section className="py-24 bg-[var(--color-pico-bone)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
             <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-pico-accent)]">12 Refugios Únicos</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-pico-dark)] mb-6">
                Encuentra tu <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">Cabaña Ideal</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 max-w-3xl mx-auto leading-relaxed font-medium">
                Ya sea una escapada romántica o un viaje familiar, contamos con la opción perfecta para ti. Disfruta de acabados rústicos, chimeneas cálidas y vistas panorámicas que te harán olvidar el estrés diario.
             </p>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => { setFilter(cat); setShowAllCabins(false); }}
                className={`px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all duration-300 ${filter === cat ? 'bg-[var(--color-pico-primary)] text-[var(--color-pico-dark)] shadow-xl scale-105' : 'bg-transparent border border-[var(--color-pico-dark)]/20 text-[var(--color-pico-dark)]/60 hover:bg-[var(--color-pico-dark)]/10 shadow-sm'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {visibleCabins.map(cabin => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={cabin.id}
                  className="bg-[var(--color-pico-bone)] rounded-[30px] overflow-hidden shadow-xl group cursor-pointer border border-gray-100"
                >
                   <div className="relative h-64 overflow-hidden">
                     <img loading="lazy" src={cabin.img} alt={cabin.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                     <div className="absolute top-4 right-4 bg-[var(--color-pico-bone)] border border-[var(--color-pico-dark)]/10 shadow-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-pico-dark)] shadow-sm">
                       {cabin.type}
                     </div>
                   </div>
                   <div className="p-8">
                     <h3 className="text-2xl font-sans font-black uppercase italic text-[var(--color-pico-dark)] mb-2">{cabin.name}</h3>
                     <p className="text-[var(--color-pico-dark)]/60 mb-6 min-h-[50px] font-medium">{cabin.desc}</p>
                     <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                        <div className="flex items-center gap-2 text-[var(--color-pico-dark)]/80 font-medium">
                          <Users size={18} className="text-[var(--color-pico-primary)]" /> {cabin.capacity}
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-pico-primary)] font-bold uppercase text-sm hover:text-[var(--color-pico-dark)] transition-colors flex items-center gap-1">
                          Reservar <Compass size={14} />
                        </button>
                     </div>
                   </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          <div className="mt-16 text-center">
             {filteredCabins.length > 3 && (
               <button 
                  onClick={() => setShowAllCabins(!showAllCabins)}
                  className="px-10 py-4 rounded-full border-2 border-[var(--color-pico-primary)] text-[var(--color-pico-dark)] font-black uppercase tracking-widest hover:bg-[var(--color-pico-primary)] transition-all duration-300"
               >
                  {showAllCabins ? 'Ver menos cabañas' : 'Desplegar todas las cabañas'}
               </button>
             )}
             <p className="text-[var(--color-pico-dark)]/60 italic font-medium mt-6">* Contamos con 11 opciones únicas de hospedaje adaptadas para cualquier ocasión.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax Scrolldown 1 */}
      <ParallaxDivider image={encodeURI("/Imagenes/villaspico/panoramica1.webp")} />

      {/* 7. Video Section (Full Screen) */}
            <section className="py-32 bg-[var(--color-pico-bone)] text-[var(--color-pico-dark)]">
        <div className="container mx-auto px-6 text-center">
             <motion.div {...revealProps}>
               <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-pico-dark)] tracking-tighter uppercase italic mb-6">
                  Magia en <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">Movimiento</AnimatedGradientText>
               </h2>
               <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium mb-10 max-w-2xl mx-auto">
                 Siente la inmensidad del Citlaltépetl desde las alturas. Conoce un adelanto de los senderos y vistas que te esperan en Villas Pico.
               </p>
               <div className="max-w-5xl mx-auto aspect-video rounded-[40px] overflow-hidden shadow-2xl bg-slate-950 flex items-center justify-center relative">
                   <p className="absolute text-white/50 font-bold uppercase tracking-widest">Aquí irá el video de YouTube</p>
               </div>
             </motion.div>
        </div>
      </section>

      {/* 8. Cuadro Blanco (Texto Descriptivo) */}
      <section className="py-24 bg-[var(--color-pico-bone)] text-center">
         <motion.div {...revealProps} className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-pico-dark)] tracking-tighter uppercase italic mb-6">
               Inmersión en <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">360°</AnimatedGradientText>
            </h2>
            <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium mb-10">
               Navega a través de nuestras instalaciones y explora cada rincón de Villas Pico. Siente la inmensidad del volcán mediante nuestro recorrido virtual interactivo.
            </p>
         </motion.div>
      </section>

      {/* 9. Imagen 360 */}
      <section className="bg-[var(--color-pico-dark)] relative group">
        <Panorama360 imagePath={encodeURI("/Imagenes/villaspico/Villaspico360.jpg")} placeholderPath={encodeURI("/Imagenes/villaspico/panoramica1.webp")} title="Inmersión Villas Pico" height="100vh" />
      </section>      {/* 11.5. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-pico-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-white">
               Eventos en las <AnimatedGradientText colorFrom="var(--color-pico-primary)" colorTo="var(--color-pico-light)">Alturas</AnimatedGradientText>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mt-6 font-medium">
              Celebra momentos únicos. Bodas, retiros y eventos inolvidables en la inmensidad del volcán.
            </p>
          </div>
        </div>
        
        {/* Render the 3D Carousel instead of expandable cards */}
        <EventsNoria items={eventsData} />
      </section>

      {/* 9.5 White Separator Section */}
      <section className="py-24 bg-[var(--color-pico-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-pico-dark)] mb-6 uppercase tracking-tighter">La Magia del Gigante</h2>
           <p className="text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium">
              Anclados en la inmensidad del Citlaltépetl. Siente la energía y la paz de la montaña más imponente de México.
           </p>
        </div>
      </section>

      <ParallaxDivider image={encodeURI("/Imagenes/villaspico/panoramica2.webp")} />

      {/* Storytelling Section */}
{/* Preserved: Infinite Scroll Expansion (Now the Storytelling Section) */}
      <section ref={expansionRef} className="h-[800vh] bg-[var(--color-pico-bone)] relative">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Left Wing */}
            <motion.div 
              style={{ opacity: sideOpacity, x: sideXLeft }} 
              className="absolute left-[10%] top-[20%] z-10 pointer-events-none"
            >
              <img loading="lazy" src="/Imagenes/villaspico/Villaspico-12.webp" 
                className="w-[18vw] h-[45vh] object-cover rounded-3xl shadow-2xl -rotate-12" 
                alt="Left background"
              />
            </motion.div>

            {/* Central Focal Card & Image */}
            <motion.div 
              style={{ width: focalWidth, height: focalHeight, borderRadius: focalRadius }}
              className="relative z-40 shadow-2xl overflow-hidden bg-slate-900"
            >
              <motion.img 
                style={{ scale: focalScale }} 
                src="/Imagenes/villaspico/villaspicostory.webp" 
                className="w-full h-full object-cover" 
                alt="Main Villas" 
              />
              
              {/* Revealed Text Content overlayed on the image */}
              <div 
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 z-50 pointer-events-none"
              >
                 {showStory && (
                   <>
                     <motion.div initial={{ opacity: 0 }} style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black/45 backdrop-blur-[3px] pointer-events-auto" />
                     
                     <h2 className="text-5xl lg:text-8xl font-sans font-black text-white uppercase italic tracking-tighter leading-none mb-6 relative z-10">
                       <motion.span initial={{ opacity: 0 }} style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>Un Hogar</motion.span>
                       <br />
                       <motion.span initial={{ opacity: 0 }} style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                         <AnimatedGradientText colorFrom="var(--color-pico-primary)" colorTo="var(--color-pico-light)">En Las Nubes</AnimatedGradientText>
                       </motion.span>
                     </h2>
                     
                     <motion.p initial={{ opacity: 0 }} style={{ y: textY, opacity: textOpacity }} className="text-white max-w-xl mx-auto leading-relaxed font-medium text-sm md:text-lg mb-10 relative z-10">
                       La montaña te espera con aventura y paz absoluta. Ven a vivir el volcán.
                     </motion.p>
                     
                     <motion.a 
                       initial={{ opacity: 0 }}
                       style={{ y: btnY, opacity: btnOpacity }}
                       href="/villaspico.pdf"
                       target="_blank"
                       rel="noopener noreferrer"
                       className="relative z-10 pointer-events-auto px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[var(--color-pico-primary)] text-white hover:bg-[var(--color-pico-light)]"
                     >
                       <Download size={20} />
                       Descargar Guía
                     </motion.a>
                   </>
                 )}
              </div>
            </motion.div>

            {/* Right Wing */}
            <motion.div 
              style={{ opacity: sideOpacity, x: sideXRight }} 
              className="absolute right-[10%] top-[20%] z-10 pointer-events-none"
            >
              <img loading="lazy" src="/Imagenes/villaspico/Villaspico-13.webp" 
                className="w-[18vw] h-[45vh] object-cover rounded-3xl shadow-2xl rotate-12" 
                alt="Right background"
              />
            </motion.div>

          </div>
        </div>
      </section>

      

      {/* 12. Galeria */}
      <section className="py-24 bg-[var(--color-pico-bone)]">
        <div className="container mx-auto px-6">
           <h2 className="text-4xl font-sans font-black text-center mb-16 uppercase italic">Galería del <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">Recuerdo</AnimatedGradientText></h2>
           <div className="px-4">
              <CinemaGallery images={[
                '/Imagenes/villaspico/Villaspico-12.webp',
                '/Imagenes/villaspico/Villaspico-13.webp',
                '/Imagenes/villaspico/Villaspico-14.webp',
                '/Imagenes/villaspico/Villaspico-15.webp',
                '/Imagenes/villaspico/Villaspico-2-3.webp',
                '/Imagenes/villaspico/Villaspico-3-2-2.webp',
                '/Imagenes/villaspico/Villaspico-3-2.webp',
                '/Imagenes/villaspico/Villaspico-6.webp'
              ]} />
           </div>
        </div>
      </section>

      {/* Contact Section */}
{/* 14. Reservas / Contacto (Unified Style) */}
      <section id="reservar" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/villaspico/villaspicoreserva.jpg")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-5xl lg:text-6xl font-sans font-black uppercase italic mb-10 text-center">Asegura tu <AnimatedGradientText colorFrom="var(--color-pico-primary)" colorTo="var(--color-pico-light)">Lugar</AnimatedGradientText></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Home size={12} /> Hospedaje</label>
                   <select required name="villa" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all">
                      <option value="" className="bg-[var(--color-pico-primary)]">Selecciona una opción...</option>
                      <option value="Villa Deluxe" className="bg-[var(--color-pico-primary)]">Villa Deluxe</option>
                      <option value="Villa Familiar" className="bg-[var(--color-pico-primary)]">Villa Familiar</option>
                      <option value="Glamping" className="bg-[var(--color-pico-primary)]">Glamping</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-2xl font-black italic bg-gradient-to-r from-[var(--color-pico-primary)] to-[var(--color-pico-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-pico-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">+52 272 722 1953</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-pico-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@villaspico.mx</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-pico-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Faldas del Pico, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Villas Pico" paletteCategory="adventure" />

    </main>
  );
};

export default VillasPico;
