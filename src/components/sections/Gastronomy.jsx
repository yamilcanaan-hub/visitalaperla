import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Utensils, Coffee, Fish, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedGradientText } from '../ui/AnimatedGradientText';

const gastronomyItems = [
  {
    id: 1,
    title: "Truchas al Gusto",
    subtitle: "Especialidad Local",
    description: "Criadas en aguas cristalinas de deshielo, preparadas empapeladas, al mojo de ajo o a la diabla.",
    icon: Fish,
    image: encodeURI("/Imagenes/gastronomia/truchas.webp"),
  },
  {
    id: 2,
    title: "Chocolate con Pan",
    subtitle: "Clásico de la Montaña",
    description: "El clima frío es el pretexto perfecto para disfrutar de un reconfortante chocolate caliente y espumoso.",
    icon: Coffee,
    image: encodeURI("/Imagenes/gastronomia/chocolate.webp"),
  },
  {
    id: 3,
    title: "Antojitos Típicos",
    subtitle: "Sabor Tradicional",
    description: "Gorditas, memelas y picaditas hechas a mano en comal de barro con salsa de molcajete.",
    icon: Flame,
    image: encodeURI("/Imagenes/gastronomia/antojitos.webp"),
  },
  {
    id: 4,
    title: "Sazón de la Abuela",
    subtitle: "Recetas Ancestrales",
    description: "Recetas que han pasado de generación en generación, llenas de amor y leña quemada.",
    icon: Utensils,
    image: encodeURI("/Imagenes/gastronomia/sazon.webp"),
  }
];

// Math helper to ensure positive modulo even for negative numbers
const wrap = (val, max) => ((val % max) + max) % max;

