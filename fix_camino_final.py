import re

with open('src/pages/CaminoDeGuadalupe.jsx', 'r') as f:
    code = f.read()

# 1. Remove Eventos Especiales section entirely
code = re.sub(r'\{\/\*\s*11\.5\.\s*Eventos Especiales\s*\(Expandable Cards\)\s*\*\/\}[\s\S]*?(?=\{\/\*\s*Preserved:\s*Infinite Scroll\s*Expansion)', '', code)

# 2. Fix Hero images
code = code.replace('/Imagenes/Camino de Guadalupe/caminohero.webp', '/Imagenes/Camino de Guadalupe/Caminodeguadalupehero.webp')

# 3. Fix Video Posters and sources
code = code.replace('/videos/camino/caminovideo1.mp4', '/videos/Camino de Guadalupe/Caminodeguadalupe1.mp4')
code = code.replace('/Imagenes/Camino de Guadalupe/poster-video1.webp', '/Imagenes/Camino de Guadalupe/eljardin.webp')

code = code.replace('/videos/camino/caminovideo2.mp4', '/videos/Camino de Guadalupe/Caminodeguadalupe2.mp4')
code = code.replace('/Imagenes/Camino de Guadalupe/poster-video2.webp', '/Imagenes/Camino de Guadalupe/17plazas.webp')

code = code.replace('/videos/camino/caminovideo3.mp4', '/videos/Camino de Guadalupe/Caminodeguadalupe3.mp4')
code = code.replace('/Imagenes/Camino de Guadalupe/poster-video3.webp', '/Imagenes/Camino de Guadalupe/Cumbre.webp')

# 4. Tesoros (Bento Grid) - use gallery images so they exist
code = code.replace('/Imagenes/Camino de Guadalupe/tesoro1-senderos.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe1.jpg')
code = code.replace('/Imagenes/Camino de Guadalupe/tesoro2-puntos.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe2.jpg')
code = code.replace('/Imagenes/Camino de Guadalupe/tesoro3-comunidad.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe3.jpg')
code = code.replace('/Imagenes/Camino de Guadalupe/tesoro4-vistas.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe4.jpg')

# 5. Parallax and 360
code = code.replace('/Imagenes/Camino de Guadalupe/parallax2.webp', '/Imagenes/Camino de Guadalupe/panoramica2.webp')
code = code.replace('/Imagenes/Camino de Guadalupe/camino360.JPG', '/Imagenes/Camino de Guadalupe/Caminodeguadalupe360.JPG')

# 6. Video Hero (portada)
code = code.replace('/videos/camino/videoportada.mp4', '/videos/Camino de Guadalupe/VideoHero.mp4')

# 7. Storytelling Opening Images (left, center, right)
code = code.replace('/Imagenes/Camino de Guadalupe/imagen11.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe5.jpg')
code = code.replace('/Imagenes/Camino de Guadalupe/imagen12.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe7.jpg')
# Note: caminodeguadalupestory.webp already existed correctly

# 8. Contact form
code = code.replace('/Imagenes/Camino de Guadalupe/contacto-bg.webp', '/Imagenes/Camino de Guadalupe/17plazas.webp')

# 9. Ensure gallery maps correctly to .jpg
code = code.replace('Array.from({ length: 12 }, (_, i) => `/Imagenes/Camino de Guadalupe/imagen${i + 2}.webp`)', 'Array.from({ length: 12 }, (_, i) => `/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe${i + 1}.jpg`)')

with open('src/pages/CaminoDeGuadalupe.jsx', 'w') as f:
    f.write(code)
