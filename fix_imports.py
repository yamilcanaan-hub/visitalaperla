import re

files = ['src/pages/CaminoDeGuadalupe.jsx', 'src/pages/CascadasParaiso.jsx', 'src/pages/VillasPico.jsx']

for filename in files:
    with open(filename, 'r') as f:
        code = f.read()
    
    code = re.sub(r'import\s*\{[^\}]*\}\s*from\s*[\'"]framer-motion[\'"];', "import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent, useSpring, useMotionValue } from 'framer-motion';", code)
    
    with open(filename, 'w') as f:
        f.write(code)