const Card = ({ item, index, dragX, cardWidth, radius, totalWidth }) => {
  const Icon = item.icon;

  // Calculate the relative linear distance of THIS card from the center of the screen
  // using modulo wrapping so it teleports seamlessly when off-screen.
  const getDiff = (v) => {
    const centerPos = -v;
    const cardBasePos = index * cardWidth;
    let diff = wrap(cardBasePos - centerPos, totalWidth);
    if (diff > totalWidth / 2) diff -= totalWidth;
    return diff;
  };

  const d = useTransform(dragX, v => getDiff(v));
  const theta = useTransform(d, val => val / radius);

  const x = useTransform(dragX, (v) => {
    const currentD = getDiff(v);
    const t = currentD / radius;
    const x_arc = radius * Math.sin(t);
    // -v perfectly counteracts the parent's physical drag, locking the wheel in the center
    return x_arc - v; 
  });

  const y = useTransform(theta, t => radius * (1 - Math.cos(t)));
  const rotateZ = useTransform(theta, t => t * (180 / Math.PI));

  // Opacity: ONLY SHOW 3 CARDS AT A TIME, invisible when pushed to the back
  const opacity = useTransform(d, (val) => {
    const absD = Math.abs(val);
    if (absD > cardWidth * 1.5) return 0;
    if (absD > cardWidth) return 1 - ((absD - cardWidth) / (cardWidth * 0.5));
    return 1;
  });

  const textOpacity = useTransform(d, (val) => {
    const absD = Math.abs(val);
    if (absD > cardWidth * 0.5) return 0;
    return 1 - (absD / (cardWidth * 0.5));
  });

  const imageOpacity = useTransform(d, (val) => {
    const absD = Math.abs(val);
    if (absD > cardWidth * 0.5) return 1;
    return (absD / (cardWidth * 0.5));
  });

  const zIndex = useTransform(d, (val) => {
    const absD = Math.abs(val);
    return 100 - Math.floor(absD);
  });

  return (
    <motion.div
      className="absolute top-10 md:top-20 left-1/2 -ml-[135px] md:-ml-[250px] w-[270px] h-[400px] md:w-[500px] md:h-[650px] rounded-[30px] md:rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] origin-center"
      style={{ x, y, rotateZ, zIndex, opacity }}
    >
      {/* Photo Side */}
      <motion.div className="absolute inset-0" style={{ opacity: imageOpacity }}>
        <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="w-full h-full object-cover pointer-events-none" />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      </motion.div>

      {/* Text Side */}
      <motion.div 
        className="absolute inset-0 bg-[#032b50] flex flex-col justify-center p-6 md:p-14"
        style={{ opacity: textOpacity }}
      >
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-[#A8C4EC] font-bold mb-3 tracking-widest uppercase text-xs md:text-base drop-shadow-md flex items-center gap-2">
            <Icon className="w-4 h-4 md:w-6 md:h-6" />
            {item.subtitle}
          </span>
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-sans font-black text-white uppercase tracking-tighter leading-none mb-4">
            {item.title}
          </h3>
          <p className="text-white/80 font-medium text-sm md:text-xl leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Gastronomy = () => {
  const dragX = useMotionValue(0);

  const [dims, setDims] = useState({ cardWidth: 650, radius: 1800 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const updateDimensions = () => {
      if (window.innerWidth < 768) {
        // Mobile dimensions: tightly packed to fit in small screens
        setDims({ cardWidth: 220, radius: 800 });
      } else {
        // Desktop dimensions
        setDims({ cardWidth: 650, radius: 1800 });
      }
    };
    
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const totalWidth = gastronomyItems.length * dims.cardWidth;

  useEffect(() => {
    const updateMouse = (e) => {
      if (isHovering) {
        setMousePos({ x: e.clientX, y: e.clientY });
      }
    };
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, [isHovering]);

  return (
    <section id="gastronomia" className="py-24 md:py-32 bg-[#06457F] overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#A8C4EC]/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-[#5379AE]/10 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-20 mb-12 md:mb-20 pointer-events-none text-center">
        <span className="text-white font-black uppercase tracking-[0.5em] text-xs md:text-sm mb-4 block">
          Sabores de la Montaña
        </span>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-sans font-black text-white tracking-tighter leading-none uppercase mb-6">
          Gastronomía <AnimatedGradientText colorFrom="#5379AE" colorTo="#A8C4EC" className="italic">Local</AnimatedGradientText>
        </h2>
        <p className="text-white/80 font-medium text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
          La cocina de la Perla es un tesoro de sabor y tradición. Saborea ingredientes frescos del campo veracruzano y recetas que han pasado de generación en generación. ¡Ven y prueba el verdadero sazón de La Perla!
        </p>
      </div>

      <div 
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => { setIsHovering(false); setIsDragging(false); }}
        className="w-full relative h-[650px] md:h-[950px] overflow-hidden cursor-none select-none"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: -100000, right: 100000 }}
          style={{ x: dragX }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
          dragSnapToOrigin={false}
          dragTransition={{
            power: 0.2,
            timeConstant: 250,
            modifyTarget: target => {
               // Snap physics perfectly to the nearest card
               return Math.round(target / dims.cardWidth) * dims.cardWidth;
            }
          }}
          className="absolute inset-0 w-full h-full z-50 bg-transparent"
        >
          {gastronomyItems.map((item, i) => (
            <Card 
              key={`${dims.cardWidth}-${i}`} 
              item={item} 
              index={i} 
              dragX={dragX} 
              cardWidth={dims.cardWidth}
              radius={dims.radius}
              totalWidth={totalWidth}
            />
          ))}
        </motion.div>
      </div>

      <div className="relative z-50 flex justify-center mt-[-40px] md:mt-[-80px] pb-12 md:pb-24 pointer-events-auto">
         <Link
           to="/gastronomia"
           onClick={() => window.scrollTo(0, 0)}
           className="inline-flex items-center justify-center px-8 md:px-12 py-4 md:py-5 bg-[#A8C4EC] hover:bg-white text-[#06457F] font-black rounded-full transition-transform hover:scale-105 shadow-2xl uppercase tracking-widest text-sm md:text-base border-4 border-white/10"
         >
           Ver menú detallado
         </Link>
      </div>

      {isHovering && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isDragging ? 0.9 : 1, opacity: 1 }}
          className="fixed top-0 left-0 w-20 h-20 md:w-24 md:h-24 bg-[#A8C4EC] text-[#06457F] rounded-full flex items-center justify-center font-black uppercase tracking-widest text-[10px] md:text-xs pointer-events-none z-[100] shadow-2xl transition-colors duration-300"
          style={{
            x: mousePos.x - 48,
            y: mousePos.y - 48,
            backgroundColor: isDragging ? '#ffffff' : '#A8C4EC'
          }}
        >
          {isDragging ? 'Gira' : 'Arrastra'}
        </motion.div>
      )}

    </section>
  );
};

export default Gastronomy;
