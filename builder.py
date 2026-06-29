import re

with open('src/pages/VillasPuertaDelCielo.jsx', 'r') as f:
    code = f.read()

# Make basic replacements
code = code.replace('VillasPuertaDelCielo', 'VillasPico')
code = code.replace('villaspuertadelcielo', 'villaspico')
code = code.replace('Villaspuertadelcielo', 'Villaspico')
code = code.replace('cielo-', 'pico-')
code = code.replace('Cielo', 'Pico')
code = code.replace('CIELO', 'PICO')
code = code.replace('5212722342043', '5212727221953')

# Replace the text descriptions and titles
code = code.replace('Descubre un amanecer único sobre una cama de nubes, muy cerca de las faldas del Pico de Orizaba.', '¡Tu casa en la montaña! El refugio perfecto en las alturas.')
code = code.replace('Centro Ecoturístico · La Perla', 'Hospedaje de Montaña · La Perla')
code = code.replace('{ value: "10", suffix: "", label: "Cabañas" }', '{ value: "12", suffix: "", label: "Cabañas" }')
code = code.replace('{ value: "50", suffix: "", label: "Personas (Hospedaje)" }', '{ value: "80", suffix: "", label: "Huéspedes" }')
code = code.replace('{ value: "100", suffix: "", label: "Personas (Camping)" }', '{ value: "8", suffix: "", label: "Eventos Especiales" }')

code = code.replace('Amanecer sobre Nubes', 'Aventura y naturaleza')
code = code.replace('Contempla cómo el sol se asoma por encima de una hermosa cama de nubes.', 'Explora los senderos del gigante de México.')
code = code.replace('Faldas del Pico', 'Comodidad en la montaña')
code = code.replace('Siente la majestuosidad de estar tan cerca del volcán más alto de México.', 'Tu refugio cálido a 3,400 metros.')
code = code.replace('Noches Estrelladas', 'Paz y tranquilidad')
code = code.replace('Un cielo tan limpio que el firmamento entero se despliega ante tus ojos.', 'Desconecta de la rutina y respira.')

code = code.replace('Un Paraíso de Altura', 'Exclusividad en las Nubes')
code = code.replace('Sobre las ', 'Tu Refugio ')
code = code.replace('En Villas Puerta del Pico presenciarás un espectáculo inigualable: una hermosa cama de nubes que cubre el valle al amanecer. Ya sea descansando en nuestras cabañas o bajo un cielo estrellado tan limpio que parece irreal, te garantizamos una vista majestuosa.', 'Villas Pico es más que hospedaje; es tu santuario personal en la base del Pico de Orizaba. Desconecta de la rutina, reconecta con la naturaleza y respira el aire más puro de México.')
code = code.replace('"Donde la tierra toca el firmamento..."', '"El Gigante que te cuida"')

code = code.replace('Amanecer Mágico', 'Actividades')
code = code.replace('Acampa y despierta viendo el amanecer sobre una majestuosa cama de nubes.', 'Aventúrate en la inmensidad del volcán.')
code = code.replace('Aventura y Destreza', 'Comida')
code = code.replace('Atrévete a cruzar nuestro puente tibetano y siente la adrenalina en la tirolesa.', 'Sabor artesanal con el toque de la abuela.')
code = code.replace('Paseos a Caballo', 'Villas')
code = code.replace('Recorre los senderos y disfruta de las faldas del Pico.', 'Tu descanso merecido a otro nivel.')
code = code.replace('Delicias Locales', 'Eventos Especiales')
code = code.replace('Recoge papas frescas del suelo y pruébalas en una deliciosa sopa tradicional.', 'Celebra tus momentos invaluables en la montaña.')

