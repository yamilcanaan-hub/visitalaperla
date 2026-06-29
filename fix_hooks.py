import re

cielo_code = open('src/pages/VillasPuertaDelCielo.jsx').read()
hooks_match = re.search(r'// Scroll logic for the Infinite Zoom[\s\S]*?const btnOpacity = useTransform\(expansionProgress, \[0, 0\.6, 0\.65, 1\], \[0, 0, 1, 1\]\);', cielo_code)
hooks_code = hooks_match.group(0)

files = ['src/pages/CaminoDeGuadalupe.jsx', 'src/pages/CascadasParaiso.jsx', 'src/pages/VillasPico.jsx']

for filename in files:
    with open(filename, 'r') as f:
        code = f.read()
    
    # Remove old expansionRef if it exists at the top
    code = re.sub(r'\s*const expansionRef = useRef\(null\);', '', code)
    
    # Remove my buggy injected hooks block
    code = re.sub(r'// Storytelling hooks[\s\S]*?(?=const sendWhatsApp)', '', code)
    
    # Ensure no duplicates of the proper block
    code = re.sub(r'// Scroll logic for the Infinite Zoom[\s\S]*?const btnOpacity = useTransform[^;]+;', '', code)
    
    # Inject the correct hooks block and expansionRef just before sendWhatsApp
    correct_injection = "  const expansionRef = useRef(null);\n  " + hooks_code + "\n\n"
    code = code.replace('const sendWhatsApp = (e) => {', correct_injection + '  const sendWhatsApp = (e) => {')
    
    with open(filename, 'w') as f:
        f.write(code)

