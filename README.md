# Moch. Adam Athallahrich - Portfolio

A premium, state-of-the-art developer portfolio built with **Nuxt 3**, **Tailwind CSS**, and a high-end **Glassmorphism** design system.

## 💎 Glassmorphism Implementation Details

This portfolio has been upgraded from a standard flat design to a premium "Glassmorphism" aesthetic. Here's how it was achieved:

### 1. Dynamic Mesh Background
Traditional glassmorphism fails on flat backgrounds. We implemented a `MeshBackground` component featuring:
- **Animated Blobs**: 4 blurred, high-contrast colored blobs moving in a slow, organic pattern.
- **Noise Texture**: A subtle grain overlay that adds tactile depth and eliminates color banding.

### 2. Physical Layering System
Components are styled using two main glass tiers defined in `assets/css/main.css`:
- `.glass`: Light translucency (`backdrop-filter: blur(12px)`) for smaller elements like badges and buttons.
- `.glass-strong`: Deep translucency (`backdrop-filter: blur(24px)`) with high saturation and a subtle drop shadow for cards and sections.

### 3. Floating Navigation
The `NavBar` transforms into a "Floating Glass Pill" when scrolling. This provides a clear visual hierarchy and keeps the focus on the content while maintaining accessibility.

### 4. Interactive 3D Effects
- **Card Tilt**: Project cards use a 3D perspective effect on mouse move, creating a sense of physical weight and interaction.
- **Glass Hover States**: Cards lift and glow when hovered, using `cubic-bezier` transitions for a snappy, premium feel.

### 5. Advanced Typography
- **Contrast focus**: Using ultra-bold weights (`font-black`) for names and headers to ensure readability over moving background elements.
- **Gradient Text**: Subtle gradients applied to key headings to tie into the overall color palette.

## 🚀 Tech Stack

- **Framework**: Nuxt 3 (Vue.js)
- **Styling**: Tailwind CSS
- **Animations**: GSAP / CSS Keyframes
- **Internationalization**: Vue-i18n (Multi-language support)

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```
