# Portfolio — Md. Iftida Hasan Alif

A React + Vite + Tailwind portfolio with dark theme, bento layout, glassmorphism UI, and outer space star background animation.

## Features

- **Glassmorphism** — iPhone-style frosted glass cards, buttons, inputs, and modals with blur, semi-transparent borders, and light reflections
- **Outer Space Background** — animated star field, nebula clouds, shooting stars, and canvas particles with mouse parallax
- **Bento layout** — filterable project showcase (Web, Mobile, System, Analysis)
- **Project detail modal** — media gallery, tech stack, features, and links
- **Contact form** — name, email, message with validation

## Quickstart

```bash
npm install
npm run dev          # http://localhost:5174
```

## Build & Deploy

```bash
npm run build        # produce dist/
npm run preview      # preview dist/
npm run deploy       # gh-pages push (GitHub Pages)
```

## Glassmorphism Classes (`src/index.css`)

| Class | Description |
|-------|-------------|
| `.glass` | Base frosted glass panel (blur + border + shadow) |
| `.glass-card` | Glass card with bottom reflection highlight |
| `.glass-light` | Lighter glass variant |
| `.glass-dark` | Darker glass variant (modal backdrop) |
| `.glass-input` | Frosted text input |
| `.glass-button` | Frosted button with shine animation |
| `.glass-reflect` | Water-like bottom reflection |
| `.glass-shine` | Diagonal light glare animation |
| `.glass-water` | Subtle water ripple background effect |
| `.glass-highlight` | Top edge light line |
| `.glass-text` | Gradient white text |

## Space Animation (`src/SpaceBackground.jsx`)

- CSS nebula clouds (emerald + indigo glow)
- Twinkling star field
- Shooting stars (animated diagonals)
- Canvas stars with mouse parallax + drift
- Glow star pulses

## Data Structure

Key files in `src/`:
- `portfolioData.js` — personal info, skills, projects, experience, education
- `Portfolio.jsx` — main layout and sections
- `ProjectDetailModal.jsx` — project media/modal
- `ProjectCover.jsx` — project preview cover
- `SpaceBackground.jsx` — outer space background animation
- `main.jsx` — app entry (wraps SpaceBackground behind App)

## Skills

Categories: Languages, Backend & Web, Databases & Tools, Exploring (see `skillCategories` in `portfolioData.js`).

## Projects

12 projects across Web, Mobile, System, Analysis categories (see `projects` array in `portfolioData.js`).

## Deploy

```bash
npm run deploy   # gh-pages push → GitHub Pages
```

Site: `iftidahasan.github.io`
