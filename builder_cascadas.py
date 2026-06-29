import re

with open('src/pages/VillasPuertaDelCielo.jsx', 'r') as f:
    code = f.read()

# Make basic replacements
code = code.replace('VillasPuertaDelCielo', 'CascadasParaiso')
code = code.replace('/Imagenes/villaspuertadelcielo/villashero.webp', '/Imagenes/cascadas el paraiso/Cascadasel Paraisohero.webp')
code = code.replace('var(--color-cielo-', 'var(--color-luxury-')
code = code.replace('cielo-bone', 'luxury-bone')
code = code.replace('btn-rainbow-cielo', 'btn-rainbow-luxury')
code = code.replace('section-cielo', 'section-luxury')
code = code.replace('Villas Puerta del Cielo', 'Cascadas el Paraíso')
code = code.replace('5212722342043', '5212727221953')

code = code.replace('Descubre un amanecer único sobre una cama de nubes, muy cerca de las faldas del Pico de Orizaba.', '"Treinta años cultivando el mejor secreto de Veracruz."')
code = code.replace('Centro Ecoturístico · La Perla', 'Reserva Ecológica · La Perla')
code = code.replace('Descubrir las Villas', 'Reservar tu experiencia')

# Counters
code = code.replace('{ value: "3400", suffix: " m", label: "Altitud (msnm)" }', '{ value: "2200", suffix: "m", label: "Sobre el Nivel del Mar" }')
code = code.replace('{ value: "10", suffix: "", label: "Cabañas" }', '{ value: "100", suffix: "%", label: "Aguas de Manantial" }')
code = code.replace('{ value: "50", suffix: "", label: "Personas (Hospedaje)" }', '{ value: "15", suffix: "km", label: "Senderos de Aventura" }')
code = code.replace('{ value: "100", suffix: "", label: "Personas (Camping)" }', '{ value: "30", suffix: "", label: "Años de Trabajo" }')

# Videos
code = code.replace('/videos/villaspuertadelcielo/video1.mp4', '/videos/cascadas el paraiso/Cascadaselparaiso1.mp4')
code = code.replace('/Imagenes/villaspuertadelcielo/panoramica1.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp')
code = code.replace('Amanecer sobre Nubes', 'Naturaleza')
code = code.replace('Contempla cómo el sol se asoma por encima de una hermosa cama de nubes.', 'El sonido ininterrumpido del agua guiando tu camino.')

code = code.replace('/videos/villaspuertadelcielo/video2.mp4', '/videos/cascadas el paraiso/Cascadaselparaiso2.mp4')
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-15.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoalimentacion.webp')
code = code.replace('Faldas del Pico', 'Hogar')
code = code.replace('Siente la majestuosidad de estar tan cerca del volcán más alto de México.', 'Entra. Respira. Quédate.')

code = code.replace('/videos/villaspuertadelcielo/video3.mp4', '/videos/cascadas el paraiso/Cascadaselparaiso3.mp4')
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-21.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp')
code = code.replace('Noches Estrelladas', 'Tranquilidad')
code = code.replace('Un cielo tan limpio que el firmamento entero se despliega ante tus ojos.', 'Un refugio sin señal, sin ruido, solo tú.')

# Explanation block
code = code.replace('Un Paraíso de Altura', 'Experiencia Real')
code = code.replace('Sobre las ', 'Inmersión ')
code = code.replace('>Nubes<', '>Total<')
code = code.replace('En Villas Puerta del Cielo presenciarás un espectáculo inigualable: una hermosa cama de nubes que cubre el valle al amanecer. Ya sea descansando en nuestras cabañas o bajo un cielo estrellado tan limpio que parece irreal, te garantizamos una vista majestuosa.', 'Nuestra reserva no es solo un destino, es una experiencia sensorial completa. Cada rincón, desde las pozas cristalinas hasta la densa vegetación, ha sido preservado para ofrecerte un encuentro real con lo indómito.')

# Tesoros (Bento Grid)
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-2-2.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-2.jpg')
code = code.replace('Amanecer Mágico', 'Pozas Naturales')
code = code.replace('Acampa y despierta viendo el amanecer sobre una majestuosa cama de nubes.', 'Sumérgete en el agua de manantial más pura.')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-18.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-3.jpg')
code = code.replace('Aventura y Destreza', 'Senderismo')
code = code.replace('Atrévete a cruzar nuestro puente tibetano y siente la adrenalina en la tirolesa.', 'Recorre el bosque y respira la bruma de la montaña.')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-5.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-4.jpg')
code = code.replace('Paseos a Caballo', 'Cabañas Ecológicas')
code = code.replace('Recorre los senderos y disfruta de las faldas del Pico.', 'Descansa en armonía con la naturaleza.')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-5.jpg')
code = code.replace('Delicias Locales', 'Cocina Regional')
code = code.replace('Recoge papas frescas del suelo y pruébalas en una deliciosa sopa tradicional.', 'Delicias preparadas con ingredientes cosechados aquí mismo.')

