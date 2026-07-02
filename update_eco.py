import re

with open('src/pages/VillasEcoVolcan.jsx', 'r') as f:
    content = f.read()

# Update Hero subtitle
content = content.replace(
    'subtitle=\'"Un refugio ecológico a las faldas de la montaña."\'',
    'subtitle="Una noche bajo las estrellas del volcán."'
)

# Update Stats
content = content.replace(
    '''          { value: "3000", suffix: "m", label: "Altitud" },
          { value: "100", suffix: "%", label: "Ecológico" },
          { value: "4", suffix: "", label: "Cabañas de Lujo" },
          { value: "360", suffix: "°", label: "Vistas Panorámicas" }''',
    '''          { value: "3600", suffix: "m", label: "Altitud" },
          { value: "3", suffix: "", label: "Cabañas nuevas" },
          { value: "2", suffix: "", label: "Para Glamping" },
          { value: "1", suffix: "", label: "Mirador de Corazón" }'''
)

# Update Bento Text (Section 4)
bento_old = '''             <span className="text-[var(--color-cielo-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Magia & Entorno</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-dark)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Descubre actividades y espacios creados para renovar tu energía al aire libre.
            </p>'''
bento_new = '''             <span className="text-[var(--color-cielo-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Cena bajo un cielo lleno de estrellas</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-dark)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">El Refugio más <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Nuevo</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              A 3,600 metros, cuando cae la noche, el cielo se enciende. Una mesa para dos bajo las estrellas, un mirador con forma de corazón que enmarca el Pico, y las luces del valle de Orizaba parpadeando a lo lejos. El refugio más nuevo de La Perla, hecho para la velada que no se olvida.
            </p>'''
content = content.replace(bento_old, bento_new)

bento_1_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">El Volcán</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Vistas espectaculares desde cualquier ángulo.</p>'''
bento_1_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Cabañas y Glamping</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Hospédate en una de sus cabañas nuevas — una familiar y dos para glamping — y cena en el restaurante.</p>'''
content = content.replace(bento_1_old, bento_1_new)

bento_2_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Senderos</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recorre los caminos trazados en medio de la naturaleza.</p>'''
bento_2_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Mirador con Corazón</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Asómate al mirador con corazón, sal a pasear a caballo y termina la noche contemplando las estrellas.</p>'''
content = content.replace(bento_2_old, bento_2_new)

bento_3_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Relajación</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Zonas diseñadas para el descanso y la meditación.</p>'''
bento_3_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Paz y Tranquilidad</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Un lugar íntimo, tranquilo y recién estrenado.</p>'''
content = content.replace(bento_3_old, bento_3_new)

bento_4_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Sabores</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Comida rústica y platillos típicos inolvidables.</p>'''
bento_4_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Para Parejas</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-cielo-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-cielo-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Quien valora lo nuevo y lo tranquilo. Una velada íntima bajo el volcán.</p>'''
content = content.replace(bento_4_old, bento_4_new)

# WhatsApp Link Phone Number
content = content.replace(
    'const phone = "5212727221953";',
    'const phone = "5212721067176";'
)

# Update Footer Contact Info
content = content.replace(
    'contacto@villasecovolcan.mx',
    'contacto@visitalaperla.com'
)
content = content.replace(
    'Faldas del Volcán, La Perla',
    'San Miguel Chinela, La Perla, Veracruz'
)
content = content.replace(
    '+52 272 722 1953',
    '272 106 7176'
)

with open('src/pages/VillasEcoVolcan.jsx', 'w') as f:
    f.write(content)

