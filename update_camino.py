import re

with open('src/pages/CaminoDeGuadalupe.jsx', 'r') as f:
    content = f.read()

# Update Hero subtitle
content = content.replace(
    'subtitle="Un viaje espiritual único. Descubre la naturaleza del Pico de Orizaba bajo el manto de la Virgen."',
    'subtitle="Donde la fe se encuentra con la naturaleza. Un viaje espiritual único bajo el manto de la Virgen."'
)

# Update Stats
content = content.replace(
    '''          { value: "12", suffix: "km", label: "Diarios Recomendados" },
          { value: "17", suffix: "", label: "Plazas/Refugios" },
          { value: "2200", suffix: " msnm", label: "Altitud Promedio" },
          { value: "3+", suffix: "d", label: "Días de Peregrinaje" }''',
    '''          { value: "17", suffix: "", label: "Plazas al aire libre" },
          { value: "100", suffix: " km", label: "De recorrido" },
          { value: "1800", suffix: " m", label: "De ascenso" },
          { value: "365", suffix: " d", label: "Acceso libre al año" }'''
)

# Replace Bento Grid
bento_old = '''             {/* 1. Centro Misionero (Large Box) */}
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
            </motion.div>'''

bento_new = '''             {/* 1. 17 Plazas (Large Box) */}
            <motion.div {...revealProps} className="md:col-span-8 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/17plazas.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">17 Plazas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[20%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-3">Un recorrido de fe que atraviesa La Perla. Aquí la devoción se vuelve paisaje: cada plaza es un alto para caminar, rezar y contemplar la montaña.</p>
               </div>
            </motion.div>
            
             {/* 2. El Reencuentro (Tall Box) */}
            <motion.div {...revealProps} transition={{ delay: 0.1 }} className="md:col-span-4 md:row-span-2 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/eljardin.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">El Reencuentro</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">No hay un orden ni un final: visitas la plaza que tu corazón te pida en este viaje interior.</p>
               </div>
            </motion.div>
            
             {/* 3. A tu ritmo (Small Box) */}
            <motion.div {...revealProps} transition={{ delay: 0.2 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/Cumbre.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">A tu Ritmo</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[25%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-3">Recorre el Camino caminando, en bici, a caballo o en auto. El recorrido completo son 100 km que puedes hacer en uno o varios días.</p>
               </div>
            </motion.div>
            
             {/* 4. Para Todos (Small Box) */}
            <motion.div {...revealProps} transition={{ delay: 0.3 }} className="md:col-span-4 relative rounded-[2rem] overflow-hidden group shadow-lg hover:shadow-2xl transition-shadow duration-500">
               <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000" style={{ backgroundImage: `url('${encodeURI("/Imagenes/Camino de Guadalupe/imagen4.webp")}')` }} />
               <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
               <div className="absolute inset-x-0 bottom-[15%] z-10 px-6 md:px-8 pb-3">
                 <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Para Todos</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-nature-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-nature-primary)]/70 flex items-center overflow-hidden z-10">
                 <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Peregrinos, familias y viajeros buscando naturaleza y silencio. Acceso libre y gratuito.</p>
               </div>
            </motion.div>'''
            
content = content.replace(bento_old, bento_new)

# Update Footer Contact Info
content = content.replace(
    'contacto@caminodeguadalupe.mx',
    'caminodeguadalupe.org'
)
content = content.replace(
    'Palacio Municipal, La Perla',
    'Av. Rodolfo Lozada Vallejo s/n, Col. Centro, C.P. 94150'
)
content = content.replace(
    '+52 272 722 1953',
    '272 106 7176'
)

with open('src/pages/CaminoDeGuadalupe.jsx', 'w') as f:
    f.write(content)

