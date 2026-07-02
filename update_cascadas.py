import re

with open('src/pages/CascadasParaiso.jsx', 'r') as f:
    content = f.read()

# Update Hero subtitle
content = content.replace(
    'subtitle=\'"Treinta años cultivando el mejor secreto de Veracruz."\'',
    'subtitle="El secreto mejor guardado de Veracruz."'
)

# Update Stats
content = content.replace(
    '''          { value: "2200", suffix: "m", label: "Sobre el Nivel del Mar" },
          { value: "100", suffix: "%", label: "Aguas de Manantial" },
          { value: "15", suffix: "km", label: "Senderos de Aventura" },
          { value: "30", suffix: "", label: "Años de Trabajo" }''',
    '''          { value: "3", suffix: "", label: "Cabañas exclusivas" },
          { value: "100", suffix: "%", label: "Recomendado" },
          { value: "100", suffix: "%", label: "Aguas de Manantial" },
          { value: "365", suffix: "d", label: "Días Abierto" }'''
)

# Update Bento Text (Section 4)
bento_old = '''             <span className="text-[var(--color-luxury-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Magia & Entorno</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-luxury-dark)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Cascadas el Paraíso revela una belleza que el tiempo parece haber olvidado. Un santuario diseñado para quienes buscan lo auténtico: agua prístina, jardines inigualables y un entorno de paz absoluta.
            </p>'''
bento_new = '''             <span className="text-[var(--color-luxury-primary)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Oasis Escondido</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-luxury-dark)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">El Secreto Mejor <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Guardado</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-luxury-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Después de un breve sendero aparece un oasis escondido: un jardín de ensueño con cascadas, pozas de agua clara, hortensias y un comedor sobre el agua. Aquí solo se escucha el agua caer y el canto de los pájaros. El lugar para respirar hondo y dejar el mundo atrás.
            </p>'''
content = content.replace(bento_old, bento_new)

bento_1_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recorridos a caídas de agua prístinas.</p>'''
bento_1_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Cruza el sendero. Del otro lado te espera el paraíso.</p>'''
content = content.replace(bento_1_old, bento_1_new)

bento_2_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Diseño paisajístico único en medio de la montaña.</p>'''
bento_2_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Pasa el día entre biopiscinas, cascadas, pozas y jardines.</p>'''
content = content.replace(bento_2_old, bento_2_new)

bento_3_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Exquisita trucha fresca de montaña.</p>'''
bento_3_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Come en el restaurante con vista al agua y prueba la trucha de su criadero.</p>'''
content = content.replace(bento_3_old, bento_3_new)

bento_4_old = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Pozas Naturales</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-luxury-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-luxury-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Aguas puras y cristalinas de manantial.</p>'''
bento_4_new = '''                  <h3 className="text-2xl md:text-3xl font-sans font-black uppercase italic tracking-tighter text-white drop-shadow-lg">Descanso</h3>
               </div>
               <div className="absolute inset-x-0 bottom-0 h-[15%] bg-[var(--color-luxury-primary)]/50 backdrop-blur-md border-t border-white/20 px-5 md:px-6 transition-colors hover:bg-[var(--color-luxury-primary)]/70 flex items-center overflow-hidden z-10">
                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Familias y quien busca paz. El lugar ideal para venir solo a comer y descansar.</p>'''
content = content.replace(bento_4_old, bento_4_new)

# WhatsApp Link Phone Number
content = content.replace(
    'const phone = "5212727221953";',
    'const phone = "5212722620611";'
)

# Update Footer Contact Info
content = content.replace(
    'contacto@cascadaselparaiso.mx',
    'cascadaselparaiso@gmail.com'
)
content = content.replace(
    'Reserva Ecológica, La Perla',
    'Chilapa, La Perla, Veracruz'
)
content = content.replace(
    '+52 272 722 1953',
    '272 262 0611'
)

with open('src/pages/CascadasParaiso.jsx', 'w') as f:
    f.write(content)

