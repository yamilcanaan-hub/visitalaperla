import re

files = ['src/pages/CaminoDeGuadalupe.jsx', 'src/pages/CascadasParaiso.jsx', 'src/pages/VillasPico.jsx']

for filename in files:
    with open(filename, 'r') as f:
        code = f.read()
    
    # We will replace whatever lucide-react import exists with a comprehensive one.
    comprehensive_import = "import { MessageCircle, Map, Mountain, Heart, Users, Download, Mail, Phone, MapPin, MousePointerClick, User, Calendar, Home, Compass, Utensils, Sparkles } from 'lucide-react';"
    
    code = re.sub(r'import\s*\{[^\}]*\}\s*from\s*[\'"]lucide-react[\'"];?', comprehensive_import, code)
    
    with open(filename, 'w') as f:
        f.write(code)

