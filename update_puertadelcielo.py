import re

with open('src/pages/VillasPuertaDelCielo.jsx', 'r') as f:
    content = f.read()

# Update Hero subtitle
content = content.replace(
    'subtitle="Descubre un amanecer único sobre una cama de nubes, muy cerca de las faldas del Pico de Orizaba."',
    'subtitle="Donde la tierra toca las nubes. El amanecer sobre el mar de nubes a 3,400 metros."'
)

# Update Stats
content = content.replace(
    '''          { value: "3400", suffix: " m", label: "Altitud (msnm)" },
          { value: "10", suffix: "", label: "Cabañas" },
          { value: "50", suffix: "", label: "Personas (Hospedaje)" },
          { value: "100", suffix: "", label: "Personas (Camping)" }''',
    '''          { value: "3400", suffix: " m", label: "De altitud" },
          { value: "10", suffix: "", label: "Cabañas" },
          { value: "500", suffix: " pax", label: "Restaurante" },
          { value: "100", suffix: "%", label: "Inolvidable" }'''
)

# Update Bento Text (Section 5)
bento_old = '''             <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Un Paraíso de Altura</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Tesoros <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Únicos</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              Presenciarás un espectáculo inigualable: una hermosa cama de nubes que cubre el valle. Además de hospedaje, te ofrecemos experiencias auténticas, aventura, deliciosa comida tradicional y un encuentro cercano con la majestuosidad del volcán.
            </p>'''
bento_new = '''             <span className="text-[var(--color-cielo-muted)] font-bold uppercase tracking-[0.4em] text-[10px] mb-4 block">Sobre las Nubes</span>
            <h2 className="text-5xl lg:text-7xl font-sans font-black text-[var(--color-cielo-primary)] uppercase italic tracking-tighter max-w-4xl mx-auto mb-6">Despierta por <AnimatedGradientText colorFrom="var(--color-cielo-primary)" colorTo="var(--color-cielo-light)">Encima de Todo</AnimatedGradientText></h2>
            <p className="text-lg md:text-xl text-[var(--color-cielo-dark)]/80 leading-relaxed font-medium max-w-3xl mx-auto">
              A 3,400 metros, el amanecer no se mira hacia arriba: se mira hacia abajo. El sol nace sobre un mar de nubes que cubre el valle, y por unos minutos el mundo entero queda a tus pies. Es el lugar donde muchos se han pedido matrimonio, y donde otros vuelven cada año solo por volver a verlo.
            </p>'''
content = content.replace(bento_old, bento_new)

bento_1_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Acampa y despierta viendo el amanecer sobre una majestuosa cama de nubes.</p>'''
bento_1_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Despierta viendo el amanecer sobre una majestuosa cama de nubes. El sol nace sobre el valle bajo tus pies.</p>'''
content = content.replace(bento_1_old, bento_1_new)

bento_2_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Atrévete a cruzar nuestro puente tibetano y siente la adrenalina en la tirolesa.</p>'''
bento_2_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Lánzate en tirolesa y cruza el puente tibetano. Una experiencia para parejas y familias.</p>'''
content = content.replace(bento_2_old, bento_2_new)

bento_3_old = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Recoge papas frescas del suelo y pruébalas en una deliciosa sopa tradicional.</p>'''
bento_3_new = '''                  <p className="text-white text-xs md:text-sm font-medium leading-snug drop-shadow-sm line-clamp-2">Cosecha tu propia papa y cocínala. Conecta con las emociones y la tierra.</p>'''
content = content.replace(bento_3_old, bento_3_new)

# Update Footer Contact Info
content = content.replace(
    'contacto@visitalaperla.mx',
    'contacto.villas.puertadelcielo@gmail.com'
)
content = content.replace(
    'Faldas del Pico, La Perla',
    'San Miguel Pilancón, La Perla'
)
content = content.replace(
    '+52 272 234 2043',
    '272 234 2043'
)

with open('src/pages/VillasPuertaDelCielo.jsx', 'w') as f:
    f.write(content)
