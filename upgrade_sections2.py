import re

cielo_code = open('src/pages/VillasPuertaDelCielo.jsx').read()

# Extract the Storytelling section from VillasPuertaDelCielo
story_match = re.search(r'\{\/\*\s*Preserved:\s*Infinite Scroll Expansion[\s\S]*?(?=\{\/\*\s*12\.\s*Grid Gallery)', cielo_code)
story_code = story_match.group(0)

# Extract Contacto section
contact_match = re.search(r'\{\/\*\s*14\.\s*Reservas \/ Contacto \(Unified Style\)\s*\*\/\}[\s\S]*?(?=\{\/\*\s*14\.\s*Custom Footer)', cielo_code)
contact_code = contact_match.group(0)

# Extract Grid Gallery component import if missing
has_cinema_gallery = 'CinemaGallery' in cielo_code

def process_file(filename, center_name, palette_prefix, form_id, contact_number, contact_email, contact_address,
                 story_bg, story_wing1, story_wing2, story_pdf, title1, title2, story_desc):
    with open(f'src/pages/{filename}', 'r') as f:
        code = f.read()

    # Replace Storytelling
    code = re.sub(r'\{\/\*\s*13\.\s*Storytelling\s*\*\/\}[\s\S]*?(?=\{\/\*\s*14\.\s*Reservas)', '{/* Storytelling Section */}\n__STORY_PLACEHOLDER__', code)
    # Also if it's called 9 or 10 Storytelling
    code = re.sub(r'<ScrollRevealStory[\s\S]*?\/>', '', code)
    
    custom_story = story_code.replace('var(--color-cielo-', f'var(--color-{palette_prefix}-')
    custom_story = custom_story.replace('/Imagenes/villaspuertadelcielo/villaspuertadelcielostory.webp', story_bg)
    custom_story = custom_story.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-12.webp', story_wing1)
    custom_story = custom_story.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-16.webp', story_wing2)
    custom_story = custom_story.replace('/villaspuertadelcielo.pdf', story_pdf)
    custom_story = custom_story.replace('Despierta entre las', title1)
    custom_story = custom_story.replace('>Nubes<', f'>{title2}<')
    custom_story = custom_story.replace('Te invitamos a vivir la magia de Villas Puerta del Cielo. Ven y sé testigo del amanecer más espectacular, recorre nuestros senderos y pasa una noche bajo un cielo estrellado que jamás olvidarás.', story_desc)
    
    # If the file already had it from the previous replace
    if '__STORY_PLACEHOLDER__' not in code:
        # manual replace for Cascadas and Camino
        code = re.sub(r'\{\/\*\s*\d+\.\s*Storytelling\s*\*\/\}[\s\S]*?(?=\{\/\*\s*\d+\.\s*Reservas)', '{/* Storytelling Section */}\n__STORY_PLACEHOLDER__', code)

    code = code.replace('__STORY_PLACEHOLDER__', custom_story)

    # Replace Contact
    code = re.sub(r'\{\/\*\s*\d+\.\s*Reservas \/ Contacto[\s\S]*?(?=\{\/\*\s*\d+\.\s*Custom Footer|\{\/\*\s*Custom Footer)', '{/* Contact Section */}\n__CONTACT_PLACEHOLDER__', code)
    
    custom_contact = contact_code.replace('var(--color-cielo-', f'var(--color-{palette_prefix}-')
    custom_contact = custom_contact.replace('id="contacto"', f'id="{form_id}"')
    custom_contact = custom_contact.replace('+52 272 234 2043', contact_number)
    custom_contact = custom_contact.replace('contacto@visitalaperla.mx', contact_email)
    custom_contact = custom_contact.replace('Faldas del Pico, La Perla', contact_address)
    
    if filename == 'VillasPico.jsx':
        custom_contact = custom_contact.replace('Reserva tu <AnimatedGradientText', 'Asegura tu <AnimatedGradientText')
        custom_contact = custom_contact.replace('Lugar</AnimatedGradientText>', 'Lugar</AnimatedGradientText>')
        dropdown = """<div className="space-y-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-[var(--color-pico-accent)] ml-4 flex items-center gap-2 flex-nowrap"><Home size={12} /> Hospedaje</label>
                   <select required name="villa" className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:border-[var(--color-pico-primary)] transition-all">
                      <option value="" className="bg-[var(--color-pico-primary)]">Selecciona una opción...</option>
                      <option value="Villa Deluxe" className="bg-[var(--color-pico-primary)]">Villa Deluxe</option>
                      <option value="Villa Familiar" className="bg-[var(--color-pico-primary)]">Villa Familiar</option>
                      <option value="Glamping" className="bg-[var(--color-pico-primary)]">Glamping</option>
                   </select>
                </div>"""
        custom_contact = custom_contact.replace('<div className="space-y-2 lg:col-span-2">', f'{dropdown}\n                <div className="space-y-2">')
        custom_contact = custom_contact.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/villaspico/villaspicoreserva.jpg')
    elif filename == 'CascadasParaiso.jsx':
        custom_contact = custom_contact.replace('Reserva tu <AnimatedGradientText', 'Asegura tu <AnimatedGradientText')
        custom_contact = custom_contact.replace('Lugar</AnimatedGradientText>', 'Experiencia</AnimatedGradientText>')
        custom_contact = custom_contact.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/cascadas el paraiso/Cascadaselparaisoparallax2.webp')
    elif filename == 'CaminoDeGuadalupe.jsx':
        custom_contact = custom_contact.replace('Reserva tu <AnimatedGradientText', 'Inicia tu <AnimatedGradientText')
        custom_contact = custom_contact.replace('Lugar</AnimatedGradientText>', 'Peregrinaje</AnimatedGradientText>')
        custom_contact = custom_contact.replace('/Imagenes/villaspuertadelcielo/Villaspuertadelcielo-10.webp', '/Imagenes/Camino de Guadalupe/17plazas.webp')

    code = code.replace('__CONTACT_PLACEHOLDER__', custom_contact)

    # Hooks injection
    hook_injection = """
  // Storytelling hooks
  const expansionRef = useRef(null);
  const [showStory, setShowStory] = useState(false);
  const { scrollYProgress: storyProgress } = useScroll({
    target: expansionRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(storyProgress, "change", (latest) => {
    if (latest > 0.35 && !showStory) setShowStory(true);
    if (latest <= 0.35 && showStory) setShowStory(false);
  });

  const heroScale = useTransform(storyProgress, [0, 0.4], [1, 2]);
  const heroOpacity = useTransform(storyProgress, [0, 0.4], [1, 0]);

  const overlayOpacity = useTransform(storyProgress, [0.35, 0.5], [0, 0.7]);
  
  const title1Y = useTransform(storyProgress, [0.45, 0.55], [50, 0]);
  const title1Opacity = useTransform(storyProgress, [0.45, 0.55], [0, 1]);
  
  const title2Y = useTransform(storyProgress, [0.55, 0.65], [50, 0]);
  const title2Opacity = useTransform(storyProgress, [0.55, 0.65], [0, 1]);
  
  const textY = useTransform(storyProgress, [0.65, 0.75], [50, 0]);
  const textOpacity = useTransform(storyProgress, [0.65, 0.75], [0, 1]);
  
  const btnY = useTransform(storyProgress, [0.75, 0.85], [50, 0]);
  const btnOpacity = useTransform(storyProgress, [0.75, 0.85], [0, 1]);

  const sideOpacity = useTransform(storyProgress, [0.4, 0.6], [0, 1]);
  const sideXLeft = useTransform(storyProgress, [0.4, 0.8], [-100, 0]);
  const sideXRight = useTransform(storyProgress, [0.4, 0.8], [100, 0]);
"""
    if 'import { useScroll' not in code and 'import { motion,' in code:
        code = code.replace('import { motion, AnimatePresence } from "framer-motion";', 'import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";')
    
    if 'const expansionRef = useRef(null);' not in code:
        code = code.replace('const sendWhatsApp = (e) => {', hook_injection + '\n  const sendWhatsApp = (e) => {')

    with open(f'src/pages/{filename}', 'w') as f:
        f.write(code)

