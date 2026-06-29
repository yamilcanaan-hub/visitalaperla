const fs = require('fs');
const path = require('path');

const files = ['./src/pages/CascadasParaiso.jsx', './src/pages/VillasPico.jsx', './src/pages/CaminoDeGuadalupe.jsx'];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  if (file.includes('CascadasParaiso')) {
    content = content.replace(/bg-\[\#f0ebe0\]/g, 'bg-white');
    content = content.replace(/text-\[\#6b3f1f\]/g, 'text-[var(--color-luxury-dark)]');
    content = content.replace(/text-\[\#1e3d18\]/g, 'text-[var(--color-luxury-dark)]');
    content = content.replace(/text-\[\#c4602a\]/g, 'text-[var(--color-luxury-light)]');
    content = content.replace(/decoration-\[\#c4602a\]/g, 'decoration-[var(--color-luxury-light)]');
    content = content.replace(/text-\[\#7a9e6f\]/g, 'text-[var(--color-luxury-accent)]');
    content = content.replace(/bg-\[\#1e3d18\]/g, 'bg-[var(--color-luxury-dark)]');
    content = content.replace(/border-\[\#c4602a\]/g, 'border-[var(--color-luxury-light)]');
    content = content.replace(/border-\[\#7a9e6f\]/g, 'border-[var(--color-luxury-accent)]');
    content = content.replace(/from-\[\#1e3d18\]/g, 'from-[var(--color-luxury-dark)]');
  }

  if (file.includes('VillasPico')) {
    content = content.replace(/bg-\[\#E6E6E6\]/g, 'bg-white');
    content = content.replace(/bg-slate-950/g, 'bg-[var(--color-adventure-primary)]');
    content = content.replace(/text-slate-900/g, 'text-[var(--color-adventure-primary)]');
    content = content.replace(/text-\[\#BAC8B1\]/g, 'text-[var(--color-adventure-accent)]');
    content = content.replace(/border-\[\#7B9669\]/g, 'border-[var(--color-adventure-muted)]');
    content = content.replace(/bg-\[\#404E3B\]/g, 'bg-[var(--color-adventure-primary)]');
    content = content.replace(/from-\[\#7B9669\]/g, 'from-[var(--color-adventure-muted)]');
    content = content.replace(/to-\[\#6C8480\]/g, 'to-[var(--color-adventure-accent)]');
    content = content.replace(/bg-\[\#7B9669\]/g, 'bg-[var(--color-adventure-muted)]');
  }

  if (file.includes('CaminoDeGuadalupe')) {
    content = content.replace(/text-\[\#c9a84c\]/g, 'text-[var(--color-nature-muted)]');
    content = content.replace(/text-\[\#0a3123\]/g, 'text-[var(--color-nature-primary)]');
    content = content.replace(/bg-\[\#0a3123\]/g, 'bg-[var(--color-nature-primary)]');
    content = content.replace(/text-\[\#8a9985\]/g, 'text-[var(--color-nature-accent)]');
    content = content.replace(/text-\[\#1e2d24\]/g, 'text-[var(--color-nature-light)]');
    content = content.replace(/bg-\[\#1e2d24\]/g, 'bg-[var(--color-nature-light)]');
    content = content.replace(/border-\[\#c9a84c\]/g, 'border-[var(--color-nature-muted)]');
    content = content.replace(/bg-\[\#0f3b2b\]/g, 'bg-[var(--color-nature-accent)]');
    content = content.replace(/from-\[\#0a3123\]/g, 'from-[var(--color-nature-primary)]');
    content = content.replace(/to-\[\#0f3b2b\]/g, 'to-[var(--color-nature-accent)]');
  }

  // Any other stray hex codes? (Except in CSS string props or colors object)
  fs.writeFileSync(file, content);
});
console.log('Colors replaced successfully');
