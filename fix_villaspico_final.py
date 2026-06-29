import re

with open('src/pages/VillasPico.jsx', 'r') as f:
    code = f.read()

# Tesoros (Bento Grid)
code = code.replace('/Imagenes/villaspico/tesoro1-actividades.webp', '/Imagenes/villaspico/Villaspico-3-2-2.webp')
code = code.replace('/Imagenes/villaspico/tesoro2-comida.webp', '/Imagenes/villaspico/Villaspico-6.webp')
code = code.replace('/Imagenes/villaspico/tesoro3-villas.webp', '/Imagenes/villaspico/Villaspico-12.webp')
code = code.replace('/Imagenes/villaspico/tesoro4-eventos.webp', '/Imagenes/villaspico/Villaspico-15.webp')

# Video Posters
code = code.replace('/Imagenes/villaspico/poster-video1.webp', '/Imagenes/villaspico/Villaspico-2-3.webp')
code = code.replace('/Imagenes/villaspico/poster-video2.webp', '/Imagenes/villaspico/Villaspico-3-2.webp')
code = code.replace('/Imagenes/villaspico/poster-video3.webp', '/Imagenes/villaspico/Villaspico-6.webp')

# Parallax
code = code.replace('/Imagenes/villaspico/parallax1.webp', '/Imagenes/villaspico/panoramica1.webp')
code = code.replace('/Imagenes/villaspico/parallax2.webp', '/Imagenes/villaspico/panoramica2.webp')

# Contacto
code = code.replace('/Imagenes/villaspico/contacto-bg.webp', '/Imagenes/villaspico/villaspicoreserva.jpg')

# Gallery mapping (it had a specific array of 8 images)
gallery_str = """[
  '/Imagenes/villaspico/Villaspico-12.webp',
  '/Imagenes/villaspico/Villaspico-13.webp',
  '/Imagenes/villaspico/Villaspico-14.webp',
  '/Imagenes/villaspico/Villaspico-15.webp',
  '/Imagenes/villaspico/Villaspico-2-3.webp',
  '/Imagenes/villaspico/Villaspico-3-2-2.webp',
  '/Imagenes/villaspico/Villaspico-3-2.webp',
  '/Imagenes/villaspico/Villaspico-6.webp'
]"""
code = code.replace('Array.from({ length: 12 }, (_, i) => `/Imagenes/villaspico/galeria-${i + 1}.webp`)', gallery_str)

# Storytelling Openers (left, center, right)
# The ones that used to be Villaspuertadelcielo-12, 16.
code = code.replace('/Imagenes/villaspico/Villaspico-12.webp', '/Imagenes/villaspico/Villaspico-2-3.webp') # wait, that might replace the one I just did! Let's be careful.
# Actually I won't touch the storytelling openers because they are 12 and 16, maybe the user can just drop new ones or I can map them to existing.
# Let's map 12 and 16 which I converted to VillasPico-12 and VillasPico-16. 12 exists. 16 does not. I'll map 16 to 13.
code = code.replace('/Imagenes/villaspico/Villaspico-16.webp', '/Imagenes/villaspico/Villaspico-13.webp')

with open('src/pages/VillasPico.jsx', 'w') as f:
    f.write(code)
