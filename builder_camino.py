import re

with open('src/pages/VillasPuertaDelCielo.jsx', 'r') as f:
    code = f.read()

# Make basic replacements
code = code.replace('VillasPuertaDelCielo', 'CaminoDeGuadalupe')
code = code.replace('/Imagenes/villaspuertadelcielo/villashero.webp', '/Imagenes/Camino de Guadalupe/caminohero.webp')
code = code.replace('var(--color-cielo-', 'var(--color-nature-')
code = code.replace('cielo-bone', 'nature-bone')
code = code.replace('btn-rainbow-cielo', 'btn-rainbow-nature')
code = code.replace('section-cielo', 'section-nature')
code = code.replace('Villas Puerta del Cielo', 'Camino de Guadalupe')
code = code.replace('5212722342043', '5212727221953')

code = code.replace('Descubre un amanecer único sobre una cama de nubes, muy cerca de las faldas del Pico de Orizaba.', 'Una experiencia de fe, naturaleza y resistencia en la montaña sagrada.')
code = code.replace('Centro Ecoturístico · La Perla', 'Ruta de Peregrinación · La Perla')
code = code.replace('Descubrir las Villas', 'Descubrir la Ruta')
code = code.replace('document.getElementById(\'ruta\').scrollIntoView', 'document.getElementById(\'atractivos\').scrollIntoView')

# Counters
code = code.replace('{ value: "3400", suffix: " m", label: "Altitud (msnm)" }', '{ value: "3100", suffix: "m", label: "Altitud Máxima" }')
code = code.replace('{ value: "10", suffix: "", label: "Cabañas" }', '{ value: "21", suffix: "km", label: "De Recorrido" }')
code = code.replace('{ value: "50", suffix: "", label: "Personas (Hospedaje)" }', '{ value: "17", suffix: "", label: "Plazas/Estaciones" }')
code = code.replace('{ value: "100", suffix: "", label: "Personas (Camping)" }', '{ value: "12", suffix: "hrs", label: "Duración Promedio" }')

# Videos
code = code.replace('/videos/villaspuertadelcielo/video1.mp4', '/videos/camino/caminovideo1.mp4')
code = code.replace('/Imagenes/villaspuertadelcielo/panoramica1.webp', '/Imagenes/Camino de Guadalupe/imagen1.webp')
code = code.replace('Amanecer sobre Nubes', 'El Comienzo')
code = code.replace('Contempla cómo el sol se asoma por encima de una hermosa cama de nubes.', 'El primer paso hacia la montaña sagrada.')

code = code.replace('/videos/villaspuertadelcielo/video2.mp4', '/videos/camino/caminovideo2.mp4')
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-15.webp', '/Imagenes/Camino de Guadalupe/imagen2.webp')
code = code.replace('Faldas del Pico', 'Resistencia')
code = code.replace('Siente la majestuosidad de estar tan cerca del volcán más alto de México.', 'La fe mueve montañas y tus pies también.')

code = code.replace('/videos/villaspuertadelcielo/video3.mp4', '/videos/camino/caminovideo3.mp4')
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-21.webp', '/Imagenes/Camino de Guadalupe/imagen3.webp')
code = code.replace('Noches Estrelladas', 'Devoción')
code = code.replace('Un cielo tan limpio que el firmamento entero se despliega ante tus ojos.', 'Cada paso es una oración silenciosa.')

# Explanation block
code = code.replace('Un Paraíso de Altura', 'Ruta Sagrada')
code = code.replace('Sobre las ', 'Hacia la ')
code = code.replace('>Nubes<', '>Cima<')
code = code.replace('En Villas Puerta del Cielo presenciarás un espectáculo inigualable: una hermosa cama de nubes que cubre el valle al amanecer. Ya sea descansando en nuestras cabañas o bajo un cielo estrellado tan limpio que parece irreal, te garantizamos una vista majestuosa.', 'El Camino de Guadalupe es una prueba de resistencia y devoción. Una ruta que te lleva desde el pueblo de La Perla hasta las alturas donde el aire es más puro y la fe se fortalece en cada kilómetro.')
code = code.replace('"Donde la tierra toca el firmamento..."', '"Un viaje hacia el interior y hacia lo alto."')

# Tesoros (Bento Grid)
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-2-2.webp', '/Imagenes/Camino de Guadalupe/imagen4.webp')
code = code.replace('Amanecer Mágico', 'Senderos Vírgenes')
code = code.replace('Acampa y despierta viendo el amanecer sobre una majestuosa cama de nubes.', 'Naturaleza intocada en cada tramo del ascenso.')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-18.webp', '/Imagenes/Camino de Guadalupe/imagen5.webp')
code = code.replace('Aventura y Destreza', 'Puntos de Fe')
code = code.replace('Atrévete a cruzar nuestro puente tibetano y siente la adrenalina en la tirolesa.', 'Altares y ermitas para descansar el cuerpo y el alma.')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-5.webp', '/Imagenes/Camino de Guadalupe/imagen6.webp')
code = code.replace('Paseos a Caballo', 'Comunidad')
code = code.replace('Recorre los senderos y disfruta de las faldas del Pico.', 'La unión de los peregrinos en un solo propósito.')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/Camino de Guadalupe/imagen7.webp')
code = code.replace('Delicias Locales', 'Vistas Panorámicas')
code = code.replace('Recoge papas frescas del suelo y pruébalas en una deliciosa sopa tradicional.', 'El premio a tu esfuerzo: admirar el mundo desde arriba.')