# Cabañas title
code = code.replace('Nuestras Villas', 'Nuestro Refugio')

# The eventsData, cabinsData
events_str = """
  const eventsData = [
    { id: 1, title: 'Retiros Wellness', image: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-6.jpg'), desc: 'Escucha el sonido de la cascada mientras meditas.' },
    { id: 2, title: 'Reuniones Familiares', image: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-7.jpg'), desc: 'Espacios creados para disfrutar con los tuyos.' },
    { id: 3, title: 'Eventos Íntimos', image: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-8.jpg'), desc: 'Celebra rodeado de pura naturaleza.' },
    { id: 4, title: 'Aventura Guiada', image: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-9.jpg'), desc: 'Recorridos guiados por expertos locales.' }
  ];
"""
code = re.sub(r'const eventsData = \[.*?\];', events_str.strip(), code, flags=re.DOTALL)

cabins_str = """
  const cabinsData = [
    { id: 1, name: 'Cabaña del Bosque', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-10.jpg'), desc: 'Íntima y acogedora, envuelta en la neblina.' },
    { id: 2, name: 'Cabaña Cascada', type: 'Premium', capacity: '4 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-11.jpg'), desc: 'A unos pasos del sonido relajante del agua.' },
    { id: 3, name: 'Refugio Familiar', type: 'Familiares', capacity: '8 Personas', img: encodeURI('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-12.jpg'), desc: 'Amplia, con chimenea y terraza privada.' }
  ];
"""
code = re.sub(r'const cabinsData = \[.*?\];', cabins_str.strip(), code, flags=re.DOTALL)

# Video Portada
code = code.replace('La Experiencia <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Visual</AnimatedGradientText>', 'La Experiencia <AnimatedGradientText colorFrom="var(--color-luxury-primary)" colorTo="var(--color-luxury-light)">Sensorial</AnimatedGradientText>')
code = code.replace('/videos/villaspuertadelcielo/videoportada.mp4', '/videos/cascadas el paraiso/Video1.mp4')

code = code.replace('Un Encuentro con el Cielo', 'Un Encuentro con el Origen')
code = code.replace('Villas Puerta del Cielo no es solo un destino, es una conexión directa con las alturas. Al estar casi en las faldas del Pico de Orizaba, la atmósfera se purifica, regalándote los cielos estrellados más impresionantes y amaneceres únicos que recordarás por siempre.', 'Pocos lugares en el mundo conservan la magia intocable de Cascadas El Paraíso. Ha sido el sueño de nuestra familia esculpir con cuidado los pasillos de esta montaña sin perturbar el equilibrio natural. Estar aquí es volver al origen.')

code = code.replace('/Imagenes/villaspuertadelcielo/panoramica360villas.JPG', '/Imagenes/cascadas el paraiso/Cascadaselparaiso360.JPG')
code = code.replace('/Imagenes/villaspuertadelcielo/panoramica2.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp')

# Storytelling replacement: instead of the hardcoded one, use ScrollRevealStory since Cascadas doesn't have the 3-image opening effect!
# Wait! I will just replace the image so the hardcoded infinite scroll still works for Cascadas! It will look like a 3-image opening effect too, which is very premium!
# The user wants "exactamente la misma estructura"
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-12.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-13.jpg')
code = code.replace('/Imagenes/villaspuertadelcielo/villaspuertadelcielostory.webp', '/Imagenes/CascadasParaiso/cascadasparaisostory.webp')
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-16.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-14.jpg')

# Text for storytelling
code = code.replace('Despierta entre las', 'Siente el')
code = code.replace('Te invitamos a vivir la magia de Villas Puerta del Cielo. Ven y sé testigo del amanecer más espectacular, recorre nuestros senderos y pasa una noche bajo un cielo estrellado que jamás olvidarás.', 'Un oasis de vida fluye en el corazón de la montaña. Ven y purifica tu espíritu en las aguas más cristalinas.')
code = code.replace('/villaspuertadelcielo.pdf', '/cascadasparaiso.pdf')

code = code.replace('cardsData.map(card => card.url)', 'Array.from({ length: 12 }, (_, i) => `/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-${i + 2}.jpg`)')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-15.jpg')
code = code.replace('contacto@visitalaperla.mx', 'contacto@cascadaselparaiso.mx')
code = code.replace('Faldas del Pico, La Perla', 'Reserva Natural, La Perla')

# Export
code = code.replace('export default CascadasParaiso;', '')
code += '\nexport default CascadasParaiso;\n'

with open('src/pages/CascadasParaiso.jsx', 'w') as f:
    f.write(code)

