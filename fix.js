const fs = require('fs');

function replaceFileContent(filepath, replacements) {
  let content = fs.readFileSync(filepath, 'utf8');
  for (const [search, replace] of Object.entries(replacements)) {
    content = content.split(search).join(replace);
  }
  fs.writeFileSync(filepath, content);
}

const cascadas = {
  'bg-[#f0ebe0]': 'bg-white',
  'text-[#6b3f1f]': 'text-[var(--color-luxury-dark)]',
  'text-[#c4602a]': 'text-[var(--color-luxury-light)]',
  'decoration-[#c4602a]': 'decoration-[var(--color-luxury-light)]',
  'text-[#7a9e6f]': 'text-[var(--color-luxury-accent)]',
  'text-[#1e3d18]': 'text-[var(--color-luxury-dark)]',
  'bg-[#1e3d18]': 'bg-[var(--color-luxury-primary)]',
  'border-[#7a9e6f]/30': 'border-[var(--color-luxury-accent)]/30',
  'hover:bg-[#7a9e6f]': 'hover:bg-[var(--color-luxury-accent)]',
  'border-[#c4602a]': 'border-[var(--color-luxury-light)]',
  'bg-[#c4602a]': 'bg-[var(--color-luxury-light)]',
  'hover:bg-[#c4602a]': 'hover:bg-[var(--color-luxury-light)]',
  'hover:text-[#c4602a]': 'hover:text-[var(--color-luxury-light)]',
  'border-[#1e3d18]/20': 'border-[var(--color-luxury-dark)]/20'
};

const villas = {
  'bg-[#E6E6E6]': 'bg-white',
  'bg-slate-950': 'bg-[var(--color-adventure-primary)]',
  'text-slate-900': 'text-[var(--color-adventure-primary)]',
  'text-[#BAC8B1]': 'text-[var(--color-adventure-accent)]',
  'border-[#7B9669]': 'border-[var(--color-adventure-muted)]',
  'bg-[#404E3B]': 'bg-[var(--color-adventure-primary)]',
  'from-[#7B9669]': 'from-[var(--color-adventure-muted)]',
  'to-[#6C8480]': 'to-[var(--color-adventure-accent)]',
  'bg-[#7B9669]': 'bg-[var(--color-adventure-muted)]',
  'text-[#7B9669]': 'text-[var(--color-adventure-muted)]',
  'focus:border-[#7B9669]': 'focus:border-[var(--color-adventure-muted)]'
};

const guadalupe = {
  'text-[#c9a84c]': 'text-[var(--color-nature-muted)]',
  'text-[#0a3123]': 'text-[var(--color-nature-primary)]',
  'bg-[#0a3123]': 'bg-[var(--color-nature-primary)]',
  'text-[#8a9985]': 'text-[var(--color-nature-accent)]',
  'text-[#1e2d24]': 'text-[var(--color-nature-light)]',
  'bg-[#1e2d24]': 'bg-[var(--color-nature-light)]',
  'border-[#c9a84c]': 'border-[var(--color-nature-muted)]',
  'bg-[#0f3b2b]': 'bg-[var(--color-nature-accent)]',
  'from-[#0a3123]': 'from-[var(--color-nature-primary)]',
  'to-[#0f3b2b]': 'to-[var(--color-nature-accent)]'
};

try {
  replaceFileContent('./src/pages/CascadasParaiso.jsx', cascadas);
  replaceFileContent('./src/pages/VillasPico.jsx', villas);
  replaceFileContent('./src/pages/CaminoDeGuadalupe.jsx', guadalupe);
  console.log('Success');
} catch(e) {
  console.error(e);
}
