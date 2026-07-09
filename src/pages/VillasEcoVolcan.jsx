import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { MessageCircle, MapPin, Phone, Mail, User, Users, Calendar, Compass } from 'lucide-react';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Panorama360 from '../components/ui/Panorama360';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import EventsNoria from '../components/ui/EventsNoria';
import MosaicStoryReveal from '../components/sections/MosaicStoryReveal';
import VideoSection from '../components/ui/VideoSection';
import SEO from '../components/ui/SEO';

// --- Subcomponente para el Hover de Imágenes en Cabañas ---
const CabinCard = ({ cabin }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  const allImages = [cabin.img, ...(cabin.hoverImages || [])];

  useEffect(() => {
    let interval;
    if (isHovered && allImages.length > 1) {
      interval = setInterval(() => {
        setImgIndex((prev) => (prev + 1) % allImages.length);
      }, 1500); 
    } else {
      setImgIndex(0); 
    }
    return () => clearInterval(interval);
  }, [isHovered, allImages.length]);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-[var(--color-eco-bone)] rounded-[30px] overflow-hidden shadow-xl group cursor-pointer border border-gray-100 flex flex-col h-[400px]"
    >
        <div className="relative h-[70%] w-full overflow-hidden bg-gray-200 shrink-0">
          <AnimatePresence mode="popLayout">
            <motion.img 
              key={imgIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              loading="lazy" 
              src={allImages[imgIndex]} 
              alt={cabin.name} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
          </AnimatePresence>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-eco-dark)] shadow-sm z-10">
            {cabin.type}
          </div>
          {allImages.length > 1 && (
             <div className="absolute bottom-4 right-4 flex gap-1 z-10">
                {allImages.map((_, i) => (
                   <div key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === imgIndex ? 'bg-white scale-125' : 'bg-white/50'}`} />
                ))}
             </div>
          )}
        </div>
        <div className="p-4 flex flex-col flex-1 h-[30%]">
          <h3 className="text-lg font-sans font-black uppercase text-[var(--color-eco-dark)] mb-1 truncate">{cabin.name}</h3>
          <p className="text-slate-500 mb-2 text-xs line-clamp-2">{cabin.desc}</p>
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-auto">
            <div className="flex items-center gap-1 text-[var(--color-eco-dark)]/80 font-medium text-xs">
              <Users size={14} className="text-[var(--color-eco-primary)]" /> {cabin.capacity}
            </div>
            <button onClick={(e) => { e.stopPropagation(); document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-eco-primary)] font-bold uppercase text-xs hover:text-[var(--color-eco-dark)] transition-colors flex items-center gap-1">
              Reservar <Compass size={12} />
            </button>
          </div>
        </div>
    </motion.div>
  );
};

const VillasEcoVolcan = () => {
  
  const basePath = "/Imagenes/villasecodelvolcan";

  const cabinsData = [
    { id: 1, name: 'Glamping Orizaba', desc: 'Conexión natural bajo las estrellas.', type: 'glamping', capacity: '2 Personas', img: encodeURI(`${basePath}/cabanas/glamping.webp`), hoverImages: [`${basePath}/cabanas/glamping2.webp`] },
    { id: 2, name: 'Glamping Citlaltépetl', desc: 'Vistas al volcán desde tu cama.', type: 'glamping', capacity: '2 Personas', img: encodeURI(`${basePath}/cabanas/glamping_segunda.webp`), hoverImages: [`${basePath}/cabanas/glamping.webp`] },
    { id: 3, name: 'Eco Familiar', desc: 'Amplitud y comodidad para la familia.', type: 'familiares', capacity: '6 Personas', img: encodeURI(`${basePath}/cabanas/familiar.webp`), hoverImages: [`${basePath}/cabanas/familiar2.webp`, `${basePath}/cabanas/familiar3.webp`] }
  ];

  const eventsData = [
    { title: "Senderismo al Volcán", desc: "Recorre la montaña y siente la brisa fresca del volcán.", image: encodeURI(`${basePath}/atracciones/Villas Eco del Volcan-2.webp`), buttonText: 'Reservar' },
    { title: "Mirador del Corazón", desc: "Sube a nuestro icónico mirador y captura momentos inolvidables.", image: encodeURI(`${basePath}/atracciones/buena.webp`), buttonText: 'Reservar' },
    { title: "Cielo Estrellado", desc: "Disfruta de la noche al aire libre bajo las estrellas.", image: encodeURI(`${basePath}/atracciones/lince-7-2.webp`), buttonText: 'Reservar' },
    { title: "Vista al Pico", desc: "Despierta con la inmensidad del volcán en tu ventana.", image: encodeURI(`${basePath}/atracciones/apoyo.jpeg`), buttonText: 'Reservar' },
  ];

  const photos = [
    `${basePath}/atracciones/WhatsApp Image 2026-06-25 at 17.57.09.jpeg`,
    `${basePath}/atracciones/WhatsApp Image 2026-06-25 at 17.57.10.jpeg`,
    `${basePath}/atracciones/WhatsApp Image 2026-06-25 at 17.57.46 (1).jpeg`,
    `${basePath}/atracciones/WhatsApp Image 2026-06-25 at 17.57.46.jpeg`,
    `${basePath}/atracciones/Centro Misionero-2-2.webp`,
    `${basePath}/atracciones/Centro Misionero-3.webp`,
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
    const phone = "5212285808184";
    const text = `¡Hola Villas Eco del Volcán! 🌋\n\nMe gustaría solicitar información:\n\n👤 *Nombre:* ${data.name}\n📅 *Fecha:* ${data.date}\n👥 *Personas:* ${data.guests}\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <main className="bg-[var(--color-eco-bone)] text-[var(--color-eco-dark)] overflow-x-clip font-sans">
      <SEO 
        title="Villas Eco del Volcán | La Perla"
        description="Una noche bajo las estrellas del volcán. Experimenta el balance perfecto entre confort y respeto por la naturaleza con nuestras cabañas para glamping."
        image="/Imagenes/villasecodelvolcan/ecodelvolcanhero.webp"
        url="/villas-eco-volcan"
      />
      
      {/* 1. Hero Parallax */}
      <div className="section-eco block relative h-screen">
        <Hero 
          title={<>Villas<br />Eco del<br /><AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Volcán</AnimatedGradientText></>}
          subtitle="Una noche bajo las estrellas del volcán."
          badge="Nuevo Centro Turístico · La Perla"
          buttonColorClass="btn-rainbow-eco btn-variant-dark"
          actionText="Reservar ahora"
          onActionClick={() => document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-center" style={{ backgroundImage: `url("${encodeURI('/Imagenes/villasecodelvolcan/ecodelvolcanhero.webp')}")` }}>
               <div className="absolute inset-0 bg-[var(--color-eco-dark)]/50" />
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-eco-primary)]" 
        accentColorClass="text-[var(--color-eco-accent)]"
        stats={[
          { value: "3600", suffix: "m", label: "Altitud" },
          { value: "3", suffix: "", label: "Cabañas nuevas" },
          { value: "2", suffix: "", label: "Para Glamping" },
          { value: "1", suffix: "", label: "Mirador de Corazón" }
        ]} 
      />

      {/* 2.5 Text Intro */}
      <section className="py-24 px-6 bg-[var(--color-eco-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-eco-dark)] mb-6 uppercase tracking-tighter">
            Conecta con la <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Tierra</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-eco-dark)]/80 font-medium leading-relaxed">
            Un diseño sustentable que abraza la majestuosidad del volcán. Experimenta el balance perfecto entre confort y respeto por la naturaleza.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) - USING DUMMY VIDEOS */}
      <StickyVideoScroll
        palette="eco"
        items={[
          {
            src: encodeURI("/videos/Villas Eco del Volcan/v1.mp4"),
            poster: encodeURI(`${basePath}/bentobox/entorno.webp`),
            title: "El eco del silencio",
            subtitle: "Un diseño sustentable que abraza la inmensidad de la montaña, donde la paz es absoluta."
          },
          {
            src: encodeURI("/videos/Villas Eco del Volcan/v2.mp4"),
            poster: encodeURI(`${basePath}/bentobox/paz.webp`),
            title: "Bajo un mar de estrellas",
            subtitle: "A 3,600 metros de altura, las luces de Orizaba se funden con el firmamento al caer la noche."
          },
          {
            src: encodeURI("/videos/Villas Eco del Volcan/v3.mp4"),
            poster: encodeURI(`${basePath}/bentobox/refugio.webp`),
            title: "Un respiro profundo",
            subtitle: "Descubre el refugio perfecto para desconectar del ruido de la ciudad y volver a la tierra."
          }
        ]}
        palette="eco"
      />

      {/* 4. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-eco-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10">
            <span className="text-[var(--color-eco-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Magia & Entorno</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-eco-dark)] uppercase tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-eco-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Descubre actividades y espacios creados para renovar tu energía al aire libre.
            </p>
          </div>
          
          {/* Bento Grid con el layout matemático perfecto 8-4x2-4-4 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            {/* Elemento Grande: 8 columnas */}
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${basePath}/bentobox/refugio.webp`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Cabañas y Glamping" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-eco-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-eco-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Nuevo Refugio</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Hospédate en nuestras nuevas cabañas y tiendas de glamping bajo las estrellas del volcán.</p>
                 </div>
               </div>
            </motion.div>
            
            {/* Elemento Alto: 4 columnas, 2 filas */}
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${basePath}/bentobox/entorno.webp`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Mirador con Corazón" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-eco-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-eco-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Entorno Romántico</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">El lugar perfecto para parejas, asómate al icónico mirador y vive la montaña de cerca.</p>
                 </div>
               </div>
            </motion.div>
            
            {/* Elemento Pequeño: 4 columnas */}
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${basePath}/bentobox/paz.webp`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Paz y Tranquilidad" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-eco-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-eco-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Paz y Tranquilidad</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Un lugar íntimo, tranquilo y recién estrenado. Diseñado para ofrecer una pausa en la rutina.</p>
                 </div>
               </div>
            </motion.div>
            
            {/* Elemento Pequeño: 4 columnas */}
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${basePath}/bentobox/sabor.webp`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Cena Mágica" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-eco-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-eco-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Sabor de Montaña</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Degusta la gastronomía local mientras observas la majestuosidad del valle al anochecer.</p>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Hospedaje (Cabins Grid) */}
      <section id="cabañas" className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-eco-primary)]">Tu Refugio en la Altura</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-[var(--color-eco-dark)] mb-6">
               Hospedaje <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Eco-Chic</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-eco-dark)]/80 max-w-2xl mx-auto leading-relaxed font-medium">
               Acabados rústicos, energía sustentable y comodidades modernas.
            </p>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <AnimatePresence>
              {cabinsData.map((cabin) => (
                <CabinCard key={cabin.id} cabin={cabin} />
              ))}
            </AnimatePresence>
          </motion.div>
          
          <div className="mt-16 text-center">
             <p className="text-[var(--color-eco-dark)]/60 font-medium mt-6">* Pasa el ratón sobre la imagen de una cabaña para ver su interior.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax 1 */}
      <ParallaxDivider image={encodeURI(`${basePath}/parallax1.webp`)} />

      {/* 7. YouTube Cinematográfico (Placeholder) */}
      <section className="py-32 bg-[var(--color-eco-bone)] px-6 text-center">
        <div className="container mx-auto max-w-5xl">
             <span className="text-[var(--color-eco-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Conoce Nuestro Espacio</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-eco-dark)] tracking-tighter uppercase mb-6">
                Vive el <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Volcán</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-eco-dark)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
               Dale play al siguiente video y descubre el nuevo centro turístico de La Perla.
             </p>
             <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black flex items-center justify-center relative">
                 <p className="absolute text-white/50 font-bold uppercase tracking-widest text-sm md:text-base">Próximamente: Video de YouTube</p>
                 {/* Aquí se incrustará el iframe de YouTube cuando el enlace esté listo */}
             </div>
        </div>
      </section>

      {/* 8. Text Intro to Events */}
      <section className="py-24 bg-[var(--color-eco-bone)] px-6 text-center">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-eco-dark)] tracking-tighter uppercase mb-6">
                Descubre más <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Actividades</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-eco-dark)]/80 leading-relaxed font-medium mb-10">
                La aventura y la tranquilidad coexisten en Villas Eco del Volcán.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 10. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-eco-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-white">
               Actividades en <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">El Volcán</AnimatedGradientText>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mt-6 font-medium">
              Vive momentos mágicos con la mejor vista de la sierra y un entorno lleno de paz.
            </p>
          </div>
        </div>
        
        <EventsNoria items={eventsData} palette="eco" />
      </section>

      {/* 11. White Separator Section */}
      <section className="py-24 bg-[var(--color-eco-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <span className="text-[var(--color-eco-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Tu Refugio Ideal</span>
           <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-eco-dark)] mb-6 uppercase italic tracking-tighter">Para <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Quién</AnimatedGradientText></h2>
           <div className="w-16 h-1 bg-[var(--color-eco-primary)]/20 mx-auto mb-8" />
           <p className="text-xl text-[var(--color-eco-dark)]/80 leading-relaxed font-medium">
              Para quien valora lo nuevo, lo íntimo y lo tranquilo. Familias, grupos y parejas buscando conectar con la montaña y el cielo estrellado.
           </p>
        </div>
      </section>

      {/* 12. Parallax 2 */}
      <ParallaxDivider image={encodeURI(`${basePath}/parallax2.jpg`)} />

      {/* 13. Storytelling Section (Mosaico Infinite Zoom) */}
      <MosaicStoryReveal
        palette="eco"
        bgClass="bg-[var(--color-eco-bone)]"
        altPrefix="Villas Eco del Volcán"
        sideImages={[
          encodeURI(`${basePath}/galeria/WhatsApp Image 2026-06-25 at 17.57.10.jpeg`),
          encodeURI(`${basePath}/galeria/WhatsApp Image 2026-06-25 at 17.57.46 (1).jpeg`),
          encodeURI(`${basePath}/galeria/WhatsApp Image 2026-06-25 at 17.57.46.jpeg`),
          encodeURI(`${basePath}/galeria/WhatsApp Image 2026-06-25 at 17.57.58 (1).jpeg`),
          encodeURI(`${basePath}/galeria/apoyo.jpeg`),
          encodeURI(`${basePath}/galeria/apoyo4.jpeg`),
        ]}
        centralImage={encodeURI(`${basePath}/storytelling.webp`)}
        titlePre="Despierta en"
        titleHighlight="La Cumbre"
        description="Vive la montaña de una forma única y completamente sustentable."
        pdfLink="#"
        pdfLabel="Descargar Guía"
      />

      {/* 12. Grid Gallery */}
      <section id="galeria" className="bg-[var(--color-eco-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                  <span className="text-[var(--color-eco-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-serif font-black text-[var(--color-eco-primary)] uppercase tracking-tighter">Memorias del <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Volcán</AnimatedGradientText></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={photos} />
              </div>
          </div>
      </section>

      {/* Contact Section */}
      <section id="reservar" className="relative py-40 overflow-hidden bg-[var(--color-eco-dark)]">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI(`${basePath}/parallax2.jpg`)} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-[var(--color-eco-dark)]/70" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black uppercase mb-10 text-center">Asegura tu <AnimatedGradientText colorFrom="var(--color-eco-primary)" colorTo="var(--color-eco-light)">Estadía</AnimatedGradientText></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-eco-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-[var(--color-eco-dark)]/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-eco-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-eco-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-[var(--color-eco-dark)]/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-eco-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-eco-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-[var(--color-eco-dark)]/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-eco-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-serif text-2xl font-black bg-gradient-to-r from-[var(--color-eco-primary)] to-[var(--color-eco-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-eco-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">228 580 8184</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-eco-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@visitalaperla.com</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-eco-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">San Miguel Chinela, La Perla, Veracruz</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Villas Eco del Volcán" paletteCategory="eco" />

    </main>
  );
};

export default VillasEcoVolcan;
