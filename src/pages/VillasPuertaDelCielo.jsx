import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { MessageCircle, Map, Mountain, Heart, Users, Calendar, Download, Phone, Mail, MapPin, MousePointerClick, User, Compass, Tent, Sunrise } from 'lucide-react';
import Panorama360 from '../components/ui/Panorama360';
import EventsNoria from '../components/ui/EventsNoria';
import VideoSection from '../components/ui/VideoSection';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import ScrollRevealStory from '../components/sections/ScrollRevealStory';

const VillasPuertaDelCielo = () => {
  const expansionRef = useRef(null);
  const [activeEvent, setActiveEvent] = useState(0);
  const [filter, setFilter] = useState('Todas');
  const [showAllCabins, setShowAllCabins] = useState(false);

  const eventsData = [
    { id: 1, title: 'Retiros Espirituales', image: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp'), desc: 'Conecta con la naturaleza en un entorno de paz absoluta.' },
    { id: 2, title: 'Bodas en las Nubes', image: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-12.webp'), desc: 'Celebra tu unión con el mejor amanecer de fondo.' },
    { id: 3, title: 'Eventos Corporativos', image: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-15.webp'), desc: 'Fortalece a tu equipo alejados de la ciudad.' },
    { id: 4, title: 'Reuniones Familiares', image: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-16.webp'), desc: 'Espacios creados para disfrutar con los tuyos.' }
  ];

  const cabinsData = [
    { id: 1, name: 'Cabaña del Sol', type: 'Premium', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-18.webp'), desc: 'Despierta con la primera luz del día tocando tu ventana.' },
    { id: 2, name: 'Villa de las Nubes', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-19.webp'), desc: 'Un rincón íntimo para disfrutar de las estrellas.' },
    { id: 3, name: 'Cabaña Alpina', type: 'Familiares', capacity: '8 Personas', img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-21.webp'), desc: 'Espacio de sobra para toda la familia con comodidades completas.' },
    { id: 4, name: 'Refugio del Viento', type: 'Familiares', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-5.webp'), desc: 'Aislada y tranquila, ideal para desconectar.' },
    { id: 5, name: 'Glamping Cielo', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-7.webp'), desc: 'Acampa con glamour y una vista inigualable.' },
    { id: 6, name: 'Villa Orizaba', type: 'Premium', capacity: '5 Personas', img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-8.webp'), desc: 'Nuestra villa más lujosa con terraza privada.' }
  ];

  const categories = ['Todas', 'Parejas', 'Familiares', 'Premium'];
  const filteredCabins = filter === 'Todas' ? cabinsData : cabinsData.filter(c => c.type === filter);
  const visibleCabins = showAllCabins ? filteredCabins : filteredCabins.slice(0, 3);

  const cardsData = [
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp", title: "Cabañas", id: 1 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-12.webp", title: "Amaneceres", id: 2 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-15.webp", title: "Naturaleza", id: 3 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-16.webp", title: "Paisajes", id: 4 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-18.webp", title: "Aventura", id: 5 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-19.webp", title: "Vistas", id: 6 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-2-2-2.webp", title: "Descanso", id: 7 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-2-2.webp", title: "Tranquilidad", id: 8 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-21.webp", title: "Cielo", id: 9 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-5.webp", title: "Alturas", id: 10 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-7.webp", title: "Picos", id: 11 },
    { url: "/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-8.webp", title: "Tirolesa", id: 12 },
  ];

  // Scroll Parallax for Hero
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 800], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);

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
    const phone = "5212722342043"; // Updated contact number
    const text = `¡Hola Villas Puerta del Cielo! ☁️%0A%0AMe gustaría solicitar información para una reserva:%0A%0A👤 *Nombre:* ${data.name}%0A👥 *Personas:* ${data.guests}%0A📅 *Fecha estimada:* ${data.date}%0A%0A¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <main className="bg-[var(--color-cielo-bone)] text-[var(--color-cielo-dark)] overflow-x-clip font-sans">
      
      {/* 1. Hero Section */}
      <div className="section-cielo">
        <Hero 
          title={<>Villas<br /><AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Puerta del Cielo</AnimatedGradientText></>}
          subtitle="Descubre un amanecer único sobre una cama de nubes, muy cerca de las faldas del Pico de Orizaba."
          badge="Centro Ecoturístico · La Perla"
          buttonColorClass="btn-rainbow-cielo btn-variant-dark"
          actionText="Descubrir las Villas"
          youtubeVideoId="TB_WMsxvTds"
          bgElement={
            <motion.div 
              style={{ y: heroBgY, opacity: heroOpacity }}
              className="absolute inset-0 z-0 bg-cover bg-center"
            >
              <img loading="lazy" src={encodeURI("/Imagenes/villaspuertadelcielo/villashero.webp")} className="w-full h-full object-cover" alt="Hero Background" />
            </motion.div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-cielo-dark)]" 
        stats={[
          { value: "3400", suffix: " m", label: "Altitud (msnm)" },
          { value: "10", suffix: "", label: "Cabañas" },
          { value: "50", suffix: "", label: "Personas (Hospedaje)" },
          { value: "100", suffix: "", label: "Personas (Camping)" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-cielo-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-cielo-dark)] mb-6 uppercase tracking-tighter">
            Tienes que <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Vivirlo</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 font-medium leading-relaxed">
            Las fotos no bastan. Experimenta la inmensidad de dormir al pie del volcán más grande de México y siente la magia de despertar literalmente por encima de las nubes.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        items={[
          {
            src: encodeURI("/videos/villaspuertadelcielo/video1.mp4"),
            poster: encodeURI("/Imagenes/villaspuertadelcielo/panoramica1.webp"),
            title: "Amanecer Mágico",
            subtitle: "Despierta frente a un espectacular mar de nubes."
          },
          {
            src: encodeURI("/videos/villaspuertadelcielo/video2.mp4"),
            poster: encodeURI("/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-15.webp"),
            title: "El Volcán",
            subtitle: "Siente la majestuosidad de estar en las faldas del Citlaltépetl."
          },
          {
            src: encodeURI("/videos/villaspuertadelcielo/video3.mp4"),
            poster: encodeURI("/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-21.webp"),
            title: "Cielos Limpios",
            subtitle: "Observa el firmamento entero como nunca antes lo habías visto."
          }
        ]}
      />

      {/* 5. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-cielo-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10">
            <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Un Paraíso de Altura</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Presenciarás un espectáculo inigualable: una hermosa cama de nubes que cubre el valle. Además de hospedaje, te ofrecemos experiencias auténticas, aventura, deliciosa comida tradicional y un encuentro cercano con la majestuosidad del volcán.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/amanecermagico.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Amanecer Mágico</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Acampa y despierta viendo el amanecer sobre una majestuosa cama de nubes.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/aventuraydestreza.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Aventura y Destreza</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Atrévete a cruzar nuestro puente tibetano y siente la adrenalina en la tirolesa.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/paseosacaballo.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Paseos a Caballo</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recorre los senderos y disfruta de las faldas del Pico.</p>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/deliciaslocales.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Delicias Locales</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recoge papas frescas del suelo y pruébalas en una deliciosa sopa tradicional.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5.5. Cabañas Grid */}
      <section className="py-24 bg-[var(--color-cielo-bone)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
             <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-cielo-accent)]">Nuestras Villas</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-cielo-dark)]">
                Encuentra tu <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Cabaña Ideal</AnimatedGradientText>
             </h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => { setFilter(cat); setShowAllCabins(false); }}
                className={`px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all duration-300 ${filter === cat ? 'bg-[var(--color-cielo-primary)] text-white shadow-xl scale-105' : 'bg-[var(--color-cielo-bone)] text-[var(--color-cielo-dark)]/80 hover:bg-gray-200 shadow-sm'}`}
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
                  className="bg-[var(--color-cielo-bone)] rounded-[30px] overflow-hidden shadow-xl group cursor-pointer border border-gray-100"
                >
                   <div className="relative h-64 overflow-hidden">
                     <img loading="lazy" src={cabin.img} alt={cabin.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-cielo-dark)] shadow-sm">
                       {cabin.type}
                     </div>
                   </div>
                   <div className="p-8">
                     <h3 className="text-2xl font-sans font-black uppercase italic text-[var(--color-cielo-dark)] mb-2">{cabin.name}</h3>
                     <p className="text-slate-500 mb-6 min-h-[50px] font-medium">{cabin.desc}</p>
                     <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                        <div className="flex items-center gap-2 text-[var(--color-cielo-dark)]/80 font-medium">
                          <Users size={18} className="text-[var(--color-cielo-primary)]" /> {cabin.capacity}
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-cielo-primary)] font-bold uppercase text-sm hover:text-[var(--color-cielo-dark)] transition-colors flex items-center gap-1">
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
                  className="px-10 py-4 rounded-full border-2 border-[var(--color-cielo-primary)] text-[var(--color-cielo-dark)] font-black uppercase tracking-widest hover:bg-[var(--color-cielo-primary)] hover:text-white transition-all duration-300"
               >
                  {showAllCabins ? 'Ver menos cabañas' : 'Desplegar todas las cabañas'}
               </button>
             )}
             <p className="text-slate-500 italic font-medium mt-6">* Contamos con múltiples opciones únicas de hospedaje adaptadas para cualquier ocasión.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax 1 */}
      <ParallaxDivider image="/Imagenes/villaspuertadelcielo/panoramica1.webp" />

      {/* 7. YouTube Cinematográfico */}
      <section className="py-32 px-6 bg-[var(--color-cielo-bone)] overflow-hidden text-center">
          <div className="container mx-auto max-w-5xl">
              <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Conoce Nuestro Espacio</span>
              <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] mb-6 uppercase italic tracking-tighter">Vuela Sobre <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Las Nubes</AnimatedGradientText></h2>
              <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
                 Dale play al siguiente video y descubre por qué somos el destino favorito de quienes buscan desconectar y maravillarse con la naturaleza.
              </p>
              <motion.div {...revealProps} className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black">
                 <iframe 
                   src="https://www.youtube.com/embed/TB_WMsxvTds?autoplay=0&rel=0" 
                   title="Experiencia Visual YouTube"
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                   allowFullScreen
                   className="w-full h-full object-cover border-0"
                 />
              </motion.div>
          </div>
      </section>
      {/* 8. Text Intro to 360 Panorama */}
      <section className="py-24 bg-[var(--color-cielo-bone)] px-6 text-center">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-dark)] tracking-tighter uppercase italic mb-6">
                Inmersión en <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">360°</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium mb-10">
                Navega a través de nuestras instalaciones y explora cada rincón. Siente la inmensidad del paisaje mediante nuestro recorrido virtual interactivo.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 9. Panorama 360 Section */}
      <section className="relative h-[80vh] bg-black group">
        <Panorama360 imagePath={encodeURI("/Imagenes/villaspuertadelcielo/panoramica360villas.jpg")} placeholderPath={encodeURI("/Imagenes/villaspuertadelcielo/panoramica1.webp")} title="Villas Puerta del Cielo 360°" height="100%" />
      </section>

      {/* 11.5. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-cielo-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-white">
               Eventos en el <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Cielo</AnimatedGradientText>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mt-6 font-medium">
              Eleva tus celebraciones a otro nivel. Espacios exclusivos para bodas, retiros y convenciones.
            </p>
          </div>
        </div>
        
        {/* Render the 3D Carousel instead of expandable cards */}
        <EventsNoria items={eventsData} palette="cielo" />
      </section>

      {/* 9.5 White Separator Section */}
      <section className="py-24 bg-[var(--color-cielo-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-cielo-dark)] mb-6 uppercase tracking-tighter">La Inmensidad del Entorno</h2>
           <p className="text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium">
              Cada rincón de Villas Puerta del Cielo está diseñado para conectarte con la grandeza de las alturas. Tómate tu tiempo para explorar, relajarte y conectarte con la naturaleza.
           </p>
        </div>
      </section>

      {/* 10. Parallax 2 */}
      <ParallaxDivider image="/Imagenes/villaspuertadelcielo/panoramica2.webp" />

      {/* Preserved: Infinite Scroll Expansion (Now the Storytelling Section) */}
      <section ref={expansionRef} className="h-[800vh] bg-[var(--color-cielo-bone)] relative">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Left Wing */}
            <motion.div 
              style={{ opacity: sideOpacity, x: sideXLeft }} 
              className="absolute left-[10%] top-[20%] z-10 pointer-events-none"
            >
              <img loading="lazy" src="/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-12.webp" 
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
                src="/Imagenes/villaspuertadelcielo/despliegue.webp" 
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
                       <motion.span initial={{ opacity: 0 }} style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>Despierta entre las</motion.span>
                       <br />
                       <motion.span initial={{ opacity: 0 }} style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                         <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Nubes</AnimatedGradientText>
                       </motion.span>
                     </h2>
                     
                     <motion.p initial={{ opacity: 0 }} style={{ y: textY, opacity: textOpacity }} className="text-white max-w-xl mx-auto leading-relaxed font-medium text-sm md:text-lg mb-10 relative z-10">
                       Te invitamos a vivir la magia de Villas Puerta del Cielo. Ven y sé testigo del amanecer más espectacular, recorre nuestros senderos y pasa una noche bajo un cielo estrellado que jamás olvidarás.
                     </motion.p>
                     
                     <motion.a 
                       initial={{ opacity: 0 }}
                       style={{ y: btnY, opacity: btnOpacity }}
                       href="/villaspuertadelcielo.pdf"
                       target="_blank"
                       rel="noopener noreferrer"
                       className="relative z-10 pointer-events-auto px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[var(--color-cielo-primary)] text-white hover:bg-[var(--color-cielo-light)]"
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
              <img loading="lazy" src="/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-16.webp" 
                className="w-[18vw] h-[45vh] object-cover rounded-3xl shadow-2xl rotate-12" 
                alt="Right background"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 12. Grid Gallery (New Layout) */}
      <section id="galeria" className="bg-[var(--color-cielo-bone)] py-32 px-6 -mt-32 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16">
                  <span className="text-[var(--color-cielo-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter">Momentos en el <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Cielo</AnimatedGradientText></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={cardsData.map(card => card.url)} />
              </div>
          </div>
      </section>


      {/* 14. Reservas / Contacto (Unified Style) */}
      <section id="contacto" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-5xl lg:text-6xl font-sans font-black uppercase italic mb-10 text-center">Reserva tu <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Lugar</AnimatedGradientText></h2>
              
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
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-2xl font-black italic bg-gradient-to-r from-[var(--color-cielo-primary)] to-[var(--color-cielo-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">+52 272 234 2043</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@visitalaperla.mx</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Faldas del Pico, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Villas Puerta del Cielo" paletteCategory="cielo" />
    </main>
  );
};

export default VillasPuertaDelCielo;
