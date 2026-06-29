import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import { MessageCircle, Map, Mountain, Heart, Users, Download, Mail, Phone, MapPin, MousePointerClick, User, Calendar, Home, Compass, Utensils, Sparkles, Filter } from 'lucide-react';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import ScrollRevealStory from '../components/sections/ScrollRevealStory';
import VideoSection from '../components/ui/VideoSection';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Panorama360 from '../components/ui/Panorama360';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import EventsNoria from '../components/ui/EventsNoria';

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
      className="bg-[var(--color-luxury-bone)] rounded-[30px] overflow-hidden shadow-xl group cursor-pointer border border-gray-100 flex flex-col h-[400px]"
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
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-luxury-dark)] shadow-sm z-10">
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
          <h3 className="text-lg font-sans font-black uppercase italic text-[var(--color-luxury-dark)] mb-1 truncate">{cabin.name}</h3>
          <p className="text-slate-500 mb-2 text-xs line-clamp-2">{cabin.desc}</p>
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-auto">
            <div className="flex items-center gap-1 text-[var(--color-luxury-dark)]/80 font-medium text-xs">
              <Users size={14} className="text-[var(--color-luxury-primary)]" /> {cabin.capacity}
            </div>
            <button onClick={(e) => { e.stopPropagation(); document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-luxury-primary)] font-bold uppercase text-xs hover:text-[var(--color-luxury-dark)] transition-colors flex items-center gap-1">
              Reservar <Compass size={12} />
            </button>
          </div>
        </div>
    </motion.div>
  );
};

