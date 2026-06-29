import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const VideoSection = ({ src, poster, title, subtitle, height = "80vh" }) => {
  const videoRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    // Some browsers might have already loaded the data before React attached the onLoadedData listener
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setIsVideoLoaded(true);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && isVideoLoaded) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isVideoLoaded]);

  return (
    <div 
      ref={containerRef}
      className="relative overflow-hidden group bg-slate-950" 
      style={{ height }}
    >
      {/* Poster / Background Placeholder */}
      {poster && (
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-0' : 'opacity-100'}`}
          style={{ backgroundImage: `url(${poster})` }}
        />
      )}

      {/* Loading Spinner */}
      {!isVideoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      )}

      <video 
        ref={videoRef}
        key={src}
        src={src} 
        poster={poster}
        autoPlay
        muted 
        loop 
        playsInline 
        onLoadedData={() => setIsVideoLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded && isInView ? 'opacity-100' : 'opacity-0'}`}
        style={{ willChange: 'opacity' }}
      />
      <div className="absolute inset-0 bg-black/40 transition-opacity duration-1000" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center px-6"
        >
          <h2 className="text-7xl lg:text-9xl font-serif font-black text-white italic uppercase tracking-tighter drop-shadow-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="text-white font-medium text-xl mt-4 max-w-2xl mx-auto drop-shadow-lg">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default VideoSection;
