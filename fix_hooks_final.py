import re

cielo_code = open('src/pages/VillasPuertaDelCielo.jsx').read()
hooks_match = re.search(r'// Scroll logic for the Infinite Zoom[\s\S]*?const btnY = useTransform[^;]+;', cielo_code)
hooks_code = hooks_match.group(0)

files = ['src/pages/CaminoDeGuadalupe.jsx', 'src/pages/CascadasParaiso.jsx', 'src/pages/VillasPico.jsx']

for filename in files:
    with open(filename, 'r') as f:
        code = f.read()
    
    # Remove all possible duplicates or old definitions of expansionRef and expansionProgress
    code = re.sub(r'\s*const expansionRef = useRef\(null\);', '', code)
    code = re.sub(r'\s*const \{ scrollYProgress: expansionProgress \} = useScroll\(\{[\s\S]*?\}\);', '', code)
    code = re.sub(r'\s*const \[showStory, setShowStory\] = useState\(false\);', '', code)
    code = re.sub(r'\s*useMotionValueEvent\(expansionProgress[\s\S]*?\}\);', '', code)
    
    # Remove any existing useTransforms that might be duplicates
    transforms = ['focalWidth', 'focalHeight', 'focalRadius', 'focalScale', 'sideOpacity', 'sideXLeft', 'sideXRight', 'overlayOpacity', 'title1Y', 'title1Opacity', 'title2Y', 'title2Opacity', 'textY', 'textOpacity', 'btnOpacity', 'btnY']
    for t in transforms:
        code = re.sub(rf'\s*const {t} = useTransform[^;]+;', '', code)
        
    # Inject the correct hooks block and expansionRef just before sendWhatsApp
    correct_injection = "  const expansionRef = useRef(null);\n  " + hooks_code + "\n\n"
    code = code.replace('const sendWhatsApp = (e) => {', correct_injection + '  const sendWhatsApp = (e) => {')
    
    with open(filename, 'w') as f:
        f.write(code)

