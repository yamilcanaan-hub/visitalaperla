content = """export const attractions = [
  {
    id: 'camino-guadalupe',
    title: 'Camino de Guadalupe',
    description: 'Donde la fe se encuentra con la naturaleza.',
    tag: 'FE · NATURALEZA',
    image: '/assets/atraccioncamino.webp',
    link: '/camino-de-guadalupe'
  },
  {
    id: 'puerta-cielo',
    title: 'Villas Puerta del Cielo',
    description: 'Donde la tierra toca las nubes.',
    tag: 'AMANECER · NUBES',
    image: '/assets/villaspuertadelcielo.webp',
    link: '/villas-puerta-del-cielo'
  },
  {
    id: 'villas-pico',
    title: 'Villas Pico de Orizaba',
    description: 'Tu casa en la montaña.',
    tag: 'MONTAÑA · AVENTURA',
    image: '/assets/Villaspico.webp',
    link: '/villas-pico'
  },
  {
    id: 'cascadas-paraiso',
    title: 'Cascadas El Paraíso',
    description: 'El secreto mejor guardado de Veracruz.',
    tag: 'AGUA · JARDINES',
    image: '/assets/Cascadas.webp',
    link: '/cascadas-el-paraiso'
  },
  {
    id: 'cabanas-lince',
    title: 'Cabañas El Lince',
    description: 'Donde el volcán se toca con las manos.',
    tag: 'VOLCÁN · AVENTURA',
    image: encodeURI('/Imagenes/cabañaslince/centrolince.webp'),
    link: '/cabanas-el-lince'
  },
  {
    id: 'eco-volcan',
    title: 'Villas Eco del Volcán',
    description: 'Una noche bajo las estrellas del volcán.',
    tag: 'ESTRELLAS · NATURALEZA',
    image: encodeURI('/Imagenes/villasecodelvolcan/Villas Eco del Volcan.webp'),
    link: '/villas-eco-volcan'
  },
  {
    id: 'centro-misionero',
    title: 'Centro Misionero San Rafael Guízar y Valencia',
    description: 'Un alto en el camino para el alma.',
    tag: 'RETIRO · ESPIRITUAL',
    image: '/assets/centromisionero.webp',
    status: 'Próximamente',
    link: '#'
  }
];
"""

with open('src/data/attractions.js', 'w') as f:
    f.write(content)
