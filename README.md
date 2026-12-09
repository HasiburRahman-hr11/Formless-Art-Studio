# Formless — Interactive Generative Art Studio

**Make something out of nothing.**

Formless is an interactive, browser-based generative art studio where creativity meets code. It allows users to experiment with particles, geometric patterns, organic shapes, fluid-like effects, mathematical waves, and procedural landscapes to create unique digital artwork.

Built with Next.js, React, TypeScript, and HTML5 Canvas, Formless transforms mathematical algorithms and user interactions into dynamic visual experiences.

No account required. No external APIs. Just open your browser and start creating.

## ✨ Features

### 🎨 Eight Generative Art Modes

Explore different creative possibilities through eight independent generative art systems:

- **Particle Field** — Dynamic particle systems with interactive movement and connections.
- **Flow Field** — Organic particle movement driven by mathematical vector fields and noise.
- **Liquid Distortion** — Abstract fluid-inspired visuals with procedural distortion.
- **Geometric Morph** — Animated geometric compositions, symmetry, and morphing patterns.
- **Organic Forms** — Procedurally generated organic shapes and fluid-like compositions.
- **Noise Landscape** — Procedural landscapes with layered terrain and animated noise.
- **Wave Symphony** — Dynamic wave compositions using mathematical functions.
- **Spiral Universe** — Cosmic-inspired particle systems with spiral structures and orbital movement.

### 🕹️ Interactive Creative Controls

Take control of your artwork with real-time customization.

- Adjust particle density, speed, size, and complexity.
- Experiment with distortion, rotation, frequency, and amplitude.
- Customize colors and background settings.
- Interact directly with the canvas.
- Pause and resume animations.
- Randomize artwork configurations.

### 🌈 Color Palette System

Experiment with curated color combinations or create your own visual identity.

- Predefined color palettes.
- Custom color selection.
- Individual color adjustments.
- Background customization.
- Color randomization.

### 🖼️ Preset Library

Start creating instantly with professionally designed artwork presets.

Explore different visual styles and use presets as a starting point for your own compositions.

### 💾 Artwork Management

Keep your creations organized without requiring an account or backend.

- Save artwork configurations locally.
- Reopen previously saved creations.
- Manage and customize saved artworks.
- Export and import artwork configurations.

### 📤 Export Your Artwork

Turn your creations into downloadable digital artwork.

- Export artwork as PNG.
- Export artwork as JPEG.
- Save artwork configurations as JSON.
- Reuse exported configurations.

### ⚡ Additional Experience

- Real-time Canvas rendering.
- Smooth animations and transitions.
- Responsive creative workspace.
- Keyboard shortcuts.
- Fullscreen canvas experience.
- Local data persistence.
- Mobile-friendly interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| HTML5 Canvas | Generative art rendering |
| Framer Motion | UI animations and transitions |
| Zustand | State management |
| Lucide React | Interface icons |

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm, yarn, pnpm, or bun
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd formless
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

### Production Build

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## 🏗️ Architecture

Formless separates the creative rendering engine from the application interface.

The generative art engine handles canvas initialization, animation loops, mathematical calculations, procedural generation, and user interactions.

React manages the application interface, creative controls, presets, and user experience.

This separation helps maintain rendering performance while keeping the application architecture modular and maintainable.

## 🔒 Privacy & Data

Formless is designed to work locally in the browser.

- No account registration required.
- No API keys required.
- No external art-generation services.
- Artwork configurations can be stored locally in the browser.

## 🎯 Project Goals

The goal behind Formless was to explore the intersection of frontend engineering, mathematics, creative coding, and interactive design.

Rather than building another conventional website or dashboard, I wanted to create something that people could genuinely interact with, experiment with, and enjoy exploring.

This project was an opportunity to experiment with Canvas rendering, procedural graphics, animation performance, state management, and creative user experiences.

## 📌 Future Improvements

Some ideas for future development include:

- WebGL-powered rendering experiences.
- More advanced fluid simulations.
- Animated GIF and video exports.
- Additional procedural art algorithms.
- More customization and composition tools.
- Sharing artwork through portable configuration links.

## 📄 License

This project is available for personal learning and portfolio demonstration. See the repository's LICENSE file for usage and distribution terms.

---

**Formless — Make something out of nothing.**