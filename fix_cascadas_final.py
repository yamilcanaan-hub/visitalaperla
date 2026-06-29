import re

with open('src/pages/CascadasParaiso.jsx', 'r') as f:
    code = f.read()

# Tesoros (Bento Grid)
code = code.replace('/Imagenes/cascadas el paraiso/tesoro1-pozas.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp')
code = code.replace('/Imagenes/cascadas el paraiso/tesoro2-senderos.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisojardines.webp')
code = code.replace('/Imagenes/cascadas el paraiso/tesoro3-cabanas.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoalimentacion.webp')
code = code.replace('/Imagenes/cascadas el paraiso/tesoro4-comida.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp')

# Video Posters
code = code.replace('/Imagenes/cascadas el paraiso/poster-video1.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp')
code = code.replace('/Imagenes/cascadas el paraiso/poster-video2.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoalimentacion.webp')
code = code.replace('/Imagenes/cascadas el paraiso/poster-video3.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp')

# Parallax
code = code.replace('/Imagenes/cascadas el paraiso/parallax.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax1.webp')
code = code.replace('/Imagenes/cascadas el paraiso/parallax2.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp')

# Contacto
code = code.replace('/Imagenes/cascadas el paraiso/contacto-bg.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp')

# Video Hero
code = code.replace('/videos/cascadas el paraiso/Cascadaselparaiso1.mp4', '/videos/cascadas el paraiso/Dron2.mp4')

# Storytelling openers
code = code.replace('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-13.jpg', '/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp')
code = code.replace('/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-14.jpg', '/Imagenes/cascadas el paraiso/Cascadaselparaisojardines.webp')

with open('src/pages/CascadasParaiso.jsx', 'w') as f:
    f.write(code)