process_file(
    'VillasPico.jsx', 'Villas Pico', 'pico', 'reservar', '+52 272 722 1953', 'contacto@villaspico.mx', 'Faldas del Pico, La Perla',
    '/Imagenes/villaspico/villaspicostory.webp', '/Imagenes/villaspico/Villaspico-12.webp', '/Imagenes/villaspico/Villaspico-13.webp', '/villaspico.pdf',
    'Un Hogar', 'En Las Nubes', 'Ven y conviértete en parte de la historia del volcán. La montaña te espera para brindarte la aventura y paz que tu alma necesita.'
)

process_file(
    'CascadasParaiso.jsx', 'Cascadas el Paraíso', 'luxury', 'reservar', '+52 272 722 1953', 'contacto@cascadaselparaiso.mx', 'Reserva Ecológica, La Perla',
    '/Imagenes/CascadasParaiso/cascadasparaisostory.webp', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-13.jpg', '/Imagenes/cascadas el paraiso/Galeria/Cascadas el Paraiso-14.jpg', '/cascadasparaiso.pdf',
    'Siente el', 'Paraíso', 'Un oasis de vida fluye en el corazón de la montaña. Ven y purifica tu espíritu en las aguas más cristalinas.'
)

process_file(
    'CaminoDeGuadalupe.jsx', 'Camino de Guadalupe', 'nature', 'contacto', '+52 272 722 1953', 'contacto@caminodeguadalupe.mx', 'Palacio Municipal, La Perla',
    '/Imagenes/Camino de Guadalupe/caminodeguadalupestory.webp', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe5.jpg', '/Imagenes/Camino de Guadalupe/Galeria/Camino de Guadalupe7.jpg', '/caminodeguadalupe.pdf',
    'Únete al', 'Peregrinar', 'Te invitamos a vivir el Camino de Guadalupe en persona. Descubre la majestuosidad de la montaña y la profundidad de nuestra devoción.'
)