const CascadasParaiso = () => {
  const { scrollYProgress } = useScroll();
  const scrollyRef = useRef(null);
  
  const [filter, setFilter] = useState('todas');

  const cabinsData = [
    { id: 1, name: 'Cabaña del Río', desc: 'Despierta con el sonido del agua.', type: 'parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp'), hoverImages: ["/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-10.jpg", "/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-11.jpg"] },
    { id: 2, name: 'Cabaña del Bosque', desc: 'Inmersión total en la naturaleza.', type: 'familiares', capacity: '4-6 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Cascadaselparaisojardines.webp'), hoverImages: ["/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-12.jpg", "/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-13.jpg"] },
    { id: 3, name: 'Cabaña Panorámica', desc: 'Vistas inigualables al cañón.', type: 'parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp'), hoverImages: ["/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-15.jpg"] },
    { id: 4, name: 'Cabaña Rústica', desc: 'Acogedora y tradicional.', type: 'familiares', capacity: '4 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-4.jpg'), hoverImages: ["/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-16.jpg", "/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-17.jpg"] },
  ];

  const eventsData = [
    { title: "Retiros de Yoga", desc: "Conexión espiritual y paz.", image: encodeURI("/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-5.jpg") },
    { title: "Bodas Ecológicas", desc: "Celebra tu unión en el paraíso.", image: encodeURI("/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-6.jpg") },
    { title: "Senderismo Guiado", desc: "Descubre los secretos del bosque.", image: encodeURI("/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-7.jpg") },
    { title: "Avistamiento de Aves", desc: "Conecta con la fauna local.", image: encodeURI("/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-8.jpg") },
  ];

  // Parallax Efectos
  const scaleImage = useTransform(scrollYProgress, [0.3, 0.6], [1, 1.2]);
  const yFloating = useTransform(scrollYProgress, [0, 1], [0, -500]);
  
  // Nombres reales de los archivos según reglas 8
  const photos = Array.from({ length: 30 }, (_, i) => `/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-${i + 2}.jpg`);

  const filteredCabins = filter === 'todas' ? cabinsData : cabinsData.filter(c => c.type === filter);

  const revealProps = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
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
    const text = `¡Hola Cascadas El Paraíso! 🌿%0A%0AMe gustaría solicitar una reservación exclusiva:%0A%0A👤 *Nombre:* ${data.name}%0A📅 *Fecha:* ${data.date}%0A👥 *Personas:* ${data.guests}%0A%0A¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <main className="bg-white text-[var(--color-luxury-dark)] overflow-x-clip">
      
      {/* 1. Hero Parallax */}
      <div className="section-luxury block relative h-screen">
        <Hero 
          title={<>Cascadas<br />el<br /><AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Paraíso.</AnimatedGradientText></>}
          subtitle='"Treinta años cultivando el mejor secreto de Veracruz."'
          badge="Reserva Ecológica · La Perla"
          buttonColorClass="btn-rainbow-luxury btn-variant-dark"
          actionText="Reservar tu experiencia"
          onActionClick={() => document.getElementById('reservar').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-center" style={{ backgroundImage: `url("${encodeURI('/Imagenes/cascadas el paraiso/Cascadasel Paraisohero.webp')}")` }}>
               {/* Filtro eliminado para máxima claridad visual */}
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter (Restored with improved data) */}
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-luxury-primary)]" 
        stats={[
          { value: "2200", suffix: "m", label: "Sobre el Nivel del Mar" },
          { value: "100", suffix: "%", label: "Aguas de Manantial" },
          { value: "15", suffix: "km", label: "Senderos de Aventura" },
          { value: "30", suffix: "", label: "Años de Trabajo" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-luxury-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-luxury-dark)] mb-6 uppercase tracking-tighter">
            Tienes que <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Vivirlo</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 font-medium leading-relaxed">
            Más allá de los senderos convencionales, donde el susurro del viento se funde con la caída del agua. Descubre por qué somos el tesoro mejor guardado del bosque de niebla.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        items={[
          {
            src: encodeURI("/videos/cascadas el paraiso/Cascadaselparaiso1.mp4"),
            poster: encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp"),
            title: "Naturaleza",
            subtitle: "El sonido ininterrumpido del agua guiando tu camino."
          },
          {
            src: encodeURI("/videos/cascadas el paraiso/Cascadaselparaiso2.mp4"),
            poster: encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisoalimentacion.webp"),
            title: "Hogar",
            subtitle: "Entra. Respira. Quédate."
          },
          {
            src: encodeURI("/videos/cascadas el paraiso/Cascadaselparaiso3.mp4"),
            poster: encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp"),
            title: "Tranquilidad",
            subtitle: "Un refugio sin señal, sin ruido, solo tú."
          }
        ]}
      />

      {/* 4. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-luxury-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10">
            <span className="text-[var(--color-luxury-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Magia & Entorno</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-luxury-dark)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Cascadas el Paraíso revela una belleza que el tiempo parece haber olvidado. Un santuario diseñado para quienes buscan lo auténtico: agua prístina, jardines inigualables y un entorno de paz absoluta.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Cascadas" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Cascadas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-luxury-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-luxury-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recorridos a caídas de agua prístinas.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisojardines.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Jardines" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Jardines</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-luxury-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-luxury-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Diseño paisajístico único en medio de la montaña.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url("${encodeURI('/Imagenes/cascadas el paraiso/Cascadaselparaisoalimentacion.webp')}")` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Truchas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-luxury-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-luxury-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Exquisita trucha fresca de montaña.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Pozas" />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Pozas Naturales</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-luxury-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-luxury-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Aguas puras y cristalinas de manantial.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Hospedaje (Cabins Grid) */}
      <section id="cabañas" className="py-32 bg-white relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-luxury-primary)]">Tu Refugio en el Bosque</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-luxury-dark)] mb-6">
               Hospedaje de <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Ensueño</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-luxury-dark)]/80 max-w-2xl mx-auto leading-relaxed font-medium">
               Duerme arrullado por el sonido del agua y despierta en medio del bosque de niebla. Encuentra tu cabaña ideal.
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button 
              onClick={() => setFilter('todas')}
              className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2
                ${filter === 'todas' ? 'bg-[var(--color-luxury-primary)] text-white shadow-lg' : 'bg-[var(--color-luxury-bone)] text-[var(--color-luxury-dark)]/60 hover:bg-[var(--color-luxury-primary)]/10 hover:text-[var(--color-luxury-dark)]'}`}
            >
              <Filter size={16} /> Todas
            </button>
            <button 
              onClick={() => setFilter('parejas')}
              className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2
                ${filter === 'parejas' ? 'bg-[var(--color-luxury-primary)] text-white shadow-lg' : 'bg-[var(--color-luxury-bone)] text-[var(--color-luxury-dark)]/60 hover:bg-[var(--color-luxury-primary)]/10 hover:text-[var(--color-luxury-dark)]'}`}
            >
              <Heart size={16} /> Parejas
            </button>
            <button 
              onClick={() => setFilter('familiares')}
              className={`px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2
                ${filter === 'familiares' ? 'bg-[var(--color-luxury-primary)] text-white shadow-lg' : 'bg-[var(--color-luxury-bone)] text-[var(--color-luxury-dark)]/60 hover:bg-[var(--color-luxury-primary)]/10 hover:text-[var(--color-luxury-dark)]'}`}
            >
              <Users size={16} /> Familiares
            </button>
          </div>

          {/* Grid de Cabañas */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredCabins.map((cabin) => (
                <CabinCard key={cabin.id} cabin={cabin} />
              ))}
            </AnimatePresence>
          </motion.div>
          
          <div className="mt-16 text-center">
             <p className="text-[var(--color-luxury-dark)]/60 italic font-medium mt-6">* Pasa el ratón sobre la imagen de una cabaña para ver su interior.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax 1 */}
      <ParallaxDivider image={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax1.webp")} />

      {/* 7. YouTube Cinematográfico (VideoSection) */}
      <VideoSection 
        src={encodeURI("/videos/cascadas el paraiso/Dron2.mp4")} 
        title="Experiencia Visual" 
        subtitle="Recorre la inmensidad y magia de Cascadas El Paraíso."
      />

      {/* 8. Text Intro to 360 Panorama */}
      <section className="py-24 bg-[var(--color-luxury-bone)] px-6 text-center">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-luxury-dark)] tracking-tighter uppercase italic mb-6">
                Inmersión en <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">360°</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium mb-10">
                Pocos lugares conservan la magia intocable de este bosque de niebla. Navega a través de nuestras instalaciones y explora cada rincón interactivo.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 9. Panorama 360 Section */}
      <section className="relative h-[80vh] bg-black group">
        <Panorama360 imagePath={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaiso360.JPG")} placeholderPath={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp")} title="Cascadas El Paraíso 360°" height="100%" />
      </section>

      {/* 10. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-luxury-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-white">
               Eventos en el <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Bosque</AnimatedGradientText>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mt-6 font-medium">
              Eleva tus celebraciones a otro nivel. Espacios exclusivos para retiros, bodas y convenciones en plena naturaleza.
            </p>
          </div>
        </div>
        
        <EventsNoria items={eventsData} palette="luxury" />
      </section>

      {/* 11. White Separator Section */}
      <section className="py-24 bg-[var(--color-luxury-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-luxury-dark)] mb-6 uppercase tracking-tighter">Inmersión Total</h2>
           <p className="text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium">
              Nuestra reserva no es solo un destino, es una experiencia sensorial completa. Cada rincón ha sido preservado para ofrecerte un encuentro real con lo indómito.
           </p>
        </div>
      </section>

      {/* 12. Parallax 2 */}
      <ParallaxDivider image={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp")} />

      {/* Storytelling Section */}
{/* Preserved: Infinite Scroll Expansion (Now the Storytelling Section) */}
      <section ref={expansionRef} className="h-[800vh] bg-[var(--color-luxury-bone)] relative">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Left Wing */}
            <motion.div 
              style={{ opacity: sideOpacity, x: sideXLeft }} 
              className="absolute left-[10%] top-[20%] z-10 pointer-events-none"
            >
              <img loading="lazy" src="/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-13.jpg" 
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
                src="/Imagenes/CascadasParaiso/cascadasparaisostory.webp" 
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
                       <motion.span initial={{ opacity: 0 }} style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>Siente el</motion.span>
                       <br />
                       <motion.span initial={{ opacity: 0 }} style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                         <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Paraíso</AnimatedGradientText>
                       </motion.span>
                     </h2>
                     
                     <motion.p initial={{ opacity: 0 }} style={{ y: textY, opacity: textOpacity }} className="text-white max-w-xl mx-auto leading-relaxed font-medium text-sm md:text-lg mb-10 relative z-10">
                       Un oasis de vida fluye en el corazón de la montaña. Ven y purifica tu espíritu en las aguas más cristalinas.
                     </motion.p>
                     
                     <motion.a 
                       initial={{ opacity: 0 }}
                       style={{ y: btnY, opacity: btnOpacity }}
                       href="/cascadasparaiso.pdf"
                       target="_blank"
                       rel="noopener noreferrer"
                       className="relative z-10 pointer-events-auto px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[var(--color-luxury-primary)] text-white hover:bg-[var(--color-luxury-light)]"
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
              <img loading="lazy" src="/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-14.jpg" 
                className="w-[18vw] h-[45vh] object-cover rounded-3xl shadow-2xl rotate-12" 
                alt="Right background"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 12. Grid Gallery */}
      <section id="galeria" className="bg-[var(--color-luxury-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                  <span className="text-[var(--color-luxury-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-serif font-black text-[var(--color-luxury-primary)] uppercase italic tracking-tighter">Memorias del <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Paraíso</AnimatedGradientText></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={photos} />
              </div>
          </div>
      </section>

      {/* Contact Section */}
      {/* 14. Reservas / Contacto (Unified Style) */}
      <section id="reservar" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-5xl lg:text-6xl font-serif font-black uppercase italic mb-10 text-center">Asegura tu <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Experiencia</AnimatedGradientText></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-luxury-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-luxury-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-luxury-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-luxury-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-luxury-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-luxury-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-serif text-2xl font-black italic bg-gradient-to-r from-[var(--color-luxury-primary)] to-[var(--color-luxury-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-luxury-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">+52 272 722 1953</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-luxury-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@cascadaselparaiso.mx</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-luxury-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Reserva Ecológica, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Cascadas el Paraíso" paletteCategory="luxury" />

    </main>
  );
};

export default CascadasParaiso;
