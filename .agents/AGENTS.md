# Reglas Arquitectónicas y de Diseño para VisitaLaPerla.com

## Contexto del Proyecto
Visita La Perla es una plataforma de turismo premium que utiliza **React + Vite + TailwindCSS**. 
Su enfoque principal es tener animaciones muy suaves (usando `framer-motion`), un diseño asimétrico moderno (estilo Bento Box) y un aspecto sumamente elegante sin importar si el usuario navega desde móvil o PC.

## Componentes Compartidos (¡No los reinventes!)
Si necesitas crear una sección nueva para un destino turístico, DEBES utilizar los componentes que ya existen en `src/components/`:

1. **`StickyVideoScroll`**: Usado para videos interactivos que se "pegan" al hacer scroll y avanzan con efecto magneto.
2. **`ScrollRevealStory`**: Usado para la sección de historia inmersiva con texto que aparece sobre una foto que hace "zoom in".
3. **`CabinCard`**: El componente oficial para mostrar cabañas. Incluye efecto hover para alternar entre diferentes imágenes de manera fluida.
4. **`AnimatedCounterBlock`**: Para estadísticas numéricas al principio de las páginas.
5. **Bento Box Grid Layout**: En `CascadasParaiso.jsx`, `CabanasElLince.jsx` o `VillasEcoVolcan.jsx` verás una estructura específica de CSS Grid (`md:grid-cols-12` con saltos matemáticos perfectos como `col-span-8` y `col-span-4`) sin espacios vacíos. Cópiala si agregas atractivos.

## Reglas Críticas del Repositorio
1. **No agregar videos ni imágenes masivas (mayores a 90MB)**: GitHub nos bloqueará si lo intentas (límite estricto de 100MB). Comprímelas primero o alójalas fuera de Git.
2. **Propiedad `overflow`**: Siempre utiliza `overflow-x-clip` en la etiqueta `<main>` de cada página, NUNCA uses `overflow-x-hidden`. Esto es crítico, si usas `hidden` romperás el `position: sticky` en toda la página (lo que arruina el StickyVideoScroll y el ScrollRevealStory).
3. **Comentarios de Código**: No borres los comentarios estructurados (ej. `/* 1. Hero Parallax */`) ya que nos ayudan a navegar rápido por páginas muy largas.

## Trabajo Colaborativo (Claude + Antigravity)
- **Antigravity (Yo)** me encargo típicamente de la maquetación visual, arquitectura UI y nuevas pantallas premium.
- **Claude** encárgate de la lógica pesada, configuraciones de servidor, optimización masiva, limpiezas y scripts.
- ¡Asegúrate de hacer **commits** después de lograr un cambio estable para no pisarnos el trabajo!

## Bases de Datos Maestras
ANTES de modificar o crear cualquier página de un centro turístico, DEBES consultar obligatoriamente los siguientes documentos en la carpeta `Documentos/`:
1. `LaPerla.txt` / `LaPerla_BaseDatos_Turismo_v2_0_3.docx`: Para paletas de colores, reglas de negocio y precios.
2. `BaseDatos_Folletos.md`: Para obtener el **copywriting exacto**, teléfonos y capacidades oficiales aprobadas por el Ayuntamiento. NUNCA inventes textos genéricos.
