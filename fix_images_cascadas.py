import re

with open('src/pages/CascadasParaiso.jsx', 'r') as f:
    code = f.read()

# Tesoros
code = code.replace("url('${encodeURI(\"/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-2.jpg\")}')", "url('${encodeURI(\"/Imagenes/cascadas el paraiso/tesoro1-pozas.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-3.jpg\")}')", "url('${encodeURI(\"/Imagenes/cascadas el paraiso/tesoro2-senderos.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-4.jpg\")}')", "url('${encodeURI(\"/Imagenes/cascadas el paraiso/tesoro3-cabanas.webp\")}')")
code = code.replace("url('${encodeURI(\"/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-5.jpg\")}')", "url('${encodeURI(\"/Imagenes/cascadas el paraiso/tesoro4-comida.webp\")}')")

# Video Posters
code = code.replace('poster={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisocascadas.webp")}', 'poster={encodeURI("/Imagenes/cascadas el paraiso/poster-video1.webp")}')
code = code.replace('poster={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisoalimentacion.webp")}', 'poster={encodeURI("/Imagenes/cascadas el paraiso/poster-video2.webp")}')
code = code.replace('poster={encodeURI("/Imagenes/cascadas el paraiso/Cascadaselparaisopozasnaturales.webp")}', 'poster={encodeURI("/Imagenes/cascadas el paraiso/poster-video3.webp")}')

# Parallax
# It was Cascadaselparaisoparallax2.webp, which already is descriptive, but I'll standardize.
code = code.replace('image="/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp"', 'image="/Imagenes/cascadas el paraiso/parallax2.webp"')
# Wait, Parallax 1 is hard to know what it was replaced to. Let's look for ParallaxDivider
code = re.sub(r'<ParallaxDivider image=".*?" />', '<ParallaxDivider image="/Imagenes/cascadas el paraiso/parallax.webp" />', code)

# Contacto
code = code.replace('src={encodeURI("/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-15.jpg")}', 'src={encodeURI("/Imagenes/cascadas el paraiso/contacto-bg.webp")}')

with open('src/pages/CascadasParaiso.jsx', 'w') as f:
    f.write(code)

