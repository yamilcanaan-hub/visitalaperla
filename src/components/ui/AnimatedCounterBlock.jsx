import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter = ({ from, to, isFloat }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    let start = from;
    const end = to;
    const duration = 2000;
    const stepTime = 50;
    const totalSteps = Math.ceil(duration / stepTime);
    const increment = (end - start) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(isFloat ? start.toFixed(1) : Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [from, to, isFloat]);

  return <>{count}</>;
};

export const AnimatedCounterBlock = ({ stats = [], bgColorClass = "bg-brand-dark", accentColorClass = "text-white/70", title = null }) => {
  return (
    <section className={`py-32 ${bgColorClass} border-y border-white/10`}>
      <div className="max-w-7xl mx-auto px-6">
        {title && (
          <div className="text-center mb-16">
            <h3 className="text-sm md:text-base font-black uppercase tracking-[0.3em] text-white/80">{title}</h3>
          </div>
        )}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} accentColorClass={accentColorClass} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatItem = ({ value, suffix, label, accentColorClass }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const isFloat = String(value).includes('.');

  return (
    <div ref={ref} className="text-center group">
      <div className="text-6xl sm:text-7xl lg:text-8xl font-sans font-black text-white mb-2 flex items-baseline justify-center drop-shadow-lg">
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          {isInView ? (
            <Counter from={0} to={parseFloat(value)} isFloat={isFloat} />
          ) : 0}
        </motion.span>
        <span className={`text-3xl sm:text-4xl lg:text-5xl ml-1 font-sans font-bold ${accentColorClass}`}>{suffix.trim()}</span>
      </div>
      <p className="text-white/60 text-[10px] sm:text-xs font-black uppercase tracking-[0.4em] font-sans group-hover:text-white transition-colors">
        {label}
      </p>
    </div>
  );
};

export default AnimatedCounterBlock;
