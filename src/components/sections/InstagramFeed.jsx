import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const InstagramFeed = () => {
  // Using some placeholder images from your existing assets. 
  // You can easily replace these with your favorite Instagram photos.
  const feedItems = [
    {
      id: 1,
      type: 'tall', // spans 2 rows
      image: '/assets/picodeorizaba.webp',
      link: 'https://instagram.com'
    },
    {
      id: 2,
      type: 'square',
      image: '/Imagenes/gastronomia/truchas.webp',
      link: 'https://instagram.com'
    },
    {
      id: 3,
      type: 'square',
      image: '/Imagenes/gastronomia/chocolate.webp',
      link: 'https://instagram.com'
    },
    {
      id: 4,
      type: 'wide', // spans 2 columns
      image: '/assets/panoramicavalle.webp',
      link: 'https://instagram.com'
    }
  ];

  return (
    <section className="py-24 px-6 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
          <h2 className="text-5xl md:text-7xl font-sans font-black text-[#032b50] leading-none tracking-tighter uppercase">
            Comparte tu <br className="hidden md:block" />
            Experiencia
          </h2>
          
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#FFD700] hover:bg-[#FFC000] text-[#032b50] px-6 py-3 rounded-full font-bold uppercase tracking-wider transition-transform hover:scale-105 shadow-lg"
          >
            <Instagram className="w-5 h-5" />
            Síguenos
          </a>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          
          {feedItems.map((item, index) => {
            let colSpan = 'md:col-span-1';
            let rowSpan = 'md:row-span-1';

            if (item.type === 'tall') {
              colSpan = 'md:col-span-1';
              rowSpan = 'md:row-span-2';
            } else if (item.type === 'wide') {
              colSpan = 'md:col-span-2';
              rowSpan = 'md:row-span-1';
            }

            return (
              <motion.a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative group overflow-hidden rounded-3xl block shadow-md ${colSpan} ${rowSpan}`}
              >
                {/* Background Image */}
                <img 
                  src={item.image} 
                  alt="Instagram post" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay for hover effect */}
                <div className="absolute inset-0 bg-[#032b50]/0 group-hover:bg-[#032b50]/40 transition-colors duration-500" />
                
                {/* Instagram Icon Badge (Always visible, like RenoTahoe) */}
                <div className="absolute top-4 left-4 text-white drop-shadow-md">
                  <Instagram className="w-6 h-6" />
                </div>
              </motion.a>
            );
          })}
          
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
