import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';
import { MessageCircle, Map, Mountain, Heart, Users, Download, Mail, Phone, MapPin, MousePointerClick, User, Calendar, Home, Compass, Utensils, Sparkles } from 'lucide-react';
import Panorama360 from '../components/ui/Panorama360';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Hero from '../components/sections/Hero';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import MosaicStoryReveal from '../components/sections/MosaicStoryReveal';
import VirginsCarousel from '../components/ui/VirginsCarousel';
import CinemaGallery from '../components/ui/CinemaGallery';
import SEO from '../components/ui/SEO';

const CaminoDeGuadalupe = () => {

  const cardsData = [
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-2.webp", title: "Fe en el Orizaba", id: 1 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-3.webp", title: "Senderos de Paz", id: 2 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-4.webp", title: "Naturaleza Viva", id: 3 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-5.webp", title: "Tradición Local", id: 4 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-6.webp", title: "Bosque Mágico", id: 5 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-7.webp", title: "Alturas de Fe", id: 6 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-8.webp", title: "El Jardín", id: 7 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-9.webp", title: "Refugios de Fe", id: 8 },
    { url: "/Imagenes/Camino de Guadalupe/Galeria/galeria-10.webp", title: "Camino Sagrado", id: 9 },
  ];

  // Scroll Parallax for Hero
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 800], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);


  const sendWhatsApp = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const phone = "5215578875134";
    const text = `¡Hola Camino de Guadalupe! ⛰️\n\nMe gustaría solicitar información para una visita:\n\n👤 *Nombre:* ${data.name}\n👥 *Personas:* ${data.guests}\n📅 *Fecha estimada:* ${data.date}\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <main className="bg-[var(--color-nature-bone)] text-[var(--color-nature-primary)] overflow-x-clip font-sans">
      <SEO 
        title="Camino de Guadalupe | Visita La Perla"
        description="Donde la fe se encuentra con la naturaleza. Un viaje espiritual único bajo el manto de la Virgen, con 17 plazas de fe al aire libre y 100 km de recorrido boscoso."
        image="/Imagenes/Camino de Guadalupe/Caminodeguadalupehero.webp"
        url="/camino-de-guadalupe"
      />
      
      {/* 1. Hero Section */}
      <div className="section-nature">
        <Hero 
          title={<><span className="whitespace-nowrap">Camino de</span><br /><AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Guadalupe</AnimatedGradientText></>}
          subtitle="Donde la fe se encuentra con la naturaleza."
          badge="Ruta Espiritual · La Perla"
          buttonColorClass="btn-animated-border btn-rainbow-gold btn-variant-dark shadow-2xl flex items-center justify-center transition-transform hover:scale-[1.02]"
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
        title="El Recorrido en Números"
        bgColorClass="bg-[var(--color-nature-primary)]" 
        accentColorClass="text-[var(--color-nature-accent)]"
        stats={[
          { value: "17", suffix: "", label: "Plazas al aire libre" },
          { value: "100", suffix: " km", label: "De recorrido" },
          { value: "1800", suffix: " m", label: "De ascenso" },
          { value: "365", suffix: " d", label: "Acceso libre al año" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-nature-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-black text-[var(--color-nature-primary)] mb-6 uppercase tracking-tighter leading-tight">
            17 plazas, un solo camino:<br /> <span className="text-[#d4af37]">el de tu reencuentro.</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-nature-primary)]/80 font-medium leading-relaxed max-w-3xl mx-auto">
            Un recorrido de fe a través de 17 plazas al aire libre, el Jardín de Guadalupe y el Centro Misionero. El Camino de Guadalupe conecta la fe con la naturaleza de La Perla.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        items={[
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe1.mp4"),
            poster: encodeURI("/Imagenes/Camino de Guadalupe/eljardin.webp"),
            title: <span style={{ color: '#d4af37' }}>La devoción hecha paisaje</span>,
            subtitle: "Cada plaza es un alto para caminar, rezar y contemplar la montaña a tu propio ritmo."
          },
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe2.mp4"),
            poster: encodeURI("/Imagenes/Camino de Guadalupe/imagen1.webp"),
            title: <span style={{ color: '#d4af37' }}>El valle a tus pies</span>,
            subtitle: "Alcanza los 1,800 metros de ascenso, donde el paisaje deja de ser paisaje y se siente por dentro."
          },
          {
            src: encodeURI("/videos/Camino de Guadalupe/Caminodeguadalupe3.mp4"),
            poster: encodeURI("/Imagenes/Camino de Guadalupe/panoramica2.webp"),
            title: <span style={{ color: '#d4af37' }}>Un santuario en las nubes</span>,
            subtitle: "Estructuras, imágenes y capillas abiertas al horizonte que te reconectan contigo y con Dios."
          }
        ]}
      />

      {/* 4. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-nature-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 max-w-3xl mx-auto relative z-10">
            <span className="text-[var(--color-nature-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">El Recorrido</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-primary)] uppercase tracking-tighter mb-6">
              Paradas <span className="text-[#d4af37]">Obligadas</span>
            </h2>
            <p className="text-lg md:text-xl text-[var(--color-nature-primary)]/80 leading-relaxed font-medium mb-6">
              A lo largo de los 100 kilómetros, encontrarás espacios que invitan al silencio y la contemplación profunda. Descubre las atracciones principales de nuestra ruta.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
             {/* 1. Centro Misionero (col-8) */}
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/bentobox/centromisionero.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-nature-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-nature-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Centro Misionero</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Una casa de retiros frente a una vista sobrecogedora del valle. El ruido del mundo se queda afuera y el alma encuentra descanso.</p>
                 </div>
               </div>
            </motion.div>
            
             {/* 2. Jardín de Guadalupe (col-4 row-2) */}
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/bentobox/jardindeguadalupe.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-nature-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-nature-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Jardín de Guadalupe</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Un espacio sagrado con estructuras, imágenes y una capilla abierta al horizonte, desde uno de los puntos más altos.</p>
                 </div>
               </div>
            </motion.div>
            
             {/* 3. 17 Plazas (col-4) */}
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/bentobox/17imagenes.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-nature-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-nature-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">17 Plazas</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Un recorrido de fe que atraviesa La Perla. Aquí la devoción se vuelve paisaje: cada plaza es un alto para caminar, rezar y contemplar la montaña.</p>
                 </div>
               </div>
            </motion.div>
            
             {/* 4. Vistas al Pico (col-4) */}
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/bentobox/vistasalpico.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-nature-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-nature-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Vistas al Pico</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">El paisaje deja de ser paisaje y se convierte en algo que se siente por dentro. Descubre la majestuosidad del volcán.</p>
                 </div>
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
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-primary)] tracking-tighter uppercase mb-6">
                Una Ruta de <span className="text-[#d4af37]">Fe</span>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-nature-primary)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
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
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-primary)] tracking-tighter uppercase mb-6">
                Inmersión en <span className="text-[#d4af37]">360°</span>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-nature-primary)]/80 leading-relaxed font-medium mb-10">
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
           <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-nature-primary)] mb-6 uppercase tracking-tighter">Inmersión Total</h2>
           <p className="text-xl text-[var(--color-nature-primary)]/80 leading-relaxed font-medium">
              Un trayecto trazado para reconectarte con la naturaleza y la fe. Tómate tu tiempo, respira hondo y maravíllate sin prisa.
           </p>
        </div>
      </section>

      {/* 12. Parallax 2 */}
      <ParallaxDivider image="/Imagenes/Camino de Guadalupe/panoramica2.webp" />


      {/* Storytelling Section (Mosaico Infinite Zoom) */}
      <MosaicStoryReveal
        palette="nature"
        bgClass="bg-[var(--color-nature-bone)]"
        altPrefix="Camino de Guadalupe"
        sideImages={[
          encodeURI("/Imagenes/Camino de Guadalupe/Galeria/galeria-2.webp"),
          encodeURI("/Imagenes/Camino de Guadalupe/Galeria/galeria-3.webp"),
          encodeURI("/Imagenes/Camino de Guadalupe/Galeria/galeria-4.webp"),
          encodeURI("/Imagenes/Camino de Guadalupe/Galeria/galeria-5.webp"),
          encodeURI("/Imagenes/Camino de Guadalupe/Galeria/galeria-6.webp"),
          encodeURI("/Imagenes/Camino de Guadalupe/Galeria/galeria-7.webp"),
        ]}
        centralImage="/Imagenes/Camino de Guadalupe/caminodeguadalupestory.webp"
        titlePre="Vuelve a"
        titleHighlight="Encontrarte"
        description="México: vuelve a encontrarte. México: sé tú mismo. Te estamos esperando. Ven y descubre la paz del Camino de Guadalupe. No te arrepentirás."
        pdfLink="#"
        pdfLabel="Descargar Guía"
      />

      {/* 12. Grid Gallery */}
      <section id="galeria" className="bg-[var(--color-nature-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16 text-center">
                  <span className="text-[var(--color-nature-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-nature-primary)] uppercase tracking-tighter mb-4">Momentos del <span className="text-[#d4af37]">Camino</span></h2>
                  <p className="text-lg md:text-xl text-[var(--color-nature-primary)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
                    Explora nuestra galería visual y enamórate de cada rincón y detalle que encontrarás en tu recorrido.
                  </p>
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
           <img loading="lazy" src={encodeURI("/Imagenes/Camino de Guadalupe/Caminodeguadalupehero.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/60 to-black/90" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/15 backdrop-blur-md border border-white/20 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-black uppercase tracking-tighter leading-none mb-10 text-center">Inicia tu <span className="text-[#d4af37]">Peregrinaje</span></h2>
              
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
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-xl font-black uppercase tracking-widest btn-animated-border btn-rainbow-gold btn-variant-dark shadow-2xl flex items-center justify-center gap-4 transition-transform hover:scale-[1.02] cursor-pointer">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-nature-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">+52 55 7887 5134</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-nature-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">caminodeguadalupe.org</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-nature-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Av. Rodolfo Lozada Vallejo s/n, Col. Centro, C.P. 94150</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Camino de Guadalupe" paletteCategory="nature" phoneNumber="+52 55 7887 5134" />
    </main>
  );
};

export default CaminoDeGuadalupe;
