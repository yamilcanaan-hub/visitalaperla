import re

# 1. Fix index.css
with open('src/index.css', 'r') as f:
    css = f.read()

legacy_aliases = """  /* Legacy Aliases */
  --color-brand-primary: var(--color-cielo-primary);
  --color-brand-light: var(--color-cielo-light);
  --color-brand-dark: var(--color-cielo-accent);
  --color-brand-muted: var(--color-cielo-light);
  --color-brand-white: var(--color-pure-white);
  --color-brand-400: var(--color-cielo-primary);
  --color-brand-300: var(--color-cielo-light);
  
  --color-blue-primary: var(--color-cielo-primary);
  --color-blue-light: var(--color-cielo-light);
  --color-blue-dark: var(--color-cielo-accent);
  --color-blue-muted: var(--color-cielo-light);
  --color-blue-accent: var(--color-cielo-accent);"""

correct_aliases = """  /* 1. Main / Blue (Portal de las Nubes) */
  --color-blue-primary: #0474C4;
  --color-blue-light: #A8C4EC;
  --color-blue-dark: #114D7D;
  --color-blue-muted: #06457F;
  --color-blue-accent: #2A9ABF;
  --color-blue-bone: #F3F8FF;

  /* Legacy Aliases */
  --color-brand-primary: var(--color-blue-primary);
  --color-brand-light: var(--color-blue-light);
  --color-brand-dark: var(--color-blue-dark);
  --color-brand-muted: var(--color-blue-muted);
  --color-brand-white: var(--color-pure-white);
  --color-brand-400: var(--color-blue-primary);
  --color-brand-300: var(--color-blue-light);"""

css = css.replace(legacy_aliases, correct_aliases)

with open('src/index.css', 'w') as f:
    f.write(css)

# 2. Fix CabanasElLince.jsx
with open('src/pages/CabanasElLince.jsx', 'r') as f:
    lince = f.read()
lince = lince.replace('color-cielo', 'color-lince')
lince = lince.replace('section-cielo', 'section-lince')
lince = lince.replace('btn-rainbow-cielo', 'btn-rainbow-lince')
lince = lince.replace('palette="cielo"', 'palette="lince"')
lince = lince.replace('paletteCategory="cielo"', 'paletteCategory="lince"')
with open('src/pages/CabanasElLince.jsx', 'w') as f:
    f.write(lince)

# 3. Fix VillasEcoVolcan.jsx
with open('src/pages/VillasEcoVolcan.jsx', 'r') as f:
    eco = f.read()
eco = eco.replace('color-cielo', 'color-eco')
eco = eco.replace('section-cielo', 'section-eco')
eco = eco.replace('btn-rainbow-cielo', 'btn-rainbow-eco')
eco = eco.replace('palette="cielo"', 'palette="eco"')
eco = eco.replace('paletteCategory="cielo"', 'paletteCategory="eco"')
with open('src/pages/VillasEcoVolcan.jsx', 'w') as f:
    f.write(eco)

