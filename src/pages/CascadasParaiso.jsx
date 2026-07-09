import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import { MessageCircle, Map, Mountain, Heart, Users, Download, Mail, Phone, MapPin, MousePointerClick, User, Calendar, Home, Compass, Utensils, Sparkles, Filter } from 'lucide-react';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import MosaicStoryReveal from '../components/sections/MosaicStoryReveal';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Panorama360 from '../components/ui/Panorama360';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import EventsNoria from '../components/ui/EventsNoria';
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
    { id: 1, name: 'Cabaña del Río', desc: 'Despierta con el sonido del agua.', type: 'parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/cabañas/cascadas-15.webp'), hoverImages: [encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadas-6.webp"), encodeURI("/Imagenes/cascadas el paraiso/galeria/naturaleza.webp")] },
    { id: 2, name: 'Cabaña del Bosque', desc: 'Inmersión total en la naturaleza.', type: 'familiares', capacity: '4-6 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/cabañas/cascadas-16.webp'), hoverImages: [encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-11.webp"), encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-12.webp")] },
    { id: 3, name: 'Cabaña Panorámica', desc: 'Vistas inigualables al cañón.', type: 'parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/cabañas/Camino de guadalupe-2.webp'), hoverImages: [encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-17.webp")] },
    { id: 4, name: 'Cabaña Rústica', desc: 'Acogedora y tradicional.', type: 'familiares', capacity: '4 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/cabañas/cascadas-14.webp'), hoverImages: [encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadas-6.webp"), encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-17.webp")] },
  ];

  const eventsData = [
    { title: "Pesca de Trucha", desc: "Elige tu propia trucha de los criaderos locales.", image: encodeURI("/Imagenes/cascadas el paraiso/Actividades/comidanatural.webp"), buttonText: 'Reservar' },
    { title: "Biopiscinas Naturales", desc: "Sumérgete en pozas de agua de manantial cristalina.", image: encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadaselparaisopozasnaturales.webp"), buttonText: 'Reservar' },
    { title: "Senderismo", desc: "Recorre los jardines inmensos repletos de hortensias.", image: encodeURI("/Imagenes/cascadas el paraiso/galeria/naturaleza.webp"), buttonText: 'Reservar' },
    { title: "Observación de Aves", desc: "Conecta con la fauna local en este santuario.", image: encodeURI("/Imagenes/cascadas el paraiso/Actividades/columpios.webp"), buttonText: 'Reservar' },
  ];

  // Parallax Efectos
  const scaleImage = useTransform(scrollYProgress, [0.3, 0.6], [1, 1.2]);
  const yFloating = useTransform(scrollYProgress, [0, 1], [0, -500]);
  
  // Fotos reales existentes en la carpeta galeria
  const photos = [
    "/Imagenes/cascadas el paraiso/galeria/Cascadas-5.webp",
    "/Imagenes/cascadas el paraiso/galeria/Cascadas-6.webp",
    "/Imagenes/cascadas el paraiso/galeria/cascadas-8.webp",
    "/Imagenes/cascadas el paraiso/galeria/cascadas-11.webp",
    "/Imagenes/cascadas el paraiso/galeria/cascadas-12.webp",
    "/Imagenes/cascadas el paraiso/galeria/cascadas-17.webp",
    "/Imagenes/cascadas el paraiso/galeria/naturaleza.webp",
    "/Imagenes/cascadas el paraiso/galeria/Cascadaselparaisopozasnaturales.webp",
    "/Imagenes/cascadas el paraiso/galeria/cascadasparaisostory.webp",
    "/Imagenes/cascadas el paraiso/galeria/Camino de guadalupe-2.webp",
  ];

  const filteredCabins = filter === 'todas' ? cabinsData : cabinsData.filter(c => c.type === filter);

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
    const phone = "5212722620611";
    const text = `¡Hola Cascadas El Paraíso! 🌿\n\nMe gustaría solicitar una reservación exclusiva:\n\n👤 *Nombre:* ${data.name}\n📅 *Fecha:* ${data.date}\n👥 *Personas:* ${data.guests}\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <main className="bg-white text-[var(--color-luxury-dark)] overflow-x-clip">
      <SEO
        title="Cascadas El Paraíso | La Perla"
        description="Un santuario escondido en Veracruz con biopiscinas de agua cristalina, jardines de hortensias y cabañas frente al río. El secreto mejor guardado de La Perla."
        image={encodeURI("/Imagenes/cascadas el paraiso/storytelling.webp")}
        url="/cascadas-el-paraiso"
      />
      {/* 1. Hero Parallax */}
      <div className="section-luxury block relative h-screen">
        <Hero 
          title={<>Cascadas<br />el<br /><AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Paraíso.</AnimatedGradientText></>}
          subtitle="El secreto mejor guardado de Veracruz."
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
        accentColorClass="text-[var(--color-luxury-accent)]"
        stats={[
          { value: "3", suffix: "", label: "Cabañas" },
          { value: "16", suffix: "", label: "Lugares" },
          { value: "30", suffix: "", label: "Años de servicio" },
          { value: "1", suffix: "", label: "Comedor" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-luxury-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-luxury-dark)] mb-6 uppercase tracking-tighter">
            Tienes que <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Vivirlo</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 font-medium leading-relaxed">
            Después de un breve sendero aparece un oasis escondido: un jardín de ensueño con cascadas, pozas de agua clara, hortensias y un comedor sobre el agua. Aquí solo se escucha el agua caer y el canto de los pájaros. El lugar para respirar hondo y dejar el mundo atrás.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll
        palette="luxury"
        items={[
          {
            src: encodeURI("/videos/cascadas el paraiso/Cascadaselparaiso1.mp4"),
            poster: encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadas-5.webp"),
            title: "El eco del agua clara",
            subtitle: "Déjate guiar por el sonido ininterrumpido del manantial que esculpe la vida en este santuario."
          },
          {
            src: encodeURI("/videos/cascadas el paraiso/Cascadaselparaiso2.mp4"),
            poster: encodeURI("/Imagenes/cascadas el paraiso/Actividades/comidanatural.webp"),
            title: "Un edén escondido",
            subtitle: "Cruza el sendero y descubre un jardín donde el tiempo parece haberse detenido entre cascadas."
          },
          {
            src: encodeURI("/videos/cascadas el paraiso/Cascadaselparaiso3.mp4"),
            poster: encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadaselparaisopozasnaturales.webp"),
            title: "La paz que buscas",
            subtitle: "Lejos del ruido y la señal, este refugio te invita a respirar profundo y dejar el mundo atrás."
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
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/bentobox/oasis.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Cascadas" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-luxury-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-luxury-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">El Oasis Escondido</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Biopiscinas y pozas de agua clara en un entorno inigualable diseñado para la tranquilidad.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/bentobox/naturaleza.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Jardines" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-luxury-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-luxury-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Naturaleza Pura</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Recorre los inmensos jardines llenos de hortensias y aves. Todo en contacto puro con la tierra.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/bentobox/sabor.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Pesca de Trucha" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-luxury-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-luxury-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Sabor a la Leña</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Come en el restaurante con vista al jardín y prueba la gastronomía local cocinada a la leña.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/bentobox/refugios.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Biopiscinas" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-luxury-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-luxury-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Refugios de Paz</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Desconéctate de la ciudad y relájate con el sonido ininterrumpido del agua cayendo.</p>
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
            <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-luxury-primary)]">Tu Refugio en el Bosque</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-[var(--color-luxury-dark)] mb-6">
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
             <p className="text-[var(--color-luxury-dark)]/60 font-medium mt-6">* Pasa el ratón sobre la imagen de una cabaña para ver su interior.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax 1 */}
      <ParallaxDivider image={encodeURI("/Imagenes/cascadas el paraiso/parallax1.webp")} />

      {/* 7. YouTube Cinematográfico (Placeholder) */}
      <section className="py-32 bg-[var(--color-luxury-bone)] px-6 text-center">
        <div className="container mx-auto max-w-5xl">
             <span className="text-[var(--color-luxury-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Conoce Nuestro Espacio</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-luxury-dark)] tracking-tighter uppercase mb-6">
                Experiencia <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Visual</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
               Dale play al siguiente video y recorre la inmensidad y magia de Cascadas El Paraíso.
             </p>
             <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black flex items-center justify-center relative">
                 <p className="absolute text-white/50 font-bold uppercase tracking-widest text-sm md:text-base">Próximamente: Video de YouTube</p>
                 {/* Aquí se incrustará el iframe de YouTube cuando el enlace esté listo */}
             </div>
        </div>
      </section>

      {/* 8. Text Intro to 360 Panorama */}
      <section className="py-24 bg-[var(--color-luxury-bone)] px-6 text-center">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-luxury-dark)] tracking-tighter uppercase mb-6">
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
        <Panorama360 imagePath={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaiso360.JPG")} placeholderPath={encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadaselparaisopozasnaturales.webp")} title="Cascadas El Paraíso 360°" height="100%" />
      </section>

      {/* 10. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-luxury-bone)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-[var(--color-luxury-dark)]">
               Actividades en <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">El Paraíso</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-luxury-dark)]/80 max-w-2xl mx-auto mt-6 font-medium">
              Aventuras tranquilas y experiencias en total sintonía con la naturaleza.
            </p>
          </div>
        </div>
        
        <EventsNoria items={eventsData} palette="luxury" />
      </section>

      {/* Storytelling Section (Mosaico Infinite Zoom) */}
      <MosaicStoryReveal
        palette="luxury"
        bgClass="bg-[var(--color-luxury-bone)]"
        altPrefix="Cascadas El Paraíso"
        sideImages={[
          encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadas-5.webp"),
          encodeURI("/Imagenes/cascadas el paraiso/galeria/Cascadas-6.webp"),
          encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-8.webp"),
          encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-11.webp"),
          encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-12.webp"),
          encodeURI("/Imagenes/cascadas el paraiso/galeria/cascadas-17.webp"),
        ]}
        centralImage={encodeURI("/Imagenes/cascadas el paraiso/storytelling.webp")}
        titlePre="El secreto mejor guardado"
        titleHighlight="de Veracruz"
        description="Cruza el sendero. Del otro lado te espera el paraíso."
        pdfLink="#"
        pdfLabel="Descargar Guía"
      />

      {/* 11. White Separator Section (Para Quién) */}
      <section className="py-24 bg-[var(--color-luxury-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <span className="text-[var(--color-luxury-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">El Lugar Ideal</span>
           <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-luxury-dark)] mb-6 uppercase italic tracking-tighter">Para <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Quién</AnimatedGradientText></h2>
           <div className="w-16 h-1 bg-[var(--color-luxury-primary)]/20 mx-auto mb-8" />
           <p className="text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium">
              Familias y quien busca paz y naturaleza. El lugar ideal para venir solo a comer y descansar rodeado del canto de las aves y el fluir del agua.
           </p>
        </div>
      </section>

      {/* 12. Grid Gallery */}
      <section id="galeria" className="bg-[var(--color-luxury-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                  <span className="text-[var(--color-luxury-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-serif font-black text-[var(--color-luxury-primary)] uppercase tracking-tighter">Memorias del <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Paraíso</AnimatedGradientText></h2>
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
           <img loading="lazy" src={encodeURI("/Imagenes/cascadas el paraiso/parallax2.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black uppercase mb-10 text-center">Asegura tu <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Experiencia</AnimatedGradientText></h2>
              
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
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-serif text-2xl font-black bg-gradient-to-r from-[var(--color-luxury-primary)] to-[var(--color-luxury-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-luxury-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">272 262 0611</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-luxury-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">cascadaselparaiso@gmail.com</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-luxury-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Chilapa, La Perla, Veracruz</p></div>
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
