import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { Phone, MapPin, User, Users, Calendar, MessageCircle, Compass } from 'lucide-react';
import Panorama360 from '../components/ui/Panorama360';
import EventsNoria from '../components/ui/EventsNoria';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Hero from '../components/sections/Hero';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import MosaicStoryReveal from '../components/sections/MosaicStoryReveal';
import SEO from '../components/ui/SEO';

const VillasPico = () => {
  const [filter, setFilter] = useState('Todas');
  const [showAllCabins, setShowAllCabins] = useState(false);

  const eventsData = [
    { id: 1, title: 'Bufete Dominical', image: encodeURI('/Imagenes/villaspico/actividades/bufete.webp'), desc: 'Disfruta del mejor sazón de la sierra.', buttonText: 'Reservar' },
    { id: 2, title: 'Cena Romántica', image: encodeURI('/Imagenes/villaspico/actividades/cenaromantica.webp'), desc: 'Una velada inolvidable bajo las estrellas.', buttonText: 'Reservar' },
    { id: 3, title: 'Ciclismo de Montaña', image: encodeURI('/Imagenes/villaspico/actividades/ciclismodemontaña.webp'), desc: 'Rutas desafiantes para los más aventureros.', buttonText: 'Reservar' },
    { id: 4, title: 'Estanque de Agua', image: encodeURI('/Imagenes/villaspico/actividades/estanquedeagua.webp'), desc: 'Relájate junto al agua cristalina.', buttonText: 'Reservar' },
    { id: 5, title: 'Jardines', image: encodeURI('/Imagenes/villaspico/actividades/jardin.webp'), desc: 'Pasea por nuestros jardines rodeados de naturaleza.', buttonText: 'Reservar' },
    { id: 6, title: 'Mirador al Valle', image: encodeURI('/Imagenes/villaspico/actividades/miradoralvalle.webp'), desc: 'Vistas panorámicas espectaculares.', buttonText: 'Reservar' },
    { id: 7, title: 'Ruta al Mirador', image: encodeURI('/Imagenes/villaspico/actividades/rutaalmirador.webp'), desc: 'Caminatas guiadas por senderos boscosos.', buttonText: 'Reservar' }
  ];

  const cabinsData = [
    { id: 1, name: 'Cabaña del Bosque', type: 'Familiar', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/villas1-2.webp'), desc: 'Amplia cabaña rodeada de naturaleza.' },
    { id: 2, name: 'Refugio Pico', type: 'Familiar', capacity: '8 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/villas1-3.webp'), desc: 'El lugar ideal para compartir con toda la familia.' },
    { id: 3, name: 'Cabaña Alpina', type: 'Familiar', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/villas1-4.webp'), desc: 'Acabados en madera con vistas a la sierra.' },
    { id: 4, name: 'Villa Mirador', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/villas1-7.webp'), desc: 'Perfecta para una escapada romántica.' },
    { id: 5, name: 'Cabaña Estelar', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/Villaspico-3-2.webp'), desc: 'Disfruta de las estrellas desde tu ventana.' },
    { id: 6, name: 'Glamping Lince', type: 'Premium', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/cabanasellince-3.webp'), desc: 'Acampa con todo el lujo en medio del bosque.' },
    { id: 7, name: 'Villa Oyamel', type: 'Familiar', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/Villaspico-2-3.webp'), desc: 'Comodidad y espacio para grupos.' },
    { id: 8, name: 'Villa Noche', type: 'Premium', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/villasheronoche.webp'), desc: 'Diseño exclusivo y vistas nocturnas.' },
    { id: 9, name: 'Albergue', type: 'Grupos', capacity: '12 Personas', img: encodeURI('/Imagenes/villaspico/cabañas/villaspico-19.webp'), desc: 'Para grupos grandes que buscan aventura.' }
  ];

  const categories = ['Todas', 'Parejas', 'Familiar', 'Grupos', 'Premium'];
  const filteredCabins = filter === 'Todas' ? cabinsData : cabinsData.filter(c => c.type === filter);
  const visibleCabins = showAllCabins ? filteredCabins : filteredCabins.slice(0, 3);

  // Scroll Parallax for Hero
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 800], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0.3]);

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    const phone = "5212727221953"; // Villas Pico phone
    const text = `¡Hola Villas Pico de Orizaba! ⛰️\n\nMe gustaría solicitar información para una reserva:\n\n👤 *Nombre:* ${data.name}\n👥 *Personas:* ${data.guests}\n📅 *Fecha estimada:* ${data.date}\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <main className="bg-[var(--color-pico-bone)] text-[var(--color-pico-dark)] overflow-x-clip font-sans">
      <SEO
        title="Villas Pico de Orizaba | La Perla"
        description="Hospédate en una de las 27 cabañas de Villas Pico, a los pies del Pico de Orizaba. Restaurante buffet, tirolesa, puentes colgantes y paseos a caballo."
        image="/Imagenes/villaspico/villashero.webp"
        url="/villas-pico"
      />
      {/* 1. Hero Section */}
      <div className="section-pico">
        <Hero 
          title={<>Villas<br /><span className="text-[var(--color-pico-accent)]">Pico de Orizaba</span></>}
          subtitle="Tu casa en la montaña."
          badge="Hospedaje de Montaña · La Perla"
          buttonColorClass="btn-rainbow-pico btn-variant-dark"
          actionText="Descubrir las Villas"
          onActionClick={() => document.getElementById('atractivos').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-[center_60%] bg-no-repeat" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspico/villashero.webp")}')` }}>
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock bgColorClass="bg-[var(--color-pico-primary)]" accentColorClass="text-[var(--color-pico-accent)]" stats={[
          { value: "30", suffix: " Años", label: "De trayectoria" },
          { value: "27", suffix: "", label: "Cabañas" },
          { value: "90", suffix: "", label: "Lugares Comedor" },
          { value: "100", suffix: "%", label: "Inolvidable" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-pico-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-pico-dark)] mb-6 uppercase tracking-tighter">
            Tu Casa en la <span className="text-[var(--color-pico-accent)]">Montaña</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 font-medium leading-relaxed">
            El proyecto ecoturístico más grande y establecido de La Perla. Casi 30 años de trayectoria te garantizan la experiencia de un hotel de montaña con el alma de la sierra.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        palette="pico"
        items={[
          {
            src: encodeURI("/videos/villaspico/video1.mp4"),
            poster: encodeURI("/Imagenes/villaspico/bentobox/entorno.webp"),
            title: "El latido de la montaña",
            subtitle: "La emoción y la aventura te esperan en cada sendero, puente y mirador de nuestra reserva."
          },
          {
            src: encodeURI("/videos/villaspico/video2.mp4"),
            poster: encodeURI("/Imagenes/villaspico/bentobox/tucasa.webp"),
            title: "Tu hogar en las nubes",
            subtitle: "Refugios donde la calidez de la madera y el fuego contrastan con la grandeza del Pico."
          },
          {
            src: encodeURI("/videos/villaspico/video3.mp4"),
            poster: encodeURI("/Imagenes/villaspico/bentobox/comida.webp"),
            title: "Tres décadas de magia",
            subtitle: "El alma de la sierra respira en cada rincón del proyecto turístico más grande de La Perla."
          }
        ]}
      />

      {/* 5. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-pico-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10 flex flex-col items-center justify-center">
            <span className="text-[var(--color-pico-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Exclusividad en las Nubes</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-pico-primary)] uppercase tracking-tighter max-w-4xl mx-auto mb-6 flex flex-wrap justify-center gap-x-4">Experiencias & <span className="text-[var(--color-pico-accent)]">Atracciones</span></h2>
            <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Hospédate en una de sus 27 cabañas y disfruta el restaurante buffet. Lánzate en tirolesa, recorre los puentes colgantes, pasea a caballo o sube al mirador del valle.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspico/bentobox/aventura.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-pico-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-pico-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Aventura Viva</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">La experiencia de la montaña con el alma de la sierra. Atrévete a explorar sin límites.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspico/bentobox/comida.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-pico-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-pico-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Sabor de Montaña</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Disfruta de nuestro famoso restaurante buffet con el auténtico sazón local.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspico/bentobox/tucasa.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-pico-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-pico-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Tu Casa en la Montaña</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">El proyecto ecoturístico más grande de La Perla, con 27 cabañas disponibles.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspico/bentobox/entorno.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-pico-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-pico-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Entorno Natural</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Casi 30 años en la montaña te garantizan una experiencia rodeada de biodiversidad.</p>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5.5. Cabañas Grid */}
      <section className="py-24 bg-[var(--color-pico-bone)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
             <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block text-[var(--color-pico-accent)]">Nuestras Villas</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-[var(--color-pico-dark)]">
                Encuentra tu <span className="text-[var(--color-pico-accent)]">Cabaña Ideal</span>
             </h2>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => { setFilter(cat); setShowAllCabins(false); }}
                className={`px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all duration-300 ${filter === cat ? 'bg-[var(--color-pico-primary)] text-white shadow-xl scale-105' : 'bg-[var(--color-pico-bone)] text-[var(--color-pico-dark)]/80 hover:bg-gray-200 shadow-sm'}`}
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
                     <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-pico-dark)] shadow-sm">
                       {cabin.type}
                     </div>
                   </div>
                   <div className="p-8">
                     <h3 className="text-2xl font-sans font-black uppercase text-[var(--color-pico-dark)] mb-2">{cabin.name}</h3>
                     <p className="text-slate-500 mb-6 min-h-[50px] font-medium">{cabin.desc}</p>
                     <div className="flex items-center justify-between border-t border-gray-200 pt-6">
                        <div className="flex items-center gap-2 text-[var(--color-pico-dark)]/80 font-medium">
                          <Users size={18} className="text-[var(--color-pico-primary)]" /> {cabin.capacity}
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-pico-primary)] font-bold uppercase text-sm hover:text-[var(--color-pico-dark)] transition-colors flex items-center gap-1">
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
                  className="px-10 py-4 rounded-full border-2 border-[var(--color-pico-primary)] text-[var(--color-pico-dark)] font-black uppercase tracking-widest hover:bg-[var(--color-pico-primary)] hover:text-white transition-all duration-300"
               >
                  {showAllCabins ? 'Ver menos cabañas' : 'Desplegar todas las cabañas'}
               </button>
             )}
             <p className="text-slate-500 italic font-medium mt-6">* Contamos con múltiples opciones únicas de hospedaje adaptadas para cualquier ocasión.</p>
          </div>
        </div>
      </section>

      {/* 6. Parallax 1 */}
      <ParallaxDivider image="/Imagenes/villaspico/parallax1.webp" />

      {/* 7. YouTube Cinematográfico (Placeholder) */}
      <section className="py-32 bg-[var(--color-pico-bone)] px-6 text-center">
        <div className="container mx-auto max-w-5xl">
             <span className="text-[var(--color-pico-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Conoce Nuestro Espacio</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-pico-primary)] tracking-tighter uppercase mb-6">
                Vive la <span className="text-[var(--color-pico-accent)]">Montaña</span>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
               Dale play al siguiente video y descubre por qué somos el proyecto ecoturístico más grande de La Perla.
             </p>
             <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black flex items-center justify-center relative">
                 <p className="absolute text-white/50 font-bold uppercase tracking-widest text-sm md:text-base">Próximamente: Video de YouTube</p>
                 {/* Aquí se incrustará el iframe de YouTube cuando el enlace esté listo */}
             </div>
        </div>
      </section>

      {/* 8. Text Intro to 360 Panorama */}
      <section className="py-24 bg-[var(--color-pico-bone)] px-6 text-center">
        <div className="container mx-auto max-w-4xl">
           <motion.div {...revealProps}>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-pico-dark)] tracking-tighter uppercase mb-6">
                Inmersión en <span className="text-[var(--color-pico-accent)]">360°</span>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium mb-10">
                Navega a través de nuestras instalaciones y explora cada rincón. Siente la inmensidad del paisaje mediante nuestro recorrido virtual interactivo.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 9. Panorama 360 Section */}
      <section className="relative h-[80vh] bg-black group">
        <Panorama360 imagePath={encodeURI("/Imagenes/villaspico/villaspico360.jpg")} placeholderPath={encodeURI("/Imagenes/villaspico/parallax1.webp")} title="Villas Pico 360°" height="100%" />
      </section>

      {/* 11.5. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-pico-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-white">
               Actividades en <span className="text-[var(--color-pico-accent)]">Villas Pico</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mt-6 font-medium">
              Aventuras y relajación para toda la familia.
            </p>
          </div>
        </div>
        
        {/* Render the 3D Carousel instead of expandable cards */}
        <EventsNoria items={eventsData} palette="pico" />
      </section>

      {/* 11. Storytelling (Mosaico Infinite Zoom) */}
      <MosaicStoryReveal
        palette="pico"
        bgClass="bg-[var(--color-pico-bone)]"
        altPrefix="Villas Pico de Orizaba"
        sideImages={[
          encodeURI("/Imagenes/villaspico/galeria/cabanasellince-3.webp"),
          encodeURI("/Imagenes/villaspico/galeria/Villaspico-13.webp"),
          encodeURI("/Imagenes/villaspico/galeria/Villaspico-2-3.webp"),
          encodeURI("/Imagenes/villaspico/galeria/Villaspico-6.webp"),
          encodeURI("/Imagenes/villaspico/galeria/actividades.webp"),
          encodeURI("/Imagenes/villaspico/galeria/jardin.webp"),
        ]}
        centralImage={encodeURI("/Imagenes/villaspico/villaspicostory.webp")}
        titlePre="Legado en"
        titleHighlight="La Montaña"
        description="Casi 30 años de experiencia transformando la sierra en el proyecto ecoturístico más grande de La Perla, manteniendo siempre la calidez de un refugio auténtico."
        pdfLink="#"
        pdfLabel="Descargar Guía"
      />

      {/* 9.5 White Separator Section */}
      <section className="py-24 bg-[var(--color-pico-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-pico-primary)] mb-6 uppercase tracking-tighter">La Grandeza de la <span className="text-[var(--color-pico-accent)]">Sierra</span></h2>
           <p className="text-xl text-[var(--color-pico-dark)]/80 leading-relaxed font-medium">
              Villas Pico de Orizaba es el centro ecoturístico más establecido y reconocido. Aquí no se improvisa: años de trayectoria se sienten en cada detalle, desde sus cabañas hasta su restaurante.
           </p>
        </div>
      </section>

      {/* 10. Parallax 2 */}
      <ParallaxDivider image="/Imagenes/villaspico/parallax2.webp" />

      {/* 12. Grid Gallery (New Layout) */}
      <section id="galeria" className="bg-[var(--color-pico-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16">
                  <span className="text-[var(--color-pico-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-pico-primary)] uppercase tracking-tighter">Momentos en la <span className="text-[var(--color-pico-accent)]">Montaña</span></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={[
                    "/Imagenes/villaspico/galeria/cabanasellince-3.webp",
                    "/Imagenes/villaspico/galeria/Villaspico-13.webp",
                    "/Imagenes/villaspico/galeria/Villaspico-2-3.webp",
                    "/Imagenes/villaspico/galeria/Villaspico-6.webp",
                    "/Imagenes/villaspico/galeria/actividades.webp",
                    "/Imagenes/villaspico/galeria/jardin.webp",
                    "/Imagenes/villaspico/galeria/panoramica2.webp",
                    "/Imagenes/villaspico/galeria/villas1-4.webp",
                    "/Imagenes/villaspico/galeria/villasheronoche.webp",
                    "/Imagenes/villaspico/galeria/villaspico-24.webp",
                  ]} />
              </div>
          </div>
      </section>

      {/* 14. Reservas / Contacto (Unified Style) */}
      <section id="contacto" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/villaspico/villashero.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-black uppercase mb-10 text-center">Reserva tu <span className="text-[var(--color-pico-accent)]">Lugar</span></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-2xl font-black bg-gradient-to-r from-[var(--color-pico-primary)] to-[var(--color-pico-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-pico-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">272 722 1953</p></div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-pico-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Loma Panda, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Villas Pico de Orizaba" paletteCategory="pico" />
    </main>
  );
};

export default VillasPico;
