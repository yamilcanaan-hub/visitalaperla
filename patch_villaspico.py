import re

with open('src/pages/VillasPico.jsx', 'r') as f:
    code = f.read()

# Restore isNight state
if 'const [isNight, setIsNight] = useState(false);' not in code:
    code = code.replace('const [activeEvent, setActiveEvent] = useState(0);', 'const [isNight, setIsNight] = useState(false);\n  const [activeEvent, setActiveEvent] = useState(0);')

# Restore Hero bgElement for isNight
hero_bg_replacement = """          bgElement={
            <AnimatePresence mode="wait">
              {!isNight ? (
                <motion.div 
                  key="day"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 z-0 bg-cover bg-center"
                  style={{
                     y: heroBgY, opacity: heroOpacity,
                     backgroundImage: `url(${encodeURI('/Imagenes/villaspico/villashero.webp')})`, 
                  }}
                />
              ) : (
                <motion.div 
                  key="night"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 z-0 bg-cover bg-center"
                  style={{
                     y: heroBgY, opacity: heroOpacity,
                     backgroundImage: `url(${encodeURI('/Imagenes/villaspico/villasheronoche.webp')})`, 
                  }}
                />
              )}
            </AnimatePresence>
          }
"""
code = re.sub(r'bgElement=\{[\s\S]*?\}', hero_bg_replacement.strip(), code, count=1)

# Restore the toggle button
toggle_btn = """
        {/* Toggle Night (Preserved functionality) */}
        <button 
          onClick={() => setIsNight(!isNight)}
          className="absolute bottom-10 right-10 z-20 flex flex-col items-center gap-4 group"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 group-hover:text-white transition-colors text-right">
            {isNight ? 'Volver al Amanecer' : 'Admira el Cielo Estrellado'}
          </span>
        </button>
      </div>
"""
code = code.replace('</div>\n\n      {/* 2. Animated Counter */}', toggle_btn + '\n      {/* 2. Animated Counter */}')

# Fix the main className
code = code.replace('className="bg-[var(--color-pico-bone)] text-slate-900 overflow-x-clip font-sans"', 'className={`transition-colors duration-1000 ${isNight ? \'bg-[var(--color-pico-primary)] text-white\' : \'bg-[var(--color-pico-bone)] text-slate-900\'} overflow-x-clip font-sans`}')

# Also fix the storytelling image in VillasPico to use its correct story image (villaspicostory.webp)
code = code.replace('villaspicohero.webp', 'villaspicostory.webp')

with open('src/pages/VillasPico.jsx', 'w') as f:
    f.write(code)

