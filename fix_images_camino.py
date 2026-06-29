import re

with open('src/pages/CaminoDeGuadalupe.jsx', 'r') as f:
    code = f.read()

# Tesoros
code = code.replace("url('${encodeURI(\"/Imagenes/Camino de Guadalupe/imagen4.webp\")}')", "url('${encodeURI(\"/Imagenes/Camino de Guadalupe/tesoro1-senderos.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/Camino de Guadalupe/imagen5.webp\")}')", "url('${encodeURI(\"/Imagenes/Camino de Guadalupe/tesoro2-puntos.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/Camino de Guadalupe/imagen6.webp\")}')", "url('${encodeURI(\"/Imagenes/Camino de Guadalupe/tesoro3-comunidad.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/Camino de Guadalupe/imagen7.webp\")}')", "url('${encodeURI(\"/Imagenes/Camino de Guadalupe/tesoro4-vistas.webp\")}')")

# Video Posters
code = code.replace('poster={encodeURI("/Imagenes/Camino de Guadalupe/imagen1.webp")}', 'poster={encodeURI("/Imagenes/Camino de Guadalupe/poster-video1.webp")}')
code = code.replace('poster={encodeURI("/Imagenes/Camino de Guadalupe/imagen2.webp")}', 'poster={encodeURI("/Imagenes/Camino de Guadalupe/poster-video2.webp")}')
code = code.replace('poster={encodeURI("/Imagenes/Camino de Guadalupe/imagen3.webp")}', 'poster={encodeURI("/Imagenes/Camino de Guadalupe/poster-video3.webp")}')

# Contacto
# It was 17plazas.webp, let's make it contacto-bg.webp
code = code.replace('src={encodeURI("/Imagenes/Camino de Guadalupe/17plazas.webp")}', 'src={encodeURI("/Imagenes/Camino de Guadalupe/contacto-bg.webp")}')

with open('src/pages/CaminoDeGuadalupe.jsx', 'w') as f:
    f.write(code)

