import re

with open('src/pages/VillasPico.jsx', 'r') as f:
    content = f.read()

# Update Hero subtitle
content = content.replace(
    'subtitle="El único resort de aventura y descanso en las faldas del volcán Pico de Orizaba."',
    'subtitle="Tu casa en la montaña. El centro ecoturístico más establecido y reconocido de La Perla."'
)

# Update Stats
content = content.replace(
    '''          { value: "3400", suffix: " m", label: "msnm" },
          { value: "12", suffix: "", label: "Cabañas" },
          { value: "80", suffix: "", label: "Huéspedes" },
          { value: "365", suffix: "", label: "Días Abierto" }''',
    '''          { value: "27", suffix: "", label: "Cabañas" },
          { value: "1400", suffix: "+", label: "Opiniones" },
          { value: "98", suffix: " %", label: "Recomendado" },
          { value: "365", suffix: " d", label: "Días Abierto" }'''
)

# Update Bento Text (Section 5)
bento_old = '''             <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block" style={{ color: villasColors.primary }}>Exclusividad en las Nubes</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-pico-dark)] mb-6">
               Experiencias & <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">Atracciones</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-pico-dark)]/80 max-w-3xl mx-auto leading-relaxed font-medium">
                Más que hospedaje: tu santuario en el Citlaltépetl. Desconecta de la rutina, respira el aire más puro de México y atrévete a vivir aventuras extremas o simplemente relajarte por encima de las nubes.
            </p>'''
bento_new = '''             <span className="font-black uppercase tracking-[0.4em] text-xs mb-4 block" style={{ color: villasColors.primary }}>Tu casa en la montaña</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black tracking-tighter italic uppercase text-[var(--color-pico-dark)] mb-6">
               El Primero. <AnimatedGradientText colorFrom="var(--color-pico-dark)" colorTo="var(--color-pico-accent)">El Más Grande.</AnimatedGradientText>
            </h2>
            <p className="text-xl text-[var(--color-pico-dark)]/80 max-w-3xl mx-auto leading-relaxed font-medium">
                Villas Pico de Orizaba es el centro ecoturístico más establecido y reconocido de La Perla. Aquí no se improvisa: años de trayectoria se sienten en cada detalle, desde sus 27 cabañas hasta su restaurante. La experiencia de un hotel de montaña, con el alma de la sierra.
            </p>'''
content = content.replace(bento_old, bento_new)

bento_1_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Tirolesa, senderismo y aventura en el volcán.</p>'''
bento_1_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Tirolesa, puentes colgantes, paseos a caballo, bicicleta de montaña y miradores. Guías certificados te acompañan.</p>'''
content = content.replace(bento_1_old, bento_1_new)

bento_2_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Restaurante con auténtico sabor de montaña.</p>'''
bento_2_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Disfruta de nuestro restaurante buffet con auténtico sabor de montaña.</p>'''
content = content.replace(bento_2_old, bento_2_new)

bento_3_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Cabañas y glamping diseñados para tu confort.</p>'''
bento_3_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Hospédate en una de sus 27 cabañas. La experiencia de un hotel con el alma de la sierra.</p>'''
content = content.replace(bento_3_old, bento_3_new)

bento_4_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Comodidad</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-pico-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-pico-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Relajación absoluta a 3,400 metros sobre el mar.</p>'''
bento_4_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Para Todos</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-pico-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-pico-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Familias, grupos y aventureros que quieren la opción más completa.</p>'''
content = content.replace(bento_4_old, bento_4_new)

# Update Footer Contact Info
content = content.replace(
    'contacto@villaspico.mx',
    'info@villaspicodeorizaba.com'
)
content = content.replace(
    'Faldas del Pico, La Perla',
    'Predio Loma Panda, La Perla, Veracruz'
)

with open('src/pages/VillasPico.jsx', 'w') as f:
    f.write(content)
