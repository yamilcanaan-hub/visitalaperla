const fs = require('fs');

const cieloCode = fs.readFileSync('src/pages/VillasPuertaDelCielo.jsx', 'utf8');

// Replace all cielo references with pico references
let picoCode = cieloCode
  .replace(/VillasPuertaDelCielo/g, 'VillasPico')
  .replace(/villaspuertadelcielo/g, 'villaspico')
  .replace(/Villaspuertadelcielo/g, 'Villaspico')
  .replace(/cielo-/g, 'pico-')
  .replace(/Cielo/g, 'Pico')
  .replace(/CIELO/g, 'PICO')
  .replace(/5212722342043/g, '5212727221953');

// Specific text replacements for Pico
picoCode = picoCode
  .replace('Descubre un amanecer único sobre una cama de nubes, muy cerca de las faldas del Pico de Orizaba.', '¡Tu casa en la montaña! El refugio perfecto en las alturas.')
  .replace('Centro Ecoturístico · La Perla', 'Hospedaje de Montaña · La Perla')
  .replace('3400', '3400')
  .replace('10', '12') // Cabañas
  .replace('50', '80') // Personas
  .replace('Personas (Hospedaje)', 'Huéspedes')
  .replace('100', '8') // Eventos
  .replace('Personas (Camping)', 'Eventos Especiales')
  .replace('Amanecer sobre Nubes', 'Aventura y naturaleza')
  .replace('Contempla cómo el sol se asoma por encima de una hermosa cama de nubes.', 'Explora los senderos del gigante de México.')
  .replace('Faldas del Pico', 'Comodidad en la montaña')
  .replace('Siente la majestuosidad de estar tan cerca del volcán más alto de México.', 'Tu refugio cálido a 3,400 metros.')
  .replace('Noches Estrelladas', 'Paz y tranquilidad')
  .replace('Un cielo tan limpio que el firmamento entero se despliega ante tus ojos.', 'Desconecta de la rutina y respira.')
  .replace('Un Paraíso de Altura', 'Exclusividad en las Nubes')
  .replace('Sobre las ', 'Tu Refugio ')
  .replace('En Villas Puerta del Pico presenciarás un espectáculo inigualable: una hermosa cama de nubes que cubre el valle al amanecer. Ya sea descansando en nuestras cabañas o bajo un cielo estrellado tan limpio que parece irreal, te garantizamos una vista majestuosa.', 'Villas Pico es más que hospedaje; es tu santuario personal en la base del Pico de Orizaba. Desconecta de la rutina, reconecta con la naturaleza y respira el aire más puro de México.')
  .replace('"Donde la tierra toca el firmamento..."', '"El Gigante que te cuida"')
  .replace('Amanecer Mágico', 'Actividades')
  .replace('Acampa y despierta viendo el amanecer sobre una majestuosa cama de nubes.', 'Aventúrate en la inmensidad del volcán.')
  .replace('Aventura y Destreza', 'Comida')
  .replace('Atrévete a cruzar nuestro puente tibetano y siente la adrenalina en la tirolesa.', 'Sabor artesanal con el toque de la abuela.')
  .replace('Paseos a Caballo', 'Villas')
  .replace('Recorre los senderos y disfruta de las faldas del Pico.', 'Tu descanso merecido a otro nivel.')
  .replace('Delicias Locales', 'Eventos Especiales')
  .replace('Recoge papas frescas del suelo y pruébalas en una deliciosa sopa tradicional.', 'Celebra tus momentos invaluables en la montaña.')
  .replace('Te invitamos a vivir la magia de Villas Puerta del Pico. Ven y sé testigo del amanecer más espectacular, recorre nuestros senderos y pasa una noche bajo un cielo estrellado que jamás olvidarás.', 'Tu refugio en el gigante de México te espera. Encuentra la paz y maravíllate con la grandeza del Pico de Orizaba.')
  .replace('Momentos en el', 'Aventuras en el')
  .replace('Un Encuentro con el Pico', 'El Gigante que te cuida')
  .replace('Villas Puerta del Pico no es solo un destino, es una conexión directa con las alturas. Al estar casi en las faldas del Pico de Orizaba, la atmósfera se purifica, regalándote los cielos estrellados más impresionantes y amaneceres únicos que recordarás por siempre.', 'Despertar con el canto de las aves, saborear un café de altura frente a la majestuosidad del Citlaltépetl, y terminar el día bajo un mar de estrellas ininterrumpido. La paz de la montaña nos pertenece, nosotros solo la prestamos a quienes la buscan con respeto.')
  .replace('La Belleza del Entorno', 'La Magia del Gigante')
  .replace('Cada rincón de Villas Puerta del Pico está diseñado para conectarte con la grandeza del Pico de Orizaba. Tómate tu tiempo para explorar y maravillarte.', 'Villas Pico está anclado en la inmensidad del Citlaltépetl. Recorre cada rincón visualmente y siente la energía que emana de la montaña más imponente de México.');

// Write it to Pico
fs.writeFileSync('src/pages/VillasPico.jsx', picoCode);
console.log("Written VillasPico.jsx");
