import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import SEO from '../components/ui/SEO';

const NotFound = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-blue-dark">
      <SEO title="Página no encontrada | La Perla" description="La página que buscas no existe o fue movida." />
      <span className="text-white/50 font-black uppercase tracking-[0.4em] text-xs mb-4 block">Error 404</span>
      <h1 className="text-5xl md:text-7xl font-sans font-black text-white uppercase tracking-tighter mb-6">
        Página no encontrada
      </h1>
      <p className="text-white/80 text-lg max-w-xl mb-10">
        Parece que este sendero no lleva a ningún destino. Regresa al inicio para seguir explorando La Perla.
      </p>
      <Link
        to="/"
        className="px-10 py-5 rounded-full font-black uppercase tracking-widest flex items-center gap-3 bg-white text-blue-dark hover:scale-105 transition-transform shadow-2xl"
      >
        <Compass size={20} />
        Volver al inicio
      </Link>
    </main>
  );
};

export default NotFound;
