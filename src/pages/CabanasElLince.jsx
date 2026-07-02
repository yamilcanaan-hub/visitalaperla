import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import { Phone, MapPin, User, Users, Calendar, MessageCircle, Compass, Mail } from 'lucide-react';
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

// --- Subcomponente para el Hover de Imágenes en Cabañas ---
const CabinCard = ({ cabin }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  // Imágenes a ciclar: la principal + las del hover
  const allImages = [cabin.img, ...(cabin.hoverImages || [])];

  useEffect(() => {
    let interval;
    if (isHovered && allImages.length > 1) {
      interval = setInterval(() => {
        setImgIndex((prev) => (prev + 1) % allImages.length);
      }, 1500); // Cambia cada 1.5 segundos
    } else {
      setImgIndex(0); // Vuelve a la original si no está con hover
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
      className="bg-[var(--color-lince-bone)] rounded-[30px] overflow-hidden shadow-xl group cursor-pointer border border-gray-100 flex flex-col h-[400px]"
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
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-black uppercase text-[var(--color-lince-dark)] shadow-sm z-10">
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
          <h3 className="text-lg font-sans font-black uppercase italic text-[var(--color-lince-dark)] mb-1 truncate">{cabin.name}</h3>
          <p className="text-[var(--color-lince-dark)]/70 mb-2 text-xs line-clamp-2">{cabin.desc}</p>
          <div className="flex items-center justify-between border-t border-gray-200 pt-3 mt-auto">
            <div className="flex items-center gap-1 text-[var(--color-lince-dark)]/80 font-medium text-xs">
              <Users size={14} className="text-[var(--color-lince-primary)]" /> {cabin.capacity}
            </div>
            <button onClick={(e) => { e.stopPropagation(); document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-lince-primary)] font-bold uppercase text-xs hover:text-[var(--color-lince-dark)] transition-colors flex items-center gap-1">
              Reservar <Compass size={12} />
            </button>
          </div>
        </div>
    </motion.div>
  );
};

const CabanasElLince = () => {
  const [filter, setFilter] = useState('Todas');
  const [showAllCabins, setShowAllCabins] = useState(false);

  const basePath = "/Imagenes/cabanaslince";

  const eventsData = [
    { id: 1, title: 'Campamento', image: encodeURI(`${basePath}/atracciones/acampar.jpeg`), desc: 'Duerme al aire libre con el volcán de fondo.', buttonText: 'Reservar' },
    { id: 2, title: 'Amaneceres', image: encodeURI(`${basePath}/atracciones/amanecerespico.jpg`), desc: 'La luz dorada bañando la nieve al amanecer.', buttonText: 'Reservar' },
    { id: 3, title: 'Atardeceres', image: encodeURI(`${basePath}/atracciones/atardeceresvalle.jpeg`), desc: 'El valle de Orizaba se enciende de colores.', buttonText: 'Reservar' },
    { id: 4, title: 'Gastronomía', image: encodeURI(`${basePath}/atracciones/comidas.webp`), desc: 'Comidas tradicionales en nuestro restaurante.', buttonText: 'Reservar' },
    { id: 5, title: 'Desayunos', image: encodeURI(`${basePath}/atracciones/desayunos.webp`), desc: 'Empieza tu día con energía para la excursión.', buttonText: 'Reservar' },
    { id: 6, title: 'Noches Frías', image: encodeURI(`${basePath}/atracciones/noches.webp`), desc: 'Relájate alrededor de la chimenea o fogata.', buttonText: 'Reservar' },
    { id: 7, title: 'Cielo Nocturno', image: encodeURI(`${basePath}/atracciones/nochesestrelladas.webp`), desc: 'Observa la vía láctea sin contaminación lumínica.', buttonText: 'Reservar' },
    { id: 8, title: 'El Volcán', image: encodeURI(`${basePath}/atracciones/picocerca.jpg`), desc: 'El punto más cercano para admirar el Pico.', buttonText: 'Reservar' },
  ];

  const cabinsData = [
    { id: 1, name: 'Cabaña Lince', type: 'Familiares', capacity: '7 Personas', img: encodeURI(`${basePath}/cabanas/lince.webp`), hoverImages: [encodeURI(`${basePath}/cabanas/lince2.webp`), encodeURI(`${basePath}/cabanas/lince3.webp`), encodeURI(`${basePath}/cabanas/lince4.webp`)], desc: 'La cabaña principal, perfecta para vivir la montaña con amplio espacio.' },
    { id: 2, name: 'Cabaña Cascabel', type: 'Parejas', capacity: '2 Personas', img: encodeURI(`${basePath}/cabanas/cascabel.webp`), hoverImages: [encodeURI(`${basePath}/cabanas/cascabel2.webp`)], desc: 'El nido perfecto para desconectarte del mundo en pareja.' },
    { id: 3, name: 'Cabaña Conejo', type: 'Familiares', capacity: '4 Personas', img: encodeURI(`${basePath}/cabanas/conejo.webp`), hoverImages: [encodeURI(`${basePath}/cabanas/conejo2.webp`)], desc: 'Un espacio íntimo y acogedor a las faldas del volcán.' },
    { id: 4, name: 'Cabaña Coyote', type: 'Familiares', capacity: '7 Personas', img: encodeURI(`${basePath}/cabanas/coyote.webp`), hoverImages: [encodeURI(`${basePath}/cabanas/coyote2.webp`), encodeURI(`${basePath}/cabanas/coyote3.webp`)], desc: 'Vistas panorámicas y la mayor comodidad para grupos.' }
  ];

  const categories = ['Todas', 'Parejas', 'Familiares'];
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
    const phone = "5212722620611"; // El Lince phone
    const text = `¡Hola Cabañas El Lince! ⛰️\n\nMe gustaría solicitar información para una reserva:\n\n👤 *Nombre:* ${data.name}\n👥 *Personas:* ${data.guests}\n📅 *Fecha estimada:* ${data.date}\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <main className="bg-[var(--color-lince-bone)] text-[var(--color-lince-dark)] overflow-x-clip font-sans">
      <SEO
        title="Cabañas El Lince | La Perla"
        description="En el punto más alto y alejado de La Perla, con la vista más cercana y despejada del Pico de Orizaba. Desconexión total rodeado de naturaleza."
        image="/Imagenes/cabanaslince/lincehero.webp"
        url="/cabanas-el-lince"
      />
      {/* 1. Hero Section */}
      <div className="section-lince">
        <Hero 
          title={<>Cabañas<br /><span className="text-[var(--color-lince-accent)]">El Lince</span></>}
          subtitle="Donde el volcán se toca con las manos."
          badge="Hospedaje de Alta Montaña · La Perla"
          buttonColorClass="bg-[var(--color-lince-primary)] text-white hover:bg-[var(--color-lince-dark)]"
          actionText="Descubrir las Cabañas"
          onActionClick={() => document.getElementById('atractivos').scrollIntoView({ behavior: 'smooth' })}
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-[center_60%] bg-no-repeat" style={{ backgroundImage: `url('${encodeURI("/Imagenes/cabanaslince/lincehero.webp")}')` }}>
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock bgColorClass="bg-[var(--color-lince-primary)]" accentColorClass="text-[var(--color-lince-accent)]" stats={[
          { value: "4", suffix: "", label: "Cabañas" },
          { value: "22", suffix: "", label: "Lugares Hospedaje" },
          { value: "3,600", suffix: "m", label: "De Altura" },
          { value: "1", suffix: "", label: "Comedor Panorámico" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-lince-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-lince-dark)] mb-6 uppercase tracking-tighter">
            Hay vistas que se miran de lejos. <span className="text-[var(--color-lince-accent)]">Y una que casi se toca.</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-lince-dark)]/80 font-medium leading-relaxed">
            En el punto más alto y alejado de La Perla, El Lince regala la vista más cercana y despejada del Pico de Orizaba que existe. Despiertas, abres la puerta de tu cabaña inundándose con el sol, tan cerca que parece que lo tocas. La recompensa de quien se atreve a llegar lejos.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Videos + Bento Posters) */}
      <StickyVideoScroll 
        palette="lince"
        items={[
          {
            src: encodeURI("/videos/lince/v1.mp4"),
            poster: encodeURI("/Imagenes/cabanaslince/bentobox/picoalcance.webp"),
            title: "El Pico a tu alcance",
            subtitle: "Hospedarte en nuestras cabañas a 3,600 metros de altura."
          },
          {
            src: encodeURI("/videos/lince/v2.mp4"),
            poster: encodeURI("/Imagenes/cabanaslince/bentobox/desconexion.webp"),
            title: "Desconexión total",
            subtitle: "No es un destino fácil — y eso es exactamente su encanto."
          },
          {
            src: encodeURI("/videos/lince/v3.mp4"),
            poster: encodeURI("/Imagenes/cabanaslince/bentobox/refugio.webp"),
            title: "Tu propio refugio",
            subtitle: "Relájate y disfruta del comedor con vista panorámica inigualable."
          }
        ]}
      />

      {/* 3.5. Bento Grid: Tesoros Únicos */}
      <section className="py-24 px-6 bg-[var(--color-lince-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10 flex flex-col items-center justify-center">
            <span className="text-[var(--color-lince-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Magia & Entorno</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-lince-primary)] uppercase tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <span className="text-[var(--color-lince-accent)]">Únicos</span></h2>
            <p className="text-lg md:text-xl text-[var(--color-lince-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              En el punto más alto y alejado de La Perla, cada rincón de El Lince invita a la desconexión total frente al Pico de Orizaba.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <img loading="lazy" src={encodeURI("/Imagenes/cabanaslince/bentobox/picoalcance.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="El Pico a tu Alcance" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-lince-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-lince-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">El Pico a tu Alcance</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Hospédate a 3,600 metros de altura con la vista más cercana y despejada del Pico de Orizaba.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <img loading="lazy" src={encodeURI("/Imagenes/cabanaslince/bentobox/naturaleza.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Naturaleza Pura" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-lince-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-lince-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Naturaleza Pura</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Rodeado de bosque de niebla y fauna local, a las faldas del volcán.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <img loading="lazy" src={encodeURI("/Imagenes/cabanaslince/bentobox/desconexion.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Desconexión Total" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-lince-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-lince-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Desconexión Total</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">No es un destino fácil de llegar — y eso es exactamente su encanto.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <img loading="lazy" src={encodeURI("/Imagenes/cabanaslince/bentobox/refugio.webp")} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Tu Propio Refugio" />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-lince-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-lince-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Tu Propio Refugio</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Relájate y disfruta del comedor con vista panorámica inigualable.</p>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Actividades Interactivas (Noria) */}
      <EventsNoria events={eventsData} paletteCategory="lince" />

      {/* 5. Cabañas y Habitaciones */}
      <section id="atractivos" className="py-24 bg-[var(--color-lince-bone)] relative z-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-[var(--color-lince-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Hospedaje</span>
              <h2 className="text-5xl lg:text-6xl font-sans font-black text-[var(--color-lince-dark)] uppercase tracking-tighter">Nuestras <span className="text-[var(--color-lince-accent)]">Cabañas</span></h2>
            </div>
            
            <div className="flex gap-2 bg-white p-2 rounded-full shadow-sm border border-gray-100 overflow-x-auto no-scrollbar">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${filter === cat ? 'bg-[var(--color-lince-primary)] text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {visibleCabins.map(cabin => (
                <CabinCard key={cabin.id} cabin={cabin} />
              ))}
            </AnimatePresence>
          </motion.div>
          
          <div className="mt-16 text-center">
             {filteredCabins.length > 3 && (
               <button 
                  onClick={() => setShowAllCabins(!showAllCabins)}
                  className="px-10 py-4 border-2 border-[var(--color-lince-primary)] text-[var(--color-lince-primary)] hover:bg-[var(--color-lince-primary)] hover:text-white rounded-full font-black uppercase tracking-widest text-xs transition-colors"
               >
                 {showAllCabins ? 'Ver Menos' : 'Ver Todas las Opciones'}
               </button>
             )}
          </div>
        </div>
      </section>

      {/* 5.5. YouTube Cinematográfico (Placeholder) */}
      <section className="py-32 bg-[var(--color-lince-bone)] px-6 text-center">
        <div className="container mx-auto max-w-5xl">
             <span className="text-[var(--color-lince-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Conoce Nuestro Espacio</span>
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-lince-primary)] tracking-tighter uppercase mb-6">
                Vive la <span className="text-[var(--color-lince-accent)]">Altura</span>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-lince-dark)]/80 leading-relaxed font-medium mb-12 max-w-3xl mx-auto">
               Dale play al siguiente video y descubre por qué El Lince es el punto más cercano al Pico de Orizaba.
             </p>
             <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black flex items-center justify-center relative">
                 <p className="absolute text-white/50 font-bold uppercase tracking-widest text-sm md:text-base">Próximamente: Video de YouTube</p>
                 {/* Aquí se incrustará el iframe de YouTube cuando el enlace esté listo */}
             </div>
        </div>
      </section>

      {/* 6. Panorama 360 */}
      <section className="relative w-full h-[60vh] md:h-[80vh] lg:h-screen">
        <Panorama360
          imagePath={encodeURI("/Imagenes/cabanaslince/lince360.jpg")}
          placeholderPath={encodeURI("/Imagenes/cabanaslince/parallax1.jpg")}
          title="Cabañas El Lince 360°"
          height="100%"
        />
      </section>

      {/* 9. Storytelling (Mosaico Infinite Zoom) */}
      <MosaicStoryReveal
        palette="lince"
        bgClass="bg-[var(--color-lince-dark)]"
        altPrefix="Cabañas El Lince"
        sideImages={[
          encodeURI("/Imagenes/cabanaslince/galeria/comedor.webp"),
          encodeURI("/Imagenes/cabanaslince/galeria/lince.webp"),
          encodeURI("/Imagenes/cabanaslince/galeria/conejo.webp"),
          encodeURI("/Imagenes/cabanaslince/galeria/coyote.webp"),
          encodeURI("/Imagenes/cabanaslince/galeria/cascabel.webp"),
          encodeURI("/Imagenes/cabanaslince/galeria/Lince-4.webp"),
        ]}
        centralImage={encodeURI("/Imagenes/cabanaslince/lincestory.webp")}
        titlePre="Despierta. Abre la puerta."
        titleHighlight="Ahí está el volcán."
        description="En el punto más alto y alejado de La Perla, El Pico de Orizaba aparece gigantesco al abrir la puerta de tu cabaña."
        pdfLink="#"
        pdfLabel="Descargar Guía"
      />

      {/* 9.5 White Separator Section */}
      <section className="py-24 bg-[var(--color-lince-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-lince-primary)] mb-6 uppercase tracking-tighter">Desconexión <span className="text-[var(--color-lince-accent)]">Total</span></h2>
           <p className="text-xl text-[var(--color-lince-dark)]/80 leading-relaxed font-medium">
              Para aventureros que buscan la experiencia más cruda y cercana al volcán. Para quienes quieren desconectarse de verdad.
           </p>
        </div>
      </section>

      {/* 10. Parallax 2 */}
      <ParallaxDivider image="/Imagenes/cabanaslince/parallax1.jpg" />

      {/* 12. Grid Gallery (New Layout) */}
      <section id="galeria" className="bg-[var(--color-lince-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16">
                  <span className="text-[var(--color-lince-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-lince-primary)] uppercase tracking-tighter">Momentos en el <span className="text-[var(--color-lince-accent)]">Lince</span></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={[
                    "/Imagenes/cabanaslince/aa.webp",
                    "/Imagenes/cabanaslince/galeria/comedor.webp",
                    "/Imagenes/cabanaslince/Lince-2-2.webp",
                    "/Imagenes/cabanaslince/galeria/Lince-4.webp",
                    "/Imagenes/cabanaslince/centrolince.webp",
                    "/Imagenes/cabanaslince/base.webp",
                  ]} />
              </div>
          </div>
      </section>

      {/* 14. Reservas / Contacto (Unified Style) */}
      <section id="contacto" className="relative py-40 overflow-hidden bg-[var(--color-lince-dark)]">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/cabanaslince/lincehero.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-[var(--color-lince-dark)]/70" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-5xl lg:text-6xl font-sans font-black uppercase mb-10 text-center">Reserva tu <span className="text-[var(--color-lince-accent)]">Lugar</span></h2>
              
              <form onSubmit={sendWhatsApp} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-lince-accent)] ml-4 flex items-center gap-2 flex-nowrap"><User size={12} /> Tu Nombre</label>
                   <input required name="name" type="text" placeholder="¿Cómo te llamas?" className="w-full bg-[var(--color-lince-dark)]/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-lince-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-lince-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Users size={12} /> Personas</label>
                   <input required name="guests" type="number" min="1" placeholder="¿Cuántos vienen?" className="w-full bg-[var(--color-lince-dark)]/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-lince-primary)] transition-all placeholder:text-white/20" />
                </div>
                <div className="space-y-2 lg:col-span-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-lince-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Calendar size={12} /> Fecha Tentativa</label>
                   <input required name="date" type="date" className="w-full bg-[var(--color-lince-dark)]/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-lince-primary)] transition-all cursor-pointer" />
                </div>
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-2xl font-black bg-[var(--color-lince-primary)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-lince-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">272 262 0611</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-lince-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto@visitalaperla.mx</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-lince-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">Potrero Nuevo, La Perla</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 14. Custom Footer */}
      <TouristFooter centerName="Cabañas El Lince" paletteCategory="lince" />
    </main>
  );
};

export default CabanasElLince;
