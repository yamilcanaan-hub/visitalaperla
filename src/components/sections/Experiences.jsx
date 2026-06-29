import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, MapPin, Sparkles, MessageSquare, Clock, ShieldAlert, Mountain, Home as HomeIcon, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedGradientText } from '../ui/AnimatedGradientText';

const experiencesData = [
  // 1. Cascadas el Paraíso
  {
    id: 'senderismo-mirador',
    title: "Senderismo al Mirador",
    organizer: "Cascadas el Paraíso",
    description: "Una caminata guiada memorable desde la base de las cascadas hasta el mirador escénico. Explora densos senderos de bosque de niebla y asómbrate con vistas panorámicas espectaculares del cañón.",
    price: "$100 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/mirador.webp"),
    category: "cascadas",
    duration: "2 - 3 horas",
    difficulty: "Fácil",
    colSpan: "lg:col-span-2 lg:row-span-2",
    isBentoLarge: true
  },
  {
    id: 'cabalgata-mirador',
    title: "Cabalgata al Mirador",
    organizer: "Cascadas el Paraíso",
    description: "Disfruta de la misma y hermosa ruta hacia el mirador escénico pero en una cabalgata guiada por expertos locales. Una aventura tradicional perfecta para conectar con la naturaleza y admirar el paisaje.",
    price: "$200 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/cabalgataalmirador.webp"),
    category: "cascadas",
    duration: "2 horas",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  {
    id: 'observacion-aves',
    title: "Observación de aves",
    organizer: "Cascadas el Paraíso",
    description: "Adéntrate en los senderos tranquilos para admirar la diversidad de aves endémicas en su hábitat natural.",
    price: "$50 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/admiraraves.webp"),
    category: "cascadas",
    duration: "1 - 2 horas",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  // 2. Villas Puerta del Cielo
  {
    id: 'puente-tibetano',
    title: "Puente Tibetano",
    organizer: "Villas Puerta del Cielo",
    description: "Cruza nuestro puente tibetano suspendido sobre las copas de los árboles. Una inyección de adrenalina con vistas vertiginosas de los valles y las faldas del volcán que te dejarán sin aliento.",
    price: "$80 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/puentetibetano.webp"),
    category: "puerta-cielo",
    duration: "Aventura local",
    difficulty: "Moderado",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  {
    id: 'tirolesas',
    title: "Tirolesas",
    organizer: "Villas Puerta del Cielo",
    description: "Siente la adrenalina pura al deslizarte a toda velocidad por nuestras tirolesas, volando sobre los impresionantes paisajes de la montaña.",
    price: "$80 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/tirolesas.webp"),
    category: "puerta-cielo",
    duration: "Aventura local",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  {
    id: 'paseo-caballo',
    title: "Paseo a Caballo",
    organizer: "Villas Puerta del Cielo",
    description: "Recorre con calma los arbolados caminos locales y senderos alpinos que rodean las villas. Monta hermosos ejemplares en compañía de guías locales que te mostrarán los rincones más pacíficos del bosque.",
    price: "$80 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/paseoacaballo.webp"),
    category: "puerta-cielo",
    duration: "Recorrido local",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-2",
    isBentoTall: true
  },
  {
    id: 'desayuno-buffet',
    title: "Desayuno Buffet",
    organizer: "Villas Pico",
    description: "Servicio de restaurante con deliciosa comida local. Buffet disponible los domingos y en temporada vacacional. (Grupos > 10 personas reservar con 2 días de anticipación).",
    price: "$150 MXN",
    unit: "adulto / $110 niños",
    image: encodeURI("/Imagenes/Experiencias Unicas/buffet.webp"),
    category: "villas-pico",
    duration: "8:30 AM - 4:00 PM",
    difficulty: "Fácil",
    colSpan: "lg:col-span-2 lg:row-span-1",
    isBentoWide: true
  },
  {
    id: 'senderismo-cascadas-hielo',
    title: "Senderismo Cascadas de Hielo",
    organizer: "Villas Puerta del Cielo",
    description: "Una retadora expedición alpina de 19 km cruzando valles y senderos de alta montaña para admirar las impresionantes cascadas congeladas que se forman durante los meses más fríos del invierno.",
    price: "$450 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/cascadasdehielo.webp"),
    category: "puerta-cielo",
    duration: "Día completo (19km)",
    difficulty: "Difícil (Temporada)",
    colSpan: "lg:col-span-2 lg:row-span-1",
    isBentoWide: true
  },
  {
    id: 'cosecha-papa',
    title: "Cosecha de Papa Tradicional",
    organizer: "Villas Puerta del Cielo",
    description: "Sumérgete en la cultura campesina de altura participando activamente en la tradicional cosecha de papa junto a los agricultores de la comunidad. Una experiencia interactiva llena de aprendizaje y tradición.",
    price: "$80 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/Experiencias Unicas/cosechadepapa.webp"),
    category: "puerta-cielo",
    duration: "Julio a Septiembre",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  // 3. Villas Pico
  {
    id: 'montanismo-pico',
    title: "Alpinismo Pico de Orizaba",
    organizer: "Villas Pico",
    description: "Conquista la cima más alta de México en una expedición de alta montaña de nivel intermedio, guiada por expertos alpinistas certificados y con el mejor equipamiento de seguridad.",
    price: "$1,800 MXN",
    unit: "persona",
    image: "/Imagenes/villaspico/panoramicavillas.jpg",
    category: "villas-pico",
    duration: "1.5 Días",
    difficulty: "Difícil",
    colSpan: "lg:col-span-2 lg:row-span-2",
    isBentoLarge: true
  },
  {
    id: 'campamento-estrellas',
    title: "Campamento bajo las Estrellas",
    organizer: "Villas Pico",
    description: "Pasa una noche mágica acampando bajo el cielo más despejado de la región volcánica en nuestras áreas verdes seguras, equipadas con fogatas y servicios completos.",
    price: "$150 MXN",
    unit: "persona",
    image: "/assets/Villaspico.webp",
    category: "villas-pico",
    duration: "Noche completa",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  // 4. Cabañas El Lince
  {
    id: 'senderismo-oyamel',
    title: "Senderismo en Bosque de Oyamel",
    organizer: "Cabañas El Lince",
    description: "Recorrido interpretativo de media montaña a través de espesos bosques de pino y oyamel, ideal para avistar aves nativas y respirar aire puro alpino.",
    price: "$120 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/cabañaslince/centrolince.webp"),
    category: "lince",
    duration: "3 horas",
    difficulty: "Fácil",
    colSpan: "lg:col-span-1 lg:row-span-1"
  },
  {
    id: 'fogata-leyendas',
    title: "Fogata y Historias de Leyenda",
    organizer: "Cabañas El Lince",
    description: "Reúnete junto a la fogata con una taza caliente de café de altura para escuchar leyendas y crónicas tradicionales relatadas por nativos de la montaña.",
    price: "$90 MXN",
    unit: "persona",
    image: encodeURI("/Imagenes/cabañaslince/centrolince.webp"),
    category: "lince",
    duration: "2 horas",
    difficulty: "Fácil",
    colSpan: "lg:col-span-2 lg:row-span-1",
    isBentoWide: true
  }
];

