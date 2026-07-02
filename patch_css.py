import re

with open('src/index.css', 'r') as f:
    css = f.read()

new_theme = '''@theme {
  --font-sans: "Montserrat", sans-serif;
  --font-serif: "Cormorant Garamond", serif;
  
  /* Colores Globales de Marca */
  --color-bone-universal: #F4EEE2;
  --color-gold-opcional: #D9A526;
  --color-texto-oscuro: #1A1A1A;
  
  /* 1. Camino de Guadalupe */
  --color-nature-primary: #1C6E6E;
  --color-nature-accent: #D9A526;
  --color-nature-light: #D6EAEA;
  --color-nature-bone: #F4EEE2;
  
  /* 2. Villas Puerta del Cielo */
  --color-cielo-primary: #2C4A6E;
  --color-cielo-accent: #8B2515;
  --color-cielo-light: #D0D9E6;
  --color-cielo-bone: #F4EEE2;
  
  /* 3. Villas Pico de Orizaba */
  --color-pico-primary: #2F5D3A;
  --color-pico-accent: #C47820;
  --color-pico-light: #D2E0D5;
  --color-pico-bone: #F4EEE2;
  
  /* 4. Cascadas El Paraiso */
  --color-luxury-primary: #5E3A5C;
  --color-luxury-accent: #1A8A9E;
  --color-luxury-light: #E0D3DF;
  --color-luxury-bone: #F4EEE2;
  
  /* 5. Cabanas El Lince */
  --color-lince-primary: #3A3A42;
  --color-lince-accent: #4A6A8A;
  --color-lince-light: #D0D0D3;
  --color-lince-bone: #F4EEE2;
  
  /* 6. Villas Eco del Volcan */
  --color-eco-primary: #3D2C5A;
  --color-eco-accent: #8B9FCC;
  --color-eco-light: #D3CEDF;
  --color-eco-bone: #F4EEE2;
  
  /* 7. Centro Misionero */
  --color-misionero-primary: #4A7FA5;
  --color-misionero-accent: #C8B89A;
  --color-misionero-light: #C8DDE9;
  --color-misionero-bone: #F4EEE2;

  /* Global Whites */
  --color-pure-white: #FFFFFF;
  --color-glass-white: rgba(255, 255, 255, 0.05);
  --color-glass-dark: rgba(0, 0, 0, 0.1);

  /* Legacy Aliases */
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
  --color-blue-accent: var(--color-cielo-accent);
  
  --color-adventure-primary: var(--color-pico-primary);
  --color-adventure-light: var(--color-pico-light);
  --color-adventure-dark: var(--color-pico-accent);
  --color-adventure-muted: var(--color-pico-light);
  --color-adventure-accent: var(--color-pico-accent);
}'''

css = re.sub(r'@theme \{.*?\}', new_theme, css, flags=re.DOTALL)

# update body font
css = css.replace('font-family: "Poppins", sans-serif !important;', 'font-family: var(--font-sans) !important;')

# update headers font
css = css.replace('font-weight: 800;', 'font-weight: 700;')

with open('src/index.css', 'w') as f:
    f.write(css)
