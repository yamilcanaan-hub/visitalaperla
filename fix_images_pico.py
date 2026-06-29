import re

with open('src/pages/VillasPico.jsx', 'r') as f:
    code = f.read()

# Tesoros
code = code.replace("url('${encodeURI(\"/Imagenes/villaspico/Villaspico-2-2.webp\")}')", "url('${encodeURI(\"/Imagenes/villaspico/tesoro1-actividades.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/villaspico/Villaspico-18.webp\")}')", "url('${encodeURI(\"/Imagenes/villaspico/tesoro2-comida.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/villaspico/Villaspico-5.webp\")}')", "url('${encodeURI(\"/Imagenes/villaspico/tesoro3-villas.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/villaspico/Villaspico-10.webp\")}')", "url('${encodeURI(\"/Imagenes/villaspico/tesoro4-eventos.webp\")}')")

# Video Posters
code = code.replace('poster={encodeURI("/Imagenes/villaspico/panoramica1.webp")}', 'poster={encodeURI("/Imagenes/villaspico/poster-video1.webp")}')
code = code.replace('poster={encodeURI("/Imagenes/villaspico/Villaspico-15.webp")}', 'poster={encodeURI("/Imagenes/villaspico/poster-video2.webp")}')
code = code.replace('poster={encodeURI("/Imagenes/villaspico/Villaspico-21.webp")}', 'poster={encodeURI("/Imagenes/villaspico/poster-video3.webp")}')

# Parallax
code = code.replace('image="/Imagenes/villaspico/panoramica1.webp"', 'image="/Imagenes/villaspico/parallax1.webp"')
code = code.replace('image="/Imagenes/villaspico/panoramica2.webp"', 'image="/Imagenes/villaspico/parallax2.webp"')

# Contacto
code = code.replace('src={encodeURI("/Imagenes/villaspico/Villaspico-10.webp")}', 'src={encodeURI("/Imagenes/villaspico/contacto-bg.webp")}')

# Gallery
code = code.replace('cardsData.map(card => card.url)', 'Array.from({ length: 12 }, (_, i) => `/Imagenes/villaspico/galeria-${i + 1}.webp`)')

with open('src/pages/VillasPico.jsx', 'w') as f:
    f.write(code)

