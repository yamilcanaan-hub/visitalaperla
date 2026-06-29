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
import ScrollRevealStory from '../components/sections/ScrollRevealStory';
import VideoSection from '../components/ui/VideoSection';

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
      className="bg-[var(--color-cielo-bone)] rounded-[30px] overflow-hidden shadow-xl group cursor-pointer border border-gray-100 flex flex-col h-[400px]"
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
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-cielo-dark)] shadow-sm z-10">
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
          <h3 className="text-lg font-sans font-black uppercase italic text-[var(--color-cielo-dark)] mb-1 truncate">{cabin.name}</h3>
          <p className="text-slate-500 mb-2 text-xs line-clamp-2">{cabin.desc}</p>
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-auto">
            <div className="flex items-center gap-1 text-[var(--color-cielo-dark)]/80 font-medium text-xs">
              <Users size={14} className="text-[var(--color-cielo-primary)]" /> {cabin.capacity}
            </div>
            <button onClick={(e) => { e.stopPropagation(); document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-cielo-primary)] font-bold uppercase text-xs hover:text-[var(--color-cielo-dark)] transition-colors flex items-center gap-1">
              Reservar <Compass size={12} />
            </button>
          </div>
        </div>
    </motion.div>
  );
};

const VillasEcoVolcan = () => {
  
  // DUMMY DATA (to be replaced by user)
  const basePath = "/Imagenes/cascadas el paraiso"; // Using Cascadas images as placeholders
  const galleryPath = "/Imagenes/cascadas el paraiso/Galeria";

  const cabinsData = [
    { id: 1, name: 'Eco Suite 1', desc: 'Conexión natural con el entorno.', type: 'parejas', capacity: '2 Personas', img: encodeURI(`${basePath}/Cascadaselparaisocascadas.webp`), hoverImages: [`${galleryPath}/Cascadas el Paraiso-10.jpg`, `${galleryPath}/Cascadas el Paraiso-11.jpg`] },
    { id: 2, name: 'Eco Familiar', desc: 'Amplitud y comodidad para todos.', type: 'familiares', capacity: '6 Personas', img: encodeURI(`${basePath}/Cascadaselparaisojardines.webp`), hoverImages: [`${galleryPath}/Cascadas el Paraiso-12.jpg`] },
    { id: 3, name: 'Suite Panorámica', desc: 'Vistas asombrosas a la montaña.', type: 'parejas', capacity: '2 Personas', img: encodeURI(`${basePath}/Cascadaselparaisopozasnaturales.webp`), hoverImages: [`${galleryPath}/Cascadas el Paraiso-15.jpg`] },
    { id: 4, name: 'Cabaña Bosque', desc: 'Refugio entre los árboles.', type: 'familiares', capacity: '4 Personas', img: encodeURI(`${galleryPath}/Cascadas el Paraiso-4.jpg`), hoverImages: [`${galleryPath}/Cascadas el Paraiso-16.jpg`, `${galleryPath}/Cascadas el Paraiso-17.jpg`] },
  ];

  const eventsData = [
    { title: "Senderismo", desc: "Explora las faldas del volcán.", image: encodeURI(`${galleryPath}/Cascadas el Paraiso-5.jpg`) },
    { title: "Retiros de Yoga", desc: "Paz en la altura.", image: encodeURI(`${galleryPath}/Cascadas el Paraiso-6.jpg`) },
    { title: "Gastronomía", desc: "Sabores locales únicos.", image: encodeURI(`${galleryPath}/Cascadas el Paraiso-7.jpg`) },
    { title: "Fogatas", desc: "Noches estrelladas mágicas.", image: encodeURI(`${galleryPath}/Cascadas el Paraiso-8.jpg`) },
  ];

  const photos = Array.from({ length: 15 }, (_, i) => `${galleryPath}/Cascadas el Paraiso-${i + 2}.jpg`);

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
    const phone = "5212727221953"; // Replace with real phone if different
    const text = `¡Hola Villas Eco del Volcán! 🌋%0A%0AMe gustaría solicitar información:%0A%0A👤 *Nombre:* ${data.name}%0A📅 *Fecha:* ${data.date}%0A👥 *Personas:* ${data.guests}%0A%0A¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <main className="bg-[var(--color-cielo-bone)] text-[var(--color-cielo-dark)] overflow-x-clip font-sans">
      
      {/* 1. Hero Parallax */}
      <div className="section-cielo block relative h-screen">
        <Hero 
          title={<>Villas<br />Eco del<br /><AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Volcán</AnimatedGradientText></>}
          subtitle='"Un refugio ecológico a las faldas de la montaña."'
          badge="Nuevo Centro Turístico · La Perla"
          buttonColorClass="btn-rainbow-cielo btn-variant-dark"
          actionText="Reservar ahora"
          onActionClick={() => document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-center" style={{ backgroundImage: `url("${encodeURI('/Imagenes/villasecodelvolcan/Villas Eco del Volcan.webp')}")` }}>
               <div className="absolute inset-0 bg-black/30" />
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-cielo-primary)]" 
        stats={[
          { value: "3000", suffix: "m", label: "Altitud" },
          { value: "100", suffix: "%", label: "Ecológico" },
          { value: "4", suffix: "", label: "Cabañas de Lujo" },
          { value: "360", suffix: "°", label: "Vistas Panorámicas" }
        ]} 
      />

      {/* 2.5 Text Intro */}
      <section className="py-24 px-6 bg-[var(--color-cielo-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-cielo-dark)] mb-6 uppercase tracking-tighter">
            Conecta con la <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Tierra</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 font-medium leading-relaxed">
            Un diseño sustentable que abraza la majestuosidad del volcán. Experimenta el balance perfecto entre confort y respeto por la naturaleza.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) - USING DUMMY VIDEOS */}
      <StickyVideoScroll 
        items={[
          {
            src: encodeURI("/videos/lince/v1.mp4"),
            poster: encodeURI(`${galleryPath}/Cascadas el Paraiso-10.jpg`),
            title: "Tranquilidad",
            subtitle: "Un ambiente de paz total."
          },
          {
            src: encodeURI("/videos/lince/v2.mp4"),
            poster: encodeURI(`${galleryPath}/Cascadas el Paraiso-11.jpg`),
            title: "Paisajes",
            subtitle: "La belleza natural a tu alrededor."
          },
          {
            src: encodeURI("/videos/lince/v3.mp4"),
            poster: encodeURI(`${galleryPath}/Cascadas el Paraiso-12.jpg`),
            title: "Experiencias",
            subtitle: "Momentos únicos para compartir."
          }
        ]}
      />

      {/* 4. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-cielo-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10">
            <span className="text-[var(--color-cielo-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Magia & Entorno</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-dark)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Descubre actividades y espacios creados para renovar tu energía al aire libre.
            </p>
          </div>
          
          {/* Bento Grid con el layout matemático perfecto 8-4x2-4-4 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            {/* Elemento Grande: 8 columnas */}
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${galleryPath}/Cascadas el Paraiso-13.jpg`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Lugar 1" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">El Volcán</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Vistas espectaculares desde cualquier ángulo.</p>
               </div>
            </motion.div>
            
            {/* Elemento Alto: 4 columnas, 2 filas */}
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${galleryPath}/Cascadas el Paraiso-15.jpg`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Lugar 2" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Senderos</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recorre los caminos trazados en medio de la naturaleza.</p>
               </div>
            </motion.div>
            
            {/* Elemento Pequeño: 4 columnas */}
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${galleryPath}/Cascadas el Paraiso-16.jpg`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Lugar 3" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Relajación</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Zonas diseñadas para el descanso y la meditación.</p>
               </div>
            </motion.div>
            
            {/* Elemento Pequeño: 4 columnas */}
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI(`${galleryPath}/Cascadas el Paraiso-17.jpg`)} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Lugar 4" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Sabores</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Comida rústica y platillos típicos inolvidables.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Hospedaje (Cabins Grid) */}
      <section id="cabañas" className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-cielo-primary)]">Tu Refugio en la Altura</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-cielo-dark)] mb-6">
               Hospedaje <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Eco-Chic</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-cielo-dark)]/80 max-w-2xl mx-auto leading-relaxed font-medium">
               Acabados rústicos, energía sustentable y comodidades modernas.
            </p>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {cabinsData.map((cabin) => (
                <CabinCard key={cabin.id} cabin={cabin} />
              ))}
            </AnimatePresence>
          </motion.div>
          
          <div className="mt-16 text-center">
             <p className="text-[var(--color-cielo-dark)]/60 italic font-medium mt-6">* Pasa el ratón sobre la imagen de una cabaña para ver su interior.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax 1 */}
      <ParallaxDivider image={encodeURI(`${galleryPath}/Cascadas el Paraiso-20.jpg`)} />

      {/* 7. YouTube Cinematográfico (Placeholder) */}
      <VideoSection 
        src={encodeURI("/videos/cascadas el paraiso/Dron2.mp4")} 
        title="Experiencia Visual" 
        subtitle="Sobrevuela el paisaje montañoso."
      />

      {/* 8. Text Intro to Events */}
      <section className="py-24 bg-[var(--color-cielo-bone)] px-6 text-center">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-dark)] tracking-tighter uppercase italic mb-6">
                Descubre más <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Actividades</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium mb-10">
                La aventura y la tranquilidad coexisten en Villas Eco del Volcán.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 10. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-cielo-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-white">
               Aventura en el <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Bosque</AnimatedGradientText>
            </h2>
          </div>
        </div>
        
        <EventsNoria items={eventsData} palette="cielo" />
      </section>

      {/* 11. White Separator Section */}
      <section className="py-24 bg-[var(--color-cielo-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-cielo-dark)] mb-6 uppercase tracking-tighter">Inmersión Total</h2>
           <p className="text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium">
              Cada rincón ha sido pensado para integrarse armoniosamente con el Pico de Orizaba.
           </p>
        </div>
      </section>

      {/* 12. Parallax 2 */}
      <ParallaxDivider image={encodeURI(`${galleryPath}/Cascadas el Paraiso-25.jpg`)} />

      {/* 13. Storytelling Section (Using ScrollRevealStory Component) */}
      <ScrollRevealStory 
        bgImage="/Imagenes/villasecodelvolcan/Villas Eco del Volcan.webp"
        titlePre="Despierta en"
        titleHighlight="La Cumbre"
        description="Vive la montaña de una forma única y completamente sustentable."
        pdfLink="/villasecovolcan.pdf"
        btnColorClass="bg-[var(--color-cielo-primary)] text-white hover:bg-[var(--color-cielo-light)]"
        gradientFrom="var(--color-cielo-primary)"
        gradientTo="var(--color-cielo-light)"
      />

      {/* 12. Grid Gallery */}
      <section id="galeria" className="bg-[var(--color-cielo-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                  <span className="text-[var(--color-cielo-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-serif font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter">Memorias del <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Volcán</AnimatedGradientText></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={photos} />
              </div>
          </div>
      </section>

      {/* Contact Section */}
      <section id="reservar" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI(`${galleryPath}/Cascadas el Paraiso-26.jpg`)} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-5xl lg:text-6xl font-serif font-black uppercase italic mb-10 text-center">Asegura tu <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Estadía</AnimatedGradientText></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-cielo-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-cielo-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-cielo-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-cielo-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-cielo-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-cielo-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-serif text-2xl font-black italic bg-gradient-to-r from-[var(--color-cielo-primary)] to-[var(--color-cielo-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">+52 272 722 1953</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@villasecovolcan.mx</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Faldas del Volcán, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Villas Eco del Volcán" paletteCategory="cielo" />

    </main>
  );
};

export default VillasEcoVolcan;
