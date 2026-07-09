import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import Panorama360 from '../components/ui/Panorama360';
import EventsNoria from '../components/ui/EventsNoria';
import StickyVideoScroll from '../components/ui/StickyVideoScroll';
import Hero from '../components/sections/Hero';
import AnimatedCounterBlock from '../components/ui/AnimatedCounterBlock';
import TouristFooter from '../components/ui/TouristFooter';
import CinemaGallery from '../components/ui/CinemaGallery';
import ParallaxDivider from '../components/ui/ParallaxDivider';
import MosaicStoryReveal from '../components/sections/MosaicStoryReveal';
import { Users, Compass, User, Calendar, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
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
            <button onClick={(e) => { e.stopPropagation(); document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' }); }} className="text-[var(--color-cielo-primary)] font-bold uppercase text-xs hover:text-[var(--color-cielo-dark)] transition-colors flex items-center gap-1">
              Reservar <Compass size={12} />
            </button>
          </div>
        </div>
    </motion.div>
  );
};

const VillasPuertaDelCielo = () => {
  const [filter, setFilter] = useState('Todas');
  const [showAllCabins, setShowAllCabins] = useState(false);

  const eventsData = [
    { id: 1, title: 'Amaneceres Mágicos', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/amaneceres.webp'), desc: 'Despierta por encima de las nubes y contempla el mejor amanecer.', buttonText: 'Reservar' },
    { id: 2, title: 'Noches Estrelladas', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/estrellas.webp'), desc: 'Observa el cielo nocturno en completa oscuridad sin contaminación lumínica.', buttonText: 'Reservar' },
    { id: 3, title: 'Atardeceres Dorados', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/atardeceres.webp'), desc: 'Disfruta de la caída del sol con vistas inigualables al volcán.', buttonText: 'Reservar' },
    { id: 4, title: 'Puente Tibetano', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/puentetibetano.webp'), desc: 'Cruza los cielos y desafía el vértigo en nuestro puente colgante.', buttonText: 'Reservar' },
    { id: 5, title: 'Paseos a Caballo', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/paseosacaballo.webp'), desc: 'Recorre los imponentes senderos de la montaña.', buttonText: 'Reservar' },
    { id: 6, title: 'Miradores', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/fotografias.webp'), desc: 'Lleva tu cámara y captura momentos irrepetibles.', buttonText: 'Reservar' },
    { id: 7, title: 'Noches Románticas', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/nochesromanticas.webp'), desc: 'Una velada inolvidable diseñada para parejas en las alturas.', buttonText: 'Reservar' },
    { id: 8, title: 'Bufete de Fin de Semana', image: encodeURI('/Imagenes/villaspuertadelcielo/actividades/bufettes.webp'), desc: 'Disfruta de la mejor gastronomía local en nuestro restaurante.', buttonText: 'Reservar' }
  ];

  const basePath = "/Imagenes/villaspuertadelcielo/cabanas";

  const cabinsData = [
    { 
      id: 1, 
      name: 'Villa Estilo Suiza', 
      type: 'Premium', 
      capacity: '2 a 4 Personas', 
      img: encodeURI(`${basePath}/villaestilosuizo.webp`), 
      hoverImages: [encodeURI(`${basePath}/villaestilosuizo2.webp`), encodeURI(`${basePath}/villaestilosuizo3.webp`), encodeURI(`${basePath}/villaestilosuizo4.webp`)],
      desc: 'Despierta con la primera luz del día tocando tu ventana en nuestra cabaña premium.' 
    },
    { 
      id: 2, 
      name: 'Villa Familiar', 
      type: 'Familiares', 
      capacity: '10 Personas', 
      img: encodeURI(`${basePath}/villafamiliar.webp`), 
      hoverImages: [encodeURI(`${basePath}/villafamiliar2.webp`), encodeURI(`${basePath}/villafamiliar3.webp`), encodeURI(`${basePath}/villafamiliar4.webp`), encodeURI(`${basePath}/villafamiliar5.webp`)],
      desc: 'Espacio de sobra para toda la familia con comodidades completas y áreas comunes.' 
    },
    { 
      id: 3, 
      name: 'Villa Panorámica Grande', 
      type: 'Familiares', 
      capacity: '4 Personas', 
      img: encodeURI(`${basePath}/villapanoramica.webp`), 
      hoverImages: [encodeURI(`${basePath}/villapanoramica2.webp`), encodeURI(`${basePath}/villapanoramica3.webp`), encodeURI(`${basePath}/villapanoramica4.webp`)],
      desc: 'Las mejores vistas del valle directamente desde tu terraza privada.' 
    },
    { 
      id: 4, 
      name: 'Villa Panorámica Chica', 
      type: 'Parejas', 
      capacity: '2 Personas', 
      img: encodeURI(`${basePath}/villapanoramicachica.webp`), 
      hoverImages: [encodeURI(`${basePath}/villapanoramicachica2.webp`)],
      desc: 'Un refugio íntimo e ideal para parejas que buscan conexión natural.' 
    },
    { 
      id: 5, 
      name: 'Cabaña Alpina', 
      type: 'Familiares', 
      capacity: '8 Personas', 
      img: encodeURI('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-4-3.webp'), 
      desc: 'Acabados cálidos y acogedores rodeados de la inmensidad de la sierra.' 
    },
    { 
      id: 6, 
      name: 'Glamping Cielo', 
      type: 'Parejas', 
      capacity: '2 Personas', 
      img: encodeURI('/Imagenes/villaspuertadelcielo/VillasPuertadelCielo-8-2.webp'),
      desc: 'Acampa con glamour y una vista inigualable bajo el manto estrellado.' 
    },
    { 
      id: 7, 
      name: 'Refugio del Viento', 
      type: 'Parejas', 
      capacity: '2 Personas', 
      img: encodeURI('/Imagenes/villaspuertadelcielo/cabanas/Villaspuertadelcielo-11.webp'), 
      desc: 'Una cabaña discreta donde solo se escucha el viento.' 
    },
    { 
      id: 8, 
      name: 'Cabaña Nubes', 
      type: 'Premium', 
      capacity: '5 Personas', 
      img: encodeURI('/Imagenes/villaspuertadelcielo/cabanas/Villaspuertadelcielo-18.webp'), 
      desc: 'Despierta por encima del mar de niebla.' 
    }
  ];

  const categories = ['Todas', 'Parejas', 'Familiares', 'Premium'];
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
    const phone = "5212722342043"; // Updated contact number
    const text = `¡Hola Villas Puerta del Cielo! ☁️\n\nMe gustaría solicitar información para una reserva:\n\n👤 *Nombre:* ${data.name}\n👥 *Personas:* ${data.guests}\n📅 *Fecha estimada:* ${data.date}\n\n¡Muchas gracias!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const revealProps = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <main className="bg-[var(--color-cielo-bone)] text-[var(--color-cielo-dark)] overflow-x-clip font-sans">
      <SEO
        title="Villas Puerta del Cielo | La Perla"
        description="Despierta sobre un mar de nubes con vista al Pico de Orizaba. Villas, glamping y cabañas familiares con tirolesa, puente tibetano y paseos a caballo."
        image="/Imagenes/villaspuertadelcielo/puertadelcielohero.webp"
        url="/villas-puerta-del-cielo"
      />
      {/* 1. Hero Section */}
      <div className="section-cielo">
        <Hero 
          title={<>Villas<br /><span className="text-[var(--color-cielo-accent)]">Puerta del Cielo</span></>}
          subtitle="Donde la tierra toca las nubes."
          badge="Centro Ecoturístico · La Perla"
          buttonColorClass="btn-rainbow-cielo btn-variant-dark"
          actionText="Descubrir las Villas"
          youtubeVideoId="TB_WMsxvTds"
          bgElement={
            <div className="absolute inset-0 z-0 h-[100%] bg-cover bg-[center_top] bg-no-repeat" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/puertadelcielohero.webp")}')` }}>
            </div>
          }
        />
      </div>

      {/* 2. Animated Counter */}
      <AnimatedCounterBlock bgColorClass="bg-[var(--color-cielo-primary)]" accentColorClass="text-[var(--color-cielo-accent)]" stats={[
          { value: "3400", suffix: " m", label: "De altitud" },
          { value: "10", suffix: "", label: "Cabañas" },
          { value: "5", suffix: "", label: "Actividades de montaña" },
          { value: "100", suffix: "%", label: "Inolvidable" }
        ]} 
      />

      {/* 2.5 Text Intro before Videos */}
      <section className="py-24 px-6 bg-[var(--color-cielo-bone)] text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-cielo-dark)] mb-6 uppercase tracking-tighter">
            Despierta por encima de las <span className="text-[var(--color-cielo-accent)]">Nubes</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 font-medium leading-relaxed">
            Hospédate en una cabaña a 3,400 metros con vista al Pico de Orizaba. Una experiencia completa de montaña con restaurante, aventura y el espectáculo inigualable de ver nacer el sol sobre un mar de nubes que cubre el valle.
          </p>
        </div>
      </section>

      {/* 3. Sticky Video Scroll (Parallax Cards) */}
      <StickyVideoScroll 
        palette="cielo"
        items={[
          {
            src: encodeURI("/videos/villaspuertadelcielo/video1.mp4"),
            poster: encodeURI("/Imagenes/villaspuertadelcielo/parallax1.webp"),
            title: "Un amanecer sobre las nubes",
            subtitle: "Despierta frente a un espectacular mar de niebla que cubre el valle mientras el sol baña la montaña."
          },
          {
            src: encodeURI("/videos/villaspuertadelcielo/video2.mp4"),
            poster: encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-15.webp"),
            title: "El guardián de piedra",
            subtitle: "Siente la majestuosidad inquebrantable del Citlaltépetl, tan cerca que casi parece respirar a tu lado."
          },
          {
            src: encodeURI("/videos/villaspuertadelcielo/video3.mp4"),
            poster: encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-21.webp"),
            title: "El firmamento a tu alcance",
            subtitle: "Cuando la luz se apaga, la inmensidad del cielo se enciende. Un espectáculo estelar reservado para la cima."
          }
        ]}
      />

      {/* 5. Bento Grid: Atractivos */}
      <section id="atractivos" className="py-24 px-6 bg-[var(--color-cielo-bone)]">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16 relative z-10 flex flex-col items-center justify-center">
            <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Un Paraíso de Altura</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase tracking-tighter max-w-4xl mx-auto mb-6 flex flex-wrap justify-center gap-x-4">Tesoros <span className="text-[var(--color-cielo-accent)]">Únicos</span></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Hospédate en una cabaña con vista al Pico de Orizaba y come en el restaurante de montaña. Lánzate en tirolesa, cruza el puente tibetano, pasea a caballo o cosecha tu propia papa y cocínala. Una experiencia para parejas y familias que conecta con las emociones.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[350px]">
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/bentobox/amanecer.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-cielo-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-cielo-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Espectáculos Celestes</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">El sol nace sobre un mar de nubes que cubre el valle. Un paisaje de cielos despejados e inmensidad.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/bentobox/tirolesa.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-cielo-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-cielo-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Aventura Viva</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Desafía tus propios límites. Actividades en las alturas para los amantes de la adrenalina.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/bentobox/caballos.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-cielo-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-cielo-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Conexión Natural</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Pasea por el bosque, respira aire puro y descubre los secretos que esconde la montaña.</p>
                 </div>
               </div>
            </motion.div>
            <motion.div {...revealProps} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/villaspuertadelcielo/bentobox/delicias.webp")}')` }} />
               <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 bg-[var(--color-cielo-primary)]/40 backdrop-blur-md border border-white/20 rounded-xl p-3 md:p-4 transition-all duration-500 overflow-hidden group-hover:bg-[var(--color-cielo-primary)]/80 flex flex-col justify-end z-10">
                 <h3 className="text-lg md:text-xl font-sans font-black uppercase tracking-tighter text-white drop-shadow-lg">Gastronomía de Altura</h3>
                 <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500">
                    <p className="text-white/90 text-xs md:text-sm font-medium leading-relaxed overflow-hidden mt-0 group-hover:mt-2 transition-all duration-500">Disfruta de nuestro restaurante de montaña. Sabores locales preparados con tradición.</p>
                 </div>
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
             <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-[var(--color-cielo-dark)]">
                Encuentra tu <span className="text-[var(--color-cielo-accent)]">Cabaña Ideal</span>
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
                <CabinCard key={cabin.id} cabin={cabin} />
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
      <ParallaxDivider image="/Imagenes/villaspuertadelcielo/parallax1.webp" />

      {/* 7. YouTube Cinematográfico */}
      <section className="py-32 px-6 bg-[var(--color-cielo-bone)] overflow-hidden text-center">
          <div className="container mx-auto max-w-5xl">
              <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-6 block">Conoce Nuestro Espacio</span>
              <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] mb-6 uppercase tracking-tighter">Vuela Sobre <span className="text-[var(--color-cielo-accent)]">Las Nubes</span></h2>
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
             <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-dark)] tracking-tighter uppercase mb-6">
                Inmersión en <span className="text-[var(--color-cielo-accent)]">360°</span>
             </h2>
             <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium mb-10">
                Navega a través de nuestras instalaciones y explora cada rincón. Siente la inmensidad del paisaje mediante nuestro recorrido virtual interactivo.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 9. Panorama 360 Section */}
      <section className="relative h-[80vh] bg-black group">
        <Panorama360 imagePath={encodeURI("/Imagenes/villaspuertadelcielo/360.jpg")} placeholderPath={encodeURI("/Imagenes/villaspuertadelcielo/parallax1.webp")} title="Villas Puerta del Cielo 360°" height="100%" />
      </section>

      {/* 11.5. Eventos Especiales (Noria 3D) */}
      <section className="py-32 bg-[var(--color-cielo-dark)] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter uppercase text-white">
               Actividades en <span className="text-[var(--color-cielo-accent)]">Puerta del Cielo</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto mt-6 font-medium">
              Aventuras inolvidables a 3,400 metros de altura.
            </p>
          </div>
        </div>
        
        {/* Render the 3D Carousel instead of expandable cards */}
        <EventsNoria items={eventsData} palette="cielo" />
      </section>

      {/* 11. Storytelling (Mosaico Infinite Zoom) */}
      <MosaicStoryReveal
        palette="cielo"
        bgClass="bg-[var(--color-cielo-bone)]"
        altPrefix="Villas Puerta del Cielo"
        sideImages={[
          encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-6.webp"),
          encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-12.webp"),
          encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-15.webp"),
          encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-19.webp"),
          encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-20.webp"),
          encodeURI("/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-21.webp"),
        ]}
        centralImage={encodeURI("/Imagenes/villaspuertadelcielo/storytelling.webp")}
        titlePre="Amanecer"
        titleHighlight="Sobre Las Nubes"
        description="A 3,400 metros, el amanecer no se mira hacia arriba: se mira hacia abajo. El sol nace sobre un mar de nubes que cubre el valle, y por unos minutos el mundo entero queda a tus pies."
        pdfLink="#"
        pdfLabel="Descargar Guía"
      />

      {/* 9.5 White Separator Section */}
      <section className="py-24 bg-[var(--color-cielo-bone)] px-6 text-center relative z-10">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-5xl font-sans font-black text-[var(--color-cielo-primary)] mb-6 uppercase tracking-tighter">Paraíso en las <span className="text-[var(--color-cielo-accent)]">Alturas</span></h2>
           <p className="text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium">
              Para parejas que buscan una experiencia romántica e inolvidable. Para familias con niños que quieren aventura y naturaleza. Para cualquiera que quiera ver el mundo desde arriba.
           </p>
        </div>
      </section>

      {/* 10. Parallax 2 */}
      <ParallaxDivider image="/Imagenes/villaspuertadelcielo/parallax2.webp" />

      {/* 12. Grid Gallery (New Layout) */}
      <section id="galeria" className="bg-[var(--color-cielo-bone)] py-32 px-6 relative z-50">
          <div className="container mx-auto max-w-7xl">
              <div className="mb-16">
                  <span className="text-[var(--color-cielo-muted)] font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Galería</span>
                  <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase tracking-tighter">Momentos en el <span className="text-[var(--color-cielo-accent)]">Cielo</span></h2>
              </div>
              
              <div className="px-4">
                  <CinemaGallery images={[
                    "/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-6.webp",
                    "/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-12.webp",
                    "/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-15.webp",
                    "/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-19.webp",
                    "/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-20.webp",
                    "/Imagenes/villaspuertadelcielo/galeria/Villaspuertadelcielo-21.webp",
                    "/Imagenes/villaspuertadelcielo/galeria/DJI_20260530002423_0521_D.webp",
                  ]} />
              </div>
          </div>
      </section>


      {/* 14. Reservas / Contacto (Unified Style) */}
      <section id="contacto" className="relative py-40 overflow-hidden bg-gray-300">
        <div className="absolute inset-0 z-0">
           <img loading="lazy" src={encodeURI("/Imagenes/villaspuertadelcielo/VillasPuertadelCielo-22.webp")} className="w-full h-full object-cover shadow-2xl" alt="Booking" />
           <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/80" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div {...revealProps} className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 lg:p-16 rounded-[40px] shadow-2xl text-white">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-black uppercase mb-10 text-center">Reserva tu <span className="text-[var(--color-cielo-accent)]">Lugar</span></h2>
              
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
                <button type="submit" className="md:col-span-2 py-6 rounded-2xl font-sans text-2xl font-black bg-gradient-to-r from-[var(--color-cielo-primary)] to-[var(--color-cielo-light)] text-white hover:scale-[1.02] shadow-2xl flex items-center justify-center gap-4 transition-transform">
                   <MessageCircle size={24} /> Cotizar por WhatsApp
                </button>
              </form>

              {/* Contact Info Grid Integrado */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><Phone size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Llámanos</p><p className="text-xs font-bold">272 234 2043</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><Mail size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Email</p><p className="text-xs font-bold">contacto.villas.puertadelcielo@gmail.com</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[var(--color-cielo-accent)]"><MapPin size={18} /></div>
                  <div><p className="text-[8px] uppercase tracking-tighter opacity-50 font-bold">Ubicación</p><p className="text-xs font-bold">San Miguel Pilancón, La Perla</p></div>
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
