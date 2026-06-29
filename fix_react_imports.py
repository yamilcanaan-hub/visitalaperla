import re

files = ['src/pages/CaminoDeGuadalupe.jsx', 'src/pages/CascadasParaiso.jsx', 'src/pages/VillasPico.jsx']

for filename in files:
    with open(filename, 'r') as f:
        code = f.read()
    
    code = re.sub(r'import\s*React.*?from\s*[\'"]react[\'"];', "import React, { useRef, useState, useEffect } from 'react';", code)
    
    with open(filename, 'w') as f:
        f.write(code)

