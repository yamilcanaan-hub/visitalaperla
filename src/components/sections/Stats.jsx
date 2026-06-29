import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';

const StatItem = ({ value, suffix, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="text-center group transform-gpu">
      <div className="text-4xl sm:text-6xl lg:text-7xl font-sans font-black text-white mb-2 flex items-baseline justify-center break-words">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          {isInView ? (
            <Counter from={0} to={parseFloat(value)} isFloat={value.includes('.')} originalString={value} />
          ) : "0"}
        </motion.span>
        <span className="text-2xl sm:text-3xl lg:text-4xl text-brand-light ml-1 font-sans font-bold">{suffix.trim()}</span>
      </div>
      <p className="text-white/60 text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] font-sans group-hover:text-white transition-colors">
        {label}
      </p>
    </div>
  );
};

// Counter helper component optimized with Framer Motion to bypass React render loop
const Counter = ({ from, to, isFloat, originalString }) => {
  const count = useMotionValue(from);
  
  const display = useTransform(count, (latest) => {
    // If it's done, show the exact string (e.g. "5.636")
    if (latest >= to) return originalString;
    return isFloat ? latest.toFixed(3) : Math.floor(latest);
  });

  React.useEffect(() => {
    const controls = animate(count, to, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [count, to]);

  return <motion.span>{display}</motion.span>;
};

const Stats = () => {
  return (
    <section className="py-32 bg-brand-dark border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <StatItem value="5.636" suffix="m" label="Altura del Pico" />
          <StatItem value="28" suffix="k" label="Habitantes" />
          <StatItem value="6" suffix="" label="Centros Turísticos" />
          <StatItem value="15" suffix="k+" label="Visitantes Anuales" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
