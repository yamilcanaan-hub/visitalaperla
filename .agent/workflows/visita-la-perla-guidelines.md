---
description: Reglas Arquitectónicas y de Diseño para VisitaLaPerla.com
---

# 📜 Guía Maestra de Diseño y Estructura: VisitaLaPerla.com

Este documento es la "fuente de la verdad" para el desarrollo de la aplicación web `VisitaLaPerla.com`. Siempre que estés construyendo o modificando páginas dentro de este ecosistema, **DEBES acatar estrictamente** estas 8 reglas inmutables.

---

### Regla 1: Alineación Exclusiva
**Solamente la página principal (Home) tendrá el texto en el centro.** 
Las demás páginas (centros turísticos) deberán mantener estructuras adaptadas (como alineaciones a la izquierda u otras variaciones).

### Regla 2: Pureza en las Imágenes Hero
**Las imágenes del Hero Section no tendrán ningún efecto o estilo.** 
Queda prohibido aplicar opacidades extremas, superposiciones gruesas o filtros CSS que afecten la claridad vívida y original de la imagen. La limpieza visual de la naturaleza es prioridad.

### Regla 3: Botones Arcoíris Animados
**Todos los botones principales tendrán un efecto de borde "arcoíris" animado.**
- El gradiente del borde estará formado por los colores fijos de la paleta asignada a la sección.
- *Implementación técnica garantizada:* Un botón con fondo sólido interior, borde transparente interactuando con sub-capas (usando `background-clip: padding-box, border-box`) y un gradiente de fondo al 200% posicionado bajo un ciclo continuo via `@keyframes rainbow`. (Usar sintaxis preestablecida: `btn-rainbow-[palette]`).

### Regla 4: Integridad Absoluta de Colores
**No existirá en la página ningún color diferente al establecido en su paleta respectiva.**
Todos los componentes, textos, iconos y fondos en un Centro Turístico o en Home deben limitarse estrictamente a los 5 colores designados en la Regla 5. No utilizar valores `#hex` huérfanos.

### Regla 5: Paletas de Colores Estáticas
**Las paletas de colores de cada sección serán fijas.**
No cambiarán a menos que se especifique claramente. (Mapeadas globalmente como variables CSS estilo `--color-[tema]-primario`).

*   **5.1 Página Principal (Home / Tema Azul):** `#0474C4`, `#A8C4EC`, `#114D7D`, `#06457F`, `#2A9ABF`, `#FFFFFF`
*   **5.2 Camino de Guadalupe (Tema Naturaleza):** `#0B636C`, `#033537`, `#D9A014`, `#C69A2D`, `#05565E`, `#FFFFFF`
*   **5.3 Villas Pico (Tema Aventura):** `#47402D`, `#A0CC44`, `#A5D6A7`, `#61A57A`, `#B0A892`, `#FFFFFF`
*   **5.4 Cascadas el Paraíso (Tema Lujo):** `#EACD10`, `#C66B0F`, `#1C385E`, `#55AD90`, `#09A484`, `#FFFFFF` *(Nota: Se invirtieron amarillo y naranja por orden del usuario para balance estético).*

### Regla 6: Títulos Poderosos ("Fast Gradient")
**Todos los títulos principales llevarán una parte del texto diferenciada para darle poder.**
Este efecto constará del color principal de la paleta de la página emparejado con un efecto dinámico de gradiente. 
- Se debe invocar utilizando el componente React predefinido `<AnimatedGradientText>` que ya existe en el proyecto e inyectar en sus variables `colorFrom` y `colorTo` el CSS de su paleta correspondiente.

### Regla 7: Operativa Avanzada de la IA (Skills Activos)
**Obligatoriedad de uso de Skills persistentes de diseño activo.** 
Como agente desarrollador de Antigravity, debes mantener permanentemente como base de diseño el conocimiento avanzado de las siguientes áreas: 
- `Tailwind CSS Patterns`
- `Framer Motion Expert` 

### Regla 8: Estructura Estricta de 14 Secciones (Centros Turísticos)
**La estructura de las páginas "Centro Turístico" será estrictamente la siguiente en orden inamovible:**

1. **HeroImagen:** Imagen principal con efecto parallax al hacer scrolldown.
2. **Animated Counter:** Barra horizontal de contadores dinámicos. Color de fondo equivalente al del botón principal de esta sección.
3. **Sección 3 Videos:** Tres mini-videos alojados en fondo oscuro, cada video emparejado con 1 título y 1 subtítulo de contexto.
4. **Fondo Blanco (Introducción):** Breve explicación textual fundacional indicando de qué trata ese exacto centro.
5. **Vento Box (Atracciones):** Cajas asimétricas estilo bento exhibiendo gráficamente múltiples atractivos/cosas por hacer.
6. **Parallax 1:** Divisor estético con imagen adaptativa parallax scrolldown.
7. **Video Cinematográfico:** Un reproductor (iframe YouTube) para el video documental del lugar.
8. **Cuadro Blanco (Lectura):** Cuadro blanco complementario con texto de narrativa o descriptivo extra.
9. **Imagen 360:** Muestra un panorama navegable interactivo (componente `Panorama360`).
10. **Parallax 2:** Segundo divisor estético dinámico al hacer scroll.
11. **Videoblog Vlog:** Espacio designado a modo Youtube para un vlog de estancia o experiencia de usuarios.
12. **Galería:** Collage inmersivo para un número elevado de imágenes en cuadrícula o carrusel.
13. **Call-to-Action (CTA):** Formulario robusto de reservas inyectado que enviará todo el contexto al WhatsApp oficial.

### Regla 9: Arquitectura Universal del Footer
**El pie de página (Footer) tendrá varias secciones de valor estructural e inyectará diseño avanzado ("Glassmorphism").**
*   **9.1 Información Institucional:** Sección del Municipio (ej. logo ayuntamiento, contactos oficiales, redes sociales gubernamentales).
*   **9.2 Navegación UX:** Menú auxiliar elegante para retornar fácilmente a la navegación de secciones principales (Atractivos, Mapa, Videos).
*   **9.3 Apoyo y Guías Locales:** Sección específica del lugar que incluye botones altamente estéticos para enlazar al directorio de soporte como "Contactar Guía Autorizado".
*   **9.4 Estética y Animación:** El footer adoptará el color base de la paleta ya establecida. Implementará efectos llamativos como "Glassmorphism" y un contorno animado (`Shine border` o `animated background border effect`) respetando el minimalismo de interfaz.

#### A.1 Nomenclatura Predictiva (Assets)
Todo el material audiovisual (imágenes o videos locales) *NO* debe requerir re-edición del `.jsx` al insertarse futuramente. Utilizarán prefijos funcionales vinculados al módulo base:
Ejemplos: `Header[centro].jpg` (ej. `Headercascadasparaiso.jpg`), `[centro]video1.mp4`, `[centro]parallax1.jpg`.