const Experiences = () => {
  const [filter, setFilter] = useState('all');

  // Filtrar primero
  const filteredExperiences = filter === 'all' 
    ? experiencesData 
    : experiencesData.filter(exp => exp.category === filter);

  // Mostrar hasta 7 experiencias en el preview de la Home para llenar el espacio
  const displayedExperiences = filteredExperiences.slice(0, 7);

  const handleReserve = (exp) => {
    const phone = "5212727221953"; // Contacto de reservas unificado
    const message = `¡Hola! Me interesa reservar la experiencia única de "${exp.title}" organizada por "${exp.organizer}". ¿Me podrían dar información sobre disponibilidad y horarios? ¡Gracias!`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const hasMoreThanSeven = filteredExperiences.length > 7;

  return (
    <section id="experiencias" className="py-32 bg-[#06457F] text-white overflow-hidden relative">
      {/* Elementos Decorativos de Fondo */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0474C4]/10 rounded-full filter blur-[120px] pointer-events-none transform-gpu" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#A8C4EC]/10 rounded-full filter blur-[120px] pointer-events-none transform-gpu" />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-white font-black uppercase tracking-[0.5em] text-xs mb-4 block">Experiencias Exclusivas</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-sans font-black text-white tracking-tighter leading-none mb-6 uppercase break-words">
            Experiencias <AnimatedGradientText colorFrom="#5379AE" colorTo="#A8C4EC" className="italic">Únicas</AnimatedGradientText>
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Descubre actividades locales diseñadas para conectar con la naturaleza de La Perla, organizadas de forma segura por nuestros centros turísticos oficiales.
          </p>
        </div>

        {/* Filtros de Categorías */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16 max-w-5xl mx-auto">
          {[
            { id: 'all', label: 'Todas las Experiencias', icon: Compass },
            { id: 'cascadas', label: 'Cascadas el Paraíso', icon: MapPin },
            { id: 'puerta-cielo', label: 'Villas Puerta del Cielo', icon: Sparkles },
            { id: 'villas-pico', label: 'Villas Pico', icon: Mountain },
            { id: 'lince', label: 'Cabañas El Lince', icon: HomeIcon }
          ].map((btn) => {
            const Icon = btn.icon;
            const isActive = filter === btn.id;
            return (
              <motion.button
                key={btn.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setFilter(btn.id);
                }}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive 
                    ? 'bg-white text-slate-950 shadow-[0_0_20px_rgba(255,255,255,0.15)] border border-white' 
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--color-luxury-primary)]' : 'text-gray-400'}`} />
                {btn.label}
              </motion.button>
            );
          })}
        </div>

        {/* Bento Grid layout */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[280px] gap-8"
        >
          <AnimatePresence mode="wait">
            {displayedExperiences.map((exp) => {
              // Desactivar bento dinámico si se filtra un solo centro para que no haya huecos
              const isFilteredMode = filter !== 'all';
              const colSpanClass = isFilteredMode ? 'lg:col-span-1 lg:row-span-1 h-[280px]' : (exp.colSpan || 'lg:col-span-1 lg:row-span-1');
              
              const isLarge = !isFilteredMode && exp.isBentoLarge;
              const isWide = !isFilteredMode && exp.isBentoWide;
              const isTall = !isFilteredMode && exp.isBentoTall;

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  key={exp.id}
                  className={`bg-slate-900/60 border border-white/10 rounded-[32px] overflow-hidden flex flex-col justify-between group hover:border-white/20 transition-all duration-500 shadow-2xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] transform-gpu ${colSpanClass}`}
                >
                  {/* WIDE CARD LAYOUT (Desktop dynamic flex) */}
                  {isWide ? (
                    <div className="flex flex-col lg:flex-row h-full w-full">
                      <div className="relative lg:w-1/2 h-48 lg:h-full overflow-hidden">
                        <img loading="lazy" decoding="async" src={exp.image} 
                          alt={exp.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 to-transparent z-10 opacity-60" />
                        <div className="absolute top-4 left-4 z-20 flex gap-1.5">
                          <span className="bg-slate-950/80 backdrop-blur-md text-[9px] font-black uppercase tracking-widest text-[#A8C4EC] px-2.5 py-1 rounded-full border border-white/5 flex items-center gap-1.5">
                            <Clock className="w-3 h-3" />
                            {exp.duration}
                          </span>
                        </div>
                      </div>
                      
                      <div className="lg:w-1/2 p-6 flex flex-col justify-between flex-grow">
                        <div>
                          <div className="flex items-center gap-1.5 mb-2">
                            <MapPin className="w-3.5 h-3.5 text-gray-500" />
                            <span className="text-[9px] lg:text-[10px] font-bold uppercase tracking-widest text-gray-400">
                              Organiza: <span className="text-white">{exp.organizer}</span>
                            </span>
                          </div>
                          <h3 className="text-xl lg:text-2xl font-sans font-black text-white uppercase tracking-tight mb-3 group-hover:text-[#A8C4EC] transition-colors duration-300 leading-tight">
                            {exp.title}
                          </h3>
                          <p className="text-gray-400 text-sm font-medium leading-relaxed line-clamp-4">
                            {exp.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-4">
                          <div>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 block mb-1">Precio</span>
                            <div className="flex items-baseline gap-1">
                              <span className="text-xl lg:text-2xl font-black text-white">{exp.price}</span>
                              <span className="text-[10px] text-gray-400">/ {exp.unit}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleReserve(exp)}
                            className="flex items-center gap-1.5 px-4 py-2 bg-white text-slate-950 hover:bg-[#A8C4EC] hover:text-slate-950 transition-all duration-300 rounded-full font-black uppercase tracking-wider text-[9px] lg:text-[10px] cursor-pointer shadow-lg hover:scale-105"
                          >
                            <MessageSquare className="w-3 h-3" />
                            Reservar
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* FULL BACKGROUND / TALL / LARGE / STANDARD LAYOUT */
                    <div className="relative w-full h-full flex flex-col justify-end p-2 lg:p-3">
                      {/* Full-width Image Background */}
                      <div className="absolute inset-0 z-0 overflow-hidden bg-slate-900">
                        <img loading="lazy" decoding="async" src={exp.image} 
                          alt={exp.title} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10 transition-opacity duration-500" />
                      </div>

                      {/* Header Badges */}
                      <div className="absolute top-3 left-3 z-20 flex gap-1.5">
                        <span className="bg-slate-950/80 backdrop-blur-md text-[7px] font-black uppercase tracking-widest text-[#A8C4EC] px-1.5 py-0.5 rounded-full border border-white/5 flex items-center gap-1">
                          <Clock className="w-2 h-2" />
                          {exp.duration}
                        </span>
                        <span className={`backdrop-blur-md text-[7px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-full border border-white/5 ${
                          exp.difficulty.includes('Fácil') ? 'bg-emerald-950/80 text-emerald-400' :
                          exp.difficulty.includes('Moderado') ? 'bg-amber-950/80 text-amber-400' :
                          'bg-red-950/80 text-red-400'
                        }`}>
                          {exp.difficulty}
                        </span>
                      </div>

                      {/* Content Box aligned at the bottom */}
                      <div className="relative z-20 mt-auto bg-slate-950/80 border border-white/10 rounded-2xl p-2.5 lg:p-3 transition-all duration-500 overflow-hidden max-w-[85%] lg:max-w-[60%] transform-gpu">
                        <div>
                          {/* Organizer */}
                          <div className="flex items-center gap-1 mb-1">
                            <MapPin className="w-2.5 h-2.5 text-brand-primary" />
                            <span className="text-[7px] font-bold uppercase tracking-widest text-white/80">
                              {exp.organizer}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 className={`font-sans font-black text-white uppercase tracking-tight leading-tight group-hover:text-[#A8C4EC] transition-colors duration-300 ${
                            isLarge ? 'text-lg lg:text-xl mb-0.5' : 'text-base mb-0'
                          }`}>
                            {exp.title}
                          </h3>

                          {/* Description (Hidden by default, expands on hover) */}
                          <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-in-out">
                            <div className="overflow-hidden">
                              <p className="text-white/80 text-[10px] font-medium leading-relaxed mt-1 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                                {exp.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Price and Booking Button Row */}
                        <div className="pt-1.5 mt-1 border-t border-white/10 flex items-center justify-between w-full">
                          <div>
                            <span className="text-[7px] font-bold uppercase tracking-widest text-white/50 block mb-0.5">Precio</span>
                            <div className="flex items-baseline gap-0.5">
                              <span className="font-black text-white text-sm">{exp.price}</span>
                              <span className="text-[8px] text-white/60">/{exp.unit}</span>
                            </div>
                          </div>

                          <button
                            onClick={(e) => { e.stopPropagation(); handleReserve(exp); }}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-slate-950 hover:bg-[#A8C4EC] hover:text-slate-950 transition-all duration-300 rounded-full font-black uppercase tracking-wider text-[9px] sm:text-[10px] shadow-lg cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3" />
                            Reservar
                          </button>
                        </div>
                      </div>

                      {/* Floating Interaction Hint (Bottom Right) */}
                      <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/80 group-hover:bg-[#A8C4EC] group-hover:text-slate-950 group-hover:-rotate-45 transition-all duration-500 z-20 shadow-lg lg:hidden">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Botón de Despliegue (Redirecciona a la página dedicada completa) */}
        {hasMoreThanSeven && (
          <div className="mt-16 flex justify-center">
            <Link
              to="/experiencias"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#0474C4] hover:bg-blue-600 text-white font-black uppercase tracking-[0.2em] text-xs transition-all duration-300 shadow-2xl cursor-pointer rounded-xl"
            >
              Descubre todas las experiencias
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </Link>
          </div>
        )}

        {/* Info Box Footer */}
        <div className="mt-24 max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-xl flex flex-col md:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white uppercase mb-2">Importante para tu visita</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Las experiencias requieren reservación previa para garantizar la disponibilidad de guías locales y equipo de seguridad. El pago se gestiona directamente con el centro turístico organizador al momento de reservar.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experiences;