# Remove Cabañas entirely
code = re.sub(r'\{\/\*\s*5\.5\.\s*Cabañas Grid\s*\*\/\}[\s\S]*?(?=\{\/\*\s*6\.\s*Parallax\s*1\s*\*\/\})', '', code)

# Remove categories, cabinsData, filter state
code = re.sub(r'const categories = \[.*?\];', '', code, flags=re.DOTALL)
code = re.sub(r'const filteredCabins = .*?;', '', code)
code = re.sub(r'const cabinsData = \[.*?\];', '', code, flags=re.DOTALL)
code = code.replace("const [filter, setFilter] = useState('Todas');", '')

# Video Portada
code = code.replace('La Experiencia <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Visual</AnimatedGradientText>', 'La Experiencia <AnimatedGradientText colorFrom="var(--color-nature-primary)" colorTo="var(--color-nature-light)">Espiritual</AnimatedGradientText>')
code = code.replace('/videos/villaspuertadelcielo/videoportada.mp4', '/videos/camino/videoportada.mp4')

code = code.replace('Un Encuentro con el Cielo', 'Un Encuentro con la Fe')
code = code.replace('Villas Puerta del Cielo no es solo un destino, es una conexión directa con las alturas. Al estar casi en las faldas del Pico de Orizaba, la atmósfera se purifica, regalándote los cielos estrellados más impresionantes y amaneceres únicos que recordarás por siempre.', 'La ruta del peregrino transforma a quien la recorre. El silencio de la montaña amplifica tus pensamientos y te conecta con una devoción profunda que perdurará para toda tu vida.')

code = code.replace('/Imagenes/villaspuertadelcielo/panoramica360villas.JPG', '/Imagenes/Camino de Guadalupe/camino360.JPG')
code = code.replace('Villas Puerta del Cielo 360°', 'El Camino 360°')
code = code.replace('/Imagenes/villaspuertadelcielo/panoramica2.webp', '/Imagenes/Camino de Guadalupe/parallax2.webp')
code = code.replace('La Belleza del Entorno', 'La Grandeza de la Ruta')
code = code.replace('Cada rincón de Villas Puerta del Cielo está diseñado para conectarte con la grandeza del Pico de Orizaba. Tómate tu tiempo para explorar y maravillarte.', 'Cada paso del Camino de Guadalupe está lleno de paisajes que te dejan sin aliento. Un recordatorio visual de lo inmenso y majestuoso que es nuestro entorno.')

# Eventos -> Estaciones de fe
events_str = """
  const eventsData = [
    { id: 1, title: 'La Salida', image: encodeURI('/Imagenes/Camino de Guadalupe/imagen8.webp'), desc: 'Donde inicia la promesa y el camino.' },
    { id: 2, title: 'El Ascenso', image: encodeURI('/Imagenes/Camino de Guadalupe/imagen9.webp'), desc: 'El tramo más exigente y purificador.' },
    { id: 3, title: 'Las Plazas', image: encodeURI('/Imagenes/Camino de Guadalupe/17plazas.webp'), desc: 'Puntos de encuentro y descanso espiritual.' },
    { id: 4, title: 'La Cima', image: encodeURI('/Imagenes/Camino de Guadalupe/imagen10.webp'), desc: 'La devoción se encuentra con el cielo.' }
  ];
"""
code = re.sub(r'const eventsData = \[.*?\];', events_str.strip(), code, flags=re.DOTALL)

code = code.replace('Tus Eventos en las', 'Tus Pasos en las')
code = code.replace('Haz que tu celebración sea inolvidable en la inmensidad de Villas Puerta del Cielo.', 'Haz que tu peregrinaje sea inolvidable.')
code = code.replace('Cotizar Evento', 'Unirse a la Ruta')

# Storytelling replacement
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-12.webp', '/Imagenes/Camino de Guadalupe/imagen11.webp')
code = code.replace('/Imagenes/villaspuertadelcielo/villaspuertadelcielostory.webp', '/Imagenes/Camino de Guadalupe/caminodeguadalupestory.webp')
code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-16.webp', '/Imagenes/Camino de Guadalupe/imagen12.webp')

# Text for storytelling
code = code.replace('Despierta entre las', 'Únete al')
code = code.replace('Nubes</AnimatedGradientText>', 'Peregrinar</AnimatedGradientText>')
code = code.replace('Te invitamos a vivir la magia de Villas Puerta del Cielo. Ven y sé testigo del amanecer más espectacular, recorre nuestros senderos y pasa una noche bajo un cielo estrellado que jamás olvidarás.', 'Te invitamos a vivir el Camino de Guadalupe en persona. Descubre la majestuosidad de la montaña y la profundidad de nuestra devoción.')
code = code.replace('/villaspuertadelcielo.pdf', '/caminodeguadalupe.pdf')

code = code.replace('cardsData.map(card => card.url)', 'Array.from({ length: 12 }, (_, i) => `/Imagenes/Camino de Guadalupe/imagen${i + 2}.webp`)')

code = code.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/Camino de Guadalupe/17plazas.webp')
code = code.replace('contacto@visitalaperla.mx', 'contacto@caminodeguadalupe.mx')
code = code.replace('Faldas del Pico, La Perla', 'Palacio Municipal, La Perla')
code = code.replace('Reserva tu <AnimatedGradientText', 'Inicia tu <AnimatedGradientText')

# Export
code = code.replace('export default CaminoDeGuadalupe;', '')
code += '\nexport default CaminoDeGuadalupe;\n'

with open('src/pages/CaminoDeGuadalupe.jsx', 'w') as f:
    f.write(code)