code = code.replace('Te invitamos a vivir la magia de Villas Puerta del Pico. Ven y sé testigo del amanecer más espectacular, recorre nuestros senderos y pasa una noche bajo un cielo estrellado que jamás olvidarás.', 'Tu refugio en el gigante de México te espera. Encuentra la paz y maravíllate con la grandeza del Pico de Orizaba.')
code = code.replace('Momentos en el', 'Aventuras en el')
code = code.replace('Un Encuentro con el Pico', 'El Gigante que te cuida')
code = code.replace('Villas Puerta del Pico no es solo un destino, es una conexión directa con las alturas. Al estar casi en las faldas del Pico de Orizaba, la atmósfera se purifica, regalándote los cielos estrellados más impresionantes y amaneceres únicos que recordarás por siempre.', 'Despertar con el canto de las aves, saborear un café de altura frente a la majestuosidad del Citlaltépetl, y terminar el día bajo un mar de estrellas ininterrumpido. La paz de la montaña nos pertenece, nosotros solo la prestamos a quienes la buscan con respeto.')
code = code.replace('La Belleza del Entorno', 'La Magia del Gigante')
code = code.replace('Cada rincón de Villas Puerta del Pico está diseñado para conectarte con la grandeza del Pico de Orizaba. Tómate tu tiempo para explorar y maravillarte.', 'Villas Pico está anclado en la inmensidad del Citlaltépetl. Recorre cada rincón visualmente y siente la energía que emana de la montaña más imponente de México.')
code = code.replace('Despierta entre las', 'Refugio en la')
code = code.replace('>Nubes<', '>Montaña<')

# The eventsData, cabinsData
events_str = """
  const eventsData = [
    { id: 1, title: 'Bodas de Ensueño', image: encodeURI('/Imagenes/villaspico/Villaspico-12.webp'), desc: 'Un escenario inigualable para el día más importante de tu vida.' },
    { id: 2, title: 'Retiros & Yoga', image: encodeURI('/Imagenes/villaspico/Villaspico-13.webp'), desc: 'Conecta con tu interior respirando aire 100% puro.' },
    { id: 3, title: 'Eventos Corporativos', image: encodeURI('/Imagenes/villaspico/Villaspico-14.webp'), desc: 'Innova y fortalece a tu equipo en un entorno diferente.' },
    { id: 4, title: 'Cenas Románticas', image: encodeURI('/Imagenes/villaspico/Villaspico-15.webp'), desc: 'Bajo el cielo más estrellado de Veracruz, junto al fuego.' }
  ];
"""
code = re.sub(r'const eventsData = \[.*?\];', events_str.strip(), code, flags=re.DOTALL)

cabins_str = """
  const cabinsData = [
    { id: 1, name: 'Glamping Premium', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-2-3.webp'), desc: 'Domo geodésico con vista a las estrellas y todas las comodidades.' },
    { id: 2, name: 'Villa del Bosque', type: 'Familiares', capacity: '6 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-3-2-2.webp'), desc: 'Cabaña rústica de madera de dos niveles, perfecta para familias.' },
    { id: 3, name: 'Suite Mirador', type: 'Premium', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-3-2.webp'), desc: 'Jacuzzi privado y balcón exclusivo hacia el Citlaltépetl.' },
    { id: 4, name: 'Cabaña Alpina', type: 'Familiares', capacity: '8 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-6.webp'), desc: 'Ideal para grupos grandes, cuenta con sala de estar y fogatero.' },
    { id: 5, name: 'Refugio de Piedra', type: 'Parejas', capacity: '2 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-12.webp'), desc: 'Diseño acogedor con acabados en piedra y chimenea al pie de cama.' },
    { id: 6, name: 'Villa Orizaba', type: 'Premium', capacity: '4 Personas', img: encodeURI('/Imagenes/villaspico/Villaspico-14.webp'), desc: 'Lo mejor de la montaña con acabados de lujo y terraza panorámica.' }
  ];
"""
code = re.sub(r'const cabinsData = \[.*?\];', cabins_str.strip(), code, flags=re.DOTALL)

# Video sources
code = code.replace('/videos/villaspico/video1.mp4', '/videos/villaspico/Villaspico1.mp4')
code = code.replace('/videos/villaspico/video2.mp4', '/videos/villaspico/villaspico2.mp4')
code = code.replace('/videos/villaspico/video3.mp4', '/videos/villaspico/villaspico3.mp4')
code = code.replace('/videos/villaspico/videoportada.mp4', '/videos/villaspico/Villaspicopromo.mp4')

with open('src/pages/VillasPico.jsx', 'w') as f:
    f.write(code)

