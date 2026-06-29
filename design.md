# Design System Strategy: The Organic Gallery

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Organic Gallery."** 

We are not building a standard booking engine; we are curating a digital retreat. To achieve a premium, immersive feel, we must abandon the rigid "box-and-line" constraints of traditional web design. Instead, we embrace the "luxury of space." The layout should feel like a high-end architectural magazine—intentional asymmetry, overlapping botanical elements, and a typographic hierarchy that commands attention. 

We break the "template" look by treating the screen as a canvas where images of nature bleed into deep forest greens, and where text is placed with the precision of an editorial layout rather than a data table.

---

## 2. Colors & Surface Architecture
Our palette is rooted in the earth, using deep forest tones and sage accents to evoke a sense of quiet luxury.

### Tonal Strategy
- **Primary (#2a3726):** Reserved for high-impact moments—hero sections, primary buttons, and deep background blocks that ground the experience.
- **Secondary (#4c653d):** Used for supporting elements and iconography to maintain the monochromatic "forest" feel.
- **Surface Palette:** We utilize a sophisticated neutral base (`#fafaf5`) to ensure the greens feel lush rather than heavy.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be established exclusively through:
- **Background Shifts:** A `surface-container-low` section transitioning into a `surface` section.
- **Tonal Depth:** Using `primary-container` (#404e3b) to block out content areas.
- **Negative Space:** Allowing generous whitespace to act as the "invisible border."

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper. 
- Use `surface-container-lowest` (#ffffff) for foreground cards sitting on a `surface-container-low` (#f4f4ef) background. 
- This "nested" depth creates a soft, natural lift that mimics the way light hits physical objects in nature, moving away from the "flat" web aesthetic.

### The "Glass & Gradient" Rule
To add soul to the interface, main CTAs and hero backgrounds should utilize subtle gradients (e.g., `primary` transitioning to `primary-container`). For floating navigation elements, use **Glassmorphism**:
- **Token:** `surface` at 70% opacity.
- **Effect:** `backdrop-filter: blur(12px)`.
This allows the lush imagery of Villas Pico to bleed through the interface, keeping the user immersed in the environment.

---

## 3. Typography: The Editorial Voice
Typography is our primary tool for conveying prestige. We use a high-contrast pairing to balance heritage with modernity.

- **Display & Headlines (Noto Serif):** These must be used in their **Italic** variant for a "Large Serif" signature look. The italics suggest movement and organic grace, reminiscent of high-end lifestyle journals.
- **Body & Labels (Manrope):** A clean, architectural sans-serif. It provides the "functional" backbone, ensuring legibility against complex nature photography.

**The Hierarchy Goal:** Use dramatic scale shifts. A `display-lg` headline should feel significantly more authoritative than the `body-lg` text below it, creating a rhythmic cadence as the user scrolls.

---

## 4. Elevation & Depth
In "The Organic Gallery," depth is felt, not seen. We move away from traditional shadows in favor of **Tonal Layering**.

- **The Layering Principle:** Depth is achieved by stacking surface tokens. A `surface-container-highest` element will naturally "pop" against a `surface` background without requiring a drop shadow.
- **Ambient Shadows:** If a floating element (like a modal) requires a shadow, it must be an "Ambient Shadow." 
    - **Color:** Tinted with `on-surface` (not pure black).
    - **Blur:** Large (30px-60px).
    - **Opacity:** 4% to 8%.
- **The "Ghost Border" Fallback:** If accessibility requires a container edge, use the `outline-variant` token at **15% opacity**. A 100% opaque border is a failure of the system.

---

## 5. Components

### Buttons
- **Primary:** `primary` background, `on-primary` text. No border. Large horizontal padding (2rem) and a `md` (0.375rem) corner radius.
- **Secondary:** Transparent background with a `Ghost Border`. Use `title-sm` for the label to maintain an editorial feel.
- **Tertiary:** No background or border. Use a `label-md` in `primary` with a subtle 1px underline (the only exception to the "No-Line" rule).

### Cards & Content Blocks
- **The Card Rule:** Forbid divider lines. Use `surface-container-low` for the card body and `surface-container-highest` for a header or footer section.
- **Spacing:** Use the `xl` (0.75rem) roundedness for cards to soften the "nature-focused" aesthetic.

### Input Fields
- **Styling:** Avoid the \"box\" look. Use a subtle `surface-container-low` fill with a `Ghost Border` bottom-line only. 
- **States:** On focus, the bottom line transitions to `primary` (#2a3726) at 100% opacity.

### Selection Chips
- Use `secondary-container` (#ceecb8) with `on-secondary-container` (#526b42) text. These should feel like organic leaves scattered on the page—rounded (`full`) and soft.

---

## 6. Do's and Don'ts

### Do:
- **Do** use intentional asymmetry. Place an image slightly off-center to create a more \"bespoke\" feel.
- **Do** prioritize the \"Display\" serif for all major storytelling moments.
- **Do** use large, immersive photography as a background, layering text on top using Glassmorphism.
- **Do** ensure all \"surface\" transitions feel soft and low-contrast.

### Don't:
- **Don't** use 1px solid black or high-contrast borders.
- **Don't** use standard \"drop shadows\" (0, 2, 4, etc.).
- **Don't** use dividers or horizontal rules to separate content; use vertical whitespace.
- **Don't** cram content. If a section feels \"busy,\" add 32px of extra padding. Luxury is the ability to breathe.

---

## 7. Signature Elements for the App
- **The Immersive Parallax:** Background images of the forest should move at a slower scroll speed than the foreground text, creating a 3D \"walk-through\" effect.
- **The \"Light-Leak\" Gradient:** Use the `tertiary-container` (#cca730) sparingly as a soft, blurred background glow to mimic sunlight hitting the forest floor.
- **The Serif Quote:** Interject long scrolls with large, italicized Noto Serif quotes that take up the full width of the screen.
