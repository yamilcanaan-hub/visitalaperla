import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import Attractions from '../components/sections/Attractions';
import Experiences from '../components/sections/Experiences';
import Gastronomy from '../components/sections/Gastronomy';
import FestivalsHero from '../components/sections/FestivalsHero';
import CommunityDirectory from '../components/sections/CommunityDirectory';
import CTA from '../components/sections/CTA';
import Footer from '../components/sections/Footer';
import SectionIntro from '../components/ui/SectionIntro';
import ParallaxSection from '../components/sections/ParallaxSection';
import { AnimatedGradientText } from '../components/ui/AnimatedGradientText';
import SEO from '../components/ui/SEO';

const Home = () => {
  const sectionProps = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <main className="relative font-sans overflow-x-clip bg-[#F5F0E8]">
      <SEO />
      {/* Hero: Blue theme by default */}
      <div className="section-blue">
        <Hero
          title={<>EL PORTAL <br /> DE LAS <AnimatedGradientText colorFrom="var(--color-blue-primary)" colorTo="var(--color-blue-light)" className="italic">NUBES</AnimatedGradientText></>}
          buttonColorClass="btn-rainbow-blue btn-variant-dark"
          actionText="Conoce los destinos"
          youtubeVideoId="ytegmH0f1QI"
          centered={true}
        />
      </div>

      <div className="relative z-10 w-full">

        {/* Stats: Blue Dark theme */}
        <motion.div {...sectionProps} className="bg-blue-primary">
          <Stats />
        </motion.div>

        {/* Attractions: Nature theme */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="section-nature bg-nature-primary"
        >
          <Attractions />
        </motion.div>

        {/* 1. Intro Nature + Parallax 1 */}
        <SectionIntro
          tag="Santuario Natural"
          title="Donde el cielo"
          subtitle="toca la montaña"
          description="En el corazón de Veracruz, La Perla se erige como un refugio de biodiversidad única. Entre bosques de niebla y paisajes alpinos, cada rincón es una invitación a reconectar con la esencia pura de la naturaleza."
        />
        <ParallaxSection image="/assets/panoramicavalle.webp" />

        <motion.div {...sectionProps} className="section-adventure bg-adventure-primary">
          <Experiences />
        </motion.div>

        {/* 2. Intro Aventura + Parallax 2 */}
        <SectionIntro
          tag="Adrenalina y Calma"
          title="Atrévete a vivir"
          subtitle="lo extraordinario"
          description="Desde las cumbres más altas hasta los senderos ocultos, cada paso en nuestra tierra es una historia de aventura."
        />
        <ParallaxSection image="/assets/picodeorizaba.webp" />

        {/* 3. Gastronomy */}
        <motion.div {...sectionProps} className="section-luxury bg-luxury-primary">
          <Gastronomy />
        </motion.div>

        {/* 4. Intro Festivals + FestivalsHero */}
        <SectionIntro
          tag="Identidad y Color"
          title="Celebra con"
          subtitle="nuestra gente"
          description="El corazón de nuestra comunidad late con fuerza en cada fiesta. Vive la música, la fe y la alegría que nos une. Sé nuestro invitado de honor en las festividades que dan vida y color a nuestras montañas."
        />
        <FestivalsHero />

        {/* 5. Directory */}
        <motion.div {...sectionProps} className="bg-nature-light">
          <CommunityDirectory />
        </motion.div>

        {/* CTA: Blue theme dark */}
        <motion.div {...sectionProps} className="bg-blue-dark">
          <CTA />
        </motion.div>
      </div>

      <Footer />
    </main>
  );
};

export default Home;
