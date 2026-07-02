import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title, 
  description, 
  image = "/Imagenes/villasecodelvolcan/ecodelvolcanhero.webp", // Default image fallback
  url = "https://visitalaperla.com" 
}) => {
  const defaultTitle = "Visita La Perla | Ecoturismo y Aventura";
  const defaultDescription = "Descubre La Perla, Veracruz. Un destino místico de turismo premium entre el Pico de Orizaba, cascadas, y villas naturales.";

  const finalTitle = title || defaultTitle;
  const finalDescription = description || defaultDescription;
  
  // Ensure absolute URL for images if a relative path is provided
  const finalImage = image.startsWith('http') ? image : `https://visitalaperla.com${image}`;
  const finalUrl = url.startsWith('http') ? url : `https://visitalaperla.com${url}`;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />

      {/* Open Graph (Facebook / WhatsApp) */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={finalUrl} />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />
    </Helmet>
  );
};

export default SEO;
