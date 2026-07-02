import re

with open('src/pages/CabanasElLince.jsx', 'r') as f:
    content = f.read()

# Update Hero subtitle
content = content.replace(
    'subtitle="Refúgiate en la tranquilidad del bosque y disfruta de una experiencia inigualable en nuestras acogedoras cabañas."',
    'subtitle="Donde el volcán se toca con las manos."'
)

# Update Stats
content = content.replace(
    '''          { value: "16", suffix: " m", label: "Altitud (msnm)" },
          { value: "4", suffix: "", label: "Cabañas" },
          { value: "22", suffix: "", label: "Capacidad Total" },
          { value: "1", suffix: "", label: "Comedor Panorámico" }''',
    '''          { value: "4", suffix: "", label: "Cabañas" },
          { value: "2", suffix: "", label: "Para Familias" },
          { value: "2", suffix: "", label: "Para Parejas" },
          { value: "100", suffix: "%", label: "Aventura" }'''
)

# Update Bento Text (Section 5)
bento_old = '''             <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Descubre El Lince</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Un Espacio <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Especial</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Más allá del hospedaje, ofrecemos comodidades y espacios diseñados para hacer de tu estadía una memoria imborrable en el corazón de La Perla.
            </p>'''
bento_new = '''             <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Nunca habías visto el Pico tan de cerca</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">El Volcán a <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Tus Pies</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              En el punto más alto y alejado de La Perla, El Lince regala la vista más cercana y despejada del Pico de Orizaba que existe. Despiertas, abres la puerta de tu cabaña y ahí está el volcán gigantesco, iluminándose con el sol, tan cerca que parece que lo tocas. La recompensa de quien se atreve a llegar lejos.
            </p>'''
content = content.replace(bento_old, bento_new)

bento_1_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Comodidad Total</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Descansa plenamente en interiores cálidos, limpios y completamente acogedores, pensados para ti y tu familia.</p>'''
bento_1_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Hospedaje de Montaña</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Hospédate en una de sus 4 cabañas (2 grandes y 2 chicas) y come en el restaurante.</p>'''
content = content.replace(bento_1_old, bento_1_new)

bento_2_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Comedor</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Comparte momentos únicos en nuestro comedor panorámico rodeado de naturaleza.</p>'''
bento_2_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Para Aventureros</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Quien busca la experiencia más cruda y cercana al volcán. El esfuerzo es parte de la aventura.</p>'''
content = content.replace(bento_2_old, bento_2_new)

bento_3_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Noches Estrelladas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Disfruta de la tranquilidad y cielos despejados alejados de la ciudad.</p>'''
bento_3_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Vistas Nocturnas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">De noche, el valle de Orizaba se enciende a lo lejos como un manto de luces.</p>'''
content = content.replace(bento_3_old, bento_3_new)

bento_4_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Sabor Local</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Deleita tu paladar con sabor auténtico y platillos locales preparados con dedicación.</p>'''
bento_4_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Actividades</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Sal a caballo rumbo al volcán, sube al mirador del valle o acampa bajo las estrellas.</p>'''
content = content.replace(bento_4_old, bento_4_new)

# WhatsApp Link Phone Number
content = content.replace(
    'const phone = "5212722342043";',
    'const phone = "5212722620611";'
)

# Update Footer Contact Info
content = content.replace(
    'Bosque, La Perla',
    'Potrero Nuevo, La Perla, Veracruz'
)
content = content.replace(
    '+52 272 234 2043',
    '272 262 0611'
)

with open('src/pages/CabanasElLince.jsx', 'w') as f:
    f.write(content)

