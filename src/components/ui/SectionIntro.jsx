import React from 'react';
import { motion } from 'framer-motion';

const SectionIntro = ({ tag, title, subtitle, description, id }) => {
  return (
    <section id={id} className="py-20 bg-[#F5F0E8] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-brand-primary font-black uppercase tracking-[0.5em] text-xs mb-6 block">{tag}</span>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-sans font-black text-brand-dark mb-10 tracking-tighter uppercase leading-[0.95]">
            {title} <br />
            <span className="text-brand-primary italic text-3xl sm:text-4xl md:text-6xl">{subtitle}</span>
          </h2>
          <div className="w-16 h-1 bg-brand-primary/20 mx-auto mb-10" />
          <p className="text-brand-dark/70 text-xl md:text-2xl font-medium leading-relaxed max-w-3xl mx-auto">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionIntro;
