import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import { MessageCircle, Map, Mountain, Heart, Users, Download, Mail, Phone, MapPin, MousePointerClick, User, Calendar, Home, Compass, Utensils, Sparkles } from 'lucide-react';
import Panorama360 from '../components/ui/Panorama360';
import VideoSection from '../components/ui/VideoSection';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import ScrollRevealStory from '../components/sections/ScrollRevealStory';
import VirginsCarousel from '../components/ui/VirginsCarousel';

const CaminoDeGuadalupe = () => {

  const cardsData = [
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe1.jpg", title: "Fe en el Orizaba", id: 1 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe2.jpg", title: "Senderos de Paz", id: 2 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe3.jpg", title: "Naturaleza Viva", id: 3 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe4.jpg", title: "Tradición Local", id: 4 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe5.jpg", title: "Bosque Mágico", id: 5 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe7.jpg", title: "Alturas de Fe", id: 6 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe8.jpg", title: "El Jardín", id: 7 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe9.jpg", title: "Refugios de Fe", id: 8 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe10.jpg", title: "Camino Sagrado", id: 9 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe11.jpg", title: "Niebla y Luz", id: 10 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe12.jpg", title: "Bajo su Manto", id: 11 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe13.jpg", title: "Horizonte", id: 12 },
  ];

  // Scroll Parallax for Hero
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 800], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);


  const expansionRef = useRef(null);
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
    const text = `¡Hola Camino de Guadalupe! ⛰️%0A%0AMe gustaría solicitar información para una visita:%0A%0A👤 *Nombre:* ${data.name}%0A👥 *Personas:* ${data.guests}%0A📅 *Fecha estimada:* ${data.date}%0A%0A¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <main className="bg-[var(--color-nature-bone)] text-slate-900 overflow-x-clip font-sans">
      
      {/* 1. Hero Section */}
      <div className="section-nature">
        <Hero 
          title={<>Camino de<br /><AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Guadalupe</AnimatedGradientText></>}
          subtitle="Un viaje espiritual único. Descubre la naturaleza del Pico de Orizaba bajo el manto de la Virgen."
          badge="Ruta Espiritual · La Perla"
          buttonColorClass="btn-rainbow-nature btn-variant-dark"
          actionText="Explorar la Ruta"
          onActionClick={() => document.getElementById('ruta').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <motion.div 
              style={{ y: heroBgY, opacity: heroOpacity }}
              className="absolute inset-0 z-0 bg-cover bg-center"
            >
              <img loading="lazy" src={encodeURI("/Imagenes/Camino de Guadalupe/Caminodeguadalupehero.webp")} className="w-full h-full object-cover" alt="Hero Background" />
            </motion.div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock 
        bgColorClass="bg-[var(--color-nature-dark)]" 
        stats={[
          { value: "12", suffix: "km", label: "Diarios Recomendados" },
          { value: "17", suffix: "", label: "Plazas/Refugios" },
          { value: "2200", suffix: " msnm", label: "Altitud Promedio" },
          { value: "3+", suffix: "d", label: "Días de Peregrinaje" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-nature-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-nature-primary)] mb-6 uppercase tracking-tighter">
            Tienes que <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Vivirlo</AnimatedGradientText>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
            Las fotos no bastan. Recorre sus senderos de niebla, respira el aire puro y experimenta la paz profunda que solo el Camino de Guadalupe ofrece.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        items={[
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe1.mp4"),
            poster: encodeURI("/Imagenes/Camino de Guadalupe/eljardin.webp"),
            title: "Fe Viva",
            subtitle: "Un peregrinaje impulsado por la devoción a la Virgen."
          },
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe2.mp4"),
            poster: encodeURI("/Imagenes/Camino de Guadalupe/17plazas.webp"),
            title: "Reencuentro",
            subtitle: "«Vuelve a encontrarte» en la inmensidad de la montaña."
          },
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe3.mp4"),
            poster: encodeURI("/Imagenes/Camino de Guadalupe/Cumbre.webp"),
            title: "Naturaleza",
            subtitle: "Descubre la grandeza de la creación a cada paso."
          }
        ]}
      />

      {/* 4. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-nature-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto relative z-10">
            <span className="text-[var(--color-nature-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Paradas Obligadas</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-dark)] uppercase italic tracking-tighter mb-6">
              Tesoros <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Únicos</AnimatedGradientText>
            </h2>
            <p className="text-lg md:text-xl text-[var(--color-nature-dark)]/80 leading-relaxed font-medium mb-6">
              A lo largo de los senderos boscosos, encontrarás lugares especiales que no te puedes perder. Estas paradas invitan al descanso, la contemplación y la conexión espiritual en plena montaña.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
             {/* 1. Centro Misionero (Large Box) */}
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/imagen4.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Centro Misionero</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Corazón de la travesía: un espacio cálido para acoger y preparar espiritualmente a los peregrinos.</p>
               </div>
            </motion.div>
            
             {/* 2. Jardín de Guadalupe (Tall Box) */}
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/eljardin.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Jardín de Guadalupe</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Un santuario natural de paz absoluta y sanación emocional en el abrazo de la montaña.</p>
               </div>
            </motion.div>
            
             {/* 3. 17 Plazas (Small Box) */}
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/17plazas.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">17 Plazas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">17 oasis de fe para descansar y renovar tu alma en cada parada del ascenso.</p>
               </div>
            </motion.div>
            
             {/* 4. Vistas del Pico (Small Box) */}
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/Cumbre.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Vistas del Pico</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Miradores majestuosos con panorámicas inigualables bajo la mirada del Pico de Orizaba.</p>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Virgins Carousel */}
      <VirginsCarousel />

      {/* 6. Parallax 1 */}
      <ParallaxDivider image="/Imagenes/Camino de Guadalupe/panoramica1.webp" />

      {/* 7. YouTube Cinematográfico (Placeholder) */}
      <section id="ruta" className="py-32 bg-[var(--color-nature-bone)] px-6 text-center">
        <div className="container mx-auto max-w-5xl">
             <span className="text-[var(--color-nature-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Recorre El Sendero</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-dark)] tracking-tighter uppercase italic mb-6">
                Una Ruta de <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Fe</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-nature-dark)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
               Visualiza este video para adentrarte en el corazón del recorrido y conocer un adelanto de los senderos y vistas que te esperan en el Camino de Guadalupe.
             </p>
             <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black flex items-center justify-center relative">
                 <p className="absolute text-white/50 font-bold uppercase tracking-widest text-sm md:text-base">Próximamente: Video de YouTube</p>
                 {/* Aquí se incrustará el iframe de YouTube cuando el enlace esté listo */}
             </div>
        </div>
      </section>


      {/* 8. Text Intro to 360 Panorama */}
      <section className="py-24 bg-[var(--color-nature-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-dark)] tracking-tighter uppercase italic mb-6">
                Inmersión en <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">360°</AnimatedGradientText>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-nature-dark)]/80 leading-relaxed font-medium mb-10">
                Pocos lugares en el mundo conservan esta magia intocable. Navega a través del Jardín de Guadalupe y explora este espacio sagrado interactivo.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 9. Panorama 360 Section */}
      <section className="relative h-[80vh] bg-black group">
        <Panorama360 imagePath={encodeURI("/Imagenes/Camino de Guadalupe/Caminodeguadalupe360.JPG")} placeholderPath={encodeURI("/Imagenes/Camino de Guadalupe/panoramica1.webp")} title="El Jardín de Guadalupe" height="100%" />
      </section>



      {/* 11. White Separator Section */}
      <section className="py-24 bg-[var(--color-nature-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black italic text-[var(--color-nature-dark)] mb-6 uppercase tracking-tighter">Inmersión Total</h2>
           <p className="text-xl text-[var(--color-nature-dark)]/80 leading-relaxed font-medium">
              Un trayecto trazado para reconectarte con la naturaleza y la fe. Tómate tu tiempo, respira hondo y maravíllate sin prisa.
           </p>
        </div>
      </section>

      {/* 12. Parallax 2 */}
      <ParallaxDivider image="/Imagenes/Camino de Guadalupe/panoramica2.webp" />


      {/* Storytelling Section */}
{/* Preserved: Infinite Scroll Expansion (Now the Storytelling Section) */}
      <section ref={expansionRef} className="h-[800vh] bg-[var(--color-nature-bone)] relative">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Left Wing */}
            <motion.div 
              style={{ opacity: sideOpacity, x: sideXLeft }} 
              className="absolute left-[10%] top-[20%] z-10 pointer-events-none"
            >
              <img loading="lazy" src="/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe5.jpg" 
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
                src="/Imagenes/Camino de Guadalupe/caminodeguadalupestory.webp" 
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
                       <motion.span initial={{ opacity: 0 }} style={{ y: title1Y, opacity: title1Opacity, display: 'inline-block' }}>Únete al</motion.span>
                       <br />
                       <motion.span initial={{ opacity: 0 }} style={{ y: title2Y, opacity: title2Opacity, display: 'inline-block' }}>
                         <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Peregrinar</AnimatedGradientText>
                       </motion.span>
                     </h2>
                     
                     <motion.p initial={{ opacity: 0 }} style={{ y: textY, opacity: textOpacity }} className="text-white max-w-xl mx-auto leading-relaxed font-medium text-sm md:text-lg mb-10 relative z-10">
                       Atrévete a vivir el Camino de Guadalupe en persona. Descubre la majestuosidad de la montaña y la profunda devoción de cada peregrino.
                     </motion.p>
                     
                     <motion.a 
                       initial={{ opacity: 0 }}
                       style={{ y: btnY, opacity: btnOpacity }}
                       href="/caminodeguadalupe.pdf"
                       target="_blank"
                       rel="noopener noreferrer"
                       className="relative z-10 pointer-events-auto px-10 py-5 rounded-full font-bold uppercase tracking-widest flex items-center gap-3 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-[var(--color-nature-primary)] text-white hover:bg-[var(--color-nature-light)]"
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
              <img loading="lazy" src="/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe7.jpg" 
                className="w-[18vw] h-[45vh] object-cover rounded-3xl shadow-2xl rotate-12" 
                alt="Right background"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* 12. Grid Gallery */}
      <section id="galeria" className="bg-[var(--color-nature-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                  <span className="text-[var(--color-nature-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-primary)] uppercase italic tracking-tighter">Momentos del <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Camino</AnimatedGradientText></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={cardsData.map(card => card.url)} />
              </div>
          </div>
      </section>

      {/* Contact Section */}
      {/* 14. Reservas / Contacto (Unified Style) */}
      <section id="contacto" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/Camino de Guadalupe/17plazas.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/15 backdrop-blur-md border border-white/20 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-5xl lg:text-6xl font-sans font-black uppercase italic tracking-tighter leading-none mb-10 text-center">Inicia tu <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Peregrinaje</AnimatedGradientText></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-nature-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-nature-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-nature-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-nature-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-nature-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-nature-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-xl font-black uppercase tracking-widest btn-animated-border btn-rainbow-nature btn-variant-dark shadow-2xl flex items-center justify-center gap-4 transition-transform hover:scale-[1.02] cursor-pointer">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-nature-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">+52 272 722 1953</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-nature-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@caminodeguadalupe.mx</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-nature-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Palacio Municipal, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Camino de Guadalupe" paletteCategory="nature" />
    </main>
  );
};

export default CaminoDeGuadalupe;
